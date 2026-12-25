(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const nh="172",tg=0,_d=1,ng=2,d0=1,p0=2,Ws=3,Ms=0,hi=1,Ai=2,vr=0,Po=1,Wa=2,bd=3,Md=4,ig=5,Nr=100,sg=101,rg=102,og=103,ag=104,cg=200,lg=201,ug=202,fg=203,nf=204,sf=205,hg=206,dg=207,pg=208,mg=209,gg=210,xg=211,vg=212,yg=213,_g=214,rf=0,of=1,af=2,Fo=3,cf=4,lf=5,uf=6,ff=7,m0=0,bg=1,Mg=2,yr=0,wg=1,Sg=2,Eg=3,Tg=4,Ag=5,Rg=6,Cg=7,hf="attached",Pg="detached",g0=300,ko=301,zo=302,df=303,pf=304,Al=306,ws=1e3,gr=1001,Ml=1002,di=1003,x0=1004,Ua=1005,_i=1006,hl=1007,qs=1008,Ss=1009,v0=1010,y0=1011,Xa=1012,ih=1013,Or=1014,is=1015,Yo=1016,sh=1017,rh=1018,Oo=1020,_0=35902,b0=1021,M0=1022,Oi=1023,w0=1024,S0=1025,Lo=1026,Bo=1027,Rl=1028,oh=1029,E0=1030,ah=1031,ch=1033,dl=33776,pl=33777,ml=33778,gl=33779,mf=35840,gf=35841,xf=35842,vf=35843,yf=36196,_f=37492,bf=37496,Mf=37808,wf=37809,Sf=37810,Ef=37811,Tf=37812,Af=37813,Rf=37814,Cf=37815,Pf=37816,Lf=37817,If=37818,Df=37819,Nf=37820,Uf=37821,xl=36492,Ff=36494,kf=36495,T0=36283,zf=36284,Of=36285,Bf=36286,qa=2300,Ya=2301,lu=2302,wd=2400,Sd=2401,Ed=2402,Lg=2500,Ig=0,A0=1,Hf=2,Dg=3200,Ng=3201,R0=0,Ug=1,mr="",Tn="srgb",pi="srgb-linear",wl="linear",mn="srgb",eo=7680,Td=519,Fg=512,kg=513,zg=514,C0=515,Og=516,Bg=517,Hg=518,Vg=519,Vf=35044,Gg=35048,Ad="300 es",Ys=2e3,Sl=2001;class jo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Rd=1234567;const za=Math.PI/180,Ho=180/Math.PI;function Bi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ni[s&255]+ni[s>>8&255]+ni[s>>16&255]+ni[s>>24&255]+"-"+ni[e&255]+ni[e>>8&255]+"-"+ni[e>>16&15|64]+ni[e>>24&255]+"-"+ni[t&63|128]+ni[t>>8&255]+"-"+ni[t>>16&255]+ni[t>>24&255]+ni[n&255]+ni[n>>8&255]+ni[n>>16&255]+ni[n>>24&255]).toLowerCase()}function kt(s,e,t){return Math.max(e,Math.min(t,s))}function lh(s,e){return(s%e+e)%e}function Wg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Xg(s,e,t){return s!==e?(t-s)/(e-s):0}function Oa(s,e,t){return(1-t)*s+t*e}function qg(s,e,t,n){return Oa(s,e,1-Math.exp(-t*n))}function Yg(s,e=1){return e-Math.abs(lh(s,e*2)-e)}function jg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function $g(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Kg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Zg(s,e){return s+Math.random()*(e-s)}function Jg(s){return s*(.5-Math.random())}function Qg(s){s!==void 0&&(Rd=s);let e=Rd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function e1(s){return s*za}function t1(s){return s*Ho}function n1(s){return(s&s-1)===0&&s!==0}function i1(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function s1(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function r1(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),m=r((n-e)/2),x=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*f,c*h,a*l);break;case"YZY":s.set(c*h,a*u,c*f,a*l);break;case"ZXZ":s.set(c*f,c*h,a*u,a*l);break;case"XZX":s.set(a*u,c*x,c*m,a*l);break;case"YXY":s.set(c*m,a*u,c*x,a*l);break;case"ZYZ":s.set(c*x,c*m,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ns(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ln(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ri={DEG2RAD:za,RAD2DEG:Ho,generateUUID:Bi,clamp:kt,euclideanModulo:lh,mapLinear:Wg,inverseLerp:Xg,lerp:Oa,damp:qg,pingpong:Yg,smoothstep:jg,smootherstep:$g,randInt:Kg,randFloat:Zg,randFloatSpread:Jg,seededRandom:Qg,degToRad:e1,radToDeg:t1,isPowerOfTwo:n1,ceilPowerOfTwo:i1,floorPowerOfTwo:s1,setQuaternionFromProperEuler:r1,normalize:ln,denormalize:ns};class tt{constructor(e=0,t=0){tt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Dt{constructor(e,t,n,i,r,o,a,c,l){Dt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],m=n[5],x=n[8],M=i[0],g=i[3],p=i[6],S=i[1],b=i[4],v=i[7],C=i[2],w=i[5],T=i[8];return r[0]=o*M+a*S+c*C,r[3]=o*g+a*b+c*w,r[6]=o*p+a*v+c*T,r[1]=l*M+u*S+f*C,r[4]=l*g+u*b+f*w,r[7]=l*p+u*v+f*T,r[2]=h*M+m*S+x*C,r[5]=h*g+m*b+x*w,r[8]=h*p+m*v+x*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*r,m=l*r-o*c,x=t*f+n*h+i*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/x;return e[0]=f*M,e[1]=(i*l-u*n)*M,e[2]=(a*n-i*o)*M,e[3]=h*M,e[4]=(u*t-i*c)*M,e[5]=(i*r-a*t)*M,e[6]=m*M,e[7]=(n*c-l*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(uu.makeScale(e,t)),this}rotate(e){return this.premultiply(uu.makeRotation(-e)),this}translate(e,t){return this.premultiply(uu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const uu=new Dt;function P0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ja(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function o1(){const s=ja("canvas");return s.style.display="block",s}const Cd={};function Eo(s){s in Cd||(Cd[s]=!0,console.warn(s))}function a1(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function c1(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function l1(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Pd=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ld=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function u1(){const s={enabled:!0,workingColorSpace:pi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mn&&(i.r=js(i.r),i.g=js(i.g),i.b=js(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mn&&(i.r=Io(i.r),i.g=Io(i.g),i.b=Io(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===mr?wl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[pi]:{primaries:e,whitePoint:n,transfer:wl,toXYZ:Pd,fromXYZ:Ld,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:n,transfer:mn,toXYZ:Pd,fromXYZ:Ld,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),s}const Zt=u1();function js(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Io(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let to;class f1{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{to===void 0&&(to=ja("canvas")),to.width=e.width,to.height=e.height;const n=to.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=to}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ja("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=js(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(js(t[n]/255)*255):t[n]=js(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let h1=0;class L0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=Bi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(fu(i[o].image)):r.push(fu(i[o]))}else r=fu(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function fu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?f1.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let d1=0;class Rn extends jo{constructor(e=Rn.DEFAULT_IMAGE,t=Rn.DEFAULT_MAPPING,n=gr,i=gr,r=_i,o=qs,a=Oi,c=Ss,l=Rn.DEFAULT_ANISOTROPY,u=mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=Bi(),this.name="",this.source=new L0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==g0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ws:e.x=e.x-Math.floor(e.x);break;case gr:e.x=e.x<0?0:1;break;case Ml:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ws:e.y=e.y-Math.floor(e.y);break;case gr:e.y=e.y<0?0:1;break;case Ml:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=g0;Rn.DEFAULT_ANISOTROPY=1;class jt{constructor(e=0,t=0,n=0,i=1){jt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],m=c[5],x=c[9],M=c[2],g=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-M)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+M)<.1&&Math.abs(x+g)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,v=(m+1)/2,C=(p+1)/2,w=(u+h)/4,T=(f+M)/4,L=(x+g)/4;return b>v&&b>C?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=w/n,r=T/n):v>C?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=w/i,r=L/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=T/r,i=L/r),this.set(n,i,r,t),this}let S=Math.sqrt((g-x)*(g-x)+(f-M)*(f-M)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(g-x)/S,this.y=(f-M)/S,this.z=(h-u)/S,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this.z=kt(this.z,e.z,t.z),this.w=kt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this.z=kt(this.z,e,t),this.w=kt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class p1 extends jo{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Rn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new L0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mr extends p1{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class I0 extends Rn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=di,this.minFilter=di,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class m1 extends Rn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=di,this.minFilter=di,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Es{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3];const h=r[o+0],m=r[o+1],x=r[o+2],M=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=m,e[t+2]=x,e[t+3]=M;return}if(f!==M||c!==h||l!==m||u!==x){let g=1-a;const p=c*h+l*m+u*x+f*M,S=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const C=Math.sqrt(b),w=Math.atan2(C,p*S);g=Math.sin(g*w)/C,a=Math.sin(a*w)/C}const v=a*S;if(c=c*g+h*v,l=l*g+m*v,u=u*g+x*v,f=f*g+M*v,g===1-a){const C=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=C,l*=C,u*=C,f*=C}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],f=r[o],h=r[o+1],m=r[o+2],x=r[o+3];return e[t]=a*x+u*f+c*m-l*h,e[t+1]=c*x+u*h+l*f-a*m,e[t+2]=l*x+u*m+a*h-c*f,e[t+3]=u*x-a*f-c*h-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),f=a(r/2),h=c(n/2),m=c(i/2),x=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*m*x,this._y=l*m*f-h*u*x,this._z=l*u*x+h*m*f,this._w=l*u*f-h*m*x;break;case"YXZ":this._x=h*u*f+l*m*x,this._y=l*m*f-h*u*x,this._z=l*u*x-h*m*f,this._w=l*u*f+h*m*x;break;case"ZXY":this._x=h*u*f-l*m*x,this._y=l*m*f+h*u*x,this._z=l*u*x+h*m*f,this._w=l*u*f-h*m*x;break;case"ZYX":this._x=h*u*f-l*m*x,this._y=l*m*f+h*u*x,this._z=l*u*x-h*m*f,this._w=l*u*f+h*m*x;break;case"YZX":this._x=h*u*f+l*m*x,this._y=l*m*f+h*u*x,this._z=l*u*x-h*m*f,this._w=l*u*f-h*m*x;break;case"XZY":this._x=h*u*f-l*m*x,this._y=l*m*f-h*u*x,this._z=l*u*x+h*m*f,this._w=l*u*f+h*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-i)*m}else if(n>a&&n>f){const m=2*Math.sqrt(1+n-a-f);this._w=(u-c)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+l)/m}else if(a>f){const m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+f-n-a);this._w=(o-i)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=i*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,n=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Id.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=i+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this.z=kt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this.z=kt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hu.copy(this).projectOnVector(e),this.sub(hu)}reflect(e){return this.sub(hu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const hu=new O,Id=new Es;class zn{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zi):Zi.fromBufferAttribute(r,o),Zi.applyMatrix4(e.matrixWorld),this.expandByPoint(Zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pc.copy(n.boundingBox)),Pc.applyMatrix4(e.matrixWorld),this.union(Pc)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zi),Zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ga),Lc.subVectors(this.max,ga),no.subVectors(e.a,ga),io.subVectors(e.b,ga),so.subVectors(e.c,ga),sr.subVectors(io,no),rr.subVectors(so,io),Er.subVectors(no,so);let t=[0,-sr.z,sr.y,0,-rr.z,rr.y,0,-Er.z,Er.y,sr.z,0,-sr.x,rr.z,0,-rr.x,Er.z,0,-Er.x,-sr.y,sr.x,0,-rr.y,rr.x,0,-Er.y,Er.x,0];return!du(t,no,io,so,Lc)||(t=[1,0,0,0,1,0,0,0,1],!du(t,no,io,so,Lc))?!1:(Ic.crossVectors(sr,rr),t=[Ic.x,Ic.y,Ic.z],du(t,no,io,so,Lc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const zs=[new O,new O,new O,new O,new O,new O,new O,new O],Zi=new O,Pc=new zn,no=new O,io=new O,so=new O,sr=new O,rr=new O,Er=new O,ga=new O,Lc=new O,Ic=new O,Tr=new O;function du(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Tr.fromArray(s,r);const a=i.x*Math.abs(Tr.x)+i.y*Math.abs(Tr.y)+i.z*Math.abs(Tr.z),c=e.dot(Tr),l=t.dot(Tr),u=n.dot(Tr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const g1=new zn,xa=new O,pu=new O;class rs{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):g1.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xa.subVectors(e,this.center);const t=xa.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(xa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xa.copy(e.center).add(pu)),this.expandByPoint(xa.copy(e.center).sub(pu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Os=new O,mu=new O,Dc=new O,or=new O,gu=new O,Nc=new O,xu=new O;class Br{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Os.copy(this.origin).addScaledVector(this.direction,t),Os.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){mu.copy(e).add(t).multiplyScalar(.5),Dc.copy(t).sub(e).normalize(),or.copy(this.origin).sub(mu);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Dc),a=or.dot(this.direction),c=-or.dot(Dc),l=or.lengthSq(),u=Math.abs(1-o*o);let f,h,m,x;if(u>0)if(f=o*c-a,h=o*a-c,x=r*u,f>=0)if(h>=-x)if(h<=x){const M=1/u;f*=M,h*=M,m=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*c)+l;else h<=-x?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+h*(h+2*c)+l):h<=x?(f=0,h=Math.min(Math.max(-r,-c),r),m=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(mu).addScaledVector(Dc,h),m}intersectSphere(e,t){Os.subVectors(e.center,this.origin);const n=Os.dot(this.direction),i=Os.dot(Os)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Os)!==null}intersectTriangle(e,t,n,i,r){gu.subVectors(t,e),Nc.subVectors(n,e),xu.crossVectors(gu,Nc);let o=this.direction.dot(xu),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;or.subVectors(this.origin,e);const c=a*this.direction.dot(Nc.crossVectors(or,Nc));if(c<0)return null;const l=a*this.direction.dot(gu.cross(or));if(l<0||c+l>o)return null;const u=-a*or.dot(xu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class bt{constructor(e,t,n,i,r,o,a,c,l,u,f,h,m,x,M,g){bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,f,h,m,x,M,g)}set(e,t,n,i,r,o,a,c,l,u,f,h,m,x,M,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=h,p[3]=m,p[7]=x,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/ro.setFromMatrixColumn(e,0).length(),r=1/ro.setFromMatrixColumn(e,1).length(),o=1/ro.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=o*u,m=o*f,x=a*u,M=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=m+x*l,t[5]=h-M*l,t[9]=-a*c,t[2]=M-h*l,t[6]=x+m*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*u,m=c*f,x=l*u,M=l*f;t[0]=h+M*a,t[4]=x*a-m,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-x,t[6]=M+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*u,m=c*f,x=l*u,M=l*f;t[0]=h-M*a,t[4]=-o*f,t[8]=x+m*a,t[1]=m+x*a,t[5]=o*u,t[9]=M-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*u,m=o*f,x=a*u,M=a*f;t[0]=c*u,t[4]=x*l-m,t[8]=h*l+M,t[1]=c*f,t[5]=M*l+h,t[9]=m*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,m=o*l,x=a*c,M=a*l;t[0]=c*u,t[4]=M-h*f,t[8]=x*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*f+x,t[10]=h-M*f}else if(e.order==="XZY"){const h=o*c,m=o*l,x=a*c,M=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+M,t[5]=o*u,t[9]=m*f-x,t[2]=x*f-m,t[6]=a*u,t[10]=M*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(x1,e,v1)}lookAt(e,t,n){const i=this.elements;return Si.subVectors(e,t),Si.lengthSq()===0&&(Si.z=1),Si.normalize(),ar.crossVectors(n,Si),ar.lengthSq()===0&&(Math.abs(n.z)===1?Si.x+=1e-4:Si.z+=1e-4,Si.normalize(),ar.crossVectors(n,Si)),ar.normalize(),Uc.crossVectors(Si,ar),i[0]=ar.x,i[4]=Uc.x,i[8]=Si.x,i[1]=ar.y,i[5]=Uc.y,i[9]=Si.y,i[2]=ar.z,i[6]=Uc.z,i[10]=Si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],m=n[13],x=n[2],M=n[6],g=n[10],p=n[14],S=n[3],b=n[7],v=n[11],C=n[15],w=i[0],T=i[4],L=i[8],R=i[12],A=i[1],z=i[5],N=i[9],k=i[13],H=i[2],q=i[6],X=i[10],K=i[14],j=i[3],ae=i[7],fe=i[11],he=i[15];return r[0]=o*w+a*A+c*H+l*j,r[4]=o*T+a*z+c*q+l*ae,r[8]=o*L+a*N+c*X+l*fe,r[12]=o*R+a*k+c*K+l*he,r[1]=u*w+f*A+h*H+m*j,r[5]=u*T+f*z+h*q+m*ae,r[9]=u*L+f*N+h*X+m*fe,r[13]=u*R+f*k+h*K+m*he,r[2]=x*w+M*A+g*H+p*j,r[6]=x*T+M*z+g*q+p*ae,r[10]=x*L+M*N+g*X+p*fe,r[14]=x*R+M*k+g*K+p*he,r[3]=S*w+b*A+v*H+C*j,r[7]=S*T+b*z+v*q+C*ae,r[11]=S*L+b*N+v*X+C*fe,r[15]=S*R+b*k+v*K+C*he,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],m=e[14],x=e[3],M=e[7],g=e[11],p=e[15];return x*(+r*c*f-i*l*f-r*a*h+n*l*h+i*a*m-n*c*m)+M*(+t*c*m-t*l*h+r*o*h-i*o*m+i*l*u-r*c*u)+g*(+t*l*f-t*a*m-r*o*f+n*o*m+r*a*u-n*l*u)+p*(-i*a*u-t*c*f+t*a*h+i*o*f-n*o*h+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],m=e[11],x=e[12],M=e[13],g=e[14],p=e[15],S=f*g*l-M*h*l+M*c*m-a*g*m-f*c*p+a*h*p,b=x*h*l-u*g*l-x*c*m+o*g*m+u*c*p-o*h*p,v=u*M*l-x*f*l+x*a*m-o*M*m-u*a*p+o*f*p,C=x*f*c-u*M*c-x*a*h+o*M*h+u*a*g-o*f*g,w=t*S+n*b+i*v+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=S*T,e[1]=(M*h*r-f*g*r-M*i*m+n*g*m+f*i*p-n*h*p)*T,e[2]=(a*g*r-M*c*r+M*i*l-n*g*l-a*i*p+n*c*p)*T,e[3]=(f*c*r-a*h*r-f*i*l+n*h*l+a*i*m-n*c*m)*T,e[4]=b*T,e[5]=(u*g*r-x*h*r+x*i*m-t*g*m-u*i*p+t*h*p)*T,e[6]=(x*c*r-o*g*r-x*i*l+t*g*l+o*i*p-t*c*p)*T,e[7]=(o*h*r-u*c*r+u*i*l-t*h*l-o*i*m+t*c*m)*T,e[8]=v*T,e[9]=(x*f*r-u*M*r-x*n*m+t*M*m+u*n*p-t*f*p)*T,e[10]=(o*M*r-x*a*r+x*n*l-t*M*l-o*n*p+t*a*p)*T,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*m-t*a*m)*T,e[12]=C*T,e[13]=(u*M*i-x*f*i+x*n*h-t*M*h-u*n*g+t*f*g)*T,e[14]=(x*a*i-o*M*i-x*n*c+t*M*c+o*n*g-t*a*g)*T,e[15]=(o*f*i-u*a*i+u*n*c-t*f*c-o*n*h+t*a*h)*T,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,h=r*l,m=r*u,x=r*f,M=o*u,g=o*f,p=a*f,S=c*l,b=c*u,v=c*f,C=n.x,w=n.y,T=n.z;return i[0]=(1-(M+p))*C,i[1]=(m+v)*C,i[2]=(x-b)*C,i[3]=0,i[4]=(m-v)*w,i[5]=(1-(h+p))*w,i[6]=(g+S)*w,i[7]=0,i[8]=(x+b)*T,i[9]=(g-S)*T,i[10]=(1-(h+M))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=ro.set(i[0],i[1],i[2]).length();const o=ro.set(i[4],i[5],i[6]).length(),a=ro.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Ji.copy(this);const l=1/r,u=1/o,f=1/a;return Ji.elements[0]*=l,Ji.elements[1]*=l,Ji.elements[2]*=l,Ji.elements[4]*=u,Ji.elements[5]*=u,Ji.elements[6]*=u,Ji.elements[8]*=f,Ji.elements[9]*=f,Ji.elements[10]*=f,t.setFromRotationMatrix(Ji),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Ys){const c=this.elements,l=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i);let m,x;if(a===Ys)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Sl)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Ys){const c=this.elements,l=1/(t-e),u=1/(n-i),f=1/(o-r),h=(t+e)*l,m=(n+i)*u;let x,M;if(a===Ys)x=(o+r)*f,M=-2*f;else if(a===Sl)x=r*f,M=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=M,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ro=new O,Ji=new bt,x1=new O(0,0,0),v1=new O(1,1,1),ar=new O,Uc=new O,Si=new O,Dd=new bt,Nd=new Es;class ss{constructor(e=0,t=0,n=0,i=ss.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],f=i[2],h=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-kt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nd.setFromEuler(this),this.setFromQuaternion(Nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ss.DEFAULT_ORDER="XYZ";class uh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let y1=0;const Ud=new O,oo=new Es,Bs=new bt,Fc=new O,va=new O,_1=new O,b1=new Es,Fd=new O(1,0,0),kd=new O(0,1,0),zd=new O(0,0,1),Od={type:"added"},M1={type:"removed"},ao={type:"childadded",child:null},vu={type:"childremoved",child:null};class fn extends jo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fn.DEFAULT_UP.clone();const e=new O,t=new ss,n=new Es,i=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new bt},normalMatrix:{value:new Dt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=fn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oo.setFromAxisAngle(e,t),this.quaternion.multiply(oo),this}rotateOnWorldAxis(e,t){return oo.setFromAxisAngle(e,t),this.quaternion.premultiply(oo),this}rotateX(e){return this.rotateOnAxis(Fd,e)}rotateY(e){return this.rotateOnAxis(kd,e)}rotateZ(e){return this.rotateOnAxis(zd,e)}translateOnAxis(e,t){return Ud.copy(e).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fd,e)}translateY(e){return this.translateOnAxis(kd,e)}translateZ(e){return this.translateOnAxis(zd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fc.copy(e):Fc.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bs.lookAt(va,Fc,this.up):Bs.lookAt(Fc,va,this.up),this.quaternion.setFromRotationMatrix(Bs),i&&(Bs.extractRotation(i.matrixWorld),oo.setFromRotationMatrix(Bs),this.quaternion.premultiply(oo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Od),ao.child=e,this.dispatchEvent(ao),ao.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(M1),vu.child=e,this.dispatchEvent(vu),vu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Od),ao.child=e,this.dispatchEvent(ao),ao.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,e,_1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,b1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),m=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}fn.DEFAULT_UP=new O(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qi=new O,Hs=new O,yu=new O,Vs=new O,co=new O,lo=new O,Bd=new O,_u=new O,bu=new O,Mu=new O,wu=new jt,Su=new jt,Eu=new jt;class Ri{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Qi.subVectors(e,t),i.cross(Qi);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Qi.subVectors(i,t),Hs.subVectors(n,t),yu.subVectors(e,t);const o=Qi.dot(Qi),a=Qi.dot(Hs),c=Qi.dot(yu),l=Hs.dot(Hs),u=Hs.dot(yu),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const h=1/f,m=(l*c-a*u)*h,x=(o*u-a*c)*h;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Vs)===null?!1:Vs.x>=0&&Vs.y>=0&&Vs.x+Vs.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Vs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vs.x),c.addScaledVector(o,Vs.y),c.addScaledVector(a,Vs.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return wu.setScalar(0),Su.setScalar(0),Eu.setScalar(0),wu.fromBufferAttribute(e,t),Su.fromBufferAttribute(e,n),Eu.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(wu,r.x),o.addScaledVector(Su,r.y),o.addScaledVector(Eu,r.z),o}static isFrontFacing(e,t,n,i){return Qi.subVectors(n,t),Hs.subVectors(e,t),Qi.cross(Hs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qi.subVectors(this.c,this.b),Hs.subVectors(this.a,this.b),Qi.cross(Hs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ri.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Ri.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;co.subVectors(i,n),lo.subVectors(r,n),_u.subVectors(e,n);const c=co.dot(_u),l=lo.dot(_u);if(c<=0&&l<=0)return t.copy(n);bu.subVectors(e,i);const u=co.dot(bu),f=lo.dot(bu);if(u>=0&&f<=u)return t.copy(i);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(co,o);Mu.subVectors(e,r);const m=co.dot(Mu),x=lo.dot(Mu);if(x>=0&&m<=x)return t.copy(r);const M=m*l-c*x;if(M<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(lo,a);const g=u*x-m*f;if(g<=0&&f-u>=0&&m-x>=0)return Bd.subVectors(r,i),a=(f-u)/(f-u+(m-x)),t.copy(i).addScaledVector(Bd,a);const p=1/(g+M+h);return o=M*p,a=h*p,t.copy(n).addScaledVector(co,o).addScaledVector(lo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const D0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cr={h:0,s:0,l:0},kc={h:0,s:0,l:0};function Tu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class gt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Zt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Zt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Zt.workingColorSpace){if(e=lh(e,1),t=kt(t,0,1),n=kt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Tu(o,r,e+1/3),this.g=Tu(o,r,e),this.b=Tu(o,r,e-1/3)}return Zt.toWorkingColorSpace(this,i),this}setStyle(e,t=Tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){const n=D0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}copyLinearToSRGB(e){return this.r=Io(e.r),this.g=Io(e.g),this.b=Io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return Zt.fromWorkingColorSpace(ii.copy(this),e),Math.round(kt(ii.r*255,0,255))*65536+Math.round(kt(ii.g*255,0,255))*256+Math.round(kt(ii.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Zt.workingColorSpace){Zt.fromWorkingColorSpace(ii.copy(this),t);const n=ii.r,i=ii.g,r=ii.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(ii.copy(this),t),e.r=ii.r,e.g=ii.g,e.b=ii.b,e}getStyle(e=Tn){Zt.fromWorkingColorSpace(ii.copy(this),e);const t=ii.r,n=ii.g,i=ii.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(cr),this.setHSL(cr.h+e,cr.s+t,cr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(cr),e.getHSL(kc);const n=Oa(cr.h,kc.h,t),i=Oa(cr.s,kc.s,t),r=Oa(cr.l,kc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ii=new gt;gt.NAMES=D0;let w1=0;class Hi extends jo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=Po,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nf,this.blendDst=sf,this.blendEquation=Nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Po&&(n.blending=this.blending),this.side!==Ms&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nf&&(n.blendSrc=this.blendSrc),this.blendDst!==sf&&(n.blendDst=this.blendDst),this.blendEquation!==Nr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Td&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==eo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==eo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==eo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Cn extends Hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=m0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const kn=new O,zc=new tt;class xn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vf,this.updateRanges=[],this.gpuType=is,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zc.fromBufferAttribute(this,t),zc.applyMatrix3(e),this.setXY(t,zc.x,zc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix3(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ns(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ln(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ns(t,this.array)),t}setX(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ns(t,this.array)),t}setY(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ns(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ns(t,this.array)),t}setW(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ln(t,this.array),n=ln(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ln(t,this.array),n=ln(n,this.array),i=ln(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ln(t,this.array),n=ln(n,this.array),i=ln(i,this.array),r=ln(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vf&&(e.usage=this.usage),e}}class N0 extends xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class U0 extends xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class $t extends xn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let S1=0;const Ni=new bt,Au=new fn,uo=new O,Ei=new zn,ya=new zn,Yn=new O;class on extends jo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S1++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(P0(e)?U0:N0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,t,n){return Ni.makeTranslation(e,t,n),this.applyMatrix4(Ni),this}scale(e,t,n){return Ni.makeScale(e,t,n),this.applyMatrix4(Ni),this}lookAt(e){return Au.lookAt(e),Au.updateMatrix(),this.applyMatrix4(Au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Yn.addVectors(this.boundingBox.min,Ei.min),this.boundingBox.expandByPoint(Yn),Yn.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(Yn)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(Ei.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ya.setFromBufferAttribute(a),this.morphTargetsRelative?(Yn.addVectors(Ei.min,ya.min),Ei.expandByPoint(Yn),Yn.addVectors(Ei.max,ya.max),Ei.expandByPoint(Yn)):(Ei.expandByPoint(ya.min),Ei.expandByPoint(ya.max))}Ei.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Yn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Yn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Yn.fromBufferAttribute(a,l),c&&(uo.fromBufferAttribute(e,l),Yn.add(uo)),i=Math.max(i,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new O,c[L]=new O;const l=new O,u=new O,f=new O,h=new tt,m=new tt,x=new tt,M=new O,g=new O;function p(L,R,A){l.fromBufferAttribute(n,L),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,A),h.fromBufferAttribute(r,L),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,A),u.sub(l),f.sub(l),m.sub(h),x.sub(h);const z=1/(m.x*x.y-x.x*m.y);isFinite(z)&&(M.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(z),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(z),a[L].add(M),a[R].add(M),a[A].add(M),c[L].add(g),c[R].add(g),c[A].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let L=0,R=S.length;L<R;++L){const A=S[L],z=A.start,N=A.count;for(let k=z,H=z+N;k<H;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const b=new O,v=new O,C=new O,w=new O;function T(L){C.fromBufferAttribute(i,L),w.copy(C);const R=a[L];b.copy(R),b.sub(C.multiplyScalar(C.dot(R))).normalize(),v.crossVectors(w,R);const z=v.dot(c[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,z)}for(let L=0,R=S.length;L<R;++L){const A=S[L],z=A.start,N=A.count;for(let k=z,H=z+N;k<H;k+=3)T(e.getX(k+0)),T(e.getX(k+1)),T(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);const i=new O,r=new O,o=new O,a=new O,c=new O,l=new O,u=new O,f=new O;if(e)for(let h=0,m=e.count;h<m;h+=3){const x=e.getX(h+0),M=e.getX(h+1),g=e.getX(h+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,m=t.count;h<m;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yn.fromBufferAttribute(e,t),Yn.normalize(),e.setXYZ(t,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let m=0,x=0;for(let M=0,g=c.length;M<g;M++){a.isInterleavedBufferAttribute?m=c[M]*a.data.stride+a.offset:m=c[M]*u;for(let p=0;p<u;p++)h[x++]=l[m++]}return new xn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new on,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],m=e(h,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const m=l[f];u.push(m.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],f=r[l];for(let h=0,m=f.length;h<m;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hd=new bt,Ar=new Br,Oc=new rs,Vd=new O,Bc=new O,Hc=new O,Vc=new O,Ru=new O,Gc=new O,Gd=new O,Wc=new O;class lt extends fn{constructor(e=new on,t=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Gc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],f=r[c];u!==0&&(Ru.fromBufferAttribute(f,e),o?Gc.addScaledVector(Ru,u):Gc.addScaledVector(Ru.sub(t),u))}t.add(Gc)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oc.copy(n.boundingSphere),Oc.applyMatrix4(r),Ar.copy(e.ray).recast(e.near),!(Oc.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(Oc,Vd)===null||Ar.origin.distanceToSquared(Vd)>(e.far-e.near)**2))&&(Hd.copy(r).invert(),Ar.copy(e.ray).applyMatrix4(Hd),!(n.boundingBox!==null&&Ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ar)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,M=h.length;x<M;x++){const g=h[x],p=o[g.materialIndex],S=Math.max(g.start,m.start),b=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let v=S,C=b;v<C;v+=3){const w=a.getX(v),T=a.getX(v+1),L=a.getX(v+2);i=Xc(this,p,e,n,l,u,f,w,T,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const x=Math.max(0,m.start),M=Math.min(a.count,m.start+m.count);for(let g=x,p=M;g<p;g+=3){const S=a.getX(g),b=a.getX(g+1),v=a.getX(g+2);i=Xc(this,o,e,n,l,u,f,S,b,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,M=h.length;x<M;x++){const g=h[x],p=o[g.materialIndex],S=Math.max(g.start,m.start),b=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let v=S,C=b;v<C;v+=3){const w=v,T=v+1,L=v+2;i=Xc(this,p,e,n,l,u,f,w,T,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const x=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let g=x,p=M;g<p;g+=3){const S=g,b=g+1,v=g+2;i=Xc(this,o,e,n,l,u,f,S,b,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function E1(s,e,t,n,i,r,o,a){let c;if(e.side===hi?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Ms,a),c===null)return null;Wc.copy(a),Wc.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Wc);return l<t.near||l>t.far?null:{distance:l,point:Wc.clone(),object:s}}function Xc(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Bc),s.getVertexPosition(c,Hc),s.getVertexPosition(l,Vc);const u=E1(s,e,t,n,Bc,Hc,Vc,Gd);if(u){const f=new O;Ri.getBarycoord(Gd,Bc,Hc,Vc,f),i&&(u.uv=Ri.getInterpolatedAttribute(i,a,c,l,f,new tt)),r&&(u.uv1=Ri.getInterpolatedAttribute(r,a,c,l,f,new tt)),o&&(u.normal=Ri.getInterpolatedAttribute(o,a,c,l,f,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new O,materialIndex:0};Ri.getNormal(Bc,Hc,Vc,h.normal),u.face=h,u.barycoord=f}return u}class Ks extends on{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],f=[];let h=0,m=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,i,o,2),x("x","z","y",1,-1,e,n,-t,i,o,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(f,2));function x(M,g,p,S,b,v,C,w,T,L,R){const A=v/T,z=C/L,N=v/2,k=C/2,H=w/2,q=T+1,X=L+1;let K=0,j=0;const ae=new O;for(let fe=0;fe<X;fe++){const he=fe*z-k;for(let Ie=0;Ie<q;Ie++){const Be=Ie*A-N;ae[M]=Be*S,ae[g]=he*b,ae[p]=H,l.push(ae.x,ae.y,ae.z),ae[M]=0,ae[g]=0,ae[p]=w>0?1:-1,u.push(ae.x,ae.y,ae.z),f.push(Ie/T),f.push(1-fe/L),K+=1}}for(let fe=0;fe<L;fe++)for(let he=0;he<T;he++){const Ie=h+he+q*fe,Be=h+he+q*(fe+1),ue=h+(he+1)+q*(fe+1),be=h+(he+1)+q*fe;c.push(Ie,Be,be),c.push(Be,ue,be),j+=6}a.addGroup(m,j,R),m+=j,h+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ks(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Vo(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function ui(s){const e={};for(let t=0;t<s.length;t++){const n=Vo(s[t]);for(const i in n)e[i]=n[i]}return e}function T1(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function F0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Zt.workingColorSpace}const A1={clone:Vo,merge:ui};var R1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class On extends Hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R1,this.fragmentShader=C1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vo(e.uniforms),this.uniformsGroups=T1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class k0 extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Ys}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const lr=new O,Wd=new tt,Xd=new tt;class jn extends k0{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(za*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ho*2*Math.atan(Math.tan(za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lr.x,lr.y).multiplyScalar(-e/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lr.x,lr.y).multiplyScalar(-e/lr.z)}getViewSize(e,t){return this.getViewBounds(e,Wd,Xd),t.subVectors(Xd,Wd)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(za*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const fo=-90,ho=1;class P1 extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new jn(fo,ho,e,t);i.layers=this.layers,this.add(i);const r=new jn(fo,ho,e,t);r.layers=this.layers,this.add(r);const o=new jn(fo,ho,e,t);o.layers=this.layers,this.add(o);const a=new jn(fo,ho,e,t);a.layers=this.layers,this.add(a);const c=new jn(fo,ho,e,t);c.layers=this.layers,this.add(c);const l=new jn(fo,ho,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Ys)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Sl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(f,h,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class z0 extends Rn{constructor(e,t,n,i,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:ko,super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class L1 extends Mr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new z0(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_i}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ks(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:Vo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hi,blending:vr});r.uniforms.tEquirect.value=t;const o=new lt(i,r),a=t.minFilter;return t.minFilter===qs&&(t.minFilter=_i),new P1(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class _r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new gt(e),this.near=t,this.far=n}clone(){return new _r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class O0 extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class fh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vf,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ci=new O;class Hr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix4(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyNormalMatrix(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.transformDirection(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ns(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ln(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ln(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ln(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ln(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ln(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ns(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ns(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ns(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ns(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ln(t,this.array),n=ln(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ln(t,this.array),n=ln(n,this.array),i=ln(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ln(t,this.array),n=ln(n,this.array),i=ln(i,this.array),r=ln(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new xn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Hr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class B0 extends Hi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let po;const _a=new O,mo=new O,go=new O,xo=new tt,ba=new tt,H0=new bt,qc=new O,Ma=new O,Yc=new O,qd=new tt,Cu=new tt,Yd=new tt;class I1 extends fn{constructor(e=new B0){if(super(),this.isSprite=!0,this.type="Sprite",po===void 0){po=new on;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fh(t,5);po.setIndex([0,1,2,0,2,3]),po.setAttribute("position",new Hr(n,3,0,!1)),po.setAttribute("uv",new Hr(n,2,3,!1))}this.geometry=po,this.material=e,this.center=new tt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mo.setFromMatrixScale(this.matrixWorld),H0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),go.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mo.multiplyScalar(-go.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;jc(qc.set(-.5,-.5,0),go,o,mo,i,r),jc(Ma.set(.5,-.5,0),go,o,mo,i,r),jc(Yc.set(.5,.5,0),go,o,mo,i,r),qd.set(0,0),Cu.set(1,0),Yd.set(1,1);let a=e.ray.intersectTriangle(qc,Ma,Yc,!1,_a);if(a===null&&(jc(Ma.set(-.5,.5,0),go,o,mo,i,r),Cu.set(0,1),a=e.ray.intersectTriangle(qc,Yc,Ma,!1,_a),a===null))return;const c=e.ray.origin.distanceTo(_a);c<e.near||c>e.far||t.push({distance:c,point:_a.clone(),uv:Ri.getInterpolation(_a,qc,Ma,Yc,qd,Cu,Yd,new tt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function jc(s,e,t,n,i,r){xo.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(ba.x=r*xo.x-i*xo.y,ba.y=i*xo.x+r*xo.y):ba.copy(xo),s.copy(e),s.x+=ba.x,s.y+=ba.y,s.applyMatrix4(H0)}const jd=new O,$d=new jt,Kd=new jt,D1=new O,Zd=new bt,$c=new O,Pu=new rs,Jd=new bt,Lu=new Br;class ec extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=hf,this.bindMatrix=new bt,this.bindMatrixInverse=new bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new zn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$c),this.boundingBox.expandByPoint($c)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rs),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$c),this.boundingSphere.expandByPoint($c)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pu.copy(this.boundingSphere),Pu.applyMatrix4(i),e.ray.intersectsSphere(Pu)!==!1&&(Jd.copy(i).invert(),Lu.copy(e.ray).applyMatrix4(Jd),!(this.boundingBox!==null&&Lu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Lu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new jt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===hf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;$d.fromBufferAttribute(i.attributes.skinIndex,e),Kd.fromBufferAttribute(i.attributes.skinWeight,e),jd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Kd.getComponent(r);if(o!==0){const a=$d.getComponent(r);Zd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(D1.copy(jd).applyMatrix4(Zd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class V0 extends fn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class hh extends Rn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=di,u=di,f,h){super(null,o,a,c,l,u,i,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Qd=new bt,N1=new bt;class dh{constructor(e=[],t=[]){this.uuid=Bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new bt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new bt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:N1;Qd.multiplyMatrices(a,t[r]),Qd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new dh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new hh(t,e,e,Oi,is);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new V0),this.bones.push(o),this.boneInverses.push(new bt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Gf extends xn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const vo=new bt,ep=new bt,Kc=[],tp=new zn,U1=new bt,wa=new lt,Sa=new rs;class Gi extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,U1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vo),tp.copy(e.boundingBox).applyMatrix4(vo),this.boundingBox.union(tp)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vo),Sa.copy(e.boundingSphere).applyMatrix4(vo),this.boundingSphere.union(Sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sa.copy(this.boundingSphere),Sa.applyMatrix4(n),e.ray.intersectsSphere(Sa)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,vo),ep.multiplyMatrices(n,vo),wa.matrixWorld=ep,wa.raycast(e,Kc);for(let o=0,a=Kc.length;o<a;o++){const c=Kc[o];c.instanceId=r,c.object=this,t.push(c)}Kc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new hh(new Float32Array(i*this.count),i,this.count,Rl,is));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Iu=new O,F1=new O,k1=new Dt;class hr{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Iu.subVectors(n,t).cross(F1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Iu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||k1.getNormalMatrix(e),i=this.coplanarPoint(Iu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Rr=new rs,Zc=new O;class Cl{constructor(e=new hr,t=new hr,n=new hr,i=new hr,r=new hr,o=new hr){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ys){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],u=i[5],f=i[6],h=i[7],m=i[8],x=i[9],M=i[10],g=i[11],p=i[12],S=i[13],b=i[14],v=i[15];if(n[0].setComponents(c-r,h-l,g-m,v-p).normalize(),n[1].setComponents(c+r,h+l,g+m,v+p).normalize(),n[2].setComponents(c+o,h+u,g+x,v+S).normalize(),n[3].setComponents(c-o,h-u,g-x,v-S).normalize(),n[4].setComponents(c-a,h-f,g-M,v-b).normalize(),t===Ys)n[5].setComponents(c+a,h+f,g+M,v+b).normalize();else if(t===Sl)n[5].setComponents(a,f,M,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(e){return Rr.center.set(0,0,0),Rr.radius=.7071067811865476,Rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Zc.x=i.normal.x>0?e.max.x:e.min.x,Zc.y=i.normal.y>0?e.max.y:e.min.y,Zc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Zc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Pl extends Hi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const El=new O,Tl=new O,np=new bt,Ea=new Br,Jc=new rs,Du=new O,ip=new O;class ph extends fn{constructor(e=new on,t=new Pl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)El.fromBufferAttribute(t,i-1),Tl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=El.distanceTo(Tl);e.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jc.copy(n.boundingSphere),Jc.applyMatrix4(i),Jc.radius+=r,e.ray.intersectsSphere(Jc)===!1)return;np.copy(i).invert(),Ea.copy(e.ray).applyMatrix4(np);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const m=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let M=m,g=x-1;M<g;M+=l){const p=u.getX(M),S=u.getX(M+1),b=Qc(this,e,Ea,c,p,S);b&&t.push(b)}if(this.isLineLoop){const M=u.getX(x-1),g=u.getX(m),p=Qc(this,e,Ea,c,M,g);p&&t.push(p)}}else{const m=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let M=m,g=x-1;M<g;M+=l){const p=Qc(this,e,Ea,c,M,M+1);p&&t.push(p)}if(this.isLineLoop){const M=Qc(this,e,Ea,c,x-1,m);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Qc(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(El.fromBufferAttribute(o,i),Tl.fromBufferAttribute(o,r),t.distanceSqToSegment(El,Tl,Du,ip)>n)return;Du.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Du);if(!(c<e.near||c>e.far))return{distance:c,point:ip.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const sp=new O,rp=new O;class mh extends ph{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)sp.fromBufferAttribute(t,i),rp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+sp.distanceTo(rp);e.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class z1 extends ph{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class G0 extends Hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const op=new bt,Wf=new Br,el=new rs,tl=new O;class gh extends fn{constructor(e=new on,t=new G0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(i),el.radius+=r,e.ray.intersectsSphere(el)===!1)return;op.copy(i).invert(),Wf.copy(e.ray).applyMatrix4(op);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let x=h,M=m;x<M;x++){const g=l.getX(x);tl.fromBufferAttribute(f,g),ap(tl,g,c,i,e,t,this)}}else{const h=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=h,M=m;x<M;x++)tl.fromBufferAttribute(f,x),ap(tl,x,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ap(s,e,t,n,i,r,o){const a=Wf.distanceSqToPoint(s);if(a<t){const c=new O;Wf.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class et extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class vl extends Rn{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class W0 extends Rn{constructor(e,t,n,i,r,o,a,c,l,u=Lo){if(u!==Lo&&u!==Bo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Lo&&(n=Or),n===void 0&&u===Bo&&(n=Oo),super(null,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:di,this.minFilter=c!==void 0?c:di,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ts{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],h=n[i+1]-u,m=(o-u)/h;return(i+m)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new tt:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new O,i=[],r=[],o=[],a=new O,c=new bt;for(let m=0;m<=e;m++){const x=m/e;i[m]=this.getTangentAt(x,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(kt(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,x))}o[m].crossVectors(i[m],r[m])}if(t===!0){let m=Math.acos(kt(r[0].dot(r[e]),-1,1));m/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(i[x],m*x)),o[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class xh extends Ts{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new tt){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,m=l-this.aY;c=h*u-m*f+this.aX,l=h*f+m*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class O1 extends xh{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function vh(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,m*=u,i(o,a,h,m)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const nl=new O,Nu=new vh,Uu=new vh,Fu=new vh;class B1 extends Ts{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new O){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(nl.subVectors(i[0],i[1]).add(i[0]),l=nl);const f=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(nl.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=nl),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(f),m),M=Math.pow(f.distanceToSquared(h),m),g=Math.pow(h.distanceToSquared(u),m);M<1e-4&&(M=1),x<1e-4&&(x=M),g<1e-4&&(g=M),Nu.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,x,M,g),Uu.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,x,M,g),Fu.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,x,M,g)}else this.curveType==="catmullrom"&&(Nu.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Uu.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Fu.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Nu.calc(c),Uu.calc(c),Fu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function cp(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function H1(s,e){const t=1-s;return t*t*e}function V1(s,e){return 2*(1-s)*s*e}function G1(s,e){return s*s*e}function Ba(s,e,t,n){return H1(s,e)+V1(s,t)+G1(s,n)}function W1(s,e){const t=1-s;return t*t*t*e}function X1(s,e){const t=1-s;return 3*t*t*s*e}function q1(s,e){return 3*(1-s)*s*s*e}function Y1(s,e){return s*s*s*e}function Ha(s,e,t,n,i){return W1(s,e)+X1(s,t)+q1(s,n)+Y1(s,i)}class X0 extends Ts{constructor(e=new tt,t=new tt,n=new tt,i=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new tt){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ha(e,i.x,r.x,o.x,a.x),Ha(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class j1 extends Ts{constructor(e=new O,t=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ha(e,i.x,r.x,o.x,a.x),Ha(e,i.y,r.y,o.y,a.y),Ha(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class q0 extends Ts{constructor(e=new tt,t=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new tt){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new tt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $1 extends Ts{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Y0 extends Ts{constructor(e=new tt,t=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new tt){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ba(e,i.x,r.x,o.x),Ba(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class K1 extends Ts{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ba(e,i.x,r.x,o.x),Ba(e,i.y,r.y,o.y),Ba(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class j0 extends Ts{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new tt){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(cp(a,c.x,l.x,u.x,f.x),cp(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new tt().fromArray(i))}return this}}var Xf=Object.freeze({__proto__:null,ArcCurve:O1,CatmullRomCurve3:B1,CubicBezierCurve:X0,CubicBezierCurve3:j1,EllipseCurve:xh,LineCurve:q0,LineCurve3:$1,QuadraticBezierCurve:Y0,QuadraticBezierCurve3:K1,SplineCurve:j0});class Z1 extends Ts{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xf[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Xf[i.type]().fromJSON(i))}return this}}class lp extends Z1{constructor(e){super(),this.type="Path",this.currentPoint=new tt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new q0(this.currentPoint.clone(),new tt(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Y0(this.currentPoint.clone(),new tt(e,t),new tt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new X0(this.currentPoint.clone(),new tt(e,t),new tt(n,i),new tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new j0(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new xh(e,t,n,i,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class yh extends on{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new O,u=new tt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const m=n+f/t*i;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Vi extends on{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],f=[],h=[],m=[];let x=0;const M=[],g=n/2;let p=0;S(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(m,2));function S(){const v=new O,C=new O;let w=0;const T=(t-e)/n;for(let L=0;L<=r;L++){const R=[],A=L/r,z=A*(t-e)+e;for(let N=0;N<=i;N++){const k=N/i,H=k*c+a,q=Math.sin(H),X=Math.cos(H);C.x=z*q,C.y=-A*n+g,C.z=z*X,f.push(C.x,C.y,C.z),v.set(q,T,X).normalize(),h.push(v.x,v.y,v.z),m.push(k,1-A),R.push(x++)}M.push(R)}for(let L=0;L<i;L++)for(let R=0;R<r;R++){const A=M[R][L],z=M[R+1][L],N=M[R+1][L+1],k=M[R][L+1];(e>0||R!==0)&&(u.push(A,z,k),w+=3),(t>0||R!==r-1)&&(u.push(z,N,k),w+=3)}l.addGroup(p,w,0),p+=w}function b(v){const C=x,w=new tt,T=new O;let L=0;const R=v===!0?e:t,A=v===!0?1:-1;for(let N=1;N<=i;N++)f.push(0,g*A,0),h.push(0,A,0),m.push(.5,.5),x++;const z=x;for(let N=0;N<=i;N++){const H=N/i*c+a,q=Math.cos(H),X=Math.sin(H);T.x=R*X,T.y=g*A,T.z=R*q,f.push(T.x,T.y,T.z),h.push(0,A,0),w.x=q*.5+.5,w.y=X*.5*A+.5,m.push(w.x,w.y),x++}for(let N=0;N<i;N++){const k=C+N,H=z+N;v===!0?u.push(H,H+1,k):u.push(H+1,H,k),L+=3}l.addGroup(p,L,v===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ll extends Vi{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ll(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Il extends on{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const b=new O,v=new O,C=new O;for(let w=0;w<t.length;w+=3)m(t[w+0],b),m(t[w+1],v),m(t[w+2],C),c(b,v,C,S)}function c(S,b,v,C){const w=C+1,T=[];for(let L=0;L<=w;L++){T[L]=[];const R=S.clone().lerp(v,L/w),A=b.clone().lerp(v,L/w),z=w-L;for(let N=0;N<=z;N++)N===0&&L===w?T[L][N]=R:T[L][N]=R.clone().lerp(A,N/z)}for(let L=0;L<w;L++)for(let R=0;R<2*(w-L)-1;R++){const A=Math.floor(R/2);R%2===0?(h(T[L][A+1]),h(T[L+1][A]),h(T[L][A])):(h(T[L][A+1]),h(T[L+1][A+1]),h(T[L+1][A]))}}function l(S){const b=new O;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(S),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function u(){const S=new O;for(let b=0;b<r.length;b+=3){S.x=r[b+0],S.y=r[b+1],S.z=r[b+2];const v=g(S)/2/Math.PI+.5,C=p(S)/Math.PI+.5;o.push(v,1-C)}x(),f()}function f(){for(let S=0;S<o.length;S+=6){const b=o[S+0],v=o[S+2],C=o[S+4],w=Math.max(b,v,C),T=Math.min(b,v,C);w>.9&&T<.1&&(b<.2&&(o[S+0]+=1),v<.2&&(o[S+2]+=1),C<.2&&(o[S+4]+=1))}}function h(S){r.push(S.x,S.y,S.z)}function m(S,b){const v=S*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function x(){const S=new O,b=new O,v=new O,C=new O,w=new tt,T=new tt,L=new tt;for(let R=0,A=0;R<r.length;R+=9,A+=6){S.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),v.set(r[R+6],r[R+7],r[R+8]),w.set(o[A+0],o[A+1]),T.set(o[A+2],o[A+3]),L.set(o[A+4],o[A+5]),C.copy(S).add(b).add(v).divideScalar(3);const z=g(C);M(w,A+0,S,z),M(T,A+2,b,z),M(L,A+4,v,z)}}function M(S,b,v,C){C<0&&S.x===1&&(o[b]=S.x-1),v.x===0&&v.z===0&&(o[b]=C/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Il(e.vertices,e.indices,e.radius,e.details)}}class Dl extends lp{constructor(e){super(e),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new lp().fromJSON(i))}return this}}const J1={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=$0(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,f,h,m;if(n&&(r=ix(s,e,r,t)),s.length>80*t){a=l=s[0],c=u=s[1];for(let x=t;x<i;x+=t)f=s[x],h=s[x+1],f<a&&(a=f),h<c&&(c=h),f>l&&(l=f),h>u&&(u=h);m=Math.max(l-a,u-c),m=m!==0?32767/m:0}return $a(r,o,t,a,c,m,0),o}};function $0(s,e,t,n,i){let r,o;if(i===px(s,e,t,n)>0)for(r=e;r<t;r+=n)o=up(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=up(r,s[r],s[r+1],o);return o&&Nl(o,o.next)&&(Za(o),o=o.next),o}function Vr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Nl(t,t.next)||An(t.prev,t,t.next)===0)){if(Za(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $a(s,e,t,n,i,r,o){if(!s)return;!o&&r&&cx(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?ex(s,n,i,r):Q1(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),Za(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=tx(Vr(s),e,t),$a(s,e,t,n,i,r,2)):o===2&&nx(s,e,t,n,i,r):$a(Vr(s),e,t,n,i,r,1);break}}}function Q1(s){const e=s.prev,t=s,n=s.next;if(An(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=i<r?i<o?i:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,h=i>r?i>o?i:o:r>o?r:o,m=a>c?a>l?a:l:c>l?c:l;let x=n.next;for(;x!==e;){if(x.x>=u&&x.x<=h&&x.y>=f&&x.y<=m&&To(i,a,r,c,o,l,x.x,x.y)&&An(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function ex(s,e,t,n){const i=s.prev,r=s,o=s.next;if(An(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,u=i.y,f=r.y,h=o.y,m=a<c?a<l?a:l:c<l?c:l,x=u<f?u<h?u:h:f<h?f:h,M=a>c?a>l?a:l:c>l?c:l,g=u>f?u>h?u:h:f>h?f:h,p=qf(m,x,e,t,n),S=qf(M,g,e,t,n);let b=s.prevZ,v=s.nextZ;for(;b&&b.z>=p&&v&&v.z<=S;){if(b.x>=m&&b.x<=M&&b.y>=x&&b.y<=g&&b!==i&&b!==o&&To(a,u,c,f,l,h,b.x,b.y)&&An(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=m&&v.x<=M&&v.y>=x&&v.y<=g&&v!==i&&v!==o&&To(a,u,c,f,l,h,v.x,v.y)&&An(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=m&&b.x<=M&&b.y>=x&&b.y<=g&&b!==i&&b!==o&&To(a,u,c,f,l,h,b.x,b.y)&&An(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=S;){if(v.x>=m&&v.x<=M&&v.y>=x&&v.y<=g&&v!==i&&v!==o&&To(a,u,c,f,l,h,v.x,v.y)&&An(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function tx(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Nl(i,r)&&K0(i,n,n.next,r)&&Ka(i,r)&&Ka(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Za(n),Za(n.next),n=s=r),n=n.next}while(n!==s);return Vr(n)}function nx(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fx(o,a)){let c=Z0(o,a);o=Vr(o,o.next),c=Vr(c,c.next),$a(o,e,t,n,i,r,0),$a(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function ix(s,e,t,n){const i=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=$0(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(ux(l));for(i.sort(sx),r=0;r<i.length;r++)t=rx(i[r],t);return t}function sx(s,e){return s.x-e.x}function rx(s,e){const t=ox(s,e);if(!t)return e;const n=Z0(t,s);return Vr(n,n.next),Vr(t,t.next)}function ox(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const h=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=r&&h>n&&(n=h,i=t.x<t.next.x?t:t.next,h===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let u=1/0,f;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&To(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),Ka(t,s)&&(f<u||f===u&&(t.x>i.x||t.x===i.x&&ax(i,t)))&&(i=t,u=f)),t=t.next;while(t!==a);return i}function ax(s,e){return An(s.prev,s,e.prev)<0&&An(e.next,s,s.next)<0}function cx(s,e,t,n){let i=s;do i.z===0&&(i.z=qf(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,lx(i)}function lx(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function qf(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function ux(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function To(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function fx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!hx(s,e)&&(Ka(s,e)&&Ka(e,s)&&dx(s,e)&&(An(s.prev,s,e.prev)||An(s,e.prev,e))||Nl(s,e)&&An(s.prev,s,s.next)>0&&An(e.prev,e,e.next)>0)}function An(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Nl(s,e){return s.x===e.x&&s.y===e.y}function K0(s,e,t,n){const i=sl(An(s,e,t)),r=sl(An(s,e,n)),o=sl(An(t,n,s)),a=sl(An(t,n,e));return!!(i!==r&&o!==a||i===0&&il(s,t,e)||r===0&&il(s,n,e)||o===0&&il(t,s,n)||a===0&&il(t,e,n))}function il(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function sl(s){return s>0?1:s<0?-1:0}function hx(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&K0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ka(s,e){return An(s.prev,s,s.next)<0?An(s,e,s.next)>=0&&An(s,s.prev,e)>=0:An(s,e,s.prev)<0||An(s,s.next,e)<0}function dx(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Z0(s,e){const t=new Yf(s.i,s.x,s.y),n=new Yf(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function up(s,e,t,n){const i=new Yf(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Za(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Yf(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function px(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Va{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Va.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];fp(e),hp(n,e);let o=e.length;t.forEach(fp);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,hp(n,t[c]);const a=J1.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function fp(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function hp(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class tc extends on{constructor(e=new Dl([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new $t(i,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:m-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:mx;let b,v=!1,C,w,T,L;p&&(b=p.getSpacedPoints(u),v=!0,h=!1,C=p.computeFrenetFrames(u,!1),w=new O,T=new O,L=new O),h||(g=0,m=0,x=0,M=0);const R=a.extractPoints(l);let A=R.shape;const z=R.holes;if(!Va.isClockWise(A)){A=A.reverse();for(let me=0,_=z.length;me<_;me++){const V=z[me];Va.isClockWise(V)&&(z[me]=V.reverse())}}const k=Va.triangulateShape(A,z),H=A;for(let me=0,_=z.length;me<_;me++){const V=z[me];A=A.concat(V)}function q(me,_,V){return _||console.error("THREE.ExtrudeGeometry: vec does not exist"),me.clone().addScaledVector(_,V)}const X=A.length,K=k.length;function j(me,_,V){let xe,ce,Ne;const Ee=me.x-_.x,Ze=me.y-_.y,se=V.x-me.x,U=V.y-me.y,D=Ee*Ee+Ze*Ze,Z=Ee*U-Ze*se;if(Math.abs(Z)>Number.EPSILON){const pe=Math.sqrt(D),Ce=Math.sqrt(se*se+U*U),Me=_.x-Ze/pe,qe=_.y+Ee/pe,Ye=V.x-U/Ce,de=V.y+se/Ce,Ge=((Ye-Me)*U-(de-qe)*se)/(Ee*U-Ze*se);xe=Me+Ee*Ge-me.x,ce=qe+Ze*Ge-me.y;const $=xe*xe+ce*ce;if($<=2)return new tt(xe,ce);Ne=Math.sqrt($/2)}else{let pe=!1;Ee>Number.EPSILON?se>Number.EPSILON&&(pe=!0):Ee<-Number.EPSILON?se<-Number.EPSILON&&(pe=!0):Math.sign(Ze)===Math.sign(U)&&(pe=!0),pe?(xe=-Ze,ce=Ee,Ne=Math.sqrt(D)):(xe=Ee,ce=Ze,Ne=Math.sqrt(D/2))}return new tt(xe/Ne,ce/Ne)}const ae=[];for(let me=0,_=H.length,V=_-1,xe=me+1;me<_;me++,V++,xe++)V===_&&(V=0),xe===_&&(xe=0),ae[me]=j(H[me],H[V],H[xe]);const fe=[];let he,Ie=ae.concat();for(let me=0,_=z.length;me<_;me++){const V=z[me];he=[];for(let xe=0,ce=V.length,Ne=ce-1,Ee=xe+1;xe<ce;xe++,Ne++,Ee++)Ne===ce&&(Ne=0),Ee===ce&&(Ee=0),he[xe]=j(V[xe],V[Ne],V[Ee]);fe.push(he),Ie=Ie.concat(he)}for(let me=0;me<g;me++){const _=me/g,V=m*Math.cos(_*Math.PI/2),xe=x*Math.sin(_*Math.PI/2)+M;for(let ce=0,Ne=H.length;ce<Ne;ce++){const Ee=q(H[ce],ae[ce],xe);ie(Ee.x,Ee.y,-V)}for(let ce=0,Ne=z.length;ce<Ne;ce++){const Ee=z[ce];he=fe[ce];for(let Ze=0,se=Ee.length;Ze<se;Ze++){const U=q(Ee[Ze],he[Ze],xe);ie(U.x,U.y,-V)}}}const Be=x+M;for(let me=0;me<X;me++){const _=h?q(A[me],Ie[me],Be):A[me];v?(T.copy(C.normals[0]).multiplyScalar(_.x),w.copy(C.binormals[0]).multiplyScalar(_.y),L.copy(b[0]).add(T).add(w),ie(L.x,L.y,L.z)):ie(_.x,_.y,0)}for(let me=1;me<=u;me++)for(let _=0;_<X;_++){const V=h?q(A[_],Ie[_],Be):A[_];v?(T.copy(C.normals[me]).multiplyScalar(V.x),w.copy(C.binormals[me]).multiplyScalar(V.y),L.copy(b[me]).add(T).add(w),ie(L.x,L.y,L.z)):ie(V.x,V.y,f/u*me)}for(let me=g-1;me>=0;me--){const _=me/g,V=m*Math.cos(_*Math.PI/2),xe=x*Math.sin(_*Math.PI/2)+M;for(let ce=0,Ne=H.length;ce<Ne;ce++){const Ee=q(H[ce],ae[ce],xe);ie(Ee.x,Ee.y,f+V)}for(let ce=0,Ne=z.length;ce<Ne;ce++){const Ee=z[ce];he=fe[ce];for(let Ze=0,se=Ee.length;Ze<se;Ze++){const U=q(Ee[Ze],he[Ze],xe);v?ie(U.x,U.y+b[u-1].y,b[u-1].x+V):ie(U.x,U.y,f+V)}}}ue(),be();function ue(){const me=i.length/3;if(h){let _=0,V=X*_;for(let xe=0;xe<K;xe++){const ce=k[xe];y(ce[2]+V,ce[1]+V,ce[0]+V)}_=u+g*2,V=X*_;for(let xe=0;xe<K;xe++){const ce=k[xe];y(ce[0]+V,ce[1]+V,ce[2]+V)}}else{for(let _=0;_<K;_++){const V=k[_];y(V[2],V[1],V[0])}for(let _=0;_<K;_++){const V=k[_];y(V[0]+X*u,V[1]+X*u,V[2]+X*u)}}n.addGroup(me,i.length/3-me,0)}function be(){const me=i.length/3;let _=0;ee(H,_),_+=H.length;for(let V=0,xe=z.length;V<xe;V++){const ce=z[V];ee(ce,_),_+=ce.length}n.addGroup(me,i.length/3-me,1)}function ee(me,_){let V=me.length;for(;--V>=0;){const xe=V;let ce=V-1;ce<0&&(ce=me.length-1);for(let Ne=0,Ee=u+g*2;Ne<Ee;Ne++){const Ze=X*Ne,se=X*(Ne+1),U=_+xe+Ze,D=_+ce+Ze,Z=_+ce+se,pe=_+xe+se;ze(U,D,Z,pe)}}}function ie(me,_,V){c.push(me),c.push(_),c.push(V)}function y(me,_,V){I(me),I(_),I(V);const xe=i.length/3,ce=S.generateTopUV(n,i,xe-3,xe-2,xe-1);Xe(ce[0]),Xe(ce[1]),Xe(ce[2])}function ze(me,_,V,xe){I(me),I(_),I(xe),I(_),I(V),I(xe);const ce=i.length/3,Ne=S.generateSideWallUV(n,i,ce-6,ce-3,ce-2,ce-1);Xe(Ne[0]),Xe(Ne[1]),Xe(Ne[3]),Xe(Ne[1]),Xe(Ne[2]),Xe(Ne[3])}function I(me){i.push(c[me*3+0]),i.push(c[me*3+1]),i.push(c[me*3+2])}function Xe(me){r.push(me.x),r.push(me.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return gx(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Xf[i.type]().fromJSON(i)),new tc(n,e.options)}}const mx={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new tt(r,o),new tt(a,c),new tt(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[i*3],m=e[i*3+1],x=e[i*3+2],M=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new tt(o,1-c),new tt(l,1-f),new tt(h,1-x),new tt(M,1-p)]:[new tt(a,1-c),new tt(u,1-f),new tt(m,1-x),new tt(g,1-p)]}};function gx(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class _h extends Il{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new _h(e.radius,e.detail)}}class nc extends Il{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new nc(e.radius,e.detail)}}class $s extends on{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,f=e/a,h=t/c,m=[],x=[],M=[],g=[];for(let p=0;p<u;p++){const S=p*h-o;for(let b=0;b<l;b++){const v=b*f-r;x.push(v,-S,0),M.push(0,0,1),g.push(b/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){const b=S+l*p,v=S+l*(p+1),C=S+1+l*(p+1),w=S+1+l*p;m.push(b,v,w),m.push(v,C,w)}this.setIndex(m),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(M,3)),this.setAttribute("uv",new $t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $s(e.width,e.height,e.widthSegments,e.heightSegments)}}class ic extends on{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],u=[];let f=e;const h=(t-e)/i,m=new O,x=new tt;for(let M=0;M<=i;M++){for(let g=0;g<=n;g++){const p=r+g/n*o;m.x=f*Math.cos(p),m.y=f*Math.sin(p),c.push(m.x,m.y,m.z),l.push(0,0,1),x.x=(m.x/t+1)/2,x.y=(m.y/t+1)/2,u.push(x.x,x.y)}f+=h}for(let M=0;M<i;M++){const g=M*(n+1);for(let p=0;p<n;p++){const S=p+g,b=S,v=S+n+1,C=S+n+2,w=S+1;a.push(b,v,w),a.push(v,C,w)}}this.setIndex(a),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ic(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class $o extends on{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new O,h=new O,m=[],x=[],M=[],g=[];for(let p=0;p<=n;p++){const S=[],b=p/n;let v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let C=0;C<=t;C++){const w=C/t;f.x=-e*Math.cos(i+w*r)*Math.sin(o+b*a),f.y=e*Math.cos(o+b*a),f.z=e*Math.sin(i+w*r)*Math.sin(o+b*a),x.push(f.x,f.y,f.z),h.copy(f).normalize(),M.push(h.x,h.y,h.z),g.push(w+v,1-b),S.push(l++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){const b=u[p][S+1],v=u[p][S],C=u[p+1][S],w=u[p+1][S+1];(p!==0||o>0)&&m.push(b,v,w),(p!==n-1||c<Math.PI)&&m.push(v,C,w)}this.setIndex(m),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(M,3)),this.setAttribute("uv",new $t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $o(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Do extends on{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],u=new O,f=new O,h=new O;for(let m=0;m<=n;m++)for(let x=0;x<=i;x++){const M=x/i*r,g=m/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(M),f.y=(e+t*Math.cos(g))*Math.sin(M),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(x/i),l.push(m/n)}for(let m=1;m<=n;m++)for(let x=1;x<=i;x++){const M=(i+1)*m+x-1,g=(i+1)*(m-1)+x-1,p=(i+1)*(m-1)+x,S=(i+1)*m+x;o.push(M,g,S),o.push(g,p,S)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Do(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Vn extends Hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=R0,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class As extends Vn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class xx extends Hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class vx extends Hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function rl(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function yx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function _x(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function dp(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function J0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class sc{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class bx extends sc{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wd,endingEnd:wd}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sd:r=e,a=2*t-n;break;case Ed:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Sd:o=e,c=2*n-t;break;case Ed:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,m=this._weightNext,x=(n-t)/(i-t),M=x*x,g=M*x,p=-h*g+2*h*M-h*x,S=(1+h)*g+(-1.5-2*h)*M+(-.5+h)*x+1,b=(-1-m)*g+(1.5+m)*M+.5*x,v=m*g-m*M;for(let C=0;C!==a;++C)r[C]=p*o[u+C]+S*o[l+C]+b*o[c+C]+v*o[f+C];return r}}class Mx extends sc{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}}class wx extends sc{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Rs{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rl(t,this.TimeBufferType),this.values=rl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rl(e.times,Array),values:rl(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qa:t=this.InterpolantFactoryMethodDiscrete;break;case Ya:t=this.InterpolantFactoryMethodLinear;break;case lu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qa;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return lu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&yx(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===lu,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{const f=a*n,h=f-n,m=f+n;for(let x=0;x!==n;++x){const M=t[f+x];if(M!==t[h+x]||M!==t[m+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const f=a*n,h=o*n;for(let m=0;m!==n;++m)t[h+m]=t[f+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Rs.prototype.TimeBufferType=Float32Array;Rs.prototype.ValueBufferType=Float32Array;Rs.prototype.DefaultInterpolation=Ya;class Ko extends Rs{constructor(e,t,n){super(e,t,n)}}Ko.prototype.ValueTypeName="bool";Ko.prototype.ValueBufferType=Array;Ko.prototype.DefaultInterpolation=qa;Ko.prototype.InterpolantFactoryMethodLinear=void 0;Ko.prototype.InterpolantFactoryMethodSmooth=void 0;class Q0 extends Rs{}Q0.prototype.ValueTypeName="color";class Go extends Rs{}Go.prototype.ValueTypeName="number";class Sx extends sc{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let u=l+a;l!==u;l+=4)Es.slerpFlat(r,0,o,l-a,o,l,c);return r}}class Wo extends Rs{InterpolantFactoryMethodLinear(e){return new Sx(this.times,this.values,this.getValueSize(),e)}}Wo.prototype.ValueTypeName="quaternion";Wo.prototype.InterpolantFactoryMethodSmooth=void 0;class Zo extends Rs{constructor(e,t,n){super(e,t,n)}}Zo.prototype.ValueTypeName="string";Zo.prototype.ValueBufferType=Array;Zo.prototype.DefaultInterpolation=qa;Zo.prototype.InterpolantFactoryMethodLinear=void 0;Zo.prototype.InterpolantFactoryMethodSmooth=void 0;class Xo extends Rs{}Xo.prototype.ValueTypeName="vector";class Ex{constructor(e="",t=-1,n=[],i=Lg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Bi(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Ax(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Rs.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=_x(c);c=dp(c,1,u),l=dp(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Go(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const f=u[1];let h=i[f];h||(i[f]=h=[]),h.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,h,m,x,M){if(m.length!==0){const g=[],p=[];J0(m,g,p,x),g.length!==0&&M.push(new f(h,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let f=0;f<l.length;f++){const h=l[f].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const m={};let x;for(x=0;x<h.length;x++)if(h[x].morphTargets)for(let M=0;M<h[x].morphTargets.length;M++)m[h[x].morphTargets[M]]=-1;for(const M in m){const g=[],p=[];for(let S=0;S!==h[x].morphTargets.length;++S){const b=h[x];g.push(b.time),p.push(b.morphTarget===M?1:0)}i.push(new Go(".morphTargetInfluence["+M+"]",g,p))}c=m.length*o}else{const m=".bones["+t[f].name+"]";n(Xo,m+".position",h,"pos",i),n(Wo,m+".quaternion",h,"rot",i),n(Xo,m+".scale",h,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Tx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Go;case"vector":case"vector2":case"vector3":case"vector4":return Xo;case"color":return Q0;case"quaternion":return Wo;case"bool":case"boolean":return Ko;case"string":return Zo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Ax(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Tx(s.type);if(s.times===void 0){const t=[],n=[];J0(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const xr={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Rx{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){const m=l[f],x=l[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null}}}const Cx=new Rx;class Jo{constructor(e){this.manager=e!==void 0?e:Cx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Jo.DEFAULT_MATERIAL_NAME="__DEFAULT";const Gs={};class Px extends Error{constructor(e,t){super(e),this.response=t}}class em extends Jo{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=xr.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Gs[e]!==void 0){Gs[e].push({onLoad:t,onProgress:n,onError:i});return}Gs[e]=[],Gs[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Gs[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=h?parseInt(h):0,x=m!==0;let M=0;const g=new ReadableStream({start(p){S();function S(){f.read().then(({done:b,value:v})=>{if(b)p.close();else{M+=v.byteLength;const C=new ProgressEvent("progress",{lengthComputable:x,loaded:M,total:m});for(let w=0,T=u.length;w<T;w++){const L=u[w];L.onProgress&&L.onProgress(C)}p.enqueue(v),S()}},b=>{p.error(b)})}}});return new Response(g)}else throw new Px(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,m=new TextDecoder(h);return l.arrayBuffer().then(x=>m.decode(x))}}}).then(l=>{xr.add(e,l);const u=Gs[e];delete Gs[e];for(let f=0,h=u.length;f<h;f++){const m=u[f];m.onLoad&&m.onLoad(l)}}).catch(l=>{const u=Gs[e];if(u===void 0)throw this.manager.itemError(e),l;delete Gs[e];for(let f=0,h=u.length;f<h;f++){const m=u[f];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Lx extends Jo{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=xr.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=ja("img");function c(){u(),xr.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(f){u(),i&&i(f),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class bh extends Jo{constructor(e){super(e)}load(e,t,n,i){const r=new Rn,o=new Lx(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class rc extends fn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Ja extends rc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ku=new bt,pp=new O,mp=new O;class Mh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cl,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;pp.setFromMatrixPosition(e.matrixWorld),t.position.copy(pp),mp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mp),t.updateMatrixWorld(),ku.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ku),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ku)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Ix extends Mh{constructor(){super(new jn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Ho*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Dx extends rc{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ix}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const gp=new bt,Ta=new O,zu=new O;class Nx extends Mh{constructor(){super(new jn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new jt(2,1,1,1),new jt(0,1,1,1),new jt(3,1,1,1),new jt(1,1,1,1),new jt(3,0,1,1),new jt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ta.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ta),zu.copy(n.position),zu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(zu),n.updateMatrixWorld(),i.makeTranslation(-Ta.x,-Ta.y,-Ta.z),gp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gp)}}class tm extends rc{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Nx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class wh extends k0{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ux extends Mh{constructor(){super(new wh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class br extends rc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Ux}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ga{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Fx extends on{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class kx extends Jo{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=xr.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return xr.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),xr.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});xr.add(e,c),r.manager.itemStart(e)}}class zx extends jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const Sh="\\[\\]\\.:\\/",Ox=new RegExp("["+Sh+"]","g"),Eh="[^"+Sh+"]",Bx="[^"+Sh.replace("\\.","")+"]",Hx=/((?:WC+[\/:])*)/.source.replace("WC",Eh),Vx=/(WCOD+)?/.source.replace("WCOD",Bx),Gx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),Wx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),Xx=new RegExp("^"+Hx+Vx+Gx+Wx+"$"),qx=["material","materials","bones","map"];class Yx{constructor(e,t,n){const i=n||un.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class un{constructor(e,t,n){this.path=t,this.parsedPath=n||un.parseTrackName(t),this.node=un.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new un.Composite(e,t,n):new un(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ox,"")}static parseTrackName(e){const t=Xx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);qx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=un.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}un.Composite=Yx;un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};un.prototype.GetterByBindingType=[un.prototype._getValue_direct,un.prototype._getValue_array,un.prototype._getValue_arrayElement,un.prototype._getValue_toArray];un.prototype.SetterByBindingTypeAndVersioning=[[un.prototype._setValue_direct,un.prototype._setValue_direct_setNeedsUpdate,un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[un.prototype._setValue_array,un.prototype._setValue_array_setNeedsUpdate,un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[un.prototype._setValue_arrayElement,un.prototype._setValue_arrayElement_setNeedsUpdate,un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[un.prototype._setValue_fromArray,un.prototype._setValue_fromArray_setNeedsUpdate,un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class jx extends fh{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const xp=new bt;class $x{constructor(e,t,n=0,i=1/0){this.ray=new Br(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new uh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xp),this}intersectObject(e,t=!0,n=[]){return jf(e,this,n,t),n.sort(vp),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)jf(e[i],this,n,t);return n.sort(vp),n}}function vp(s,e){return s.distance-e.distance}function jf(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)jf(r[o],e,t,!0)}}function yp(s,e,t,n){const i=Kx(n);switch(t){case b0:return s*e;case w0:return s*e;case S0:return s*e*2;case Rl:return s*e/i.components*i.byteLength;case oh:return s*e/i.components*i.byteLength;case E0:return s*e*2/i.components*i.byteLength;case ah:return s*e*2/i.components*i.byteLength;case M0:return s*e*3/i.components*i.byteLength;case Oi:return s*e*4/i.components*i.byteLength;case ch:return s*e*4/i.components*i.byteLength;case dl:case pl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ml:case gl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case gf:case vf:return Math.max(s,16)*Math.max(e,8)/4;case mf:case xf:return Math.max(s,8)*Math.max(e,8)/2;case yf:case _f:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case bf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case wf:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Sf:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ef:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Tf:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Af:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Rf:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Cf:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Pf:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Lf:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case If:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Df:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Nf:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Uf:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case xl:case Ff:case kf:return Math.ceil(s/4)*Math.ceil(e/4)*16;case T0:case zf:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Of:case Bf:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kx(s){switch(s){case Ss:case v0:return{byteLength:1,components:1};case Xa:case y0:case Yo:return{byteLength:2,components:1};case sh:case rh:return{byteLength:2,components:4};case Or:case ih:case is:return{byteLength:4,components:1};case _0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nh);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function nm(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Zx(s){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=s.SHORT;else if(l instanceof Uint32Array)m=s.UNSIGNED_INT;else if(l instanceof Int32Array)m=s.INT;else if(l instanceof Int8Array)m=s.BYTE;else if(l instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const u=c.array,f=c.updateRanges;if(s.bindBuffer(l,a),f.length===0)s.bufferSubData(l,0,u);else{f.sort((m,x)=>m.start-x.start);let h=0;for(let m=1;m<f.length;m++){const x=f[h],M=f[m];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++h,f[h]=M)}f.length=h+1;for(let m=0,x=f.length;m<x;m++){const M=f[m];s.bufferSubData(l,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Jx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qx=`#ifdef USE_ALPHAHASH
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
#endif`,ev=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sv=`#ifdef USE_AOMAP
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
#endif`,rv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ov=`#ifdef USE_BATCHING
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
#endif`,av=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fv=`#ifdef USE_IRIDESCENCE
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
#endif`,hv=`#ifdef USE_BUMPMAP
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
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_v=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bv=`#define PI 3.141592653589793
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
} // validated`,Mv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wv=`vec3 transformedNormal = objectNormal;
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
#endif`,Sv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ev=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Av=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Lv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Iv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ov=`#ifdef USE_GRADIENTMAP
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
}`,Bv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gv=`uniform bool receiveShadow;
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
#endif`,Wv=`#ifdef USE_ENVMAP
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
#endif`,Xv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$v=`PhysicalMaterial material;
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
#endif`,Kv=`struct PhysicalMaterial {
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
}`,Zv=`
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
#endif`,Jv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ey=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ty=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ny=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ry=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,oy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ay=`#if defined( USE_POINTS_UV )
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
#endif`,cy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dy=`#ifdef USE_MORPHTARGETS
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
#endif`,py=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,my=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_y=`#ifdef USE_NORMALMAP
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
#endif`,by=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,My=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ey=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ty=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ay=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ry=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Py=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ly=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Iy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fy=`float getShadowMask() {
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
}`,ky=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zy=`#ifdef USE_SKINNING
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
#endif`,Oy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,By=`#ifdef USE_SKINNING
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
#endif`,Hy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xy=`#ifdef USE_TRANSMISSION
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
#endif`,qy=`#ifdef USE_TRANSMISSION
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ky=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jy=`uniform sampler2D t2D;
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
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i_=`#include <common>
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
}`,s_=`#if DEPTH_PACKING == 3200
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
}`,r_=`#define DISTANCE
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
}`,o_=`#define DISTANCE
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
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`uniform float scale;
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
}`,u_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,h_=`uniform vec3 diffuse;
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
}`,d_=`#define LAMBERT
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
}`,p_=`#define LAMBERT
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
}`,m_=`#define MATCAP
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
}`,g_=`#define MATCAP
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
}`,x_=`#define NORMAL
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
}`,v_=`#define NORMAL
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
}`,y_=`#define PHONG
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
}`,__=`#define PHONG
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
}`,b_=`#define STANDARD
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
}`,M_=`#define STANDARD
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
}`,w_=`#define TOON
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
}`,S_=`#define TOON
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
}`,E_=`uniform float size;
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
}`,T_=`uniform vec3 diffuse;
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
}`,A_=`#include <common>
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
}`,R_=`uniform vec3 color;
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
}`,C_=`uniform float rotation;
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
}`,P_=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:Jx,alphahash_pars_fragment:Qx,alphamap_fragment:ev,alphamap_pars_fragment:tv,alphatest_fragment:nv,alphatest_pars_fragment:iv,aomap_fragment:sv,aomap_pars_fragment:rv,batching_pars_vertex:ov,batching_vertex:av,begin_vertex:cv,beginnormal_vertex:lv,bsdfs:uv,iridescence_fragment:fv,bumpmap_pars_fragment:hv,clipping_planes_fragment:dv,clipping_planes_pars_fragment:pv,clipping_planes_pars_vertex:mv,clipping_planes_vertex:gv,color_fragment:xv,color_pars_fragment:vv,color_pars_vertex:yv,color_vertex:_v,common:bv,cube_uv_reflection_fragment:Mv,defaultnormal_vertex:wv,displacementmap_pars_vertex:Sv,displacementmap_vertex:Ev,emissivemap_fragment:Tv,emissivemap_pars_fragment:Av,colorspace_fragment:Rv,colorspace_pars_fragment:Cv,envmap_fragment:Pv,envmap_common_pars_fragment:Lv,envmap_pars_fragment:Iv,envmap_pars_vertex:Dv,envmap_physical_pars_fragment:Wv,envmap_vertex:Nv,fog_vertex:Uv,fog_pars_vertex:Fv,fog_fragment:kv,fog_pars_fragment:zv,gradientmap_pars_fragment:Ov,lightmap_pars_fragment:Bv,lights_lambert_fragment:Hv,lights_lambert_pars_fragment:Vv,lights_pars_begin:Gv,lights_toon_fragment:Xv,lights_toon_pars_fragment:qv,lights_phong_fragment:Yv,lights_phong_pars_fragment:jv,lights_physical_fragment:$v,lights_physical_pars_fragment:Kv,lights_fragment_begin:Zv,lights_fragment_maps:Jv,lights_fragment_end:Qv,logdepthbuf_fragment:ey,logdepthbuf_pars_fragment:ty,logdepthbuf_pars_vertex:ny,logdepthbuf_vertex:iy,map_fragment:sy,map_pars_fragment:ry,map_particle_fragment:oy,map_particle_pars_fragment:ay,metalnessmap_fragment:cy,metalnessmap_pars_fragment:ly,morphinstance_vertex:uy,morphcolor_vertex:fy,morphnormal_vertex:hy,morphtarget_pars_vertex:dy,morphtarget_vertex:py,normal_fragment_begin:my,normal_fragment_maps:gy,normal_pars_fragment:xy,normal_pars_vertex:vy,normal_vertex:yy,normalmap_pars_fragment:_y,clearcoat_normal_fragment_begin:by,clearcoat_normal_fragment_maps:My,clearcoat_pars_fragment:wy,iridescence_pars_fragment:Sy,opaque_fragment:Ey,packing:Ty,premultiplied_alpha_fragment:Ay,project_vertex:Ry,dithering_fragment:Cy,dithering_pars_fragment:Py,roughnessmap_fragment:Ly,roughnessmap_pars_fragment:Iy,shadowmap_pars_fragment:Dy,shadowmap_pars_vertex:Ny,shadowmap_vertex:Uy,shadowmask_pars_fragment:Fy,skinbase_vertex:ky,skinning_pars_vertex:zy,skinning_vertex:Oy,skinnormal_vertex:By,specularmap_fragment:Hy,specularmap_pars_fragment:Vy,tonemapping_fragment:Gy,tonemapping_pars_fragment:Wy,transmission_fragment:Xy,transmission_pars_fragment:qy,uv_pars_fragment:Yy,uv_pars_vertex:jy,uv_vertex:$y,worldpos_vertex:Ky,background_vert:Zy,background_frag:Jy,backgroundCube_vert:Qy,backgroundCube_frag:e_,cube_vert:t_,cube_frag:n_,depth_vert:i_,depth_frag:s_,distanceRGBA_vert:r_,distanceRGBA_frag:o_,equirect_vert:a_,equirect_frag:c_,linedashed_vert:l_,linedashed_frag:u_,meshbasic_vert:f_,meshbasic_frag:h_,meshlambert_vert:d_,meshlambert_frag:p_,meshmatcap_vert:m_,meshmatcap_frag:g_,meshnormal_vert:x_,meshnormal_frag:v_,meshphong_vert:y_,meshphong_frag:__,meshphysical_vert:b_,meshphysical_frag:M_,meshtoon_vert:w_,meshtoon_frag:S_,points_vert:E_,points_frag:T_,shadow_vert:A_,shadow_frag:R_,sprite_vert:C_,sprite_frag:P_},ct={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},bs={basic:{uniforms:ui([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:ui([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new gt(0)}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:ui([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:ui([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:ui([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new gt(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:ui([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:ui([ct.points,ct.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:ui([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:ui([ct.common,ct.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:ui([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:ui([ct.sprite,ct.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distanceRGBA:{uniforms:ui([ct.common,ct.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distanceRGBA_vert,fragmentShader:It.distanceRGBA_frag},shadow:{uniforms:ui([ct.lights,ct.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};bs.physical={uniforms:ui([bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};const ol={r:0,b:0,g:0},Cr=new ss,L_=new bt;function I_(s,e,t,n,i,r,o){const a=new gt(0);let c=r===!0?0:1,l,u,f=null,h=0,m=null;function x(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function M(b){let v=!1;const C=x(b);C===null?p(a,c):C&&C.isColor&&(p(C,1),v=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(b,v){const C=x(v);C&&(C.isCubeTexture||C.mapping===Al)?(u===void 0&&(u=new lt(new Ks(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Vo(bs.backgroundCube.uniforms),vertexShader:bs.backgroundCube.vertexShader,fragmentShader:bs.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,T,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Cr.copy(v.backgroundRotation),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(L_.makeRotationFromEuler(Cr)),u.material.toneMapped=Zt.getTransfer(C.colorSpace)!==mn,(f!==C||h!==C.version||m!==s.toneMapping)&&(u.material.needsUpdate=!0,f=C,h=C.version,m=s.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new lt(new $s(2,2),new On({name:"BackgroundMaterial",uniforms:Vo(bs.background.uniforms),vertexShader:bs.background.vertexShader,fragmentShader:bs.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(C.colorSpace)!==mn,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(f!==C||h!==C.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,f=C,h=C.version,m=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,v){b.getRGB(ol,F0(s)),n.buffers.color.setClear(ol.r,ol.g,ol.b,v,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:M,addToRenderList:g,dispose:S}}function D_(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null);let r=i,o=!1;function a(A,z,N,k,H){let q=!1;const X=f(k,N,z);r!==X&&(r=X,l(r.object)),q=m(A,k,N,H),q&&x(A,k,N,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(A,z,N,k),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return s.createVertexArray()}function l(A){return s.bindVertexArray(A)}function u(A){return s.deleteVertexArray(A)}function f(A,z,N){const k=N.wireframe===!0;let H=n[A.id];H===void 0&&(H={},n[A.id]=H);let q=H[z.id];q===void 0&&(q={},H[z.id]=q);let X=q[k];return X===void 0&&(X=h(c()),q[k]=X),X}function h(A){const z=[],N=[],k=[];for(let H=0;H<t;H++)z[H]=0,N[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:N,attributeDivisors:k,object:A,attributes:{},index:null}}function m(A,z,N,k){const H=r.attributes,q=z.attributes;let X=0;const K=N.getAttributes();for(const j in K)if(K[j].location>=0){const fe=H[j];let he=q[j];if(he===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(he=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(he=A.instanceColor)),fe===void 0||fe.attribute!==he||he&&fe.data!==he.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function x(A,z,N,k){const H={},q=z.attributes;let X=0;const K=N.getAttributes();for(const j in K)if(K[j].location>=0){let fe=q[j];fe===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(fe=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(fe=A.instanceColor));const he={};he.attribute=fe,fe&&fe.data&&(he.data=fe.data),H[j]=he,X++}r.attributes=H,r.attributesNum=X,r.index=k}function M(){const A=r.newAttributes;for(let z=0,N=A.length;z<N;z++)A[z]=0}function g(A){p(A,0)}function p(A,z){const N=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;N[A]=1,k[A]===0&&(s.enableVertexAttribArray(A),k[A]=1),H[A]!==z&&(s.vertexAttribDivisor(A,z),H[A]=z)}function S(){const A=r.newAttributes,z=r.enabledAttributes;for(let N=0,k=z.length;N<k;N++)z[N]!==A[N]&&(s.disableVertexAttribArray(N),z[N]=0)}function b(A,z,N,k,H,q,X){X===!0?s.vertexAttribIPointer(A,z,N,H,q):s.vertexAttribPointer(A,z,N,k,H,q)}function v(A,z,N,k){M();const H=k.attributes,q=N.getAttributes(),X=z.defaultAttributeValues;for(const K in q){const j=q[K];if(j.location>=0){let ae=H[K];if(ae===void 0&&(K==="instanceMatrix"&&A.instanceMatrix&&(ae=A.instanceMatrix),K==="instanceColor"&&A.instanceColor&&(ae=A.instanceColor)),ae!==void 0){const fe=ae.normalized,he=ae.itemSize,Ie=e.get(ae);if(Ie===void 0)continue;const Be=Ie.buffer,ue=Ie.type,be=Ie.bytesPerElement,ee=ue===s.INT||ue===s.UNSIGNED_INT||ae.gpuType===ih;if(ae.isInterleavedBufferAttribute){const ie=ae.data,y=ie.stride,ze=ae.offset;if(ie.isInstancedInterleavedBuffer){for(let I=0;I<j.locationSize;I++)p(j.location+I,ie.meshPerAttribute);A.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let I=0;I<j.locationSize;I++)g(j.location+I);s.bindBuffer(s.ARRAY_BUFFER,Be);for(let I=0;I<j.locationSize;I++)b(j.location+I,he/j.locationSize,ue,fe,y*be,(ze+he/j.locationSize*I)*be,ee)}else{if(ae.isInstancedBufferAttribute){for(let ie=0;ie<j.locationSize;ie++)p(j.location+ie,ae.meshPerAttribute);A.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ie=0;ie<j.locationSize;ie++)g(j.location+ie);s.bindBuffer(s.ARRAY_BUFFER,Be);for(let ie=0;ie<j.locationSize;ie++)b(j.location+ie,he/j.locationSize,ue,fe,he*be,he/j.locationSize*ie*be,ee)}}else if(X!==void 0){const fe=X[K];if(fe!==void 0)switch(fe.length){case 2:s.vertexAttrib2fv(j.location,fe);break;case 3:s.vertexAttrib3fv(j.location,fe);break;case 4:s.vertexAttrib4fv(j.location,fe);break;default:s.vertexAttrib1fv(j.location,fe)}}}}S()}function C(){L();for(const A in n){const z=n[A];for(const N in z){const k=z[N];for(const H in k)u(k[H].object),delete k[H];delete z[N]}delete n[A]}}function w(A){if(n[A.id]===void 0)return;const z=n[A.id];for(const N in z){const k=z[N];for(const H in k)u(k[H].object),delete k[H];delete z[N]}delete n[A.id]}function T(A){for(const z in n){const N=n[z];if(N[A.id]===void 0)continue;const k=N[A.id];for(const H in k)u(k[H].object),delete k[H];delete N[A.id]}}function L(){R(),o=!0,r!==i&&(r=i,l(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:M,enableAttribute:g,disableUnusedAttributes:S}}function N_(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(s.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=u[x];t.update(m,n,1)}function c(l,u,f,h){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<l.length;x++)o(l[x],u[x],h[x]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let x=0;for(let M=0;M<f;M++)x+=u[M]*h[M];t.update(x,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function U_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Oi&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const L=T===Yo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Ss&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==is&&!L)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=x>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:m,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:C,maxSamples:w}}function F_(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new hr,a=new Dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const m=f.length!==0||h||n!==0||i;return i=h,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,m){const x=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,p=s.get(f);if(!i||x===null||x.length===0||r&&!g)r?u(null):l();else{const S=r?0:n,b=S*4;let v=p.clippingState||null;c.value=v,v=u(x,h,b,m);for(let C=0;C!==b;++C)v[C]=t[C];p.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,m,x){const M=f!==null?f.length:0;let g=null;if(M!==0){if(g=c.value,x!==!0||g===null){const p=m+M*4,S=h.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,v=m;b!==M;++b,v+=4)o.copy(f[b]).applyMatrix4(S,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}function k_(s){let e=new WeakMap;function t(o,a){return a===df?o.mapping=ko:a===pf&&(o.mapping=zo),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===df||a===pf)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new L1(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Ao=4,_p=[.125,.215,.35,.446,.526,.582],Ur=20,Ou=new wh,bp=new gt;let Bu=null,Hu=0,Vu=0,Gu=!1;const Dr=(1+Math.sqrt(5))/2,yo=1/Dr,Mp=[new O(-Dr,yo,0),new O(Dr,yo,0),new O(-yo,0,Dr),new O(yo,0,Dr),new O(0,Dr,-yo),new O(0,Dr,yo),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];class wp{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Bu=this._renderer.getRenderTarget(),Hu=this._renderer.getActiveCubeFace(),Vu=this._renderer.getActiveMipmapLevel(),Gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ep(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bu,Hu,Vu),this._renderer.xr.enabled=Gu,e.scissorTest=!1,al(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ko||e.mapping===zo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bu=this._renderer.getRenderTarget(),Hu=this._renderer.getActiveCubeFace(),Vu=this._renderer.getActiveMipmapLevel(),Gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_i,minFilter:_i,generateMipmaps:!1,type:Yo,format:Oi,colorSpace:pi,depthBuffer:!1},i=Sp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sp(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z_(r)),this._blurMaterial=O_(r,e,t)}return i}_compileMaterial(e){const t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,Ou)}_sceneToCubeUV(e,t,n,i){const a=new jn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(bp),u.toneMapping=yr,u.autoClear=!1;const m=new Cn({name:"PMREM.Background",side:hi,depthWrite:!1,depthTest:!1}),x=new lt(new Ks,m);let M=!1;const g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,M=!0):(m.color.copy(bp),M=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):S===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const b=this._cubeSize;al(i,S*b,p>2?b:0,b,b),u.setRenderTarget(i),M&&u.render(x,a),u.render(e,a)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===ko||e.mapping===zo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ep());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;al(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ou)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mp[(i-r-1)%Mp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new lt(this._lodPlanes[i],l),h=l.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ur-1),M=r/x,g=isFinite(r)?1+Math.floor(u*M):Ur;g>Ur&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ur}`);const p=[];let S=0;for(let T=0;T<Ur;++T){const L=T/M,R=Math.exp(-L*L/2);p.push(R),T===0?S+=R:T<g&&(S+=2*R)}for(let T=0;T<p.length;T++)p[T]=p[T]/S;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:b}=this;h.dTheta.value=x,h.mipInt.value=b-n;const v=this._sizeLods[i],C=3*v*(i>b-Ao?i-b+Ao:0),w=4*(this._cubeSize-v);al(t,C,w,3*v,2*v),c.setRenderTarget(t),c.render(f,Ou)}}function z_(s){const e=[],t=[],n=[];let i=s;const r=s-Ao+1+_p.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Ao?c=_p[o-s+Ao-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,x=6,M=3,g=2,p=1,S=new Float32Array(M*x*m),b=new Float32Array(g*x*m),v=new Float32Array(p*x*m);for(let w=0;w<m;w++){const T=w%3*2/3-1,L=w>2?0:-1,R=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];S.set(R,M*x*w),b.set(h,g*x*w);const A=[w,w,w,w,w,w];v.set(A,p*x*w)}const C=new on;C.setAttribute("position",new xn(S,M)),C.setAttribute("uv",new xn(b,g)),C.setAttribute("faceIndex",new xn(v,p)),e.push(C),i>Ao&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Sp(s,e,t){const n=new Mr(s,e,t);return n.texture.mapping=Al,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function al(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function O_(s,e,t){const n=new Float32Array(Ur),i=new O(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:Ur,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Th(),fragmentShader:`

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
		`,blending:vr,depthTest:!1,depthWrite:!1})}function Ep(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Th(),fragmentShader:`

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
		`,blending:vr,depthTest:!1,depthWrite:!1})}function Tp(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vr,depthTest:!1,depthWrite:!1})}function Th(){return`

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
	`}function B_(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===df||c===pf,u=c===ko||c===zo;if(l||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new wp(s)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return l&&m&&m.height>0||u&&m&&i(m)?(t===null&&(t=new wp(s)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function H_(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Eo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function V_(s,e,t,n){const i={},r=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",o),delete i[h.id];const m=r.get(h);m&&(e.remove(m),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function c(f){const h=f.attributes;for(const m in h)e.update(h[m],s.ARRAY_BUFFER)}function l(f){const h=[],m=f.index,x=f.attributes.position;let M=0;if(m!==null){const S=m.array;M=m.version;for(let b=0,v=S.length;b<v;b+=3){const C=S[b+0],w=S[b+1],T=S[b+2];h.push(C,w,w,T,T,C)}}else if(x!==void 0){const S=x.array;M=x.version;for(let b=0,v=S.length/3-1;b<v;b+=3){const C=b+0,w=b+1,T=b+2;h.push(C,w,w,T,T,C)}}else return;const g=new(P0(h)?U0:N0)(h,1);g.version=M;const p=r.get(f);p&&e.remove(p),r.set(f,g)}function u(f){const h=r.get(f);if(h){const m=f.index;m!==null&&h.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function G_(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,m){s.drawElements(n,m,r,h*o),t.update(m,n,1)}function l(h,m,x){x!==0&&(s.drawElementsInstanced(n,m,r,h*o,x),t.update(m,n,x))}function u(h,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,h,0,x);let g=0;for(let p=0;p<x;p++)g+=m[p];t.update(g,n,1)}function f(h,m,x,M){if(x===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)l(h[p]/o,m[p],M[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,h,0,M,0,x);let p=0;for(let S=0;S<x;S++)p+=m[S]*M[S];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function W_(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function X_(s,e,t){const n=new WeakMap,i=new jt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let A=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",A)};var m=A;h!==void 0&&h.texture.dispose();const x=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let v=0;x===!0&&(v=1),M===!0&&(v=2),g===!0&&(v=3);let C=a.attributes.position.count*v,w=1;C>e.maxTextureSize&&(w=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const T=new Float32Array(C*w*4*f),L=new I0(T,C,w,f);L.type=is,L.needsUpdate=!0;const R=v*4;for(let z=0;z<f;z++){const N=p[z],k=S[z],H=b[z],q=C*w*4*z;for(let X=0;X<N.count;X++){const K=X*R;x===!0&&(i.fromBufferAttribute(N,X),T[q+K+0]=i.x,T[q+K+1]=i.y,T[q+K+2]=i.z,T[q+K+3]=0),M===!0&&(i.fromBufferAttribute(k,X),T[q+K+4]=i.x,T[q+K+5]=i.y,T[q+K+6]=i.z,T[q+K+7]=0),g===!0&&(i.fromBufferAttribute(H,X),T[q+K+8]=i.x,T[q+K+9]=i.y,T[q+K+10]=i.z,T[q+K+11]=H.itemSize===4?i.w:1)}}h={count:f,texture:L,size:new tt(C,w)},n.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let x=0;for(let g=0;g<l.length;g++)x+=l[g];const M=a.morphTargetsRelative?1:1-x;c.getUniforms().setValue(s,"morphTargetBaseInfluence",M),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function q_(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,f=e.get(c,u);if(i.get(f)!==l&&(e.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return f}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const im=new Rn,Ap=new W0(1,1),sm=new I0,rm=new m1,om=new z0,Rp=[],Cp=[],Pp=new Float32Array(16),Lp=new Float32Array(9),Ip=new Float32Array(4);function Qo(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Rp[i];if(r===void 0&&(r=new Float32Array(i),Rp[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Gn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Wn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ul(s,e){let t=Cp[e];t===void 0&&(t=new Int32Array(e),Cp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Y_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function j_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gn(t,e))return;s.uniform2fv(this.addr,e),Wn(t,e)}}function $_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gn(t,e))return;s.uniform3fv(this.addr,e),Wn(t,e)}}function K_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gn(t,e))return;s.uniform4fv(this.addr,e),Wn(t,e)}}function Z_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Wn(t,e)}else{if(Gn(t,n))return;Ip.set(n),s.uniformMatrix2fv(this.addr,!1,Ip),Wn(t,n)}}function J_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Wn(t,e)}else{if(Gn(t,n))return;Lp.set(n),s.uniformMatrix3fv(this.addr,!1,Lp),Wn(t,n)}}function Q_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Wn(t,e)}else{if(Gn(t,n))return;Pp.set(n),s.uniformMatrix4fv(this.addr,!1,Pp),Wn(t,n)}}function e2(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function t2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gn(t,e))return;s.uniform2iv(this.addr,e),Wn(t,e)}}function n2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gn(t,e))return;s.uniform3iv(this.addr,e),Wn(t,e)}}function i2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gn(t,e))return;s.uniform4iv(this.addr,e),Wn(t,e)}}function s2(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function r2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gn(t,e))return;s.uniform2uiv(this.addr,e),Wn(t,e)}}function o2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gn(t,e))return;s.uniform3uiv(this.addr,e),Wn(t,e)}}function a2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gn(t,e))return;s.uniform4uiv(this.addr,e),Wn(t,e)}}function c2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ap.compareFunction=C0,r=Ap):r=im,t.setTexture2D(e||r,i)}function l2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||rm,i)}function u2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||om,i)}function f2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||sm,i)}function h2(s){switch(s){case 5126:return Y_;case 35664:return j_;case 35665:return $_;case 35666:return K_;case 35674:return Z_;case 35675:return J_;case 35676:return Q_;case 5124:case 35670:return e2;case 35667:case 35671:return t2;case 35668:case 35672:return n2;case 35669:case 35673:return i2;case 5125:return s2;case 36294:return r2;case 36295:return o2;case 36296:return a2;case 35678:case 36198:case 36298:case 36306:case 35682:return c2;case 35679:case 36299:case 36307:return l2;case 35680:case 36300:case 36308:case 36293:return u2;case 36289:case 36303:case 36311:case 36292:return f2}}function d2(s,e){s.uniform1fv(this.addr,e)}function p2(s,e){const t=Qo(e,this.size,2);s.uniform2fv(this.addr,t)}function m2(s,e){const t=Qo(e,this.size,3);s.uniform3fv(this.addr,t)}function g2(s,e){const t=Qo(e,this.size,4);s.uniform4fv(this.addr,t)}function x2(s,e){const t=Qo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function v2(s,e){const t=Qo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function y2(s,e){const t=Qo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function _2(s,e){s.uniform1iv(this.addr,e)}function b2(s,e){s.uniform2iv(this.addr,e)}function M2(s,e){s.uniform3iv(this.addr,e)}function w2(s,e){s.uniform4iv(this.addr,e)}function S2(s,e){s.uniform1uiv(this.addr,e)}function E2(s,e){s.uniform2uiv(this.addr,e)}function T2(s,e){s.uniform3uiv(this.addr,e)}function A2(s,e){s.uniform4uiv(this.addr,e)}function R2(s,e,t){const n=this.cache,i=e.length,r=Ul(t,i);Gn(n,r)||(s.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||im,r[o])}function C2(s,e,t){const n=this.cache,i=e.length,r=Ul(t,i);Gn(n,r)||(s.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||rm,r[o])}function P2(s,e,t){const n=this.cache,i=e.length,r=Ul(t,i);Gn(n,r)||(s.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||om,r[o])}function L2(s,e,t){const n=this.cache,i=e.length,r=Ul(t,i);Gn(n,r)||(s.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||sm,r[o])}function I2(s){switch(s){case 5126:return d2;case 35664:return p2;case 35665:return m2;case 35666:return g2;case 35674:return x2;case 35675:return v2;case 35676:return y2;case 5124:case 35670:return _2;case 35667:case 35671:return b2;case 35668:case 35672:return M2;case 35669:case 35673:return w2;case 5125:return S2;case 36294:return E2;case 36295:return T2;case 36296:return A2;case 35678:case 36198:case 36298:case 36306:case 35682:return R2;case 35679:case 36299:case 36307:return C2;case 35680:case 36300:case 36308:case 36293:return P2;case 36289:case 36303:case 36311:case 36292:return L2}}class D2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=h2(t.type)}}class N2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I2(t.type)}}class U2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Wu=/(\w+)(\])?(\[|\.)?/g;function Dp(s,e){s.seq.push(e),s.map[e.id]=e}function F2(s,e,t){const n=s.name,i=n.length;for(Wu.lastIndex=0;;){const r=Wu.exec(n),o=Wu.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Dp(t,l===void 0?new D2(a,s,e):new N2(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new U2(a),Dp(t,f)),t=f}}}class yl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);F2(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Np(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const k2=37297;let z2=0;function O2(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Up=new Dt;function B2(s){Zt._getMatrix(Up,Zt.workingColorSpace,s);const e=`mat3( ${Up.elements.map(t=>t.toFixed(4))} )`;switch(Zt.getTransfer(s)){case wl:return[e,"LinearTransferOETF"];case mn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Fp(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+O2(s.getShaderSource(e),o)}else return i}function H2(s,e){const t=B2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function V2(s,e){let t;switch(e){case wg:t="Linear";break;case Sg:t="Reinhard";break;case Eg:t="Cineon";break;case Tg:t="ACESFilmic";break;case Rg:t="AgX";break;case Cg:t="Neutral";break;case Ag:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const cl=new O;function G2(){Zt.getLuminanceCoefficients(cl);const s=cl.x.toFixed(4),e=cl.y.toFixed(4),t=cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function X2(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function q2(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Fa(s){return s!==""}function kp(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Y2=/^[ \t]*#include +<([\w\d./]+)>/gm;function $f(s){return s.replace(Y2,$2)}const j2=new Map;function $2(s,e){let t=It[e];if(t===void 0){const n=j2.get(e);if(n!==void 0)t=It[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $f(t)}const K2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Op(s){return s.replace(K2,Z2)}function Z2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Bp(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function J2(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===d0?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===p0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ws&&(e="SHADOWMAP_TYPE_VSM"),e}function Q2(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ko:case zo:e="ENVMAP_TYPE_CUBE";break;case Al:e="ENVMAP_TYPE_CUBE_UV";break}return e}function eb(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case zo:e="ENVMAP_MODE_REFRACTION";break}return e}function tb(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case m0:e="ENVMAP_BLENDING_MULTIPLY";break;case bg:e="ENVMAP_BLENDING_MIX";break;case Mg:e="ENVMAP_BLENDING_ADD";break}return e}function nb(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ib(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=J2(t),l=Q2(t),u=eb(t),f=tb(t),h=nb(t),m=W2(t),x=X2(r),M=i.createProgram();let g,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Fa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Fa).join(`
`),p.length>0&&(p+=`
`)):(g=[Bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),p=[Bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yr?"#define TONE_MAPPING":"",t.toneMapping!==yr?It.tonemapping_pars_fragment:"",t.toneMapping!==yr?V2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,H2("linearToOutputTexel",t.outputColorSpace),G2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fa).join(`
`)),o=$f(o),o=kp(o,t),o=zp(o,t),a=$f(a),a=kp(a,t),a=zp(a,t),o=Op(o),a=Op(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=S+g+o,v=S+p+a,C=Np(i,i.VERTEX_SHADER,b),w=Np(i,i.FRAGMENT_SHADER,v);i.attachShader(M,C),i.attachShader(M,w),t.index0AttributeName!==void 0?i.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(M,0,"position"),i.linkProgram(M);function T(z){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(M).trim(),k=i.getShaderInfoLog(C).trim(),H=i.getShaderInfoLog(w).trim();let q=!0,X=!0;if(i.getProgramParameter(M,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,M,C,w);else{const K=Fp(i,C,"vertex"),j=Fp(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(M,i.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+N+`
`+K+`
`+j)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(k===""||H==="")&&(X=!1);X&&(z.diagnostics={runnable:q,programLog:N,vertexShader:{log:k,prefix:g},fragmentShader:{log:H,prefix:p}})}i.deleteShader(C),i.deleteShader(w),L=new yl(i,M),R=q2(i,M)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let R;this.getAttributes=function(){return R===void 0&&T(this),R};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(M,k2)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=z2++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=C,this.fragmentShader=w,this}let sb=0;class rb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new ob(e),t.set(e,n)),n}}class ob{constructor(e){this.id=sb++,this.code=e,this.usedTimes=0}}function ab(s,e,t,n,i,r,o){const a=new uh,c=new rb,l=new Set,u=[],f=i.logarithmicDepthBuffer,h=i.vertexTextures;let m=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(R){return l.add(R),R===0?"uv":`uv${R}`}function g(R,A,z,N,k){const H=N.fog,q=k.geometry,X=R.isMeshStandardMaterial?N.environment:null,K=(R.isMeshStandardMaterial?t:e).get(R.envMap||X),j=K&&K.mapping===Al?K.image.height:null,ae=x[R.type];R.precision!==null&&(m=i.getMaxPrecision(R.precision),m!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",m,"instead."));const fe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,he=fe!==void 0?fe.length:0;let Ie=0;q.morphAttributes.position!==void 0&&(Ie=1),q.morphAttributes.normal!==void 0&&(Ie=2),q.morphAttributes.color!==void 0&&(Ie=3);let Be,ue,be,ee;if(ae){const Ct=bs[ae];Be=Ct.vertexShader,ue=Ct.fragmentShader}else Be=R.vertexShader,ue=R.fragmentShader,c.update(R),be=c.getVertexShaderID(R),ee=c.getFragmentShaderID(R);const ie=s.getRenderTarget(),y=s.state.buffers.depth.getReversed(),ze=k.isInstancedMesh===!0,I=k.isBatchedMesh===!0,Xe=!!R.map,me=!!R.matcap,_=!!K,V=!!R.aoMap,xe=!!R.lightMap,ce=!!R.bumpMap,Ne=!!R.normalMap,Ee=!!R.displacementMap,Ze=!!R.emissiveMap,se=!!R.metalnessMap,U=!!R.roughnessMap,D=R.anisotropy>0,Z=R.clearcoat>0,pe=R.dispersion>0,Ce=R.iridescence>0,Me=R.sheen>0,qe=R.transmission>0,Ye=D&&!!R.anisotropyMap,de=Z&&!!R.clearcoatMap,Ge=Z&&!!R.clearcoatNormalMap,$=Z&&!!R.clearcoatRoughnessMap,_e=Ce&&!!R.iridescenceMap,W=Ce&&!!R.iridescenceThicknessMap,J=Me&&!!R.sheenColorMap,le=Me&&!!R.sheenRoughnessMap,De=!!R.specularMap,Ve=!!R.specularColorMap,Ke=!!R.specularIntensityMap,Y=qe&&!!R.transmissionMap,Oe=qe&&!!R.thicknessMap,ve=!!R.gradientMap,Te=!!R.alphaMap,je=R.alphaTest>0,Je=!!R.alphaHash,ht=!!R.extensions;let _t=yr;R.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(_t=s.toneMapping);const Ot={shaderID:ae,shaderType:R.type,shaderName:R.name,vertexShader:Be,fragmentShader:ue,defines:R.defines,customVertexShaderID:be,customFragmentShaderID:ee,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:m,batching:I,batchingColor:I&&k._colorsTexture!==null,instancing:ze,instancingColor:ze&&k.instanceColor!==null,instancingMorph:ze&&k.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ie===null?s.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:pi,alphaToCoverage:!!R.alphaToCoverage,map:Xe,matcap:me,envMap:_,envMapMode:_&&K.mapping,envMapCubeUVHeight:j,aoMap:V,lightMap:xe,bumpMap:ce,normalMap:Ne,displacementMap:h&&Ee,emissiveMap:Ze,normalMapObjectSpace:Ne&&R.normalMapType===Ug,normalMapTangentSpace:Ne&&R.normalMapType===R0,metalnessMap:se,roughnessMap:U,anisotropy:D,anisotropyMap:Ye,clearcoat:Z,clearcoatMap:de,clearcoatNormalMap:Ge,clearcoatRoughnessMap:$,dispersion:pe,iridescence:Ce,iridescenceMap:_e,iridescenceThicknessMap:W,sheen:Me,sheenColorMap:J,sheenRoughnessMap:le,specularMap:De,specularColorMap:Ve,specularIntensityMap:Ke,transmission:qe,transmissionMap:Y,thicknessMap:Oe,gradientMap:ve,opaque:R.transparent===!1&&R.blending===Po&&R.alphaToCoverage===!1,alphaMap:Te,alphaTest:je,alphaHash:Je,combine:R.combine,mapUv:Xe&&M(R.map.channel),aoMapUv:V&&M(R.aoMap.channel),lightMapUv:xe&&M(R.lightMap.channel),bumpMapUv:ce&&M(R.bumpMap.channel),normalMapUv:Ne&&M(R.normalMap.channel),displacementMapUv:Ee&&M(R.displacementMap.channel),emissiveMapUv:Ze&&M(R.emissiveMap.channel),metalnessMapUv:se&&M(R.metalnessMap.channel),roughnessMapUv:U&&M(R.roughnessMap.channel),anisotropyMapUv:Ye&&M(R.anisotropyMap.channel),clearcoatMapUv:de&&M(R.clearcoatMap.channel),clearcoatNormalMapUv:Ge&&M(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&M(R.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&M(R.iridescenceMap.channel),iridescenceThicknessMapUv:W&&M(R.iridescenceThicknessMap.channel),sheenColorMapUv:J&&M(R.sheenColorMap.channel),sheenRoughnessMapUv:le&&M(R.sheenRoughnessMap.channel),specularMapUv:De&&M(R.specularMap.channel),specularColorMapUv:Ve&&M(R.specularColorMap.channel),specularIntensityMapUv:Ke&&M(R.specularIntensityMap.channel),transmissionMapUv:Y&&M(R.transmissionMap.channel),thicknessMapUv:Oe&&M(R.thicknessMap.channel),alphaMapUv:Te&&M(R.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ne||D),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(Xe||Te),fog:!!H,useFog:R.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:y,skinning:k.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Ie,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:R.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:_t,decodeVideoTexture:Xe&&R.map.isVideoTexture===!0&&Zt.getTransfer(R.map.colorSpace)===mn,decodeVideoTextureEmissive:Ze&&R.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(R.emissiveMap.colorSpace)===mn,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Ai,flipSided:R.side===hi,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:ht&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&R.extensions.multiDraw===!0||I)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function p(R){const A=[];if(R.shaderID?A.push(R.shaderID):(A.push(R.customVertexShaderID),A.push(R.customFragmentShaderID)),R.defines!==void 0)for(const z in R.defines)A.push(z),A.push(R.defines[z]);return R.isRawShaderMaterial===!1&&(S(A,R),b(A,R),A.push(s.outputColorSpace)),A.push(R.customProgramCacheKey),A.join()}function S(R,A){R.push(A.precision),R.push(A.outputColorSpace),R.push(A.envMapMode),R.push(A.envMapCubeUVHeight),R.push(A.mapUv),R.push(A.alphaMapUv),R.push(A.lightMapUv),R.push(A.aoMapUv),R.push(A.bumpMapUv),R.push(A.normalMapUv),R.push(A.displacementMapUv),R.push(A.emissiveMapUv),R.push(A.metalnessMapUv),R.push(A.roughnessMapUv),R.push(A.anisotropyMapUv),R.push(A.clearcoatMapUv),R.push(A.clearcoatNormalMapUv),R.push(A.clearcoatRoughnessMapUv),R.push(A.iridescenceMapUv),R.push(A.iridescenceThicknessMapUv),R.push(A.sheenColorMapUv),R.push(A.sheenRoughnessMapUv),R.push(A.specularMapUv),R.push(A.specularColorMapUv),R.push(A.specularIntensityMapUv),R.push(A.transmissionMapUv),R.push(A.thicknessMapUv),R.push(A.combine),R.push(A.fogExp2),R.push(A.sizeAttenuation),R.push(A.morphTargetsCount),R.push(A.morphAttributeCount),R.push(A.numDirLights),R.push(A.numPointLights),R.push(A.numSpotLights),R.push(A.numSpotLightMaps),R.push(A.numHemiLights),R.push(A.numRectAreaLights),R.push(A.numDirLightShadows),R.push(A.numPointLightShadows),R.push(A.numSpotLightShadows),R.push(A.numSpotLightShadowsWithMaps),R.push(A.numLightProbes),R.push(A.shadowMapType),R.push(A.toneMapping),R.push(A.numClippingPlanes),R.push(A.numClipIntersection),R.push(A.depthPacking)}function b(R,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),R.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reverseDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),R.push(a.mask)}function v(R){const A=x[R.type];let z;if(A){const N=bs[A];z=A1.clone(N.uniforms)}else z=R.uniforms;return z}function C(R,A){let z;for(let N=0,k=u.length;N<k;N++){const H=u[N];if(H.cacheKey===A){z=H,++z.usedTimes;break}}return z===void 0&&(z=new ib(s,A,R,r),u.push(z)),z}function w(R){if(--R.usedTimes===0){const A=u.indexOf(R);u[A]=u[u.length-1],u.pop(),R.destroy()}}function T(R){c.remove(R)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:w,releaseShaderCache:T,programs:u,dispose:L}}function cb(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function lb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Hp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Vp(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f,h,m,x,M,g){let p=s[e];return p===void 0?(p={id:f.id,object:f,geometry:h,material:m,groupOrder:x,renderOrder:f.renderOrder,z:M,group:g},s[e]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=m,p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=M,p.group=g),e++,p}function a(f,h,m,x,M,g){const p=o(f,h,m,x,M,g);m.transmission>0?n.push(p):m.transparent===!0?i.push(p):t.push(p)}function c(f,h,m,x,M,g){const p=o(f,h,m,x,M,g);m.transmission>0?n.unshift(p):m.transparent===!0?i.unshift(p):t.unshift(p)}function l(f,h){t.length>1&&t.sort(f||lb),n.length>1&&n.sort(h||Hp),i.length>1&&i.sort(h||Hp)}function u(){for(let f=e,h=s.length;f<h;f++){const m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function ub(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Vp,s.set(n,[o])):i>=r.length?(o=new Vp,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function fb(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new gt};break;case"SpotLight":t={position:new O,direction:new O,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new O,halfWidth:new O,halfHeight:new O};break}return s[e.id]=t,t}}}function hb(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let db=0;function pb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function mb(s){const e=new fb,t=hb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);const i=new O,r=new bt,o=new bt;function a(l){let u=0,f=0,h=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let m=0,x=0,M=0,g=0,p=0,S=0,b=0,v=0,C=0,w=0,T=0;l.sort(pb);for(let R=0,A=l.length;R<A;R++){const z=l[R],N=z.color,k=z.intensity,H=z.distance,q=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)u+=N.r*k,f+=N.g*k,h+=N.b*k;else if(z.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(z.sh.coefficients[X],k);T++}else if(z.isDirectionalLight){const X=e.get(z);if(X.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const K=z.shadow,j=t.get(z);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=z.shadow.matrix,S++}n.directional[m]=X,m++}else if(z.isSpotLight){const X=e.get(z);X.position.setFromMatrixPosition(z.matrixWorld),X.color.copy(N).multiplyScalar(k),X.distance=H,X.coneCos=Math.cos(z.angle),X.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),X.decay=z.decay,n.spot[M]=X;const K=z.shadow;if(z.map&&(n.spotLightMap[C]=z.map,C++,K.updateMatrices(z),z.castShadow&&w++),n.spotLightMatrix[M]=K.matrix,z.castShadow){const j=t.get(z);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,n.spotShadow[M]=j,n.spotShadowMap[M]=q,v++}M++}else if(z.isRectAreaLight){const X=e.get(z);X.color.copy(N).multiplyScalar(k),X.halfWidth.set(z.width*.5,0,0),X.halfHeight.set(0,z.height*.5,0),n.rectArea[g]=X,g++}else if(z.isPointLight){const X=e.get(z);if(X.color.copy(z.color).multiplyScalar(z.intensity),X.distance=z.distance,X.decay=z.decay,z.castShadow){const K=z.shadow,j=t.get(z);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,j.shadowCameraNear=K.camera.near,j.shadowCameraFar=K.camera.far,n.pointShadow[x]=j,n.pointShadowMap[x]=q,n.pointShadowMatrix[x]=z.shadow.matrix,b++}n.point[x]=X,x++}else if(z.isHemisphereLight){const X=e.get(z);X.skyColor.copy(z.color).multiplyScalar(k),X.groundColor.copy(z.groundColor).multiplyScalar(k),n.hemi[p]=X,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const L=n.hash;(L.directionalLength!==m||L.pointLength!==x||L.spotLength!==M||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==S||L.numPointShadows!==b||L.numSpotShadows!==v||L.numSpotMaps!==C||L.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=M,n.rectArea.length=g,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+C-w,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,L.directionalLength=m,L.pointLength=x,L.spotLength=M,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=S,L.numPointShadows=b,L.numSpotShadows=v,L.numSpotMaps=C,L.numLightProbes=T,n.version=db++)}function c(l,u){let f=0,h=0,m=0,x=0,M=0;const g=u.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const b=l[p];if(b.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(b.isSpotLight){const v=n.spot[m];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),m++}else if(b.isRectAreaLight){const v=n.rectArea[x];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){const v=n.point[h];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),h++}else if(b.isHemisphereLight){const v=n.hemi[M];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),M++}}}return{setup:a,setupView:c,state:n}}function Gp(s){const e=new mb(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function gb(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Gp(s),e.set(i,[a])):r>=o.length?(a=new Gp(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const xb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vb=`uniform sampler2D shadow_pass;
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
}`;function yb(s,e,t){let n=new Cl;const i=new tt,r=new tt,o=new jt,a=new xx({depthPacking:Ng}),c=new vx,l={},u=t.maxTextureSize,f={[Ms]:hi,[hi]:Ms,[Ai]:Ai},h=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:xb,fragmentShader:vb}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const x=new on;x.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new lt(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=d0;let p=this.type;this.render=function(w,T,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const R=s.getRenderTarget(),A=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),N=s.state;N.setBlending(vr),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const k=p!==Ws&&this.type===Ws,H=p===Ws&&this.type!==Ws;for(let q=0,X=w.length;q<X;q++){const K=w[q],j=K.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;i.copy(j.mapSize);const ae=j.getFrameExtents();if(i.multiply(ae),r.copy(j.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ae.x),i.x=r.x*ae.x,j.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ae.y),i.y=r.y*ae.y,j.mapSize.y=r.y)),j.map===null||k===!0||H===!0){const he=this.type!==Ws?{minFilter:di,magFilter:di}:{};j.map!==null&&j.map.dispose(),j.map=new Mr(i.x,i.y,he),j.map.texture.name=K.name+".shadowMap",j.camera.updateProjectionMatrix()}s.setRenderTarget(j.map),s.clear();const fe=j.getViewportCount();for(let he=0;he<fe;he++){const Ie=j.getViewport(he);o.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),N.viewport(o),j.updateMatrices(K,he),n=j.getFrustum(),v(T,L,j.camera,K,this.type)}j.isPointLightShadow!==!0&&this.type===Ws&&S(j,L),j.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(R,A,z)};function S(w,T){const L=e.update(M);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Mr(i.x,i.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(T,null,L,h,M,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(T,null,L,m,M,null)}function b(w,T,L,R){let A=null;const z=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(z!==void 0)A=z;else if(A=L.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const N=A.uuid,k=T.uuid;let H=l[N];H===void 0&&(H={},l[N]=H);let q=H[k];q===void 0&&(q=A.clone(),H[k]=q,T.addEventListener("dispose",C)),A=q}if(A.visible=T.visible,A.wireframe=T.wireframe,R===Ws?A.side=T.shadowSide!==null?T.shadowSide:T.side:A.side=T.shadowSide!==null?T.shadowSide:f[T.side],A.alphaMap=T.alphaMap,A.alphaTest=T.alphaTest,A.map=T.map,A.clipShadows=T.clipShadows,A.clippingPlanes=T.clippingPlanes,A.clipIntersection=T.clipIntersection,A.displacementMap=T.displacementMap,A.displacementScale=T.displacementScale,A.displacementBias=T.displacementBias,A.wireframeLinewidth=T.wireframeLinewidth,A.linewidth=T.linewidth,L.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const N=s.properties.get(A);N.light=L}return A}function v(w,T,L,R,A){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===Ws)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);const k=e.update(w),H=w.material;if(Array.isArray(H)){const q=k.groups;for(let X=0,K=q.length;X<K;X++){const j=q[X],ae=H[j.materialIndex];if(ae&&ae.visible){const fe=b(w,ae,R,A);w.onBeforeShadow(s,w,T,L,k,fe,j),s.renderBufferDirect(L,null,k,fe,w,j),w.onAfterShadow(s,w,T,L,k,fe,j)}}}else if(H.visible){const q=b(w,H,R,A);w.onBeforeShadow(s,w,T,L,k,q,null),s.renderBufferDirect(L,null,k,q,w,null),w.onAfterShadow(s,w,T,L,k,q,null)}}const N=w.children;for(let k=0,H=N.length;k<H;k++)v(N[k],T,L,R,A)}function C(w){w.target.removeEventListener("dispose",C);for(const L in l){const R=l[L],A=w.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}const _b={[rf]:of,[af]:uf,[cf]:ff,[Fo]:lf,[of]:rf,[uf]:af,[ff]:cf,[lf]:Fo};function bb(s,e){function t(){let Y=!1;const Oe=new jt;let ve=null;const Te=new jt(0,0,0,0);return{setMask:function(je){ve!==je&&!Y&&(s.colorMask(je,je,je,je),ve=je)},setLocked:function(je){Y=je},setClear:function(je,Je,ht,_t,Ot){Ot===!0&&(je*=_t,Je*=_t,ht*=_t),Oe.set(je,Je,ht,_t),Te.equals(Oe)===!1&&(s.clearColor(je,Je,ht,_t),Te.copy(Oe))},reset:function(){Y=!1,ve=null,Te.set(-1,0,0,0)}}}function n(){let Y=!1,Oe=!1,ve=null,Te=null,je=null;return{setReversed:function(Je){if(Oe!==Je){const ht=e.get("EXT_clip_control");Oe?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT);const _t=je;je=null,this.setClear(_t)}Oe=Je},getReversed:function(){return Oe},setTest:function(Je){Je?ie(s.DEPTH_TEST):y(s.DEPTH_TEST)},setMask:function(Je){ve!==Je&&!Y&&(s.depthMask(Je),ve=Je)},setFunc:function(Je){if(Oe&&(Je=_b[Je]),Te!==Je){switch(Je){case rf:s.depthFunc(s.NEVER);break;case of:s.depthFunc(s.ALWAYS);break;case af:s.depthFunc(s.LESS);break;case Fo:s.depthFunc(s.LEQUAL);break;case cf:s.depthFunc(s.EQUAL);break;case lf:s.depthFunc(s.GEQUAL);break;case uf:s.depthFunc(s.GREATER);break;case ff:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Te=Je}},setLocked:function(Je){Y=Je},setClear:function(Je){je!==Je&&(Oe&&(Je=1-Je),s.clearDepth(Je),je=Je)},reset:function(){Y=!1,ve=null,Te=null,je=null,Oe=!1}}}function i(){let Y=!1,Oe=null,ve=null,Te=null,je=null,Je=null,ht=null,_t=null,Ot=null;return{setTest:function(Ct){Y||(Ct?ie(s.STENCIL_TEST):y(s.STENCIL_TEST))},setMask:function(Ct){Oe!==Ct&&!Y&&(s.stencilMask(Ct),Oe=Ct)},setFunc:function(Ct,Et,Gt){(ve!==Ct||Te!==Et||je!==Gt)&&(s.stencilFunc(Ct,Et,Gt),ve=Ct,Te=Et,je=Gt)},setOp:function(Ct,Et,Gt){(Je!==Ct||ht!==Et||_t!==Gt)&&(s.stencilOp(Ct,Et,Gt),Je=Ct,ht=Et,_t=Gt)},setLocked:function(Ct){Y=Ct},setClear:function(Ct){Ot!==Ct&&(s.clearStencil(Ct),Ot=Ct)},reset:function(){Y=!1,Oe=null,ve=null,Te=null,je=null,Je=null,ht=null,_t=null,Ot=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,m=[],x=null,M=!1,g=null,p=null,S=null,b=null,v=null,C=null,w=null,T=new gt(0,0,0),L=0,R=!1,A=null,z=null,N=null,k=null,H=null;const q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,K=0;const j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(j)[1]),X=K>=1):j.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),X=K>=2);let ae=null,fe={};const he=s.getParameter(s.SCISSOR_BOX),Ie=s.getParameter(s.VIEWPORT),Be=new jt().fromArray(he),ue=new jt().fromArray(Ie);function be(Y,Oe,ve,Te){const je=new Uint8Array(4),Je=s.createTexture();s.bindTexture(Y,Je),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ht=0;ht<ve;ht++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(Oe,0,s.RGBA,1,1,Te,0,s.RGBA,s.UNSIGNED_BYTE,je):s.texImage2D(Oe+ht,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,je);return Je}const ee={};ee[s.TEXTURE_2D]=be(s.TEXTURE_2D,s.TEXTURE_2D,1),ee[s.TEXTURE_CUBE_MAP]=be(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[s.TEXTURE_2D_ARRAY]=be(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ee[s.TEXTURE_3D]=be(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(s.DEPTH_TEST),o.setFunc(Fo),ce(!1),Ne(_d),ie(s.CULL_FACE),V(vr);function ie(Y){u[Y]!==!0&&(s.enable(Y),u[Y]=!0)}function y(Y){u[Y]!==!1&&(s.disable(Y),u[Y]=!1)}function ze(Y,Oe){return f[Y]!==Oe?(s.bindFramebuffer(Y,Oe),f[Y]=Oe,Y===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Oe),Y===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Oe),!0):!1}function I(Y,Oe){let ve=m,Te=!1;if(Y){ve=h.get(Oe),ve===void 0&&(ve=[],h.set(Oe,ve));const je=Y.textures;if(ve.length!==je.length||ve[0]!==s.COLOR_ATTACHMENT0){for(let Je=0,ht=je.length;Je<ht;Je++)ve[Je]=s.COLOR_ATTACHMENT0+Je;ve.length=je.length,Te=!0}}else ve[0]!==s.BACK&&(ve[0]=s.BACK,Te=!0);Te&&s.drawBuffers(ve)}function Xe(Y){return x!==Y?(s.useProgram(Y),x=Y,!0):!1}const me={[Nr]:s.FUNC_ADD,[sg]:s.FUNC_SUBTRACT,[rg]:s.FUNC_REVERSE_SUBTRACT};me[og]=s.MIN,me[ag]=s.MAX;const _={[cg]:s.ZERO,[lg]:s.ONE,[ug]:s.SRC_COLOR,[nf]:s.SRC_ALPHA,[gg]:s.SRC_ALPHA_SATURATE,[pg]:s.DST_COLOR,[hg]:s.DST_ALPHA,[fg]:s.ONE_MINUS_SRC_COLOR,[sf]:s.ONE_MINUS_SRC_ALPHA,[mg]:s.ONE_MINUS_DST_COLOR,[dg]:s.ONE_MINUS_DST_ALPHA,[xg]:s.CONSTANT_COLOR,[vg]:s.ONE_MINUS_CONSTANT_COLOR,[yg]:s.CONSTANT_ALPHA,[_g]:s.ONE_MINUS_CONSTANT_ALPHA};function V(Y,Oe,ve,Te,je,Je,ht,_t,Ot,Ct){if(Y===vr){M===!0&&(y(s.BLEND),M=!1);return}if(M===!1&&(ie(s.BLEND),M=!0),Y!==ig){if(Y!==g||Ct!==R){if((p!==Nr||v!==Nr)&&(s.blendEquation(s.FUNC_ADD),p=Nr,v=Nr),Ct)switch(Y){case Po:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wa:s.blendFunc(s.ONE,s.ONE);break;case bd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Md:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Po:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wa:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case bd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Md:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}S=null,b=null,C=null,w=null,T.set(0,0,0),L=0,g=Y,R=Ct}return}je=je||Oe,Je=Je||ve,ht=ht||Te,(Oe!==p||je!==v)&&(s.blendEquationSeparate(me[Oe],me[je]),p=Oe,v=je),(ve!==S||Te!==b||Je!==C||ht!==w)&&(s.blendFuncSeparate(_[ve],_[Te],_[Je],_[ht]),S=ve,b=Te,C=Je,w=ht),(_t.equals(T)===!1||Ot!==L)&&(s.blendColor(_t.r,_t.g,_t.b,Ot),T.copy(_t),L=Ot),g=Y,R=!1}function xe(Y,Oe){Y.side===Ai?y(s.CULL_FACE):ie(s.CULL_FACE);let ve=Y.side===hi;Oe&&(ve=!ve),ce(ve),Y.blending===Po&&Y.transparent===!1?V(vr):V(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);const Te=Y.stencilWrite;a.setTest(Te),Te&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Ze(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?ie(s.SAMPLE_ALPHA_TO_COVERAGE):y(s.SAMPLE_ALPHA_TO_COVERAGE)}function ce(Y){A!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),A=Y)}function Ne(Y){Y!==tg?(ie(s.CULL_FACE),Y!==z&&(Y===_d?s.cullFace(s.BACK):Y===ng?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):y(s.CULL_FACE),z=Y}function Ee(Y){Y!==N&&(X&&s.lineWidth(Y),N=Y)}function Ze(Y,Oe,ve){Y?(ie(s.POLYGON_OFFSET_FILL),(k!==Oe||H!==ve)&&(s.polygonOffset(Oe,ve),k=Oe,H=ve)):y(s.POLYGON_OFFSET_FILL)}function se(Y){Y?ie(s.SCISSOR_TEST):y(s.SCISSOR_TEST)}function U(Y){Y===void 0&&(Y=s.TEXTURE0+q-1),ae!==Y&&(s.activeTexture(Y),ae=Y)}function D(Y,Oe,ve){ve===void 0&&(ae===null?ve=s.TEXTURE0+q-1:ve=ae);let Te=fe[ve];Te===void 0&&(Te={type:void 0,texture:void 0},fe[ve]=Te),(Te.type!==Y||Te.texture!==Oe)&&(ae!==ve&&(s.activeTexture(ve),ae=ve),s.bindTexture(Y,Oe||ee[Y]),Te.type=Y,Te.texture=Oe)}function Z(){const Y=fe[ae];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function pe(){try{s.compressedTexImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ce(){try{s.compressedTexImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Me(){try{s.texSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function qe(){try{s.texSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ye(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function de(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ge(){try{s.texStorage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function $(){try{s.texStorage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _e(){try{s.texImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function W(){try{s.texImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function J(Y){Be.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),Be.copy(Y))}function le(Y){ue.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),ue.copy(Y))}function De(Y,Oe){let ve=l.get(Oe);ve===void 0&&(ve=new WeakMap,l.set(Oe,ve));let Te=ve.get(Y);Te===void 0&&(Te=s.getUniformBlockIndex(Oe,Y.name),ve.set(Y,Te))}function Ve(Y,Oe){const Te=l.get(Oe).get(Y);c.get(Oe)!==Te&&(s.uniformBlockBinding(Oe,Te,Y.__bindingPointIndex),c.set(Oe,Te))}function Ke(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},ae=null,fe={},f={},h=new WeakMap,m=[],x=null,M=!1,g=null,p=null,S=null,b=null,v=null,C=null,w=null,T=new gt(0,0,0),L=0,R=!1,A=null,z=null,N=null,k=null,H=null,Be.set(0,0,s.canvas.width,s.canvas.height),ue.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:y,bindFramebuffer:ze,drawBuffers:I,useProgram:Xe,setBlending:V,setMaterial:xe,setFlipSided:ce,setCullFace:Ne,setLineWidth:Ee,setPolygonOffset:Ze,setScissorTest:se,activeTexture:U,bindTexture:D,unbindTexture:Z,compressedTexImage2D:pe,compressedTexImage3D:Ce,texImage2D:_e,texImage3D:W,updateUBOMapping:De,uniformBlockBinding:Ve,texStorage2D:Ge,texStorage3D:$,texSubImage2D:Me,texSubImage3D:qe,compressedTexSubImage2D:Ye,compressedTexSubImage3D:de,scissor:J,viewport:le,reset:Ke}}function Mb(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,u=new WeakMap;let f;const h=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,D){return m?new OffscreenCanvas(U,D):ja("canvas")}function M(U,D,Z){let pe=1;const Ce=se(U);if((Ce.width>Z||Ce.height>Z)&&(pe=Z/Math.max(Ce.width,Ce.height)),pe<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const Me=Math.floor(pe*Ce.width),qe=Math.floor(pe*Ce.height);f===void 0&&(f=x(Me,qe));const Ye=D?x(Me,qe):f;return Ye.width=Me,Ye.height=qe,Ye.getContext("2d").drawImage(U,0,0,Me,qe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ce.width+"x"+Ce.height+") to ("+Me+"x"+qe+")."),Ye}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ce.width+"x"+Ce.height+")."),U;return U}function g(U){return U.generateMipmaps}function p(U){s.generateMipmap(U)}function S(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(U,D,Z,pe,Ce=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Me=D;if(D===s.RED&&(Z===s.FLOAT&&(Me=s.R32F),Z===s.HALF_FLOAT&&(Me=s.R16F),Z===s.UNSIGNED_BYTE&&(Me=s.R8)),D===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(Me=s.R8UI),Z===s.UNSIGNED_SHORT&&(Me=s.R16UI),Z===s.UNSIGNED_INT&&(Me=s.R32UI),Z===s.BYTE&&(Me=s.R8I),Z===s.SHORT&&(Me=s.R16I),Z===s.INT&&(Me=s.R32I)),D===s.RG&&(Z===s.FLOAT&&(Me=s.RG32F),Z===s.HALF_FLOAT&&(Me=s.RG16F),Z===s.UNSIGNED_BYTE&&(Me=s.RG8)),D===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(Me=s.RG8UI),Z===s.UNSIGNED_SHORT&&(Me=s.RG16UI),Z===s.UNSIGNED_INT&&(Me=s.RG32UI),Z===s.BYTE&&(Me=s.RG8I),Z===s.SHORT&&(Me=s.RG16I),Z===s.INT&&(Me=s.RG32I)),D===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(Me=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(Me=s.RGB16UI),Z===s.UNSIGNED_INT&&(Me=s.RGB32UI),Z===s.BYTE&&(Me=s.RGB8I),Z===s.SHORT&&(Me=s.RGB16I),Z===s.INT&&(Me=s.RGB32I)),D===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(Me=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(Me=s.RGBA16UI),Z===s.UNSIGNED_INT&&(Me=s.RGBA32UI),Z===s.BYTE&&(Me=s.RGBA8I),Z===s.SHORT&&(Me=s.RGBA16I),Z===s.INT&&(Me=s.RGBA32I)),D===s.RGB&&Z===s.UNSIGNED_INT_5_9_9_9_REV&&(Me=s.RGB9_E5),D===s.RGBA){const qe=Ce?wl:Zt.getTransfer(pe);Z===s.FLOAT&&(Me=s.RGBA32F),Z===s.HALF_FLOAT&&(Me=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(Me=qe===mn?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT_4_4_4_4&&(Me=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(Me=s.RGB5_A1)}return(Me===s.R16F||Me===s.R32F||Me===s.RG16F||Me===s.RG32F||Me===s.RGBA16F||Me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Me}function v(U,D){let Z;return U?D===null||D===Or||D===Oo?Z=s.DEPTH24_STENCIL8:D===is?Z=s.DEPTH32F_STENCIL8:D===Xa&&(Z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===Or||D===Oo?Z=s.DEPTH_COMPONENT24:D===is?Z=s.DEPTH_COMPONENT32F:D===Xa&&(Z=s.DEPTH_COMPONENT16),Z}function C(U,D){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==di&&U.minFilter!==_i?Math.log2(Math.max(D.width,D.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?D.mipmaps.length:1}function w(U){const D=U.target;D.removeEventListener("dispose",w),L(D),D.isVideoTexture&&u.delete(D)}function T(U){const D=U.target;D.removeEventListener("dispose",T),A(D)}function L(U){const D=n.get(U);if(D.__webglInit===void 0)return;const Z=U.source,pe=h.get(Z);if(pe){const Ce=pe[D.__cacheKey];Ce.usedTimes--,Ce.usedTimes===0&&R(U),Object.keys(pe).length===0&&h.delete(Z)}n.remove(U)}function R(U){const D=n.get(U);s.deleteTexture(D.__webglTexture);const Z=U.source,pe=h.get(Z);delete pe[D.__cacheKey],o.memory.textures--}function A(U){const D=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(D.__webglFramebuffer[pe]))for(let Ce=0;Ce<D.__webglFramebuffer[pe].length;Ce++)s.deleteFramebuffer(D.__webglFramebuffer[pe][Ce]);else s.deleteFramebuffer(D.__webglFramebuffer[pe]);D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer[pe])}else{if(Array.isArray(D.__webglFramebuffer))for(let pe=0;pe<D.__webglFramebuffer.length;pe++)s.deleteFramebuffer(D.__webglFramebuffer[pe]);else s.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&s.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let pe=0;pe<D.__webglColorRenderbuffer.length;pe++)D.__webglColorRenderbuffer[pe]&&s.deleteRenderbuffer(D.__webglColorRenderbuffer[pe]);D.__webglDepthRenderbuffer&&s.deleteRenderbuffer(D.__webglDepthRenderbuffer)}const Z=U.textures;for(let pe=0,Ce=Z.length;pe<Ce;pe++){const Me=n.get(Z[pe]);Me.__webglTexture&&(s.deleteTexture(Me.__webglTexture),o.memory.textures--),n.remove(Z[pe])}n.remove(U)}let z=0;function N(){z=0}function k(){const U=z;return U>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+i.maxTextures),z+=1,U}function H(U){const D=[];return D.push(U.wrapS),D.push(U.wrapT),D.push(U.wrapR||0),D.push(U.magFilter),D.push(U.minFilter),D.push(U.anisotropy),D.push(U.internalFormat),D.push(U.format),D.push(U.type),D.push(U.generateMipmaps),D.push(U.premultiplyAlpha),D.push(U.flipY),D.push(U.unpackAlignment),D.push(U.colorSpace),D.join()}function q(U,D){const Z=n.get(U);if(U.isVideoTexture&&Ee(U),U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){const pe=U.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(Z,U,D);return}}t.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+D)}function X(U,D){const Z=n.get(U);if(U.version>0&&Z.__version!==U.version){ue(Z,U,D);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+D)}function K(U,D){const Z=n.get(U);if(U.version>0&&Z.__version!==U.version){ue(Z,U,D);return}t.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+D)}function j(U,D){const Z=n.get(U);if(U.version>0&&Z.__version!==U.version){be(Z,U,D);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+D)}const ae={[ws]:s.REPEAT,[gr]:s.CLAMP_TO_EDGE,[Ml]:s.MIRRORED_REPEAT},fe={[di]:s.NEAREST,[x0]:s.NEAREST_MIPMAP_NEAREST,[Ua]:s.NEAREST_MIPMAP_LINEAR,[_i]:s.LINEAR,[hl]:s.LINEAR_MIPMAP_NEAREST,[qs]:s.LINEAR_MIPMAP_LINEAR},he={[Fg]:s.NEVER,[Vg]:s.ALWAYS,[kg]:s.LESS,[C0]:s.LEQUAL,[zg]:s.EQUAL,[Hg]:s.GEQUAL,[Og]:s.GREATER,[Bg]:s.NOTEQUAL};function Ie(U,D){if(D.type===is&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===_i||D.magFilter===hl||D.magFilter===Ua||D.magFilter===qs||D.minFilter===_i||D.minFilter===hl||D.minFilter===Ua||D.minFilter===qs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,ae[D.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,ae[D.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,ae[D.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,fe[D.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,fe[D.minFilter]),D.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,he[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===di||D.minFilter!==Ua&&D.minFilter!==qs||D.type===is&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(U,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,i.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function Be(U,D){let Z=!1;U.__webglInit===void 0&&(U.__webglInit=!0,D.addEventListener("dispose",w));const pe=D.source;let Ce=h.get(pe);Ce===void 0&&(Ce={},h.set(pe,Ce));const Me=H(D);if(Me!==U.__cacheKey){Ce[Me]===void 0&&(Ce[Me]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),Ce[Me].usedTimes++;const qe=Ce[U.__cacheKey];qe!==void 0&&(Ce[U.__cacheKey].usedTimes--,qe.usedTimes===0&&R(D)),U.__cacheKey=Me,U.__webglTexture=Ce[Me].texture}return Z}function ue(U,D,Z){let pe=s.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(pe=s.TEXTURE_2D_ARRAY),D.isData3DTexture&&(pe=s.TEXTURE_3D);const Ce=Be(U,D),Me=D.source;t.bindTexture(pe,U.__webglTexture,s.TEXTURE0+Z);const qe=n.get(Me);if(Me.version!==qe.__version||Ce===!0){t.activeTexture(s.TEXTURE0+Z);const Ye=Zt.getPrimaries(Zt.workingColorSpace),de=D.colorSpace===mr?null:Zt.getPrimaries(D.colorSpace),Ge=D.colorSpace===mr||Ye===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let $=M(D.image,!1,i.maxTextureSize);$=Ze(D,$);const _e=r.convert(D.format,D.colorSpace),W=r.convert(D.type);let J=b(D.internalFormat,_e,W,D.colorSpace,D.isVideoTexture);Ie(pe,D);let le;const De=D.mipmaps,Ve=D.isVideoTexture!==!0,Ke=qe.__version===void 0||Ce===!0,Y=Me.dataReady,Oe=C(D,$);if(D.isDepthTexture)J=v(D.format===Bo,D.type),Ke&&(Ve?t.texStorage2D(s.TEXTURE_2D,1,J,$.width,$.height):t.texImage2D(s.TEXTURE_2D,0,J,$.width,$.height,0,_e,W,null));else if(D.isDataTexture)if(De.length>0){Ve&&Ke&&t.texStorage2D(s.TEXTURE_2D,Oe,J,De[0].width,De[0].height);for(let ve=0,Te=De.length;ve<Te;ve++)le=De[ve],Ve?Y&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,le.width,le.height,_e,W,le.data):t.texImage2D(s.TEXTURE_2D,ve,J,le.width,le.height,0,_e,W,le.data);D.generateMipmaps=!1}else Ve?(Ke&&t.texStorage2D(s.TEXTURE_2D,Oe,J,$.width,$.height),Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,$.width,$.height,_e,W,$.data)):t.texImage2D(s.TEXTURE_2D,0,J,$.width,$.height,0,_e,W,$.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Ve&&Ke&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,J,De[0].width,De[0].height,$.depth);for(let ve=0,Te=De.length;ve<Te;ve++)if(le=De[ve],D.format!==Oi)if(_e!==null)if(Ve){if(Y)if(D.layerUpdates.size>0){const je=yp(le.width,le.height,D.format,D.type);for(const Je of D.layerUpdates){const ht=le.data.subarray(Je*je/le.data.BYTES_PER_ELEMENT,(Je+1)*je/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,Je,le.width,le.height,1,_e,ht)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,le.width,le.height,$.depth,_e,le.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ve,J,le.width,le.height,$.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?Y&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,le.width,le.height,$.depth,_e,W,le.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ve,J,le.width,le.height,$.depth,0,_e,W,le.data)}else{Ve&&Ke&&t.texStorage2D(s.TEXTURE_2D,Oe,J,De[0].width,De[0].height);for(let ve=0,Te=De.length;ve<Te;ve++)le=De[ve],D.format!==Oi?_e!==null?Ve?Y&&t.compressedTexSubImage2D(s.TEXTURE_2D,ve,0,0,le.width,le.height,_e,le.data):t.compressedTexImage2D(s.TEXTURE_2D,ve,J,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?Y&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,le.width,le.height,_e,W,le.data):t.texImage2D(s.TEXTURE_2D,ve,J,le.width,le.height,0,_e,W,le.data)}else if(D.isDataArrayTexture)if(Ve){if(Ke&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,J,$.width,$.height,$.depth),Y)if(D.layerUpdates.size>0){const ve=yp($.width,$.height,D.format,D.type);for(const Te of D.layerUpdates){const je=$.data.subarray(Te*ve/$.data.BYTES_PER_ELEMENT,(Te+1)*ve/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Te,$.width,$.height,1,_e,W,je)}D.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,_e,W,$.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,J,$.width,$.height,$.depth,0,_e,W,$.data);else if(D.isData3DTexture)Ve?(Ke&&t.texStorage3D(s.TEXTURE_3D,Oe,J,$.width,$.height,$.depth),Y&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,_e,W,$.data)):t.texImage3D(s.TEXTURE_3D,0,J,$.width,$.height,$.depth,0,_e,W,$.data);else if(D.isFramebufferTexture){if(Ke)if(Ve)t.texStorage2D(s.TEXTURE_2D,Oe,J,$.width,$.height);else{let ve=$.width,Te=$.height;for(let je=0;je<Oe;je++)t.texImage2D(s.TEXTURE_2D,je,J,ve,Te,0,_e,W,null),ve>>=1,Te>>=1}}else if(De.length>0){if(Ve&&Ke){const ve=se(De[0]);t.texStorage2D(s.TEXTURE_2D,Oe,J,ve.width,ve.height)}for(let ve=0,Te=De.length;ve<Te;ve++)le=De[ve],Ve?Y&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,_e,W,le):t.texImage2D(s.TEXTURE_2D,ve,J,_e,W,le);D.generateMipmaps=!1}else if(Ve){if(Ke){const ve=se($);t.texStorage2D(s.TEXTURE_2D,Oe,J,ve.width,ve.height)}Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,_e,W,$)}else t.texImage2D(s.TEXTURE_2D,0,J,_e,W,$);g(D)&&p(pe),qe.__version=Me.version,D.onUpdate&&D.onUpdate(D)}U.__version=D.version}function be(U,D,Z){if(D.image.length!==6)return;const pe=Be(U,D),Ce=D.source;t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+Z);const Me=n.get(Ce);if(Ce.version!==Me.__version||pe===!0){t.activeTexture(s.TEXTURE0+Z);const qe=Zt.getPrimaries(Zt.workingColorSpace),Ye=D.colorSpace===mr?null:Zt.getPrimaries(D.colorSpace),de=D.colorSpace===mr||qe===Ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const Ge=D.isCompressedTexture||D.image[0].isCompressedTexture,$=D.image[0]&&D.image[0].isDataTexture,_e=[];for(let Te=0;Te<6;Te++)!Ge&&!$?_e[Te]=M(D.image[Te],!0,i.maxCubemapSize):_e[Te]=$?D.image[Te].image:D.image[Te],_e[Te]=Ze(D,_e[Te]);const W=_e[0],J=r.convert(D.format,D.colorSpace),le=r.convert(D.type),De=b(D.internalFormat,J,le,D.colorSpace),Ve=D.isVideoTexture!==!0,Ke=Me.__version===void 0||pe===!0,Y=Ce.dataReady;let Oe=C(D,W);Ie(s.TEXTURE_CUBE_MAP,D);let ve;if(Ge){Ve&&Ke&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,De,W.width,W.height);for(let Te=0;Te<6;Te++){ve=_e[Te].mipmaps;for(let je=0;je<ve.length;je++){const Je=ve[je];D.format!==Oi?J!==null?Ve?Y&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,0,0,Je.width,Je.height,J,Je.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,De,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,0,0,Je.width,Je.height,J,le,Je.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,De,Je.width,Je.height,0,J,le,Je.data)}}}else{if(ve=D.mipmaps,Ve&&Ke){ve.length>0&&Oe++;const Te=se(_e[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,De,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if($){Ve?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,_e[Te].width,_e[Te].height,J,le,_e[Te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,De,_e[Te].width,_e[Te].height,0,J,le,_e[Te].data);for(let je=0;je<ve.length;je++){const ht=ve[je].image[Te].image;Ve?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,0,0,ht.width,ht.height,J,le,ht.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,De,ht.width,ht.height,0,J,le,ht.data)}}else{Ve?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,J,le,_e[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,De,J,le,_e[Te]);for(let je=0;je<ve.length;je++){const Je=ve[je];Ve?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,0,0,J,le,Je.image[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,De,J,le,Je.image[Te])}}}g(D)&&p(s.TEXTURE_CUBE_MAP),Me.__version=Ce.version,D.onUpdate&&D.onUpdate(D)}U.__version=D.version}function ee(U,D,Z,pe,Ce,Me){const qe=r.convert(Z.format,Z.colorSpace),Ye=r.convert(Z.type),de=b(Z.internalFormat,qe,Ye,Z.colorSpace),Ge=n.get(D),$=n.get(Z);if($.__renderTarget=D,!Ge.__hasExternalTextures){const _e=Math.max(1,D.width>>Me),W=Math.max(1,D.height>>Me);Ce===s.TEXTURE_3D||Ce===s.TEXTURE_2D_ARRAY?t.texImage3D(Ce,Me,de,_e,W,D.depth,0,qe,Ye,null):t.texImage2D(Ce,Me,de,_e,W,0,qe,Ye,null)}t.bindFramebuffer(s.FRAMEBUFFER,U),Ne(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,Ce,$.__webglTexture,0,ce(D)):(Ce===s.TEXTURE_2D||Ce>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Ce<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pe,Ce,$.__webglTexture,Me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(U,D,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,U),D.depthBuffer){const pe=D.depthTexture,Ce=pe&&pe.isDepthTexture?pe.type:null,Me=v(D.stencilBuffer,Ce),qe=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ye=ce(D);Ne(D)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ye,Me,D.width,D.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ye,Me,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,Me,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,qe,s.RENDERBUFFER,U)}else{const pe=D.textures;for(let Ce=0;Ce<pe.length;Ce++){const Me=pe[Ce],qe=r.convert(Me.format,Me.colorSpace),Ye=r.convert(Me.type),de=b(Me.internalFormat,qe,Ye,Me.colorSpace),Ge=ce(D);Z&&Ne(D)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge,de,D.width,D.height):Ne(D)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ge,de,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,de,D.width,D.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function y(U,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,U),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pe=n.get(D.depthTexture);pe.__renderTarget=D,(!pe.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),q(D.depthTexture,0);const Ce=pe.__webglTexture,Me=ce(D);if(D.depthTexture.format===Lo)Ne(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ce,0,Me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ce,0);else if(D.depthTexture.format===Bo)Ne(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ce,0,Me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ce,0);else throw new Error("Unknown depthTexture format")}function ze(U){const D=n.get(U),Z=U.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==U.depthTexture){const pe=U.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),pe){const Ce=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,pe.removeEventListener("dispose",Ce)};pe.addEventListener("dispose",Ce),D.__depthDisposeCallback=Ce}D.__boundDepthTexture=pe}if(U.depthTexture&&!D.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");y(D.__webglFramebuffer,U)}else if(Z){D.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer[pe]),D.__webglDepthbuffer[pe]===void 0)D.__webglDepthbuffer[pe]=s.createRenderbuffer(),ie(D.__webglDepthbuffer[pe],U,!1);else{const Ce=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=D.__webglDepthbuffer[pe];s.bindRenderbuffer(s.RENDERBUFFER,Me),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ce,s.RENDERBUFFER,Me)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=s.createRenderbuffer(),ie(D.__webglDepthbuffer,U,!1);else{const pe=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=D.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,Ce)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function I(U,D,Z){const pe=n.get(U);D!==void 0&&ee(pe.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&ze(U)}function Xe(U){const D=U.texture,Z=n.get(U),pe=n.get(D);U.addEventListener("dispose",T);const Ce=U.textures,Me=U.isWebGLCubeRenderTarget===!0,qe=Ce.length>1;if(qe||(pe.__webglTexture===void 0&&(pe.__webglTexture=s.createTexture()),pe.__version=D.version,o.memory.textures++),Me){Z.__webglFramebuffer=[];for(let Ye=0;Ye<6;Ye++)if(D.mipmaps&&D.mipmaps.length>0){Z.__webglFramebuffer[Ye]=[];for(let de=0;de<D.mipmaps.length;de++)Z.__webglFramebuffer[Ye][de]=s.createFramebuffer()}else Z.__webglFramebuffer[Ye]=s.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Ye=0;Ye<D.mipmaps.length;Ye++)Z.__webglFramebuffer[Ye]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(qe)for(let Ye=0,de=Ce.length;Ye<de;Ye++){const Ge=n.get(Ce[Ye]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=s.createTexture(),o.memory.textures++)}if(U.samples>0&&Ne(U)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Ye=0;Ye<Ce.length;Ye++){const de=Ce[Ye];Z.__webglColorRenderbuffer[Ye]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[Ye]);const Ge=r.convert(de.format,de.colorSpace),$=r.convert(de.type),_e=b(de.internalFormat,Ge,$,de.colorSpace,U.isXRRenderTarget===!0),W=ce(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,W,_e,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ye,s.RENDERBUFFER,Z.__webglColorRenderbuffer[Ye])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),ie(Z.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Me){t.bindTexture(s.TEXTURE_CUBE_MAP,pe.__webglTexture),Ie(s.TEXTURE_CUBE_MAP,D);for(let Ye=0;Ye<6;Ye++)if(D.mipmaps&&D.mipmaps.length>0)for(let de=0;de<D.mipmaps.length;de++)ee(Z.__webglFramebuffer[Ye][de],U,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,de);else ee(Z.__webglFramebuffer[Ye],U,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0);g(D)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(qe){for(let Ye=0,de=Ce.length;Ye<de;Ye++){const Ge=Ce[Ye],$=n.get(Ge);t.bindTexture(s.TEXTURE_2D,$.__webglTexture),Ie(s.TEXTURE_2D,Ge),ee(Z.__webglFramebuffer,U,Ge,s.COLOR_ATTACHMENT0+Ye,s.TEXTURE_2D,0),g(Ge)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let Ye=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ye=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ye,pe.__webglTexture),Ie(Ye,D),D.mipmaps&&D.mipmaps.length>0)for(let de=0;de<D.mipmaps.length;de++)ee(Z.__webglFramebuffer[de],U,D,s.COLOR_ATTACHMENT0,Ye,de);else ee(Z.__webglFramebuffer,U,D,s.COLOR_ATTACHMENT0,Ye,0);g(D)&&p(Ye),t.unbindTexture()}U.depthBuffer&&ze(U)}function me(U){const D=U.textures;for(let Z=0,pe=D.length;Z<pe;Z++){const Ce=D[Z];if(g(Ce)){const Me=S(U),qe=n.get(Ce).__webglTexture;t.bindTexture(Me,qe),p(Me),t.unbindTexture()}}}const _=[],V=[];function xe(U){if(U.samples>0){if(Ne(U)===!1){const D=U.textures,Z=U.width,pe=U.height;let Ce=s.COLOR_BUFFER_BIT;const Me=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,qe=n.get(U),Ye=D.length>1;if(Ye)for(let de=0;de<D.length;de++)t.bindFramebuffer(s.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,qe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,qe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let de=0;de<D.length;de++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Ce|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Ce|=s.STENCIL_BUFFER_BIT)),Ye){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,qe.__webglColorRenderbuffer[de]);const Ge=n.get(D[de]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ge,0)}s.blitFramebuffer(0,0,Z,pe,0,0,Z,pe,Ce,s.NEAREST),c===!0&&(_.length=0,V.length=0,_.push(s.COLOR_ATTACHMENT0+de),U.depthBuffer&&U.resolveDepthBuffer===!1&&(_.push(Me),V.push(Me),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,V)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,_))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ye)for(let de=0;de<D.length;de++){t.bindFramebuffer(s.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,qe.__webglColorRenderbuffer[de]);const Ge=n.get(D[de]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,qe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,Ge,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,qe.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const D=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[D])}}}function ce(U){return Math.min(i.maxSamples,U.samples)}function Ne(U){const D=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Ee(U){const D=o.render.frame;u.get(U)!==D&&(u.set(U,D),U.update())}function Ze(U,D){const Z=U.colorSpace,pe=U.format,Ce=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Z!==pi&&Z!==mr&&(Zt.getTransfer(Z)===mn?(pe!==Oi||Ce!==Ss)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),D}function se(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=X,this.setTexture3D=K,this.setTextureCube=j,this.rebindTextures=I,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Ne}function wb(s,e){function t(n,i=mr){let r;const o=Zt.getTransfer(i);if(n===Ss)return s.UNSIGNED_BYTE;if(n===sh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===rh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===_0)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===v0)return s.BYTE;if(n===y0)return s.SHORT;if(n===Xa)return s.UNSIGNED_SHORT;if(n===ih)return s.INT;if(n===Or)return s.UNSIGNED_INT;if(n===is)return s.FLOAT;if(n===Yo)return s.HALF_FLOAT;if(n===b0)return s.ALPHA;if(n===M0)return s.RGB;if(n===Oi)return s.RGBA;if(n===w0)return s.LUMINANCE;if(n===S0)return s.LUMINANCE_ALPHA;if(n===Lo)return s.DEPTH_COMPONENT;if(n===Bo)return s.DEPTH_STENCIL;if(n===Rl)return s.RED;if(n===oh)return s.RED_INTEGER;if(n===E0)return s.RG;if(n===ah)return s.RG_INTEGER;if(n===ch)return s.RGBA_INTEGER;if(n===dl||n===pl||n===ml||n===gl)if(o===mn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===dl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mf||n===gf||n===xf||n===vf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yf||n===_f||n===bf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yf||n===_f)return o===mn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bf)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Mf||n===wf||n===Sf||n===Ef||n===Tf||n===Af||n===Rf||n===Cf||n===Pf||n===Lf||n===If||n===Df||n===Nf||n===Uf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mf)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wf)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sf)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ef)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tf)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Af)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rf)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cf)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pf)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lf)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===If)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Df)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nf)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uf)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xl||n===Ff||n===kf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xl)return o===mn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ff)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===T0||n===zf||n===Of||n===Bf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Of)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Oo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Sb={type:"move"};class Xu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const M of e.hand.values()){const g=t.getJointPose(M,n),p=this._getHandJoint(l,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),m=.02,x=.005;l.inputState.pinching&&h>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sb)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Eb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tb=`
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

}`;class Ab{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Rn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new On({vertexShader:Eb,fragmentShader:Tb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new $s(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rb extends jo{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,m=null,x=null;const M=new Ab,g=t.getContextAttributes();let p=null,S=null;const b=[],v=[],C=new tt;let w=null;const T=new jn;T.viewport=new jt;const L=new jn;L.viewport=new jt;const R=[T,L],A=new zx;let z=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let be=b[ue];return be===void 0&&(be=new Xu,b[ue]=be),be.getTargetRaySpace()},this.getControllerGrip=function(ue){let be=b[ue];return be===void 0&&(be=new Xu,b[ue]=be),be.getGripSpace()},this.getHand=function(ue){let be=b[ue];return be===void 0&&(be=new Xu,b[ue]=be),be.getHandSpace()};function k(ue){const be=v.indexOf(ue.inputSource);if(be===-1)return;const ee=b[be];ee!==void 0&&(ee.update(ue.inputSource,ue.frame,l||o),ee.dispatchEvent({type:ue.type,data:ue.inputSource}))}function H(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",q);for(let ue=0;ue<b.length;ue++){const be=v[ue];be!==null&&(v[ue]=null,b[ue].disconnect(be))}z=null,N=null,M.reset(),e.setRenderTarget(p),m=null,h=null,f=null,i=null,S=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){r=ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){a=ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ue){l=ue},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(ue){if(i=ue,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",H),i.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let ee=null,ie=null,y=null;g.depth&&(y=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=g.stencil?Bo:Lo,ie=g.stencil?Oo:Or);const ze={colorFormat:t.RGBA8,depthFormat:y,scaleFactor:r};f=new XRWebGLBinding(i,t),h=f.createProjectionLayer(ze),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Mr(h.textureWidth,h.textureHeight,{format:Oi,type:Ss,depthTexture:new W0(h.textureWidth,h.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}else{const ee={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new Mr(m.framebufferWidth,m.framebufferHeight,{format:Oi,type:Ss,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Be.setContext(i),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function q(ue){for(let be=0;be<ue.removed.length;be++){const ee=ue.removed[be],ie=v.indexOf(ee);ie>=0&&(v[ie]=null,b[ie].disconnect(ee))}for(let be=0;be<ue.added.length;be++){const ee=ue.added[be];let ie=v.indexOf(ee);if(ie===-1){for(let ze=0;ze<b.length;ze++)if(ze>=v.length){v.push(ee),ie=ze;break}else if(v[ze]===null){v[ze]=ee,ie=ze;break}if(ie===-1)break}const y=b[ie];y&&y.connect(ee)}}const X=new O,K=new O;function j(ue,be,ee){X.setFromMatrixPosition(be.matrixWorld),K.setFromMatrixPosition(ee.matrixWorld);const ie=X.distanceTo(K),y=be.projectionMatrix.elements,ze=ee.projectionMatrix.elements,I=y[14]/(y[10]-1),Xe=y[14]/(y[10]+1),me=(y[9]+1)/y[5],_=(y[9]-1)/y[5],V=(y[8]-1)/y[0],xe=(ze[8]+1)/ze[0],ce=I*V,Ne=I*xe,Ee=ie/(-V+xe),Ze=Ee*-V;if(be.matrixWorld.decompose(ue.position,ue.quaternion,ue.scale),ue.translateX(Ze),ue.translateZ(Ee),ue.matrixWorld.compose(ue.position,ue.quaternion,ue.scale),ue.matrixWorldInverse.copy(ue.matrixWorld).invert(),y[10]===-1)ue.projectionMatrix.copy(be.projectionMatrix),ue.projectionMatrixInverse.copy(be.projectionMatrixInverse);else{const se=I+Ee,U=Xe+Ee,D=ce-Ze,Z=Ne+(ie-Ze),pe=me*Xe/U*se,Ce=_*Xe/U*se;ue.projectionMatrix.makePerspective(D,Z,pe,Ce,se,U),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert()}}function ae(ue,be){be===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(be.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(i===null)return;let be=ue.near,ee=ue.far;M.texture!==null&&(M.depthNear>0&&(be=M.depthNear),M.depthFar>0&&(ee=M.depthFar)),A.near=L.near=T.near=be,A.far=L.far=T.far=ee,(z!==A.near||N!==A.far)&&(i.updateRenderState({depthNear:A.near,depthFar:A.far}),z=A.near,N=A.far),T.layers.mask=ue.layers.mask|2,L.layers.mask=ue.layers.mask|4,A.layers.mask=T.layers.mask|L.layers.mask;const ie=ue.parent,y=A.cameras;ae(A,ie);for(let ze=0;ze<y.length;ze++)ae(y[ze],ie);y.length===2?j(A,T,L):A.projectionMatrix.copy(T.projectionMatrix),fe(ue,A,ie)};function fe(ue,be,ee){ee===null?ue.matrix.copy(be.matrixWorld):(ue.matrix.copy(ee.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(be.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(be.projectionMatrix),ue.projectionMatrixInverse.copy(be.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=Ho*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function(ue){c=ue,h!==null&&(h.fixedFoveation=ue),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ue)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(A)};let he=null;function Ie(ue,be){if(u=be.getViewerPose(l||o),x=be,u!==null){const ee=u.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let ie=!1;ee.length!==A.cameras.length&&(A.cameras.length=0,ie=!0);for(let ze=0;ze<ee.length;ze++){const I=ee[ze];let Xe=null;if(m!==null)Xe=m.getViewport(I);else{const _=f.getViewSubImage(h,I);Xe=_.viewport,ze===0&&(e.setRenderTargetTextures(S,_.colorTexture,h.ignoreDepthValues?void 0:_.depthStencilTexture),e.setRenderTarget(S))}let me=R[ze];me===void 0&&(me=new jn,me.layers.enable(ze),me.viewport=new jt,R[ze]=me),me.matrix.fromArray(I.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(I.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),ze===0&&(A.matrix.copy(me.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ie===!0&&A.cameras.push(me)}const y=i.enabledFeatures;if(y&&y.includes("depth-sensing")){const ze=f.getDepthInformation(ee[0]);ze&&ze.isValid&&ze.texture&&M.init(e,ze,i.renderState)}}for(let ee=0;ee<b.length;ee++){const ie=v[ee],y=b[ee];ie!==null&&y!==void 0&&y.update(ie,be,l||o)}he&&he(ue,be),be.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:be}),x=null}const Be=new nm;Be.setAnimationLoop(Ie),this.setAnimationLoop=function(ue){he=ue},this.dispose=function(){}}}const Pr=new ss,Cb=new bt;function Pb(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,F0(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,S,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&m(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),M(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,S,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===hi&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===hi&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const S=e.get(p),b=S.envMap,v=S.envMapRotation;b&&(g.envMap.value=b,Pr.copy(v),Pr.x*=-1,Pr.y*=-1,Pr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Pr.y*=-1,Pr.z*=-1),g.envMapRotation.value.setFromMatrix4(Cb.makeRotationFromEuler(Pr)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,S,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hi&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){const S=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Lb(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,b){const v=b.program;n.uniformBlockBinding(S,v)}function l(S,b){let v=i[S.id];v===void 0&&(x(S),v=u(S),i[S.id]=v,S.addEventListener("dispose",g));const C=b.program;n.updateUBOMapping(S,C);const w=e.render.frame;r[S.id]!==w&&(h(S),r[S.id]=w)}function u(S){const b=f();S.__bindingPointIndex=b;const v=s.createBuffer(),C=S.__size,w=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,C,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){const b=i[S.id],v=S.uniforms,C=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let w=0,T=v.length;w<T;w++){const L=Array.isArray(v[w])?v[w]:[v[w]];for(let R=0,A=L.length;R<A;R++){const z=L[R];if(m(z,w,R,C)===!0){const N=z.__offset,k=Array.isArray(z.value)?z.value:[z.value];let H=0;for(let q=0;q<k.length;q++){const X=k[q],K=M(X);typeof X=="number"||typeof X=="boolean"?(z.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,N+H,z.__data)):X.isMatrix3?(z.__data[0]=X.elements[0],z.__data[1]=X.elements[1],z.__data[2]=X.elements[2],z.__data[3]=0,z.__data[4]=X.elements[3],z.__data[5]=X.elements[4],z.__data[6]=X.elements[5],z.__data[7]=0,z.__data[8]=X.elements[6],z.__data[9]=X.elements[7],z.__data[10]=X.elements[8],z.__data[11]=0):(X.toArray(z.__data,H),H+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,z.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(S,b,v,C){const w=S.value,T=b+"_"+v;if(C[T]===void 0)return typeof w=="number"||typeof w=="boolean"?C[T]=w:C[T]=w.clone(),!0;{const L=C[T];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return C[T]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function x(S){const b=S.uniforms;let v=0;const C=16;for(let T=0,L=b.length;T<L;T++){const R=Array.isArray(b[T])?b[T]:[b[T]];for(let A=0,z=R.length;A<z;A++){const N=R[A],k=Array.isArray(N.value)?N.value:[N.value];for(let H=0,q=k.length;H<q;H++){const X=k[H],K=M(X),j=v%C,ae=j%K.boundary,fe=j+ae;v+=ae,fe!==0&&C-fe<K.storage&&(v+=C-fe),N.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=K.storage}}}const w=v%C;return w>0&&(v+=C-w),S.__size=v,S.__cache={},this}function M(S){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function g(S){const b=S.target;b.removeEventListener("dispose",g);const v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(const S in i)s.deleteBuffer(i[S]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class Ib{constructor(e={}){const{canvas:t=o1(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const x=new Uint32Array(4),M=new Int32Array(4);let g=null,p=null;const S=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tn,this.toneMapping=yr,this.toneMappingExposure=1;const v=this;let C=!1,w=0,T=0,L=null,R=-1,A=null;const z=new jt,N=new jt;let k=null;const H=new gt(0);let q=0,X=t.width,K=t.height,j=1,ae=null,fe=null;const he=new jt(0,0,X,K),Ie=new jt(0,0,X,K);let Be=!1;const ue=new Cl;let be=!1,ee=!1;this.transmissionResolutionScale=1;const ie=new bt,y=new bt,ze=new O,I=new jt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let me=!1;function _(){return L===null?j:1}let V=n;function xe(B,re){return t.getContext(B,re)}try{const B={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${nh}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Je,!1),V===null){const re="webgl2";if(V=xe(re,B),V===null)throw xe(re)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let ce,Ne,Ee,Ze,se,U,D,Z,pe,Ce,Me,qe,Ye,de,Ge,$,_e,W,J,le,De,Ve,Ke,Y;function Oe(){ce=new H_(V),ce.init(),Ve=new wb(V,ce),Ne=new U_(V,ce,e,Ve),Ee=new bb(V,ce),Ne.reverseDepthBuffer&&h&&Ee.buffers.depth.setReversed(!0),Ze=new W_(V),se=new cb,U=new Mb(V,ce,Ee,se,Ne,Ve,Ze),D=new k_(v),Z=new B_(v),pe=new Zx(V),Ke=new D_(V,pe),Ce=new V_(V,pe,Ze,Ke),Me=new q_(V,Ce,pe,Ze),J=new X_(V,Ne,U),$=new F_(se),qe=new ab(v,D,Z,ce,Ne,Ke,$),Ye=new Pb(v,se),de=new ub,Ge=new gb(ce),W=new I_(v,D,Z,Ee,Me,m,c),_e=new yb(v,Me,Ne),Y=new Lb(V,Ze,Ne,Ee),le=new N_(V,ce,Ze),De=new G_(V,ce,Ze),Ze.programs=qe.programs,v.capabilities=Ne,v.extensions=ce,v.properties=se,v.renderLists=de,v.shadowMap=_e,v.state=Ee,v.info=Ze}Oe();const ve=new Rb(v,V);this.xr=ve,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const B=ce.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){const B=ce.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(B){B!==void 0&&(j=B,this.setSize(X,K,!1))},this.getSize=function(B){return B.set(X,K)},this.setSize=function(B,re,we=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=B,K=re,t.width=Math.floor(B*j),t.height=Math.floor(re*j),we===!0&&(t.style.width=B+"px",t.style.height=re+"px"),this.setViewport(0,0,B,re)},this.getDrawingBufferSize=function(B){return B.set(X*j,K*j).floor()},this.setDrawingBufferSize=function(B,re,we){X=B,K=re,j=we,t.width=Math.floor(B*we),t.height=Math.floor(re*we),this.setViewport(0,0,B,re)},this.getCurrentViewport=function(B){return B.copy(z)},this.getViewport=function(B){return B.copy(he)},this.setViewport=function(B,re,we,Ae){B.isVector4?he.set(B.x,B.y,B.z,B.w):he.set(B,re,we,Ae),Ee.viewport(z.copy(he).multiplyScalar(j).round())},this.getScissor=function(B){return B.copy(Ie)},this.setScissor=function(B,re,we,Ae){B.isVector4?Ie.set(B.x,B.y,B.z,B.w):Ie.set(B,re,we,Ae),Ee.scissor(N.copy(Ie).multiplyScalar(j).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(B){Ee.setScissorTest(Be=B)},this.setOpaqueSort=function(B){ae=B},this.setTransparentSort=function(B){fe=B},this.getClearColor=function(B){return B.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor.apply(W,arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha.apply(W,arguments)},this.clear=function(B=!0,re=!0,we=!0){let Ae=0;if(B){let oe=!1;if(L!==null){const Qe=L.texture.format;oe=Qe===ch||Qe===ah||Qe===oh}if(oe){const Qe=L.texture.type,rt=Qe===Ss||Qe===Or||Qe===Xa||Qe===Oo||Qe===sh||Qe===rh,st=W.getClearColor(),dt=W.getClearAlpha(),xt=st.r,Tt=st.g,Fe=st.b;rt?(x[0]=xt,x[1]=Tt,x[2]=Fe,x[3]=dt,V.clearBufferuiv(V.COLOR,0,x)):(M[0]=xt,M[1]=Tt,M[2]=Fe,M[3]=dt,V.clearBufferiv(V.COLOR,0,M))}else Ae|=V.COLOR_BUFFER_BIT}re&&(Ae|=V.DEPTH_BUFFER_BIT),we&&(Ae|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(Ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Je,!1),W.dispose(),de.dispose(),Ge.dispose(),se.dispose(),D.dispose(),Z.dispose(),Me.dispose(),Ke.dispose(),Y.dispose(),qe.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Wi),ve.removeEventListener("sessionend",os),Pn.stop()};function Te(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function je(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const B=Ze.autoReset,re=_e.enabled,we=_e.autoUpdate,Ae=_e.needsUpdate,oe=_e.type;Oe(),Ze.autoReset=B,_e.enabled=re,_e.autoUpdate=we,_e.needsUpdate=Ae,_e.type=oe}function Je(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function ht(B){const re=B.target;re.removeEventListener("dispose",ht),_t(re)}function _t(B){Ot(B),se.remove(B)}function Ot(B){const re=se.get(B).programs;re!==void 0&&(re.forEach(function(we){qe.releaseProgram(we)}),B.isShaderMaterial&&qe.releaseShaderCache(B))}this.renderBufferDirect=function(B,re,we,Ae,oe,Qe){re===null&&(re=Xe);const rt=oe.isMesh&&oe.matrixWorld.determinant()<0,st=$n(B,re,we,Ae,oe);Ee.setMaterial(Ae,rt);let dt=we.index,xt=1;if(Ae.wireframe===!0){if(dt=Ce.getWireframeAttribute(we),dt===void 0)return;xt=2}const Tt=we.drawRange,Fe=we.attributes.position;let Nt=Tt.start*xt,Wt=(Tt.start+Tt.count)*xt;Qe!==null&&(Nt=Math.max(Nt,Qe.start*xt),Wt=Math.min(Wt,(Qe.start+Qe.count)*xt)),dt!==null?(Nt=Math.max(Nt,0),Wt=Math.min(Wt,dt.count)):Fe!=null&&(Nt=Math.max(Nt,0),Wt=Math.min(Wt,Fe.count));const vn=Wt-Nt;if(vn<0||vn===1/0)return;Ke.setup(oe,Ae,st,we,dt);let hn,Ut=le;if(dt!==null&&(hn=pe.get(dt),Ut=De,Ut.setIndex(hn)),oe.isMesh)Ae.wireframe===!0?(Ee.setLineWidth(Ae.wireframeLinewidth*_()),Ut.setMode(V.LINES)):Ut.setMode(V.TRIANGLES);else if(oe.isLine){let yt=Ae.linewidth;yt===void 0&&(yt=1),Ee.setLineWidth(yt*_()),oe.isLineSegments?Ut.setMode(V.LINES):oe.isLineLoop?Ut.setMode(V.LINE_LOOP):Ut.setMode(V.LINE_STRIP)}else oe.isPoints?Ut.setMode(V.POINTS):oe.isSprite&&Ut.setMode(V.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)Ut.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))Ut.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{const yt=oe._multiDrawStarts,tn=oe._multiDrawCounts,Ft=oe._multiDrawCount,Xn=dt?pe.get(dt).bytesPerElement:1,Bn=se.get(Ae).currentProgram.getUniforms();for(let ge=0;ge<Ft;ge++)Bn.setValue(V,"_gl_DrawID",ge),Ut.render(yt[ge]/Xn,tn[ge])}else if(oe.isInstancedMesh)Ut.renderInstances(Nt,vn,oe.count);else if(we.isInstancedBufferGeometry){const yt=we._maxInstanceCount!==void 0?we._maxInstanceCount:1/0,tn=Math.min(we.instanceCount,yt);Ut.renderInstances(Nt,vn,tn)}else Ut.render(Nt,vn)};function Ct(B,re,we){B.transparent===!0&&B.side===Ai&&B.forceSinglePass===!1?(B.side=hi,B.needsUpdate=!0,Dn(B,re,we),B.side=Ms,B.needsUpdate=!0,Dn(B,re,we),B.side=Ai):Dn(B,re,we)}this.compile=function(B,re,we=null){we===null&&(we=B),p=Ge.get(we),p.init(re),b.push(p),we.traverseVisible(function(oe){oe.isLight&&oe.layers.test(re.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),B!==we&&B.traverseVisible(function(oe){oe.isLight&&oe.layers.test(re.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),p.setupLights();const Ae=new Set;return B.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;const Qe=oe.material;if(Qe)if(Array.isArray(Qe))for(let rt=0;rt<Qe.length;rt++){const st=Qe[rt];Ct(st,we,oe),Ae.add(st)}else Ct(Qe,we,oe),Ae.add(Qe)}),b.pop(),p=null,Ae},this.compileAsync=function(B,re,we=null){const Ae=this.compile(B,re,we);return new Promise(oe=>{function Qe(){if(Ae.forEach(function(rt){se.get(rt).currentProgram.isReady()&&Ae.delete(rt)}),Ae.size===0){oe(B);return}setTimeout(Qe,10)}ce.get("KHR_parallel_shader_compile")!==null?Qe():setTimeout(Qe,10)})};let Et=null;function Gt(B){Et&&Et(B)}function Wi(){Pn.stop()}function os(){Pn.start()}const Pn=new nm;Pn.setAnimationLoop(Gt),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(B){Et=B,ve.setAnimationLoop(B),B===null?Pn.stop():Pn.start()},ve.addEventListener("sessionstart",Wi),ve.addEventListener("sessionend",os),this.render=function(B,re){if(re!==void 0&&re.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(re),re=ve.getCamera()),B.isScene===!0&&B.onBeforeRender(v,B,re,L),p=Ge.get(B,b.length),p.init(re),b.push(p),y.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),ue.setFromProjectionMatrix(y),ee=this.localClippingEnabled,be=$.init(this.clippingPlanes,ee),g=de.get(B,S.length),g.init(),S.push(g),ve.enabled===!0&&ve.isPresenting===!0){const Qe=v.xr.getDepthSensingMesh();Qe!==null&&Xi(Qe,re,-1/0,v.sortObjects)}Xi(B,re,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ae,fe),me=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,me&&W.addToRenderList(g,B),this.info.render.frame++,be===!0&&$.beginShadows();const we=p.state.shadowsArray;_e.render(we,B,re),be===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();const Ae=g.opaque,oe=g.transmissive;if(p.setupLights(),re.isArrayCamera){const Qe=re.cameras;if(oe.length>0)for(let rt=0,st=Qe.length;rt<st;rt++){const dt=Qe[rt];qi(Ae,oe,B,dt)}me&&W.render(B);for(let rt=0,st=Qe.length;rt<st;rt++){const dt=Qe[rt];oi(g,B,dt,dt.viewport)}}else oe.length>0&&qi(Ae,oe,B,re),me&&W.render(B),oi(g,B,re);L!==null&&T===0&&(U.updateMultisampleRenderTarget(L),U.updateRenderTargetMipmap(L)),B.isScene===!0&&B.onAfterRender(v,B,re),Ke.resetDefaultState(),R=-1,A=null,b.pop(),b.length>0?(p=b[b.length-1],be===!0&&$.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function Xi(B,re,we,Ae){if(B.visible===!1)return;if(B.layers.test(re.layers)){if(B.isGroup)we=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(re);else if(B.isLight)p.pushLight(B),B.castShadow&&p.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||ue.intersectsSprite(B)){Ae&&I.setFromMatrixPosition(B.matrixWorld).applyMatrix4(y);const rt=Me.update(B),st=B.material;st.visible&&g.push(B,rt,st,we,I.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||ue.intersectsObject(B))){const rt=Me.update(B),st=B.material;if(Ae&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),I.copy(B.boundingSphere.center)):(rt.boundingSphere===null&&rt.computeBoundingSphere(),I.copy(rt.boundingSphere.center)),I.applyMatrix4(B.matrixWorld).applyMatrix4(y)),Array.isArray(st)){const dt=rt.groups;for(let xt=0,Tt=dt.length;xt<Tt;xt++){const Fe=dt[xt],Nt=st[Fe.materialIndex];Nt&&Nt.visible&&g.push(B,rt,Nt,we,I.z,Fe)}}else st.visible&&g.push(B,rt,st,we,I.z,null)}}const Qe=B.children;for(let rt=0,st=Qe.length;rt<st;rt++)Xi(Qe[rt],re,we,Ae)}function oi(B,re,we,Ae){const oe=B.opaque,Qe=B.transmissive,rt=B.transparent;p.setupLightsView(we),be===!0&&$.setGlobalState(v.clippingPlanes,we),Ae&&Ee.viewport(z.copy(Ae)),oe.length>0&&Ln(oe,re,we),Qe.length>0&&Ln(Qe,re,we),rt.length>0&&Ln(rt,re,we),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function qi(B,re,we,Ae){if((we.isScene===!0?we.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Ae.id]===void 0&&(p.state.transmissionRenderTarget[Ae.id]=new Mr(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Yo:Ss,minFilter:qs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const Qe=p.state.transmissionRenderTarget[Ae.id],rt=Ae.viewport||z;Qe.setSize(rt.z*v.transmissionResolutionScale,rt.w*v.transmissionResolutionScale);const st=v.getRenderTarget();v.setRenderTarget(Qe),v.getClearColor(H),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),me&&W.render(we);const dt=v.toneMapping;v.toneMapping=yr;const xt=Ae.viewport;if(Ae.viewport!==void 0&&(Ae.viewport=void 0),p.setupLightsView(Ae),be===!0&&$.setGlobalState(v.clippingPlanes,Ae),Ln(B,we,Ae),U.updateMultisampleRenderTarget(Qe),U.updateRenderTargetMipmap(Qe),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Fe=0,Nt=re.length;Fe<Nt;Fe++){const Wt=re[Fe],vn=Wt.object,hn=Wt.geometry,Ut=Wt.material,yt=Wt.group;if(Ut.side===Ai&&vn.layers.test(Ae.layers)){const tn=Ut.side;Ut.side=hi,Ut.needsUpdate=!0,an(vn,we,Ae,hn,Ut,yt),Ut.side=tn,Ut.needsUpdate=!0,Tt=!0}}Tt===!0&&(U.updateMultisampleRenderTarget(Qe),U.updateRenderTargetMipmap(Qe))}v.setRenderTarget(st),v.setClearColor(H,q),xt!==void 0&&(Ae.viewport=xt),v.toneMapping=dt}function Ln(B,re,we){const Ae=re.isScene===!0?re.overrideMaterial:null;for(let oe=0,Qe=B.length;oe<Qe;oe++){const rt=B[oe],st=rt.object,dt=rt.geometry,xt=Ae===null?rt.material:Ae,Tt=rt.group;st.layers.test(we.layers)&&an(st,re,we,dt,xt,Tt)}}function an(B,re,we,Ae,oe,Qe){B.onBeforeRender(v,re,we,Ae,oe,Qe),B.modelViewMatrix.multiplyMatrices(we.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),oe.onBeforeRender(v,re,we,Ae,B,Qe),oe.transparent===!0&&oe.side===Ai&&oe.forceSinglePass===!1?(oe.side=hi,oe.needsUpdate=!0,v.renderBufferDirect(we,re,Ae,oe,B,Qe),oe.side=Ms,oe.needsUpdate=!0,v.renderBufferDirect(we,re,Ae,oe,B,Qe),oe.side=Ai):v.renderBufferDirect(we,re,Ae,oe,B,Qe),B.onAfterRender(v,re,we,Ae,oe,Qe)}function Dn(B,re,we){re.isScene!==!0&&(re=Xe);const Ae=se.get(B),oe=p.state.lights,Qe=p.state.shadowsArray,rt=oe.state.version,st=qe.getParameters(B,oe.state,Qe,re,we),dt=qe.getProgramCacheKey(st);let xt=Ae.programs;Ae.environment=B.isMeshStandardMaterial?re.environment:null,Ae.fog=re.fog,Ae.envMap=(B.isMeshStandardMaterial?Z:D).get(B.envMap||Ae.environment),Ae.envMapRotation=Ae.environment!==null&&B.envMap===null?re.environmentRotation:B.envMapRotation,xt===void 0&&(B.addEventListener("dispose",ht),xt=new Map,Ae.programs=xt);let Tt=xt.get(dt);if(Tt!==void 0){if(Ae.currentProgram===Tt&&Ae.lightsStateVersion===rt)return en(B,st),Tt}else st.uniforms=qe.getUniforms(B),B.onBeforeCompile(st,v),Tt=qe.acquireProgram(st,dt),xt.set(dt,Tt),Ae.uniforms=st.uniforms;const Fe=Ae.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(Fe.clippingPlanes=$.uniform),en(B,st),Ae.needsLights=Ci(B),Ae.lightsStateVersion=rt,Ae.needsLights&&(Fe.ambientLightColor.value=oe.state.ambient,Fe.lightProbe.value=oe.state.probe,Fe.directionalLights.value=oe.state.directional,Fe.directionalLightShadows.value=oe.state.directionalShadow,Fe.spotLights.value=oe.state.spot,Fe.spotLightShadows.value=oe.state.spotShadow,Fe.rectAreaLights.value=oe.state.rectArea,Fe.ltc_1.value=oe.state.rectAreaLTC1,Fe.ltc_2.value=oe.state.rectAreaLTC2,Fe.pointLights.value=oe.state.point,Fe.pointLightShadows.value=oe.state.pointShadow,Fe.hemisphereLights.value=oe.state.hemi,Fe.directionalShadowMap.value=oe.state.directionalShadowMap,Fe.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,Fe.spotShadowMap.value=oe.state.spotShadowMap,Fe.spotLightMatrix.value=oe.state.spotLightMatrix,Fe.spotLightMap.value=oe.state.spotLightMap,Fe.pointShadowMap.value=oe.state.pointShadowMap,Fe.pointShadowMatrix.value=oe.state.pointShadowMatrix),Ae.currentProgram=Tt,Ae.uniformsList=null,Tt}function wn(B){if(B.uniformsList===null){const re=B.currentProgram.getUniforms();B.uniformsList=yl.seqWithValue(re.seq,B.uniforms)}return B.uniformsList}function en(B,re){const we=se.get(B);we.outputColorSpace=re.outputColorSpace,we.batching=re.batching,we.batchingColor=re.batchingColor,we.instancing=re.instancing,we.instancingColor=re.instancingColor,we.instancingMorph=re.instancingMorph,we.skinning=re.skinning,we.morphTargets=re.morphTargets,we.morphNormals=re.morphNormals,we.morphColors=re.morphColors,we.morphTargetsCount=re.morphTargetsCount,we.numClippingPlanes=re.numClippingPlanes,we.numIntersection=re.numClipIntersection,we.vertexAlphas=re.vertexAlphas,we.vertexTangents=re.vertexTangents,we.toneMapping=re.toneMapping}function $n(B,re,we,Ae,oe){re.isScene!==!0&&(re=Xe),U.resetTextureUnits();const Qe=re.fog,rt=Ae.isMeshStandardMaterial?re.environment:null,st=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:pi,dt=(Ae.isMeshStandardMaterial?Z:D).get(Ae.envMap||rt),xt=Ae.vertexColors===!0&&!!we.attributes.color&&we.attributes.color.itemSize===4,Tt=!!we.attributes.tangent&&(!!Ae.normalMap||Ae.anisotropy>0),Fe=!!we.morphAttributes.position,Nt=!!we.morphAttributes.normal,Wt=!!we.morphAttributes.color;let vn=yr;Ae.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(vn=v.toneMapping);const hn=we.morphAttributes.position||we.morphAttributes.normal||we.morphAttributes.color,Ut=hn!==void 0?hn.length:0,yt=se.get(Ae),tn=p.state.lights;if(be===!0&&(ee===!0||B!==A)){const wt=B===A&&Ae.id===R;$.setState(Ae,B,wt)}let Ft=!1;Ae.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==tn.state.version||yt.outputColorSpace!==st||oe.isBatchedMesh&&yt.batching===!1||!oe.isBatchedMesh&&yt.batching===!0||oe.isBatchedMesh&&yt.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&yt.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&yt.instancing===!1||!oe.isInstancedMesh&&yt.instancing===!0||oe.isSkinnedMesh&&yt.skinning===!1||!oe.isSkinnedMesh&&yt.skinning===!0||oe.isInstancedMesh&&yt.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&yt.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&yt.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&yt.instancingMorph===!1&&oe.morphTexture!==null||yt.envMap!==dt||Ae.fog===!0&&yt.fog!==Qe||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==$.numPlanes||yt.numIntersection!==$.numIntersection)||yt.vertexAlphas!==xt||yt.vertexTangents!==Tt||yt.morphTargets!==Fe||yt.morphNormals!==Nt||yt.morphColors!==Wt||yt.toneMapping!==vn||yt.morphTargetsCount!==Ut)&&(Ft=!0):(Ft=!0,yt.__version=Ae.version);let Xn=yt.currentProgram;Ft===!0&&(Xn=Dn(Ae,re,oe));let Bn=!1,ge=!1,ke=!1;const it=Xn.getUniforms(),ot=yt.uniforms;if(Ee.useProgram(Xn.program)&&(Bn=!0,ge=!0,ke=!0),Ae.id!==R&&(R=Ae.id,ge=!0),Bn||A!==B){Ee.buffers.depth.getReversed()?(ie.copy(B.projectionMatrix),c1(ie),l1(ie),it.setValue(V,"projectionMatrix",ie)):it.setValue(V,"projectionMatrix",B.projectionMatrix),it.setValue(V,"viewMatrix",B.matrixWorldInverse);const St=it.map.cameraPosition;St!==void 0&&St.setValue(V,ze.setFromMatrixPosition(B.matrixWorld)),Ne.logarithmicDepthBuffer&&it.setValue(V,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(Ae.isMeshPhongMaterial||Ae.isMeshToonMaterial||Ae.isMeshLambertMaterial||Ae.isMeshBasicMaterial||Ae.isMeshStandardMaterial||Ae.isShaderMaterial)&&it.setValue(V,"isOrthographic",B.isOrthographicCamera===!0),A!==B&&(A=B,ge=!0,ke=!0)}if(oe.isSkinnedMesh){it.setOptional(V,oe,"bindMatrix"),it.setOptional(V,oe,"bindMatrixInverse");const wt=oe.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),it.setValue(V,"boneTexture",wt.boneTexture,U))}oe.isBatchedMesh&&(it.setOptional(V,oe,"batchingTexture"),it.setValue(V,"batchingTexture",oe._matricesTexture,U),it.setOptional(V,oe,"batchingIdTexture"),it.setValue(V,"batchingIdTexture",oe._indirectTexture,U),it.setOptional(V,oe,"batchingColorTexture"),oe._colorsTexture!==null&&it.setValue(V,"batchingColorTexture",oe._colorsTexture,U));const pt=we.morphAttributes;if((pt.position!==void 0||pt.normal!==void 0||pt.color!==void 0)&&J.update(oe,we,Xn),(ge||yt.receiveShadow!==oe.receiveShadow)&&(yt.receiveShadow=oe.receiveShadow,it.setValue(V,"receiveShadow",oe.receiveShadow)),Ae.isMeshGouraudMaterial&&Ae.envMap!==null&&(ot.envMap.value=dt,ot.flipEnvMap.value=dt.isCubeTexture&&dt.isRenderTargetTexture===!1?-1:1),Ae.isMeshStandardMaterial&&Ae.envMap===null&&re.environment!==null&&(ot.envMapIntensity.value=re.environmentIntensity),ge&&(it.setValue(V,"toneMappingExposure",v.toneMappingExposure),yt.needsLights&&Nn(ot,ke),Qe&&Ae.fog===!0&&Ye.refreshFogUniforms(ot,Qe),Ye.refreshMaterialUniforms(ot,Ae,j,K,p.state.transmissionRenderTarget[B.id]),yl.upload(V,wn(yt),ot,U)),Ae.isShaderMaterial&&Ae.uniformsNeedUpdate===!0&&(yl.upload(V,wn(yt),ot,U),Ae.uniformsNeedUpdate=!1),Ae.isSpriteMaterial&&it.setValue(V,"center",oe.center),it.setValue(V,"modelViewMatrix",oe.modelViewMatrix),it.setValue(V,"normalMatrix",oe.normalMatrix),it.setValue(V,"modelMatrix",oe.matrixWorld),Ae.isShaderMaterial||Ae.isRawShaderMaterial){const wt=Ae.uniformsGroups;for(let St=0,Kt=wt.length;St<Kt;St++){const yn=wt[St];Y.update(yn,Xn),Y.bind(yn,Xn)}}return Xn}function Nn(B,re){B.ambientLightColor.needsUpdate=re,B.lightProbe.needsUpdate=re,B.directionalLights.needsUpdate=re,B.directionalLightShadows.needsUpdate=re,B.pointLights.needsUpdate=re,B.pointLightShadows.needsUpdate=re,B.spotLights.needsUpdate=re,B.spotLightShadows.needsUpdate=re,B.rectAreaLights.needsUpdate=re,B.hemisphereLights.needsUpdate=re}function Ci(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(B,re,we){se.get(B.texture).__webglTexture=re,se.get(B.depthTexture).__webglTexture=we;const Ae=se.get(B);Ae.__hasExternalTextures=!0,Ae.__autoAllocateDepthBuffer=we===void 0,Ae.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(B,re){const we=se.get(B);we.__webglFramebuffer=re,we.__useDefaultFramebuffer=re===void 0};const Sn=V.createFramebuffer();this.setRenderTarget=function(B,re=0,we=0){L=B,w=re,T=we;let Ae=!0,oe=null,Qe=!1,rt=!1;if(B){const dt=se.get(B);if(dt.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(V.FRAMEBUFFER,null),Ae=!1;else if(dt.__webglFramebuffer===void 0)U.setupRenderTarget(B);else if(dt.__hasExternalTextures)U.rebindTextures(B,se.get(B.texture).__webglTexture,se.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){const Fe=B.depthTexture;if(dt.__boundDepthTexture!==Fe){if(Fe!==null&&se.has(Fe)&&(B.width!==Fe.image.width||B.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(B)}}const xt=B.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(rt=!0);const Tt=se.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Tt[re])?oe=Tt[re][we]:oe=Tt[re],Qe=!0):B.samples>0&&U.useMultisampledRTT(B)===!1?oe=se.get(B).__webglMultisampledFramebuffer:Array.isArray(Tt)?oe=Tt[we]:oe=Tt,z.copy(B.viewport),N.copy(B.scissor),k=B.scissorTest}else z.copy(he).multiplyScalar(j).floor(),N.copy(Ie).multiplyScalar(j).floor(),k=Be;if(we!==0&&(oe=Sn),Ee.bindFramebuffer(V.FRAMEBUFFER,oe)&&Ae&&Ee.drawBuffers(B,oe),Ee.viewport(z),Ee.scissor(N),Ee.setScissorTest(k),Qe){const dt=se.get(B.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+re,dt.__webglTexture,we)}else if(rt){const dt=se.get(B.texture),xt=re;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,dt.__webglTexture,we,xt)}else if(B!==null&&we!==0){const dt=se.get(B.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,dt.__webglTexture,we)}R=-1},this.readRenderTargetPixels=function(B,re,we,Ae,oe,Qe,rt){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let st=se.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&rt!==void 0&&(st=st[rt]),st){Ee.bindFramebuffer(V.FRAMEBUFFER,st);try{const dt=B.texture,xt=dt.format,Tt=dt.type;if(!Ne.textureFormatReadable(xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}re>=0&&re<=B.width-Ae&&we>=0&&we<=B.height-oe&&V.readPixels(re,we,Ae,oe,Ve.convert(xt),Ve.convert(Tt),Qe)}finally{const dt=L!==null?se.get(L).__webglFramebuffer:null;Ee.bindFramebuffer(V.FRAMEBUFFER,dt)}}},this.readRenderTargetPixelsAsync=async function(B,re,we,Ae,oe,Qe,rt){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let st=se.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&rt!==void 0&&(st=st[rt]),st){const dt=B.texture,xt=dt.format,Tt=dt.type;if(!Ne.textureFormatReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(re>=0&&re<=B.width-Ae&&we>=0&&we<=B.height-oe){Ee.bindFramebuffer(V.FRAMEBUFFER,st);const Fe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Fe),V.bufferData(V.PIXEL_PACK_BUFFER,Qe.byteLength,V.STREAM_READ),V.readPixels(re,we,Ae,oe,Ve.convert(xt),Ve.convert(Tt),0);const Nt=L!==null?se.get(L).__webglFramebuffer:null;Ee.bindFramebuffer(V.FRAMEBUFFER,Nt);const Wt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await a1(V,Wt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Fe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Qe),V.deleteBuffer(Fe),V.deleteSync(Wt),Qe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(B,re=null,we=0){B.isTexture!==!0&&(Eo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),re=arguments[0]||null,B=arguments[1]);const Ae=Math.pow(2,-we),oe=Math.floor(B.image.width*Ae),Qe=Math.floor(B.image.height*Ae),rt=re!==null?re.x:0,st=re!==null?re.y:0;U.setTexture2D(B,0),V.copyTexSubImage2D(V.TEXTURE_2D,we,0,0,rt,st,oe,Qe),Ee.unbindTexture()};const Yi=V.createFramebuffer(),Cs=V.createFramebuffer();this.copyTextureToTexture=function(B,re,we=null,Ae=null,oe=0,Qe=null){B.isTexture!==!0&&(Eo("WebGLRenderer: copyTextureToTexture function signature has changed."),Ae=arguments[0]||null,B=arguments[1],re=arguments[2],Qe=arguments[3]||0,we=null),Qe===null&&(oe!==0?(Eo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Qe=oe,oe=0):Qe=0);let rt,st,dt,xt,Tt,Fe,Nt,Wt,vn;const hn=B.isCompressedTexture?B.mipmaps[Qe]:B.image;if(we!==null)rt=we.max.x-we.min.x,st=we.max.y-we.min.y,dt=we.isBox3?we.max.z-we.min.z:1,xt=we.min.x,Tt=we.min.y,Fe=we.isBox3?we.min.z:0;else{const pt=Math.pow(2,-oe);rt=Math.floor(hn.width*pt),st=Math.floor(hn.height*pt),B.isDataArrayTexture?dt=hn.depth:B.isData3DTexture?dt=Math.floor(hn.depth*pt):dt=1,xt=0,Tt=0,Fe=0}Ae!==null?(Nt=Ae.x,Wt=Ae.y,vn=Ae.z):(Nt=0,Wt=0,vn=0);const Ut=Ve.convert(re.format),yt=Ve.convert(re.type);let tn;re.isData3DTexture?(U.setTexture3D(re,0),tn=V.TEXTURE_3D):re.isDataArrayTexture||re.isCompressedArrayTexture?(U.setTexture2DArray(re,0),tn=V.TEXTURE_2D_ARRAY):(U.setTexture2D(re,0),tn=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,re.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,re.unpackAlignment);const Ft=V.getParameter(V.UNPACK_ROW_LENGTH),Xn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Bn=V.getParameter(V.UNPACK_SKIP_PIXELS),ge=V.getParameter(V.UNPACK_SKIP_ROWS),ke=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,hn.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,hn.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,xt),V.pixelStorei(V.UNPACK_SKIP_ROWS,Tt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Fe);const it=B.isDataArrayTexture||B.isData3DTexture,ot=re.isDataArrayTexture||re.isData3DTexture;if(B.isDepthTexture){const pt=se.get(B),wt=se.get(re),St=se.get(pt.__renderTarget),Kt=se.get(wt.__renderTarget);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,St.__webglFramebuffer),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let yn=0;yn<dt;yn++)it&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,se.get(B).__webglTexture,oe,Fe+yn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,se.get(re).__webglTexture,Qe,vn+yn)),V.blitFramebuffer(xt,Tt,rt,st,Nt,Wt,rt,st,V.DEPTH_BUFFER_BIT,V.NEAREST);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(oe!==0||B.isRenderTargetTexture||se.has(B)){const pt=se.get(B),wt=se.get(re);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,Yi),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,Cs);for(let St=0;St<dt;St++)it?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,pt.__webglTexture,oe,Fe+St):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,pt.__webglTexture,oe),ot?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,wt.__webglTexture,Qe,vn+St):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,wt.__webglTexture,Qe),oe!==0?V.blitFramebuffer(xt,Tt,rt,st,Nt,Wt,rt,st,V.COLOR_BUFFER_BIT,V.NEAREST):ot?V.copyTexSubImage3D(tn,Qe,Nt,Wt,vn+St,xt,Tt,rt,st):V.copyTexSubImage2D(tn,Qe,Nt,Wt,xt,Tt,rt,st);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ot?B.isDataTexture||B.isData3DTexture?V.texSubImage3D(tn,Qe,Nt,Wt,vn,rt,st,dt,Ut,yt,hn.data):re.isCompressedArrayTexture?V.compressedTexSubImage3D(tn,Qe,Nt,Wt,vn,rt,st,dt,Ut,hn.data):V.texSubImage3D(tn,Qe,Nt,Wt,vn,rt,st,dt,Ut,yt,hn):B.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Qe,Nt,Wt,rt,st,Ut,yt,hn.data):B.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Qe,Nt,Wt,hn.width,hn.height,Ut,hn.data):V.texSubImage2D(V.TEXTURE_2D,Qe,Nt,Wt,rt,st,Ut,yt,hn);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ft),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Xn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Bn),V.pixelStorei(V.UNPACK_SKIP_ROWS,ge),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ke),Qe===0&&re.generateMipmaps&&V.generateMipmap(tn),Ee.unbindTexture()},this.copyTextureToTexture3D=function(B,re,we=null,Ae=null,oe=0){return B.isTexture!==!0&&(Eo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),we=arguments[0]||null,Ae=arguments[1]||null,B=arguments[2],re=arguments[3],oe=arguments[4]||0),Eo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(B,re,we,Ae,oe)},this.initRenderTarget=function(B){se.get(B).__webglFramebuffer===void 0&&U.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?U.setTextureCube(B,0):B.isData3DTexture?U.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?U.setTexture2DArray(B,0):U.setTexture2D(B,0),Ee.unbindTexture()},this.resetState=function(){w=0,T=0,L=null,Ee.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ys}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Zt._getUnpackColorSpace()}}globalThis.__summerInstallGameAudio=function(s){if(s.__summerGameAudioInstalled)return;const e=s.__summerGameAudioState??{muted:!1,volume:1};let t=!1;const n=()=>t||e.muted||e.volume<=.001?0:e.volume,i=new WeakMap,r=new Set;let o;s.__summerRecordMix=g=>{let p;const S=b=>{const v=b.context;if(p||v.state==="closed"||!v.createScriptProcessor)return;const C=v.createScriptProcessor(2048,2,2);C.onaudioprocess=({inputBuffer:w})=>{const T=w.getChannelData(0),L=w.getChannelData(1),R=new Float32Array(T.length*2);for(let A=0;A<T.length;++A)R[2*A]=T[A],R[2*A+1]=L[A];g(w.sampleRate,R.buffer)},b.connect(C),c.call(C,v.destination),p=()=>{C.onaudioprocess=null,b.disconnect(C),C.disconnect()}};o=S;for(const b of r)S(b);return()=>{o===S&&(o=void 0),p?.()}};const a=globalThis.AudioNode?.prototype,c=a?.connect;if(a){const{connect:g,disconnect:p}=a;a.connect=function(S,...b){const v=this.context;if(S!==v.destination)return g.call(this,S,...b);let C=i.get(v);if(!C){try{C=v.createGain(),C.gain.value=n(),g.call(C,S)}catch{return g.call(this,S,...b)}i.set(v,C),r.add(C),o?.(C)}return g.call(this,C,...b),S},a.disconnect=function(...S){const b=i.get(this.context);if(!b||S[0]!==this.context.destination)return p.apply(this,S);try{p.call(this,b,...S.slice(1))}catch(v){if(v.name!=="InvalidAccessError")throw v;return p.apply(this,S)}try{return p.apply(this,S)}catch(v){if(v.name!=="InvalidAccessError")throw v}}}const l=globalThis.HTMLMediaElement?.prototype,u=new WeakMap,f=new Set;let h;if(l){let S=function(C){let w=u.get(C);return w||(w={volume:g.get.call(C),muted:p.get.call(C)},u.set(C,w),f.add(new WeakRef(C))),w},b=function(C){const w=S(C),T=n(),L=w.volume*T,R=w.muted||T===0;g.get.call(C)!==L&&g.set.call(C,L),p.get.call(C)!==R&&p.set.call(C,R)};var x=S,M=b;const g=Object.getOwnPropertyDescriptor(l,"volume"),p=Object.getOwnPropertyDescriptor(l,"muted");for(const[C,w]of[["volume",g],["muted",p]])Object.defineProperty(l,C,{...w,set(T){const L=S(this);w.set.call(this,T),L[C]=w.get.call(this),b(this)}});const v=l.play;l.play=function(...C){return b(this),v.apply(this,C)},h=()=>{for(const C of document.querySelectorAll("audio, video"))S(C);for(const C of f){const w=C.deref();w?b(w):f.delete(C)}}}const m=()=>{for(const g of r)g.context.state==="closed"?r.delete(g):g.gain.value=n();h?.()};s.__summerSetBoardSilent=g=>{t!==g&&(t=g,m())},s.__summerSetGameAudio=(g,p)=>(e.muted=!!g,e.volume=Number.isFinite(p)?Math.max(0,Math.min(1,p)):1,s.__summerGameAudioState={...e},m(),{...e}),s.__summerGameAudioInstalled=!0,s.__summerSetGameAudio(e.muted,e.volume)};function Db(s){let e=0;return{getMode:()=>"play",getActiveCamera:()=>s.camera,getSceneTree:()=>[],setActiveScene:()=>{},refreshSceneTree:()=>{},tick(t,n){const i=Math.min(Math.max(t,0),.1);e+=i,n(i,e),s.renderer.render(s.scene,s.camera)},dispose:()=>{}}}function Nb(s){return Db(s)}const qu=.28,_o=4,Wp=(s,e)=>s+65536*e;function Ub(s,e,t){if(e-=s.x,t-=s.z,s.round)return Math.hypot(e,t)-s.width;const n=Math.abs(e*s.u+t*s.v)-s.width,i=Math.abs(t*s.u-e*s.v)-s.depth;return n>0&&i>0?Math.hypot(n,i):Math.max(n,i)}function Fb(s){const e=s.attributes.position,t=s.index,n=s.boundingBox.min,i=s.boundingBox.max,r=Math.min(48,Math.max(1,Math.ceil(Math.sqrt((t?.count??e.count)/54)))),o=Array.from({length:r*r},()=>[]),a=[],c=(S,b,v)=>Math.max(0,Math.min(r-1,Math.floor((S-b)*r/Math.max(v-b,1e-5)))),l=S=>c(S,n.x,i.x),u=S=>c(S,n.z,i.z),f=new Ri;function h(S){f.a.fromBufferAttribute(e,t?t.getX(S):S),f.b.fromBufferAttribute(e,t?t.getX(S+1):S+1),f.c.fromBufferAttribute(e,t?t.getX(S+2):S+2)}const{start:m,count:x}=s.drawRange,M=Math.min(t?.count??e.count,m+x);for(let S=m;S+2<M;S+=3){h(S);const{a:b,b:v,c:C}=f,w=l(Math.min(b.x,v.x,C.x)),T=l(Math.max(b.x,v.x,C.x)),L=u(Math.min(b.z,v.z,C.z)),R=u(Math.max(b.z,v.z,C.z));if((T-w+1)*(R-L+1)>64)a.push(S);else for(let A=w;A<=T;A++)for(let z=L;z<=R;z++)o[A+z*r].push(S)}const g=new zn,p=new bt;return(S,b)=>{g.copy(S).applyMatrix4(p.copy(b).invert());function v(T){return h(T),f.a.applyMatrix4(b),f.b.applyMatrix4(b),f.c.applyMatrix4(b),S.intersectsTriangle(f)}const C=l(g.max.x),w=u(g.max.z);for(let T=l(g.min.x);T<=C;T++)for(let L=u(g.min.z);L<=w;L++)if(o[T+L*r].some(v))return!0;return a.some(v)}}function am(s,e){const t=new Map,n=[],i=[],r=new O,o=new O,a=new bt,c=new zn,l=new WeakMap;let u=0,f=-1/0;function h(g,p,S,b,v,C){g.getCenter(r).applyMatrix4(p),g.getSize(o).multiplyScalar(.5);const w=p.elements,T=Math.abs(w[1])*o.x+Math.abs(w[5])*o.y+Math.abs(w[9])*o.z;if(T<.025&&C?.userData.collision!==!0||!Number.isFinite(T+r.x+r.y+r.z))return;const L=n[u]??={};L.x=r.x,L.z=r.z,L.bottom=r.y-T,L.top=r.y+T,L.playerOnly=v;const R=Math.hypot(w[0],w[2]),A=L.u=R>1e-5?w[0]/R:1,z=L.v=R>1e-5?w[2]/R:0,N=(he,Ie)=>Math.abs(he*w[0]+Ie*w[2])*o.x+Math.abs(he*w[4]+Ie*w[6])*o.y+Math.abs(he*w[8]+Ie*w[10])*o.z;if(L.width=N(A,z),L.depth=N(-z,A),!Number.isFinite(L.width+L.depth)||Math.max(L.width,L.depth)<.035)return;L.round=b||S&&Math.abs(L.width-L.depth)<.12*Math.max(L.width,L.depth),b&&(L.width=Math.min(T*.36,Math.max(L.width,L.depth)));const k=Math.abs(w[1])+Math.abs(w[9])>1e-4,H=C&&!S&&C.geometry.type!=="BoxGeometry";C&&(k||H&&Math.max(L.width,L.depth)>.65)&&(L.geometry=C.geometry,(L.matrix??=new bt).copy(p)),u++;const q=(L.round?L.width:Math.abs(A)*L.width+Math.abs(z)*L.depth)+qu,X=(L.round?L.width:Math.abs(z)*L.width+Math.abs(A)*L.depth)+qu,K=Math.floor((L.x-q)/_o),j=Math.floor((L.x+q)/_o),ae=Math.floor((L.z-X)/_o),fe=Math.floor((L.z+X)/_o);if(!Number.isSafeInteger(K)||!Number.isSafeInteger(ae)||!Number.isSafeInteger(j)||!Number.isSafeInteger(fe)||(j-K+1)*(fe-ae+1)>64){i.push(L);return}for(let he=K;he<=j;he++)for(let Ie=ae;Ie<=fe;Ie++){const Be=Wp(he,Ie),ue=t.get(Be);ue?ue.push(L):t.set(Be,[L])}}function m(g,p){const S=g.geometry;if(!S.attributes.position||!S.drawRange.count)return;if(g.userData.collision!==!0){const v=C=>C.visible&&C.opacity>.05&&(!C.transparent||C.depthWrite||C.opacity>.8);if(Array.isArray(g.material)?!g.material.some(v):!v(g.material))return}if(S.boundingBox||S.computeBoundingBox(),!S.boundingBox||S.boundingBox.isEmpty())return;const b=S.type==="SphereGeometry"||S.type==="CylinderGeometry"||S.type==="CapsuleGeometry";if(g instanceof Gi)for(let v=0;v<g.count;v++)g.getMatrixAt(v,a),h(S.boundingBox,a.premultiply(g.matrixWorld),b,!1,p,g);else if(g instanceof ec){const v=g.skeleton?.bones[0],C=g.skeleton?.boneInverses[0];v&&C&&g.bindMode===hf?(v.updateWorldMatrix(!0,!1),a.multiplyMatrices(v.matrixWorld,C).multiply(g.bindMatrix)):a.copy(g.matrixWorld),h(S.boundingBox,a,!0,!0,p)}else h(S.boundingBox,g.matrixWorld,b,!1,p,g)}function x(g,p){if(!(!g.visible||g.userData.collision===!1||g.userData.decoration===!0)){g instanceof lt&&m(g,p);for(const S of g.children)x(S,p)}}function M(g){f=g;for(const[p,S]of t)S.length?S.length=0:t.delete(p);for(let p=0;p<u;p++)n[p].geometry=void 0;i.length=u=0;for(const{node:p,playerOnly:S}of e)p.parent!==s||!p.visible||(p.updateWorldMatrix(!0,!0),x(p,S))}return(g,p,S,b,v,C)=>{if(!e.length)return!1;f!==g&&M(g);function w(T){if(!C&&T.playerOnly||b+.06>=T.top||b+v+.13<=T.bottom||Ub(T,p,S)>=qu)return!1;if(T.geometry&&T.matrix){const R=T.geometry;let A=l.get(R);return A||(A=Fb(R),l.set(R,A)),c.min.set(p-.24,b+.06,S-.24),c.max.set(p+.24,b+v+.13,S+.24),A(c,T.matrix)}return!0}return!!t.get(Wp(Math.floor(p/_o),Math.floor(S/_o)))?.some(w)||i.some(w)}}function kb(){const s=document.querySelector("#app"),e=new Ib({antialias:!0,alpha:!1}),t=e.domElement;t.style.touchAction="none",s.appendChild(t);const n=new O0,i=new jn(68,1,.08,1200);function r(){const a=Math.max(1,s.clientWidth),c=Math.max(1,s.clientHeight);e.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(3e6/(a*c)))),e.setSize(a,c,!1),i.aspect=a/c,i.updateProjectionMatrix()}return r(),new ResizeObserver(r).observe(s),{scene:n,camera:i,renderer:e,canvas:t,options:{scene:n,camera:i,renderer:e},bridge:void 0,player:void 0,nativeCapture:!1,parts:new Map,frame:0,time:0,levelVersion:0,build:void 0,place:a=>{},finish:(a,c)=>{},turnStart:void 0,ground:(a,c,l)=>0,support:(a,c,l)=>At.ground(a,c,l),collisions:(a,c,l,u)=>!1,solids:am(n,[]),blocks(a,c,l,u){if(At.collisions(a,c,l,u))return!0;for(const[f,h]of At.parts)if(!Ah.has(f)&&h.value.blocks?.(a,c,l,u))return!0;return At.solids(At.time,a,c,l??At.ground(a,c),u??1.62,l===void 0?void 0:At.player?.position)}}}const At=kb(),Ah=new Set(["mountains","valley","water","grass","summer","gameCompanion","player","site","pulse","hand","sound","swing","direction"]),zb=new Set(["boat","rowing","rowingChallenge"]);function Xp(s,e){return Ah.has(s)?[]:e.nodes.filter(t=>t.visible&&(t instanceof et||t instanceof lt))}function qp(s,e,t=!0){try{e==="player"?s.value.dispose(t):s.value.dispose()}catch(n){console.warn(n)}for(const n of s.nodes)n.parent===At.scene&&n.removeFromParent()}function Ob(){const s=new Map,e=[];let t=!1;const n=new Set(At.scene.children),{ground:i,collisions:r,time:o}=At,{background:a,fog:c,environment:l}=At.scene,u=At.player?.snapshot(),{enabled:f,type:h,autoUpdate:m,needsUpdate:x}=At.renderer.shadowMap,M=At.camera.clone(),g=At.canvas.parentElement,p=new Set(Array.from(g.children));queueMicrotask(()=>{if(!t){for(const[C,w]of[...s].reverse())At.parts.get(C)!==w&&qp(w,C);Object.assign(At,{ground:i,collisions:r,time:o}),Object.assign(At.scene,{background:a,fog:c,environment:l}),Object.assign(At.renderer.shadowMap,{enabled:f,type:h,autoUpdate:m,needsUpdate:x}),u&&At.player?.restore(u),At.camera.copy(M,!1);for(const C of[...At.scene.children])n.has(C)||C.removeFromParent();for(const C of Array.from(g.children))p.has(C)||C.remove()}});function S(C,w,...T){if(s.has(C))throw new Error("Duplicate part: "+C);const L=At.parts.get(C),R=L?.create===w&&L.args.length===T.length&&T.every((N,k)=>Object.is(N,L.args[k])),A=At.scene.children.length,z=R?L:{create:w,args:T,value:w(...T),nodes:At.scene.children.slice(A)};if(!R){const N=Xp(C,z);for(const k of N)k.userData.summerPart=C;At.bridge&&e.push(...N)}return s.set(C,z),z.value}function b(C,w,T,L){for(const[k,H]of s){const q=At.parts.get(k);if(!q||q===H||k==="player")continue;const X=q.value,K=H.value;X.snapshot&&K.restore&&K.restore(X.snapshot())}C&&At.player!==C&&(u?C.restore(u):At.nativeCapture&&C.restore({...C.snapshot(),nativeCapture:!0}));const R=s.get("game"),A=R&&R!==At.parts.get("game")?1/60:0;At.bridge&&L?.(A,At.bridge.getMode()==="play");const z=[];for(const[k,H]of s){if(Ah.has(k)||zb.has(k)||H.value.blocks||H.value.collision===!1)continue;const q=H.args.includes(At.blocks);for(const X of H.nodes)z.push({node:X,playerOnly:q})}const N=am(At.scene,z);t=!0;for(const[k,H]of[...At.parts].reverse())s.get(k)!==H&&qp(H,k,!!C);At.player=C,At.parts=s,At.solids=N,At.build=T,At.renderer.shadowMap.needsUpdate=!0,Object.assign(At.options,w),At.bridge?At.bridge.refreshSceneTree():At.bridge=Nb(At.options);for(const k of e)k.parent&&T(k);return n.size,cancelAnimationFrame(At.frame),At.bridge}function v(C){for(const w of C){const T=w.slice(4,-3).toLowerCase().replace(/s$/,"");for(const[L,R]of At.parts){if(L.toLowerCase().replace(/s$/,"")!==T)continue;const A=Xp(L,R)[0];if(A)return A}}}return{view:At,part:S,commit:b,subject:v,current:()=>At.parts===s}}function Bb(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new on;let l=0;for(let u=0;u<s.length;++u){const f=s[u];let h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m])}if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(t){let u=0;const f=[];for(let h=0;h<s.length;++h){const m=s[h].index;for(let x=0;x<m.count;++x)f.push(m.getX(x)+u);u+=s[h].attributes.position.count}c.setIndex(f)}for(const u in r){const f=Yp(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){const m=[];for(let M=0;M<o[u].length;++M)m.push(o[u][M][h]);const x=Yp(m);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(x)}}return c}function Yp(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new xn(o,t,n);let c=0;for(let l=0;l<s.length;++l){const u=s[l];if(u.isInterleavedBufferAttribute){const f=c/t;for(let h=0,m=u.count;h<m;h++)for(let x=0;x<t;x++){const M=u.getComponent(h,x);a.setComponent(h+f,x,M)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function jp(s,e){if(e===Ig)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Hf||e===A0){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Hf)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class cm extends Jo{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Xb(t)}),this.register(function(t){return new qb(t)}),this.register(function(t){return new tM(t)}),this.register(function(t){return new nM(t)}),this.register(function(t){return new iM(t)}),this.register(function(t){return new jb(t)}),this.register(function(t){return new $b(t)}),this.register(function(t){return new Kb(t)}),this.register(function(t){return new Zb(t)}),this.register(function(t){return new Wb(t)}),this.register(function(t){return new Jb(t)}),this.register(function(t){return new Yb(t)}),this.register(function(t){return new eM(t)}),this.register(function(t){return new Qb(t)}),this.register(function(t){return new Vb(t)}),this.register(function(t){return new sM(t)}),this.register(function(t){return new rM(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Ga.extractUrlBase(e);o=Ga.resolveURL(l,this.path)}else o=Ga.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new em(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===lm){try{o[Vt.KHR_BINARY_GLTF]=new oM(e)}catch(f){i&&i(f);return}r=JSON.parse(o[Vt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new yM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case Vt.KHR_MATERIALS_UNLIT:o[f]=new Gb;break;case Vt.KHR_DRACO_MESH_COMPRESSION:o[f]=new aM(r,this.dracoLoader);break;case Vt.KHR_TEXTURE_TRANSFORM:o[f]=new cM;break;case Vt.KHR_MESH_QUANTIZATION:o[f]=new lM;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Hb(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Vt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Vb{constructor(e){this.parser=e,this.name=Vt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new gt(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],pi);const f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new br(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new tm(u),l.distance=f;break;case"spot":l=new Dx(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Xs(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class Gb{constructor(){this.name=Vt.KHR_MATERIALS_UNLIT}getMaterialType(){return Cn}extendParams(e,t,n){const i=[];e.color=new gt(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],pi),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Tn))}return Promise.all(i)}}class Wb{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Xb{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:As}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new tt(a,a)}return Promise.all(r)}}class qb{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:As}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Yb{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:As}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class jb{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:As}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new gt(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],pi)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Tn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class $b{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:As}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class Kb{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:As}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new gt().setRGB(a[0],a[1],a[2],pi),Promise.all(r)}}class Zb{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:As}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Jb{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:As}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new gt().setRGB(a[0],a[1],a[2],pi),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Tn)),Promise.all(r)}}class Qb{constructor(e){this.parser=e,this.name=Vt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:As}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class eM{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:As}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class tM{constructor(e){this.parser=e,this.name=Vt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class nM{constructor(e){this.parser=e,this.name=Vt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class iM{constructor(e){this.parser=e,this.name=Vt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class sM{constructor(e){this.name=Vt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,f=i.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,i.mode,i.filter).then(function(m){return m.buffer}):o.ready.then(function(){const m=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(m),u,f,h,i.mode,i.filter),m})})}else return null}}class rM{constructor(e){this.name=Vt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==ki.TRIANGLES&&l.mode!==ki.TRIANGLE_STRIP&&l.mode!==ki.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,m=[];for(const x of f){const M=new bt,g=new O,p=new Es,S=new O(1,1,1),b=new Gi(x.geometry,x.material,h);for(let v=0;v<h;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&S.fromBufferAttribute(c.SCALE,v),b.setMatrixAt(v,M.compose(g,p,S));for(const v in c)if(v==="_COLOR_0"){const C=c[v];b.instanceColor=new Gf(C.array,C.itemSize,C.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&x.geometry.setAttribute(v,c[v]);fn.prototype.copy.call(b,x),this.parser.assignFinalMaterial(b),m.push(b)}return u.isGroup?(u.clear(),u.add(...m),u):m[0]}))}}const lm="glTF",Aa=12,$p={JSON:1313821514,BIN:5130562};class oM{constructor(e){this.name=Vt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Aa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==lm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Aa,r=new DataView(e,Aa);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===$p.JSON){const l=new Uint8Array(e,Aa+o,a);this.content=n.decode(l)}else if(c===$p.BIN){const l=Aa+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class aM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Vt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const f=Kf[u]||u.toLowerCase();a[f]=o[u]}for(const u in e.attributes){const f=Kf[u]||u.toLowerCase();if(o[u]!==void 0){const h=n.accessors[e.attributes[u]],m=No[h.componentType];l[f]=m.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){i.decodeDracoFile(u,function(m){for(const x in m.attributes){const M=m.attributes[x],g=c[x];g!==void 0&&(M.normalized=g)}f(m)},a,l,pi,h)})})}}class cM{constructor(){this.name=Vt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class lM{constructor(){this.name=Vt.KHR_MESH_QUANTIZATION}}class um extends sc{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,f=(n-t)/u,h=f*f,m=h*f,x=e*l,M=x-l,g=-2*m+3*h,p=m-h,S=1-g,b=p-h+f;for(let v=0;v!==a;v++){const C=o[M+v+a],w=o[M+v+c]*u,T=o[x+v+a],L=o[x+v]*u;r[v]=S*C+b*w+g*T+p*L}return r}}const uM=new Es;class fM extends um{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return uM.fromArray(r).normalize().toArray(r),r}}const ki={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},No={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Kp={9728:di,9729:_i,9984:x0,9985:hl,9986:Ua,9987:qs},Zp={33071:gr,33648:Ml,10497:ws},Yu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Kf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ur={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},hM={CUBICSPLINE:void 0,LINEAR:Ya,STEP:qa},ju={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function dM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Vn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ms})),s.DefaultMaterial}function Lr(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Xs(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function pM(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const f=e[l];if(n){const h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(h)}if(i){const h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(h)}if(r){const h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],f=l[1],h=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function mM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function gM(s){let e;const t=s.extensions&&s.extensions[Vt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$u(t.attributes):e=s.indices+":"+$u(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+$u(s.targets[n]);return e}function $u(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Zf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function xM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const vM=new bt;class yM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Hb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new bh(this.options.manager):this.textureLoader=new kx(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new em(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Lr(r,a,i),Xs(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Vt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Ga.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Yu[i.type],a=No[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new xn(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Yu[i.type],l=No[i.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=i.byteOffset||0,m=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0;let M,g;if(m&&m!==f){const p=Math.floor(h/m),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let b=t.cache.get(S);b||(M=new l(a,p*m,i.count*m/u),b=new fh(M,m/u),t.cache.add(S,b)),g=new Hr(b,c,h%m/u,x)}else a===null?M=new l(i.count*c):M=new l(a,h,i.count*c),g=new xn(M,c,x);if(i.sparse!==void 0){const p=Yu.SCALAR,S=No[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,C=new S(o[1],b,i.sparse.count*p),w=new l(o[2],v,i.sparse.count*c);a!==null&&(g=new xn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,L=C.length;T<L;T++){const R=C[T];if(g.setX(R,w[T*c]),c>=2&&g.setY(R,w[T*c+1]),c>=3&&g.setZ(R,w[T*c+2]),c>=4&&g.setW(R,w[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=x}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const h=(r.samplers||{})[o.sampler]||{};return u.magFilter=Kp[h.magFilter]||_i,u.minFilter=Kp[h.minFilter]||qs,u.wrapS=Zp[h.wrapS]||ws,u.wrapT=Zp[h.wrapT]||ws,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==di&&u.minFilter!==_i,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;const h=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(h),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(f){return new Promise(function(h,m){let x=h;t.isImageBitmapLoader===!0&&(x=function(M){const g=new Rn(M);g.needsUpdate=!0,h(g)}),t.load(Ga.resolveURL(f,r.path),x,void 0,m)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),Xs(f,o),f.userData.mimeType=o.mimeType||xM(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Vt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Vt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Vt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new G0,Hi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Pl,Hi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Vn}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[Vt.KHR_MATERIALS_UNLIT]){const f=i[Vt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{const f=r.pbrMetallicRoughness||{};if(a.color=new gt(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){const h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],pi),a.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,Tn)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ai);const u=r.alphaMode||ju.OPAQUE;if(u===ju.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===ju.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Cn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new tt(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Cn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Cn){const f=r.emissiveFactor;a.emissive=new gt().setRGB(f[0],f[1],f[2],pi)}return r.emissiveTexture!==void 0&&o!==Cn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Tn)),Promise.all(l).then(function(){const f=new o(a);return r.name&&(f.name=r.name),Xs(f,r),t.associations.set(f,{materials:e}),r.extensions&&Lr(i,f,r),f})}createUniqueName(e){const t=un.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Vt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Jp(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=gM(l),f=i[u];if(f)o.push(f.promise);else{let h;l.extensions&&l.extensions[Vt.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=Jp(new on,l,t),i[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?dM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let m=0,x=u.length;m<x;m++){const M=u[m],g=o[m];let p;const S=l[m];if(g.mode===ki.TRIANGLES||g.mode===ki.TRIANGLE_STRIP||g.mode===ki.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new ec(M,S):new lt(M,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===ki.TRIANGLE_STRIP?p.geometry=jp(p.geometry,A0):g.mode===ki.TRIANGLE_FAN&&(p.geometry=jp(p.geometry,Hf));else if(g.mode===ki.LINES)p=new mh(M,S);else if(g.mode===ki.LINE_STRIP)p=new ph(M,S);else if(g.mode===ki.LINE_LOOP)p=new z1(M,S);else if(g.mode===ki.POINTS)p=new gh(M,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&mM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Xs(p,r),g.extensions&&Lr(i,p,g),t.assignFinalMaterial(p),f.push(p)}for(let m=0,x=f.length;m<x;m++)t.associations.set(f[m],{meshes:e,primitives:m});if(f.length===1)return r.extensions&&Lr(i,f[0],r),f[0];const h=new et;r.extensions&&Lr(i,h,r),t.associations.set(h,{meshes:e});for(let m=0,x=f.length;m<x;m++)h.add(f[m]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new jn(ri.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new wh(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Xs(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const f=o[l];if(f){a.push(f);const h=new bt;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new dh(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let f=0,h=i.channels.length;f<h;f++){const m=i.channels[f],x=i.samplers[m.sampler],M=m.target,g=M.node,p=i.parameters!==void 0?i.parameters[x.input]:x.input,S=i.parameters!==void 0?i.parameters[x.output]:x.output;M.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",S)),l.push(x),u.push(M))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){const h=f[0],m=f[1],x=f[2],M=f[3],g=f[4],p=[];for(let S=0,b=h.length;S<b;S++){const v=h[S],C=m[S],w=x[S],T=M[S],L=g[S];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const R=n._createAnimationTracks(v,C,w,T,L);if(R)for(let A=0;A<R.length;A++)p.push(R[A])}return new Ex(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(m){m.isSkinnedMesh&&m.bind(h,vM)});for(let m=0,x=f.length;m<x;m++)u.add(f[m]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new V0:l.length>1?u=new et:l.length===1?u=l[0]:u=new fn,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=o),Xs(u,r),r.extensions&&Lr(n,u,r),r.matrix!==void 0){const f=new bt;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new et;n.name&&(r.name=i.createUniqueName(n.name)),Xs(r,n),n.extensions&&Lr(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,f=c.length;u<f;u++)r.add(c[u]);const l=u=>{const f=new Map;for(const[h,m]of i.associations)(h instanceof Hi||h instanceof Rn)&&f.set(h,m);return u.traverse(h=>{const m=i.associations.get(h);m!=null&&f.set(h,m)}),f};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];ur[r.path]===ur.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(a);let l;switch(ur[r.path]){case ur.weights:l=Go;break;case ur.rotation:l=Wo;break;case ur.position:case ur.scale:l=Xo;break;default:switch(n.itemSize){case 1:l=Go;break;case 2:case 3:default:l=Xo;break}break}const u=i.interpolation!==void 0?hM[i.interpolation]:Ya,f=this._getArrayFromAccessor(n);for(let h=0,m=c.length;h<m;h++){const x=new l(c[h]+"."+ur[r.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Zf(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Wo?fM:um;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function _M(s,e,t){const n=e.attributes,i=new zn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),a.normalized){const u=Zf(No[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new O,c=new O;for(let l=0,u=r.length;l<u;l++){const f=r[l];if(f.POSITION!==void 0){const h=t.json.accessors[f.POSITION],m=h.min,x=h.max;if(m!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(x[2]))),h.normalized){const M=Zf(No[h.componentType]);c.multiplyScalar(M)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new rs;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Jp(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=Kf[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Zt.workingColorSpace!==pi&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Zt.workingColorSpace}" not supported.`),Xs(s,e),_M(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?pM(s,e.targets,t):s})}const es=Math.PI*2,Jt=(s,e,t)=>Math.min(t,Math.max(e,s)),xs=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n)),ut=(s,e)=>s+Math.random()*(e-s);function bo(s,e,t){let n=(e-s+Math.PI)%es;return n<0&&(n+=es),n-=Math.PI,s+n*t}function Qp(s){return 1+(2.4+1)*Math.pow(s-1,3)+2.4*Math.pow(s-1,2)}function Ra(s){let e=s;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const vs=[{id:"wheat",name:"Trigo",icon:"🌾",cost:2,sell:6,grow:9,stageNames:["semilla","crecimiento","listo"]},{id:"carrot",name:"Zanahoria",icon:"🥕",cost:5,sell:14,grow:15,stageNames:["semilla","crecimiento","listo"]},{id:"berry",name:"Fresa",icon:"🍓",cost:9,sell:24,grow:21,stageNames:["semilla","crecimiento","listo"]},{id:"pumpkin",name:"Calabaza",icon:"🎃",cost:12,sell:30,grow:18,stageNames:["semilla","crecimiento","listo"]},{id:"melon",name:"Melón",icon:"🍈",cost:15,sell:35,grow:20,stageNames:["semilla","crecimiento","listo"]}],e0=[{id:"carpa",name:"Carpa",icon:"🐟",value:10,weight:.55},{id:"trucha",name:"Trucha",icon:"🐠",value:18,weight:.32},{id:"dorado",name:"Pez dorado",icon:"🐡",value:40,weight:.13}],bM=()=>{let s=Math.random();for(const e of e0)if(s-=e.weight,s<=0)return e;return e0[0]},Ku="untitled-farm-save-v1",Ca=[1,2,4,8],MM=({scene:s,camera:e,canvas:t,hud:n,keys:i,pressed:r,on:o,signal:a})=>{n.style.fontFamily='"Arial Rounded MT Bold", "Trebuchet MS", "Segoe UI", system-ui, sans-serif';const c=document.createElement("style");c.textContent=`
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
`,n.appendChild(c);const l='<svg class="farm-leaf" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 3.2C11 3.2 3.8 8.2 3.8 16.2c0 1.6.4 3 1.2 4.1 1-5.7 4.1-9.8 9.6-12.4-4.9 3.1-7.8 7-8.8 12.9.9.4 1.9.6 2.9.6 7.6 0 11.9-7.5 11.9-18.2z" fill="#5fc24e" stroke="#2c7427" stroke-width="1.5" stroke-linejoin="round"/><path d="M5.4 20.4c2.5-5.5 6.4-9.4 11.8-11.9" fill="none" stroke="#2c7427" stroke-width="1.4" stroke-linecap="round"/></svg>',u=(d,E)=>{const P=document.createElement(d);return P.className=E,n.appendChild(P),P};let f=540,h=!1;const m=u("div","farm-wallet"),x=document.createElement("div");x.className="farm-coin",x.innerHTML=`<span class="badge">${l}</span><span class="v">30</span>`,m.appendChild(x);const M=x.querySelector(".v"),g=document.createElement("div");g.className="farm-chip farm-lvl",g.textContent="🛖 Choza · nivel 1",m.appendChild(g);const p=u("div","farm-status"),S=document.createElement("div");S.className="farm-chip farm-clock";const b=h?"🌧️":"☀️";S.innerHTML=`<span class="clock-v">${b} Día ${Math.floor(f/1440)+1} · ${String(Math.floor(f%1440/60)).padStart(2,"0")}:${String(Math.floor(f%60)).padStart(2,"0")}</span>`,p.appendChild(S);const v=S.querySelector(".clock-v"),C=document.createElement("div");C.className="farm-chip farm-pantry",p.appendChild(C);const w=document.createElement("div");w.className="farm-tools",p.appendChild(w);const T=(d,E,P)=>{const G=document.createElement("button");return G.type="button",G.className="farm-tool",G.textContent=d,G.title=E,G.addEventListener("pointerdown",te=>te.preventDefault()),G.addEventListener("click",()=>{Jr(),P()}),w.appendChild(G),G},L=T("⏸️","Pausar (P)",()=>od(!Ds)),R=T("⏩ 1x","Velocidad del tiempo (T)",()=>ad()),A=T("🎵","Sonido ambiente (M)",()=>cd());T("↺","Nueva partida (borra el guardado)",()=>{if(window.confirm("¿Empezar una granja nueva? Se borrará tu progreso guardado.")){ed=!0;try{localStorage.removeItem(Ku)}catch{}location.reload()}});const z=u("div","farm-chip farm-goal"),N=u("div","farm-toast"),k=u("div","farm-paused");k.innerHTML="<b>⏸️ PAUSA</b><small>Pulsa P o ▶️ para continuar</small>";const H=u("div","farm-intro");H.innerHTML=`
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
    </div>`;const q=H.querySelector("#farm-intro-btn"),X=u("div","farm-seeds"),K=u("div","farm-hint");K.innerHTML="<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> moverse <i>·</i> <kbd>E</kbd> interactuar <i>·</i> <kbd>1</kbd>-<kbd>5</kbd> semilla/cargar <i>·</i> <kbd>F</kbd> comedero <i>·</i> <kbd>P</kbd> pausa <i>·</i> <kbd>T</kbd> velocidad <i>·</i> <kbd>M</kbd> sonido";const j=u("div","farm-prompt"),ae=u("div","farm-water");ae.style.cssText='position:absolute;top:14px;right:14px;padding:8px 12px;border-radius:999px;background:rgba(255,250,235,.94);color:#2f6f93;font:800 14px/1 "Trebuchet MS",system-ui,sans-serif;box-shadow:0 4px 12px rgba(0,0,0,.12);pointer-events:none;z-index:6',n.appendChild(ae);const fe=[];vs.forEach((d,E)=>{const P=document.createElement("button");P.type="button",P.className="farm-seed",P.innerHTML=`<span class="key">${E+1}</span><span class="ico">${d.icon}</span><span class="nm">${d.name}</span><span class="pr"><b>${d.cost} ${l}</b> → +${d.sell-d.cost}</span>`,P.addEventListener("pointerdown",G=>G.preventDefault()),P.addEventListener("click",()=>{Is=E,Sc(),Jr()}),X.appendChild(P),fe.push(P)});const he=d=>{const E=document.createElement("div");return E.className="farm-bubble",E.textContent=d,n.appendChild(E),E},Ie=he("⬆️"),Be=(d,E,P,G=1,te=1)=>{const Q=document.createElement("canvas");Q.width=d,Q.height=E,P(Q.getContext("2d"));const ye=new vl(Q);return ye.colorSpace=Tn,ye.wrapS=ye.wrapT=ws,ye.repeat.set(G,te),ye.anisotropy=4,ye},ue=Be(256,256,d=>{d.fillStyle="#7fca57",d.fillRect(0,0,256,256);for(let G=0;G<8;G+=2)d.fillStyle="rgba(255,255,255,0.04)",d.fillRect(0,G*32,256,32);for(let G=1;G<8;G+=2)d.fillStyle="rgba(20,80,20,0.03)",d.fillRect(0,G*32,256,32);const E=Ra(7),P=["#73be4a","#8ed862","#7fca57","#9be06f","#6db445","#86d05a"];for(let G=0;G<1400;G++)d.fillStyle=P[Math.floor(E()*P.length)],d.globalAlpha=.22+E()*.28,d.fillRect(E()*256,E()*256,1.5+E()*2.5,2+E()*4);d.globalAlpha=1},15,12),be=Be(128,128,d=>{d.fillStyle="#7c4e2d",d.fillRect(0,0,128,128);const E=Ra(21);for(let P=0;P<4;P++){const G=P*32;d.fillStyle="#61391f",d.fillRect(0,G+20,128,7),d.fillStyle="rgba(255,220,170,0.16)",d.fillRect(0,G+4,128,5)}for(let P=0;P<260;P++)d.fillStyle=E()>.5?"rgba(0,0,0,0.12)":"rgba(255,210,160,0.12)",d.fillRect(E()*128,E()*128,2,2)}),ee=(d,E,P,G,te)=>Be(128,128,Q=>{Q.fillStyle=d,Q.fillRect(0,0,128,128);for(let ye=0;ye<4;ye++){const Pe=ye*32;Q.fillStyle=P,Q.fillRect(0,Pe+1,128,4),Q.fillStyle=E,Q.fillRect(0,Pe+27,128,5);for(let Ue=-1;Ue<5;Ue++){const He=Ue*32+(ye%2?16:0);Q.fillStyle=E,Q.fillRect(He,Pe,3,32),Q.fillStyle="rgba(0,0,0,0.10)",Q.fillRect(He+3,Pe+1,5,30)}}},G,te),ie=(()=>{const d=document.createElement("canvas");d.width=256,d.height=96;const E=d.getContext("2d");E.fillStyle="#f9e9c4",E.fillRect(0,0,256,96),E.strokeStyle="#9a6634",E.lineWidth=10,E.strokeRect(5,5,246,86),E.fillStyle="#6b3f1c",E.font='bold 48px "Trebuchet MS", "Segoe UI", sans-serif',E.textAlign="center",E.textBaseline="middle",E.fillText("Mi Granja",128,52);const P=new vl(d);return P.colorSpace=Tn,P})(),y={box:new Ks(1,1,1),sph:new $o(1,16,12),puff:new _h(1,1),cone:new Ll(1,1,12),cyl:new Vi(1,1,1,14),plane:new $s(1,1),quad:new $s(1,1).rotateX(-Math.PI/2),ring:new ic(.46,.6,28)},ze=new Map,I=(d,E={})=>{const P=`${d}|${E.rough??.85}|${E.metal??0}|${E.emissive??""}|${E.ei??1}|${E.flat?1:0}|${E.map?.uuid??""}|${E.opacity??1}`;let G=ze.get(P);return G||(G=new Vn({color:d,roughness:E.rough??.85,metalness:E.metal??0,flatShading:!!E.flat,map:E.map??null}),E.emissive!==void 0&&(G.emissive=new gt(E.emissive),G.emissiveIntensity=E.ei??1),E.opacity!==void 0&&(G.transparent=!0,G.opacity=E.opacity),ze.set(P,G)),G},Xe=new Map,me=(d,E=1)=>{const P=d+"|"+E;let G=Xe.get(P);return G||(G=new Cn({color:d,transparent:E<1,opacity:E}),Xe.set(P,G)),G},_=(d,E,P,G,te,Q,ye=1,Pe=1,Ue=1,He={})=>{const Le=new lt(E,P);return Le.position.set(G,te,Q),Le.scale.set(ye,Pe,Ue),He.r&&Le.rotation.set(He.r[0],He.r[1],He.r[2]),Le.castShadow=He.s!==!1,Le.receiveShadow=!!He.rec,d.add(Le),Le},V=Be(1,256,d=>{const E=d.createLinearGradient(0,0,0,256);E.addColorStop(0,"#7ec8f2"),E.addColorStop(.45,"#bfe8ff"),E.addColorStop(.78,"#eaf8ff"),E.addColorStop(1,"#f8fff0"),d.fillStyle=E,d.fillRect(0,0,1,256)});s.background=V,s.fog=new _r(13625855,35,95);const xe=new Ja(16774878,7317594,1.35);s.add(xe);const ce=new br(16770736,2.65);ce.position.set(-16,26,12),ce.target.position.set(1,0,-.5),ce.castShadow=!0,ce.shadow.mapSize.set(2048,2048),ce.shadow.camera.left=-26,ce.shadow.camera.right=26,ce.shadow.camera.top=24,ce.shadow.camera.bottom=-24,ce.shadow.camera.near=6,ce.shadow.camera.far=75,ce.shadow.bias=-5e-4,ce.shadow.normalBias=.02,s.add(ce,ce.target);const Ne=new br(14217215,.55);Ne.position.set(18,14,-10),s.add(Ne);const Ee=new br(16767144,.25);Ee.position.set(-10,10,-18),s.add(Ee),_(s,y.plane,I(16777215,{map:ue,rough:1}),2,0,-8.75,70,53.5,1,{r:[-Math.PI/2,0,0],s:!1,rec:!0});const Ze=[I(9161067,{flat:!0,rough:1}),I(8241248,{flat:!0,rough:1}),I(9752692,{flat:!0,rough:1})];_(s,y.sph,Ze[0],7,-.9,-15.5,10,3.9,5.5,{s:!1}),_(s,y.sph,Ze[1],-8,-1,-17.5,11,4.6,6,{s:!1}),_(s,y.sph,Ze[2],20,-.8,-17,9,3.6,5,{s:!1}),_(s,y.sph,Ze[1],-22,-.9,-15.5,9,3.6,5,{s:!1}),_(s,y.sph,Ze[2],-1,-.7,-20,14,3.6,6,{s:!1});const se=I(16777215,{rough:1,flat:!0,emissive:16777215,ei:.15}),U=[],D=(d,E,P,G,te)=>{const Q=new et;Q.position.set(d,E,P),s.add(Q),_(Q,y.sph,se,0,0,0,1.8*G,.7*G,1.1*G,{s:!1}),_(Q,y.sph,se,-1.2*G,-.05*G,.2*G,1.2*G,.55*G,.9*G,{s:!1}),_(Q,y.sph,se,1.25*G,-.05*G,-.1*G,1.3*G,.58*G,.95*G,{s:!1}),_(Q,y.sph,se,.3*G,.22*G,-.1*G,1*G,.5*G,.8*G,{s:!1}),U.push({g:Q,baseX:d,sp:te,phase:Math.random()*Math.PI*2})};D(-18,14,-28,1.2,.08),D(-2,15.5,-34,1.6,.05),D(16,13.5,-30,1.1,.07),D(28,16,-36,1.8,.04),D(-32,15,-35,1.4,.045);const Z=I(13480579,{rough:1,flat:!0}),pe=I(14205583,{rough:1,flat:!0});_(s,y.box,Z,-6.2,.014,-1.4,1.8,.03,3.4,{s:!1,rec:!0}),_(s,y.box,pe,-4.3,.014,.3,2.2,.03,1.2,{s:!1,rec:!0,r:[0,-.25,0]}),_(s,y.box,Z,-2.2,.014,1.1,2.4,.03,1.2,{s:!1,rec:!0,r:[0,-.12,0]}),_(s,y.box,pe,.2,.014,1.7,2.2,.03,1.1,{s:!1,rec:!0,r:[0,.08,0]});const Ce=I(14275270,{rough:1,flat:!0});for(let d=0;d<5;d++)_(s,y.cyl,Ce,-4.6-d*.55,.03,1.1+d*.52,.28,.06,.24,{s:!1,rec:!0,r:[0,d*.5,0]});const Me=[],qe=[{x1:-9.15,x2:-3.25,z1:-8.35,z2:-3.6}],Ye=.3;let de=!1;const Ge={bed:!1,table:!1,lamp:!1,rug:!1,kitchen:!1},$=(d,E)=>{if(de){const P=d-60,G=E-60;return!!(P<-2.75||P>2.75||G<-2.2||G>2.35||Ge.bed&&P>-2.8&&P<-1&&G>-2.5&&G<-.2||Ge.table&&Math.hypot(P-.2,G-.1)<.85||Ge.kitchen&&P>-3&&P<-1.4&&G>.9&&G<1.8||P>1.45&&P<2.8&&G>-2.3&&G<-1.2)}if(d<-14.5||d>16.5||E<-11.5||E>11.5)return!0;for(const P of qe)if(d>P.x1-Ye&&d<P.x2+Ye&&E>P.z1-Ye&&E<P.z2+Ye)return!0;for(const P of Me){const G=d-P.x,te=E-P.z,Q=P.r+Ye;if(G*G+te*te<Q*Q)return!0}if(d>6.1&&d<12.9&&E>-3.6&&E<4.3){const P=d>6.78&&d<12.22&&E>-2.98&&E<3.62,G=d>8.86&&d<10.34&&E>3.3;if(!P&&!G)return!0}return!1},_e=I(9067062),W=[I(5810251,{flat:!0,rough:1}),I(7060824,{flat:!0,rough:1}),I(4888132,{flat:!0,rough:1})],J=(d,E,P,G)=>{const te=new et;te.position.set(d,0,E),s.add(te),_(te,y.cyl,_e,0,.8*P,0,.17*P,1.6*P,.17*P);const Q=W[G%3],ye=W[(G+1)%3];_(te,y.puff,Q,0,2.3*P,0,1.15*P,.95*P,1.15*P),_(te,y.puff,ye,.7*P,1.9*P,.25*P,.75*P,.65*P,.75*P,{s:!1}),_(te,y.puff,Q,-.65*P,2*P,-.2*P,.72*P,.62*P,.72*P,{s:!1}),_(te,y.puff,ye,.1*P,3*P,-.15*P,.68*P,.58*P,.68*P,{s:!1})};J(-15,-12,1.6,0),J(-9.5,-13.5,1.45,1),J(-3.8,-14.2,1.7,2),J(2.6,-14.6,1.5,0),J(8.5,-13.2,1.6,1),J(14.5,-12.6,1.8,2),J(19.5,-13.4,1.5,0),J(-11.2,-6.6,1.05,1),J(-2.2,-9.4,1.1,2),J(4.3,-9,1,0),J(13.7,-8.2,1.15,1),J(15.3,-3.4,.95,2),J(-13.4,.4,1.1,0),J(16.4,4.6,.95,1),Me.push({x:-11.2,z:-6.6,r:.5},{x:-2.2,z:-9.4,r:.5},{x:4.3,z:-9,r:.5},{x:13.7,z:-8.2,r:.55});const le=Ra(31),De=[I(14272674,{rough:1}),I(13482131,{rough:1}),I(14865328,{rough:1})],Ve=(d,E)=>_(s,y.cyl,De[Math.floor(le()*3)],d+(le()-.5)*.14,.045,E+(le()-.5)*.1,.42+le()*.1,.09,.38+le()*.08,{r:[0,le()*3,0],s:!1,rec:!0});for(let d=-2.95;d<5.25;d+=.74)Ve(-6.2,d);for(let d=-5.45;d<12.3;d+=.74)Ve(d,5.6);Ve(9.6,4.95),Ve(9.6,4.35);const Ke=new et;Ke.position.set(10.2,0,6.6),s.add(Ke);const Y=new lt(new yh(1,30),I(6078688,{rough:.25,metal:.15,emissive:1926272,ei:.35}));Y.rotation.x=-Math.PI/2,Y.position.y=.03,Y.scale.set(1.85,1.25,1),Y.receiveShadow=!0,Ke.add(Y);const Oe=I(12105130,{flat:!0,rough:1});for(let d=0;d<7;d++){const E=d/7*es+.3;_(Ke,y.puff,d%2?Oe:I(13026232,{flat:!0,rough:1}),Math.cos(E)*1.9,.1,Math.sin(E)*1.3,.27,.18,.22,{s:!1})}for(let d=0;d<3;d++){const E=d*2.1+.5;_(Ke,y.cyl,I(5221964),Math.cos(E)*.9,.055,Math.sin(E)*.6,.26-d*.04,.02,.24,{s:!1})}_(Ke,y.sph,I(16773621),.5,.09,.2,.08,.06,.08,{s:!1}),Me.push({x:10.2,z:6.6,r:1.8});const ve=_(s,y.cyl,I(7323482,{flat:!0,rough:1}),10.7,.06,6.2,.22,.03,.22,{s:!1});ve.rotation.y=.4,_(s,y.sph,I(16762845,{rough:.7}),10.7,.09,6.2,.06,.04,.06,{s:!1}),_(s,y.cyl,I(7323482,{flat:!0,rough:1}),9.7,.06,7,.16,.03,.16,{s:!1});const Te=new et;Te.visible=!1,s.add(Te),_(Te,y.sph,I(14698554,{rough:.5}),0,.04,0,.07,.07,.07,{s:!1}),_(Te,y.sph,I(16775920,{rough:.5}),0,.08,0,.05,.05,.05,{s:!1}),_(Te,y.cyl,I(7029800),0,.15,0,.018,.14,.018,{s:!1});const je=new lt(y.ring,new Cn({color:16777215,transparent:!0,opacity:.75,depthWrite:!1}));je.rotation.x=-Math.PI/2,je.position.set(9.6,.045,6.2),je.visible=!1,s.add(je);const Je=I(5217863,{flat:!0,rough:1}),ht=I(6533974,{flat:!0,rough:1}),_t=(d,E,P)=>{_(s,y.puff,Je,d,.3*P,E,.5*P,.42*P,.48*P),_(s,y.puff,ht,d+.35*P,.26*P,E+.1*P,.36*P,.32*P,.36*P,{s:!1}),_(s,y.puff,Je,d-.32*P,.24*P,E-.05*P,.34*P,.3*P,.34*P,{s:!1})};_t(-8.5,-3.05,.85),_t(-7.55,-3.2,.62),_t(-10,-2.9,.95),_t(13.4,5,.9),_t(5.2,-3.5,.8),_t(-.9,-3.6,.85),_t(-5.4,7.4,.9),_(s,y.puff,Oe,-1.2,.16,7.5,.4,.26,.34,{s:!1}),Me.push({x:-1.2,z:7.5,r:.3});const Ot=Ra(1337),Ct=[16775408,16767050,16224179,16747100,12164336],Et=Ct.map(d=>I(d,{rough:.7,emissive:d,ei:.08})),Gt=I(5217855),Wi=(d,E)=>!(d<-11.2||d>14.4||E<-9||E>7.9||d>-9.9&&d<-2.6&&E>-9&&E<-2.3||d>-3.6&&d<4.7&&E>-2.1&&E<4.4||d>5.9&&d<13.1&&E>-3.9&&E<4.7||Math.abs(d+6.2)<.75&&E>-3.4&&E<6||Math.abs(E-5.6)<.75&&d>-6.9&&d<13||Math.hypot(d-10.2,E-6.6)<2.3||Math.abs(d-9.6)<.6&&E>3.8&&E<6.1);for(let d=0,E=0;d<46&&E<600;E++){const P=-11+Ot()*25.2,G=-8.8+Ot()*16.6;if(!Wi(P,G))continue;d++;const te=.16+Ot()*.14;_(s,y.cyl,Gt,P,te/2,G,.018,te,.018,{s:!1}),_(s,y.sph,Et[Math.floor(Ot()*Ct.length)],P,te+.04,G,.075,.06,.075,{s:!1})}const os=I(10132110,{flat:!0,rough:1}),Pn=I(11710626,{flat:!0,rough:1}),Xi=(d,E,P)=>_(s,y.sph,Math.random()>.5?os:Pn,d,.08*P,E,.28*P,.16*P,.24*P,{s:!1}),oi=I(14273712,{rough:1}),qi=I(13615781,{rough:1});[[-6.2,-2.7],[-6.2,-2.1],[-6.1,-1.5],[-5.8,-.9],[-5.2,-.3],[-4.5,.2],[-3.7,.7],[-2.8,1.1],[-1.9,1.45],[-1,1.75],[-.1,1.95],[.8,2.05]].forEach(([d,E],P)=>{const G=P%2===0?oi:qi,te=.3+P%3*.04,Q=.24+(P+1)%3*.03;_(s,y.cyl,G,d,.028,E,te,.055,Q,{s:!1,rec:!0,r:[0,P%2?.18:-.12,0]})}),[[8.8,5.4],[9,7.8],[11.6,7.5],[11.8,5.6],[9.6,5],[10.9,8]].forEach(([d,E],P)=>Xi(d,E,.7+P%3*.25));const Ln=I(6986309,{flat:!0,rough:1});[[9,5.2],[9.3,7.9],[11.5,7.8],[11.7,5.3],[8.6,6.8]].forEach(([d,E],P)=>{_(s,y.cyl,I(8030789),d,.35,E,.02,.7,.02,{s:!1}),_(s,y.sph,Ln,d,.72,E,.07,.16,.07,{s:!1}),P%2===0&&(_(s,y.cyl,I(8030789),d+.08,.28,E+.05,.018,.56,.018,{s:!1}),_(s,y.sph,Ln,d+.08,.58,E+.05,.06,.13,.06,{s:!1}))});const an=new et;an.position.set(-4.4,-.01,-1.6),s.add(an),_(an,y.cyl,I(5916210),0,.7,0,.05,1.4,.05),_(an,y.box,I(6968888),0,1.42,0,.22,.08,.22,{s:!1}),_(an,y.box,I(16773808,{emissive:16765802,ei:.9,rough:.4}),0,1.58,0,.16,.24,.16,{s:!1}),_(an,y.box,I(6968888),0,1.74,0,.24,.08,.24,{s:!1}),_(an,y.sph,I(6968888),0,1.84,0,.08,.1,.08,{s:!1}),Me.push({x:-4.4,z:-1.6,r:.22});for(let d=0;d<7;d++){const E=-12+d*2.2;_(s,y.box,I(13148266),E,.32,-8.8,.1,.64,.1,{s:!1}),_(s,y.box,I(13148266),E,.55,-8.8,2.1,.08,.08,{s:!1})}_t(7.5,6.8,.85),_t(12.8,5.8,.7),_t(4.2,-7.8,.9),_t(-12.5,5.5,.8);for(let d=0;d<10;d++){const E=3+Math.random()*8,P=4.5+Math.random()*3.5;_(s,y.sph,Et[Math.floor(Math.random()*Ct.length)],E,.18,P,.075,.06,.075,{s:!1}),_(s,y.cyl,I(5216838),E,.09,P,.018,.18,.018,{s:!1})}const Dn=new et;Dn.position.set(-3.9,0,4.68),s.add(Dn);for(const d of[-.55,.55])_(Dn,y.box,I(9067060),d,.62,0,.1,1.24,.1);_(Dn,y.box,I(10512954),0,1.18,0,1.6,.66,.1);const wn=new lt(y.plane,I(16777215,{map:ie,rough:.9}));wn.position.set(0,1.18,.056),wn.scale.set(1.5,.58,1),Dn.add(wn),Me.push({x:-3.9,z:4.68,r:.3});const en=new et;en.position.set(-6.2,0,-6),s.add(en);const $n=I(16642521),Nn=I(8145962),Ci=I(12235430),Sn=I(12086071),Yi=I(16767095,{emissive:16758346,ei:.7}),Cs=I(16777215,{map:ee("#b9533a","#8e3a26","#d97a5a",3.2,1.6),rough:.9}),B=I(16777215,{map:ee("#d4643e","#a94527","#e88a62",3,1.5),rough:.9}),re=I(16777215,{map:ee("#2f9b97","#1d6f6f","#63c5bd",3,1.5),rough:.9}),we=(d,E,P,G,te,Q,ye,Pe)=>{const Ue=new et;d.add(Ue);const He=P/2,Le=Math.hypot(He,te),ne=Math.atan2(te,He),Se=_(Ue,y.box,ye,0,G+te/2,Q+He/2,E,.16,Le,{r:[ne,0,0]}),$e=_(Ue,y.box,ye,0,G+te/2,Q-He/2,E,.16,Le,{r:[-ne,0,0]}),nt=new Dl;nt.moveTo(-He,0),nt.lineTo(He,0),nt.lineTo(0,te),nt.closePath();const at=new tc(nt,{depth:E,bevelEnabled:!1});at.rotateY(Math.PI/2),at.translate(-E/2,0,0),_(Ue,at,$n,0,G,Q),_(Ue,y.box,I(Pe),0,G+te+.05,Q,E+.14,.16,.3);for(const ft of[-1,1])_(Ue,y.cyl,Yi,ft*(E/2+.012),G+te*.4,Q,.21,.05,.21,{r:[0,0,Math.PI/2],s:!1});return{group:Ue,front:Se,back:$e}},Ae=(d,E,P,G,te)=>{const Q=new et;Q.position.set(E,P,G),Q.scale.setScalar(te),d.add(Q),_(Q,y.box,I(16775920),0,0,0,1.16,1.12,.12),_(Q,y.box,Yi,0,0,.05,.92,.88,.08,{s:!1}),_(Q,y.box,Nn,0,0,.1,.08,.9,.04,{s:!1}),_(Q,y.box,Nn,0,0,.1,.94,.08,.04,{s:!1}),_(Q,y.box,I(11105343),0,-.66,.16,1.22,.2,.28);for(let ye=0;ye<4;ye++){const Pe=-.42+ye*.28;_(Q,y.sph,I([16739179,16767050,16224179,16777215][ye]),Pe,-.5,.22,.075,.075,.075,{s:!1}),_(Q,y.sph,I(5217855),Pe+.07,-.56,.2,.06,.05,.06,{s:!1})}};_(en,y.box,Ci,0,.2,0,5.8,.4,4.6,{rec:!0}),_(en,y.box,$n,0,1.65,0,5.4,2.5,4.2);for(const d of[-1,1])for(const E of[-1,1])_(en,y.box,Nn,d*2.7,1.65,E*2.1,.18,2.5,.18);_(en,y.box,Nn,0,2.86,2.12,5.5,.16,.1),_(en,y.box,Nn,0,1.46,2.16,1.18,1.92,.16);const oe=new et;oe.position.set(-.44,.4,2.25),en.add(oe),_(oe,y.box,Sn,.44,.8,0,.88,1.6,.09),_(oe,y.cyl,Sn,.44,1.6,0,.44,.09,.44,{r:[Math.PI/2,0,0]}),_(oe,y.box,I(9392424),.44,.62,.05,.88,.08,.03,{s:!1}),_(oe,y.box,I(9392424),.44,1.05,.05,.88,.08,.03,{s:!1}),_(oe,y.sph,I(15909198,{rough:.35,metal:.6}),.75,.82,.08,.065,.065,.065,{s:!1}),_(en,y.box,I(13483944),0,.08,2.62,2.1,.16,.9,{rec:!0}),_(en,y.box,I(13000010),0,.17,2.56,1.25,.04,.62,{s:!1}),Ae(en,-1.65,1.95,2.15,1),Ae(en,1.65,1.95,2.15,1),_(en,y.cyl,Nn,.95,.95,2.72,.05,1.6,.05),_(en,y.box,Nn,.82,1.72,2.72,.3,.06,.06,{s:!1}),_(en,y.sph,I(16771496,{emissive:16761418,ei:1.1}),.68,1.58,2.72,.11,.15,.11,{s:!1});const Qe=we(en,6,5,2.9,1.35,-.05,Cs,9324080),rt=new et;en.add(rt),_(rt,y.box,I(12015679),1.7,3.55,-.85,.55,1.6,.55),_(rt,y.box,I(9388591),1.7,4.42,-.85,.7,.16,.7);const st=new et;en.add(st),_(st,y.box,$n,0,3.65,-.05,4.6,1.5,3.5),_(st,y.box,I(15260093),0,2.97,1.86,5,.16,.5);for(const d of[-1,1])_(st,y.box,Nn,d*2.3,3.65,1.7,.16,1.5,.16);for(const d of[-1,1])_(st,y.box,Nn,d*2.3,3.65,-1.8,.16,1.5,.16);_(st,y.box,Nn,0,4.38,1.73,4.7,.14,.1),Ae(st,-1.1,3.76,1.74,.84),Ae(st,1.1,3.76,1.74,.84);const dt=we(st,5.6,4.6,4.48,1.5,-.15,B,10240809);_(st,y.box,I(12015679),1.45,5.12,-.85,.6,1.7,.6),_(st,y.box,I(9388591),1.45,6.04,-.85,.76,.18,.76);const xt=new et;en.add(xt);const Tt=I(15974734,{rough:.35,metal:.6});_(xt,y.box,Tt,0,6.06,-.15,5.2,.1,.14,{s:!1}),_(xt,y.cyl,I(14263866,{rough:.4,metal:.5}),0,6.52,-.15,.035,1,.035,{s:!1}),_(xt,y.cone,Tt,.16,6.86,-.15,.1,.34,.1,{s:!1,r:[0,0,-Math.PI/2]}),_(xt,y.sph,Tt,0,7.04,-.15,.09,.09,.09,{s:!1});for(const d of[-.95,.95])_(xt,y.cyl,Nn,d,1.15,2.72,.06,2.3,.06);for(let d=0;d<6;d++)_(xt,y.box,I(d%2?16774108:14833226),-.92+d*.368,2.46,2.6,.37,.08,1.05,{r:[.33,0,0]});for(let d=0;d<7;d++)_(xt,y.cone,I([16767050,14833226,6538685,16774108,16224179][d%5]),-1.02+d*.34,2.12,3.14,.11,.24,.05,{r:[0,0,Math.PI],s:!1});const Fe=new et;Fe.position.set(60,0,60),Fe.visible=!1,s.add(Fe);const Nt=Be(128,128,d=>{d.fillStyle="#d8b07a",d.fillRect(0,0,128,128);for(let E=0;E<8;E++)for(let P=0;P<2;P++)d.fillStyle=E%2===0?"#deb782":"#cfa46c",d.fillRect(P*64+(E%2?16:0),E*16,62,14),d.strokeStyle="rgba(120,75,35,0.25)",d.strokeRect(P*64+(E%2?16:0),E*16,62,14)},2,2),Wt=Be(128,128,d=>{d.fillStyle="#f6e7c8",d.fillRect(0,0,128,128);for(let E=0;E<220;E++)d.fillStyle="rgba(170,130,80,"+Math.random()*.06+")",d.fillRect(Math.random()*128,Math.random()*128,2,2);d.fillStyle="#e8d3aa",d.fillRect(0,96,128,32),d.fillStyle="#c79a63",d.fillRect(0,94,128,4)},2,1),vn=I(16777215,{map:Nt,rough:1}),hn=I(16777215,{map:Wt,rough:1}),Ut=I(15983298,{rough:1}),yt=I(12155466,{rough:1}),tn=I(9067062,{rough:1});_(Fe,y.box,vn,0,.05,0,6.4,.1,5.4,{s:!1,rec:!0}),_(Fe,y.box,hn,0,1.5,-2.65,6.4,3,.2,{s:!1,rec:!0}),_(Fe,y.box,hn,-3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),_(Fe,y.box,hn,3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),_(Fe,y.box,Ut,-1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),_(Fe,y.box,Ut,1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),_(Fe,y.box,Ut,0,2.45,2.65,1.2,1.1,.2,{s:!1,rec:!0});const Ft=I(10119746,{rough:1});_(Fe,y.box,Ft,0,.18,-2.53,6.1,.18,.06,{s:!1}),_(Fe,y.box,Ft,-3.03,.18,0,.06,.18,5,{s:!1}),_(Fe,y.box,Ft,3.03,.18,0,.06,.18,5,{s:!1}),_(Fe,y.box,Ft,-1.9,.18,2.53,2.4,.18,.06,{s:!1}),_(Fe,y.box,Ft,1.9,.18,2.53,2.4,.18,.06,{s:!1}),_(Fe,y.box,I(14266490,{rough:1}),0,1.02,-2.54,6,.06,.04,{s:!1}),_(Fe,y.box,I(14266490,{rough:1}),-3.04,1.02,0,.04,.06,5,{s:!1}),_(Fe,y.box,I(14266490,{rough:1}),3.04,1.02,0,.04,.06,5,{s:!1}),_(Fe,y.box,I(13208162),1.5,1.55,-2.53,.6,.9,.04,{s:!1}),_(Fe,y.box,I(15918799),1.5,1.55,-2.5,.48,.74,.03,{s:!1}),_(Fe,y.sph,I(15231610),1.5,1.45,-2.47,.1,.1,.03,{s:!1}),_(Fe,y.sph,I(15900853),1.62,1.55,-2.47,.07,.07,.03,{s:!1}),_(Fe,y.box,I(7250506),1.5,1.28,-2.47,.26,.16,.03,{s:!1}),_(Fe,y.box,tn,0,2.95,0,6.6,.18,.22,{s:!1}),_(Fe,y.box,tn,0,2.95,-1.2,6.6,.14,.16,{s:!1}),_(Fe,y.box,tn,0,2.95,1.2,6.6,.14,.16,{s:!1}),_(Fe,y.box,yt,-1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,.35]}),_(Fe,y.box,yt,1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,-.35]}),_(Fe,y.box,I(15984844,{rough:1}),0,3.05,0,6.2,.08,5.2,{s:!1,rec:!0}),_(Fe,y.box,I(11065584,{emissive:13233407,ei:.7,rough:.2,metal:.05}),-3.04,1.7,-.8,.05,.95,.95,{s:!1}),_(Fe,y.box,I(16774863,{emissive:16771240,ei:.25,rough:.4}),-3.01,1.7,-.8,.04,.82,.82,{s:!1}),_(Fe,y.box,tn,-3.02,1.7,-.8,.1,1.08,.1,{s:!1}),_(Fe,y.box,tn,-3.02,1.7,-.8,.1,.1,1.08,{s:!1}),_(Fe,y.box,tn,-3.02,1.7,-1.28,.12,1.08,.1,{s:!1}),_(Fe,y.box,tn,-3.02,1.7,-.32,.12,1.08,.1,{s:!1}),_(Fe,y.box,tn,-3.02,2.2,-.8,.12,.1,1.08,{s:!1}),_(Fe,y.box,tn,-3.02,1.2,-.8,.12,.1,1.08,{s:!1}),_(Fe,y.box,I(11565642,{rough:1}),-2.92,1.14,-.8,.34,.08,1.2,{s:!1,rec:!0});for(const d of[-1,1]){const E=-.8+d*.24;_(Fe,y.box,I(11035962,{rough:.95}),-2.97,1.7,E,.07,.9,.42,{s:!1}),_(Fe,y.box,I(9392685,{rough:1}),-2.93,1.7,E,.02,.78,.06,{s:!1}),_(Fe,y.box,I(9392685,{rough:1}),-2.93,1.95,E,.02,.06,.3,{s:!1}),_(Fe,y.box,I(9392685,{rough:1}),-2.93,1.45,E,.02,.06,.3,{s:!1})}_(Fe,y.box,I(15902648,{rough:1}),-2.9,1.72,-1.23,.06,1,.22,{s:!1}),_(Fe,y.box,I(15902648,{rough:1}),-2.9,1.72,-.37,.06,1,.22,{s:!1}),_(Fe,y.box,I(15239584,{rough:1}),-2.88,2.18,-.8,.08,.12,1.02,{s:!1}),_(Fe,y.box,I(9067062),-.8,1.85,-2.53,1.1,.8,.06,{s:!1}),_(Fe,y.box,I(12575656),-.8,1.85,-2.5,.92,.62,.04,{s:!1}),_(Fe,y.sph,I(16043866),-.95,1.97,-2.47,.12,.12,.03,{s:!1}),_(Fe,y.box,I(7250506),-.65,1.73,-2.47,.35,.22,.03,{s:!1}),_(Fe,y.box,I(8308978),-.8,1.85,-2.48,.86,.28,.02,{s:!1}),_(Fe,y.box,I(10119743),2.5,1.1,-2.45,.9,.08,.35,{s:!1,rec:!0}),_(Fe,y.cyl,I(13204050),2.5,1.26,-2.45,.12,.2,.12,{s:!1}),_(Fe,y.sph,I(6796372),2.5,1.45,-2.45,.18,.16,.18,{s:!1}),_(Fe,y.sph,I(8834146),2.38,1.5,-2.52,.1,.09,.1,{s:!1});const Xn=new lt(y.box,I(13204050,{rough:1}));Xn.position.set(0,.06,2.2),Xn.scale.set(1.2,.04,.7),Xn.receiveShadow=!0,Fe.add(Xn);const Bn=new et;Bn.position.set(0,0,2.56),Fe.add(Bn),_(Bn,y.box,I(8014378,{rough:1}),0,1,0,1.28,2.05,.1,{s:!1}),_(Bn,y.box,I(12086071,{rough:.9}),0,.98,.04,1.05,1.86,.08,{s:!1}),_(Bn,y.box,I(10771248,{rough:.95}),-.24,.98,.09,.08,1.6,.02,{s:!1}),_(Bn,y.box,I(10771248,{rough:.95}),0,.98,.09,.08,1.6,.02,{s:!1}),_(Bn,y.box,I(10771248,{rough:.95}),.24,.98,.09,.08,1.6,.02,{s:!1}),_(Bn,y.box,I(9391914,{rough:1}),0,1.35,.09,.72,.08,.02,{s:!1}),_(Bn,y.box,I(9391914,{rough:1}),0,.62,.09,.72,.08,.02,{s:!1}),_(Bn,y.sph,I(16765802,{rough:.35,metal:.4}),.36,.95,.12,.05,.05,.05,{s:!1});const ge=new tm(16769704,0,12);ge.position.set(0,2.6,0),Fe.add(ge),_(Fe,y.sph,I(16773296,{emissive:16769162,ei:1.2}),0,2.7,0,.18,.12,.18,{s:!1});const ke=new et;ke.position.set(2.1,0,-1.8),Fe.add(ke),_(ke,y.box,I(10512959,{rough:1}),0,.45,0,1.1,.12,.7,{s:!1,rec:!0});for(const d of[-1,1])for(const E of[-1,1])_(ke,y.box,I(8015406,{rough:1}),d*.45,.22,E*.28,.1,.44,.1,{s:!1});_(ke,y.box,I(15194040,{rough:.8}),0,.56,0,.45,.05,.32,{s:!1}),_(ke,y.cyl,I(12105919,{rough:.4,metal:.5}),-.22,.6,.1,.03,.22,.03,{s:!1,r:[.2,0,.5]});const it={},yn={bed:()=>{const d=new et;return d.position.set(-1.9,0,-1.4),Fe.add(d),_(d,y.box,I(9067062),0,.25,0,1.6,.2,2.4,{s:!1,rec:!0}),_(d,y.box,I(15914664),0,.42,.1,1.35,.18,1.9,{s:!1}),_(d,y.box,I(15895712),0,.5,-.45,1.25,.16,.9,{s:!1}),_(d,y.box,I(16774109),0,.58,-.8,.9,.12,.45,{s:!1}),_(d,y.box,I(9067062),0,.75,-1.15,1.7,.9,.12,{s:!1}),d},table:()=>{const d=new et;return d.position.set(.2,0,.1),Fe.add(d),_(d,y.cyl,I(13208150),0,.55,0,.75,.1,.75,{s:!1,rec:!0}),_(d,y.cyl,I(10119743),0,.28,0,.1,.56,.1,{s:!1}),_(d,y.sph,I(16773580),0,.68,0,.18,.12,.18,{s:!1}),_(d,y.sph,I(15899182),.08,.72,.06,.07,.07,.07,{s:!1}),_(d,y.sph,I(8114010),-.05,.72,.1,.07,.07,.07,{s:!1}),d},lamp:()=>{const d=new et;return d.position.set(2.5,0,.9),Fe.add(d),_(d,y.cyl,I(10119743),0,.55,0,.08,1.1,.08,{s:!1}),_(d,y.cyl,I(16773304,{emissive:16765802,ei:1.1,rough:.5}),0,1.2,0,.35,.45,.28,{s:!1}),_(d,y.sph,I(16774863,{emissive:16769162,ei:.8}),0,1.2,0,.16,.2,.16,{s:!1}),d},rug:()=>{const d=new et;return d.position.set(-.2,0,.2),Fe.add(d),_(d,y.cyl,I(15764640,{rough:1}),0,.07,0,1.2,.04,.9,{s:!1,rec:!0}),_(d,y.cyl,I(16774104,{rough:1}),0,.075,0,.75,.04,.55,{s:!1}),d},kitchen:()=>{const d=new et;return d.position.set(-2.2,0,1.3),Fe.add(d),_(d,y.box,I(12093272),0,.45,0,1.4,.9,.7,{s:!1,rec:!0}),_(d,y.box,I(14140068),0,.92,0,1.45,.08,.75,{s:!1}),_(d,y.box,I(10395302),-.35,.98,.05,.35,.04,.28,{s:!1}),_(d,y.cyl,I(8947856),-.35,1.02,.05,.11,.04,.11,{s:!1}),_(d,y.box,I(8018498),.35,.45,.36,.45,.7,.04,{s:!1}),d}},Pi=()=>{for(const d of Object.keys(Ge)){const E=Ge[d],P=!!it[d];E&&!P&&(it[d]=yn[d]()),!E&&P&&(it[d].removeFromParent(),delete it[d])}};Pi();const gn=new et;gn.position.set(-11.2,0,-5.6),s.add(gn),_(gn,y.box,I(15918799,{rough:1}),0,1.1,0,3.6,2.2,3),_(gn,y.box,I(14139285,{rough:1}),0,.1,1.55,1.1,.08,.55,{s:!1}),_(gn,y.box,I(8015663,{rough:1}),0,1,1.52,1.05,1.85,.1,{s:!1}),_(gn,y.box,I(11102527,{rough:.95}),0,.95,1.56,.86,1.65,.08,{s:!1}),_(gn,y.sph,I(16765802,{rough:.4}),.3,.95,1.62,.045,.045,.045,{s:!1}),_(gn,y.box,I(8015663),-1.05,1.25,1.52,.1,.85,.1,{s:!1}),_(gn,y.box,I(8015663),1.05,1.25,1.52,.1,.85,.1,{s:!1}),_(gn,y.box,I(16774064,{emissive:16768901,ei:.9}),1.15,1.35,0,.06,.6,.6,{s:!1}),_(gn,y.box,I(8015663),1.15,1.35,0,.1,.68,.08,{s:!1}),_(gn,y.box,I(8015663),1.15,1.35,0,.1,.08,.68,{s:!1}),_(gn,y.box,I(16774064,{emissive:16768901,ei:.7}),-1.15,1.35,0,.06,.55,.55,{s:!1}),_(gn,y.box,I(8015663),-1.15,1.35,0,.1,.62,.08,{s:!1}),_(gn,y.box,I(8015663),-1.15,1.35,0,.1,.08,.62,{s:!1}),_(gn,y.box,I(5212794,{rough:1}),-.95,2.55,0,2.3,.14,3.5,{s:!1,r:[0,0,.42]}),_(gn,y.box,I(5212794,{rough:1}),.95,2.55,0,2.3,.14,3.5,{s:!1,r:[0,0,-.42]}),_(gn,y.box,I(8015663),0,2.98,0,.14,.14,3.7,{s:!1}),_(gn,y.cyl,I(9067062),1.9,.7,1.2,.06,1.4,.06,{s:!1}),_(gn,y.box,I(16181192),1.9,1.45,1.2,1.2,.7,.08,{s:!1}),_(gn,y.box,I(13208162),1.9,1.45,1.16,1.32,.82,.04,{s:!1}),_(gn,y.cyl,I(14603974),0,3.2,0,.03,.8,.03,{s:!1}),_(gn,y.box,I(16767050,{rough:.8}),.28,3.45,0,.55,.32,.04,{s:!1}),qe.push({x1:-11.2-1.8,x2:-11.2+1.8,z1:-5.6-1.6,z2:-5.6+1.6}),_(s,y.cyl,I(16181192,{rough:1}),-9.4,.03,-3.8,.9,.06,.9,{s:!1}),_(s,y.cyl,I(5212794,{rough:1}),-9.4,.04,-3.8,.72,.06,.72,{s:!1}),_(s,y.cyl,I(9067062),-8.9,.9,-3.3,.06,1.8,.06,{s:!1}),_(s,y.box,I(16773320),-8.9,1.75,-3.3,1.1,.7,.08,{s:!1}),_(s,y.box,I(5212794),-8.9,1.75,-3.34,1.2,.8,.04,{s:!1});const ea=()=>{const d=new et;s.add(d);const E=I(15909775),P=I(5214155),G=I(6968898),te=I(15190378),Q=I(7029800),ye=I(2761504),Pe=[],Ue=[];for(const ne of[-1,1]){const Se=new et;Se.position.set(ne*.1,.45,0),d.add(Se),_(Se,y.box,G,0,-.16,0,.14,.34,.16),_(Se,y.box,Q,0,-.36,.03,.16,.12,.22,{s:!1}),Pe.push(Se)}const He=new et;d.add(He),_(He,y.box,P,0,.68,0,.4,.4,.28),_(He,y.box,G,0,.5,0,.42,.12,.3);for(const ne of[-1,1]){const Se=new et;Se.position.set(ne*.28,.8,0),He.add(Se),_(Se,y.box,P,0,-.11,0,.12,.24,.14),_(Se,y.sph,E,0,-.27,0,.07,.07,.07,{s:!1}),Ue.push(Se)}const Le=new et;Le.position.set(0,.95,0),He.add(Le),_(Le,y.sph,E,0,.1,0,.2,.2,.18),_(Le,y.cyl,te,0,.24,0,.34,.04,.34),_(Le,y.cyl,te,0,.34,0,.18,.16,.18);for(const ne of[-1,1])_(Le,y.sph,ye,ne*.07,.13,.16,.025,.03,.02,{s:!1});return d.visible=!1,{group:d,legs:Pe,arms:Ue,head:Le}},Zs=()=>{for(;aa.length<Jn.length;)aa.push(ea());for(let d=0;d<aa.length;d++)aa[d].group.visible=d<Jn.length},wr=()=>{if(Jn.length>=jr){Rt.error(),zt("Ya tienes el máximo de empleados (2)",1.6);return}if(cn<$r){Rt.error(),Ns=.5,zt(`Te faltan ${$r-cn} 🪙 para contratar`,1.6);return}wi(-$r);const d={x:-8.4+Jn.length*.8,z:-2.8,yaw:0,phase:Math.random()*3,move:0,task:"idle",target:-1,workT:0,wait:ut(.5,1.5),tx:-7.8,tz:-2.4,cd:0};Jn.push(d),Zs(),Qt(new O(d.x,1.8,d.z),"👷 ¡Contratado!","#ffe36e",22),Fn(new O(d.x,1,d.z),[16767050,9425770,16777215],14,3),pa(),Rt.goal(),ti()},oc=he("👷"),Un=[],Js=I(6963750,{rough:1}),Fl=I(16777215,{map:be,rough:1}),ta=[Js,Js,Fl,Js,Js,Js],Gr=I(16773258,{emissive:16767050,ei:.9,rough:.6});for(let d=0;d<3;d++)for(let E=0;E<4;E++){const P=.6+(E-1.5)*1.85,G=1.15+(d-1)*1.85,te=new et;te.position.set(P,0,G),s.add(te);const Q=new lt(y.box,ta);Q.position.set(0,.08,0),Q.scale.set(1.35,.16,1.35),Q.receiveShadow=!0,te.add(Q);const ye=I(11039812);_(te,y.box,ye,0,.09,.71,1.48,.13,.09,{s:!1,rec:!0}),_(te,y.box,ye,0,.09,-.71,1.48,.13,.09,{s:!1,rec:!0}),_(te,y.box,ye,.71,.09,0,.09,.13,1.34,{s:!1,rec:!0}),_(te,y.box,ye,-.71,.09,0,.09,.13,1.34,{s:!1,rec:!0});const Pe=new Cn({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}),Ue=new lt(y.ring,Pe);Ue.rotation.x=-Math.PI/2,Ue.position.y=.19,Ue.visible=!1,te.add(Ue);const He=new Cn({color:4886754,transparent:!0,opacity:.8,depthWrite:!1}),Le=new lt(y.sph,He);Le.scale.set(.1,.15,.1),Le.position.set(0,.25,0),Le&&(Le.visible=!1),te.add(Le);const ne=new et;ne.visible=!1,te.add(ne),_(ne,y.box,Gr,0,.2,.75,1.6,.05,.06,{s:!1}),_(ne,y.box,Gr,0,.2,-.75,1.6,.05,.06,{s:!1}),_(ne,y.box,Gr,.75,.2,0,.06,.05,1.44,{s:!1}),_(ne,y.box,Gr,-.75,.2,0,.06,.05,1.44,{s:!1}),Un.push({x:P,z:G,col:E,row:d,group:te,state:"empty",watered:!1,crop:vs[0],stage:0,t:0,pop:1,cropGroup:null,glow:Ue,glowMat:Pe,waterDrop:Le,sparkleT:ut(.4,1.4),frame:ne})}const Bt=new Map,Qs=(d,E)=>{const P=d+E,G=Bt.get(P);if(G)return G.clone();const te=new et;if(d==="wheat")for(let Q=0;Q<8;Q++){const ye=Q/8*es+Q%2*.3,Pe=Q===0?0:.34+Q%3*.07,Ue=Math.cos(ye)*Pe,He=Math.sin(ye)*Pe,Le=E===0?.18:E===1?.42:.64;_(te,y.cyl,I(E===2?14659131:E===0?9425770:6271050),Ue,Le/2,He,.026,Le,.026,{s:!1}),E>=1&&_(te,y.cone,I(E===2?15581519:7322965),Ue+.07,Le*.55,He,.04,.2,.04,{s:!1,r:[0,0,-.7]}),E===2&&_(te,y.sph,I(15779407),Ue,Le+.05,He,.06,.13,.06,{s:!1})}else if(d==="carrot"){const Q=E===0?3:E===1?5:7,ye=E===0?.15:E===1?.3:.44;for(let Pe=0;Pe<Q;Pe++){const Ue=Pe/Q*es+.4,He=Pe===0?0:.08;_(te,y.cone,I(E===2?4168252:E===1?6008906:9425770),Math.cos(Ue)*He,ye/2,Math.sin(Ue)*He,.055,ye,.055,{s:!1,r:[Math.sin(Ue)*.5,0,-Math.cos(Ue)*.5]})}E===2&&_(te,y.sph,I(15764014),0,.07,0,.14,.11,.14,{s:!1})}else if(d==="pumpkin")if(E===0)_(te,y.sph,I(7317578),0,.08,0,.2,.08,.2,{s:!1}),_(te,y.cone,I(8370768),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,-.25]}),_(te,y.cone,I(6989891),.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,.6,-.6]});else if(E===1){_(te,y.sph,I(7250506),0,.14,0,.38,.16,.38,{s:!1});for(let Q=0;Q<5;Q++){const ye=Q/5*Math.PI*2;_(te,y.sph,I(15374895),Math.cos(ye)*.1,.28,Math.sin(ye)*.1,.16,.16,.16,{s:!1})}_(te,y.sph,I(15904069),0,.32,0,.16,.14,.16,{s:!1}),_(te,y.cyl,I(8032058),0,.48,0,.035,.14,.035,{s:!1,r:[.08,0,.05]})}else{for(let Q=0;Q<8;Q++){const ye=Q/8*Math.PI*2,Pe=Q%2===0?15763997:15105302;_(te,y.sph,I(Pe),Math.cos(ye)*.16,.33,Math.sin(ye)*.16,.2,.28,.2,{s:!1})}_(te,y.sph,I(16095786),0,.36,0,.2,.24,.2,{s:!1}),_(te,y.sph,I(14249746),0,.18,0,.28,.1,.28,{s:!1}),_(te,y.cyl,I(7309881),0,.66,0,.055,.2,.05,{s:!1,r:[.12,0,.1]}),_(te,y.cyl,I(8033858),.02,.74,.01,.04,.1,.04,{s:!1,r:[.25,.2,.25]}),_(te,y.sph,I(7646534),.2,.16,.18,.18,.04,.14,{s:!1,r:[.1,.7,0]}),_(te,y.sph,I(6789694),-.24,.14,-.12,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]}),_(te,y.cyl,I(8038474),.1,.1,.22,.015,.22,.015,{s:!1,r:[1.2,.4,.2]})}else if(d==="melon")if(E===0)_(te,y.sph,I(7317578),0,.08,0,.2,.08,.2,{s:!1}),_(te,y.cone,I(8370768),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,.25]}),_(te,y.cone,I(6989891),-.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,-.6,.6]});else if(E===1){_(te,y.sph,I(7250506),0,.14,0,.38,.16,.38,{s:!1}),_(te,y.sph,I(8832095),0,.3,0,.24,.2,.3,{s:!1}),_(te,y.sph,I(7319115),.08,.32,.05,.2,.18,.24,{s:!1});for(let Q=0;Q<3;Q++){const ye=Q/3*Math.PI*2;_(te,y.box,I(5214008),Math.cos(ye)*.1,.31,Math.sin(ye)*.12,.03,.28,.18,{s:!1,r:[0,-ye,0]})}}else{_(te,y.sph,I(6267462),0,.3,0,.46,.3,.56,{s:!1}),_(te,y.sph,I(7649368),.08,.31,.06,.36,.27,.44,{s:!1}),_(te,y.sph,I(5213756),-.1,.28,-.06,.3,.24,.4,{s:!1});for(let Q=0;Q<6;Q++){const ye=Q/6*Math.PI*2;_(te,y.box,I(3108650),Math.cos(ye)*.2,.3,Math.sin(ye)*.26,.05,.46,.36,{s:!1,r:[0,-ye,0]})}_(te,y.sph,I(14543016),0,.12,.34,.16,.08,.12,{s:!1}),_(te,y.cyl,I(7309881),0,.58,-.05,.04,.14,.04,{s:!1,r:[-.2,0,.1]}),_(te,y.sph,I(7646534),.24,.14,.2,.18,.04,.14,{s:!1,r:[.1,.7,0]}),_(te,y.sph,I(6789694),-.26,.13,-.16,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]})}else{const Q=E===1?.19:.24;if(E===0)for(let ye=0;ye<3;ye++){const Pe=ye*2.1;_(te,y.sph,I(9425770),Math.cos(Pe)*.09,.07,Math.sin(Pe)*.09,.07,.06,.07,{s:!1})}else{for(let ye=0;ye<4;ye++){const Pe=ye*1.57+.5;_(te,y.puff,I(4165436),Math.cos(Pe)*.2,.13,Math.sin(Pe)*.2,Q,Q*.72,Q,{s:!1})}_(te,y.puff,I(5087302),0,.17,0,Q,Q*.7,Q,{s:!1});for(let ye=0;ye<3;ye++){const Pe=ye*2.1+1;_(te,y.sph,I(16777215),Math.cos(Pe)*.3,.3,Math.sin(Pe)*.3,.045,.04,.045,{s:!1})}if(E===2)for(let ye=0;ye<6;ye++){const Pe=ye*1.05;_(te,y.sph,I(14826299),Math.cos(Pe)*.27,.17,Math.sin(Pe)*.27,.08,.085,.08,{s:!1})}}}return Bt.set(P,te),te.clone()},as=(d,E)=>{d.cropGroup&&d.cropGroup.removeFromParent();const P=Qs(d.crop.id,E);P.position.set(0,.16,0),P.scale.setScalar(.01),d.group.add(P),d.cropGroup=P,d.pop=0},mi=new et;mi.position.set(4.85,0,-1.35),s.add(mi),_(mi,y.cyl,I(10119743),0,.95,0,.07,1.9,.07),_(mi,y.box,I(10119743),0,1.35,0,1.25,.08,.08),_(mi,y.box,I(14046783),0,1.18,.02,.62,.5,.26),_(mi,y.box,I(4156853),0,1.2,.03,.14,.48,.27,{s:!1}),_(mi,y.sph,I(14858359),0,1.64,0,.22,.23,.22),_(mi,y.cyl,I(15780186),0,1.84,0,.38,.04,.38),_(mi,y.cone,I(15780186),0,1.98,0,.22,.28,.22);for(const d of[-1,1])_(mi,y.cone,I(15780186),d*.66,1.3,0,.08,.24,.08,{r:[0,0,d*Math.PI/2],s:!1}),_(mi,y.sph,I(2761504),d*.07,1.67,.2,.026,.03,.02,{s:!1});Me.push({x:4.85,z:-1.35,r:.3});const Li=[{id:0,name:"Corral principal",x1:6.4,x2:12.6,z1:-3.3,z2:4,gateX:9.6,gateZ:4.2,cost:0,built:!0},{id:1,name:"Corral norte",x1:6.4,x2:12.6,z1:-8.8,z2:-4.2,gateX:9.5,gateZ:-4,cost:80,built:!1},{id:2,name:"Corral oeste",x1:-1.5,x2:4.5,z1:-8.8,z2:-4.8,gateX:1.5,gateZ:-4.6,cost:120,built:!1}],Ps=d=>Li.find(E=>E.id===d)??Li[0],ac=d=>En.filter(E=>E.penId===d),cc=d=>d===0?10:6;let lc=()=>{};const uc=I(11565637),Ih=I(13209430),na=(d,E,P,G)=>{const te=Math.hypot(P-d,G-E),Q=Math.max(1,Math.round(te/1.15));for(let He=0;He<=Q;He++){const Le=He/Q;_(s,y.box,uc,d+(P-d)*Le,.5,E+(G-E)*Le,.17,1,.17)}const ye=(d+P)/2,Pe=(E+G)/2,Ue=Math.atan2(P-d,G-E);for(const He of[.38,.74])_(s,y.box,Ih,ye,He,Pe,.09,.12,te,{r:[0,Ue,0]})};na(6.4,-3.3,12.6,-3.3),na(12.6,-3.3,12.6,4),na(6.4,-3.3,6.4,4),na(6.4,4,8.6,4),na(10.6,4,12.6,4);for(const d of[8.6,10.6])_(s,y.box,I(10119224),d,.72,4,.24,1.44,.24),_(s,y.sph,uc,d,1.52,4,.17,.13,.17,{s:!1});qe.push({x1:6.8,x2:8.65,z1:-2.95,z2:-1.35},{x1:10.95,x2:12.05,z1:-2.9,z2:-2},{x1:6.95,x2:8.55,z1:2.3,z2:3});const Dh=new Map,xm=d=>{if(Dh.has(d.id))return;const E=new et;s.add(E),Dh.set(d.id,E);const P=(Q,ye,Pe,Ue)=>{const He=Math.hypot(Pe-Q,Ue-ye),Le=Math.max(1,Math.round(He/1.15));for(let nt=0;nt<=Le;nt++){const at=nt/Le;_(E,y.box,uc,Q+(Pe-Q)*at,.5,ye+(Ue-ye)*at,.17,1,.17)}const ne=(Q+Pe)/2,Se=(ye+Ue)/2,$e=Math.atan2(Pe-Q,Ue-ye);for(const nt of[.38,.74])_(E,y.box,Ih,ne,nt,Se,.09,.12,He,{r:[0,$e,0]})};P(d.x1,d.z1,d.x2,d.z1),P(d.x2,d.z1,d.x2,d.z2),P(d.x1,d.z1,d.x1,d.z2);const G=d.gateX-1,te=d.gateX+1;P(d.x1,d.z2,G,d.z2),P(te,d.z2,d.x2,d.z2);for(const Q of[G,te])_(E,y.box,I(10119224),Q,.72,d.z2,.24,1.44,.24),_(E,y.sph,uc,Q,1.52,d.z2,.17,.13,.17,{s:!1});_(E,y.cyl,I(9067062),d.gateX+1.8,.5,d.z2+.25,.05,1,.05,{s:!1}),_(E,y.box,I(16181192),d.gateX+1.8,1,d.z2+.25,.9,.5,.06,{s:!1}),_(E,y.box,I(13208162),d.gateX+1.8,1,d.z2+.22,1,.6,.04,{s:!1}),qe.push({x1:d.x1-.1,x2:d.x1+.1,z1:d.z1,z2:d.z2}),qe.push({x1:d.x2-.1,x2:d.x2+.1,z1:d.z1,z2:d.z2}),qe.push({x1:d.x1,x2:d.x2,z1:d.z1-.1,z2:d.z1+.1}),qe.push({x1:d.x1,x2:d.gateX-1,z1:d.z2-.1,z2:d.z2+.1}),qe.push({x1:d.gateX+1,x2:d.x2,z1:d.z2-.1,z2:d.z2+.1})},vm=()=>{for(const d of Li)d.built&&d.id!==0&&xm(d)},kl=new Map,ym=d=>{if(kl.has(d.id)||d.built||d.id===0)return;const E=new et;E.position.set(d.gateX,0,d.z2+.3),s.add(E),kl.set(d.id,E),_(E,y.cyl,I(9067062),0,.6,0,.06,1.2,.06,{s:!1}),_(E,y.box,I(16773320),0,1.2,0,1.1,.65,.08,{s:!1}),_(E,y.box,I(13208162),0,1.2,-.04,1.2,.75,.04,{s:!1})};for(const d of Li)ym(d);lc=()=>{vm();for(const d of Li){const E=kl.get(d.id);E&&(E.visible=!d.built)}},lc();const er=new et;er.position.set(7.7,0,-2.15),s.add(er),_(er,y.box,I(13587264),0,.62,0,1.9,1.24,1.55),_(er,y.box,I(16247504),0,1.34,0,2.2,.12,1.95,{r:[.16,0,0]}),_(er,y.box,I(7028516),0,.4,.79,.5,.62,.06,{s:!1}),_(er,y.box,I(16767095,{emissive:16758346,ei:.5}),0,1.02,.78,.32,.26,.05,{s:!1}),_(er,y.box,I(16774108),0,1.24,.78,.36,.06,.06,{s:!1}),_(er,y.box,I(16774108),0,1.02,.8,.06,.26,.05,{s:!1});const fc=I(15253850,{rough:1});_(s,y.cyl,fc,11.5,.5,-2.45,.5,.95,.5,{r:[Math.PI/2,0,0]}),_(s,y.cyl,fc,11.42,1.4,-2.45,.46,.9,.46,{r:[Math.PI/2,0,.15]});const cs=new et;cs.position.set(7.75,0,2.65),s.add(cs);const ia=I(10119743);for(const d of[-.6,.6])_(cs,y.box,I(9067060),d,.18,0,.12,.36,.5);_(cs,y.box,ia,0,.36,0,1.55,.14,.62),_(cs,y.box,ia,0,.52,.28,1.55,.3,.07),_(cs,y.box,ia,0,.52,-.28,1.55,.3,.07),_(cs,y.box,ia,.76,.52,0,.07,.3,.56),_(cs,y.box,ia,-.76,.52,0,.07,.3,.56),_(cs,y.box,I(7030054),0,.43,0,1.42,.06,.5,{s:!1});const Sr=new et;Sr.position.set(0,.48,0),cs.add(Sr),_(Sr,y.sph,fc,-.35,.04,0,.32,.18,.24,{s:!1}),_(Sr,y.sph,fc,.12,.06,.04,.36,.2,.26,{s:!1}),_(Sr,y.sph,I(14266442),.5,.04,-.03,.28,.16,.22,{s:!1});const gi=new et;gi.position.set(-2.6,0,-5.5),s.add(gi);const zl=Be(128,128,d=>{d.fillStyle="#9a6a45",d.fillRect(0,0,128,128);for(let E=0;E<128;E+=16)d.fillStyle="rgba(70,40,20,0.18)",d.fillRect(0,E,128,2);for(let E=0;E<128;E+=18)d.fillStyle="rgba(55,30,15,0.22)",d.fillRect(E,0,3,128);for(let E=0;E<220;E++)d.fillStyle="rgba(255,220,170,"+Math.random()*.08+")",d.fillRect(Math.random()*128,Math.random()*128,2,2)},2,1);_(gi,y.cyl,I(11565648,{rough:.95,map:zl}),0,.45,0,.42,.9,.42),_(gi,y.cyl,I(6242084,{rough:.9}),0,.12,0,.45,.06,.45,{s:!1}),_(gi,y.cyl,I(6242084,{rough:.9}),0,.45,0,.45,.06,.45,{s:!1}),_(gi,y.cyl,I(6242084,{rough:.9}),0,.78,0,.45,.06,.45,{s:!1}),_(gi,y.cyl,I(4086378,{rough:.5,metal:.2}),0,.86,0,.36,.05,.36,{s:!1});const Nh=_(gi,y.cyl,I(4892632,{rough:.2,metal:.1,emissive:1924998,ei:.25}),0,.48,0,.34,.66,.34,{s:!1});_(gi,y.box,I(3100511),.46,.55,0,.06,.72,.18,{s:!1});const Uh=_(gi,y.box,I(8378367,{emissive:5227519,ei:.6}),.47,.22,0,.05,.06,.14,{s:!1});_(gi,y.cyl,I(10134440,{rough:.3,metal:.6}),.46,.28,.12,.05,.18,.05,{s:!1,r:[0,0,Math.PI/2]}),_(gi,y.sph,I(10134440,{rough:.3,metal:.6}),.58,.28,.12,.04,.04,.04,{s:!1}),_(gi,y.box,I(9067062,{rough:.95,map:zl}),0,1.05,-.25,.08,.5,.08,{s:!1,r:[.35,0,0]}),_(gi,y.box,I(10119749,{rough:.95,map:zl}),0,1.28,-.45,.78,.06,.58,{s:!1,r:[.35,0,0]}),qe.push({x1:-3.05,x2:-2.15,z1:-5.95,z2:-5.05});const Fh=he("💧");_(s,y.box,I(10189399,{rough:1}),-11.8,.025,-.5,2.6,.05,16,{s:!1,rec:!0}),_(s,y.box,I(11569762,{rough:1}),-11.8,.03,-.5,2,.05,15.5,{s:!1,rec:!0});for(let d=-7.8;d<=6.8;d+=1.4)_(s,y.box,I(9070664,{rough:1}),-11.8,.035,d,.5,.02,.25,{s:!1});const In=new et;In.position.set(-11.7,0,3),In.rotation.y=Math.PI,s.add(In);const kh=I(13191738,{rough:.7}),hc=I(6961706,{rough:.8}),_m=I(14145490,{rough:.35,metal:.3}),Ol=I(12576511,{rough:.1,metal:.2,emissive:8374271,ei:.15});_(In,y.box,I(9067066,{rough:.9}),0,.72,-.9,1.8,.16,2.2),_(In,y.box,hc,0,1.05,-1.95,1.8,.7,.1),_(In,y.box,hc,-.86,1.05,-.9,.08,.7,2.1),_(In,y.box,hc,.86,1.05,-.9,.08,.7,2.1),_(In,y.box,hc,0,1.05,.15,1.8,.7,.1),_(In,y.box,kh,0,.95,.95,1.7,1.1,1.3),_(In,y.box,kh,0,1.55,.75,1.62,.55,1),_(In,y.box,Ol,0,1.58,1.18,1.35,.42,.08,{s:!1}),_(In,y.box,Ol,-.82,1.55,.72,.06,.38,.7,{s:!1}),_(In,y.box,Ol,.82,1.55,.72,.06,.38,.7,{s:!1}),_(In,y.box,_m,0,.58,1.62,1.75,.22,.12),_(In,y.box,I(16773800,{emissive:16773280,ei:.8}),-.6,.62,1.69,.28,.16,.06,{s:!1}),_(In,y.box,I(16773800,{emissive:16773280,ei:.8}),.6,.62,1.69,.28,.16,.06,{s:!1}),_(In,y.box,I(16738906,{emissive:16730682,ei:.5}),-.65,.78,-1.98,.25,.12,.05,{s:!1}),_(In,y.box,I(16738906,{emissive:16730682,ei:.5}),.65,.78,-1.98,.25,.12,.05,{s:!1});for(const d of[-1,1])for(const E of[1.05,-1.35])_(In,y.cyl,I(3092271,{rough:.9}),d*.92,.34,E,.34,.22,.34,{r:[0,0,Math.PI/2],s:!1}),_(In,y.cyl,I(12434872,{rough:.4,metal:.4}),d*.93,.34,E,.16,.24,.16,{r:[0,0,Math.PI/2],s:!1});const Bl=new et;Bl.position.set(0,.82,-.85),In.add(Bl);const Hl=[],zh=[15909198,15895115,15231594,10474346,8376486];for(let d=0;d<10;d++){const E=Math.floor(d/5),P=d%5,G=new lt(y.box,I(zh[d%zh.length],{rough:.9}));G.position.set(-.56+P*.28,E*.28,-.35+E*.25),G.scale.set(.24,.22,.24),G.castShadow=!0,G.visible=!1,Bl.add(G),Hl.push(G)}const Vl=()=>{const d=Xt.wheat+Xt.carrot+Xt.berry+Xt.pumpkin+Xt.melon;for(let E=0;E<Hl.length;E++)Hl[E].visible=E<Math.min(10,d)},Oh=he("🚚");_(s,y.cyl,I(9067062),-10.6,.7,1.2,.06,1.4,.06,{s:!1}),_(s,y.box,I(16181192),-10.6,1.45,1.2,1.2,.7,.08,{s:!1}),_(s,y.box,I(13208162),-10.6,1.45,1.16,1.32,.82,.04,{s:!1});const bm=(()=>{const d=document.createElement("canvas");d.width=256,d.height=128;const E=d.getContext("2d");E.fillStyle="#f6e7c8",E.fillRect(0,0,256,128),E.strokeStyle="#c98a62",E.lineWidth=10,E.strokeRect(8,8,240,112),E.fillStyle="#7a4a2a",E.font="bold 52px Georgia, serif",E.textAlign="center",E.textBaseline="middle",E.fillText("VENTA",128,52),E.fillStyle="#8a6a45",E.font="24px Georgia, serif",E.fillText("frutas y verduras",128,92);const P=new vl(d);return P.colorSpace=Tn,P})(),dc=new lt(y.plane,I(16777215,{map:bm,rough:.9}));dc.position.set(-10.56,1.45,1.2),dc.rotation.y=Math.PI/2,dc.scale.set(1.15,.62,1),s.add(dc),_(s,y.box,I(13146722,{rough:.95}),-10.2,.22,4.6,.5,.44,.5,{s:!1}),_(s,y.box,I(12093266,{rough:.95}),-10.2,.58,4.6,.42,.34,.42,{s:!1,r:[0,.2,0]}),_(s,y.box,I(13806194,{rough:.95}),-9.7,.18,5.1,.4,.36,.4,{s:!1,r:[0,-.15,0]});const ji=new et;ji.position.set(5.2,0,.8),ji.rotation.y=-.5,s.add(ji),_(ji,y.box,I(10512959),0,.42,0,.9,.18,.55),_(ji,y.box,I(9263669),0,.58,-.24,.9,.22,.08),_(ji,y.box,I(9263669),0,.58,.24,.9,.22,.08),_(ji,y.box,I(9263669),-.42,.58,0,.08,.22,.48),_(ji,y.cyl,I(5916210),0,.52,.55,.04,.7,.04,{r:[Math.PI/2,0,0]}),_(ji,y.cyl,I(8020800),0,.52,.88,.06,.12,.06,{r:[Math.PI/2,0,0]});for(const d of[-1,1])_(ji,y.cyl,I(4143669),d*.46,.2,0,.2,.1,.2,{r:[0,0,Math.PI/2],s:!1});for(const d of[-1,1])_(ji,y.cyl,I(12101770),d*.47,.2,0,.08,.12,.08,{r:[0,0,Math.PI/2],s:!1});Me.push({x:5.2,z:.8,r:.55}),qe.push({x1:-12.7,x2:-10.8,z1:1.1,z2:4.9});const Wr="./art/",Mm={farmer:Wr+"farmer/3d_6425731ed8c348b1a37e40ff_1784360151678.glb",cow:Wr+"cow/3d_785ef7a3f6864fe59fa465c7_1789083132834.glb",sheep:Wr+"sheep/3d_834b965170e44da398486680_1788121692057.glb",chicken:Wr+"chicken/3d_1782483095223.glb",dog:Wr+"dog/3d_599da9af7cbc49bfb71a2998_1794272035206.glb",pig:Wr+"pig/3d_1781346002611.glb"},sa={farmer:{h:1.78},cow:{len:2.15,trimY:-.38},sheep:{h:1.1},chicken:{h:.78},dog:{h:.95},pig:{h:.82}},wm=new cm,Bh=new Map,Gl=d=>{let E=Bh.get(d);return E||(E=wm.loadAsync(Mm[d]).then(P=>P.scene).catch(P=>(console.warn("[farm] no se pudo cargar",d,P),null)),Bh.set(d,E)),E},Wl=(d,E)=>{if(d.traverse(Pe=>{Pe.isMesh&&(Pe.castShadow=!0,Pe.receiveShadow=!0)}),E.trimY!==void 0){const Pe=E.trimY;d.traverse(Ue=>{const He=Ue;if(!He.isMesh)return;const Le=He.geometry.getAttribute("position"),ne=He.geometry.getIndex();if(!Le||!ne)return;const Se=[];for(let $e=0;$e<ne.count;$e+=3){const nt=ne.getX($e),at=ne.getX($e+1),ft=ne.getX($e+2);Le.getY(nt)<Pe&&Le.getY(at)<Pe&&Le.getY(ft)<Pe||Se.push(nt,at,ft)}He.geometry.setIndex(Se),He.geometry.computeBoundingBox(),He.geometry.computeBoundingSphere()})}const P=new et;P.add(d),d.rotation.set(E.rotX??0,E.yaw??0,0),P.updateMatrixWorld(!0);let G=new zn().setFromObject(P);const te=G.getSize(new O),Q=E.h?E.h/te.y:E.len?E.len/te.z:E.w?E.w/te.x:1;d.scale.setScalar(Q),P.updateMatrixWorld(!0),G=new zn().setFromObject(P);const ye=G.getCenter(new O);return d.position.x-=ye.x,d.position.z-=ye.z,d.position.y-=G.min.y,P},Xl=(d,E)=>Wl(d.clone(!0),E),Hh=(d,E)=>{const P=new on;for(const G of Object.keys(d.attributes))P.setAttribute(G,d.getAttribute(G));return P.setIndex(E),P.computeBoundingBox(),P.computeBoundingSphere(),P},Sm=d=>{const E=vt=>{if(vt.isMesh)return vt;for(const mt of vt.children){const Ht=E(mt);if(Ht)return Ht}return null},P=E(d);if(!P)return null;const G=P.geometry,te=G.getAttribute("position"),Q=G.getIndex();if(!te||!Q)return null;const ye=[[],[],[],[],[],[]];for(let vt=0;vt<Q.count;vt+=3){const mt=Q.getX(vt),Ht=Q.getX(vt+1),bn=Q.getX(vt+2),Lt=(te.getX(mt)+te.getX(Ht)+te.getX(bn))/3,qn=(te.getY(mt)+te.getY(Ht)+te.getY(bn))/3;let F=0;qn>.335?F=1:Math.abs(Lt)>.29&&qn>-.2&&qn<.35?F=Lt>0?2:3:qn<-.44&&(F=Lt>=0?4:5),ye[F].push(mt,Ht,bn)}const Pe=P.material,Ue=new et,He=new et;He.position.set(0,-.44,0),Ue.add(He);const Le=new lt(Hh(G,ye[0]),Pe);Le.position.set(0,.44,0),He.add(Le);const ne=(vt,mt,Ht,bn)=>{const Lt=new et;Lt.position.set(mt,Ht+.44,bn);const qn=new lt(Hh(G,vt),Pe);return qn.position.set(-mt,-(Ht+.44),-bn),Lt.add(qn),He.add(Lt),Lt},Se=ne(ye[1],0,.335,0),$e=ne(ye[2],.29,.115,0),nt=ne(ye[3],-.29,.115,0),at=ne(ye[4],.115,-.44,0),ft=ne(ye[5],-.115,-.44,0);return $e.rotation.z=-1.2,nt.rotation.z=1.2,{root:Ue,rig:{hips:He,head:Se,armL:$e,armR:nt,legL:at,legR:ft}}},Em=d=>{const E=Se=>{if(Se.isMesh)return Se;for(const $e of Se.children){const nt=E($e);if(nt)return nt}return null},P=E(d);if(!P)return null;const G=P.geometry,te=G.getAttribute("position"),Q=G.getIndex();if(!te||!Q)return null;const ye=[[],[],[],[],[]];for(let Se=0;Se<Q.count;Se+=3){const $e=Q.getX(Se),nt=Q.getX(Se+1),at=Q.getX(Se+2),ft=te.getY($e),vt=te.getY(nt),mt=te.getY(at);if(ft<-.38&&vt<-.38&&mt<-.38)continue;const Ht=(te.getX($e)+te.getX(nt)+te.getX(at))/3,bn=(ft+vt+mt)/3,Lt=(te.getZ($e)+te.getZ(nt)+te.getZ(at))/3;let qn=0;bn<-.17&&Lt>.055&&Lt<.34?qn=Ht<0?1:2:bn<-.2&&Lt<-.235&&Lt>-.46&&(qn=Ht<0?3:4),ye[qn].push($e,nt,at)}const Pe=Se=>{const $e=new on;for(const nt of Object.keys(G.attributes))$e.setAttribute(nt,G.getAttribute(nt));return $e.setIndex(Se),$e.computeBoundingBox(),$e.computeBoundingSphere(),$e},Ue=P.material,He=new et;He.add(new lt(Pe(ye[0]),Ue));const Le=[],ne=new O;for(let Se=1;Se<=4;Se++){const $e=new zn;for(const vt of ye[Se])$e.expandByPoint(ne.fromBufferAttribute(te,vt));const nt=$e.getCenter(new O),at=new et;at.position.set(nt.x,-.11,nt.z);const ft=new lt(Pe(ye[Se]),Ue);ft.position.set(-at.position.x,-at.position.y,-at.position.z),at.add(ft),He.add(at),Le.push(at)}return{root:He,legs:Le}},pc=d=>{Gl(d.kind).then(E=>{if(!E||da)return;let P=null;if(d.kind==="cow"){const G=Em(E);G&&(P=Wl(G.root,{len:sa.cow.len}),d.legs=G.legs)}P||(P=Xl(E,sa[d.kind]));for(const G of d.group.children)G.visible=!1;d.group.add(P),d.glb=P})},En=[],mc=(d,E,P,G,te=0,Q=!1,ye=1,Pe=ut(20,40))=>{const Ue=new et,He=I(16775920),Le=I(15787216),ne=I(14698554),Se=I(15899182),$e=I(2761504);_(Ue,y.sph,He,0,.3,0,.2,.2,.26);for(const ft of[-1,1])_(Ue,y.sph,Le,ft*.17,.31,-.02,.07,.11,.14,{s:!1});for(let ft=0;ft<3;ft++)_(Ue,y.cone,ft===1?Le:He,(ft-1)*.06,.46,-.22,.06,.24,.06,{s:!1,r:[-.6+ft*.1,0,(ft-1)*.35]});const nt=new et;nt.position.set(0,.46,.15),Ue.add(nt),_(nt,y.sph,He,0,.06,.04,.13,.13,.13),_(nt,y.sph,ne,0,.19,.02,.055,.07,.09,{s:!1}),_(nt,y.sph,ne,0,-.04,.1,.035,.055,.035,{s:!1}),_(nt,y.cone,Se,0,.04,.19,.045,.11,.045,{s:!1,r:[Math.PI/2,0,0]});for(const ft of[-1,1])_(nt,y.sph,$e,ft*.085,.09,.085,.024,.024,.024,{s:!1});for(const ft of[-1,1])_(Ue,y.cyl,Se,ft*.07,.08,.02,.018,.16,.018,{s:!1});Ue.position.set(d,0,E),s.add(Ue);const at={kind:"chicken",group:Ue,glb:null,legs:null,gait:0,head:nt,tail:null,fluff:null,x:d,z:E,yaw:ut(0,es),tx:d,tz:E,hasTarget:!1,wait:ut(.4,1.8),phase:ut(0,5),speed:1.15,timer:P,slot:G,eat:0,bubble:null,penId:te,baby:Q,grow:ye,breedCd:Pe};return En.push(at),pc(at),at},ql=(d,E,P,G,te=0,Q=!1,ye=1,Pe=ut(25,45))=>{const Ue=new et,He=I(16249315,{rough:1,flat:!0}),Le=I(4207919),ne=I(15781311,{rough:1}),Se=I(1906452);_(Ue,y.sph,ne,0,.5,0,.24,.2,.3,{s:!1});const $e=new et;Ue.add($e),_($e,y.puff,He,0,.55,0,.34,.3,.42),_($e,y.puff,He,.2,.58,.1,.2,.2,.24,{s:!1}),_($e,y.puff,He,-.2,.58,.08,.2,.2,.24,{s:!1}),_($e,y.puff,He,.16,.6,-.2,.2,.2,.22,{s:!1}),_($e,y.puff,He,-.16,.62,-.2,.2,.2,.22,{s:!1}),_($e,y.puff,He,0,.78,-.02,.22,.18,.26,{s:!1});const nt=new et;nt.position.set(0,.64,.38),Ue.add(nt),_(nt,y.sph,Le,0,0,.05,.15,.16,.17),_(nt,y.puff,He,0,.14,0,.11,.09,.11,{s:!1});for(const ft of[-1,1])_(nt,y.sph,Le,ft*.16,.03,0,.07,.04,.05,{s:!1,r:[0,0,ft*.5]}),_(nt,y.sph,I(16777215),ft*.07,.04,.2,.028,.032,.02,{s:!1}),_(nt,y.sph,Se,ft*.07,.04,.215,.016,.02,.012,{s:!1});for(const ft of[-1,1])for(const vt of[-1,1])_(Ue,y.cyl,Le,ft*.15,.15,vt*.2,.055,.3,.055,{s:!1});Ue.position.set(d,0,E),s.add(Ue);const at={kind:"sheep",group:Ue,glb:null,legs:null,gait:0,head:nt,tail:null,fluff:$e,x:d,z:E,yaw:ut(0,es),tx:d,tz:E,hasTarget:!1,wait:ut(.6,2),phase:ut(0,5),speed:.85,timer:P,slot:G,eat:0,bubble:he("🧶"),penId:te,baby:Q,grow:ye,breedCd:Pe};return En.push(at),pc(at),at},Vh=(d,E,P,G,te=0,Q=!1,ye=1,Pe=ut(30,55))=>{const Ue=new et,He=I(16775150),Le=I(3814192),ne=I(15972022),Se=I(15918018),$e=I(2301210);_(Ue,y.sph,He,0,.84,0,.42,.36,.62),_(Ue,y.sph,Le,.34,.98,.12,.1,.2,.26,{s:!1}),_(Ue,y.sph,Le,-.36,.78,-.18,.08,.2,.24,{s:!1}),_(Ue,y.sph,Le,.1,1.17,-.22,.2,.06,.26,{s:!1});for(const vt of[-1,1])for(const mt of[-1,1])_(Ue,y.cyl,He,vt*.24,.26,mt*.4,.09,.52,.09),_(Ue,y.cyl,Le,vt*.24,.055,mt*.4,.095,.11,.095,{s:!1});const nt=new et;nt.position.set(0,1.02,.56),Ue.add(nt),_(nt,y.box,He,0,.12,.14,.32,.3,.34),_(nt,y.box,ne,0,0,.36,.3,.19,.18);for(const vt of[-1,1])_(nt,y.sph,$e,vt*.068,.03,.455,.024,.03,.02,{s:!1}),_(nt,y.sph,$e,vt*.13,.18,.31,.03,.035,.03,{s:!1}),_(nt,y.sph,He,vt*.2,.22,.08,.12,.05,.08,{s:!1,r:[0,0,vt*.35]}),_(nt,y.cone,Se,vt*.1,.33,.1,.045,.16,.045,{s:!1,r:[0,0,-vt*.35]});const at=new et;at.position.set(0,.9,-.58),Ue.add(at),_(at,y.cyl,He,0,-.22,0,.03,.46,.03,{s:!1}),_(at,y.sph,Le,0,-.46,0,.06,.09,.06,{s:!1}),Ue.position.set(d,0,E),s.add(Ue);const ft={kind:"cow",group:Ue,glb:null,legs:null,gait:0,head:nt,tail:at,fluff:null,x:d,z:E,yaw:ut(0,es),tx:d,tz:E,hasTarget:!1,wait:ut(.5,1.8),phase:ut(0,5),speed:.85,timer:P,slot:G,eat:0,bubble:he("🥛"),penId:te,baby:Q,grow:ye,breedCd:Pe};return En.push(ft),pc(ft),ft},Gh=(d,E,P,G,te=0,Q=!1,ye=1,Pe=ut(25,45))=>{const Ue=new et,He=I(16033720),Le=I(14713755),ne=I(2761504);_(Ue,y.sph,He,0,.42,0,.3,.28,.44);for(const nt of[-1,1])for(const at of[-1,1])_(Ue,y.cyl,Le,nt*.16,.12,at*.26,.07,.24,.07,{s:!1});const Se=new et;Se.position.set(0,.5,.34),Ue.add(Se),_(Se,y.sph,He,0,0,.05,.2,.19,.2),_(Se,y.cyl,Le,0,-.03,.22,.11,.08,.11,{r:[Math.PI/2,0,0],s:!1});for(const nt of[-1,1])_(Se,y.cone,He,nt*.12,.17,.02,.06,.12,.05,{s:!1,r:[0,0,nt*-.35]}),_(Se,y.sph,ne,nt*.085,.07,.16,.024,.028,.02,{s:!1});Ue.position.set(d,0,E),s.add(Ue);const $e={kind:"pig",group:Ue,glb:null,legs:null,gait:0,head:Se,tail:null,fluff:null,x:d,z:E,yaw:ut(0,es),tx:d,tz:E,hasTarget:!1,wait:ut(.5,1.8),phase:ut(0,5),speed:.62,timer:P,slot:G,eat:0,bubble:he("🍄"),penId:te,baby:Q,grow:ye,breedCd:Pe};return En.push($e),pc($e),$e},Yl=(d,E,P,G,te=0,Q=!1,ye=1)=>{const Pe=En.length;return(d==="chicken"?mc:d==="sheep"?ql:d==="cow"?Vh:Gh)(E,P,G,Pe,te,Q,ye)},Tm=(d,E)=>{const P=Ps(E),G=Jt(P.gateX+ut(-1.2,1.2),P.x1+.9,P.x2-.9),te=Jt((P.z1+P.z2)/2+ut(-.8,.8),P.z1+.9,P.z2-.9),Q=Yl(d,G,te,999,E,!0,.15);return Qt(new O(G,1.6,te),d==="cow"?"🐄 ¡Nació un ternero!":d==="sheep"?"🐑 ¡Nació un corderito!":d==="pig"?"🐷 ¡Nació un lechón!":"🐣 ¡Nació un pollito!","#ffe36e",20),Fn(new O(G,.8,te),[16773288,16758741,16777215],10,2.6),Rt.ready(),ti(),Q};mc(8.45,1.55,3,0),mc(10.2,2.05,6.5,1),mc(11.8,-.85,10,2),ql(9.1,.55,5,3),ql(11.35,1,13,4),Vh(10.55,-.55,6,5),Gh(9.4,2.35,8,6);const Am=(d,E,P)=>{const G=Ps(d);return!(!G.built||E<G.x1+.7||E>G.x2-.7||P<G.z1+.7||P>G.z2-.7||d===0&&(E<9.05&&P<-1.05||E>10.65&&P<-1.75||E<8.8&&P>2))},Wh=(d,E,P,G,te)=>{const Q=E-d.x,ye=P-d.z,Pe=Math.hypot(Q,ye);if(Pe<=.06)return!1;const Ue=Math.min(Pe,G*te);return d.x+=Q/Pe*Ue,d.z+=ye/Pe*Ue,d.yaw=bo(d.yaw,Math.atan2(Q,ye),1-Math.exp(-7*te)),d.phase+=te*G*4.4,!0},Ls=new et;s.add(Ls);const Xh=I(15909775),qh=I(14240573),jl=I(4156853),Yh=I(16042847),Rm=I(7029800),$l=I(2366488),gc=[],ra=[];for(const d of[-1,1]){const E=new et;E.position.set(d*.115,.52,0),Ls.add(E),_(E,y.box,jl,0,-.2,0,.17,.4,.19),_(E,y.box,Rm,0,-.44,.035,.19,.15,.27,{s:!1}),gc.push(E)}const ls=new et;Ls.add(ls),_(ls,y.box,jl,0,.76,0,.5,.46,.34),_(ls,y.box,qh,0,.98,0,.54,.2,.36),_(ls,y.box,jl,0,.92,.18,.28,.24,.03,{s:!1});for(const d of[-1,1])_(ls,y.sph,I(16767050,{rough:.5}),d*.09,.97,.2,.03,.03,.02,{s:!1});for(const d of[-1,1]){const E=new et;E.position.set(d*.34,.97,0),ls.add(E),_(E,y.box,qh,0,-.13,0,.15,.3,.17),_(E,y.sph,Xh,0,-.34,0,.085,.085,.085,{s:!1}),ra.push(E)}const us=new et;us.position.set(0,1.13,0),ls.add(us),_(us,y.sph,Xh,0,.12,0,.23,.23,.22);for(const d of[-1,1])_(us,y.sph,$l,d*.082,.15,.195,.03,.036,.02,{s:!1}),_(us,y.sph,I(16095898),d*.14,.08,.172,.048,.036,.03,{s:!1});_(us,y.sph,I(15774084),0,.09,.225,.038,.034,.03,{s:!1}),_(us,y.cyl,Yh,0,.28,0,.43,.045,.43),_(us,y.cyl,Yh,0,.4,0,.21,.21,.21),_(us,y.cyl,I(14240573),0,.325,0,.222,.06,.222,{s:!1}),Ls.position.set(-3.25,0,3.85),Ls.rotation.y=.85;let tr=null,Kl=null;Gl("farmer").then(d=>{if(!d||da)return;const E=Sm(d),P=E?Wl(E.root,sa.farmer):Xl(d,sa.farmer);for(const G of gc)G.visible=!1;ls.visible=!1,Ls.add(P),tr=P,E&&(Kl=E.rig)});const $i=new et;s.add($i);const xc=I(13208139),jh=I(15982528),Cm=I(4863011);_($i,y.sph,xc,0,.38,0,.2,.19,.32),_($i,y.sph,jh,0,.36,.2,.15,.15,.16,{s:!1});for(const d of[-1,1])for(const E of[-1,1])_($i,y.box,xc,d*.11,.1,E*.2,.075,.2,.075,{s:!1});const nr=new et;nr.position.set(0,.56,.26),$i.add(nr),_(nr,y.sph,xc,0,0,0,.16,.15,.15),_(nr,y.sph,jh,0,-.035,.14,.085,.07,.11,{s:!1}),_(nr,y.sph,$l,0,-.02,.24,.035,.03,.03,{s:!1});for(const d of[-1,1])_(nr,y.box,Cm,d*.13,.09,-.03,.07,.17,.06,{r:[0,0,d*.3],s:!1}),_(nr,y.sph,$l,d*.07,.05,.13,.024,.028,.02,{s:!1});const vc=new et;vc.position.set(0,.45,-.3),$i.add(vc),_(vc,y.box,xc,0,.12,-.08,.06,.06,.26,{r:[-.7,0,0],s:!1});const Pt={x:-4.7,z:-1.5,yaw:.4,phase:0,happy:0};$i.position.set(Pt.x,0,Pt.z);let yc=null;Gl("dog").then(d=>{if(!d||da)return;const E=Xl(d,sa.dog);for(const P of $i.children)P.visible=!1;$i.add(E),yc=E});const $h=[],Kh=[16767050,16777215,16224179,9425919,16757611];for(let d=0;d<5;d++){const E=new et,P=I(Kh[d],{rough:.6,emissive:Kh[d],ei:.2}),G=_(E,y.quad,P,-.1,0,0,.22,1,.16,{s:!1}),te=_(E,y.quad,P,.1,0,0,.22,1,.16,{s:!1});s.add(E),$h.push({g:E,w1:G,w2:te,cx:ut(-1.5,4),cz:ut(0,5.2),r:ut(1.2,3),sp:ut(.4,.8),ph:ut(0,6)})}const Zl=520,Zh=15,fs=new Float32Array(Zl*6);{const d=Ra(99);for(let E=0;E<Zl;E++){const P=d()*34-15,G=d()*27-12,te=d()*Zh;fs[E*6]=P,fs[E*6+1]=te,fs[E*6+2]=G,fs[E*6+3]=P+.06,fs[E*6+4]=te-.45,fs[E*6+5]=G}}const Jh=new on,Jl=new xn(fs,3);Jl.setUsage(Gg),Jh.setAttribute("position",Jl);const Qh=new Pl({color:13625855,transparent:!0,opacity:0,depthWrite:!1}),Xr=new mh(Jh,Qh);Xr.frustumCulled=!1,Xr.visible=!1,s.add(Xr);let cn=30,Is=0,Ds=!1,oa=!0,qr=0,hs=!0,bi=0,Yr=0,ed=!1,td=!1;const Jn=[],aa=[],jr=2,$r=60;let ca=0,_c=0,Kr=0,nd=-1;const xi={wheat:0,carrot:0,berry:0,fish:0,pumpkin:0,melon:0},Xt={wheat:0,carrot:0,berry:0,pumpkin:0,melon:0},ds={wheat:6,carrot:14,berry:24,pumpkin:30,melon:35},qt={state:"idle",t:0,x:9.6,z:6.2};let dn=1,la=1,bc=0,Ns=0,Ii=0;const Qn=24;let _n=10,Mc=0,Us=0,ua=0,Yt=0,fa="",ps=null;const ei={planted:0,harvests:0,animalGoods:0,golden:0,fish:0,pets:0},Re={x:-3.25,z:3.85,yaw:.85,pitch:0,phase:0,move:0,act:0},ms={x:Re.x,z:Re.z},Di=[],Zr=[],wc=[],Ql=26,Pm=22,Lm=18,id=26;let Mi=null,ha=null;const Im=d=>{if(!ha)try{const E=d.createBuffer(1,Math.floor(d.sampleRate*2),d.sampleRate),P=E.getChannelData(0);for(let Pe=0;Pe<P.length;Pe++)P[Pe]=Math.random()*2-1;const G=d.createBufferSource();G.buffer=E,G.loop=!0;const te=d.createBiquadFilter();te.type="highpass",te.frequency.value=380;const Q=d.createBiquadFilter();Q.type="lowpass",Q.frequency.value=1900;const ye=d.createGain();ye.gain.value=0,G.connect(te).connect(Q).connect(ye).connect(d.destination),G.start(),ha={src:G,gain:ye}}catch{ha=null}},Jr=()=>{if(!Mi)try{const d=window.AudioContext??window.webkitAudioContext;d&&(Mi=new d)}catch{Mi=null}return Mi&&Mi.state==="suspended"&&Mi.resume().catch(()=>{}),Mi&&Im(Mi),Mi},nn=(d,E=.12,P="sine",G=.07,te=0,Q=0)=>{const ye=Mi;if(!ye)return;const Pe=ye.currentTime+Q,Ue=ye.createOscillator(),He=ye.createGain();Ue.type=P,Ue.frequency.setValueAtTime(d,Pe),te&&Ue.frequency.exponentialRampToValueAtTime(Math.max(30,d+te),Pe+E),He.gain.setValueAtTime(1e-4,Pe),He.gain.exponentialRampToValueAtTime(G,Pe+.012),He.gain.exponentialRampToValueAtTime(1e-4,Pe+E),Ue.connect(He).connect(ye.destination),Ue.start(Pe),Ue.stop(Pe+E+.03)},gs=(d=.12,E=.05,P=0)=>{const G=Mi;if(!G)return;const te=G.currentTime+P,Q=Math.max(1,Math.floor(G.sampleRate*d)),ye=G.createBuffer(1,Q,G.sampleRate),Pe=ye.getChannelData(0);for(let Le=0;Le<Q;Le++)Pe[Le]=(Math.random()*2-1)*(1-Le/Q);const Ue=G.createBufferSource();Ue.buffer=ye;const He=G.createGain();He.gain.value=E,Ue.connect(He).connect(G.destination),Ue.start(te)},Rt={plant:()=>{gs(.08,.05),nn(300,.1,"triangle",.08,160)},harvest:(d=!1)=>{nn(660,.09,"triangle",.07),nn(880,.09,"triangle",.07,0,.07),nn(d?1320:1100,.16,"triangle",.075,0,.14),d&&nn(1760,.22,"sine",.06,0,.24)},egg:()=>{nn(520,.08,"sine",.07,220)},milk:()=>{nn(300,.12,"triangle",.08,180),nn(520,.1,"triangle",.06,0,.09)},shear:()=>{gs(.14,.06),gs(.09,.045,.1),nn(620,.1,"triangle",.06,120,.16)},feed:()=>{gs(.07,.06),gs(.07,.05,.1),gs(.07,.055,.2),nn(700,.12,"sine",.05,0,.26)},water:()=>{gs(.16,.05),nn(620,.1,"sine",.05,260,.03),nn(880,.14,"sine",.04,320,.11)},cast:()=>{gs(.09,.04),nn(420,.12,"sine",.05,240)},bite:()=>{nn(880,.08,"triangle",.07),nn(1180,.1,"triangle",.07,0,.09)},catch:()=>{[660,880,1320].forEach((d,E)=>nn(d,.14,"triangle",.07,0,E*.08))},pet:()=>{nn(720,.09,"sine",.05,180),nn(980,.12,"sine",.05,140,.09)},upgrade:()=>{[523,659,784,1047,1319].forEach((d,E)=>{nn(d,.22,"triangle",.08,0,E*.09),nn(d*2,.18,"sine",.03,0,E*.09)})},goal:()=>{[784,988,1175].forEach((d,E)=>nn(d,.16,"sine",.06,0,E*.07))},error:()=>{nn(180,.1,"square",.035,-40)},ready:()=>{nn(880,.08,"sine",.035)}},ai={bird:2.5,cricket:1.2,moo:7,cluck:4,wave:2.5},Dm=(d,E)=>{const P=Mi;if(!P||!ha)return;const G=hs&&P.state==="running"&&!document.hidden;if(ha.gain.gain.setTargetAtTime(G&&h?.075:0,P.currentTime,.45),!G||Ds)return;const te=E>.38,Q=E<.22;if(ai.bird-=d,ai.bird<=0&&(ai.bird=ut(2.4,6.8),te&&!h)){const ye=ut(2200,3300),Pe=2+Math.floor(Math.random()*3);for(let Ue=0;Ue<Pe;Ue++)nn(ye+ut(-180,260),ut(.05,.09),"sine",ut(.009,.018),ut(420,950),Ue*ut(.09,.15))}if(ai.cricket-=d,ai.cricket<=0&&(ai.cricket=ut(1.1,3),Q&&!h)){const ye=ut(3900,4500),Pe=3+Math.floor(Math.random()*3);for(let Ue=0;Ue<Pe;Ue++)nn(ye,.032,"sine",.007,0,Ue*.075)}if(ai.moo-=d,ai.moo<=0&&(ai.moo=ut(10,22),!h)){const ye=En.find(Pe=>Pe.kind==="cow"&&Math.hypot(Pe.x-Re.x,Pe.z-Re.z)<12);if(ye){const Pe=Jt(1-Math.hypot(ye.x-Re.x,ye.z-Re.z)/14,.2,1)*.03;nn(150,.17,"triangle",Pe,26),nn(134,.62,"triangle",Pe*1.15,-50,.14)}}if(ai.cluck-=d,ai.cluck<=0&&(ai.cluck=ut(4,9),!h)){const ye=En.find(Pe=>Pe.kind==="chicken"&&Math.hypot(Pe.x-Re.x,Pe.z-Re.z)<8);if(ye){const Pe=Jt(1-Math.hypot(ye.x-Re.x,ye.z-Re.z)/10,.25,1)*.022;nn(780,.055,"triangle",Pe,150),nn(650,.07,"triangle",Pe,-50,.1),Math.random()<.6&&nn(730,.055,"triangle",Pe,140,.24)}}if(ai.wave-=d,ai.wave<=0){ai.wave=ut(2.6,5.4);const ye=Math.hypot(Re.x-10.2,Re.z-6.6);if(ye<10.5&&!h){const Pe=Jt(1-ye/11.5,.2,1)*.03;gs(.9,Pe),gs(.65,Pe*.55,.32)}}};o("keydown",()=>{Jr()}),o("pointerdown",()=>{Jr()}),o("pointerdown",()=>{de&&document.pointerLockElement!==t&&t.requestPointerLock?.()}),o("mousemove",d=>{de&&document.pointerLockElement===t&&(Re.yaw-=d.movementX*.0032,Re.pitch=Jt(Re.pitch-d.movementY*.0026,-1.2,1.2))});const eu=()=>{oa&&(oa=!1,H.classList.add("hide"),Jr(),window.setTimeout(()=>{H.isConnected&&(H.style.display="none")},480))};q.addEventListener("click",d=>{d.preventDefault(),d.stopPropagation(),eu()}),H.addEventListener("pointerdown",d=>{q.contains(d.target)||eu()}),o("keydown",d=>{oa&&(d.code==="Enter"||d.code==="Space"||d.code==="KeyE")&&(d.preventDefault(),eu())});let da=!1;a.addEventListener("abort",()=>{da=!0;try{Mi?.close()}catch{}});const zt=(d,E=1.9)=>{N.textContent=d,Mc=E,N.style.opacity="1"},Qt=(d,E,P="#ffffff",G=20,te=1.1)=>{Zr.length>34&&Zr.shift().el.remove();const Q=document.createElement("div");Q.className="farm-float",Q.textContent=E,Q.style.color=P,Q.style.fontSize=G+"px",n.appendChild(Q),Zr.push({el:Q,pos:d.clone(),life:te,max:te,vel:1.15})},Fn=(d,E,P=8,G=3)=>{for(let te=0;te<P;te++){let Q=wc.find(Ue=>Ue.life<=0);if(!Q){if(wc.length>=96)break;const Ue=new lt(y.box,me(E[0]));Ue.castShadow=!1,s.add(Ue),Q={mesh:Ue,v:new O,spin:new O,life:0,max:1},wc.push(Q)}Q.mesh.visible=!0,Q.mesh.material=me(E[te%E.length]),Q.mesh.position.set(d.x+ut(-.15,.15),d.y+ut(-.1,.15),d.z+ut(-.15,.15));const ye=ut(0,es),Pe=ut(.4,1)*G;Q.v.set(Math.cos(ye)*Pe*.7,ut(.6,1.3)*G,Math.sin(ye)*Pe*.7),Q.spin.set(ut(-8,8),ut(-8,8),ut(-8,8)),Q.max=Q.life=ut(.55,.95),Q.mesh.scale.setScalar(ut(.06,.11))}},tu=()=>dn===1?150:dn===2?320:0,Qr=[{text:"Planta tu primer cultivo",done:()=>ei.planted>=1},{text:"Cosecha 3 cultivos",done:()=>ei.harvests>=3},{text:"Recoge 3 productos de tus animales",done:()=>ei.animalGoods>=3},{text:"Ahorra 150 🪙 y mejora tu casa",done:()=>dn>=2},{text:"Ahorra 320 🪙 y amplía la granja",done:()=>dn>=3}],sd=()=>{ua=1,z.innerHTML=Us<Qr.length?`<span class="g-ico">${l}</span><span><b>Tu tarea</b> · ${Qr[Us].text}</span>`:'<span class="g-ico">🌟</span><span><b>¡Granja de ensueño!</b> · Sigue cultivando</span>'},rd=()=>{const d=Math.floor(f/1440)+1,E=Math.floor(f%1440),P=String(Math.floor(E/60)).padStart(2,"0"),G=String(E%60).padStart(2,"0"),te=h?"🌧️":E>=360&&E<1140?"🌤️":"🌙";v.textContent=`${te} Día ${d} · ${P}:${G}`},pa=()=>{C.innerHTML=`<span>🌾<b>${xi.wheat}</b></span><span>🥕<b>${xi.carrot}</b></span><span>🍓<b>${xi.berry}</b></span><span>🎃<b>${xi.pumpkin}</b></span><span>🍈<b>${xi.melon}</b></span><span>🐟<b>${xi.fish}</b></span>`},Sc=()=>{fe.forEach((d,E)=>{d.classList.toggle("sel",E===Is),d.classList.toggle("off",cn<vs[E].cost)})},Ec=()=>{L.textContent=Ds?"▶️":"⏸️",L.title=Ds?"Reanudar (P)":"Pausar (P)",R.textContent=`⏩ ${Ca[qr]}x`,R.classList.toggle("off",Ca[qr]===1),A.textContent=hs?"🎵":"🔇",A.classList.toggle("off",!hs),A.title=hs?"Sonido ambiente: activado (M)":"Sonido ambiente: silenciado (M)",k.style.display=Ds?"block":"none"},od=d=>{Ds!==d&&(Ds=d,Ec())},ad=()=>{qr=(qr+1)%Ca.length,Ec(),zt(`Velocidad del tiempo: ${Ca[qr]}x ⏩`,1.2),Rt.ready()},cd=()=>{hs=!hs,Ec(),zt(hs?"Sonido ambiente activado 🎵":"Sonido ambiente silenciado 🔇",1.3),hs&&Jr()},ti=()=>{(Yr>2||Yr<=0)&&(Yr=2)},wi=d=>{cn+=d,bc=1,d<0&&(Ns=.35),M.textContent=String(cn),Sc(),ti()},ld=()=>{Qe.group.visible=dn===1,rt.visible=dn===1,st.visible=dn>=2,xt.visible=dn>=3;const d=dn>=3?re:B;dt.front.material=d,dt.back.material=d,g.textContent=dn===1?"🛖 Choza · nivel 1":`🏡 Casa · nivel ${dn}`},Nm=d=>{const E=vs[Is];if(cn<E.cost){Rt.error(),Ns=.5,zt(`Te faltan ${E.cost-cn} 🪙 para sembrar ${E.name.toLowerCase()}`);return}wi(-E.cost),d.state="growing",d.watered=!1,d.waterDrop.visible=!1,d.crop=E,d.stage=0,d.t=0,as(d,0),ei.planted++,Qt(new O(d.x,1,d.z),`${E.icon} ${E.name}`,"#fff8e8",15),Fn(new O(d.x,.3,d.z),[10119743,8146477,12552792],5,1.8),Rt.plant()},ud=d=>{const E=d.crop,P=Math.random()<.12,G=P?2:1;ei.harvests++,xi[E.id]+=G,pa(),P&&ei.golden++,d.state="empty",d.t=0,d.watered=!1,d.waterDrop.visible=!1,d.glow.visible=!1,d.cropGroup&&(d.cropGroup.removeFromParent(),d.cropGroup=null),Qt(new O(d.x,1.25,d.z),P?`¡Dorada! +${G} ${E.icon}`:`+${G} ${E.icon}`,P?"#ffe36e":"#fff2b0",P?24:22),Qt(new O(d.x,.85,d.z),E.icon,"#ffffff",20,.9),Fn(new O(d.x,.7,d.z),P?[16767050,16774056,16756778]:[16767050,16773560,9425770],P?18:11,2.8),Rt.harvest(P),P?zt("¡Cosecha dorada! Doble cosecha ✨ (véndela en la camioneta)"):ei.harvests===1&&zt("Lleva la cosecha a la camioneta para venderla 🚚",2.2),ti()},Um=()=>{if(dn>=3){Rt.error();return}const d=tu();if(cn<d){Rt.error(),zt(`Faltan ${d-cn} 🪙 para mejorar la casa`);return}wi(-d),dn++,ld(),la=0,Rt.upgrade(),zt(dn===2?"¡Casa ampliada! Nivel 2 🏡":"¡Casa de ensueño! Nivel 3 ✨",2.4);const E=new O(-6.2,2.6,-2.9);Fn(E,[16739179,16767050,6538685,16224179,9425770],28,5.6),Fn(new O(-7.8,4.6,-3),[16767050,16777215],14,4.6),Fn(new O(-4.6,4.6,-3),[16767050,16777215],14,4.6),Qt(new O(-6.2,4.8+dn*1.1,-4.6),`¡Nivel ${dn}!`,"#ffe36e",28,1.6)},Fm={chicken:25,sheep:45,cow:90,pig:60},km={chicken:"gallina",sheep:"oveja",cow:"vaca",pig:"cerdo"},zm={chicken:"🐔",sheep:"🐑",cow:"🐄",pig:"🐷"},fd=(d,E)=>{const P=Ps(E);if(!P.built){Rt.error(),zt("Primero construye el corral",1.4);return}if(ac(E).length>=cc(E)){Rt.error(),zt("Este corral est? lleno",1.6);return}const G=Fm[d];if(cn<G){Rt.error(),Ns=.5,zt("Te faltan "+(G-cn)+" 🪙 para comprar "+km[d],1.6);return}wi(-G);const te=Jt(P.gateX+ut(-1.2,1.2),P.x1+.9,P.x2-.9),Q=Jt((P.z1+P.z2)/2+ut(-.8,.8),P.z1+.9,P.z2-.9);Yl(d,te,Q,d==="chicken"?6:d==="cow"?18:d==="pig"?16:20,E,!1,1),Qt(new O(te,1.8,Q),zm[d]+" ?Comprado!","#ffe36e",20),Fn(new O(te,.8,Q),[16767050,9425770,16777215],10,2.6),Rt.ready(),ti()},Om=d=>{const E=Ps(d);if(!(!E||E.built)){if(cn<E.cost){Rt.error(),Ns=.5,zt("Te faltan "+(E.cost-cn)+" 🪙 para construir el corral",1.6);return}wi(-E.cost),E.built=!0,lc(),Fn(new O(E.gateX,1,E.z2),[16767050,13208162,9425770],18,3.2),Qt(new O(E.gateX,2,E.z2),"📦 ¡Corral listo!","#ffe36e",22),Rt.upgrade(),ti()}},Bm=d=>{const E=Li.filter(ye=>ye.built);if(E.length<2){zt("Construye otro corral para mover animales",1.6);return}const P=E.map(ye=>ye.id),G=P.indexOf(d.penId),te=P[(G+1)%P.length],Q=Ps(te);if(ac(te).length>=cc(te)){Rt.error(),zt("Ese corral est? lleno",1.4);return}d.penId=te,d.x=Jt(Q.gateX+ut(-1,1),Q.x1+.9,Q.x2-.9),d.z=Jt((Q.z1+Q.z2)/2+ut(-.8,.8),Q.z1+.9,Q.z2-.9),d.tx=d.x,d.tz=d.z,d.hasTarget=!1,d.wait=.2,d.group.position.set(d.x,0,d.z),Qt(new O(d.x,1.6,d.z),"📦 Movido a "+Q.name,"#cfefff",18),Rt.plant(),ti()},hd=d=>{if(d.baby){Rt.error(),zt("Aún es pequeño, deja que crezca 🍼",1.4);return}if(d.timer>0){Rt.error(),zt("Aún no está listo, espera un poco",1.1);return}const E=new O(d.x,d.kind==="cow"?1.45:1.05,d.z);ei.animalGoods++,d.kind==="cow"?(wi(14),d.timer=Pm,Qt(new O(d.x,2.35,d.z),"+14 🥛","#ffd84a",21),Fn(E,[16777215,16774089,12576511],9,2.2),Rt.milk()):d.kind==="pig"?(wi(12),d.timer=Lm,Qt(new O(d.x,1.5,d.z),"+12 🍄","#ffd84a",21),Fn(E,[10119743,14266442,16033720],9,2.2),Rt.shear()):(wi(18),d.timer=Ql,Qt(new O(d.x,1.6,d.z),"+18 🧶","#ffd84a",21),Fn(E,[16777215,16249315,15721161],11,2.2),Rt.shear()),Qt(new O(d.x,d.kind==="cow"?2.4:2,d.z),"❤️","#ff6b81",19),ti()},dd=()=>{if(Ii>0){Rt.error(),zt(`El comedero estará listo en ${Math.ceil(Ii)} s`);return}Ii=id,ti(),Sr.visible=!1,Rt.feed(),zt("¡A comer! 🐔🐑🐄",1.6);for(const d of En)d.eat=4.8,d.wait=0,d.hasTarget=!1,d.kind==="chicken"?d.timer=Math.max(.8,d.timer-5):d.kind==="cow"?d.timer=Math.max(0,d.timer-9):d.timer=Math.max(0,d.timer-10),Qt(new O(d.x,d.kind==="cow"?1.9:d.kind==="sheep"?1.45:d.kind==="pig"?1.25:.95,d.z),"❤️","#ff6b81",d.kind==="chicken"?14:19,1.2);Fn(new O(7.75,.8,2.35),[15253850,15913594,14266442],12,2.8);for(const d of Li)if(d.built)for(const E of["chicken","sheep","cow","pig"]){const P=En.filter(G=>G.penId===d.id&&G.kind===E&&!G.baby&&G.breedCd<=0);P.length>=2&&ac(d.id).length<cc(d.id)&&(P[0].breedCd=120,P[1].breedCd=120,Tm(E,d.id))}},pd=(d,E,P)=>{const G=new et;G.position.set(d,.1,E),G.scale.setScalar(.01),s.add(G),_(G,y.sph,I(16775920,{rough:.45}),0,.11,0,.09,.12,.09,{s:!1});const te=new lt(y.ring,new Cn({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}));te.rotation.x=-Math.PI/2,te.position.y=.02,te.scale.setScalar(.28),G.add(te),Di.push({group:G,x:d,z:E,age:P})},Hm=d=>{const E=Jt(d.x+Math.sin(d.yaw)*.42,7.05,11.9),P=Jt(d.z+Math.cos(d.yaw)*.42,-2.7,3.35);pd(E,P,0),Rt.egg(),ti()},md=d=>d.watered||d.state!=="growing"?!1:_n<=0&&!h?(Rt.error(),zt("No tienes agua. Recógela en el barril o en el estanque 💧",1.8),!1):(h||(_n=Math.max(0,_n-1)),d.watered=!0,d.waterDrop.visible=!0,d.t=Math.min(d.crop.grow,d.t+d.crop.grow*.3),ti(),Qt(new O(d.x,1,d.z),h?"🌧️ ¡Regada!":"💧 ¡Regada!","#8fd3ff",16),Fn(new O(d.x,.45,d.z),[9425919,12576511,16777215],8,2),Rt.water(),!0),gd=(d=Qn)=>{if(_n>=Qn)return zt("El agua ya está llena 💧",1.2),!1;const E=_n;return _n=Jt(_n+d,0,Qn),Qt(new O(Re.x,1.6,Re.z),`+${Math.round(_n-E)} 💧`,"#8fd3ff",18),Rt.water(),ti(),!0},Vm=()=>{const d=Re.x-10.2,E=Re.z-6.6,P=Math.hypot(d,E)||1;qt.state="cast",qt.t=ut(1.3,2.9),qt.x=10.2+d/P*1,qt.z=6.6+E/P*.72,Te.position.set(qt.x,.07,qt.z),Te.visible=!0,je.position.set(qt.x,.045,qt.z),je.visible=!0,Rt.cast(),zt("🎣 Lanzas el anzuelo… espera a que pique",1.8)},Gm=()=>{const d=bM();qt.state="idle",qt.t=0,Te.visible=!1,je.visible=!1,wi(d.value),ei.fish++,xi.fish++,pa(),Qt(new O(Re.x,1.8,Re.z),`${d.icon} +${d.value} 🪙`,"#ffe36e",23),Qt(new O(Re.x,1.35,Re.z),`${d.name}`,"#ffffff",16,1.3),Fn(new O(Re.x,1,Re.z),d.id==="dorado"?[16767050,16774056,16756778]:[9425919,16777215,12576511],d.id==="dorado"?20:12,3),Rt.catch(),zt(d.id==="dorado"?`✨ ¡Pez dorado! +${d.value} 🪙`:`¡Has pescado ${d.name.toLowerCase()}! +${d.value} 🪙`,2.2)},Wm=()=>{Pt.happy=2.2,ei.pets++,Qt(new O(Pt.x,1.05,Pt.z),"❤️","#ff6b81",24),Qt(new O(Pt.x,1.35,Pt.z),"¡Guau!","#fff8e8",15,1.1),Fn(new O(Pt.x,.7,Pt.z),[16748453,16765404,16777215],9,2.3),Rt.pet(),ti()},sn=(d,E,P=-1/0,G=1/0)=>typeof d=="number"&&Number.isFinite(d)?Jt(d,P,G):E,Tc=()=>{if(!(ed||da||!n.isConnected))try{localStorage.setItem(Ku,JSON.stringify({v:1,savedAt:Date.now(),coins:cn,selected:Is,houseLevel:dn,feedT:Ii,goalIndex:Us,worldMinutes:f,isRaining:h,rainTimer:ca,rainDuration:_c,rainCheckTimer:Kr,ambientOn:hs,waterStored:_n,pantry:{...xi},truckCargo:{...Xt},stats:{...ei},player:[Re.x,Re.z,Re.yaw],homeItems:{...Ge},pens:Li.map(d=>({id:d.id,built:d.built})),workers:Jn.map(d=>({x:+d.x.toFixed(2),z:+d.z.toFixed(2)})),plots:Un.map(d=>[d.state,d.crop.id,Math.round(d.t*100)/100,d.watered?1:0]),animals:En.map(d=>({kind:d.kind,x:+d.x.toFixed(2),z:+d.z.toFixed(2),timer:Math.round(Math.max(0,d.timer)*10)/10,penId:d.penId,baby:d.baby?1:0,grow:+d.grow.toFixed(3),breedCd:Math.round(Math.max(0,d.breedCd)*10)/10})),eggs:Di.map(d=>[d.x,d.z,d.age])}))}catch{}},Xm=()=>{let d;try{const E=localStorage.getItem(Ku);if(!E)return!1;const P=JSON.parse(E);if(!P||typeof P!="object")return!1;d=P}catch{return!1}if(!d||d.v!==1)return!1;try{cn=Math.round(sn(d.coins,30,0,1e9)),Is=Math.round(sn(d.selected,0,0,vs.length-1)),dn=Math.round(sn(d.houseLevel,1,1,3)),Us=Math.round(sn(d.goalIndex,0,0,Qr.length)),Ii=sn(d.feedT,0,0,id),_n=sn(d.waterStored,10,0,Qn),f=sn(d.worldMinutes,540,0,1e9),h=d.isRaining===!0,ca=sn(d.rainTimer,0,0,7200),_c=sn(d.rainDuration,0,0,7200),Kr=sn(d.rainCheckTimer,10,0,10),hs=d.ambientOn!==!1;const E=Array.isArray(d.pens)?d.pens:[];for(const Le of E){if(!Le||typeof Le!="object")continue;const ne=Le,Se=Li.find($e=>$e.id===Math.round(sn(ne.id,-1)));Se&&Se.id!==0&&(Se.built=ne.built===!0)}const P=d.homeItems;if(P&&typeof P=="object"){const Le=P;for(const ne of Object.keys(Ge))Ge[ne]=Le[ne]===!0}const G=d.pantry;if(G&&typeof G=="object"){const Le=G;for(const ne of Object.keys(xi))xi[ne]=Math.round(sn(Le[ne],0,0,1e9))}const te=d.truckCargo;if(te&&typeof te=="object"){const Le=te;for(const ne of Object.keys(Xt))Xt[ne]=Math.round(sn(Le[ne],0,0,999))}const Q=d.stats;if(Q&&typeof Q=="object"){const Le=Q;for(const ne of Object.keys(ei))ei[ne]=Math.round(sn(Le[ne],0,0,1e9))}if(Array.isArray(d.player)){const Le=sn(d.player[0],Re.x,-16,16),ne=sn(d.player[1],Re.z,-12,12);$(Le,ne)||(Re.x=Le,Re.z=ne,Re.yaw=sn(d.player[2],Re.yaw),ms.x=Re.x,ms.z=Re.z)}const ye=Array.isArray(d.plots)?d.plots:[];for(let Le=0;Le<Un.length&&Le<ye.length;Le++){const ne=Un[Le],Se=ye[Le];if(!Array.isArray(Se))continue;const $e=Se[0]==="growing"||Se[0]==="ready"?Se[0]:"empty",nt=vs.find(ft=>ft.id===Se[1]);if($e==="empty"||!nt)continue;ne.crop=nt,ne.state=$e,ne.watered=Se[3]===1||Se[3]===!0,ne.t=sn(Se[2],0,0,nt.grow*6);const at=nt.grow*(ne.watered?.5:1);ne.stage=$e==="ready"||ne.t>=at?2:ne.t>=at*.45?1:0,as(ne,ne.stage),ne.glow.visible=$e==="ready",ne.waterDrop.visible=ne.watered&&$e==="growing"}const Pe=Array.isArray(d.animals)?d.animals:[];if(Pe.length>0&&typeof Pe[0]=="object"&&Pe[0]!==null&&"kind"in Pe[0]){for(const Le of En)Le.group.removeFromParent(),Le.bubble&&Le.bubble.remove();En.length=0;for(const Le of Pe.slice(0,30)){if(!Le||typeof Le!="object")continue;const ne=Le,Se=ne.kind==="sheep"||ne.kind==="cow"||ne.kind==="pig"?ne.kind:"chicken",$e=Math.round(sn(ne.penId,0,0,2)),nt=sn(ne.x,9,-12,12),at=sn(ne.z,0,-10,10),ft=sn(ne.timer,10,0,600),vt=ne.baby===1||ne.baby===!0,mt=sn(ne.grow,vt?.2:1,0,1),Ht=sn(ne.breedCd,30,0,999),bn=Yl(Se,nt,at,ft,$e,vt,mt);bn&&(bn.breedCd=Ht)}}else En.forEach((Le,ne)=>{Le.timer=sn(Pe[ne],Le.timer,0,600)});const Ue=Array.isArray(d.eggs)?d.eggs:[];for(const Le of Ue.slice(0,8))Array.isArray(Le)&&pd(sn(Le[0],9,7.05,11.9),sn(Le[1],.5,-2.7,3.35),sn(Le[2],0,0,60));const He=Array.isArray(d.workers)?d.workers:[];for(const Le of He.slice(0,jr)){if(!Le||typeof Le!="object")continue;const ne=Le;let Se=sn(ne.x,-8.8,-13,13),$e=sn(ne.z,-3.2,-10,10);$(Se,$e)&&(Se=-8.2,$e=-2.6),Jn.push({x:Se,z:$e,yaw:0,phase:Math.random()*3,move:0,task:"idle",target:-1,workT:0,wait:ut(.3,1.2),tx:-7.8,tz:-2.4,cd:0})}return Zs(),!0}catch{return!1}},nu=[{key:"bed",label:"Cama de paja",icon:"🛏️",cost:25,level:1,x:-1.9,z:-1.4},{key:"table",label:"Mesa",icon:"🪑",cost:40,level:1,x:.2,z:.1},{key:"rug",label:"Alfombra",icon:"🧶",cost:55,level:2,x:-.2,z:.2},{key:"lamp",label:"Lámpara",icon:"🪔",cost:70,level:2,x:2.5,z:.9},{key:"kitchen",label:"Cocina",icon:"🍳",cost:120,level:3,x:-2.2,z:1.3}],qm=()=>{let d=null;const E=He=>{(!d||He.score<d.score)&&(d=He)};if(de){const He=Math.hypot(Re.x-60,Re.z-62.15);He<1.2&&E({kind:"exit",plot:null,animal:null,score:He/1.2});const Le=Math.hypot(Re.x-(60+2.1),Re.z-(60-1.8));Le<1.2&&E({kind:"workbench",plot:null,animal:null,score:Le/1.2+.05});for(const ne of nu){if(Ge[ne.key])continue;const Se=Math.hypot(Re.x-(60+ne.x),Re.z-(60+ne.z));Se<1.1&&E({kind:"homeitem",plot:null,animal:null,score:Se/1.1+.1,item:ne.key})}return d}for(const He of Un){const Le=Math.max(Math.abs(Re.x-He.x)-.675,0),ne=Math.max(Math.abs(Re.z-He.z)-.675,0),Se=Math.hypot(Le,ne);Se<.55&&E({kind:"plot",plot:He,animal:null,score:Se/.55+.2})}const P=Math.hypot(Re.x+6.2,Re.z+3.05);P<1.35&&E({kind:"door",plot:null,animal:null,score:P/1.35+.1});const G=Math.hypot(Re.x-7.75,Re.z-2.65);G<1.45&&E({kind:"trough",plot:null,animal:null,score:G/1.45+.15});const te=Math.hypot(Re.x- -2.6,Re.z- -5.5);te<1.4&&E({kind:"barrel",plot:null,animal:null,score:te/1.4+.1});const Q=Math.hypot(Re.x-10.2,Re.z-6.6);if(qt.state!=="idle"&&Q<3.6)return{kind:"pond",plot:null,animal:null,score:0};Q<3.05&&E({kind:"pond",plot:null,animal:null,score:Q/3.05*.5+.2});const ye=Math.hypot(Re.x-Pt.x,Re.z-Pt.z);ye<1.45&&E({kind:"dog",plot:null,animal:null,score:ye/1.45+.12});const Pe=Math.hypot(Re.x- -9.4,Re.z- -3.8);Pe<1.4&&E({kind:"hire",plot:null,animal:null,score:Pe/1.4+.1});const Ue=Math.hypot(Re.x- -10.4,Re.z-3);Ue<1.8&&E({kind:"truck",plot:null,animal:null,score:Ue/1.8+.1});for(const He of Li){const Le=Math.hypot(Re.x-He.gateX,Re.z-(He.z2+.4));Le<1.5&&(He.built?E({kind:"buy",plot:null,animal:null,score:Le/1.5+.12,penId:He.id,buyKind:"chicken"}):E({kind:"pen",plot:null,animal:null,score:Le/1.5+.1,penId:He.id}))}for(const He of En){const Le=He.kind==="cow"?1.5:He.kind==="chicken"?.85:1.05,ne=Math.hypot(Re.x-He.x,Re.z-He.z);ne<Le&&E({kind:He.kind,plot:null,animal:He,score:ne/Le+.15})}return d},Ym=()=>{de=!0,Fe.visible=!0,Re.x=60,Re.z=60+1.4,Re.yaw=Math.PI,Re.pitch=0,Pi(),zt("🛖 Dentro de tu casa. ¡Constrúyela a tu gusto!",2)},jm=()=>{de=!1,Fe.visible=!1,Re.x=-6.2,Re.z=-2.2,Re.yaw=Math.PI,ms.x=Re.x,ms.z=Re.z,zt("🌿 De vuelta a la granja",1.2)},$m=d=>{const E=nu.find(P=>P.key===d);if(!(!E||Ge[d])){if(dn<E.level){Rt.error(),zt(`Necesitas casa nivel ${E.level} para construir esto`,1.8);return}if(cn<E.cost){Rt.error(),Ns=.5,zt(`Te faltan ${E.cost-cn} 🪙 para ${E.label.toLowerCase()}`,1.6);return}wi(-E.cost),Ge[d]=!0,Pi(),Fn(new O(60+E.x,1,60+E.z),[16767050,16774056,9425770,16224179],16,3),Qt(new O(60+E.x,1.5,60+E.z),`${E.icon} ¡Listo!`,"#ffe36e",22),Rt.upgrade(),ti()}},Km=()=>{const d=ps;if(d)if((d.kind!=="pond"||qt.state==="idle")&&(Re.act=1),d.kind==="plot"&&d.plot)d.plot.state==="empty"?Nm(d.plot):d.plot.state==="ready"?ud(d.plot):d.plot.watered?zt("Esta parcela ya está regada 💧",1.2):md(d.plot);else if(d.kind==="door")Ym();else if(d.kind==="exit")jm();else if(d.kind==="workbench")Um();else if(d.kind==="homeitem"&&d.item)$m(d.item);else if(d.animal){const E=d.animal;!E.baby&&E.kind!=="chicken"&&E.timer<=0?hd(E):Bm(E)}else if(d.kind==="trough")dd();else if(d.kind==="dog")Wm();else if(d.kind==="hire")wr();else if(d.kind==="pen"&&d.penId!=null)Om(d.penId);else if(d.kind==="buy"&&d.penId!=null)fd("chicken",d.penId);else if(d.kind==="truck"){const E=Xt.wheat+Xt.carrot+Xt.berry+Xt.pumpkin+Xt.melon,P=Xt.wheat*ds.wheat+Xt.carrot*ds.carrot+Xt.berry*ds.berry+Xt.pumpkin*ds.pumpkin+Xt.melon*ds.melon;if(E<=0){Rt.error(),zt("Carga la camioneta con 1-5 y luego pulsa E para vender",1.8);return}wi(P);for(const G of Object.keys(Xt))Xt[G]=0;Vl(),Qt(new O(-11.2,2,3),`+${P} 🪙`,"#ffd84a",24),Fn(new O(-11.2,1,3),[16767050,16773560,9425770],14,3),Rt.ready(),zt(`¡Venta enviada! +${P} 🪙 🚚`,2),ti()}else d.kind==="barrel"?_n>=Qn?zt("El barril ya está lleno 💧",1.2):gd(8):d.kind==="pond"&&(qt.state==="bite"?Gm():qt.state==="cast"?zt("Aún no pica… espera un poco 🎣",1.2):_n<Qn?gd(Qn-_n):Vm())},iu=[];for(let d=0;d<12;d++){const E=new Vn({color:16777215,roughness:1,transparent:!0,opacity:0,emissive:8947848,emissiveIntensity:.4}),P=new lt(y.puff,E);P.visible=!1,P.castShadow=!1,s.add(P),iu.push({m:P,mt:E,v:new O,life:0,max:1})}let su=0;td=Xm(),ld(),lc(),Vl(),M.textContent=String(cn),Sc(),sd(),rd(),pa(),Ec(),td&&(zt("💾 Partida recuperada",2.2),ua=0),o("pagehide",()=>Tc()),o("beforeunload",()=>Tc()),document.addEventListener("visibilitychange",()=>{document.hidden&&Tc()},{signal:a});const ru=new O,Kn=new O,Zm=()=>({w:n.clientWidth||t.clientWidth||1,h:n.clientHeight||t.clientHeight||1});let xd=1,vd=1;const ou=(d,E,P)=>(ru.set(d,E,P).project(e),{x:(ru.x*.5+.5)*xd,y:(1-(ru.y*.5+.5))*vd}),ma=(d,E,P,G,te)=>{if(!d)return;if(!te){d.style.display!=="none"&&(d.style.display="none");return}const Q=ou(E,P,G);d.style.display="block",d.style.transform=`translate(-50%,-100%) translate(${Q.x.toFixed(1)}px,${(Q.y+Math.sin(Yt*4+E)*4).toFixed(1)}px)`},Ac=(d,E,P)=>Jn.some((G,te)=>te!==P&&G.task===d&&G.target===E),Jm=d=>{Zs();for(let E=0;E<Jn.length;E++){const P=Jn[E],G=aa[E];P.cd=Math.max(0,P.cd-d);const te=()=>{for(let ne=0;ne<10;ne++){const Se=-9.2+ut(-2.2,2.2),$e=-3+ut(-1.8,2.2);if(!$(Se,$e)){P.tx=Se,P.tz=$e;return}}P.tx=-7.8,P.tz=-2.2};if(P.task==="idle"&&(P.wait-=d,P.wait<=0&&P.cd<=0)){let ne=!1;for(let Se=0;Se<Un.length;Se++)if(Un[Se].state==="ready"&&!Ac("harvest",Se,E)){P.task="harvest",P.target=Se,ne=!0;break}if(!ne){for(let Se=0;Se<Di.length;Se++)if(!Ac("egg",Se,E)){P.task="egg",P.target=Se,ne=!0;break}}if(!ne)for(let Se=0;Se<En.length;Se++){const $e=En[Se];if($e.kind!=="chicken"&&!$e.baby&&$e.timer<=0&&!Ac("animal",Se,E)){P.task="animal",P.target=Se,ne=!0;break}}if(!ne&&(_n>0||h))for(let Se=0;Se<Un.length;Se++){const $e=Un[Se];if($e.state==="growing"&&!$e.watered&&!Ac("water",Se,E)){P.task="water",P.target=Se,ne=!0;break}}ne||(te(),P.wait=ut(1.2,2.4),P.cd=.6)}let Q=P.tx,ye=P.tz,Pe=.35,Ue=!1,He=!1;const Le=Li.find(ne=>ne.built&&ne.id!==0&&P.x>=ne.x1+.2&&P.x<=ne.x2-.2&&P.z>=ne.z1+.2&&P.z<=ne.z2-.2);if(Le){let ne=P.task==="idle";if(!ne){if(P.task==="harvest"||P.task==="water"){const Se=Un[P.target];Se&&(ne=!(Se.x>=Le.x1&&Se.x<=Le.x2&&Se.z>=Le.z1&&Se.z<=Le.z2))}else if(P.task==="animal"){const Se=En[P.target];Se&&(ne=Se.penId!==Le.id)}else if(P.task==="egg"){const Se=Di[P.target];Se&&(ne=!(Se.x>=Le.x1&&Se.x<=Le.x2&&Se.z>=Le.z1&&Se.z<=Le.z2))}}if(ne){const Se=Le.gateX,$e=Le.z2+.9,nt=Le.z2-.8,at=Math.hypot(P.x-Se,P.z-nt)<1;Q=Se,ye=at?$e:nt,Pe=.35,He=!0}}if(!He){if(P.task==="harvest"||P.task==="water"){const ne=Un[P.target];!ne||P.task==="harvest"&&ne.state!=="ready"||P.task==="water"&&!(ne.state==="growing"&&!ne.watered)?(P.task="idle",P.wait=.2):(Q=ne.x,ye=ne.z+.55,Pe=.55,Ue=Math.hypot(P.x-Q,P.z-ye)<Pe)}else if(P.task==="animal"){const ne=En[P.target];if(!ne||ne.kind==="chicken"||ne.baby||ne.timer>0)P.task="idle",P.wait=.2;else{const Se=Ps(ne.penId),$e=ne.x,nt=ne.z+(ne.kind==="cow"?.9:.7);if(P.x>=Se.x1+.2&&P.x<=Se.x2-.2&&P.z>=Se.z1+.2&&P.z<=Se.z2-.2)Q=$e,ye=nt,Pe=.85,Ue=Math.hypot(P.x-$e,P.z-nt)<.95;else{const ft=Se.gateX,vt=Se.z2+.8,mt=Se.z2-.9,Ht=Math.hypot(P.x-ft,P.z-vt)<1;Q=ft,ye=Ht?mt:vt,Pe=.35,Ue=!1}}}else if(P.task==="egg"){const ne=Di[P.target];if(!ne)P.task="idle",P.wait=.2;else{const Se=Li.find($e=>ne.x>=$e.x1&&ne.x<=$e.x2&&ne.z>=$e.z1&&ne.z<=$e.z2)??null;if(Se)if(P.x>=Se.x1+.2&&P.x<=Se.x2-.2&&P.z>=Se.z1+.2&&P.z<=Se.z2-.2)Q=ne.x,ye=ne.z,Pe=.6,Ue=Math.hypot(P.x-ne.x,P.z-ne.z)<.7;else{const nt=Se.gateX,at=Se.z2+.8,ft=Se.z2-.9,vt=Math.hypot(P.x-nt,P.z-at)<1;Q=nt,ye=vt?ft:at,Pe=.35,Ue=!1}else Q=ne.x,ye=ne.z,Pe=.6,Ue=Math.hypot(P.x-Q,P.z-ye)<Pe}}}if(Ue){if(P.move=xs(P.move,0,10,d),P.workT+=d,P.workT>.45){if(P.task==="harvest"){const ne=Un[P.target];ne&&ne.state==="ready"&&(ud(ne),Qt(new O(ne.x,1.8,ne.z),"?","#fff2b8",16,.9))}else if(P.task==="water"){const ne=Un[P.target];ne&&ne.state==="growing"&&!ne.watered&&md(ne)&&Qt(new O(ne.x,1.8,ne.z),"??","#cfefff",16,.9)}else if(P.task==="animal"){const ne=En[P.target];ne&&ne.kind!=="chicken"&&ne.timer<=0&&(hd(ne),Qt(new O(ne.x,2.2,ne.z),"?","#fff2b8",16,.9))}else if(P.task==="egg"){const ne=Di[P.target];if(ne){wi(6),ei.animalGoods++,Qt(new O(ne.x,.95,ne.z),"+6 🪙","#ffd84a",18),Fn(new O(ne.x,.35,ne.z),[16767050,16774872,16769902],7,2.2),Rt.egg(),ne.group.removeFromParent();const Se=P.target;Di.splice(Se,1);for(const $e of Jn)$e.task==="egg"&&($e.target===Se?($e.task="idle",$e.target=-1):$e.target>Se&&$e.target--)}}P.task="idle",P.target=-1,P.workT=0,P.wait=ut(.4,1),P.cd=.4}}else{P.workT=0;const ne=Q-P.x,Se=ye-P.z,$e=Math.hypot(ne,Se);if($e>Pe){const at=P.x,ft=P.z,vt=Math.min($e-Pe*.5,2.4*d),mt=P.x+ne/$e*vt,Ht=P.z+Se/$e*vt;let bn=!1,Lt=!1;if($(mt,P.z)||(P.x=mt,bn=!0),$(P.x,Ht)||(P.z=Ht,Lt=!0),!bn&&!Lt){const F=-Se/$e*vt,We=ne/$e*vt,Mt=Math.random()<.5?1:-1;$(P.x+F*Mt,P.z+We*Mt)?$(P.x-F*Mt,P.z-We*Mt)?(P.task="idle",P.target=-1,P.wait=.8,P.cd=1,te()):(P.x-=F*Mt,P.z-=We*Mt,bn=!0):(P.x+=F*Mt,P.z+=We*Mt,bn=!0)}const qn=Math.hypot(P.x-at,P.z-ft);P.move=xs(P.move,qn>5e-4?1:0,10,d),P.phase+=qn*3.4,qn>1e-4&&(P.yaw=bo(P.yaw,Math.atan2(P.x-at,P.z-ft),1-Math.exp(-10*d)))}else P.move=xs(P.move,0,10,d),P.task==="idle"&&(P.wait-=d*.5)}if(G){G.group.visible=!de,G.group.position.set(P.x,0,P.z),G.group.rotation.y=P.yaw;const ne=Math.sin(P.phase)*.6*P.move;G.legs[0].rotation.x=ne,G.legs[1].rotation.x=-ne,G.arms[0].rotation.x=-ne*.8,G.arms[1].rotation.x=ne*.8,G.head.rotation.y=Math.sin(Yt*.9+E)*.15*(1-P.move),G.group.position.y=Math.abs(Math.sin(P.phase))*.04*P.move}}};function Qm(d){const E=Jt(d,0,.05);!oa&&r.has("KeyP")&&od(!Ds),r.has("KeyT")&&ad(),r.has("KeyM")&&cd();const P=Ds||oa,G=P?0:E*Ca[qr];Yt+=G,f+=G*1.5,Math.floor(f)!==nd&&(nd=Math.floor(f),rd());const te=.5-.5*Math.cos(f%1440/1440*es),Q=de;ce.intensity=Q?.25:(1.55+.95*te)*(1-.38*bi),xe.intensity=Q?1.15:(.85+.45*te)*(1-.22*bi),Ne.intensity=Q?.15:(.25+.25*te)*(1-.2*bi);const ye=Jt(1-te*1.15,0,.55);Q?(s.background=new gt(15984328),s.fog=null,xe.color.setHSL(.1,.25,.95),xe.groundColor.setHSL(.08,.2,.45)):(s.fog instanceof _r||(s.fog=new _r(14676991,28,78)),s.fog.color.setHSL(.58,.35,Jt(.9-ye*.55-bi*.12,.18,.92)),s.fog.near=26-bi*6,s.fog.far=78-bi*18,s.background=V,xe.color.setHSL(.58,.25,Jt(.92-ye*.45,.25,.95)),xe.groundColor.setHSL(.28,.28,Jt(.45-ye*.2,.12,.5))),se.opacity=Q?0:1-bi*.35,se.transparent=!0,se.emissiveIntensity=.15+te*.25,se.color.setHSL(0,0,Jt(1-ye*.35,.55,1)),Xr.visible=!Q&&bi>.01;const Pe=.1;ca-=G;const Ue=10;if(Kr=Kr-G,Kr<=0&&(Kr=Ue,!h&&Math.random()<Pe*(Ue/60))){h=!0,_c=ut(120,600),ca=_c;for(const at of Un)at.state==="growing"&&!at.watered&&(at.watered=!0,at.waterDrop.visible=!0);zt("🌧️ ¡Empieza a llover! Tus cultivos se riegan solos y el barril se llena",2.6)}if(h&&ca<=0&&(h=!1,zt("🌤️ Vuelve a salir el sol",1.8)),bi=xs(bi,h?1:0,2.2,E),Xr.visible=!de&&bi>.01,ge.intensity=de?1.4:0,bi>.01&&G>0){const at=15*G;for(let ft=0;ft<Zl;ft++){let vt=fs[ft*6+1]-at;vt<0&&(vt+=Zh),fs[ft*6+1]=vt,fs[ft*6+4]=vt-.45}Jl.needsUpdate=!0}Xr.visible&&(Qh.opacity=.46*bi),h&&(_n=Jt(_n+G*.8,0,Qn));const He=Jt(_n/Qn,0,1),Le=Math.max(.02,He);Nh.scale.set(1,Le,1),Nh.position.y=.15+.66*Le/2,Uh.scale.y=Math.max(.05,He*12),Uh.position.y=.19+.06*Math.max(.05,He*12)/2,Dm(E,te),Yr-=E,Yr<=0&&(Tc(),Yr=20);const ne=Zm();xd=ne.w,vd=ne.h,ae.textContent=`💧 Agua: ${Math.floor(_n)}/${Qn}`,ae.style.display=de?"none":"block";const Se=e.aspect||1,$e=de?45:40;if(e.fov!==$e&&(e.fov=$e,e.near=.1,e.far=de?40:160,e.updateProjectionMatrix()),de){const vt=Math.cos(Re.pitch);e.position.set(Re.x,1.62,Re.z),e.lookAt(Re.x+Math.sin(Re.yaw)*vt*2.2,1.62+Math.sin(Re.pitch)*2.2,Re.z+Math.cos(Re.yaw)*vt*2.2)}else{const at=Jt(13.6/(Math.tan(ri.degToRad($e/2))*Se),22,40),ft=ri.degToRad(50),vt=Jt(Re.x,-8.5,10.5),mt=Jt(Re.z,-6.5,6.5);ms.x=xs(ms.x,vt,4.5,E),ms.z=xs(ms.z,mt,4.5,E);const Ht=ms.x,bn=ms.z;e.position.set(Ht,.6+Math.sin(ft)*at,bn+Math.cos(ft)*at),e.lookAt(Ht,.6,bn)}e.updateMatrixWorld();const nt=r.has("Digit1")?0:r.has("Digit2")?1:r.has("Digit3")?2:r.has("Digit4")?3:r.has("Digit5")?4:-1;if(nt>=0)if(!de&&ps&&ps.kind==="buy"&&ps.penId!=null&&nt<=3){const ft=["chicken","sheep","cow","pig"][nt];fd(ft,ps.penId)}else if(!de&&ps&&ps.kind==="truck"){const at=["wheat","carrot","berry","pumpkin","melon"],ft=nt,vt=at[ft];xi[vt]>0?(xi[vt]--,Xt[vt]++,pa(),Vl(),Rt.plant(),Qt(new O(-11.2,1.2,3),`${vs[ft].icon} cargado`,"#ffe36e",16,.8)):(Rt.error(),zt(`No tienes ${vs[ft].name.toLowerCase()} en la despensa`,1.2))}else nt!==Is&&(Is=nt,Sc());if(P){j.style.display="none",fa="";for(const at of Un)at.frame.visible=!1;ps=null}else{let at=0;if(de){let F=0;(i.has("KeyA")||i.has("ArrowLeft"))&&(F-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(F+=1);let We=0;if((i.has("KeyW")||i.has("ArrowUp"))&&(We+=1),(i.has("KeyS")||i.has("ArrowDown"))&&(We-=1),Re.yaw+=F*G*2.6,We!==0){const Mt=(i.has("ShiftLeft")||i.has("ShiftRight")?4.2:2.8)*We,pn=Re.x,Hn=Re.z,Ki=Re.x+Math.sin(Re.yaw)*Mt*G;$(Ki,Re.z)||(Re.x=Ki);const Fs=Re.z+Math.cos(Re.yaw)*Mt*G;$(Re.x,Fs)||(Re.z=Fs),at=Math.hypot(Re.x-pn,Re.z-Hn)}}else{let F=0,We=0;(i.has("KeyW")||i.has("ArrowUp"))&&(We-=1),(i.has("KeyS")||i.has("ArrowDown"))&&(We+=1),(i.has("KeyA")||i.has("ArrowLeft"))&&(F-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(F+=1);const Mt=Math.hypot(F,We);if(Mt>0){F/=Mt,We/=Mt;const pn=i.has("ShiftLeft")||i.has("ShiftRight")?6.3:4.3,Hn=Re.x,Ki=Re.z,Fs=Re.x+F*pn*G;$(Fs,Re.z)||(Re.x=Fs);const vi=Re.z+We*pn*G;$(Re.x,vi)||(Re.z=vi),at=Math.hypot(Re.x-Hn,Re.z-Ki),Re.yaw=bo(Re.yaw,Math.atan2(F,We),1-Math.exp(-14*G))}}Re.phase+=at*3.2,Re.move=xs(Re.move,at>1e-4?1:0,12,G),Re.act=Math.max(0,Re.act-G*3.2),Ls.position.set(Re.x,0,Re.z),Ls.rotation.y=Re.yaw,Ls.visible=!de;const ft=Math.sin(Re.phase)*.7*Re.move;if(gc[0].rotation.x=ft,gc[1].rotation.x=-ft,ra[0].rotation.x=-ft*.85,ra[1].rotation.x=ft*.85,ra[0].rotation.z=.14+Math.sin(Yt*1.8)*.025,ra[1].rotation.z=-.14-Math.sin(Yt*1.8)*.025,ls.position.y=Math.abs(Math.sin(Re.phase))*.055*Re.move+Math.sin(Yt*2)*.006,ls.rotation.x=Re.move*.06,us.rotation.y=Math.sin(Yt*.8)*.08*(1-Re.move),tr){const F=Re.move;if(Kl){const We=Kl,Mt=Math.sin(Re.phase),pn=Re.act>0?Math.sin(Jt(1-Re.act,0,1)*Math.PI):0;We.hips.position.y=-.44+Math.abs(Mt)*.045*F+Math.sin(Yt*2.2)*.006,We.hips.rotation.x=F*.08+pn*.2,We.hips.rotation.z=Mt*.04*F,We.legL.rotation.x=Mt*.72*F,We.legR.rotation.x=-Mt*.72*F,We.armL.rotation.x=-Mt*.62*F+Math.sin(Yt*1.7)*.05*(1-F)-pn*1.5,We.armR.rotation.x=Mt*.62*F-Math.sin(Yt*1.7)*.05*(1-F)-pn*1.5,We.armL.rotation.z=-1.2-pn*.25,We.armR.rotation.z=1.2+pn*.25,We.head.rotation.x=-.03*F+Math.sin(Yt*1.3)*.03*(1-F)+pn*.22,We.head.rotation.y=Math.sin(Yt*.8)*.12*(1-F),tr.position.y=0,tr.rotation.set(0,0,0)}else tr.position.y=Math.abs(Math.sin(Re.phase))*.07*F+Math.sin(Yt*2)*.008,tr.rotation.x=F*.1+Math.sin(Re.phase*2)*.025*F,tr.rotation.z=Math.sin(Re.phase)*.055*F,tr.rotation.y=Math.sin(Yt*.8)*.06*(1-F)}{const F=Re.x-Pt.x,We=Re.z-Pt.z,Mt=Math.hypot(F,We);let pn=0;if(Mt>1.75){const vi=Math.min(6.4,2.5+(Mt-1.75)*1.9),ks=Pt.x,ir=Pt.z,Rc=Pt.x+F/Mt*vi*G;$(Rc,Pt.z)||(Pt.x=Rc);const Cc=Pt.z+We/Mt*vi*G;$(Pt.x,Cc)||(Pt.z=Cc),pn=Math.hypot(Pt.x-ks,Pt.z-ir),Pt.yaw=bo(Pt.yaw,Math.atan2(F,We),1-Math.exp(-10*G)),Pt.phase+=pn*4.2}else Mt>.5&&(Pt.yaw=bo(Pt.yaw,Math.atan2(F,We),1-Math.exp(-4*G)));if(Mt>11&&!$(Re.x,Re.z)){const vi=Re.x-Math.sin(Re.yaw)*1.8,ks=Re.z-Math.cos(Re.yaw)*1.8;$(vi,ks)||(Pt.x=vi,Pt.z=ks)}const Hn=pn>5e-4||Mt>1.75;Pt.happy>0&&(Pt.happy=Math.max(0,Pt.happy-G));const Ki=Pt.happy>0,Fs=Ki?Math.abs(Math.sin(Yt*9))*.22:0;$i.position.set(Pt.x,(Hn?Math.abs(Math.sin(Pt.phase))*.07:0)+Fs,Pt.z),$i.rotation.y=Pt.yaw+(Ki?Math.sin(Yt*9)*.35:0),vc.rotation.y=Math.sin(Yt*(Ki?24:Hn?16:7))*(Ki?.7:Hn?.55:.35),nr.rotation.x=Hn?Math.sin(Pt.phase*2)*.08:-.08+Math.sin(Yt*2)*.03,yc&&(yc.rotation.z=Hn?Math.sin(Pt.phase)*.06:0,yc.rotation.x=Hn?Math.abs(Math.sin(Pt.phase))*.06:Math.sin(Yt*1.6)*.015)}const vt=Math.hypot(Re.x+6.2,Re.z+3.1)<2.5;oe.rotation.y=xs(oe.rotation.y,vt?1.25:0,7,G),la<1&&(la=Math.min(1,la+G*2.4),en.scale.setScalar(.9+.1*Qp(la)));for(const F of Un){if(F.state==="growing"){F.t+=G;const We=F.watered,Mt=1+(te-.5)*1,pn=We?F.crop.grow*.5*Mt:F.crop.grow*Mt,Hn=F.t>=pn?2:F.t>=pn*.45?1:0;Hn!==F.stage&&(F.stage=Hn,as(F,Hn)),F.t>=pn&&(F.state="ready",F.glow.visible=!0,Qt(new O(F.x,1.05,F.z),"¡Listo! ✨","#ffe36e",15,.9),Math.hypot(Re.x-F.x,Re.z-F.z)<9&&Rt.ready())}F.cropGroup&&(F.pop<1&&(F.pop=Math.min(1,F.pop+G*4.6)),F.cropGroup.rotation.z=Math.sin(Yt*1.7+F.col*1.3+F.row*.8)*(F.state==="ready"?.04:.022),F.cropGroup.position.y=.16+(F.state==="ready"?Math.sin(Yt*2.6+F.col+F.row)*.02:0),F.cropGroup.scale.setScalar(Math.max(.01,Qp(F.pop)))),F.state==="ready"&&(F.glowMat.opacity=.5+.3*Math.sin(Yt*4+F.col+F.row),F.sparkleT-=G,F.sparkleT<=0&&(F.sparkleT=ut(1.2,2.4),Math.abs(F.x-Re.x)+Math.abs(F.z-Re.z)<11&&Qt(new O(F.x+ut(-.3,.3),1.15,F.z+ut(-.2,.2)),"✨","#fff3a8",14,.85)))}for(const F of En){F.baby&&(F.grow=Math.min(1,F.grow+G/120),F.grow>=1&&(F.baby=!1,Qt(new O(F.x,1.2,F.z),"🐣 ¡Creció!","#ffe36e",18))),F.breedCd=Math.max(0,F.breedCd-G),F.kind==="chicken"?F.baby||(F.timer<=0?Di.length<8?(Hm(F),F.timer=ut(11,16)):F.timer=.6:F.timer-=G):F.eat<=0&&!F.baby&&(F.timer=Math.max(0,F.timer-G));let We=!1;const Mt=F.slot%5,pn=7.02+Mt*.29,Hn=1.92+Mt%2*.12;if(F.eat>0)F.eat-=G,We=Wh(F,pn,Hn,F.kind==="chicken"?2.7:F.kind==="sheep"?2:F.kind==="pig"?1.25:1.5,G),We||(F.yaw=bo(F.yaw,0,1-Math.exp(-8*G)),F.head.rotation.x=.5+Math.sin(Yt*7+F.slot)*.1);else if(F.wait>0)F.wait-=G;else if(F.hasTarget)We=Wh(F,F.tx,F.tz,F.speed,G),We||(F.hasTarget=!1,F.wait=ut(1.1,3.2));else{const vi=Ps(F.penId),ks=F.kind==="cow",ir=vi.x1+(ks?1.2:.8),Rc=vi.x2-(ks?1.2:.8),Cc=vi.z1+.8,eg=vi.z2-.8;for(let yd=0;yd<14&&!F.hasTarget;yd++){const au=ut(ir,Rc),cu=ut(Cc,eg);Am(F.penId,au,cu)&&Math.hypot(au-F.x,cu-F.z)>.7&&(F.tx=au,F.tz=cu,F.hasTarget=!0)}F.hasTarget||(F.wait=.4)}const Ki=We?Math.abs(Math.sin(F.phase))*(F.kind==="chicken"?.045:F.kind==="cow"?.05:.02):0,Fs=F.baby?.55+.45*F.grow:1;if(F.group.scale.setScalar(Fs),F.group.position.set(F.x,Ki,F.z),F.group.rotation.y=F.yaw,F.kind==="chicken"?(F.group.rotation.z=We?Math.sin(F.phase)*.1:0,F.eat<=0&&(F.head.rotation.x=We?Math.sin(F.phase*2)*.12:Math.max(0,Math.sin(Yt*2.6+F.slot*1.9))**3*.85)):F.kind==="sheep"&&F.fluff?(F.fluff.scale.setScalar(.42+.58*Jt(1-F.timer/Ql,0,1)),F.head.rotation.x=We?Math.sin(F.phase*2)*.08:.06*Math.sin(Yt*1.4+F.slot)):(F.tail&&(F.tail.rotation.z=Math.sin(Yt*4.5+F.slot)*.35),F.eat<=0&&(F.head.rotation.x=We?Math.sin(F.phase*2)*.05:0)),F.glb){const ks=F.eat>0&&Math.hypot(F.x-pn,F.z-Hn)<.4?.23+Math.sin(Yt*7+F.slot)*.05:We?Math.sin(F.phase*2)*.045:Math.sin(Yt*1.3+F.slot)*.015;if(F.glb.rotation.x=xs(F.glb.rotation.x,ks,10,G),F.kind==="sheep"&&F.glb.scale.setScalar(.84+.16*Jt(1-F.timer/Ql,0,1)),(F.kind==="cow"||F.kind==="pig")&&(F.glb.rotation.y=Math.sin(Yt*1.1+F.slot)*.04),F.legs){F.gait=xs(F.gait,We?1:0,9,G);const ir=Math.sin(F.phase*2)*.58*F.gait;F.legs[0].rotation.x=ir,F.legs[1].rotation.x=-ir,F.legs[2].rotation.x=-ir,F.legs[3].rotation.x=ir,F.glb.rotation.z=Math.sin(F.phase)*.035*F.gait}}}for(let F=Di.length-1;F>=0;F--){const We=Di[F];if(We.age+=G,We.group.scale.setScalar(Math.min(1,.15+We.age*3.2)*(1+Math.sin(We.age*5)*.035)),We.group.position.y=.1+Math.sin(We.age*3+We.x)*.015,Math.hypot(Re.x-We.x,Re.z-We.z)<.74){wi(6),ei.animalGoods++,Qt(new O(We.x,.95,We.z),"+6 🥚","#ffd84a",18),Fn(new O(We.x,.35,We.z),[16767050,16774872,16769902],7,2.2),Rt.egg(),We.group.removeFromParent(),Di.splice(F,1);for(const Mt of Jn)Mt.task==="egg"&&(Mt.target===F?(Mt.task="idle",Mt.target=-1):Mt.target>F&&Mt.target--)}}if(Ii>0&&(Ii-=G,Ii<=0&&(Ii=0,Sr.visible=!0,ti())),de||Jm(G),qt.state!=="idle"&&(Math.hypot(Re.x-10.2,Re.z-6.6)>3.7?(qt.state="idle",qt.t=0,Te.visible=!1,je.visible=!1):qt.state==="cast"?(qt.t-=G,qt.t<=0&&(qt.state="bite",qt.t=.95,Rt.bite(),Qt(new O(qt.x,.7,qt.z),"¡Pica! 🎣","#ffe36e",20,.9))):(qt.t-=G,qt.t<=0&&(qt.state="idle",Te.visible=!1,je.visible=!1,zt("Se escapó el pez… 🐟",1.6)))),Te.visible){Te.position.y=.06+Math.sin(Yt*5.5)*.018+(qt.state==="bite"?Math.abs(Math.sin(Yt*22))*.07:0);const F=1.5+Math.sin(Yt*(qt.state==="bite"?12:4.2))*.25;je.scale.set(F,F,1),je.position.set(qt.x,.045,qt.z)}ps=qm(),(r.has("KeyE")||r.has("Space")||r.has("MouseLeft"))&&Km(),r.has("KeyF")&&dd();let mt="",Ht=!1,bn=!1;for(const F of Un)F.frame.visible=!1;const Lt=ps;if(Lt){if(Lt.kind==="plot"&&Lt.plot){const F=Lt.plot;if(F.frame.visible=!0,Kn.set(F.x,1.15,F.z),F.state==="empty"){const We=vs[Is];cn>=We.cost?mt=`<kbd>E</kbd>Plantar ${We.icon} ${We.name}<span class="cost">${We.cost} 🪙</span>`:(Ht=!0,mt=`Sin monedas para ${We.icon} ${We.name} (${We.cost} 🪙)`)}else if(F.state==="growing"){const We=Math.max(0,F.crop.grow-F.t),Mt=Math.round(Jt(F.t/F.crop.grow,0,1)*100);F.watered?(Ht=!0,mt=`💧 ${F.crop.icon} ${F.crop.name} · ${Math.ceil(We)} s<span class="bar"><i style="width:${Mt}%"></i></span>`):mt=`<kbd>E</kbd>Regar ${F.crop.icon} ${F.crop.name}<span class="gain">+30%</span><span class="bar"><i style="width:${Mt}%"></i></span>`}else mt=`<kbd>E</kbd>Cosechar ${F.crop.icon} ${F.crop.name}<span class="gain">+1 a despensa</span>`}else if(Lt.kind==="door")Kn.set(-6.2,2.8,-2.95),mt="<kbd>E</kbd>Entrar en la casa 🛖";else if(Lt.kind==="exit")Kn.set(60,1.1,62.15),mt="<kbd>E</kbd>Salir a la granja 🌿";else if(Lt.kind==="workbench"){Kn.set(62.1,1.3,58.2);const F=tu();dn>=3?(Ht=!0,mt="🏡 ¡Casa al máximo nivel!"):cn>=F?mt=`<kbd>E</kbd>Mejorar casa · nivel ${dn+1}<span class="cost">${F} 🪙</span>`:(Ht=!0,mt=`🛠️ Mejorar a nivel ${dn+1} · faltan ${F-cn} 🪙`)}else if(Lt.kind==="homeitem"&&Lt.item){const F=nu.find(We=>We.key===Lt.item);F&&(Kn.set(60+F.x,1.2,60+F.z),dn<F.level?(Ht=!0,mt=`${F.icon} ${F.label} · requiere nivel ${F.level}`):cn>=F.cost?mt=`<kbd>E</kbd>Construir ${F.icon} ${F.label}<span class="cost">${F.cost} 🪙</span>`:(Ht=!0,mt=`${F.icon} ${F.label} · faltan ${F.cost-cn} 🪙`))}else if(Lt.kind==="trough")Kn.set(7.75,1.3,2.65),Ii<=0?mt='<kbd>E</kbd>Llenar el comedero<span class="gain">gratis</span>':(Ht=!0,mt=`🌾 Comedero listo en ${Math.ceil(Ii)} s`);else if(Lt.kind==="barrel")Kn.set(-2.6,1.5,-5.5),_n>=Qn?(Ht=!0,mt=`💧 Barril lleno (${_n}/${Qn})`):mt=`<kbd>E</kbd>Recoger agua del barril<span class="gain">+8 💧</span><span class="cost">${_n}/${Qn}</span>`;else if(Lt.animal){const F=Lt.animal;Kn.set(F.x,F.kind==="cow"?2.25:F.kind==="pig"?1.3:1.5,F.z),F.kind==="chicken"?mt='<kbd>E</kbd>Mover gallina a otro corral<span class="cost">📦</span>':F.baby?mt=`<kbd>E</kbd>Mover bebé ${F.kind==="cow"?"ternero":F.kind==="sheep"?"cordero":"lechón"}<span class="cost">${Math.round(F.grow*100)}%</span>`:F.kind==="cow"?F.timer<=0?mt='<kbd>E</kbd>Ordeñar vaca<span class="gain">+14 🪙</span>':mt=`<kbd>E</kbd>Mover vaca · leche en ${Math.ceil(F.timer)}s<span class="cost">📦</span>`:F.kind==="pig"?F.timer<=0?mt='<kbd>E</kbd>Recoger trufa<span class="gain">+12 🪙</span>':mt=`<kbd>E</kbd>Mover cerdo · trufa en ${Math.ceil(F.timer)}s<span class="cost">📦</span>`:F.timer<=0?mt='<kbd>E</kbd>Esquilar oveja<span class="gain">+18 🪙</span>':mt=`<kbd>E</kbd>Mover oveja · lana en ${Math.ceil(F.timer)}s<span class="cost">📦</span>`}else if(Lt.kind==="pond")Kn.set(qt.x,.5,qt.z),qt.state==="bite"?(bn=!0,mt="<kbd>E</kbd>¡Tira del anzuelo ahora!"):qt.state==="cast"?(Ht=!0,mt="🎣 Esperando que pique…"):_n<Qn?mt=`<kbd>E</kbd>Recoger agua del estanque<span class="gain">llenar 💧</span><span class="cost">${_n}/${Qn}</span>`:mt="<kbd>E</kbd>Pescar en el estanque 🎣";else if(Lt.kind==="dog")Kn.set(Pt.x,1.2,Pt.z),mt="<kbd>E</kbd>Acariciar a Toby 🐶";else if(Lt.kind==="truck"){Kn.set(-10.4,1.8,3);const F=Xt.wheat+Xt.carrot+Xt.berry+Xt.pumpkin+Xt.melon,We=Xt.wheat*ds.wheat+Xt.carrot*ds.carrot+Xt.berry*ds.berry+Xt.pumpkin*ds.pumpkin+Xt.melon*ds.melon;F>0?mt=`<kbd>1</kbd>-<kbd>5</kbd> cargar · <kbd>E</kbd> vender carga<span class="gain">+${We} 🪙</span>`:mt='<kbd>1</kbd>🌾6 <kbd>2</kbd>🥕14 <kbd>3</kbd>🍓24 <kbd>4</kbd>🎃30 <kbd>5</kbd>🍈35 <span class="cost">cargar</span>'}else if(Lt.kind==="hire")Kn.set(-9.4,1.9,-3.8),Jn.length>=jr?(Ht=!0,mt=`👷 Empleados: ${Jn.length}/${jr} (completo)`):cn>=$r?mt=`<kbd>E</kbd>Contratar empleado ${Jn.length}/${jr}<span class="cost">${$r} 🪙</span>`:(Ht=!0,mt=`👷 Contratar empleado · faltan ${$r-cn} 🪙`);else if(Lt.kind==="pen"&&Lt.penId!=null){const F=Ps(Lt.penId);Kn.set(F.gateX,1.8,F.z2+.4),cn>=F.cost?mt=`<kbd>E</kbd>Construir ${F.name}<span class="cost">${F.cost} 🪙</span>`:(Ht=!0,mt=`🪵 ${F.name} · faltan ${F.cost-cn} 🪙`)}else if(Lt.kind==="buy"&&Lt.penId!=null){const F=Ps(Lt.penId);Kn.set(F.gateX,1.8,F.z2+.4),mt=`<kbd>1</kbd>🐔25 <kbd>2</kbd>🐑45 <kbd>3</kbd>🐄90 <kbd>4</kbd>🐷60 <span class="cost">${ac(F.id).length}/${cc(F.id)}</span>`}}if(mt){const F=mt+(Ht?"|s":bn?"|a":"|n");F!==fa&&(fa=F,j.innerHTML=mt.replace(/🪙/g,l),j.classList.toggle("soft",Ht),j.classList.toggle("alert",bn),j.style.display="flex");const We=ou(Kn.x,Kn.y,Kn.z);j.style.transform=`translate(-50%,-100%) translate(${We.x.toFixed(1)}px,${(We.y-12).toFixed(1)}px)`}else fa!==""&&(fa="",j.style.display="none");for(const F of En)F.bubble&&ma(F.bubble,F.x,F.kind==="cow"?2.85:F.kind==="pig"?1.45:2,F.z,!de&&F.timer<=0&&F.eat<=0);ma(Ie,-6.2,dn===1?4.8:6.6,-5.9,!de&&dn<3&&cn>=tu()),ma(oc,-9.4,3.8,-3.8,!de&&Jn.length<jr),Fh.textContent=`💧 ${Math.floor(_n)}/${Qn}`,ma(Fh,-2.6,2.2,-5.5,!de);const qn=Xt.wheat+Xt.carrot+Xt.berry+Xt.pumpkin+Xt.melon;Oh.textContent=qn>0?`🚚 ${qn}`:"🚚",ma(Oh,-10.4,2.8,3,!de);for(const F of U)F.g.position.x=F.baseX+Math.sin(Yt*F.sp+F.phase)*1.6;for(const F of $h){const We=Yt*F.sp+F.ph;F.g.position.set(F.cx+Math.cos(We)*F.r+Math.sin(We*2.3)*.4,.9+Math.sin(We*3)*.25,F.cz+Math.sin(We*1.4)*F.r*.7),F.g.rotation.y=Math.sin(We)*.6;const Mt=Math.sin(Yt*22+F.ph)*.85;F.w1.rotation.z=Mt,F.w2.rotation.z=-Mt}if(su-=G,su<=0){su=.5;const F=iu.find(We=>We.life<=0);if(F){const We=-6.2+(dn===1?1.7:1.45),Mt=dn===1?4.52:6.16;F.m.position.set(We+ut(-.08,.08),Mt,-6-.85),F.v.set(ut(-.18,.26),ut(.75,1.05),ut(-.06,.1)),F.max=F.life=ut(2,2.8),F.m.visible=!0}}for(const F of iu){if(F.life<=0){F.m.visible&&(F.m.visible=!1);continue}F.life-=G;const We=Jt(1-F.life/F.max,0,1);F.m.position.addScaledVector(F.v,G),F.m.scale.setScalar(.2+We*.85),F.mt.opacity=(1-We)*.62,F.life<=0&&(F.m.visible=!1)}for(const F of wc){if(F.life<=0)continue;if(F.life-=G,F.life<=0){F.mesh.visible=!1;continue}F.v.y-=9.5*G,F.mesh.position.addScaledVector(F.v,G);const We=.06;F.mesh.position.y<We&&(F.mesh.position.y=We,F.v.y*=-.35,F.v.x*=.6,F.v.z*=.6),F.mesh.rotation.x+=F.spin.x*G,F.mesh.rotation.y+=F.spin.y*G,F.mesh.rotation.z+=F.spin.z*G,F.mesh.scale.setScalar(Math.max(.005,F.mesh.scale.x*(1-G*.9)))}for(let F=Zr.length-1;F>=0;F--){const We=Zr[F];if(We.life-=G,We.life<=0){We.el.remove(),Zr.splice(F,1);continue}We.pos.y+=We.vel*G,We.vel=Math.max(.25,We.vel-G*.9);const Mt=ou(We.pos.x,We.pos.y,We.pos.z),pn=1-We.life/We.max,Hn=pn<.16?.55+pn/.16*.6:1.15-Math.min(.15,(pn-.16)*.45);We.el.style.transform=`translate(-50%,-50%) translate(${Mt.x.toFixed(1)}px,${Mt.y.toFixed(1)}px) scale(${Hn.toFixed(3)})`,We.el.style.opacity=(pn>.7?Jt((1-pn)/.3,0,1):1).toFixed(2)}if(Us<Qr.length&&Qr[Us].done()){const F=Us===Qr.length-1;Us++,sd(),zt(F?"¡Objetivo final completado! 🌟":"¡Objetivo completado! 🎉",2.2),Rt.goal()}}bc=Math.max(0,bc-E*3.6),Ns=Math.max(0,Ns-E*2.2),x.style.transform=`scale(${(1+bc*.16).toFixed(3)}) rotate(${(Math.sin(Yt*55)*Ns*7).toFixed(2)}deg)`,ua=Math.max(0,ua-E*2.5),z.style.transform=`translateX(-50%) scale(${(1+ua*.07).toFixed(3)})`,Mc>0&&(Mc-=E,N.style.opacity=Jt(Mc/.35,0,1).toFixed(2))}return{update:Qm,state:()=>({coins:cn,seed:vs[Is].id,houseLevel:dn,feedReady:Ii<=0,plots:Un.map(d=>d.state==="empty"?"empty":`${d.crop.id}:${d.state}:${Math.round(Jt(d.state==="growing"?d.t/d.crop.grow:1,0,1)*100)}%`),animals:En.map(d=>`${d.kind}:${d.timer<=0?"ready":Math.ceil(d.timer)}`),eggs:Di.length,player:[Number(Re.x.toFixed(2)),Number(Re.z.toFixed(2))],stats:ei,goal:Us,day:Math.floor(f/1440)+1,clock:`${String(Math.floor(f%1440/60)).padStart(2,"0")}:${String(Math.floor(f%60)).padStart(2,"0")}`,fishing:qt.state,pantry:{...xi}})}};function wM(s){const e=new Set;s.background instanceof Rn&&e.add(s.background),s.environment&&e.add(s.environment),s.traverse(t=>{if(t instanceof Gi&&e.add(t),t instanceof ec&&t.skeleton&&e.add(t.skeleton),t instanceof rc&&e.add(t),"geometry"in t&&t.geometry instanceof on&&e.add(t.geometry),"material"in t){for(const n of[t.material].flat())if(n instanceof Hi){e.add(n);for(const i of Object.values(n))i instanceof Rn&&e.add(i);if(n instanceof On)for(const{value:i}of Object.values(n.uniforms))i instanceof Rn&&e.add(i)}}}),s.clear();for(const t of e)try{t.dispose()}catch(n){console.warn(n)}}function SM(s,e,t){const n=new O0;n.background=new gt(11458026);const i=new jn(55,t,.05,2e3);i.position.set(0,2.8,9),i.lookAt(0,1,0);const r=new AbortController,o=new Set,a=new Set,c={x:0,y:0,dx:0,dy:0},l=document.createElement("div");l.dataset.gameHud="",l.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2";function u(m,x){window.addEventListener(m,M=>{l.isConnected&&!l.hidden&&x(M)},{signal:r.signal})}let f;function h(){r.abort(),l.remove(),n.removeFromParent();try{f?.dispose?.()}catch(m){console.warn(m)}wM(n)}try{if(f=s({scene:n,camera:i,canvas:e,hud:l,keys:o,pressed:a,pointer:c,on:u,signal:r.signal}),typeof f?.update!="function")throw new Error("src/game.ts must return { update(dt) { … } }");if(!n.getObjectByProperty("isLight",!0)){const m=new br(16770493,2.3);m.position.set(4,8,3),n.add(new Ja(15004927,11575703,1.8),m)}return f.update(0),{api:f,scene:n,camera:i,hud:l,keys:o,pressed:a,pointer:c,dispose:h,failed:!1}}catch(m){throw h(),m}}function EM(s,e){const{scene:t,camera:n,canvas:i}=e,r=()=>!e.bridge||e.bridge.getActiveCamera()===n,o=()=>SM(s,i,n.aspect);let a=o(),c=a;const l=new et;l.name="Game",t.add(l);const u=new AbortController,{signal:f}=u;function h(){const w=!r();c.hud.hidden!==w&&(c.hud.hidden=w,w&&x());const T=c.scene,L=c.camera;t.background=T.background,t.environment=T.environment,t.fog=T.fog,L.getWorldPosition(n.position),L.getWorldQuaternion(n.quaternion),n.up.copy(L.up),(n.fov!==L.fov||n.zoom!==L.zoom||n.near!==L.near||n.far!==L.far)&&(n.fov=L.fov,n.zoom=L.zoom,n.near=L.near,n.far=L.far,n.updateProjectionMatrix())}function m(){c.pressed.clear(),c.pointer.dx=c.pointer.dy=0}function x(){c.keys.clear(),m()}function M(w){x(),c.scene.removeFromParent(),c.hud.remove(),c=w,l.add(c.scene),i.parentElement.append(c.hud),h()}try{M(a)}catch(w){throw a.dispose(),l.removeFromParent(),w}function g(w){if(w===(c!==a))return;const T=c;M(w?o():a),w||T.dispose(),e.parts.get("game")?.value===C&&e.bridge?.refreshSceneTree()}function p(){const w=c;M(o()),w===a&&(a=c),w.dispose(),e.parts.get("game")?.value===C&&e.bridge?.refreshSceneTree()}function S(w,T){if(!T)return c.keys.delete(w);c.keys.has(w)||(c.keys.add(w),c.pressed.add(w))}function b(w,T){const L=Number(i.parentElement?.dataset.sensitivity)||1;c.pointer.dx+=w*L,c.pointer.dy+=T*L}function v(w){if(document.pointerLockElement===i){c.pointer.x=c.pointer.y=0;return}const T=i.getBoundingClientRect();!T.width||!T.height||(c.pointer.x=(w.clientX-T.left)*2/T.width-1,c.pointer.y=1-(w.clientY-T.top)*2/T.height)}window.addEventListener("summer:walk",w=>{const T=w.detail;if(!T||T.captured===!1)return x();T.captured===!0&&(c.pointer.x=c.pointer.y=0),Number.isFinite(T.dx)&&Number.isFinite(T.dy)&&b(T.dx,T.dy),!(typeof T.code!="string"||typeof T.down!="boolean")&&T.code!=="KeyN"&&(T.code==="MouseLeft"&&T.down?c.pressed.add("MouseLeft"):S(T.code,T.down))},{signal:f}),window.addEventListener("keydown",w=>{if(!r()||w.defaultPrevented||w.isComposing||w.metaKey||w.ctrlKey||w.altKey)return;const T=w.target===window?document.activeElement:w.target;if(!(T!==i&&T!==document.body&&T!==document.documentElement)){if(w.code==="Tab"||w.code==="Escape")return x();w.repeat||w.code==="KeyN"||(S(w.code,!0),(w.code==="Space"||w.code.startsWith("Arrow"))&&w.preventDefault())}},{signal:f}),window.addEventListener("keyup",w=>S(w.code,!1),{signal:f}),window.addEventListener("pointerdown",w=>{w.target!==i||w.button!==0||!r()||(v(w),S("MouseLeft",!0))},{signal:f,capture:!0}),window.addEventListener("pointermove",w=>{w.target!==i||!r()||(v(w),b(w.movementX,w.movementY))},{signal:f,capture:!0}),window.addEventListener("pointerup",w=>{w.button===0&&S("MouseLeft",!1)},{signal:f,capture:!0}),window.addEventListener("pointercancel",x,{signal:f,capture:!0}),window.addEventListener("blur",x,{signal:f}),window.addEventListener("focusin",w=>{w.target!==i&&x()},{signal:f}),window.addEventListener("summer:restart",p,{signal:f}),window.addEventListener("summer:settings",w=>{w.detail?.typing&&x()},{signal:f}),window.addEventListener("summer:scene",w=>{w.detail||x()},{signal:f}),document.addEventListener("visibilitychange",x,{signal:f});const C={collision:!1,testing:()=>c!==a,setMode:g,restart:p,update(w){c.pressed.has("KeyR")&&p(),c.camera.aspect!==n.aspect&&(c.camera.aspect=n.aspect,c.camera.updateProjectionMatrix());try{c.failed||c.api.update(w)}catch(T){throw c.failed=!0,T}finally{m()}h()},state:()=>c.api.state?.()??{},snapshot:()=>({live:a.api.snapshot?.(),test:c!==a,run:c!==a?c.api.snapshot?.():void 0,held:[...c.keys],x:c.pointer.x,y:c.pointer.y}),restore(w){w.live!==void 0&&a.api.restore?.(w.live),w.test&&(M(o()),w.run!==void 0&&c.api.restore?.(w.run));for(const T of w.held??[])c.keys.add(T);c.pointer.x=w.x??0,c.pointer.y=w.y??0},dispose(){u.abort(),c!==a&&c.dispose(),a.dispose(),l.removeFromParent()}};return C}const{cos:dr,sin:fi,exp:Mo,hypot:Rh}=Math,Pa=ri.smoothstep;function fm(s,e){return Rh((s+14)/24,(e+20)/13)+.027*fi(s*.45)*dr(e*.32)}function TM(s,e){const t=Rh(s,e),n=24*Mo(-(((s-51)/34)**2+((e+68)/28)**2))+27*Mo(-(((s+75)/42)**2+((e+82)/36)**2))+12*Mo(-(((s-74)/36)**2+((e+12)/26)**2))+18*Mo(-(((s+57)/28)**2+((e-14)/42)**2))+9*Mo(-(((s+1)/24)**2+((e+99)/17)**2)),i=fi(s*.083+e*.017)*dr(e*.098)+.54*fi(s*.21+e*.056)+.31*fi(e*.17),r=(.22*fi(s*.31+e*.19)+.11*fi(e*.4)+Pa(t,18,90)*(4.9+2.4*i)+n)*Pa(t,1,9),o=2.55*Mo(-((s/11)**2+((e-1)/6.9)**2)),a=fm(s,e),c=2.9*(1-Pa(a,.64,1.13)),l=(5.6+.45*i)*(1-Pa(a,.12,.86));return(r+o)*Pa(a,.91,1.3)-c-l}function AM(s,e){const t=new et;t.name="Valley",s.add(t),s.fog=new _r(13097706,26,167);const n=new br(16770223,4.1);n.position.set(-40,24.8,-80),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:190}),n.shadow.camera.updateProjectionMatrix(),n.shadow.normalBias=.045,n.shadow.bias=-25e-5,t.add(n,new Ja(13427967,6781264,1.12)),e.shadowMap.enabled=!0,e.shadowMap.type=p0,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;const i=new bh;function r(ee,ie=!0){const y=i.load("./summer/"+ee+".png");return y.wrapS=y.wrapT=ws,y.anisotropy=4,ie&&(y.colorSpace=Tn),y.repeat.set(72,72),y}const o=r("grass_albedo"),a=r("grass_normal",!1),c=r("rock_albedo"),l=new $s(360,360,256,256).rotateX(-Math.PI/2),u=l.attributes.position,f=new Float32Array(3*u.count),h=new gt,m=ee=>ee*(.4+.6*Math.abs(ee/180));for(let ee=0;ee<u.count;ee++){const ie=m(u.getX(ee)),y=m(u.getZ(ee)),ze=TM(ie,y);u.setXYZ(ee,ie,ze,y),l.attributes.uv.setXY(ee,ie/360,y/360);const I=.5+.23*fi(ie*.34+fi(y*.54))+.22*dr(y*.41+ie*.19)+.1*fi(ie*1.6+y*.83);h.setRGB(.62+.7*I,1.13+.32*I,.38+.19*I),h.multiplyScalar(.95+.13*fi(ie*.19+dr(y*.21))+.12*fi(y*.092+ie*.14)),h.toArray(f,3*ee)}const x=ee=>Math.max(0,Math.min(255,Math.floor(128+Math.sign(ee)*Math.abs(ee)*256/360/(.2+Math.sqrt(.04+Math.abs(ee)/300)))));function M(ee,ie){const y=x(ee)+x(ie)*257,ze=(ee-u.getX(y))/(u.getX(y+1)-u.getX(y)),I=(ie-u.getZ(y))/(u.getZ(y+257)-u.getZ(y));return ze+I<=1?u.getY(y)*(1-ze-I)+u.getY(y+1)*ze+u.getY(y+257)*I:u.getY(y+258)*(ze+I-1)+u.getY(y+1)*(1-I)+u.getY(y+257)*(1-ze)}l.setAttribute("color",new xn(f,3)),l.computeVertexNormals();const g=new Vn({map:o,roughness:1,vertexColors:!0});g.onBeforeCompile=ee=>{ee.uniforms.reliefMap={value:a},ee.uniforms.rockMap={value:c},ee.vertexShader=`varying vec3 landPos; varying float slope;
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
      `)};const p=new lt(l,g);p.receiveShadow=!0,p.name="Meadow",t.add(p);let S=1277;const b=()=>(S=Math.imul(S,1664525)+1013904223>>>0)/4294967296,v=[[-11,-7.7,7.9],[-15,-6,5],[13,-16,8.8],[16,-17,6],[-22,-40,8],[22,19,7],[-15,21,9]],C=[[-37,-55,6],[-40,-51,4],[-42,-56,7],[41,-72,7],[44,-72,5],[32,-80,5],[17,-54,6],[20,-50,7]],w=[[-6,-8,1.1],[6,-10,.61],[6.9,-10,.39],[12,-14,.96]],T=[[-8,-7,.86],[12,-13,1.2]],L=[];for(let ee=0;ee<135;ee++){const ie=b()*Math.PI*2,y=32+b()*79,ze=y*fi(ie),I=y*dr(ie);if(fm(ze,I)<1.15||Math.abs(ze)<14&&I<0)continue;const Xe=ze>13&&I<0||ze<-47?C:v;ee<58?Xe.push([ze,I,3+b()*6]):w.push([ze,I,.5+b()*2.6]),ee%4===0&&T.push([ze+2,I+1,1.2+b()])}for(const ee of[.41,1.72,2.35,3.81,5.74])for(let ie=0;ie<12;ie++){const y=ee+b()*.115;L.push([-14+23.4*dr(y),-20+12.6*fi(y),.4+b()*.67])}const R=Array.from({length:8},(ee,ie)=>[dr(ie*Math.PI/8),fi(ie*Math.PI/8)]);function A(ee,ie,y){const ze=ee==="rock_c",I=ee==="broad_a",Xe=y.max.y-y.min.y,me=y.getCenter(new O),_=new zn,V=[],xe=new O;for(const Ne of ie){if(Ne.material.alphaTest)continue;const Ee=Ne.geometry.attributes.position;for(let Ze=0;Ze<Ee.count;Ze++)xe.fromBufferAttribute(Ee,Ze).applyMatrix4(Ne.matrixWorld),!ze&&xe.y<=y.min.y+.125*Xe&&_.expandByPoint(xe),(ze||xe.y<=y.min.y+Xe*(I?.36:.155))&&V.push(xe.clone())}_.isEmpty()?me.y=y.min.y:(_.getCenter(me),me.y=_.min.y);const ce=R.map(([Ne,Ee])=>{let Ze=1/0,se=-1/0;for(const D of V){const Z=D.x-me.x,pe=D.z-me.z;if(!ze&&!I&&Z*Z+pe*pe>(.05*Xe)**2)continue;const Ce=Z*Ne+pe*Ee;Ze=Math.min(Ze,Ce),se=Math.max(se,Ce)}const U=Xe*.016;return[Ne,Ee,Math.min(Ze,-U),Math.max(se,U)]});return{center:me,outline:ce}}const z=new Map,N=(ee,ie)=>ee*256+ie,k=6;function H(ee){const{x:ie,z:y,r:ze}=ee,I=ze+5;for(let Xe=Math.floor((ie-I)/k);Xe<=Math.floor((ie+I)/k);Xe++)for(let me=Math.floor((y-I)/k);me<=Math.floor((y+I)/k);me++){const _=N(Xe,me),V=z.get(_);V?V.push(ee):z.set(_,[ee])}}const q=(ee,ie)=>z.get(N(Math.floor(ee/k),Math.floor(ie/k)));function X(ee,ie,y=-1/0,ze){const I=q(ee,ie);if(!I)return!1;for(const Xe of I){if(y>=Xe.top)continue;const me=ee-Xe.x,_=ie-Xe.z;if(me*me+_*_>(Xe.r+.28)**2)continue;let V=!0;for(const[xe,ce,Ne,Ee]of Xe.planes){const Ze=me*xe+_*ce;if(Ze<Ne-.28||Ze>Ee+.28){V=!1;break}}if(V)return!0}return!1}function K(ee,ie,y,ze,I=!1){const Xe=q(ee,ie);if(!Xe)return!0;for(const{x:me,z:_,r:V}of Xe){const xe=me-ee,ce=_-ie;if(I){if(xe*xe+ce*ce<(V+.75)**2)return!1}else if(Math.abs(xe*ze-ce*y)<3.2+V&&Math.abs(xe*y+ce*ze-.4)<3.1+V)return!1}return!0}const j=[],ae=new O,fe=[];function he(ee){if(!(ae.distanceToSquared(ee)<4)){ae.copy(ee);for(const ie of fe)ie()}}const Ie=new cm;let Be=!1;const ue=new Set;function be(ee,ie){const y=ie.map(()=>b()*Math.PI*2);Ie.load("./summer/"+ee+".glb",({scene:ze})=>{ze.updateMatrixWorld(!0);const I=[],Xe=[],me=new zn;if(ze.traverse(se=>{if(!(se instanceof lt))return;const U=se.material;if(Be){se.geometry.dispose(),U.map?.dispose(),U.dispose();return}if(ue.add(U),se.parent?.name==="lod1"||se.name==="lod1"){Xe.push(se);return}I.push(se),me.expandByObject(se)}),Be||me.isEmpty())return;const _=A(ee,I,me),V=ie.map(([se,U,D],Z)=>{const pe=D/(me.max.y-me.min.y),Ce=y[Z],Me=fi(Ce),qe=dr(Ce),Ye=ee==="rock_c",de=ee==="cattails",Ge=M(se,U)-D*(Ye?.43:de?.083:.038),$=new fn;if($.scale.setScalar(pe),$.rotation.y=Ce,$.position.set(se,Ge-_.center.y*pe,U),$.translateX(-_.center.x*pe),$.translateZ(-_.center.z*pe),$.updateMatrix(),!de){const _e=_.outline.map(([De,Ve,Ke,Y])=>[De*qe+Ve*Me,Ve*qe-De*Me,Ke*pe,Y*pe]),W=De=>Math.max(-_e[De][2],_e[De][3]),J=Rh(W(0),W(4)),le=Ge+(me.max.y-_.center.y)*pe;if(H({x:se,z:U,r:J,top:le,planes:_e}),Ye||ee==="broad_a"||ee==="fir_c"){const De=J+.42;j.push(new zn(new O(se-De,Ge-.42,U-De),new O(se+De,le+.42,U+De)))}}return $.matrix}),xe=new bt,ce=new Uint8Array(ie.length);function Ne(se,U){const D=se.material;D.alphaTest&&(D.alphaTest=.65,D.alphaToCoverage=!1,D.color.setRGB(.46,.66,.31),D.metalness=0,D.roughness=1);const Z=new Gi(se.geometry,D,ie.length);return Z.name=ee,Z.castShadow=Z.receiveShadow=!0,t.add(Z),()=>{Z.count=0;for(let pe=0;pe<V.length;pe++)ce[pe]===U&&Z.setMatrixAt(Z.count++,xe.multiplyMatrices(V[pe],se.matrixWorld));Z.visible=Z.count>0,Z.instanceMatrix.needsUpdate=!0,Z.computeBoundingSphere()}}const Ee=[...I.map(se=>Ne(se,0)),...Xe.map(se=>Ne(se,1))];function Ze(se=!1){let U=se;if(Xe.length)for(let D=0;D<ie.length;D++){const[Z,pe,Ce]=ie[D],Me=ri.clamp(Ce*6,24,46)+(ce[D]?-3:3),qe=(Z-ae.x)**2+(pe-ae.z)**2>Me*Me?1:0;qe!==ce[D]&&(ce[D]=qe,U=!0)}if(U)for(const D of Ee)D()}Ze(!0),Xe.length&&fe.push(Ze),e.shadowMap.needsUpdate=!0,window.dispatchEvent(new Event("summer:terrain-ready"))})}return be("broad_a",v),be("fir_c",C),be("rock_c",w),be("bush_a",T),be("cattails",L),{ground:M,blocks:X,clearSite:K,avoidance:j,update:he,dispose(){Be=!0,s.remove(t),n.shadow.dispose(),t.traverse(ee=>{ee instanceof lt&&ee.geometry.dispose(),ee instanceof Gi&&ee.dispose()});for(const ee of ue){for(const ie of Object.values(ee))ie instanceof Rn&&ie.dispose();ee.dispose()}for(const ee of[g,o,a,c])ee.dispose()}}}function RM(){let s=59304;const e=new Uint8Array(256*256);for(let i=0;i<e.length;i++)s=Math.imul(s,1664525)+1013904223>>>0,e[i]=s>>>24;const t=new hh(e,256,256,Rl);t.wrapS=t.wrapT=ws,t.magFilter=t.minFilter=_i,t.needsUpdate=!0;function n(i,r){const o=Math.floor(i),a=Math.floor(r),c=o&255,l=o+1&255,u=(a&255)<<8,f=(a+1&255)<<8;let h=i-o,m=r-a;h=h*h*(3-2*h),m=m*m*(3-2*m);const x=e[c+u]+h*(e[l+u]-e[c+u]),M=e[c+f]+h*(e[l+f]-e[c+f]);return(x+m*(M-x))/127.5-1}return{tile:t,noise:n}}function CM(s){const n=new on,i=new Float32Array(896*83*3),r=new Uint32Array(896*82*6),{cos:o,sin:a,abs:c,max:l,min:u,exp:f}=Math;for(let h=0;h<896;h++){const m=h*Math.PI*2/896,x=a(m),M=-o(m),g=.86+.14*o(m*3)-c(a(5*m-.42+.46*a(m*9)))*.38,p=1+.21*a(7*m-.6)+.14*a(18*m);for(let S=0;S<=82;S++){const b=175+3.55*S,v=x*b,C=M*b,w=v+s(v*.014,C*.014)*11,T=C+s(C*.011,v*.011)*14;let L=0;for(let X=0,K=.016,j=1;X<5;X++,K*=2.14,j*=.48)L+=(.39-c(s(w*K+3.6*X,T*K+37)))*j;const R=36*p*f(-(((b-246)/45)**2)),A=122*g*f(-(((b-368)/61)**2)),z=u(1,S/10),N=(l(R,A)*(1+L*.41)+L*14)*z-8*(1-z)-48*l(0,1-S*.5),k=h*83+S;if(i[k*3]=v,i[k*3+1]=N,i[k*3+2]=C,S===82)continue;const H=(h+1)%896*83+S,q=(h*82+S)*6;r[q]=k,r[q+1]=H,r[q+2]=H+1,r[q+3]=H+1,r[q+4]=k+1,r[q+5]=k}}return n.setAttribute("position",new xn(i,3)),n.setIndex(new xn(r,1)),n.computeVertexNormals(),n}const PM=`
  varying vec3 p;
  varying vec3 n;
  void main() {
    p = (modelMatrix * vec4(position, 1.)).xyz;
    n = normal;
    gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
  }
`,hm=`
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
`,LM=hm+`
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
`,IM=hm+`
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
`;function DM(s){const{tile:e,noise:t}=RM(),n={value:0};function i(a){return new On({uniforms:{field:{value:e},time:n},vertexShader:PM,fragmentShader:a})}const r=new lt(new $o(900,36,18),i(LM));r.material.side=hi,r.material.depthWrite=!1,r.renderOrder=5,r.name="Clouds";const o=new lt(CM(t),i(IM));return o.name="High country",s.add(r,o),{update(a){n.value=a},dispose(){s.remove(r,o);for(const a of[r,o])a.geometry.dispose(),a.material.dispose();e.dispose()}}}const Fr=-.75;function NM(s,e,t){const n=new jn,i=new Mr(640,384,{type:e.extensions.has("EXT_color_buffer_float")?Yo:Ss}),r=new bt,o={value:0},a={value:new O(0,0,-100)},c={value:0},l=new On({uniforms:{glitterTint:{value:new gt(16777215)},lakeTint:{value:new gt(16777215)},clock:o,splash:a,wake:c,image:{value:i.texture},projected:{value:r}},transparent:!0,depthWrite:!1,side:Ai,forceSinglePass:!0,vertexShader:`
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
    `}),u=new lt(new $s(56,34),l);u.name="Lake",u.rotation.x=-Math.PI/2,u.position.set(-14,Fr,-20),s.add(u);const f=UM(s,o,a),h=new O;let m=!1,x=-1;const M=new bt,g=new O,p=new O,S=new bt,b=new zn().setFromObject(u),v=new bt,C=new hr,w=new jt,T=new jt,L=new O,R=new O(0,1,0),A=new Cl;let z=-1/0;function N(k){o.value=k,t.updateWorldMatrix(!0,!1);const H=h.x,q=h.z;h.setFromMatrixPosition(t.matrixWorld);const X=Math.max(.001,k-x),K=Math.hypot(h.x-H,h.z-q)/X,j=Fr-h.y,ae=u.visible&&Math.abs(h.x+14)<28&&Math.abs(h.z+20)<17,fe=ae&&j>0;ae&&m!==fe&&x>=0&&K<30&&a.value.set(h.x,h.z,k);const he=ae&&j>-.56&&j<.7&&K<30;if(c.value=ri.damp(c.value,he?Math.min(K*.42,1):0,4,X),x=k,m=fe,f.update(fe?j:0),!u.visible||fe){z=-1/0;return}const Ie=t.matrixWorld,Be=t.projectionMatrix;if(k>=z&&!e.shadowMap.needsUpdate&&v.equals(Be)){const y=k-z;if(y<.2&&M.equals(Ie)||y<1/30-.001&&h.distanceToSquared(g)<1&&L.setFromMatrixColumn(Ie,2).dot(p)>.993)return}if(A.setFromProjectionMatrix(S.multiplyMatrices(Be,t.matrixWorldInverse)),!A.intersectsBox(b))return;n.position.copy(h),n.position.y=2*Fr-n.position.y,n.up.setFromMatrixColumn(Ie,1).reflect(R).negate(),L.setFromMatrixColumn(Ie,2).negate().reflect(R),n.lookAt(L.add(n.position)),n.updateMatrixWorld(),n.layers.mask=t.layers.mask,n.near=t.near,n.far=t.far,n.projectionMatrix.copy(Be),C.set(R,-Fr).applyMatrix4(n.matrixWorldInverse),w.set(C.normal.x,C.normal.y,C.normal.z,C.constant),T.set(Math.sign(w.x),Math.sign(w.y),1,1).applyMatrix4(t.projectionMatrixInverse);const ue=w.dot(T);if(ue<=1e-4)return;w.multiplyScalar(2/ue);const be=n.projectionMatrix.elements;be[2]=w.x,be[6]=w.y,be[10]=w.z+1,be[14]=w.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();const ee=e.getRenderTarget(),ie=e.shadowMap.autoUpdate;u.visible=!1,e.shadowMap.autoUpdate=!1;try{e.setRenderTarget(i),e.autoClear||e.clear(),e.render(s,n),M.copy(Ie),v.copy(Be),g.copy(h),p.setFromMatrixColumn(Ie,2),r.multiplyMatrices(Be,n.matrixWorldInverse),z=k}finally{e.setRenderTarget(ee),e.shadowMap.autoUpdate=ie,u.visible=!0}}return{level:Fr,update:N,dispose(){f.dispose(),s.remove(u),u.geometry.dispose(),l.dispose(),i.dispose()}}}function UM(s,e,t){const n=new et;n.name="Lake light",n.visible=!1,s.add(n);const r={uniforms:{clock:e,splash:t,surfaceY:{value:Fr}},transparent:!0,depthWrite:!1,blending:Wa},o=new _r(1669245,.2,20);o.name="Water";const a=new gt(1669245),c=new gt(405582);let l=null;const u=new On({...r,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`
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
    `});let f;const h=new On({...r,vertexShader:`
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
    `}),m=new Gi(new Vi(.48,1.05,10,12,1,!0),h,48);let x=145;const M=()=>(x=Math.imul(x,1664525)+1013904223>>>0)/4294967296,g=new bt;for(let w=0;w<m.count;w++){const T=M()*Math.PI*2,L=Math.sqrt(M()),R=.25+M()*1.25;m.setMatrixAt(w,g.makeScale(R,1,R).setPosition(-15+22*L*Math.cos(T),Fr-5,-23+12*L*Math.sin(T)))}m.frustumCulled=!1,n.add(m);const p=new on,S=new Float32Array(720*3);for(let w=0;w<S.length;w++)S[w]=M();p.setAttribute("position",new xn(S,3));const b=new On({...r,vertexShader:`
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
    `}),v=new gh(p,b);v.frustumCulled=!1,n.add(v);function C(w){if(w<=0){s.fog===o&&(s.fog=l),n.visible=!1;return}s.fog!==o&&(l=s.fog),s.fog=o,o.color.copy(a).lerp(c,Math.min(1,w/7.2)),o.far=Math.max(10,20-w*1.65),n.visible=!0;const T=s.getObjectByName("Meadow");T instanceof lt?(f||(f=new lt(T.geometry,u),n.add(f)),f.geometry=T.geometry,f.visible=T.visible):f&&(f.visible=!1)}return{update:C,dispose(){C(0),n.removeFromParent(),m.dispose(),m.geometry.dispose(),p.dispose();for(const w of[u,h,b])w.dispose()}}}const qo=void 0??{getItem(s){return localStorage.getItem(s)},setItem(s,e){localStorage.setItem(s,e)}},t0={sprint:[[-3.2,-14.9],[-9,-17.8],[-13,-23.5]],slalom:[[-3.2,-14.9],[-9,-21],[-16,-15],[-23,-22],[-28,-17]],circuit:[[-3.2,-14.9],[-13,-13.4],[-23,-16],[-27,-22],[-19,-27],[-9,-27],[-2,-22],[-3.2,-14.9]]},FM=ri.clamp,n0=s=>s.toFixed(2)+"s";function kM(s,e,t,n,i,r){const o=new et;o.name="Lake sparks",o.userData.collision=!1,s.add(o);const a=new nc(.24),c=new ic(.95,1,48).rotateX(-Math.PI/2),l=new Cn({color:16772523,toneMapped:!1}),u=new Cn({color:16762481,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:Ai}),f=document.createElement("canvas");f.width=f.height=64;const h=f.getContext("2d"),m=h.createRadialGradient(32,32,0,32,32,32);m.addColorStop(0,"rgba(255,245,187,.95)"),m.addColorStop(.27,"rgba(255,188,88,.63)"),m.addColorStop(1,"rgba(255,145,40,0)"),h.fillStyle=m,h.fillRect(0,0,64,64);const x=new vl(f);x.colorSpace=Tn;const M=new B0({map:x,depthWrite:!1,blending:Wa,toneMapped:!1}),g=[1,.52].map(xe=>{const ce=new et,Ne=new lt(a,l);Ne.scale.set(xe,xe*1.48,xe);const Ee=new I1(M),Ze=new lt(c,u);return Ze.position.y=.07,Ze.visible=xe===1,ce.add(Ne,Ee,Ze),ce.visible=!1,o.add(ce),{beacon:ce,jewel:Ne,glow:Ee,ring:Ze,size:xe}}),p=new lt(a,l);p.scale.set(.7,1.15,.7),p.visible=!1,o.add(p);const S=new Gi(a,l,14),b=new fn;S.frustumCulled=!1,S.visible=!1,o.add(S);let v=1;function C(xe){if(S.visible){if(v+=xe,v>=.64){S.visible=!1;return}for(let ce=0;ce<S.count;ce++){const Ne=ce*2.4,Ee=(.36+2.2*v)*(.86+.26*Math.sin(ce));b.position.set(Math.cos(Ne)*Ee,.85+v*(3.4+Math.sin(ce*5))-7*v*v,Math.sin(Ne)*Ee),b.rotation.set(v*5,Ne,v*3),b.scale.setScalar((.64-v)*.46),b.updateMatrix(),S.setMatrixAt(ce,b.matrix)}S.instanceMatrix.needsUpdate=!0}}const w=document.createElement("div");w.hidden=!0,w.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 32px);box-sizing:border-box;padding:8px 16px;text-align:center;border-radius:18px;background:#131b20ac;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#ffe3a4;font:600 14px/1.4 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",e.append(w);function T(xe,ce="#ffe3a4"){w.hidden!==!xe&&(w.hidden=!xe),w.textContent!==xe&&(w.textContent=xe),w.dataset.accent!==ce&&(w.dataset.accent=ce,w.style.color=ce)}let L="ready",R="sprint",A=!0,z=34,N=z,k=0,H=0,q=0,X=0,K=0,j=!1,ae=0,fe=!1,he=0;const Ie=()=>"summer.rowing.v1."+R;function Be(){try{const xe=Number(qo.getItem(Ie()));ae=xe>0&&xe<=120?xe:0}catch{ae=0}}Be();function ue(){L==="rowing"&&i?.finishChallenge(),L="ready",N=z,H=k=X=q=K=he=0,j=fe=!1,e.removeAttribute("data-rowing"),n.setSparkBoost(0),g.forEach(xe=>{xe.beacon.visible=!1}),S.visible=p.visible=!1,w.hidden=!0}function be(xe){const ce=xe&&typeof xe=="object"?xe:void 0,Ne=ce?.route==="slalom"||ce?.route==="circuit"?ce.route:"sprint",Ee=ce?.seconds,Ze=typeof Ee=="number"&&Number.isFinite(Ee)?FM(Ee,3,120):34;(R!==Ne||A!==(xe!==!1))&&(R=Ne,A=xe!==!1,ue(),Be()),Ze!==z&&(N=Math.max(0,N+Ze-z),z=Ze)}function ee(){L="rowing",e.setAttribute("data-rowing",""),H=k=q=0,N=z,n.setSparkBoost(0),i?.startChallenge()}function ie(xe){const ce=r?.location();return A&&!!ce&&n.available()&&!n.isAboard()&&!n.canBoard(xe)&&xe.y>=t-.3&&xe.distanceToSquared(ce)<=3.5**2}function y(xe){return L==="rowing"||!ie(xe)?!1:(ee(),K=3,!0)}function ze(xe){if(L=xe,e.removeAttribute("data-rowing"),X=6,i?.finishChallenge(),j=xe==="success"&&k>0&&(!ae||k<ae),j){ae=k;try{qo.setItem(Ie(),String(ae))}catch{}}xe==="timeout"&&n.setSparkBoost(0)}const I=new AbortController,{signal:Xe}=I;function me(){if(!(!A||!n.available()||!n.isAboard())){if(!n.relaunch()){he=2;return}ue()}}window.addEventListener("summer:restart",ue,{signal:Xe}),window.addEventListener("keydown",xe=>{xe.code!=="KeyR"||xe.repeat||xe.isComposing||xe.ctrlKey||xe.altKey||xe.metaKey||xe.defaultPrevented||xe.target instanceof HTMLElement&&xe.target.matches("input,textarea,[contenteditable=true]")||me()},{signal:Xe}),window.addEventListener("summer:walk",xe=>{const ce=xe.detail;ce?.code==="KeyR"&&ce.down&&ce.captured!==!1&&me()},{signal:Xe});function _(xe,ce,Ne,Ee,Ze){if(be(Ze),!A)return;const se=n.isAboard(),U=n.available()&&!document.hidden;se&&!fe&&(K=4),e.hasAttribute("data-rowing")!==(L==="rowing")&&e.toggleAttribute("data-rowing",L==="rowing"),fe=se,L==="rowing"&&i?.syncChallenge?.(1-N/z);const D=!!Ze&&!e.hasAttribute("data-racing")&&!e.hasAttribute("data-swing"),Z=U?ce:0,pe=U&&ie(Ee),Ce=r?.location(),Me=!se&&(L==="rowing"||D),qe=Me||!Ce;p.visible=!se&&!n.canBoard(Ee)&&(Me||U&&(!!Ce||Ee.z<-3)),p.visible&&(qe?p.position.fromArray(n.state().position):p.position.copy(Ce),p.position.y+=(qe?1.36:2.15)+.12*Math.sin(xe*3),p.rotation.y=xe*2);const Ye=t0[R],de=Ye[H];if(K=Math.max(0,K-Z),he=Math.max(0,he-Z),q=Math.max(0,q-Z),L==="rowing"&&(N=Math.max(0,N-Z),H>0&&(k+=Z),N||ze("timeout")),U&&se&&de&&(L==="ready"||L==="rowing")&&Math.hypot(Ee.x-de[0],Ee.z-de[1])<1.55){L==="ready"&&ee(),H++,q=.75,n.setSparkBoost(Math.min(H,4)*.75);const Ge=H===Ye.length;window.dispatchEvent(new CustomEvent("summer:spark",{detail:{collected:H,final:Ge}})),S.position.set(de[0],t,de[1]),S.visible=!0,v=0,Ge&&ze("success")}if(C(ce),g.forEach(({beacon:Ge,jewel:$,glow:_e,ring:W,size:J},le)=>{const De=Ye[H+le];if(Ge.visible=!!De&&(L==="ready"&&(se||D)||L==="rowing"),!Ge.visible)return;Ge.position.set(De[0],t,De[1]);const Ve=Math.sin(xe*4+le*1.5);$.position.y=_e.position.y=1.12+.16*Ve,$.rotation.set(.23*Math.sin(xe),xe*2,0),_e.scale.setScalar((2.3+.25*Ve)*J),W.scale.setScalar(1.39+.13*Ve)}),!U){w.hidden=!0;return}if(he)return T("Clear the launch spot to retry","#ffc1a5");if(L==="success"||L==="timeout")if(X-=ce,X<=0)ue();else{const Ge=se?"   ·   R to retry":pe?"   ·   E to retry":"";return L==="timeout"?T("Time’s up"+Ge,"#ffc1a5"):T((j?"Personal best   ":"Finished   ")+n0(k)+Ge,"#baffcf")}if(L==="rowing"){let Ge="";if(!se)Ge=n.canBoard(Ee)?"":"Reach the boat";else{const[$,_e]=Ye[H],W=n.state().heading,J=Math.atan2(Ee.x-$,Ee.z-_e)-W,le=Math.atan2(Math.sin(J),Math.cos(J));Ge=Math.abs(le)>.51?le>0?"← Left":"Right →":q?"Boost":""}return T([H+" / "+Ye.length,Math.ceil(N)+"s",Ge].filter(Boolean).join("   ·   "),N<=6?"#ffc1a5":"#ffe3a4")}if(pe)return T("E   ·   Start the rowing challenge");if(se&&K)return T("Row through the gold spark"+(ae?"   ·   Best "+n0(ae):""));T("")}function V(){return{phase:L,route:R,seconds:z,remaining:N,elapsed:k,collected:H,feedback:q,resultTime:X,showIntro:K,wasAboard:fe,record:j}}return{collision:!1,talk:y,update:_,reset:ue,snapshot:V,state:()=>({phase:L,route:R,enabled:A,collected:H,total:t0[R].length,remaining:N,elapsed:k,best:ae}),restore(xe){L=xe.phase,R=xe.route??"sprint",z=xe.seconds??34,N=xe.remaining??z,k=xe.elapsed??0,H=xe.collected,q=xe.feedback,X=xe.resultTime,K=xe.showIntro,fe=xe.wasAboard??n.isAboard(),j=xe.record??!1,Be(),S.visible=p.visible=!1,g.forEach(ce=>{ce.beacon.visible=!1}),e.toggleAttribute("data-rowing",L==="rowing"),L==="rowing"?(i?.syncChallenge?.(1-N/z),n.setSparkBoost(Math.min(H,4)*.75)):i?.finishChallenge()},dispose(){I.abort(),e.removeAttribute("data-rowing"),o.removeFromParent(),w.remove(),S.dispose(),a.dispose(),c.dispose(),l.dispose(),u.dispose(),M.dispose(),x.dispose()}}}const Ch={fieldstone:[2,9011053,.688],plaster:[2,14276050,.548],planks:[2,8282958,.701],rooftiles:[2.6,9392690,.85],brick:[2,8544588,.937],metal:[1,4144960,.354],concrete:[2,9012868,.989],paving:[1.96,9801347,.74]},Zu=["base","walls","wood","roof"],zM=new bh;function OM(s){const[e,t,n]=Ch[s],i=new jt(1,1,1,0),r=new gt(t);let o=2;function a(u){const f=zM.load("./summer/materials/"+s+"_"+u+".png",()=>{--o===0&&i.set(r.r,r.g,r.b,1)});return u==="albedo"&&(f.colorSpace=Tn),f.wrapS=f.wrapT=ws,f.anisotropy=s==="planks"?8:4,f}const c=s==="metal"?.58:0,l=c?.18:s==="plaster"?.46:.78;return{albedo:a("albedo"),shape:a("shape"),response:i,meters:e,roughness:n,metal:c,relief:l}}const i0=new Map;function Qa(s){const e=i0.get(s)??OM(s);return i0.set(s,e),e}function BM(s,e=16777215){const t=Qa(s),n=new Vn({color:e,map:t.albedo,normalMap:t.shape,roughness:t.roughness,metalness:t.metal,normalScale:new tt(t.relief,t.relief)});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",It.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.z = sqrt(max(.001, 1. - dot(mapN.xy,mapN.xy))); mapN.xy *= normalScale;"))},n}const _l={cottage:["fieldstone","plaster","planks","rooftiles"],brick:["fieldstone","brick","planks","rooftiles"],timber:["fieldstone","planks","planks","rooftiles"],stone:["paving","fieldstone","planks","metal"],industrial:["paving","concrete","metal","metal"]};function HM(){_l.cottage.forEach(Qa);const s=setTimeout(()=>Object.keys(Ch).forEach(Qa),1200);return()=>clearTimeout(s)}const Ju=new WeakMap;function VM(s,e="cottage",t,n){const r=(Object.hasOwn(_l,e)?_l[e]:_l.cottage).map((c,l)=>{const u=t?.[Zu[l]];return Qa(u&&Object.hasOwn(Ch,u)?u:c)});Object.assign(s,{summerTextures:r.flatMap(({albedo:c,shape:l})=>[c,l])});const o=Ju.get(s)??{},a=(c,l)=>{o[c]?o[c].value=l:o[c]={value:l}};a("finishPaint",n??Array.from({length:9},()=>new gt)),a("finishMeters",r.map(c=>c.meters)),r.forEach((c,l)=>{a("base"+l,c.albedo),a("relief"+l,c.shape),a("average"+l,c.response);const u=t?.[Zu[l]]?.75:[.33,.34,.08,.05][l];a("tile"+l,new jt(c.roughness,c.metal,c.relief,u))}),!Ju.has(s)&&(Ju.set(s,o),s.onBeforeCompile=c=>{Object.assign(c.uniforms,o);let l="",u="";Zu.forEach((h,m)=>{l+=`uniform sampler2D base${m}, relief${m};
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
      `)})}const La=[[0,-1.86],[.39,-1.49],[.68,-.92],[.78,-.24],[.76,.46],[.63,1.13],[.45,1.58],[-.45,1.58],[-.63,1.13],[-.76,.46],[-.78,-.24],[-.68,-.92],[-.39,-1.49]];function GM(s,e,t,n,i){const r=new et;r.name="Rowboat";const o=new O(1.9,e,-12.6),a=1.25;for(let $=0;$<10&&!Ee(o.x,o.z,a,!0);$++)o.x-=.3*Math.sin(a),o.z-=.3*Math.cos(a);r.position.copy(o),r.rotation.order="YXZ",r.rotation.y=a;const{albedo:c,shape:l}=Qa("planks"),u=new Vn({map:c,color:2262916,roughness:.7}),f=new Vn({color:"#d4ab71",map:c,bumpMap:l,bumpScale:.013,roughness:.64}),h=new Vn({color:"#795035",map:c,bumpMap:l,bumpScale:.017,roughness:.87}),m=new Vn({color:"#b58250",map:c,bumpMap:l,bumpScale:.014,roughness:.78}),x=new Vn({color:"#e1cc9b",map:c,roughness:.75}),M=[[.57,.78,-.3,.05],[.78,.89,-.08,.06],[.89,.94,.14,.08],[.91,.95,.18,.08],[.97,.99,.38,.17],[1,1,.43,.17],[.91,.94,.43,.17],[.87,.92,.37,.17],[.68,.81,.105,0]],g=[];for(const[$,_e,W,J]of M)for(const[le,De]of La)g.push(le*$,W+J*(Math.abs(De)/1.86)**2,De*_e);const p=new on,S=[],b=[],v=La.length,C=[0];for(let $=0;$<v;$++){const[_e,W]=La[$],[J,le]=La[($+1)%v];C.push(C[$]+Math.hypot(J-_e,le-W))}const w=[.07,.3,.58,.65,.93,1.1,1.29,1.46,2.01];for(const[$,_e]of[0,0,4,0,1,1,1,2].entries()){const W=S.length;for(let J=0;J<v;J++){const le=$*v+J,De=$*v+(J+1)%v;S.push(le,le+v,De+v,le,De+v,De);const Ve=4*C[J]/C[v],Ke=4*C[J+1]/C[v],Y=w[$],Oe=w[$+1];b.push(Ve,Y,Ve,Oe,Ke,Oe,Ve,Y,Ke,Oe,Ke,Y)}p.addGroup(W,S.length-W,_e)}for(const[$,_e,W]of[[0,-.3,0],[M.length-1,.105,3]]){const J=g.length/3;g.push(0,_e,0);const le=S.length;for(let De=0;De<v;De++){const Ve=$*v+De,Ke=$*v+(De+1)%v;$===0?S.push(J,Ve,Ke):S.push(J,Ke,Ve)}for(const De of S.slice(le))b.push(g[3*De+2]/1.9,g[3*De]/.42);p.addGroup(le,S.length-le,W)}p.setAttribute("position",new $t(g,3)),p.setIndex(S),p.computeVertexNormals();const T=p.toNonIndexed();T.setAttribute("uv",new $t(b,2));const L=[u,f,h,m,x],R=new lt(T,L);R.name="Painted hull",r.add(R);const A=[];function z($,_e,W,J,le,De,Ve,Ke=r){const Y=new Ks(le,De,Ve),{position:Oe,normal:ve,uv:Te}=Y.attributes,je=le>Ve;for(let ht=0;ht<Oe.count;ht++){const _t=je?Oe.getX(ht):Oe.getZ(ht),Ot=je?Oe.getZ(ht):Oe.getX(ht),Ct=Oe.getY(ht),Et=Math.abs(je?ve.getX(ht):ve.getZ(ht))>.5,Gt=Math.abs(ve.getY(ht))<.5;Te.setXY(ht,(Et?Ot:_t)/1.8+_e*1.7+J*.48,(Gt?Ct+Ot:Ot)/.37+_e*2.1+J*.65)}A.push(Y);const Je=new lt(Y,$);Je.position.set(_e,W,J),Ke.add(Je)}for(const[$,_e,W]of[[-.71,1.17,.28],[.15,1.37,.33],[1.1,.99,.26]])z(h,0,.245,$,_e,.045,W*.65),z(m,0,.3,$,_e,.074,W);for(const[$,_e]of[[-.32,1.45],[-.16,2.04],[0,2.39],[.16,2.04],[.32,1.45]])z(f,$,.12,-.015,.148,.033,_e);const N=new Dl;N.moveTo(.68,-.027),N.lineTo(.91,-.081),N.quadraticCurveTo(1.35,-.13,1.43,-.089),N.quadraticCurveTo(1.48,0,1.43,.089),N.quadraticCurveTo(1.35,.13,.91,.081),N.lineTo(.68,.027),N.closePath();const k=new tc(N,{depth:.022,bevelThickness:.008,bevelSize:.008,bevelSegments:1,curveSegments:5}).translate(0,0,-.011).rotateX(Math.PI/2),H=new Vi(.022,.029,1.37,10).rotateZ(-Math.PI/2);for(const $ of[k,H]){const{position:_e,uv:W}=$.attributes;for(let J=0;J<_e.count;J++)W.setXY(J,_e.getX(J)/1.8+.22,$===H?W.getX(J)*.32:_e.getZ(J)/.37+.25)}const q=[-1,1].map($=>{const _e=new et;_e.name="Oar",_e.rotation.order="YXZ";const W=new lt(H,h);return W.position.x=.12,_e.add(W,new lt(k,f)),r.add(_e),z(h,$*.755,.451,.09,.087,.052,.17),{pivot:_e,side:$}}),X=new AbortController,{signal:K}=X,j=document.createElement("div");j.style.cssText="position:absolute;bottom:56px;left:50%;transform:translateX(-50%);max-width:calc(100% - 20px);padding:6px 13px;border-radius:24px;background:#100f0b9f;box-shadow:inset 0 0 0 1px #ffffff22;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#fffdf5;font:500 12px/18px -apple-system,system-ui,sans-serif;white-space:nowrap;pointer-events:none",j.hidden=!0,t.append(j),s.add(r);let ae="";function fe($){if($!==ae&&(ae=$,j.hidden=!$,!!$)){j.style.bottom=he?"10px":"54px",j.replaceChildren();for(const _e of $.split("|")){const[W,J]=_e.split(":"),le=document.createElement("kbd");le.style.cssText="margin-right:5px;padding:2px 5px;box-shadow:inset 0 0 0 1px #ffffff33;background:#ffffff1a;border-radius:5px;font:600 11px -apple-system,system-ui,sans-serif",j.childNodes.length&&(le.style.marginLeft="12px"),le.textContent=W,j.append(le,J)}}}let he=!1,Ie=0,Be=0,ue=0,be=0,ee=0,ie=!1,y=!1,ze=!1,I=!1,Xe=0,me=0;const _=()=>ie&&!y&&!ze&&!t.hasAttribute("data-hand")&&!t.hasAttribute("data-racing")&&!t.hasAttribute("data-swing")&&!t.hasAttribute("data-direction");window.addEventListener("summer:locomotion",$=>{const _e=$.detail;y=!!_e?.underwater,ze=!!_e?.flying},{signal:K});function V($){return!he&&!ze&&!y&&Math.hypot($.x-r.position.x,$.z-r.position.z)<=2.85&&Math.abs($.y-e)<1.65}function xe($,_e){const W=$-r.position.x,J=_e-r.position.z;if(W*W+J*J>5)return!1;const le=Math.cos(r.rotation.y),De=Math.sin(r.rotation.y),Ve=W*le-J*De,Ke=W*De+J*le,Y=Ke-ri.clamp(Ke,-1.02,.72);return Ve*Ve+Y*Y<1.07*1.07}const ce=new O;function Ne($){if(!he)return!1;let _e=!1,W=!1;e:for(let J=1.32;J<2.85;J+=.24)for(let le=0;le<18;le++){const De=r.rotation.y+le*Math.PI/9,Ve=r.position.x+Math.cos(De)*J,Ke=r.position.z-Math.sin(De)*J,Y=n(Ve,Ke);if(!(xe(Ve,Ke)||Y>e+1.1||i(Ve,Ke,Math.max(Y,e-1.3),1.62))){if(Y>=e){$.set(Ve,Y,Ke),W=!0;break e}_e||(ce.set(Ve,Math.max(Y,e-1.3),Ke),_e=!0)}}return!W&&!_e?!1:(W||$.copy(ce),he=!1,t.removeAttribute("data-riding"),Ie=Be=be=ee=0,!0)}function Ee($,_e,W,J=!1){const le=Math.sin(W),De=Math.cos(W);for(const[Ve,Ke]of La){const Y=$+.8*(Ve*De+Ke*le),Oe=_e+.8*(Ke*De-Ve*le);if(n(Y,Oe)>=e-.23||!J&&i(Y,Oe,e-.3,1.6))return!1}return!0}function Ze($){const{position:_e,interact:W,throttle:J,steer:le,dt:De}=$;if(ie=$.active,I=V(_e),W&&_()){if(I)he=!0,t.setAttribute("data-riding","");else if(he){if(Ne(_e))return;Xe=2}}if(he){if(_()){ee=le,be=ri.damp(be,Math.max(Math.abs(J),Math.abs(le)*.7),6,De);const Ve=(5.4+.55*Be)*be,Ke=ue;ue+=De*(J<0?-1:1)*Ve;const Y=le?Math.PI:2*Math.PI;be>.28&&Math.floor(Ke/Y)!==Math.floor(ue/Y)&&window.dispatchEvent(new CustomEvent("summer:oar",{detail:be})),Ie=ri.damp(Ie,J*(J<0?2.05:3.8+Be),2.2,De);const Oe=r.rotation.y-le*(1.1+Math.abs(Ie)*.14)*De,ve=r.position.x-Math.sin(Oe)*Ie*De,Te=r.position.z-Math.cos(Oe)*Ie*De;(Math.abs(Ie)>.002||le)&&(Ee(ve,Te,Oe)?(r.position.x=ve,r.position.z=Te,r.rotation.y=Oe,me=0):(J>0&&(me=1.25),Ie=0,le&&Ee(r.position.x,r.position.z,Oe)&&(r.rotation.y=Oe)))}else Ie=ee=be=0;return Xe=Math.max(0,Xe-De),me=Math.max(0,me-De),_e.set(r.position.x,r.position.y+.2,r.position.z),r.rotation.y}}const se=new ic(.84,1,18).rotateX(-Math.PI/2),U=new Cn({color:15335423,transparent:!0,opacity:.42,depthWrite:!1}),D=new Gi(se,U,40);D.frustumCulled=!1,D.count=0,s.add(D);const Z=Array.from({length:40},()=>({x:0,z:0,dx:0,dz:0,age:2})),pe=new fn;let Ce=0,Me=0,qe=0;function Ye($){const _e=ri.clamp($-qe,0,.1);if(qe=$,he&&be>.15&&$-Me>.064){Me=$;const J=Math.sin(r.rotation.y),le=Math.cos(r.rotation.y);for(const{pivot:De,side:Ve}of q){const Ke=De.rotation.z<-.29,Y=Ve*(Ke?1.94:.61),Oe=Ke?-.32*Math.sin(ue):1.3,ve=Z[Ce++%Z.length];ve.x=r.position.x+Y*le+Oe*J,ve.z=r.position.z-Y*J+Oe*le,ve.dx=le*Ve*.38+J*Ie*.12,ve.dz=-J*Ve*.38+le*Ie*.12,ve.age=0}}let W=0;for(const J of Z){if(J.age>=1.2)continue;J.age+=_e;const le=Math.min(1,J.age/1.2);pe.position.set(J.x+J.dx*le,e+.045,J.z+J.dz*le),pe.scale.setScalar((.055+le*.72)*(1-le)),pe.updateMatrix(),D.setMatrixAt(W++,pe.matrix)}D.count=W,D.visible=W>0,W&&(D.instanceMatrix.needsUpdate=!0)}function de(){he=I=!1,r.position.copy(o),r.rotation.y=a,Ie=Be=be=ue=ee=Xe=me=0;for(const $ of Z)$.age=2;D.count=0,D.visible=!1,t.removeAttribute("data-riding"),fe("")}function Ge(){if(!he||!_())return!1;const $=Math.sin(a),_e=Math.cos(a);for(let W=0;W<=8;W++){const J=o.x-W*.45*$,le=o.z-W*.45*_e;if(Ee(J,le,a))return de(),r.position.set(J,e,le),he=!0,t.setAttribute("data-riding",""),!0}return!1}return window.addEventListener("summer:restart",de,{signal:K}),{control:Ze,canBoard:V,disembark:Ne,reset:de,available:_,relaunch:Ge,blocks:($,_e,W=e,J=1.62)=>!he&&W+J>e-.49&&W<e+.58&&xe($,_e),isAboard:()=>he,setSparkBoost($){Be=$},snapshot:()=>({aboard:he,position:r.position.clone(),heading:r.rotation.y,speed:Ie,stroke:ue,effort:be,steer:ee,sparkBoost:Be,underwater:y,flying:ze}),restore($){for(const _e of Z)_e.age=2;D.count=0,D.visible=!1,Xe=me=0,r.position.copy($.position),r.rotation.y=$.heading,t.toggleAttribute("data-riding",$.aboard),{aboard:he,speed:Ie,stroke:ue,effort:be,steer:ee,sparkBoost:Be=0,underwater:y=!1,flying:ze=!1}=$},state:()=>({aboard:he,position:r.position.toArray(),heading:r.rotation.y}),update($,_e=!1){t.hasAttribute("data-riding")!==he&&t.toggleAttribute("data-riding",he),_()?fe(he?Xe?"S:Back into open water":me?"S:Reverse|A/D:Steer|E:Get out":"W/S:Row|A/D:Steer|E:Get out"+(_e||t.clientWidth<410?"":"|Tab:Chat"):I?"E:Board rowboat":""):fe(""),r.position.y=e+.025*Math.sin($*1.35),r.rotation.x=.017*Math.sin($*1.1+.4),r.rotation.z=.024*Math.sin($*1.48)-(he?ee*be*.022:0);for(const{pivot:W,side:J}of q)if(he){const le=ue+(J*ee>0?Math.PI:0);W.position.set(J*.766,.47,.09),W.rotation.y=(J<0?Math.PI:0)+J*Math.sin(le)*be*.58,W.rotation.z=-.14-Math.cos(le)*be*.3}else W.position.set(J*.415,.378,.61),W.rotation.y=Math.PI/2,W.rotation.z=0;Ye($)},dispose(){X.abort(),t.removeAttribute("data-riding"),s.remove(r,D),se.dispose(),U.dispose(),D.dispose(),p.dispose(),j.remove(),T.dispose();for(const $ of A)$.dispose();k.dispose(),H.dispose();for(const $ of L)$.dispose()}}}const WM=`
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
`,XM=`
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
`;function qM(s,e){const t={value:0},n=new On({vertexShader:WM,fragmentShader:XM,side:Ai,uniforms:{time:t}});let i=32201;const r=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,o=[];for(let u=0;u<155;u++){const f=2.4+r()*27,h=r()*2*Math.PI,m=Math.cos(h)*f,x=Math.sin(h)*f,M=r(),g=2+Math.floor(r()*6);for(let p=0;p<g;p++){const S=m+r()-.5,b=x+r()-.5,v=e(S,b);v<-.15||Math.hypot(e(S+.2,b)-v,e(S,b+.2)-v)>.095||o.push(S,v-.06,b,.24+r()*.21,r()*.44-.14,r()*.4-.2,.04+.026*r(),r()<.8?M:r())}}const a=new Fx;a.setAttribute("position",new $t([-1,0,0,1,0,0,-1,1,0,1,1,0,-1,1,-1,1,1,-1,-1,1,1,1,1,1],3)),a.setIndex([0,1,2,2,1,3,4,5,6,6,5,7]);const c=new jx(new Float32Array(o),8);a.setAttribute("root",new Hr(c,4,0)),a.setAttribute("tilt",new Hr(c,4,4)),a.instanceCount=o.length/8,a.boundingSphere=new rs(new O,35);const l=new lt(a,n);return l.name="Wildflowers",s.add(l),{update(u){t.value=u},dispose(){l.removeFromParent(),a.dispose(),n.dispose()}}}const ll=[{id:"day",name:"Daylight",sky:"#4685ca,#bdeaff 58%,#7ca53f",glitter:16777215,water:16777215},{id:"sunset",name:"Afterglow",sky:"#524390,#ff8372 48%,#ffd179 60%,#77334b",lamp:16756313,power:4.2,high:13612799,low:13267802,fill:1.05,fog:16298135,near:18,far:146,glitter:16756075,water:15113398},{id:"mist",name:"Sea mist",sky:"#86a0b6,#edf1ec 54%,#356e6a",lamp:15068662,power:1.25,high:15070463,low:8033938,fill:1.55,fog:13426656,near:7,far:74,glitter:7439505,water:12054516},{id:"aurora",name:"Aurora",sky:"#160d3f,#384e9a 25%,#66edbb 54%,#12274d",lamp:9554431,power:1.02,high:9545206,low:5724040,fill:.6,fog:2704498,near:20,far:128,glitter:8637183,water:7370406}],YM=`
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
`,jM=`
  {
    vec3 day = gl_FragColor.rgb;
    float snowLight = smoothstep(.40,.89,day.g);
    vec3 dusk = day*vec3(.84,.32,.22) + vec3(.128,.042,.12) + vec3(.14,.068,.03)*snowLight;
    vec3 night = day*vec3(.047,.093,.22) + vec3(.006,.014,.042) + vec3(.01,.052,.08)*snowLight;
    vec3 pearl = mix(day*vec3(.48,.71,.84),vec3(.60,.74,.74),.90);
    gl_FragColor.rgb = day*summerSky.x + dusk*summerSky.y + pearl*summerSky.z + night*summerSky.w;
  }
`;function $M(s,e){const t=e.parentElement,n=new AbortController,i=new jt(1,0,0,0),r=new Map;let o=!1,a=0,c=-1,l=-1,u=0,f=!0;function h(C,w,T){const L=s.getObjectByName(C);if(!(L instanceof lt)||r.has(L))return;const R=L.material;if(!(R instanceof On))return;const A=R.fragmentShader,z="#include <colorspace_fragment>";if(!A.includes(T)||!A.includes(z))return;R.uniforms.summerSky={value:i};const N=`uniform vec4 summerSky;
`+A.replace(z,w+`
`+z);R.fragmentShader=N,R.needsUpdate=!0,r.set(L,()=>{R.fragmentShader===N&&(R.fragmentShader=A,delete R.uniforms.summerSky,R.needsUpdate=!0)})}function m(){for(const[C,w]of r)C.parent||(w(),r.delete(C));h("Clouds",YM,"float cover = smoothstep"),h("High country",jM,"vec3 mist = mix"),h("Wildflowers",`
      gl_FragColor.rgb *= summerSky.x + summerSky.y*vec3(1.,.62,.43)
         + summerSky.z*vec3(.63,.74,.81) + summerSky.w*vec3(.12,.24,.42);
    `,"vec3 paint = tint;"),f=!1,c=-1}function x(){const C=s.getObjectByName("Valley"),w=C?.children.find(R=>R instanceof br),T=C?.children.find(R=>R instanceof Ja);if(!(w instanceof br&&T instanceof Ja))return;const L={lamp:w.color.clone(),power:w.intensity,high:T.color.clone(),low:T.groundColor.clone(),fill:T.intensity};return{group:C,apply(R){const A=ll[R],z=A.id==="day"?L:A;w.color.set(z.lamp),w.intensity=z.power,T.color.set(z.high),T.groundColor.set(z.low),T.intensity=z.fill}}}let M,g,p;function S(C){if(f&&(m(),M?.group?.parent||(M=x())),s.fog instanceof _r&&s.fog.name!=="Water"&&s.fog!==g&&(g=s.fog,p={fog:g.color.clone(),near:g.near,far:g.far},c=-1),c===C)return;const w=ll[C];M?.apply(C);const T=w.id==="day"?p:w;g&&T&&(g.color.set(T.fog),g.near=T.near,g.far=T.far);const L=s.getObjectByName("Lake");if(L instanceof lt&&L.material instanceof On){const R=L.material.uniforms;R.glitterTint?.value.set(w.glitter),R.lakeTint?.value.set(w.water)}i.set(0,0,0,0).setComponent(C,1),c=C}function b(){}const v=C=>{["Valley","Lake","Clouds","High country","Wildflowers"].includes(C.child.name)&&(f=!0)};return s.addEventListener("childadded",v),s.addEventListener("childremoved",v),window.addEventListener("blur",b,{signal:n.signal}),window.addEventListener("summer:walk",C=>{const{code:w,down:T,captured:L}=C.detail??{};if(L===!1||t.hasAttribute("data-hand")||o)return void 0},{signal:n.signal}),{update(C,w){o=C;const T=Math.max(0,ll.findIndex(L=>L.id===w));(T!==a||T===l||performance.now()>u)&&(l=-1),a=T,S(l>=0?l:a)},state:()=>ll[a].id,dispose(){n.abort(),s.removeEventListener("childadded",v),s.removeEventListener("childremoved",v),c>0&&S(0);for(const C of r.values())C();r.clear()}}}const{sin:Qu,cos:KM,PI:ef,hypot:ZM}=Math,s0=30;function JM(s,e,t,n){let i;return{collision:!1,update(r,o,a){if(a!==!0){i?.dispose(),i=void 0;return}i??=r0(s,e,t,n),i.update(r,o)},state:()=>i?.state()??null,save:()=>i?.save(),resume(r){i??=r0(s,e,t,n),i.resume(r)},dispose(){i?.dispose()}}}function r0(s,e,t,n){const i=new et;i.name="Sky relay",i.userData.collision=!1;const r=[0,3,-3,-1,6,0].map((se,U)=>new O(se,s0,30-U*21)),o=r.length-1,a=new Vn({color:6903148,flatShading:!0}),c=new Vn({color:8761973,flatShading:!0}),l=new Cn({color:16764248}),u=new Cn({color:16775900}),f=new Cn({color:5893628}),h=new nc(1),m=new Do(1,.018,5,40),x=new Vi(1,1.04,.42,12),M=new Vi(1,.5,2.6,12),g=new et,p=[4.9,4.8,4.45,4,3.7,3.35];for(const[se,U]of r.entries()){const D=new et,Z=p[se];D.position.copy(U);const pe=new lt(M,a),Ce=new lt(x,c);Ce.position.y=-.21,Ce.scale.set(Z,1,Z),pe.position.y=-1.72,pe.scale.set(Z*1.04,1,Z*1.04);const Me=new lt(m,se===o?l:u);Me.scale.setScalar(Z*.89),Me.rotation.x=ef/2,D.add(pe,Ce,Me);for(let qe=0;qe<8;qe++){const Ye=qe*ef/4,de=new lt(h,qe%4===0?f:a);de.position.set(KM(Ye)*Z*.45,-2.5,Qu(Ye)*Z*.45),de.scale.set(1.24,2+.8*Qu(se*19+qe*4),1.24),D.add(de)}i.add(D)}const S=new lt(h,l),b=new lt(m,u);S.scale.set(.48,.95,.48),b.scale.setScalar(1.08),g.add(S,b);const v=new lt(m,f);v.rotation.x=ef/2;const C=new lt(new Vi(.044,.024,1,6),f),w=new O(0,1,0),T=new O;i.add(g,v,C),s.add(i);const L=t.parentElement,R=document.createElement("div");R.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);color:#fff;white-space:nowrap;text-align:center;background:#0e1823ae;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:9px 16px;border-radius:24px;font:550 14px/1.25 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",L.append(R);const A=new AbortController,z={signal:A.signal};let N="available",k=!1,H=0,q=0,X,K=0,j=!1,ae=0,fe=!1;const he="summer.swing.relay.v1";try{ae=Number(qo.getItem(he))||0}catch{}const Ie=r[0].clone(),Be=Ie.clone(),ue=Ie.clone();let be=0,ee=0,ie=0,y=0,ze=1;const I=()=>n.riding()||L.hasAttribute("data-rowing")||L.hasAttribute("data-hand")||L.hasAttribute("data-direction"),Xe=se=>se.toFixed(2)+"s";function me(){if(X){const se=n.snapshot();n.restore({...X,nativeCapture:se.nativeCapture,keys:[],playing:se.playing}),X=void 0}N="available",j=!1,L.removeAttribute("data-swing"),C.visible=!1}function _(){if(N=H===o?"finished":"ready",K=0,H===o){if(fe=!ae||q<ae,fe){ae=q;try{qo.setItem(he,String(ae))}catch{}}return}Be.copy(Ie),ue.subVectors(r[H+1],Be),ze=ue.length()/21.5,ue.normalize(),g.position.copy(Be).addScaledVector(ue,9*ze),g.position.y+=7+1.25,v.position.copy(r[H+1]),v.position.y+=.1}function V(){X??=n.snapshot(),H=0,q=0,j=!1,Ie.copy(r[0]),L.setAttribute("data-swing",""),_();const se=n.snapshot(),U=Math.atan2(-ue.x,-ue.z);n.restore({...se,yaw:U,targetYaw:U,pitch:-.12,targetPitch:-.12})}function xe(se,U){if(se==="KeyQ"&&!U){j=!1;return}if(!(!U||!n.captured()&&!k||I())){if(se==="KeyR"&&X){V();return}se!=="KeyQ"||j||(N==="available"&&V(),j=!0,N==="ready"&&(N="tethered",be=ee=y=K=0,ie=7))}}window.addEventListener("summer:walk",se=>{const U=se.detail;U?.captured===!1&&(j=!1),U?.code==="KeyB"&&U.down&&!k&&me(),U?.code&&xe(U.code,U.down)},z),window.addEventListener("keydown",se=>{!se.repeat&&!se.isComposing&&!se.ctrlKey&&!se.metaKey&&!se.altKey&&!se.defaultPrevented&&!(se.target instanceof HTMLElement&&se.target.matches("input,textarea,[contenteditable=true]"))&&xe(se.code,!0)},z),window.addEventListener("keyup",se=>xe(se.code,!1),z),window.addEventListener("blur",()=>{j=!1},z),window.addEventListener("summer:restart",()=>{X=void 0,me(),k&&V()},z);function ce(se){if(K+=se,N==="missed"){K>.53&&(Ie.copy(r[H]),_());return}if(N!=="tethered"&&N!=="coasting")return;N==="tethered"&&!j&&(N="coasting",y+=4.6,ie+=1.2);const U=9-be,D=7-ee,Z=ZM(U,D)||.001,pe=(U*ie+D*y)/Z,Ce=N==="tethered"&&Z>9.4?Math.max(0,65*(Z-9.4)-5*pe):0;ie+=se*Ce*U/Z,y+=se*(Ce*D/Z-16),be+=ie*se;const Me=ee;ee+=y*se,Ie.copy(Be).addScaledVector(ue,be*ze),Ie.y+=ee,N==="coasting"&&Me>=0&&ee<=0&&Math.abs(21.5-be)*ze<p[H+1]*.92?(Ie.y=s0,H++,_()):(ee<-7||K>3.35||be>27)&&(N="missed",K=0)}function Ne(se,U){k!==U&&(k=U,me(),U&&!I()&&V()),X&&I()&&me();const D=k||n.captured();if(!!X&&D){N!=="finished"&&(H>0||N!=="ready")&&(q+=se);const qe=Math.ceil(se*120);for(let Ye=0;Ye<qe;Ye++)ce(se/qe)}if(X){const qe=n.snapshot();n.restore({...qe,position:Ie.toArray(),eye:1.62,stepOffset:0,bob:0,vx:0,vy:0,vz:0,flight:!1,lift:0,jump:0})}const pe=N==="tethered"&&K>=1.09&&K<1.87;if(S.rotation.y+=se*2,g.visible=v.visible=!!X&&N!=="finished",v.scale.setScalar((p[H+1]??1)*(.62+.06*Qu(6*K))),C.visible=N==="tethered",C.visible&&(T.set(.28,-.22,-.44).applyQuaternion(e.quaternion).add(e.position),C.position.lerpVectors(T,g.position,.5),T.subVectors(g.position,T),C.scale.y=T.length(),C.quaternion.setFromUnitVectors(w,T.normalize()),C.material=pe?l:f),R.hidden=!D||I(),R.hidden)return;const Ce=N==="available"?"Hold Q to swing across the sky islands":N==="finished"?(fe?"Personal best  ":"Finished  ")+Xe(q)+"   ·   R to retry":N==="missed"?"Missed   ·   Back to the last island":N==="tethered"?pe?"Release Q now":K<1.09?"Hold Q…":"Too late":N==="coasting"?"Coasting":"Hold Q to swing";R.style.color=pe?"#ffe388":"#fff";const Me=X&&N!=="finished"?H+" / "+o+"   ·   "+Ce+"   ·   "+Xe(q):Ce;R.textContent!==Me&&(R.textContent=Me)}function Ee(){if(X)return{home:X,phase:N,index:H,elapsed:q,age:K,record:fe,horizontal:be,vertical:ee,vx:ie,vy:y,start:Be.clone(),position:Ie.clone()}}function Ze(se){X=se.home,H=se.index,H<o&&(Ie.copy(se.start),_()),Ie.copy(se.position),{phase:N,elapsed:q,age:K,record:fe,horizontal:be,vertical:ee,vx:ie,vy:y}=se,j=!1,L.setAttribute("data-swing",""),Ne(0,!1)}return{save:Ee,resume:Ze,state:()=>({phase:N,index:H,total:o,elapsed:q,best:ae}),update:Ne,dispose(){A.abort(),me(),R.remove(),i.removeFromParent();for(const se of[a,c,l,u,f,h,m,x,M,C.geometry])se.dispose()}}}const rn="#613925",Fi="#ac6739",pr="#356564",_s="#efc58b",Ti="#84786c",ts="#ffebc4",kr="#4d4745",Ph="#b54f32",dm=["",rn,Fi,pr,_s,Ti,ts,kr,Ph];function Ia(...s){return[new gt,...s.map((e,t)=>{const n=new gt(dm[t+1]),i=new gt(e);return i.setRGB(i.r/n.r,i.g/n.g,i.b/n.b)})]}const tf={cottage:Ia(rn,Fi,pr,_s,Ti,ts,kr,Ph),brick:Ia("#46332e","#9b673f","#243f53","#eac99f","#776f64","#bb5b3f","#363439","#444e61"),timber:Ia("#472e21","#bf834c","#933f32","#f6cc86","#7b7368","#b57c48","#494038","#3d6058"),stone:Ia("#473732","#976b4d","#474763","#dcb683","#807c78","#c5bba2","#403943","#3d5060"),industrial:Ia("#394555","#647587","#d78437","#eeb871","#747579","#aab7bc","#303941","#576571")},QM=new Ks,{sin:yi,cos:zr,atan2:bl,hypot:o0}=Math,Ir=bl(1.84,2.7),ys=.72,Uo=.35,zi=s=>.86*(1-s*s/25),pm=.712,Ro=1.968,Lh=new WeakMap;function ew(s,e,t){const n=Lh.get(s);if(!n)return;const i=e.x-s.position.x,r=e.z-s.position.z;if(i*i+r*r<64)n.age+=t,n.hearth.scale.y=.92+.09*yi(n.age*11)+.07*yi(n.age*19);else if(!n.phase)return;const o=yi(s.rotation.y),a=zr(s.rotation.y),c=i*a-r*o,l=i*o+r*a-Ro,u=c*c+l*l,f=e.y-s.position.y,h=f>-.1&&f<4&&u<(n.open?2.35**2:1.9**2);h&&!n.phase&&(n.swing=l<0?-1:1),n.open=h;const m=ri.clamp(n.phase+t*(h?4:-2.1),0,1);if(n.phase===m)return;n.phase=m;const x=n.swing*Math.PI*.5*m*m*(3-2*m);return n.leaves[0].rotation.y=x,n.leaves[1].rotation.y=-x,!0}function tw(s,e,t,n,i,r,o=1.62){const a=Math.abs(e),c=Math.abs(t),l=r??Uo,u=l+o+.13;function f(g,p){const S=Math.max(0,g),b=Math.max(0,p);return S===0&&b===0||S*S+b*b<n*n}if(s==="tower"){if(l>9.42)return!1;const g=l<=5.7?2.46:Math.max(.13,2.52-(l-5.7)*.8);return e*e+t*t<(g+n)**2||l<.19&&f(a-.65,Math.abs(t-2.28)-.33)}if(s==="bridge"){if(r!==void 0&&l>=Math.max(0,zi(t))+1.19)return!1;if(f(a-1.48,Math.abs(c-5)-.39)&&l<-.04)return!0;const g=Math.max(0,zi(t));return u<g-.39?!1:r!==void 0&&l<g-.06&&u>g-.02&&f(a-1.36,c-5)?!0:f(Math.abs(a-1.18)-.17,c-5.09)}if(s!=="house")return!1;if(l<5.36&&u>3.28&&f(Math.abs(e-1.68)-.35,Math.abs(t+.82)-.35))return!0;if(l>5.03)return!1;if(u>2.72&&f(a-2.76,c-2.2)&&l<5.02-.68*Math.max(0,a-n)||u>4.62-.68*Math.min(3.18,a+n)&&f(a-3.18,c-2.58)&&l<5.02-.68*Math.max(0,a-n))return!0;if(l>=2.92)return!1;if(f(Math.abs(a-2.59)-.17,c-2.18)||f(a-2.7,Math.abs(t+2.03)-.17)||f(Math.max(ys-a,a-2.7),Math.abs(t-2.03)-.17)||u>2.55&&f(a-.9,Math.abs(t-2.21)-.62)||l<1.55&&f(Math.abs(e+1.5)-.74,Math.abs(t+1.54)-.33)||l<1.95&&f(Math.abs(e-1.6)-.62,Math.abs(t+1.52)-.35))return!0;const h=i&&Lh.get(i);if(!h||l>=2.55)return!1;const m=h.leaves[0].rotation.y,x=pm-a,M=t-Ro;return f(Math.abs(x*zr(m)-M*yi(m)-.354)-.35,Math.abs(x*yi(m)+M*zr(m))-.061)}function nw(s,e,t,n=0,i){if(s==="bridge"&&Math.abs(e)<=1.36&&Math.abs(t)<=5.39){const r=Math.max(0,zi(t))+.11;return i===void 0||i>=r-.14?r:void 0}if(s==="house"){if(Math.abs(e)<=2.7&&Math.abs(t)<=2.16)return Uo;if(Math.abs(e)<=.95&&t>=2.16&&t<=3.14)return(Uo+n)*(3.14-t)/.98-n}}function mm(s,e="cottage",t,n=new Vn({vertexColors:!0,roughness:.86})){s==="bridge"&&(t={...{timber:{base:"planks"},brick:{base:"brick",wood:"brick"},stone:{base:"fieldstone",wood:"paving"},industrial:{base:"concrete",wood:"metal"}}[e??"cottage"],...t});const i=Object.hasOwn(tf,e)?tf[e]:tf.cottage;return VM(n,e,t,i),n}function iw(s,e,t){const n=s.children.find(i=>i instanceof lt&&i.geometry.hasAttribute("finishStyle"));n instanceof lt&&n.material instanceof Vn&&mm(s.name,e,t,n.material)}function sw(s,e,t,n,i=0,r=0){const o=new et;o.name=s;const a=e||Ph,c=mm(s,t,n);s==="house"&&(c.shadowSide=Ms);const l=new Vn({vertexColors:!0,emissive:"#ffad44",emissiveIntensity:1.35,roughness:.23}),u=[],f=[],h=[],m=[],x=new O,M=new gt,g=new O,p=new ss;function S(N,k,H,q,X,K=1,j=1,ae=1,fe=0,he=0,Ie=1,Be=!1){M.set(k).multiplyScalar(Ie);const ue=N.attributes.position,be=s==="bridge"&&k===e,ee=Be?4:[rn,Fi,pr,_s].includes(k)||be?3:k===ts?2:k===Ti||k===kr?1:k==="#98472d"?5:0,ie=be||Be&&e?0:Math.max(0,dm.indexOf(k)),y=K>=j&&K>=ae?0:j>=ae?1:2,ze=N instanceof Vi?N.parameters:void 0,I=ze?Math.PI*(ze.radiusTop+ze.radiusBottom):0;p.set(0,he,fe,"YZX");const Xe=new Es().setFromEuler(p);for(let me=0;me<(N.index?.count??ue.count);me++){const _=N.index?.getX(me)??me;x.fromBufferAttribute(ue,_),x.set(x.x*K,x.y*j,x.z*ae),g.fromBufferAttribute(N.attributes.normal,_);const V=ee===3&&!ze;if(V){const Ne=g.x?0:g.y?1:2,Ee=Ne===y?(y+1)%3:y,Ze=x.getComponent(Ee),se=x.getComponent(3-Ne-Ee);h.push(Ze+H*.71+X,se+q*.37+H-X*.23,0)}const xe=Be&&fe&&g.y;if(x.applyQuaternion(Xe),!V)if(ze&&Math.abs(g.y)<.9999)h.push(N.attributes.uv.getX(_),x.y+q,I);else if(xe){const Ne=Math.abs(x.x+H)*zr(Ir)+(4.9-x.y-q)*yi(Ir);h.push(x.z+X,-Ne*.325/.34,0)}else{g.applyQuaternion(Xe);const Ne=Math.abs(g.y)>.65,Ee=Ne||Math.abs(g.z)>Math.abs(g.x)?x.x+H:x.z+X;h.push(Ee,Ne?x.z+X:x.y+q,0)}m.push(ee,ie),u.push(x.x+H,x.y+q,x.z+X);let ce=1;if(s==="house"){const Ne=x.y+q;if(ee===2&&(ce-=.2*Math.max(0,1-Math.abs(Ne-2.91)*1.7)),Ne<=.38&&ee>0&&ee<4){const Ee=Math.max(Math.abs(x.x+H)/2.57,Math.abs(x.z+X)/1.98);ce-=.23*Math.min(1,Math.max(0,Ee-.5)*2)}}f.push(M.r*ce,M.g*ce,M.b*ce)}}function b(N,k,H,q,X,K,j,ae=0,fe=0,he=1,Ie=!1){S(QM,N,k,H,q,X,K,j,ae,fe,he,Ie)}function v(N,k=c){const H=new on;H.setAttribute("position",new $t(u,3)),H.setAttribute("color",new $t(f,3)),k===c&&(H.setAttribute("finishUv",new $t(h,3)),H.setAttribute("finishStyle",new $t(m,2))),H.computeVertexNormals(),H.computeBoundingBox();const q=new lt(H,k);return H.boundingBox.getCenter(q.position),H.center(),q.name=N,q.castShadow=q.receiveShadow=k===c,o.add(q),u.length=f.length=0,h.length=m.length=0,q}if(s==="bridge"){const N=Math.max(.32,i+.22);for(const k of[-5,5])b(Ti,0,.025-N/2,k,2.96,N,.78);v("Stone abutments");for(const k of[-1.13,1.13])for(let H=-5;H<5;H++){const q=zi(H+1)-zi(H);b(rn,k,zi(H+.5)-.18,H+.5,o0(1,q)+.04,.34,.23,bl(q,1),-Math.PI/2)}v("Arched supports");for(let k=0;k<4;k++){for(let H=0;H<8;H++){const q=-5+(k*8+H+.5)*10/32;b(e||Fi,0,zi(q)+.05,q,.304,.12,2.72,bl(-1.72*q,25),-Math.PI/2,.95+.11*yi(H*8))}v("Deck "+(k+1))}for(const k of[-1.22,1.22]){for(let H=-5;H<=5;H+=2){if(b(rn,k,zi(H)+.51,H,.15,1.18,.15),b(_s,k,zi(H)+1.1,H,.2,.07,.2),H===5)continue;const q=zi(H+2)-zi(H);for(const X of[.47,.96])b(Fi,k,zi(H)+q*.5+X,H+1,o0(2,q),.1,.12,bl(q,2),-Math.PI/2)}v("Handrail")}return o}if(s==="tower"){let N=function(H,q,X,K,j,ae=!1){S(new Vi(Math.max(.01,K),X,j,16,1,!1,Math.PI),H,0,q,0,1,1,1,0,0,1,ae)};const k=Math.max(1,i+.95);N(Ti,.7-k/2,2.45,2.12,k),N(kr,.7,2.16,2.16,.18),v("Stone footing"),N(ts,2.05,2.05,1.85,2.6),b(rn,0,1.25,2,.99,2.2,.24),b(pr,0,1.19,2.14,.8,2,.07),b(Ti,0,.17-k/2,2.28,1.3,k,.65),v("Gate"),N(Ti,3.32,1.98,1.98,.23),N(ts,4.58,1.85,1.8,2.4),N(rn,5.76,1.9,2.25,.42),v("Keep");for(let H=0;H<8;H++){const q=H*Math.PI/4;b(rn,1.82*yi(q),4.65,1.82*zr(q),.62,1.36,.15,0,q)}v("Window recesses");for(let H=0;H<8;H++){const q=H*Math.PI/4;b(_s,1.91*yi(q),4.65,1.91*zr(q),.36,1.11,.04,0,q)}v("Lanterns",l);for(let H=0;H<7;H++)N(a,6+H*.42,2.51-H*.34,1.98-H*.34,.48,!0);return N(_s,9,.15,.01,.8),v("Spire"),o}const C=Math.max(i,r,.15)+.35;b(Ti,0,(.29-C)/2,0,5.52,C+.29,4.3);for(let N=0;N<3;N++){const k=(N+1)*(Uo+r)/3-r;b(Ti,0,(k-C)/2,2.975-N*.33,1.9,C+k,.34)}v("Stone footing");for(let N=0;N<16;N++){const k=(7*N%13-6)*.24;for(const[H,q]of[[-2.625,k],[k,2.625]])b(Fi,(H+q)/2,Uo-.035,(N-7.5)*.27,q-H-.004,.07,.266,0,0,.84+.12*yi(N*9+H))}v("Floorboards");for(const N of[-1,1]){let k=function(X,K,j,ae){b(ts,(X+K)/2,(ae+j)/2,N*1.98,K-X,ae-j,.24)};const H=N>0?[[-2.7,-ys],[ys,2.7]]:[[-2.7,2.7]];for(const[X,K]of H)k(X,K,Uo,1.15),k(X,K,2.23,2.92);for(const[X,K]of[[-2.7,-2.18],[-1.18,-ys],[ys,1.18],[2.18,2.7]])k(X,K,1.15,2.23);N>0?k(-ys,ys,2.55,2.92):k(-ys,ys,1.15,2.23);const q=N*2.56;b(ts,q,.75,0,.28,.8,3.72),b(ts,q,2.575,0,.28,.69,3.72),b(ts,q,1.69,-1.055,.28,1.08,1.61),b(ts,q,1.69,1.305,.28,1.08,1.11)}const w=new Dl;w.moveTo(-2.7,0),w.lineTo(2.7,0),w.lineTo(0,1.84),w.closePath(),S(new tc(w,{depth:4.2,bevelEnabled:!1}),ts,0,2.91,-2.1),v("Lime plaster"),b(Fi,0,2.895,0,5.24,.08,4.04);for(const N of[-1,1]){for(const k of[-2.65,-.79,.79,2.65])b(rn,k,1.64,N*2.12,.14,2.64,.14);for(const k of[.36,2.88]){if(N>0&&k<1)for(const H of[-1,1])b(rn,H*1.77,k,2.12,2.1,.18,.17);else b(rn,0,k,N*2.12,5.65,.18,.17);b(rn,N*2.68,k,0,.16,.18,4.3)}b(rn,N*1.39,3.44,2.13,1.56,.13,.13,-N*.72),b(rn,N*.56,3.56,2.13,.11,1.35,.14)}for(const N of[-1.78,-.64,.64,1.78])b(rn,0,2.8,N,5.18,.15,.15);v("Oak frame"),b(rn,0,2.63,2.04,1.78,.16,.39);for(const N of[-1,1])b(rn,N*.79,1.45,1.965,.14,2.2,.3);b(Fi,0,2.72,2.42,1.82,.11,.83),b(rn,0,2.68,2.81,1.9,.13,.08),b(Fi,0,.36,2.025,1.45,.025,.44),v("Lintel and threshold");const T=[],L=ys/5;for(const N of[-1,1]){const k=N*pm;for(let q=0;q<5;q++)b(pr,N*(q+.5)*L,1.45,Ro,L,2.2,.07,0,0,.88+.05*q);for(const q of[-1,1]){const X=Ro+.045*q;for(const K of[.49,1.2,2.39])b(pr,N*.358,K,X,.69,.095,.028);for(const K of[.053,.66])b(pr,N*K,1.45,X,.066,2.16,.024);for(const K of[.61,2.28]){b(kr,N*.48,K,X+q*.02,.44,.045,.025);for(const j of[.29,.59])b(_s,N*j,K,X+q*.037,.023,.023,.012)}b(kr,N*.114,1.376,X,.074,.21,.026),b(_s,N*.114,1.4,X+q*.045,.065,.065,.073)}const H=v("Painted door");H.geometry.translate(H.position.x-k,H.position.y,H.position.z-Ro),H.position.set(k,0,Ro),T.push(H)}for(const N of[-2.12,-.88])for(const k of[-1.78,-1.31])b(rn,N,.704,k,.083,.73,.083);b(rn,-1.5,.98,-1.54,1.36,.14,.54),b(Fi,-1.5,1.087,-1.54,1.47,.08,.65),b("#f2d394",-1.45,1.131,-1.51,.56,.008,.36,0,.09);for(let N=0;N<4;N++)b(N%2?"#638e89":"#a76a39",-1.54+N*.059,1.137,-1.55+.035*yi(N*2),.115,.003,.056,0,N*.76);for(const N of[-.24,.24])b(_s,-1.45+N,1.15,-1.51,.04,.04,.38,0,.09);for(let N=0;N<3;N++){const k=1.13+N*.065;b(["#4a725d","#96422a","#415677"][N],-1.97,k+.033,-1.57,.269,.065,.35,0,.12*N),b("#fee4a3",-1.97,k+.033,-1.57,.262,.044,.358,0,.12*N)}b(Ti,1.6,.405,-1.51,1.24,.11,.69),b("#291d1c",1.6,.79,-1.8,.86,.7,.09);for(const N of[1.1,2.1])b(Ti,N,.79,-1.54,.21,.71,.59);b(Ti,1.6,1.22,-1.54,1.22,.21,.6),b(rn,1.6,1.38,-1.51,1.24,.105,.7);for(const N of[-1,1])b(rn,1.6,.56,-1.48,.76,.1,.12,.12*N,.38*N);b("#98472d",0,.358,-.08,2.16,.013,1.78);for(const N of[-1,1]){b("#ecc389",0,.366,-.08+.79*N,2.04,.003,.038),b("#ecc389",.995*N,.366,-.08,.038,.003,1.56);for(let k=0;k<15;k++)b("#ddad7a",-.98+k*.14,.357,-.08+.922*N,.048,.009,.076);for(let k=-3;k<=3;k++)b("#e69957",k*.247,.366,-.08+.58*N,.11,.003,.11,0,.785)}for(let N=0;N<3;N++){const k=.62-.17*N;b(["#ebba70","#69423b","#317674"][N],0,.367+N*.002,-.08,k,.002,k,0,.785)}v("Map table, kilim and fireplace");const R=new Ll(1,1,6);for(let N=0;N<5;N++){const k=.19+Math.sin((N+1)*.51)*.27;S(R,N%2?"#ffac36":"#ffce59",1.34+N*.13,.57+k/2,-1.53,.099,k,.123,.2*yi(N))}const A=v("Glowing coals",l);A.geometry.translate(0,A.position.y-.57,0),A.position.y=.57,Lh.set(o,{leaves:T,phase:0,swing:1,open:!1,hearth:A,age:0});function z(N){function k(H,q,X){function K(j,ae,fe,he,Ie,Be,ue){H?b(j,q*(2.56+he),fe,X+ae,ue,Be,Ie):b(j,X+ae,fe,q*(1.98+he),Ie,Be,ue)}if(N){K("#aed6ce",0,1.69,0,.93,1,.018);return}for(const j of[-1,1]){K(rn,j*.49,1.69,0,.075,1.13,.34),K(rn,0,1.69+j*.525,0,1.08,.08,.34),K(pr,j*.675,1.69,.2,.29,1.05,.08);for(const ae of[1.38,2])K(rn,j*.675,ae,.26,.295,.055,.04)}K(Fi,0,1.1,.05,1.16,.1,.46),K(rn,0,1.69,0,.055,1,.09),K(rn,0,1.69,0,.94,.055,.09)}for(const H of[-1,1]){k(!0,H,.25);for(const q of[-1.68,1.68])k(!1,H,q)}}z(!1),b(rn,0,3.56,2.16,.96,.9,.16),v("Shutters"),z(!0),v("Glazing",new Vn({vertexColors:!0,transparent:!0,opacity:.21,depthWrite:!1,emissive:"#db9e53",emissiveIntensity:.24,roughness:.16}));for(const N of[-.2,.2])for(const k of[-.19,.19])b(_s,N,3.56+k,2.25,.35,.33,.04);v("Hearth light",l);for(const N of[-1,1]){b(rn,N*1.54,3.7,0,3.8,.16,5.04,-N*Ir);for(const k of[-2.54,2.54])b(Fi,N*1.54,3.7,k,3.88,.19,.1,-N*Ir)}v("Rafters");for(const N of[-1,1]){for(let k=0;k<11;k++){const H=(10.5-k)*.34,q=k%2*.5;for(let X=0;X<16+q;X++){const K=Math.max(0,X-q)*.314,j=Math.min(16,X+1-q)*.314,ae=(K+j)*.5-2.512;b(a,N*H*zr(Ir),4.9-H*yi(Ir),ae,.4,.085,j-K-.004,-N*(Ir+.075),0,1+.17*yi(k*7.8+X*32.5+N),!0)}}v("Clay shingles")}return b(a,0,4.92,0,.29,.19,5.13,0,0,1,!0),b(Ti,1.68,4.31,-.82,.56,1.97,.53),b(kr,1.68,5.25,-.82,.7,.14,.69),b(rn,1.68,5.33,-.82,.43,.04,.41),v("Ridge and chimney"),o}function rw(s,e,t,n,i,r){return{update(o){},dispose(){}}}function ow(s){return{update(e,t=!1){},dispose(){}}}function aw(s,e,t){const n=Array.from({length:7},()=>({lines:[],target:new O,nearest:1/0})),i=new O,r=i.clone(),o=i.clone(),a=i.clone(),c=i.clone(),l=i.clone(),u=e.max.y-e.min.y;let f=3584;function h(m,x,M,g){m.lerpVectors(x,M,(g-x.y)/(M.y-x.y))}return s.traverseVisible(m=>{if(!f||!(m instanceof lt)||m instanceof Gi||m instanceof ec)return;const x=m.geometry,M=x.getAttribute("position");if(!M)return;const g=x.index,p=x.drawRange.start,S=Math.min(g?.count??M.count,p+x.drawRange.count),b=3*Math.max(1,Math.ceil((S-p)/(3*Math.min(f,768))));function v(C,w){C.fromBufferAttribute(M,g?g.getX(w):w).applyMatrix4(m.matrixWorld)}for(let C=p;C+2<S&&f>0;C+=b){f--,v(i,C),v(r,C+1),v(o,C+2);const w=Math.min(i.y,r.y,o.y),T=Math.max(i.y,r.y,o.y);for(let L=0;L<n.length;L++){const R=n[L],A=e.min.y+u*(L+.45)/n.length;if(!(A>=w&&A<T)||(i.y>A==r.y>A?(h(a,i,o,A),h(c,r,o,A)):(h(a,i,r,A),i.y>A==o.y>A?h(c,r,o,A):h(c,i,o,A)),a.distanceToSquared(c)<4e-4))continue;const z=l.lerpVectors(a,c,.5).distanceToSquared(t);Number.isFinite(z)&&(z<R.nearest&&(R.nearest=z,R.target.copy(l)),R.lines.length<48&&R.lines.push(a.clone(),c.clone()))}}}),n.filter(m=>m.lines.length)}function a0(s,e,t=()=>0,n=[],i=!0){const r=new et;r.name="Summer",r.visible=i;const o={value:0},a={value:1},c={value:0},l={value:new tt},u={value:0},f={value:0},h=new AbortController,m={};function x(ge){typeof ge?.call=="boolean"&&(m.call=ge.call),typeof ge?.micMuted=="boolean"&&(m.micMuted=ge.micMuted),typeof ge?.speaking=="boolean"&&(m.speaking=ge.speaking)}x(window.__summerHints),window.addEventListener("summer:settings",ge=>{x(ge.detail)},{signal:h.signal});const M=`
    varying vec3 local, viewNormal;
    void main() {
      local = position;
      viewNormal = normalMatrix * normal;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }
  `,g=new lt(new $o(1,40,26),new On({uniforms:{t:o,lid:a,eyes:l,smile:u,work:c},vertexShader:M,fragmentShader:`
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
    `})),p=new lt(new $s(2,2),new On({uniforms:{t:o,work:c,voice:f},vertexShader:M,transparent:!0,depthWrite:!1,blending:Wa,fragmentShader:`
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
    `}));r.add(g,p),s.add(r);const S=new on,b=new xn(new Float32Array(1024*3),3),v=new xn(new Float32Array(1024),1),C=new xn(new Float32Array(1024),1);S.setAttribute("opacityScale",C),S.setAttribute("position",b),S.setAttribute("power",v);const w=new gh(S,new On({transparent:!0,depthWrite:!1,vertexShader:`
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
    `}));w.name="Summer • stardust",w.visible=!1,w.frustumCulled=!1,w.renderOrder=2,s.add(w);const T=new mh(new on,new Pl({color:4767743,transparent:!0,depthWrite:!1,toneMapped:!1}));T.name="Summer • survey",T.renderOrder=1,T.visible=!1,T.frustumCulled=!1,s.add(T);const L=new xn(new Float32Array(6*488),3);T.geometry.setAttribute("position",L);let R=0,A=0;function z(ge,ke,it=1){R>=v.count||it<=0||ke<=.001||(b.setXYZ(R,ge.x,ge.y,ge.z),v.setX(R,ke),C.setX(R++,it))}function N(ge,ke){A>=L.count||(L.setXYZ(A++,ge.x,ge.y,ge.z),L.setXYZ(A++,ke.x,ke.y,ke.z))}const{clamp:k,smoothstep:H,damp:q}=ri,X=new O,K=new O,j=new O,ae=new O,fe=new O,he=new O,Ie=new O,Be=new O,ue=new O,be=ge=>Math.max(-.75,t(ge.x,ge.z));let ee=!1,ie=Number(i),y=0,ze=0,I=0,Xe=0,me=0,_=0,V=0,xe=0,ce=-10,Ne=0,Ee=!1,Ze=!1;const se=new O,U=new O,D=new O,Z=new O,pe=new bt,Ce=new bt;let Me=-1/0;const qe=new O,Ye=new O;let de=!1,Ge=0;const $=[];let _e=[];const W=Array.from({length:28},()=>({at:new O,time:-1/0}));let J=-1,le=!1,De=0,Ve=6,Ke=0,Y=!1,Oe=0,ve=-10;const Te=new O,je=new Es;let Je=!1;function ht(){if(Je)return!1;Je=!0;try{const ge="summer-world-first-flight";if(localStorage.getItem(ge))return!1;localStorage.setItem(ge,"1")}catch{}return!0}const _t=[];let Ot=0,Ct=0,Et=0;const Gt=new Map;let Wi=0,os=0,Pn;const Xi=new WeakMap,oi=[];let qi=!1,Ln;window.addEventListener("summer:locomotion",ge=>{qi=!!ge.detail?.riding},{signal:h.signal});const an=new Br,Dn=new O,wn=new O;let en=!0;const $n=()=>{en=!0};s.addEventListener("childadded",$n),s.addEventListener("childremoved",$n),window.addEventListener("summer:terrain-ready",$n,{signal:h.signal});function Nn(){if(en){en=!1,oi.length=0,Ln=void 0;for(const ge of n)oi.push(ge);for(const ge of s.children){if(ge.userData.summerPart==="boat"&&ge.name==="Rowboat"&&(Ln=ge),!ge.visible||typeof ge.userData.summerLevelId!="string")continue;let ke=Xi.get(ge);ke||(ke=new zn().setFromObject(ge).expandByScalar(.42),Xi.set(ge,ke)),ke.isEmpty()||oi.push(ke)}}}function Ci(ge){for(const ke of oi){if(!ke.containsPoint(ge))continue;const{min:it,max:ot}=ke,pt=ge.x-it.x<ot.x-ge.x?it.x-.35:ot.x+.35,wt=ge.z-it.z<ot.z-ge.z?it.z-.35:ot.z+.35;Math.abs(ge.x-pt)<Math.abs(ge.z-wt)?ge.x=pt:ge.z=wt}ge.y=Math.max(ge.y,be(ge)+.78)}function Sn(ge){Ci(ge);const ke=r.position;an.direction.subVectors(ge,ke).setY(0);const it=an.direction.length();if(it<.001)return;an.direction.divideScalar(it),an.origin.copy(ke);let ot=it;for(const pt of oi){if(pt.min.x>ke.x+14||pt.max.x<ke.x-14||pt.min.z>ke.z+14||pt.max.z<ke.z-14)continue;an.origin.y=pt.max.y-.01;const wt=pt.containsPoint(an.origin);if(!wt&&!an.intersectBox(pt,Dn))continue;const St=wt?0:an.origin.distanceTo(Dn);St>it||St>14||wt&&ke.y<pt.max.y||(ge.y=Math.max(ge.y,pt.max.y+.85),ke.y<pt.max.y+.1&&(ot=Math.min(ot,Math.max(0,St-.4))))}ot<it&&(ge.x=ke.x+an.direction.x*ot,ge.z=ke.z+an.direction.z*ot)}function Yi(){an.origin.copy(wn),an.direction.subVectors(r.position,wn);let ge=an.direction.length();if(!(ge<1e-6)){an.direction.divideScalar(ge);for(const ke of oi){if(ke.min.x>wn.x+ge||ke.max.x<wn.x-ge||ke.min.z>wn.z+ge||ke.max.z<wn.z-ge||ke.containsPoint(wn)||!an.intersectBox(ke,Dn))continue;const it=Dn.distanceTo(wn);if(!(it>ge)){ge=Math.max(0,it-.015),an.at(ge,r.position);for(const ot of["x","y","z"])Math.min(Math.abs(Dn[ot]-ke.min[ot]),Math.abs(Dn[ot]-ke.max[ot]))<.001&&(K[ot]=0)}}}}function Cs(){e.getWorldDirection(he).setY(0).normalize(),Be.set(-he.z,0,he.x),X.copy(e.position).addScaledVector(he,5).addScaledVector(Be,1.7),X.y=k(e.position.y-.37,be(X)+1.25,be(X)+2.8),Nn(),Ci(X),r.position.copy(X),U.copy(X),he.subVectors(e.position,X),y=Math.atan2(he.x,he.z),ee=!0}function B(ge,ke){ee||Cs(),Xe=0,Ot=0,Ct=0,$.length=0,j.copy(ge),ke?ae.copy(ke).multiplyScalar(.5).clampScalar(.25,20):(ae.set(1.6,1,1.6),j.y+=ae.y),Ie.subVectors(e.position,j).setY(0),Ie.length()<.3&&Ie.set(1,0,0),Ie.normalize(),Be.set(-Ie.z,0,Ie.x);const it=Be.dot(he.subVectors(r.position,j))>=0?1:-1,ot=Math.min(12,Math.max(ae.x,ae.z))+1.4;X.copy(j).addScaledVector(Ie,.88*ot).addScaledVector(Be,.47*it*ot),X.y=Math.max(be(X),j.y-ae.y)+1.1+Math.min(ae.y*.6,1.5),Nn(),Ci(X);const pt=X.distanceTo(r.position);le=pt>4&&Gt.size===0&&ht(),de=pt>3&&Gt.size===0,Ge=0,le?(e.getWorldDirection(Z),ue.copy(e.position).addScaledVector(Z,4.2),ue.y=Math.max(ue.y-.2,be(ue)+1.25),Ci(ue)):de&&(ue.lerpVectors(r.position,X,.52).addScaledVector(Be,it*Math.min(pt*.15,2.4)),ue.y=Math.max(be(ue)+1.6,ue.y+Math.min(2.9,.32*pt)))}function re(ge,ke){se.copy(ge),xe=Et+1.7}function we(){xe=0}function Ae(ge){ee||Cs(),!Ee&&(X.copy(ge),Nn(),Ci(X),U.copy(X),Ne=Et+2)}function oe(ge,ke){const it=e.position;if(qi&&Ln?.visible){const St=Ln.rotation.y;return X.copy(Ln.position),X.x+=1.31*Math.cos(St)-.85*Math.sin(St),X.z-=1.31*Math.sin(St)+.85*Math.cos(St),X.y+=1.52+.065*Math.sin(1.6*ge),6}const ot=ke&&!Ze&&it.distanceToSquared(U)>625;if(Ze=ke,(Et>=Ne||ot)&&(Ne=Et+.3,D.subVectors(it,U),ot||Math.abs(D.y)<1.65&&D.setY(0).lengthSq()<1.12)){e.getWorldDirection(Z).setY(0).normalize();const St=Z.z*D.x-Z.x*D.z>0?1:-1;Be.set(-Z.z,0,Z.x),U.copy(it).addScaledVector(Z,ot?6:.9).addScaledVector(Be,St*(ot?1.6:1.5)),U.y=k(it.y-.37,be(U)+1.25,be(U)+2.8),Ci(U),Ne=Et+1.3}const pt=.54-.4*Math.max(V,Oe);X.copy(U),X.x+=pt*(.52*Math.sin(.62*ge)+.18*Math.cos(1.22*ge)),X.z+=pt*.4*Math.sin(.88*ge),X.y+=.1*Math.sin(ge*1.6)+.11*V;const wt=2.4+1.35*V;return ri.lerp(wt,5.4,H(X.distanceTo(r.position),1.8,8))}function Qe(ge){ge.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!1);const ke=new O;let it,ot=1/0;return ge.traverseVisible(pt=>{if(!(pt instanceof lt)||pt instanceof Gi||pt instanceof ec)return;const wt=pt.geometry;if(!wt.attributes.position||!wt.drawRange.count)return;wt.boundingSphere||wt.computeBoundingSphere();const St=wt.boundingSphere;if(!St)return;ke.copy(St.center).applyMatrix4(pt.matrixWorld);const Kt=ke.distanceTo(e.position),yn=St.radius*pt.matrixWorld.getMaxScaleOnAxis();if(Kt>80||yn<.01*Kt||yn>Math.min(12,.72*Kt)||(ke.project(e),Math.abs(ke.x)>1||Math.abs(ke.y)>1||Math.abs(ke.z)>1))return;const Pi=ke.x**2+ke.y**2+.005*Kt;Pi<ot&&(it=pt,ot=Pi)}),it}function rt(ge){if(!(!ge||ge===r||ge===T||ge===w)){if(ge.userData.summerPart==="game"){const ke=Qe(ge);if(!ke)return;ge=ke}Xi.delete(ge),$n(),Gt.set(ge.userData.summerLevelId??ge.uuid,ge),os=Math.min(.16,3/Gt.size)}}function st(ge){for(let ke=ge;ke;ke=ke.parent){if(!ke.visible)return!1;if(ke===s)return!0}return!1}function dt(){const ge=Pn?j:r.position;let ke=1/0,it="";for(const[wt,St]of Gt){if(!st(St)){Gt.delete(wt);continue}const Kt=St.getWorldPosition(fe).distanceToSquared(ge);if(!Number.isFinite(Kt)){Gt.delete(wt);continue}if(Kt<ke&&(ke=Kt,it=wt),Gt.size>240)break}const ot=Gt.get(it);if(!ot)return;Gt.delete(it),ot.updateWorldMatrix(!0,!0);const pt=new zn().setFromObject(ot);if(!(pt.isEmpty()||!Number.isFinite(pt.getSize(fe).lengthSq()))){Pn=ot,pe.copy(ot.matrixWorld),xe=0,B(pt.getCenter(fe),pt.getSize(new O)),_e=Gt.size?[]:aw(ot,pt,e.position);for(const wt of _e)$.push(wt.target);if(!$.length){const St=new Br(e.position,new O().subVectors(j,e.position).normalize()).intersectBox(pt,new O);$.push(St??j.clone())}Me=Et,me=Math.max(1.45,.15*$.length+.66)+k(r.position.distanceTo(X)*.035,0,.82),le&&(me+=.86),Gt.size&&(X.copy(j),X.y+=ae.y+1.7),Gt.size?Ut():Ot=le?.64:Math.min(.34,r.position.distanceTo(X)*.04)}}const xt=new O;function Tt(ge){if(ge.updateWorldMatrix(!0,!1),!ge.matrixWorld.equals(pe)&&!(Math.abs(pe.determinant())<1e-9||!Number.isFinite(ge.matrixWorld.determinant()))){Ce.copy(pe).invert().premultiply(ge.matrixWorld),pe.copy(ge.matrixWorld),xt.copy(j),j.applyMatrix4(Ce),qe.subVectors(j,xt),X.add(qe),ue.add(qe);for(const ke of _e)for(const it of ke.lines)it.applyMatrix4(Ce);for(const ke of $)ke.applyMatrix4(Ce);for(const ke of _t)ke.sent>=Me&&ke.goal.applyMatrix4(Ce)}}const Fe=new O,Nt=new O;function Wt(ge,ke){return ge.copy(ke).addScaledVector(he.subVectors(e.position,ke).normalize(),.018)}function vn(){const ge=Xe/Math.max(.1,me-.28);for(let ke=0;ke<_e.length;ke++){const it=_e[ke],ot=(ge-.58*ke/_e.length)/.38;if(ot<0||ot>=1)continue;const pt=H(ot,0,.45),wt=H(ot,.55,1),St=Math.sin(Math.PI*ot);for(let Kt=0;Kt<it.lines.length;Kt+=2){const yn=it.lines[Kt],Pi=it.lines[Kt+1];Wt(Fe,yn),Wt(Nt,Pi),fe.lerpVectors(Fe,Nt,pt),N(Fe.lerp(Nt,wt),fe),Kt%4===0&&z(fe,.52,St)}z(Wt(fe,it.target),1.1,St)}Xe>=Ot&&!Gt.size&&Xe+.32<me&&Ut()}function hn(ge){if(ge&&(J<0||Et-W[J].time>.018)&&(J=(J+1)%W.length,W[J].at.copy(r.position),W[J].time=Et),J<0)return;let ke;for(let it=0;it<W.length;it++){const ot=W[(J+W.length-it)%W.length],pt=1-(Et-ot.time)/.42;if(pt<=0)break;ke&&ke.distanceToSquared(ot.at)>.001&&(pt>.5&&N(ot.at,ke),z(ot.at,.24+.58*pt,pt*pt*.85)),ke=ot.at}}function Ut(){const ge=$[Ct%$.length]??j;_t.length>=16&&_t.shift(),_t.push({goal:ge.clone(),sent:Et}),Ct++,Ot=Xe+(Ct<$.length?.16:.36)}function yt(){for(;_t.length&&Et-_t[0].sent>1.25;)_t.shift();for(const{goal:ge,sent:ke}of _t){const it=Et-ke,ot=Math.min(1,it/.35),pt=k((it-.35*.55)/(.35*1.2),0,1);if(pt<1){const St=k(r.position.distanceTo(ge)*.28,.25,9);for(let Kt=0;Kt<=18;Kt++){const yn=pt+(ot-pt)*Kt/18;fe.lerpVectors(r.position,ge,yn),fe.y+=2*St*yn*(1-yn),Kt&&N(Fe,fe),Fe.copy(fe),z(fe,(.22+.61*(Kt/18)**5)*(1-pt),.7)}}const wt=(it-.28)/.9;if(!(wt<=0||wt>=1)){z(ge,2.8*(1-wt),1-H(wt,.18,.8));for(let St=0;St<12;St++){const Kt=(.2+.75*wt)*(.6+.18*Math.sin(St*13));fe.copy(ge),fe.x+=Kt*Math.sin(2.4*St),fe.z+=Kt*Math.cos(2.4*St),fe.y+=Kt*(.55+Math.sin(3.8*St))-wt*wt*.35,z(fe,.45,1-wt)}}}}const tn=ge=>Math.atan2(Math.sin(ge),Math.cos(ge));let Ft=-10;window.addEventListener("summer:walk",ge=>{const ke=ge.detail;if(ke?.code!=="MouseLeft"||!ke.down||!ee||!r.visible||Ee||document.querySelector("#app[data-hand], #app[data-direction]"))return;e.getWorldDirection(Z),D.subVectors(r.position,e.position);const it=Z.dot(D);it>0&&it<14&&D.lengthSq()-it*it<.31**2&&(Ft=ve=Et)},{signal:h.signal});function Xn(ge,ke,it){if(it&&!ie){Gt.clear();return}if(ee||Cs(),ke=k(ke,0,.05),Xe+=ke,Et+=ke,it){Gt.clear(),ie=Math.max(0,ie-5*ke),r.scale.setScalar(.225*ie),r.visible=ie>0,T.visible=w.visible=!1,Ee&&U.copy(r.position),Pn=void 0,Ee=de=!1,me=c.value=0,ce=-10,_t.length=0,K.setScalar(0);for(const Bt of W)Bt.time=-1/0;return}if(Pn&&!st(Pn)){Pn=void 0,me=0,$.length=0,_e.length=0,_t.length=0,c.value=0;for(const Bt of W)Bt.time=-1/0;ce=-10,Ee=de=!1,U.copy(r.position)}for(let Bt=0;Bt<4&&Gt.size&&Et>=Wi;Bt++)dt(),Wi=Math.max(Wi,Et-ke)+os;const ot=Xe<me;ot&&Pn&&Tt(Pn);const pt=!!m.call&&!!m.speaking,wt=!!m.call&&!m.micMuted;V=q(V,pt||wt?1:0,4,ke),e.getWorldDirection(Z),D.subVectors(r.position,e.position);const St=D.length(),Kt=!ot&&St<14&&Z.dot(D)>.974*St;Kt&&!Y&&Et-ve>3&&(ve=Et),Y=Kt,Oe=q(Oe,Kt?1:0,7,ke),u.value=1-H(Et-ve,.08,1.16),f.value=q(f.value,pt?(.3+.5*Math.abs(Math.sin(ge*9.1)*Math.sin(ge*2.7+1)))*(.6+.4*Math.abs(Math.sin(ge*.9))):0,15,ke),c.value=q(c.value,ot?1:0,6,ke),Ee&&!ot&&(ce=Et,Ye.copy(r.position),U.copy(X).addScaledVector(Be,X.dot(Be)>j.dot(Be)?.78:-.78),U.y=k(U.y,be(U)+1.21,be(U)+2.76),Ne=Et+2.2,Pn=void 0,de=!1),Ee=ot,ie=Math.min(1,ie+ke*4),r.visible=!0;const yn=Et-ce,Pi=yn<.64?Math.sin(yn*Math.PI/.32)*Math.exp(-3*yn):0,gn=Et-Ft,ea=!ot&&gn<.52?Math.sin(gn*Math.PI/.52):0;Nn();let Zs=ot?le?3.65:5.8:oe(ge,wt||pt);if(fe.copy(X),de&&(Ge+=ke,r.position.distanceTo(ue)<.72||Ge>(le?.78:.34)?de=!1:(fe.copy(ue),Zs=le?4.2:7)),ot&&!de&&!Gt.size){const Bt=Math.max(ae.x,ae.z);Bt>7?(fe.set(j.x+Math.cos(Xe*1.5)*Bt*.5,0,j.z+Math.sin(Xe*1.5)*Bt*.5),fe.y=Math.max(be(fe)+3.2+Bt*.07,j.y+ae.y+.78)):(fe.addScaledVector(Be,Math.min(1,Bt*.35)*Math.sin(Xe*1.5)),fe.y+=.18*Math.sin(Xe*2.6))}if(fe.y+=.055*Math.sin(ge*1.45)+.02*Math.sin(ge*2.7)+.28*Pi+.42*ea,wn.copy(r.position),Sn(fe),K.multiplyScalar(1-2*Zs*ke).addScaledVector(he.subVectors(fe,r.position),Zs*Zs*ke),r.position.addScaledVector(K,ke),r.position.y=Math.max(r.position.y,be(r.position)+.78),he.subVectors(r.position,e.position),Math.abs(he.y)<.7){const Bt=he.setY(0).length();Bt<.66&&(Bt<.001&&he.set(1,0,0),he.normalize(),r.position.addScaledVector(he,.66-Bt),K.addScaledVector(he,-Math.min(0,K.dot(he))))}Yi();const wr=K.length();he.subVectors(ot?j:Et<xe?se:e.position,r.position),Kt||ot||pt||wt||St>8||wr>1.5?De=0:Et>Ve&&(De=Math.sin(ge*1.9)>0?.88:-.91,Ke=Et+1.6+.4*Math.sin(ge),Ve=Et+7+2*Math.sin(.6*ge));const oc=Math.atan2(he.x,he.z)+De*(1-H(Et-Ke,-.4,0)),Un=oc+tn(Math.atan2(K.x,K.z)-oc)*H(wr,3,5),Js=tn(Un-y)*(1-Math.exp(-7*ke));y+=Js;const Fl=k(-Math.atan2(he.y,Math.hypot(he.x,he.z)),-.65,.68);ze=q(ze,Fl*(1-H(wr,1,7))+.34*H(wr,1,12)+.03*Math.sin(ge*1.1)+.38*Pi+.06*f.value,9,ke),I=q(I,.045*Math.sin(ge*.9)+.14*V*Math.sin(.74*ge+1)-k(Js/Math.max(ke,.001)*.05,-.3,.3),5,ke),g.rotation.set(ze,y,I,"YXZ"),Te.copy(he).normalize().applyQuaternion(je.copy(g.quaternion).invert()),l.value.x=q(l.value.x,k(Te.x*1.7,-1,1),11,ke),l.value.y=q(l.value.y,k(Te.y*1.7,-1,1),11,ke),p.quaternion.copy(e.quaternion);const ta=.1*ea*Math.cos(gn*Math.PI*4);r.scale.set(1-ta*.5,1+ta,1-ta*.5).multiplyScalar(.262*.86*ie*(1+.012*Math.sin(2.3*ge))),p.scale.setScalar(3.25+.8*ea+.15*Math.sin(ge*1.69)+.26*f.value+.64*Math.max(Pi,0)),o.value=ge;const Gr=Math.min(Math.abs(ge%7.6-2.4),Math.abs(ge%7.6-6.65));if(a.value=H(Gr,.018,.1),R=A=0,ot&&vn(),hn(ot),yt(),_+=ke*(1+2.5*c.value),yn<.62){const Bt=yn/.62;for(let Qs=0;Qs<16;Qs++){const as=Qs*Math.PI/8,mi=.24+.68*Bt;fe.copy(Ye),fe.x+=Math.cos(as)*mi,fe.y+=(.28+.24*Math.sin(as*3))*Bt-.46*Bt*Bt,fe.z+=Math.sin(as)*mi,z(fe,.48*(1-Bt),ie*(1-Bt))}}for(let Bt=0;Bt<Math.floor(28*c.value);Bt++){const Qs=Bt*2.4+_*(.4+.2*Math.cos(Bt*5))*(Bt%2?1:-1),as=(.48+.16*Math.cos(Bt*7))*(1+.5*c.value);fe.set(Math.cos(Qs)*as,.35*Math.sin(Bt*2.8)+.1*Math.sin(ge*.8+Bt),Math.sin(Qs)*as),fe.addScaledVector(K,-Math.min(.03+.16*(Bt/28),1.6/Math.max(.1,wr))),fe.add(r.position),z(fe,.17+.29*c.value,ie*(.55+.42*Math.sin(Bt*9+ge*2.4)))}T.visible=A>0,T.material.opacity=ie*(.67+.12*Math.sin(ge*5)),T.geometry.setDrawRange(0,A),A&&(L.needsUpdate=!0),w.visible=R>0,S.setDrawRange(0,R),R&&(b.needsUpdate=v.needsUpdate=C.needsUpdate=!0)}function Bn(){h.abort(),s.removeEventListener("childadded",$n),s.removeEventListener("childremoved",$n),T.removeFromParent(),T.geometry.dispose(),T.material.dispose(),w.removeFromParent(),S.dispose(),w.material.dispose(),r.removeFromParent(),g.geometry.dispose(),g.material.dispose(),p.geometry.dispose(),p.material.dispose()}return{update:Xn,begin:re,finish:we,build:rt,flyTo:Ae,building:()=>Gt.size>0||Xe<me,dispose:Bn,snapshot:()=>({placed:ee,welcomed:Je,riding:qi,yaw:y,pitch:ze,roll:I,pos:r.position.clone(),home:(Ee?X:U).clone()}),restore(ge){ee=ge.placed,Je=ge.welcomed,qi=ge.riding??!1,y=ge.yaw,ze=ge.pitch,I=ge.roll,r.position.copy(ge.pos),U.copy(ge.home)}}}function cw(s,e,t,n,i=()=>!1,r=-.75){const{clamp:o,damp:a,smoothstep:c,lerp:l}=ri,u=1.75*.28,f=1.75*.55,h=1.3,m=r-h,x=r+.24,M=new O(0,Math.max(n(0,0),m),0),g=()=>Math.max(0,r-M.y);let p=!1,S=0;const b=()=>!p&&ee===void 0&&M.y<=m+.001,v=()=>b()&&e.position.y<r;let C=1.62,w=0,T=0,L=-1;const R=new Set,A=new AbortController,z={signal:A.signal};let N=!1,k=0,H=-.15,q=k,X=H,K=0,j=0,ae=0,fe=0,he=0,Ie=0,Be=0,ue=0,be=!1,ee,ie=!1,y,ze=!1;const I=()=>document.pointerLockElement===t,Xe=()=>ie||I(),me=()=>R.size>0||be||he>0||fe>0||Math.abs(T)>.001||Math.abs(K)+Math.abs(ae)+Math.abs(j)>.01,_=document.createElement("div");_.style.cssText="position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff;box-shadow:0 0 0 1.5px #0008;pointer-events:none",_.hidden=!0,t.parentElement?.append(_);function V(W,J){if(!Number.isFinite(W)||!Number.isFinite(J))return;const le=t.parentElement?.dataset,De=.0025*o(Number(le?.sensitivity)||1,.1,5);q-=W*De,X=o(X+J*De*(le?.invertY==="true"?1:-1),-1.38,1.38)}function xe(){y&&t.hasPointerCapture(y.pointerId)&&t.releasePointerCapture(y.pointerId),y=void 0,ze=!1}function ce(){R.clear(),K=j=he=0,(p||b())&&(ae=0),be=!1,ie=!1,_.hidden=!0,xe(),k=q,H=X,qe()}function Ne(){ce(),I()&&document.exitPointerLock()}function Ee(W,J){return/^(Key[EWASDCG]|Shift(Left|Right)|Arrow(Up|Down|Left|Right)|Space)$/.test(W)?(J?R.has(W)||(R.add(W),W==="Space"&&!p&&!b()&&ee===void 0&&(he=.13),W==="KeyE"&&!p&&(be=!0),W==="KeyG"&&!N&&ee===void 0&&!v()&&(p=!p,ae=he=0,p||(fe=Math.max(0,M.y-n(M.x,M.z))))):R.delete(W),!0):!1}window.addEventListener("summer:walk",W=>{const J=W.detail;if(!J||J.captured===!1)return Ne();J.captured===!0&&(ie=!0,_.hidden=!1),ie&&V(J.dx??0,J.dy??0),typeof J.code=="string"&&typeof J.down=="boolean"&&Ee(J.code,J.down)},z);const Ze=W=>W.code||(W.key===" "?"Space":W.key.length===1?"Key"+W.key.toUpperCase():W.key);window.addEventListener("blur",Ne,z),window.addEventListener("focusin",W=>{W.target!==t&&Ne()},z),window.addEventListener("keydown",W=>{if(!N&&!Xe()||W.defaultPrevented||W.isComposing||W.metaKey||W.ctrlKey||W.altKey)return;const J=W.target===window?document.activeElement:W.target;if(!(J!==t&&J!==document.body&&J!==document.documentElement)){if(W.key==="Tab"||W.key==="Escape"){Xe()&&(W.preventDefault(),Ne());return}Ee(Ze(W),!0)&&W.preventDefault()}},z),window.addEventListener("keyup",W=>Ee(Ze(W),!1),z),document.addEventListener("pointerlockchange",()=>{if(!I())return ce();if(!N)return Ne();xe(),_.hidden=!1},z),document.addEventListener("mousemove",W=>{I()&&V(W.movementX,W.movementY)},z),t.addEventListener("pointerdown",W=>{if(!(!N||Xe()||!W.isPrimary||W.button!==0||y)&&(y=W,t.setPointerCapture(W.pointerId),W.pointerType==="mouse"&&t.requestPointerLock))try{t.requestPointerLock()?.catch(()=>{})}catch{}},z),t.addEventListener("pointermove",W=>{if(!y||y.pointerId!==W.pointerId||Xe())return;const J=W.clientX-y.clientX,le=W.clientY-y.clientY;!ze&&Math.hypot(J,le)<=6||(ze=!0,V(J*1.6,le*1.6),y=W)},z),t.addEventListener("lostpointercapture",W=>{y?.pointerId===W.pointerId&&xe()},z);const se=(W,J)=>n(W,J,M.y+C);function U(W,J){return W*W+J*J<=10816&&!i(W,J,M.y,C)&&se(W,J)<=M.y+.45}function D(W,J,le){if(le<=M.y||W*W+J*J>10816||se(W,J)>le||i(W,J,le,C)||i(M.x,M.z,M.y,C+le-M.y))return!1;let De=M.y,Ve=le;for(let Ke=0;Ke<7;Ke++){const Y=(De+Ve)*.5;i(W,J,Y,C)?De=Y:Ve=Y}return T-=Ve-M.y,M.y=Ve,!0}function Z(W,J,le){const De=M.x,Ve=M.z;if(U(De+W,Ve+J)||D(De+W,Ve+J,le)){M.x+=W,M.z+=J;return}let Ke=0,Y=0;for(let ht=0;ht<12;ht++){const _t=ht*Math.PI/6,Ot=Math.cos(_t),Ct=Math.sin(_t);U(De+.13*Ot,Ve+.13*Ct)||(Ke+=Ot,Y+=Ct)}const Oe=Ke*Ke+Y*Y;if(Oe<.01)return;const ve=W*Ke+J*Y;if(ve>0&&ve*ve>.955*Oe*(W*W+J*J))return;const Te=Math.max(0,ve)/Oe,je=W-Te*Ke,Je=J-Te*Y;U(De+je,Ve+Je)?(M.x+=je,M.z+=Je):U(De+W,Ve)?M.x+=W:U(De,Ve+J)&&(M.z+=J)}let pe=0;function Ce(W){if(pe-=W,pe>0)return;pe=.2;const{x:J,y:le,z:De}=M,Ve=se(J,De);if(!i(J,De,le,C)&&Ve<=le+.45)return!p&&!b()&&!me()&&!N&&!Xe()&&Math.abs(le-Ve)>.005&&!i(J,De,le-.025,C);for(let Ke=0;Ke<=8;Ke+=.2){const Y=Ke?24:1;for(let Oe=0;Oe<Y;Oe++){const ve=k+Oe*Math.PI*2/Y,Te=J+Ke*Math.sin(ve),je=De+Ke*Math.cos(ve);if(Te*Te+je*je>10816)continue;const Je=se(Te,je),ht=p||b()||fe>0?Math.max(le,Je):Math.max(m,Je);if(!i(Te,je,ht,C)){M.set(Te,ht,je),K=ae=j=he=T=0,fe=p?0:Math.max(0,ht-Math.max(Je,m)),qe();return}}}}function Me(W,J){const{x:le,z:De}=M,Ve=M.y-W,Ke=C-J,Y=Math.ceil(Math.max(Math.abs(Ve),Math.abs(Ve+Ke))/.18);for(let Oe=1;Oe<=Y;Oe++){if(!i(le,De,W+Ve*Oe/Y,J+Ke*Oe/Y))continue;let ve=(Oe-1)/Y,Te=Oe/Y;for(let je=0;je<7;je++){const Je=(ve+Te)*.5;i(le,De,W+Ve*Je,J+Ke*Je)?Te=Je:ve=Je}M.y=W+Ve*ve,C=J+Ke*ve,ae=0,Ve<0?fe=0:T=0;break}}function qe(){e.position.copy(M);const W=T>0&&i(M.x,M.z,M.y,C+T)?0:T;e.position.y+=(ee===void 0?C+W:1.06)+Be,e.rotation.set(H+ue,k,0,"YXZ");const J=Number(b())|Number(v())<<1|Number(p)<<2|+(ee!==void 0)<<3;L!==J&&(L=J,window.dispatchEvent(new CustomEvent("summer:locomotion",{detail:{swimming:b(),underwater:v(),flying:p,riding:ee!==void 0}})))}qe();const Ye=(W,J)=>Number(R.has(W))-Number(R.has(J));function de(W,J,le){N&&!J&&Ne(),N=J,N&&p&&(p=!1,ae=0,fe=Math.max(0,M.y-n(M.x,M.z))),W=o(W,0,.065);const De=Ye("KeyD","KeyA"),Ve=Ye("KeyS","KeyW"),Ke=le?.({position:M,active:N||Xe(),interact:be,throttle:-Ve,steer:De,dt:W});be=!1;const Y=ee;if(ee=Ke,!(Ke===void 0&&Ce(W))&&!N&&!Xe()&&!me()&&!b()&&Y===void 0&&Ke===void 0)return;if(Ke!==void 0&&(Y===void 0?(k=q=Ke,H=X=-.23):(k+=Ke-Y,q+=Ke-Y)),q+=Ye("ArrowLeft","ArrowRight")*2.2*W,X=o(X+Ye("ArrowUp","ArrowDown")*1.6*W,-1.38,1.38),k=a(k,q,35,W),H=a(H,X,35,W),ue=a(ue,0,13,W),Ke!==void 0){K=j=ae=fe=he=Be=T=0,qe();return}Y!==void 0&&(C=b()?1.54:1.62);const ve=R.has("ShiftLeft")||R.has("ShiftRight"),Te=b(),je=Ye("Space","KeyC"),Je=c(g(),u*.6,f),ht=p||Te&&(v()||H<-.48)?H:0,_t=je||-Ve*Math.sin(ht),Ot=Ve*(je?1:Math.cos(ht)),Et=(p?ve?15:6:l(ve?5.2:2.25,ve?4:2.5,Je))/Math.max(1,Math.hypot(De,Ot,_t)),Gt=Math.cos(k),Wi=Math.sin(k),os=p?9:Te?7:14;K=a(K,(Gt*De+Wi*Ot)*Et,os,W),j=a(j,(Gt*Ot-Wi*De)*Et,os,W);const Pn=M.x,Xi=M.z,oi=Math.ceil(Math.hypot(K,j)*W/.075),qi=!p&&!Te&&!fe&&!ae?M.y+.32:M.y;for(let Sn=0;Sn<oi;Sn++)Z(K*W/oi,j*W/oi,qi);const Ln=M.y,an=C;let Dn=!1;const wn=se(M.x,M.z);if(p){ae=a(ae,_t*Et,10,W);const Sn=Math.max(wn,m),Yi=Ln+ae*W;M.y=o(Yi,Sn,Math.max(70,Sn)),Yi!==M.y&&(ae=0),C=a(C,1.62,8,W),fe=T=he=0}else if(Te&&wn<=m){const Sn=r-wn,Yi=l(1.54,.48,c(Sn,h,h+.88)),Cs=Ln+C>r-.16?.68:.055;ae=a(ae,_t?_t*Et:Cs,8,W);const B=Ln+C+ae*W,re=o(B,wn+Yi,x);re!==B&&(ae=0),M.y=Math.max(wn,re-1.54),C=re-M.y,fe=T=he=0}else{const Sn=Math.max(wn,m);Te&&(ae=0),he>0&&fe===0&&!Te&&(ae=6.8,he=0),he=Math.max(0,he-W),ae<=0&&fe===0&&Math.abs(Ln-Sn)<=.45?(M.y=Sn,Dn=!Te):(M.y=Math.max(Sn,Ln+(ae-12*W)*W),ae=M.y>Sn?ae-24*W:0),fe=Math.max(0,M.y-Sn),C=a(C,b()?1.54:1.62,8,W)}Me(Ln,an);const en=Ln-M.y;Dn&&Math.abs(en)>.12&&(T+=en),T=a(o(T,-.35,.35),0,16,W);const $n=Math.hypot(M.x-Pn,M.z-Xi);if(p||b()||fe>0)S=0;else{S+=$n;const Sn=ve?1.12:.76;S>=Sn&&(S%=Sn,window.dispatchEvent(new CustomEvent("summer:step",{detail:{wet:g()>.02,sprint:ve}})))}Ie+=$n;const Nn=p||fe>0?0:Math.min(1,$n/Math.max(1e-5,W*5.2));w+=W*2.3+$n*.85;const Ci=(Math.sin(w)*.02+Math.sin(w*.57)*.014)*c(M.y+C-r,.04,.22);Be=a(Be,b()?Ci:Math.sin(5*Ie)*.035*Nn,18,W),qe()}function Ge(){return{position:M.toArray(),eye:C,stroke:w,stepOffset:T,yaw:k,pitch:H,targetYaw:q,targetPitch:X,distance:Ie,bob:Be,kick:ue,vx:K,vz:j,vy:ae,lift:fe,jump:he,nativeCapture:ie,playing:N,rideHeading:ee,flight:p,keys:[...R]}}function $(W){M.fromArray(W.position),p=W.flight??!1,pe=S=0,C=W.eye??1.62,w=W.stroke??0,T=W.stepOffset??0,{yaw:k,pitch:H,targetYaw:q,targetPitch:X,distance:Ie,bob:Be,kick:ue,vx:K,vz:j,vy:ae,lift:fe,jump:he,nativeCapture:ie,playing:N,rideHeading:ee}=W,R.clear();for(const J of W.keys)R.add(J);_.hidden=!Xe(),qe()}function _e(){p=be=!1,S=0,ee=void 0,R.clear(),K=j=ae=fe=he=Ie=T=Be=ue=w=0,M.set(0,Math.max(n(0,0),m),0),k=q=0,H=X=-.15,C=b()?1.54:1.62,pe=0,Ce(0),qe()}return{position:M,update:de,captured:Xe,walking:me,swimming:b,waterDepth:g,underwater:v,flying:()=>p,riding:()=>ee!==void 0,snapshot:Ge,restore:$,reset:_e,cast(){N&&(ue=.019)},dispose(W=!1){A.abort(),xe(),!W&&I()&&document.exitPointerLock(),_.remove()}}}const{sin:Co,cos:Jf,PI:ka,hypot:Qf}=Math,{clamp:lw}=ri;function ul(s){const e=typeof s=="object"&&s?s:{},t=(n,i,r,o)=>typeof n=="number"&&Number.isFinite(n)?lw(n,i,r):o;return{layout:e.layout==="slalom"||e.layout==="circuit"?e.layout:"sprint",count:Math.round(t(e.count,3,16,7)),seconds:t(e.seconds,0,120,0),radius:t(e.radius,.7,2.5,1.4)}}function uw(s,e,t,n,i,r){const{count:o,layout:a,radius:c}=s,l=Array.from({length:o+1},()=>new O),u=(x,M)=>x*x+M*M<1e4&&e(x,M)>n+.14&&!t(x,M),f=[[0,0],[0,7],[-7,4],[9,8],[-3,17],[19,3],[-19,13],[0,26]];function h(x,M,g,p){if(!u(x,M))return!1;l[0].set(x,e(x,M),M);for(let S=1;S<=o;S++){const b=a==="circuit"?(S-1)*2*ka/o:a==="slalom"?S===1?0:S%2?-.58:.58:.37*Co((S-1)*1.2),v=Co(g+b),C=Jf(g+b),w=l[S-1],T=S===1&&a!=="circuit"?4:p,L=l[S].set(w.x+T*v,0,w.z+T*C);if(!u(L.x,L.z))return!1;L.y=e(L.x,L.z);for(const A of[-c,c]){const z=L.x+C*A,N=L.z-v*A;if(!u(z,N)||Math.abs(e(z,N)-L.y)>.8)return!1}let R=w.y;for(let A=.21;A<T;A+=.21){const z=w.x+A*v,N=w.z+A*C,k=e(z,N);if(Math.abs(k-R)>.31||k<=n+.14||t(z,N))return!1;R=k}}return!0}const m=Math.atan2(r.x,r.z);for(const x of[0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7,8])for(const M of[5.6,4.3,3.5])if(h(i.x,i.z,m+x*ka/8,M))return l;f.sort(([x,M],[g,p])=>Qf(x-i.x,M-i.z)-Qf(g-i.x,p-i.z));for(const x of[5.6,4.3,3.5])for(const[M,g]of f)for(let p=0;p<16;p++)if(h(M,g,ka*.5+p*ka/8,x))return l;return[]}function fw(s,e,t,n,i,r=()=>!1,o=-.75){const a=t.parentElement,c=()=>a.hasAttribute("data-rowing")||a.hasAttribute("data-riding"),l=()=>a.hasAttribute("data-hand"),u=new et;u.name="Sun run";const f=new Cn({color:16755991}),h=new Cn({color:16776160}),m=new Cn({color:16772785,transparent:!0,opacity:.48,depthWrite:!1}),x=new Cn({color:16762698,transparent:!0,opacity:.26,depthWrite:!1}),M=new Do(1,.055,8,56),g=new Do(.97,.019,6,56),p=new Do(1,.108,6,56),S=new nc(1),b=new et;b.add(new lt(M,f),new lt(g,h),new lt(p,x));const v=new lt(M,m),C=new et;for(const de of[!0,!1]){const Ge=new lt(S,h);Ge.scale.set(de?.105:.25,de?.32:.085,.1),C.add(Ge)}b.add(C);const w=new fn,T=new Gi(S,h,26);T.frustumCulled=!1;const L=new Gi(S,f,9);L.frustumCulled=!1,u.add(b,v,T,L);const R=document.createElement("div");R.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);text-align:center;color:#fffdf6;font:550 14px/1.3 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none;text-shadow:0 1px 4px #241d1370;white-space:nowrap";const A=document.createElement("div");A.style.cssText="display:inline-flex;gap:14px;padding:8px 16px;align-items:center;border-radius:22px;background:#17150f9e;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px #ffffff22";const z=document.createElement("span"),N=document.createElement("span");z.style.color="#ffe095",A.append(z,N);const k=document.createElement("div");k.style.cssText="margin-top:8px;font-size:13px;text-shadow:0 1px 5px #000,0 0 12px #0009",R.append(A,k);let H;function q(){if(!(document.hidden||!window.AudioContext))try{H??=new AudioContext,H.state==="suspended"&&H.resume().catch(()=>{})}catch{}}function X(de,Ge=0){if(!H||H.state!=="running")return;const $=H.currentTime+Ge,_e=H.createOscillator(),W=H.createGain();_e.frequency.value=329.63*2**(de/12),W.gain.setValueAtTime(1e-4,$),W.gain.exponentialRampToValueAtTime(.085,$+.009),W.gain.exponentialRampToValueAtTime(1e-4,$+.42),_e.connect(W),W.connect(H.destination),_e.onended=()=>{_e.disconnect(),W.disconnect()},_e.start($),_e.stop($+.43)}let K=ul(!0),j,ae=!1,fe=0;const he=de=>a.toggleAttribute("data-racing",de);let Ie=[],Be="idle",ue="",be=0,ee=0,ie=0,y=-10,ze=0,I;const Xe=de=>Math.max(0,de).toFixed(2)+"s",me={sprint:"Sun sprint",slalom:"Sun slalom",circuit:"Sun circuit"},_=new O,V=new O;function xe(de,Ge){const $=Ie[Ge-1],_e=Ie[Ge];de.position.copy(_e),de.position.y+=Math.max(1.1,K.radius),de.rotation.y=Math.atan2($.x-_e.x,$.z-_e.z),de.scale.setScalar(K.radius)}function ce(){const de=Ie[ze],Ge=Ie[ze+1];xe(b,ze+1),v.visible=ze+1<K.count,v.visible&&xe(v,ze+2);for(let $=0;$<L.count;$++)V.lerpVectors(de,Ge,($+1)/(L.count+1)),w.position.set(V.x,i(V.x,V.z)+.15,V.z),w.rotation.set(0,b.rotation.y,0),w.scale.set(.045,.06,.135),w.updateMatrix(),L.setMatrixAt($,w.matrix);L.instanceMatrix.needsUpdate=!0}function Ne(){if(!(!Ie.length||c()||l())){if(ae){const[de,Ge]=Ie,$=Math.atan2(de.x-Ge.x,de.z-Ge.z);n.restore({...n.snapshot(),position:de.toArray(),yaw:$,targetYaw:$,pitch:-.12,targetPitch:-.12,vx:0,vy:0,vz:0,jump:0,lift:0,stepOffset:0,bob:0,kick:0,eye:1.62,flight:!1,rideHeading:void 0})}Ee()}}function Ee(){Be="ready",ee=ze=ie=0,y=-10,b.visible=L.visible=!0,T.visible=!1,ce(),he(!1),N.style.color="white",z.textContent=me[K.layout],N.textContent="Run through the gold ring to start",k.textContent=""}function Ze(){I?.abort(),I=void 0,u.removeFromParent(),R.remove(),he(!1),Be="idle",Ie=[],j=void 0,ze=ee=be=0}function se(de,Ge){if(j=de,K=ul(de),e.getWorldDirection(_),Ie=Ge??uw(K,i,r,o,n.position,_),a.append(R),ie=0,!Ie.length){Be="blocked",he(!1),u.removeFromParent(),z.textContent="No clear route",N.textContent="Try fewer rings",k.textContent="";return}ue="summer.run."+JSON.stringify([K,Ie.map(W=>[W.x.toFixed(1),W.z.toFixed(1)])]);try{be=Number(qo.getItem(ue))||0}catch{be=0}if(u.parent||s.add(u),Ee(),I)return;I=new AbortController;const{signal:$}=I,_e=()=>{(ae||Be!=="ready")&&Ne()};window.addEventListener("keydown",W=>{W.repeat||W.isComposing||W.ctrlKey||W.altKey||W.metaKey||W.defaultPrevented||W.target instanceof HTMLElement&&W.target.matches("textarea,input,[contenteditable=true]")||!ae&&!n.captured()||(q(),W.code==="KeyR"&&_e())},{signal:$}),window.addEventListener("summer:walk",W=>{const J=W.detail;J?.code==="KeyR"&&J.down&&_e(),J?.down&&q()},{signal:$}),window.addEventListener("summer:restart",Ne,{signal:$}),t.addEventListener("pointerdown",q,{signal:$})}function U(de){Be=de?"expired":"finished",fe=ie,he(!1),b.visible=v.visible=L.visible=!1;const Ge=!de&&(!be||ee<be);if(Ge){be=ee;try{qo.setItem(ue,String(be))}catch{}}z.textContent=de?"Time up":Ge?"Personal best":"Finished",N.textContent=Xe(ee),k.textContent=(be&&!Ge?"Best "+Xe(be)+" · ":"")+"R to retry",de?(X(3),X(-2,.15)):(X(12,.09),X(16,.19),X(19,.3),X(24,.46))}function D(de,Ge){return de.layout===Ge.layout&&de.count===Ge.count&&de.seconds===Ge.seconds&&de.radius===Ge.radius}function Z(de){return de.length&&de.every((Ge,$)=>{if(r(Ge.x,Ge.z))return!1;if($===0)return!0;for(let _e=.05;_e<1;_e+=.05)if(V.lerpVectors(de[$-1],Ge,_e),r(V.x,V.z))return!1;return!0})}function pe(){if(Ie.length)return{rules:K,route:Ie,phase:Be,index:ze,elapsed:ee,time:ie,finishedAt:fe,progress:z.textContent,guide:k.textContent}}function Ce(de,Ge){if(D(ul(Ge),de.rules)){if(!Z(de.route))return se(Ge);Ie!==de.route&&se(Ge,de.route),{phase:Be,index:ze,elapsed:ee,time:ie,finishedAt:fe}=de,Be==="running"?(he(!0),z.textContent=de.progress,ce()):(Be==="finished"||Be==="expired")&&(b.visible=v.visible=L.visible=!1,z.textContent=de.progress,N.textContent=Xe(ee),k.textContent=de.guide)}}function Me(de,Ge,$=!1){const _e=$!==ae;if(ae=$,!Ge){Be!=="idle"&&Ze();return}if(j!==Ge){const le=ul(Ge);D(le,K)&&Z(Ie)?j=Ge:se(Ge)}ie+=de;const W=l()||c()||!ae&&(n.flying()||n.swimming());if(Be==="blocked"){R.hidden=W||ie>5;return}if(_e){if(ae&&!c())Ne();else if(Ee(),!ae&&!de)return}if(W){R.hidden=!0,Be==="running"&&!l()&&Ee(),he(!1);return}if((Be==="expired"||Be==="finished")&&!ae&&ie-fe>5&&(Ee(),ie=12),Be==="running"&&!a.hasAttribute("data-racing")&&he(!0),R.hidden=!1,Be==="running"||Be==="ready"){if(C.rotation.z=ie*.84,C.position.y=.09*Co(ie*3),x.opacity=.23+.08*Jf(ie*4),Be==="running"){ee+=de;const Oe=K.seconds-ee;if(N.textContent=Xe(K.seconds?Oe:ee),N.style.color=K.seconds&&Oe<3?"#ffb99b":"white",K.seconds&&Oe<=0){U(!0);return}}const le=Ie[ze+1],De=le.x-n.position.x,Ve=le.z-n.position.z,Ke=Qf(De,Ve);e.getWorldDirection(_);const Y=Math.atan2(_.x*Ve-_.z*De,_.x*De+_.z*Ve);Be==="ready"&&!ae&&ie>9&&(Ke>6||Math.abs(Y)>1)&&(R.hidden=!0),Math.abs(Y)>.78?k.textContent=Y<0?"← Turn left":"Turn right →":Be==="running"?k.textContent="Shift to sprint · R to retry":k.textContent="WASD to move · Shift to sprint"+(be?" · Best "+Xe(be):""),Ke<=K.radius*.92&&Math.abs(n.position.y-le.y)<1.6&&(y=ie,T.position.copy(b.position),T.rotation.copy(b.rotation),X([0,2,4,7,9,12,14,16][ze%8]),n.cast(),Be="running",he(!0),z.textContent=++ze+" / "+K.count,N.textContent=Xe(K.seconds?K.seconds-ee:ee),ze===K.count?U(!1):ce())}const J=ie-y;if(T.visible=J<.54,T.visible){const le=J/.54;for(let De=0;De<T.count;De++){const Ve=De*ka*2/T.count,Ke=K.radius*(.8+le*(.8+.3*Co(De*3)));w.position.set(Jf(Ve)*Ke,Co(Ve)*Ke-le*le*.7,Co(De)*le),w.rotation.set(le,Ve,Ve+le),w.scale.set(.17,.035,.06).multiplyScalar(1-le),w.updateMatrix(),T.setMatrixAt(De,w.matrix)}T.instanceMatrix.needsUpdate=!0}}function qe(){Ze(),H&&H.close().catch(()=>{}),T.dispose(),L.dispose();for(const de of[M,g,p,S,h,f,m,x])de.dispose()}function Ye(){return{phase:Be,gate:ze,total:K.count,elapsed:ee,best:be}}return{update:Me,state:Ye,save:pe,resume:Ce,dispose:qe}}const Da=new O;function Ui(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Da.copy(e),Da[n]=0,Da.normalize();const l=.5*o/(o+a),u=1-Da.angleTo(s)/c;return Math.sign(Da[t])===1?u*l:a/(o+a)+l+l*(1-u)}class hw extends Ks{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new O,c=new O,l=new O(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,m=u.length/6,x=new O,M=.5/i;for(let g=0,p=0;g<u.length;g+=3,p+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*M,c.y-=Math.sign(c.y)*M,c.z-=Math.sign(c.z)*M,c.normalize(),u[g+0]=l.x*Math.sign(a.x)+c.x*r,u[g+1]=l.y*Math.sign(a.y)+c.y*r,u[g+2]=l.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/m)){case 0:x.set(1,0,0),h[p+0]=Ui(x,c,"z","y",r,n),h[p+1]=1-Ui(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),h[p+0]=1-Ui(x,c,"z","y",r,n),h[p+1]=1-Ui(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),h[p+0]=1-Ui(x,c,"x","z",r,e),h[p+1]=Ui(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),h[p+0]=1-Ui(x,c,"x","z",r,e),h[p+1]=1-Ui(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),h[p+0]=1-Ui(x,c,"x","y",r,e),h[p+1]=1-Ui(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),h[p+0]=Ui(x,c,"x","y",r,e),h[p+1]=1-Ui(x,c,"y","x",r,t);break}}}const c0={fieldstone:2,plaster:2,planks:2,rooftiles:2.6,brick:2,metal:1,concrete:2,paving:1.96},eh=Math.PI/180;function dw([s,e,t,n,i,r,o,a,c=0],l){const u=s==="box",f=u?new hw(i,r,o,1,Math.min(.035,.08*Math.min(i,r,o))):(s==="ball"?new $o(.5,20,12):new Vi(s==="cone"?0:.5,.5,1,24)).scale(i,r,o).toNonIndexed(),{position:h,normal:m,uv:x}=f.attributes,M=new gt(/^#[0-9a-f]{6}$/i.test(a)?a:"#ffffff"),g=new Float32Array(h.count*3),p=Math.max(1,Math.round(Math.PI*(i+o)*.5/l));for(let S=0;S<h.count;S++){let b=x.getX(S),v=x.getY(S);if(u){const w=Math.floor(S*3/h.count),T=w===0?o:i,L=w===1?o:r;b*=T/l,v*=L/l,a==="planks"&&L>T&&([b,v]=[v,-b])}else s!=="ball"&&Math.abs(m.getY(S))>.9999?(b*=i/l,v*=o/l):(b*=p,v*=r/l);x.setXY(S,b+e*.317,v+n*.413);const C=.88+.12*(h.getY(S)/r+.5);g[3*S]=M.r*C,g[3*S+1]=M.g*C,g[3*S+2]=M.b*C}return f.setAttribute("color",new xn(g,3)),f.clearGroups(),f.rotateY(c*eh).translate(e,t,n)}function pw(s){const e=new et;e.name="prop";const t=s.slice().sort((i,r)=>i[2]-r[2]),n=Math.max(1,Math.ceil(t.length/6));for(let i=0;i<t.length;i+=n){const r=new et;r.name="Part "+(e.children.length+1);const o=new Map;for(const a of t.slice(i,i+n)){const c=Object.hasOwn(c0,a[7])?a[7]:"paint",l=o.get(c)??[];l.push(dw(a,c==="paint"?1:c0[c])),o.set(c,l)}for(const[a,c]of o){const l=a==="paint"?new Vn({roughness:.7}):BM(a);l.vertexColors=!0;const u=new lt(c.length===1?c[0]:Bb(c),l);u.name=a,u.castShadow=u.receiveShadow=!0,r.add(u)}e.add(r)}return th.delete(s),e}function mw(s){let e=0;const t=[];for(const[n,i,r,o,a,c,l,,u=0,f]of s){const h=r-c*.5;e=Math.max(e,Math.hypot(i,o)+Math.hypot(a,l)*.5),f!==!1&&t.push({x:i,y:r,z:o,h:c,bottom:h,a:a*.5,b:l*.5,box:n==="box",shape:n,sin:Math.sin(u*eh),cos:Math.cos(u*eh)})}return{radius:e,bodies:t}}const th=new WeakMap;function gm(s){let e=th.get(s);return e||(e=mw(s),th.set(s,e)),e}function gw(s){return gm(s).radius}function xw(s,e,t,n,i=0,r=1.62){for(const o of gm(s).bodies){const a=i+r+.1,c=i+.005;if(o.bottom>=a||o.bottom+o.h<=c)continue;let l=1;if(o.shape==="cone"&&(l-=Math.max(0,c-o.bottom)/o.h),o.shape==="ball"){const S=Math.max(0,c-o.y,o.y-a)*2/o.h;l=Math.sqrt(Math.max(0,1-S*S))}const u=e-o.x,f=t-o.z,{sin:h,cos:m}=o,x=o.a*l,M=o.b*l,g=Math.abs(u*m-f*h),p=Math.abs(u*h+f*m);if(!(g>x+n||p>M+n)){if(o.box){if(g<=x&&p<=M||Math.max(0,g-x)**2+Math.max(0,p-M)**2<n*n)return!0}else if(x===M){if(g*g+p*p<=(x+n)**2)return!0}else if((g/(x+n))**2+(p/(M+n))**2<=1)return!0}}return!1}function vw(s,e,t,n,i=-.75,r){const o=HM(),a=new Map;new O,new O,new O,new O,new O;const c=new $x;c.camera=e;let l;const u=()=>{};window.addEventListener("summer:terrain-ready",u),s.addEventListener("childadded",u),s.addEventListener("childremoved",u);function f(g,p,S,b,v=!1){let C=1/0,w=-1/0;const T=v?12:2;for(let A=-T;A<=T;A++){const z=2.76*A/T;for(let N=-T;N<=T;N++){const k=2.15*N/T,H=t(g+b*z+S*k,p-S*z+b*k);C=Math.min(C,H),w=Math.max(w,H)}}const L=t(g+3.14*S,p+3.14*b),R=Math.max(L,w-.2);return{lo:C,hi:w,entry:L,base:R}}function h(g,p,S=p){}function m(g){g.removeFromParent(),g.traverse(p=>{if(p instanceof lt){p.geometry.dispose();for(const S of[p.material].flat())S.dispose()}})}function x(g,p,S,b){if(g!=="bridge"&&g!=="house"&&g!=="tower")return{y:g==="water"||g==="boat"?i:t(p,S),depth:0,drop:0};const v=Math.sin(b),C=Math.cos(b),{lo:w,hi:T,base:L,entry:R}=f(p,S,v,C,!0);let A=L,z=w;if(g==="bridge"){const N=[-5,5].map(k=>t(p+k*v,S+k*C));A=Math.max(i+.06,...N.map(k=>k-.11)),z=Math.min(...N);for(const k of[-1.48,1.48])for(const H of[-5.39,-4.61,4.61,5.39])z=Math.min(z,t(p+k*C+H*v,S-k*v+H*C))}else g==="tower"&&(A=Math.max(t(p,S),T-.5));return{y:A,depth:A-z,drop:L-R}}function M(g=[],p=!0){if(!Array.isArray(g))return;const S=new Set;for(const v of g){if(!(v?.kind==="prop"?Array.isArray(v.pieces)&&v.pieces.length&&v.pieces.every(w=>Array.isArray(w)&&["box","ball","cylinder","cone"].includes(w[0])&&w.length>=8&&w.slice(1,7).every(Number.isFinite)&&Math.min(w[4],w[5],w[6])>0&&typeof w[7]=="string"&&Number.isFinite(w[8]??0)):["house","tower","bridge"].includes(v?.kind))||!v.id||S.has(v.id)||![v.x,v.z,v.yaw??0].every(Number.isFinite))throw new Error("Incomplete build in level. Kept the current world.");S.add(v.id)}const b=new Set(a.keys());for(const v of g){b.delete(v.id);const C=JSON.stringify(v),w=a.get(v.id);if(w?.key===C)continue;const T=JSON.stringify([v.kind,v.x,v.z,v.yaw,v.color,v.pieces,v.anchor]);if(w?.structure===T){iw(w.group,v.style,v.finishes),Object.assign(w.group.userData,{style:v.style,finishes:v.finishes}),p&&n.build(w.group),w.key=C;continue}const{x:L,z:R}=v,A=v.yaw??0,z=v.kind==="prop"?v.pieces:void 0,{y:N,depth:k,drop:H}=x(z&&v.anchor==="water"?"water":v.kind,L,R,A),q=z?pw(z):sw(v.kind,v.color,v.style,v.finishes,k,H);q.userData.summerPart=v.kind,q.userData.summerLevelId=v.id,Object.assign(q.userData,{style:v.style,finishes:v.finishes,stepDrop:H}),z&&(q.userData.pieces=z,q.userData.radius=Math.max(.6,gw(z)+.28)),q.position.set(L,N,R),q.rotation.y=A,w&&m(w.group),s.add(q),a.set(v.id,{key:C,structure:T,group:q}),p&&n.build(q)}for(const v of b)m(a.get(v).group),a.delete(v)}return{sync:M,look:h,foundation:x,target:()=>l,baseHeight:(g,p,S,b=0)=>x(g,p,S,b).y,ids:()=>[...a.keys()],object:g=>a.get(g)?.group,floor(g,p,S){let b;for(const{group:v}of a.values()){const C=g-v.position.x,w=p-v.position.z;if(C*C+w*w>36)continue;const T=Math.sin(v.rotation.y),L=Math.cos(v.rotation.y),R=S===void 0?void 0:S-v.position.y,A=nw(v.name,C*L-w*T,C*T+w*L,v.userData.stepDrop,R);A!==void 0&&(b=Math.max(b??-1/0,v.position.y+A))}return b},update(g){let p=!1;for(const{group:S}of a.values())ew(S,e.position,g)&&(p=!0);return p},blocks(g,p,S,b){for(const{group:v}of a.values()){const C=g-v.position.x,w=p-v.position.z;if(C*C+w*w>(v.userData.radius??6)**2)continue;const T=Math.sin(v.rotation.y),L=Math.cos(v.rotation.y),R=S===void 0?void 0:S-v.position.y;if(v.userData.pieces){if(xw(v.userData.pieces,C*L-w*T,C*T+w*L,.28,R,b))return!0}else if(tw(v.name,C*L-w*T,C*T+w*L,.28,v,R,b))return!0}return!1},dispose(){o(),window.removeEventListener("summer:terrain-ready",u),s.removeEventListener("childadded",u),s.removeEventListener("childremoved",u);for(const{group:g}of a.values())m(g)}}}const yw=!1,_w=!1,bw="day",Mw=[],ww={rings:yw,swing:_w,mood:bw,builds:Mw};document.documentElement.dataset.summerSketch="true";const{view:Mn,part:si,commit:l0,current:u0}=Ob(),{scene:Zn,renderer:wo,canvas:fr,camera:li}=Mn,fl=si("sound",ow,fr.parentElement),So="levels/main.level.json",f0=MM,h0=void 0;if(f0!==null){let s=function(o,a){t.setMode(a&&!1),t.update(o),fl.update(a,!0),n.update(Mn.time+=o,o,a||!n.building())},e=function(o){if(!u0())return;Mn.frame=requestAnimationFrame(e);const a=i.getMode()==="play",c=Math.min(.06,(o-r)/1e3);r=o,a||s(c,!1),i.tick(c,l=>s(l,a))};const t=si("game",EM,f0,Mn),n=si("gameCompanion",a0,Zn,li,void 0,void 0,!1);Mn.ground=()=>0,Mn.collisions=()=>!1,wo.shadowMap.enabled=wo.shadowMap.autoUpdate=!0;const i=l0(void 0,{activeScene:So,getState:()=>({game:t.state(),eye:li.position.toArray(),direction:li.getWorldDirection(new O).toArray()}),setMode(o){o==="play"&&t.testing()?t.restart():t.setMode(o==="play"),fl.update(o==="play",!0)},loadScene(){}},n.build,s);let r=performance.now();e(r)}else{let s=function(){return{player:h.snapshot(),boat:c.snapshot(),rowing:l.snapshot(),relay:x.save(),race:m.save()}},e=function(T){c.restore(T.boat),l.restore(T.rowing);const L=T.relay&&!p.swing?T.relay.home:T.player;h.restore({...L,keys:[],playing:!1,nativeCapture:Mn.nativeCapture}),p.swing&&T.relay&&x.resume(T.relay),!p.swing&&p.rings&&T.race&&m.resume(T.race,p.rings)},t=function(T,L){const R=Mn.time+=T;h.update(T,L,c.control),x.update(T,L,p.swing),f.update(T)&&(wo.shadowMap.needsUpdate=!0),f.look(R,L||h.captured()||h.walking(),h.captured()),g.update(L),fl.update(L),m.update(T,!p.swing&&p.rings,L),i.update(R),o.update(R),u.update(R,T,L),c.update(R,L),l.update(R,T,L,h.position,p.rowing),M.update(L,p.mood),r.update(li.position),a.update(R);const A=new Set(p.builds?.map(H=>H.id)??[]),z=new Set([]);if(h0?.previousLevel!==p.activeScene||!A.equals(z)||h0?.irrigationCached===!1){p.irrigation={};for(const H of p.builds??[])if(H.kind==="plot"&&H.x!==void 0&&H.z!==void 0){const X=Math.hypot(H.x,H.z)<30&&Math.abs((H.y??0)-S)<5;p.irrigation[H.id]=X;const K=f.object(H.id);K&&(K.traverse(j=>{j.userData&&j.userData.waterDrop&&(j.userData.waterDrop.visible=X),j.userData&&j.userData.glowMat&&(j.material.opacity=X?1:.7,j.material.needsUpdate=!0)}),H.watered=X)}}},n=function(T){if(!u0())return;Mn.frame=requestAnimationFrame(n);const L=v.getMode()==="play";if(!L&&!h.captured()&&!h.walking()&&T>w&&T-w<32.333333333333336)return;const R=Math.min(.06,(T-w)/1e3);w=T,L||t(R,!1),v.tick(R,A=>t(A,!0))};Mn.parts.has("game")&&(li.copy(new jn(68,li.aspect,.08,1200),!1),Zn.background=Zn.environment=Zn.fog=null);const i=si("mountains",DM,Zn),r=si("valley",AM,Zn,wo),o=si("grass",qM,Zn,r.ground),a=si("water",NM,Zn,wo,li),c=si("boat",GM,Zn,a.level,fr.parentElement,r.ground,Mn.blocks),l=si("rowingChallenge",kM,Zn,fr.parentElement,a.level,c),u=si("summer",a0,Zn,li,r.ground,r.avoidance),f=si("site",vw,Zn,li,r.ground,u,a.level,r.clearSite);Mn.ground=(T,L,R)=>f.floor(T,L,R)??r.ground(T,L);const h=si("player",cw,Zn,li,fr,Mn.support,Mn.blocks,a.level),m=si("pulse",fw,Zn,li,fr,h,Mn.support,Mn.blocks,a.level),x=si("swing",JM,Zn,li,fr,h),M=si("direction",$M,Zn,fr),g=si("hand",rw,Zn,li,fr,f,Mn.place,Mn.finish);let p=ww;const S=-.75;f.sync(p.builds,!1),p.irrigation=p.irrigation??{};let b;Mn.bridge?.getMode()==="play"&&(b=s());const v=l0(h,{activeScene:So,getState:()=>({swimming:h.swimming(),underwater:h.underwater(),flying:h.flying(),swing:x.state(),mood:M.state(),rowing:l.state(),race:m.state(),player:h.position.toArray(),boat:c.state(),rings:p.rings,builds:f.ids(),eye:li.position.toArray(),direction:li.getWorldDirection(new O).toArray(),target:f.target()}),setMode(T){const L=T==="play";fl.update(L),g.update(L),L&&(b&&(m.update(0,!p.swing&&p.rings,!1),x.update(0,!1,p.swing)),b??=s(),c.reset(),l.reset(),h.reset()),m.update(0,!p.swing&&p.rings,L),x.update(0,L,p.swing),L||(h.update(0,!1),b&&(e(b),b=void 0),f.look(Mn.time,!1))},loadScene:C},u.build,t);window.addEventListener("summer:water-plot",T=>{const L=p.builds?.filter(R=>R.kind==="plot")??[];for(const R of L){p.irrigation||(p.irrigation={}),p.irrigation[R.id]=!0;const A=f.object(R.id);A&&A.traverse(z=>{z instanceof lt&&(z.userData&&z.userData.glowMat&&(z.userData.glowMat.opacity=1),z.material&&(z.material.needsUpdate=!0))})}});async function C(T){const L=++Mn.levelVersion;if(T.replace(/^\.\//,"")!==So)throw new Error("Unknown level "+T);const R=await fetch("./"+So,{cache:"no-store"});if(!R.ok)throw new Error("Cannot load "+So);const A=await R.json();if(L===Mn.levelVersion){if(!Array.isArray(A?.builds))throw new Error("Incomplete level. Kept the current world.");if(Mn.options.loadScene!==C)return Mn.options.loadScene?.(So);f.sync(A.builds),wo.shadowMap.needsUpdate=!0,p=A}}let w=performance.now();n(w)}document.querySelector("#summer-loader")?.remove();const Sw=document.getElementById("loader-overlay"),Ew=document.getElementById("loader-percent");document.getElementById("loader-subtext");const Tw=document.getElementById("loader-progress-fill");setTimeout(()=>{Sw.classList.add("is-hidden")},1e3);let Na=0;const Aw=setInterval(()=>{Na+=Math.random()*15,Na>=95&&(Na=95,clearInterval(Aw)),Ew.textContent=Math.round(Na)+"%",Tw.style.width=Na+"%"},200);
