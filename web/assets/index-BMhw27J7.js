(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kf="172",$m=0,pd=1,Km=2,a0=1,c0=2,Bs=3,ys=0,hi=1,Ti=2,hr=0,To=1,Oa=2,md=3,gd=4,Zm=5,Rr=100,Jm=101,Qm=102,eg=103,tg=104,ng=200,ig=201,sg=202,rg=203,$u=204,Ku=205,og=206,ag=207,cg=208,lg=209,ug=210,fg=211,hg=212,dg=213,pg=214,Zu=0,Ju=1,Qu=2,Io=3,ef=4,tf=5,nf=6,sf=7,l0=0,mg=1,gg=2,dr=0,xg=1,vg=2,yg=3,_g=4,bg=5,Mg=6,wg=7,rf="attached",Sg="detached",u0=300,Do=301,No=302,of=303,af=304,_l=306,_s=1e3,ur=1001,ml=1002,di=1003,f0=1004,Pa=1005,vi=1006,ol=1007,Vs=1008,bs=1009,h0=1010,d0=1011,Ba=1012,Zf=1013,Dr=1014,es=1015,Go=1016,Jf=1017,Qf=1018,Uo=1020,p0=35902,m0=1021,g0=1022,Fi=1023,x0=1024,v0=1025,Ao=1026,Fo=1027,bl=1028,eh=1029,y0=1030,th=1031,nh=1033,al=33776,cl=33777,ll=33778,ul=33779,cf=35840,lf=35841,uf=35842,ff=35843,hf=36196,df=37492,pf=37496,mf=37808,gf=37809,xf=37810,vf=37811,yf=37812,_f=37813,bf=37814,Mf=37815,wf=37816,Sf=37817,Ef=37818,Tf=37819,Af=37820,Rf=37821,fl=36492,Cf=36494,Pf=36495,_0=36283,Lf=36284,If=36285,Df=36286,Ha=2300,Va=2301,nu=2302,xd=2400,vd=2401,yd=2402,Eg=2500,Tg=0,b0=1,Nf=2,Ag=3200,Rg=3201,M0=0,Cg=1,lr="",Rn="srgb",pi="srgb-linear",gl="linear",hn="srgb",Kr=7680,_d=519,Pg=512,Lg=513,Ig=514,w0=515,Dg=516,Ng=517,Ug=518,Fg=519,Uf=35044,kg=35048,bd="300 es",Gs=2e3,xl=2001;class Wo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Md=1234567;const Da=Math.PI/180,ko=180/Math.PI;function ki(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ei[s&255]+ei[s>>8&255]+ei[s>>16&255]+ei[s>>24&255]+"-"+ei[e&255]+ei[e>>8&255]+"-"+ei[e>>16&15|64]+ei[e>>24&255]+"-"+ei[t&63|128]+ei[t>>8&255]+"-"+ei[t>>16&255]+ei[t>>24&255]+ei[n&255]+ei[n>>8&255]+ei[n>>16&255]+ei[n>>24&255]).toLowerCase()}function kt(s,e,t){return Math.max(e,Math.min(t,s))}function ih(s,e){return(s%e+e)%e}function zg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Og(s,e,t){return s!==e?(t-s)/(e-s):0}function Na(s,e,t){return(1-t)*s+t*e}function Bg(s,e,t,n){return Na(s,e,1-Math.exp(-t*n))}function Hg(s,e=1){return e-Math.abs(ih(s,e*2)-e)}function Vg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Gg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Wg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Xg(s,e){return s+Math.random()*(e-s)}function qg(s){return s*(.5-Math.random())}function Yg(s){s!==void 0&&(Md=s);let e=Md+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jg(s){return s*Da}function $g(s){return s*ko}function Kg(s){return(s&s-1)===0&&s!==0}function Zg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Jg(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Qg(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),m=r((n-e)/2),x=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*f,c*h,a*l);break;case"YZY":s.set(c*h,a*u,c*f,a*l);break;case"ZXZ":s.set(c*f,c*h,a*u,a*l);break;case"XZX":s.set(a*u,c*x,c*m,a*l);break;case"YXY":s.set(c*m,a*u,c*x,a*l);break;case"ZYZ":s.set(c*x,c*m,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Qi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function cn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ii={DEG2RAD:Da,RAD2DEG:ko,generateUUID:ki,clamp:kt,euclideanModulo:ih,mapLinear:zg,inverseLerp:Og,lerp:Na,damp:Bg,pingpong:Hg,smoothstep:Vg,smootherstep:Gg,randInt:Wg,randFloat:Xg,randFloatSpread:qg,seededRandom:Yg,degToRad:jg,radToDeg:$g,isPowerOfTwo:Kg,ceilPowerOfTwo:Zg,floorPowerOfTwo:Jg,setQuaternionFromProperEuler:Qg,normalize:cn,denormalize:Qi};class nt{constructor(e=0,t=0){nt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ut{constructor(e,t,n,i,r,o,a,c,l){Ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],m=n[5],x=n[8],b=i[0],g=i[3],p=i[6],S=i[1],_=i[4],v=i[7],C=i[2],w=i[5],T=i[8];return r[0]=o*b+a*S+c*C,r[3]=o*g+a*_+c*w,r[6]=o*p+a*v+c*T,r[1]=l*b+u*S+f*C,r[4]=l*g+u*_+f*w,r[7]=l*p+u*v+f*T,r[2]=h*b+m*S+x*C,r[5]=h*g+m*_+x*w,r[8]=h*p+m*v+x*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*r,m=l*r-o*c,x=t*f+n*h+i*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/x;return e[0]=f*b,e[1]=(i*l-u*n)*b,e[2]=(a*n-i*o)*b,e[3]=h*b,e[4]=(u*t-i*c)*b,e[5]=(i*r-a*t)*b,e[6]=m*b,e[7]=(n*c-l*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(iu.makeScale(e,t)),this}rotate(e){return this.premultiply(iu.makeRotation(-e)),this}translate(e,t){return this.premultiply(iu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const iu=new Ut;function S0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ga(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function e1(){const s=Ga("canvas");return s.style.display="block",s}const wd={};function bo(s){s in wd||(wd[s]=!0,console.warn(s))}function t1(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function n1(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function i1(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Sd=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ed=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function s1(){const s={enabled:!0,workingColorSpace:pi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===hn&&(i.r=Ws(i.r),i.g=Ws(i.g),i.b=Ws(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===hn&&(i.r=Ro(i.r),i.g=Ro(i.g),i.b=Ro(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===lr?gl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[pi]:{primaries:e,whitePoint:n,transfer:gl,toXYZ:Sd,fromXYZ:Ed,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:n,transfer:hn,toXYZ:Sd,fromXYZ:Ed,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),s}const Qt=s1();function Ws(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ro(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Zr;class r1{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Zr===void 0&&(Zr=Ga("canvas")),Zr.width=e.width,Zr.height=e.height;const n=Zr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Zr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ga("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ws(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ws(t[n]/255)*255):t[n]=Ws(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let o1=0;class E0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(su(i[o].image)):r.push(su(i[o]))}else r=su(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function su(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?r1.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let a1=0;class Tn extends Wo{constructor(e=Tn.DEFAULT_IMAGE,t=Tn.DEFAULT_MAPPING,n=ur,i=ur,r=vi,o=Vs,a=Fi,c=bs,l=Tn.DEFAULT_ANISOTROPY,u=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=ki(),this.name="",this.source=new E0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==u0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _s:e.x=e.x-Math.floor(e.x);break;case ur:e.x=e.x<0?0:1;break;case ml:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _s:e.y=e.y-Math.floor(e.y);break;case ur:e.y=e.y<0?0:1;break;case ml:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=u0;Tn.DEFAULT_ANISOTROPY=1;class Kt{constructor(e=0,t=0,n=0,i=1){Kt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],m=c[5],x=c[9],b=c[2],g=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-b)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+b)<.1&&Math.abs(x+g)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(l+1)/2,v=(m+1)/2,C=(p+1)/2,w=(u+h)/4,T=(f+b)/4,L=(x+g)/4;return _>v&&_>C?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=w/n,r=T/n):v>C?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=w/i,r=L/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=T/r,i=L/r),this.set(n,i,r,t),this}let S=Math.sqrt((g-x)*(g-x)+(f-b)*(f-b)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(g-x)/S,this.y=(f-b)/S,this.z=(h-u)/S,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this.z=kt(this.z,e.z,t.z),this.w=kt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this.z=kt(this.z,e,t),this.w=kt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class c1 extends Wo{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Tn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new E0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gr extends c1{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class T0 extends Tn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=di,this.minFilter=di,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class l1 extends Tn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=di,this.minFilter=di,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ms{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3];const h=r[o+0],m=r[o+1],x=r[o+2],b=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=m,e[t+2]=x,e[t+3]=b;return}if(f!==b||c!==h||l!==m||u!==x){let g=1-a;const p=c*h+l*m+u*x+f*b,S=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const C=Math.sqrt(_),w=Math.atan2(C,p*S);g=Math.sin(g*w)/C,a=Math.sin(a*w)/C}const v=a*S;if(c=c*g+h*v,l=l*g+m*v,u=u*g+x*v,f=f*g+b*v,g===1-a){const C=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=C,l*=C,u*=C,f*=C}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],f=r[o],h=r[o+1],m=r[o+2],x=r[o+3];return e[t]=a*x+u*f+c*m-l*h,e[t+1]=c*x+u*h+l*f-a*m,e[t+2]=l*x+u*m+a*h-c*f,e[t+3]=u*x-a*f-c*h-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),f=a(r/2),h=c(n/2),m=c(i/2),x=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*m*x,this._y=l*m*f-h*u*x,this._z=l*u*x+h*m*f,this._w=l*u*f-h*m*x;break;case"YXZ":this._x=h*u*f+l*m*x,this._y=l*m*f-h*u*x,this._z=l*u*x-h*m*f,this._w=l*u*f+h*m*x;break;case"ZXY":this._x=h*u*f-l*m*x,this._y=l*m*f+h*u*x,this._z=l*u*x+h*m*f,this._w=l*u*f-h*m*x;break;case"ZYX":this._x=h*u*f-l*m*x,this._y=l*m*f+h*u*x,this._z=l*u*x-h*m*f,this._w=l*u*f+h*m*x;break;case"YZX":this._x=h*u*f+l*m*x,this._y=l*m*f+h*u*x,this._z=l*u*x-h*m*f,this._w=l*u*f-h*m*x;break;case"XZY":this._x=h*u*f-l*m*x,this._y=l*m*f-h*u*x,this._z=l*u*x+h*m*f,this._w=l*u*f+h*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-i)*m}else if(n>a&&n>f){const m=2*Math.sqrt(1+n-a-f);this._w=(u-c)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+l)/m}else if(a>f){const m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+f-n-a);this._w=(o-i)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=i*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,n=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Td.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Td.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=i+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this.z=kt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this.z=kt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ru.copy(this).projectOnVector(e),this.sub(ru)}reflect(e){return this.sub(ru.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ru=new O,Td=new Ms;class Un{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ji):ji.fromBufferAttribute(r,o),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sc.copy(n.boundingBox)),Sc.applyMatrix4(e.matrixWorld),this.union(Sc)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fa),Ec.subVectors(this.max,fa),Jr.subVectors(e.a,fa),Qr.subVectors(e.b,fa),eo.subVectors(e.c,fa),Js.subVectors(Qr,Jr),Qs.subVectors(eo,Qr),yr.subVectors(Jr,eo);let t=[0,-Js.z,Js.y,0,-Qs.z,Qs.y,0,-yr.z,yr.y,Js.z,0,-Js.x,Qs.z,0,-Qs.x,yr.z,0,-yr.x,-Js.y,Js.x,0,-Qs.y,Qs.x,0,-yr.y,yr.x,0];return!ou(t,Jr,Qr,eo,Ec)||(t=[1,0,0,0,1,0,0,0,1],!ou(t,Jr,Qr,eo,Ec))?!1:(Tc.crossVectors(Js,Qs),t=[Tc.x,Tc.y,Tc.z],ou(t,Jr,Qr,eo,Ec))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ns=[new O,new O,new O,new O,new O,new O,new O,new O],ji=new O,Sc=new Un,Jr=new O,Qr=new O,eo=new O,Js=new O,Qs=new O,yr=new O,fa=new O,Ec=new O,Tc=new O,_r=new O;function ou(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){_r.fromArray(s,r);const a=i.x*Math.abs(_r.x)+i.y*Math.abs(_r.y)+i.z*Math.abs(_r.z),c=e.dot(_r),l=t.dot(_r),u=n.dot(_r);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const u1=new Un,ha=new O,au=new O;class ns{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):u1.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ha.subVectors(e,this.center);const t=ha.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ha,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(au.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ha.copy(e.center).add(au)),this.expandByPoint(ha.copy(e.center).sub(au))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Us=new O,cu=new O,Ac=new O,er=new O,lu=new O,Rc=new O,uu=new O;class Nr{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Us.copy(this.origin).addScaledVector(this.direction,t),Us.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){cu.copy(e).add(t).multiplyScalar(.5),Ac.copy(t).sub(e).normalize(),er.copy(this.origin).sub(cu);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Ac),a=er.dot(this.direction),c=-er.dot(Ac),l=er.lengthSq(),u=Math.abs(1-o*o);let f,h,m,x;if(u>0)if(f=o*c-a,h=o*a-c,x=r*u,f>=0)if(h>=-x)if(h<=x){const b=1/u;f*=b,h*=b,m=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*c)+l;else h<=-x?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+h*(h+2*c)+l):h<=x?(f=0,h=Math.min(Math.max(-r,-c),r),m=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(cu).addScaledVector(Ac,h),m}intersectSphere(e,t){Us.subVectors(e.center,this.origin);const n=Us.dot(this.direction),i=Us.dot(Us)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Us)!==null}intersectTriangle(e,t,n,i,r){lu.subVectors(t,e),Rc.subVectors(n,e),uu.crossVectors(lu,Rc);let o=this.direction.dot(uu),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;er.subVectors(this.origin,e);const c=a*this.direction.dot(Rc.crossVectors(er,Rc));if(c<0)return null;const l=a*this.direction.dot(lu.cross(er));if(l<0||c+l>o)return null;const u=-a*er.dot(uu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _t{constructor(e,t,n,i,r,o,a,c,l,u,f,h,m,x,b,g){_t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,f,h,m,x,b,g)}set(e,t,n,i,r,o,a,c,l,u,f,h,m,x,b,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=h,p[3]=m,p[7]=x,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _t().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/to.setFromMatrixColumn(e,0).length(),r=1/to.setFromMatrixColumn(e,1).length(),o=1/to.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=o*u,m=o*f,x=a*u,b=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=m+x*l,t[5]=h-b*l,t[9]=-a*c,t[2]=b-h*l,t[6]=x+m*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*u,m=c*f,x=l*u,b=l*f;t[0]=h+b*a,t[4]=x*a-m,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-x,t[6]=b+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*u,m=c*f,x=l*u,b=l*f;t[0]=h-b*a,t[4]=-o*f,t[8]=x+m*a,t[1]=m+x*a,t[5]=o*u,t[9]=b-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*u,m=o*f,x=a*u,b=a*f;t[0]=c*u,t[4]=x*l-m,t[8]=h*l+b,t[1]=c*f,t[5]=b*l+h,t[9]=m*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,m=o*l,x=a*c,b=a*l;t[0]=c*u,t[4]=b-h*f,t[8]=x*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*f+x,t[10]=h-b*f}else if(e.order==="XZY"){const h=o*c,m=o*l,x=a*c,b=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+b,t[5]=o*u,t[9]=m*f-x,t[2]=x*f-m,t[6]=a*u,t[10]=b*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(f1,e,h1)}lookAt(e,t,n){const i=this.elements;return wi.subVectors(e,t),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),tr.crossVectors(n,wi),tr.lengthSq()===0&&(Math.abs(n.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),tr.crossVectors(n,wi)),tr.normalize(),Cc.crossVectors(wi,tr),i[0]=tr.x,i[4]=Cc.x,i[8]=wi.x,i[1]=tr.y,i[5]=Cc.y,i[9]=wi.y,i[2]=tr.z,i[6]=Cc.z,i[10]=wi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],m=n[13],x=n[2],b=n[6],g=n[10],p=n[14],S=n[3],_=n[7],v=n[11],C=n[15],w=i[0],T=i[4],L=i[8],R=i[12],A=i[1],z=i[5],N=i[9],k=i[13],H=i[2],q=i[6],X=i[10],K=i[14],j=i[3],oe=i[7],fe=i[11],he=i[15];return r[0]=o*w+a*A+c*H+l*j,r[4]=o*T+a*z+c*q+l*oe,r[8]=o*L+a*N+c*X+l*fe,r[12]=o*R+a*k+c*K+l*he,r[1]=u*w+f*A+h*H+m*j,r[5]=u*T+f*z+h*q+m*oe,r[9]=u*L+f*N+h*X+m*fe,r[13]=u*R+f*k+h*K+m*he,r[2]=x*w+b*A+g*H+p*j,r[6]=x*T+b*z+g*q+p*oe,r[10]=x*L+b*N+g*X+p*fe,r[14]=x*R+b*k+g*K+p*he,r[3]=S*w+_*A+v*H+C*j,r[7]=S*T+_*z+v*q+C*oe,r[11]=S*L+_*N+v*X+C*fe,r[15]=S*R+_*k+v*K+C*he,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],m=e[14],x=e[3],b=e[7],g=e[11],p=e[15];return x*(+r*c*f-i*l*f-r*a*h+n*l*h+i*a*m-n*c*m)+b*(+t*c*m-t*l*h+r*o*h-i*o*m+i*l*u-r*c*u)+g*(+t*l*f-t*a*m-r*o*f+n*o*m+r*a*u-n*l*u)+p*(-i*a*u-t*c*f+t*a*h+i*o*f-n*o*h+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],m=e[11],x=e[12],b=e[13],g=e[14],p=e[15],S=f*g*l-b*h*l+b*c*m-a*g*m-f*c*p+a*h*p,_=x*h*l-u*g*l-x*c*m+o*g*m+u*c*p-o*h*p,v=u*b*l-x*f*l+x*a*m-o*b*m-u*a*p+o*f*p,C=x*f*c-u*b*c-x*a*h+o*b*h+u*a*g-o*f*g,w=t*S+n*_+i*v+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=S*T,e[1]=(b*h*r-f*g*r-b*i*m+n*g*m+f*i*p-n*h*p)*T,e[2]=(a*g*r-b*c*r+b*i*l-n*g*l-a*i*p+n*c*p)*T,e[3]=(f*c*r-a*h*r-f*i*l+n*h*l+a*i*m-n*c*m)*T,e[4]=_*T,e[5]=(u*g*r-x*h*r+x*i*m-t*g*m-u*i*p+t*h*p)*T,e[6]=(x*c*r-o*g*r-x*i*l+t*g*l+o*i*p-t*c*p)*T,e[7]=(o*h*r-u*c*r+u*i*l-t*h*l-o*i*m+t*c*m)*T,e[8]=v*T,e[9]=(x*f*r-u*b*r-x*n*m+t*b*m+u*n*p-t*f*p)*T,e[10]=(o*b*r-x*a*r+x*n*l-t*b*l-o*n*p+t*a*p)*T,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*m-t*a*m)*T,e[12]=C*T,e[13]=(u*b*i-x*f*i+x*n*h-t*b*h-u*n*g+t*f*g)*T,e[14]=(x*a*i-o*b*i-x*n*c+t*b*c+o*n*g-t*a*g)*T,e[15]=(o*f*i-u*a*i+u*n*c-t*f*c-o*n*h+t*a*h)*T,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,h=r*l,m=r*u,x=r*f,b=o*u,g=o*f,p=a*f,S=c*l,_=c*u,v=c*f,C=n.x,w=n.y,T=n.z;return i[0]=(1-(b+p))*C,i[1]=(m+v)*C,i[2]=(x-_)*C,i[3]=0,i[4]=(m-v)*w,i[5]=(1-(h+p))*w,i[6]=(g+S)*w,i[7]=0,i[8]=(x+_)*T,i[9]=(g-S)*T,i[10]=(1-(h+b))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=to.set(i[0],i[1],i[2]).length();const o=to.set(i[4],i[5],i[6]).length(),a=to.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],$i.copy(this);const l=1/r,u=1/o,f=1/a;return $i.elements[0]*=l,$i.elements[1]*=l,$i.elements[2]*=l,$i.elements[4]*=u,$i.elements[5]*=u,$i.elements[6]*=u,$i.elements[8]*=f,$i.elements[9]*=f,$i.elements[10]*=f,t.setFromRotationMatrix($i),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Gs){const c=this.elements,l=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i);let m,x;if(a===Gs)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===xl)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Gs){const c=this.elements,l=1/(t-e),u=1/(n-i),f=1/(o-r),h=(t+e)*l,m=(n+i)*u;let x,b;if(a===Gs)x=(o+r)*f,b=-2*f;else if(a===xl)x=r*f,b=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=b,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const to=new O,$i=new _t,f1=new O(0,0,0),h1=new O(1,1,1),tr=new O,Cc=new O,wi=new O,Ad=new _t,Rd=new Ms;class ts{constructor(e=0,t=0,n=0,i=ts.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],f=i[2],h=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-kt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ad,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rd.setFromEuler(this),this.setFromQuaternion(Rd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ts.DEFAULT_ORDER="XYZ";class sh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let d1=0;const Cd=new O,no=new Ms,Fs=new _t,Pc=new O,da=new O,p1=new O,m1=new Ms,Pd=new O(1,0,0),Ld=new O(0,1,0),Id=new O(0,0,1),Dd={type:"added"},g1={type:"removed"},io={type:"childadded",child:null},fu={type:"childremoved",child:null};class un extends Wo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=un.DEFAULT_UP.clone();const e=new O,t=new ts,n=new Ms,i=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _t},normalMatrix:{value:new Ut}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.multiply(no),this}rotateOnWorldAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.premultiply(no),this}rotateX(e){return this.rotateOnAxis(Pd,e)}rotateY(e){return this.rotateOnAxis(Ld,e)}rotateZ(e){return this.rotateOnAxis(Id,e)}translateOnAxis(e,t){return Cd.copy(e).applyQuaternion(this.quaternion),this.position.add(Cd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pd,e)}translateY(e){return this.translateOnAxis(Ld,e)}translateZ(e){return this.translateOnAxis(Id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pc.copy(e):Pc.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fs.lookAt(da,Pc,this.up):Fs.lookAt(Pc,da,this.up),this.quaternion.setFromRotationMatrix(Fs),i&&(Fs.extractRotation(i.matrixWorld),no.setFromRotationMatrix(Fs),this.quaternion.premultiply(no.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dd),io.child=e,this.dispatchEvent(io),io.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(g1),fu.child=e,this.dispatchEvent(fu),fu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dd),io.child=e,this.dispatchEvent(io),io.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,e,p1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,m1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),m=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}un.DEFAULT_UP=new O(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ki=new O,ks=new O,hu=new O,zs=new O,so=new O,ro=new O,Nd=new O,du=new O,pu=new O,mu=new O,gu=new Kt,xu=new Kt,vu=new Kt;class Ai{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ki.subVectors(e,t),i.cross(Ki);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ki.subVectors(i,t),ks.subVectors(n,t),hu.subVectors(e,t);const o=Ki.dot(Ki),a=Ki.dot(ks),c=Ki.dot(hu),l=ks.dot(ks),u=ks.dot(hu),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const h=1/f,m=(l*c-a*u)*h,x=(o*u-a*c)*h;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,zs)===null?!1:zs.x>=0&&zs.y>=0&&zs.x+zs.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,zs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zs.x),c.addScaledVector(o,zs.y),c.addScaledVector(a,zs.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return gu.setScalar(0),xu.setScalar(0),vu.setScalar(0),gu.fromBufferAttribute(e,t),xu.fromBufferAttribute(e,n),vu.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(gu,r.x),o.addScaledVector(xu,r.y),o.addScaledVector(vu,r.z),o}static isFrontFacing(e,t,n,i){return Ki.subVectors(n,t),ks.subVectors(e,t),Ki.cross(ks).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ki.subVectors(this.c,this.b),ks.subVectors(this.a,this.b),Ki.cross(ks).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ai.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Ai.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;so.subVectors(i,n),ro.subVectors(r,n),du.subVectors(e,n);const c=so.dot(du),l=ro.dot(du);if(c<=0&&l<=0)return t.copy(n);pu.subVectors(e,i);const u=so.dot(pu),f=ro.dot(pu);if(u>=0&&f<=u)return t.copy(i);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(so,o);mu.subVectors(e,r);const m=so.dot(mu),x=ro.dot(mu);if(x>=0&&m<=x)return t.copy(r);const b=m*l-c*x;if(b<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(ro,a);const g=u*x-m*f;if(g<=0&&f-u>=0&&m-x>=0)return Nd.subVectors(r,i),a=(f-u)/(f-u+(m-x)),t.copy(i).addScaledVector(Nd,a);const p=1/(g+b+h);return o=b*p,a=h*p,t.copy(n).addScaledVector(so,o).addScaledVector(ro,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const A0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},Lc={h:0,s:0,l:0};function yu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class gt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Qt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Qt.workingColorSpace){if(e=ih(e,1),t=kt(t,0,1),n=kt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=yu(o,r,e+1/3),this.g=yu(o,r,e),this.b=yu(o,r,e-1/3)}return Qt.toWorkingColorSpace(this,i),this}setStyle(e,t=Rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){const n=A0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}copyLinearToSRGB(e){return this.r=Ro(e.r),this.g=Ro(e.g),this.b=Ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return Qt.fromWorkingColorSpace(ti.copy(this),e),Math.round(kt(ti.r*255,0,255))*65536+Math.round(kt(ti.g*255,0,255))*256+Math.round(kt(ti.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qt.workingColorSpace){Qt.fromWorkingColorSpace(ti.copy(this),t);const n=ti.r,i=ti.g,r=ti.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(ti.copy(this),t),e.r=ti.r,e.g=ti.g,e.b=ti.b,e}getStyle(e=Rn){Qt.fromWorkingColorSpace(ti.copy(this),e);const t=ti.r,n=ti.g,i=ti.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(nr),this.setHSL(nr.h+e,nr.s+t,nr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(nr),e.getHSL(Lc);const n=Na(nr.h,Lc.h,t),i=Na(nr.s,Lc.s,t),r=Na(nr.l,Lc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ti=new gt;gt.NAMES=A0;let x1=0;class zi extends Wo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=To,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$u,this.blendDst=Ku,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kr,this.stencilZFail=Kr,this.stencilZPass=Kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==To&&(n.blending=this.blending),this.side!==ys&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$u&&(n.blendSrc=this.blendSrc),this.blendDst!==Ku&&(n.blendDst=this.blendDst),this.blendEquation!==Rr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Io&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_d&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Kr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Kr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Cn extends zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.combine=l0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nn=new O,Ic=new nt;class mn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Uf,this.updateRanges=[],this.gpuType=es,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ic.fromBufferAttribute(this,t),Ic.applyMatrix3(e),this.setXY(t,Ic.x,Ic.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix3(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=cn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),i=cn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),i=cn(i,this.array),r=cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Uf&&(e.usage=this.usage),e}}class R0 extends mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class C0 extends mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Zt extends mn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let v1=0;const Li=new _t,_u=new un,oo=new O,Si=new Un,pa=new Un,Wn=new O;class on extends Wo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(S0(e)?C0:R0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Li.makeRotationFromQuaternion(e),this.applyMatrix4(Li),this}rotateX(e){return Li.makeRotationX(e),this.applyMatrix4(Li),this}rotateY(e){return Li.makeRotationY(e),this.applyMatrix4(Li),this}rotateZ(e){return Li.makeRotationZ(e),this.applyMatrix4(Li),this}translate(e,t,n){return Li.makeTranslation(e,t,n),this.applyMatrix4(Li),this}scale(e,t,n){return Li.makeScale(e,t,n),this.applyMatrix4(Li),this}lookAt(e){return _u.lookAt(e),_u.updateMatrix(),this.applyMatrix4(_u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(Wn.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Wn),Wn.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Wn)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(Si.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];pa.setFromBufferAttribute(a),this.morphTargetsRelative?(Wn.addVectors(Si.min,pa.min),Si.expandByPoint(Wn),Wn.addVectors(Si.max,pa.max),Si.expandByPoint(Wn)):(Si.expandByPoint(pa.min),Si.expandByPoint(pa.max))}Si.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Wn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Wn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Wn.fromBufferAttribute(a,l),c&&(oo.fromBufferAttribute(e,l),Wn.add(oo)),i=Math.max(i,n.distanceToSquared(Wn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new O,c[L]=new O;const l=new O,u=new O,f=new O,h=new nt,m=new nt,x=new nt,b=new O,g=new O;function p(L,R,A){l.fromBufferAttribute(n,L),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,A),h.fromBufferAttribute(r,L),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,A),u.sub(l),f.sub(l),m.sub(h),x.sub(h);const z=1/(m.x*x.y-x.x*m.y);isFinite(z)&&(b.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(z),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(z),a[L].add(b),a[R].add(b),a[A].add(b),c[L].add(g),c[R].add(g),c[A].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let L=0,R=S.length;L<R;++L){const A=S[L],z=A.start,N=A.count;for(let k=z,H=z+N;k<H;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const _=new O,v=new O,C=new O,w=new O;function T(L){C.fromBufferAttribute(i,L),w.copy(C);const R=a[L];_.copy(R),_.sub(C.multiplyScalar(C.dot(R))).normalize(),v.crossVectors(w,R);const z=v.dot(c[L])<0?-1:1;o.setXYZW(L,_.x,_.y,_.z,z)}for(let L=0,R=S.length;L<R;++L){const A=S[L],z=A.start,N=A.count;for(let k=z,H=z+N;k<H;k+=3)T(e.getX(k+0)),T(e.getX(k+1)),T(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);const i=new O,r=new O,o=new O,a=new O,c=new O,l=new O,u=new O,f=new O;if(e)for(let h=0,m=e.count;h<m;h+=3){const x=e.getX(h+0),b=e.getX(h+1),g=e.getX(h+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,m=t.count;h<m;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wn.fromBufferAttribute(e,t),Wn.normalize(),e.setXYZ(t,Wn.x,Wn.y,Wn.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let m=0,x=0;for(let b=0,g=c.length;b<g;b++){a.isInterleavedBufferAttribute?m=c[b]*a.data.stride+a.offset:m=c[b]*u;for(let p=0;p<u;p++)h[x++]=l[m++]}return new mn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new on,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],m=e(h,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const m=l[f];u.push(m.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],f=r[l];for(let h=0,m=f.length;h<m;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ud=new _t,br=new Nr,Dc=new ns,Fd=new O,Nc=new O,Uc=new O,Fc=new O,bu=new O,kc=new O,kd=new O,zc=new O;class ut extends un{constructor(e=new on,t=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){kc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],f=r[c];u!==0&&(bu.fromBufferAttribute(f,e),o?kc.addScaledVector(bu,u):kc.addScaledVector(bu.sub(t),u))}t.add(kc)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dc.copy(n.boundingSphere),Dc.applyMatrix4(r),br.copy(e.ray).recast(e.near),!(Dc.containsPoint(br.origin)===!1&&(br.intersectSphere(Dc,Fd)===null||br.origin.distanceToSquared(Fd)>(e.far-e.near)**2))&&(Ud.copy(r).invert(),br.copy(e.ray).applyMatrix4(Ud),!(n.boundingBox!==null&&br.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,br)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,b=h.length;x<b;x++){const g=h[x],p=o[g.materialIndex],S=Math.max(g.start,m.start),_=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let v=S,C=_;v<C;v+=3){const w=a.getX(v),T=a.getX(v+1),L=a.getX(v+2);i=Oc(this,p,e,n,l,u,f,w,T,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const x=Math.max(0,m.start),b=Math.min(a.count,m.start+m.count);for(let g=x,p=b;g<p;g+=3){const S=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);i=Oc(this,o,e,n,l,u,f,S,_,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,b=h.length;x<b;x++){const g=h[x],p=o[g.materialIndex],S=Math.max(g.start,m.start),_=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let v=S,C=_;v<C;v+=3){const w=v,T=v+1,L=v+2;i=Oc(this,p,e,n,l,u,f,w,T,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const x=Math.max(0,m.start),b=Math.min(c.count,m.start+m.count);for(let g=x,p=b;g<p;g+=3){const S=g,_=g+1,v=g+2;i=Oc(this,o,e,n,l,u,f,S,_,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function y1(s,e,t,n,i,r,o,a){let c;if(e.side===hi?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===ys,a),c===null)return null;zc.copy(a),zc.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(zc);return l<t.near||l>t.far?null:{distance:l,point:zc.clone(),object:s}}function Oc(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Nc),s.getVertexPosition(c,Uc),s.getVertexPosition(l,Fc);const u=y1(s,e,t,n,Nc,Uc,Fc,kd);if(u){const f=new O;Ai.getBarycoord(kd,Nc,Uc,Fc,f),i&&(u.uv=Ai.getInterpolatedAttribute(i,a,c,l,f,new nt)),r&&(u.uv1=Ai.getInterpolatedAttribute(r,a,c,l,f,new nt)),o&&(u.normal=Ai.getInterpolatedAttribute(o,a,c,l,f,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new O,materialIndex:0};Ai.getNormal(Nc,Uc,Fc,h.normal),u.face=h,u.barycoord=f}return u}class qs extends on{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],f=[];let h=0,m=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,i,o,2),x("x","z","y",1,-1,e,n,-t,i,o,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(f,2));function x(b,g,p,S,_,v,C,w,T,L,R){const A=v/T,z=C/L,N=v/2,k=C/2,H=w/2,q=T+1,X=L+1;let K=0,j=0;const oe=new O;for(let fe=0;fe<X;fe++){const he=fe*z-k;for(let Ie=0;Ie<q;Ie++){const ze=Ie*A-N;oe[b]=ze*S,oe[g]=he*_,oe[p]=H,l.push(oe.x,oe.y,oe.z),oe[b]=0,oe[g]=0,oe[p]=w>0?1:-1,u.push(oe.x,oe.y,oe.z),f.push(Ie/T),f.push(1-fe/L),K+=1}}for(let fe=0;fe<L;fe++)for(let he=0;he<T;he++){const Ie=h+he+q*fe,ze=h+he+q*(fe+1),ue=h+(he+1)+q*(fe+1),Me=h+(he+1)+q*fe;c.push(Ie,ze,Me),c.push(ze,ue,Me),j+=6}a.addGroup(m,j,R),m+=j,h+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function zo(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function ui(s){const e={};for(let t=0;t<s.length;t++){const n=zo(s[t]);for(const i in n)e[i]=n[i]}return e}function _1(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function P0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qt.workingColorSpace}const b1={clone:zo,merge:ui};var M1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fn extends zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M1,this.fragmentShader=w1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zo(e.uniforms),this.uniformsGroups=_1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class L0 extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Gs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ir=new O,zd=new nt,Od=new nt;class Xn extends L0{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ko*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(Da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ir.x,ir.y).multiplyScalar(-e/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ir.x,ir.y).multiplyScalar(-e/ir.z)}getViewSize(e,t){return this.getViewBounds(e,zd,Od),t.subVectors(Od,zd)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Da*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ao=-90,co=1;class S1 extends un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Xn(ao,co,e,t);i.layers=this.layers,this.add(i);const r=new Xn(ao,co,e,t);r.layers=this.layers,this.add(r);const o=new Xn(ao,co,e,t);o.layers=this.layers,this.add(o);const a=new Xn(ao,co,e,t);a.layers=this.layers,this.add(a);const c=new Xn(ao,co,e,t);c.layers=this.layers,this.add(c);const l=new Xn(ao,co,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Gs)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===xl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(f,h,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class I0 extends Tn{constructor(e,t,n,i,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Do,super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class E1 extends gr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new I0(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:vi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qs(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:zo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hi,blending:hr});r.uniforms.tEquirect.value=t;const o=new ut(i,r),a=t.minFilter;return t.minFilter===Vs&&(t.minFilter=vi),new S1(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class pr{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new gt(e),this.near=t,this.far=n}clone(){return new pr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class D0 extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ts,this.environmentIntensity=1,this.environmentRotation=new ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class rh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Uf,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ci=new O;class Ur{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix4(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyNormalMatrix(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.transformDirection(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Qi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=cn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),i=cn(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),i=cn(i,this.array),r=cn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ur(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class N0 extends zi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let lo;const ma=new O,uo=new O,fo=new O,ho=new nt,ga=new nt,U0=new _t,Bc=new O,xa=new O,Hc=new O,Bd=new nt,Mu=new nt,Hd=new nt;class T1 extends un{constructor(e=new N0){if(super(),this.isSprite=!0,this.type="Sprite",lo===void 0){lo=new on;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rh(t,5);lo.setIndex([0,1,2,0,2,3]),lo.setAttribute("position",new Ur(n,3,0,!1)),lo.setAttribute("uv",new Ur(n,2,3,!1))}this.geometry=lo,this.material=e,this.center=new nt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),uo.setFromMatrixScale(this.matrixWorld),U0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&uo.multiplyScalar(-fo.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Vc(Bc.set(-.5,-.5,0),fo,o,uo,i,r),Vc(xa.set(.5,-.5,0),fo,o,uo,i,r),Vc(Hc.set(.5,.5,0),fo,o,uo,i,r),Bd.set(0,0),Mu.set(1,0),Hd.set(1,1);let a=e.ray.intersectTriangle(Bc,xa,Hc,!1,ma);if(a===null&&(Vc(xa.set(-.5,.5,0),fo,o,uo,i,r),Mu.set(0,1),a=e.ray.intersectTriangle(Bc,Hc,xa,!1,ma),a===null))return;const c=e.ray.origin.distanceTo(ma);c<e.near||c>e.far||t.push({distance:c,point:ma.clone(),uv:Ai.getInterpolation(ma,Bc,xa,Hc,Bd,Mu,Hd,new nt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Vc(s,e,t,n,i,r){ho.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(ga.x=r*ho.x-i*ho.y,ga.y=i*ho.x+r*ho.y):ga.copy(ho),s.copy(e),s.x+=ga.x,s.y+=ga.y,s.applyMatrix4(U0)}const Vd=new O,Gd=new Kt,Wd=new Kt,A1=new O,Xd=new _t,Gc=new O,wu=new ns,qd=new _t,Su=new Nr;class $a extends ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rf,this.bindMatrix=new _t,this.bindMatrixInverse=new _t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gc),this.boundingBox.expandByPoint(Gc)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ns),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gc),this.boundingSphere.expandByPoint(Gc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wu.copy(this.boundingSphere),wu.applyMatrix4(i),e.ray.intersectsSphere(wu)!==!1&&(qd.copy(i).invert(),Su.copy(e.ray).applyMatrix4(qd),!(this.boundingBox!==null&&Su.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Su)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Kt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===rf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Sg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Gd.fromBufferAttribute(i.attributes.skinIndex,e),Wd.fromBufferAttribute(i.attributes.skinWeight,e),Vd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Wd.getComponent(r);if(o!==0){const a=Gd.getComponent(r);Xd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(A1.copy(Vd).applyMatrix4(Xd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class F0 extends un{constructor(){super(),this.isBone=!0,this.type="Bone"}}class oh extends Tn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=di,u=di,f,h){super(null,o,a,c,l,u,i,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Yd=new _t,R1=new _t;class ah{constructor(e=[],t=[]){this.uuid=ki(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new _t)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new _t;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:R1;Yd.multiplyMatrices(a,t[r]),Yd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new ah(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new oh(t,e,e,Fi,es);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new F0),this.bones.push(o),this.boneInverses.push(new _t().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Ff extends mn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const po=new _t,jd=new _t,Wc=[],$d=new Un,C1=new _t,va=new ut,ya=new ns;class Bi extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ff(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,C1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,po),$d.copy(e.boundingBox).applyMatrix4(po),this.boundingBox.union($d)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,po),ya.copy(e.boundingSphere).applyMatrix4(po),this.boundingSphere.union(ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(n),e.ray.intersectsSphere(ya)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,po),jd.multiplyMatrices(n,po),va.matrixWorld=jd,va.raycast(e,Wc);for(let o=0,a=Wc.length;o<a;o++){const c=Wc[o];c.instanceId=r,c.object=this,t.push(c)}Wc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ff(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new oh(new Float32Array(i*this.count),i,this.count,bl,es));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Eu=new O,P1=new O,L1=new Ut;class or{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Eu.subVectors(n,t).cross(P1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Eu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||L1.getNormalMatrix(e),i=this.coplanarPoint(Eu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mr=new ns,Xc=new O;class Ml{constructor(e=new or,t=new or,n=new or,i=new or,r=new or,o=new or){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gs){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],u=i[5],f=i[6],h=i[7],m=i[8],x=i[9],b=i[10],g=i[11],p=i[12],S=i[13],_=i[14],v=i[15];if(n[0].setComponents(c-r,h-l,g-m,v-p).normalize(),n[1].setComponents(c+r,h+l,g+m,v+p).normalize(),n[2].setComponents(c+o,h+u,g+x,v+S).normalize(),n[3].setComponents(c-o,h-u,g-x,v-S).normalize(),n[4].setComponents(c-a,h-f,g-b,v-_).normalize(),t===Gs)n[5].setComponents(c+a,h+f,g+b,v+_).normalize();else if(t===xl)n[5].setComponents(a,f,b,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(e){return Mr.center.set(0,0,0),Mr.radius=.7071067811865476,Mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Xc.x=i.normal.x>0?e.max.x:e.min.x,Xc.y=i.normal.y>0?e.max.y:e.min.y,Xc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Xc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class wl extends zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const vl=new O,yl=new O,Kd=new _t,_a=new Nr,qc=new ns,Tu=new O,Zd=new O;class ch extends un{constructor(e=new on,t=new wl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)vl.fromBufferAttribute(t,i-1),yl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=vl.distanceTo(yl);e.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qc.copy(n.boundingSphere),qc.applyMatrix4(i),qc.radius+=r,e.ray.intersectsSphere(qc)===!1)return;Kd.copy(i).invert(),_a.copy(e.ray).applyMatrix4(Kd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const m=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let b=m,g=x-1;b<g;b+=l){const p=u.getX(b),S=u.getX(b+1),_=Yc(this,e,_a,c,p,S);_&&t.push(_)}if(this.isLineLoop){const b=u.getX(x-1),g=u.getX(m),p=Yc(this,e,_a,c,b,g);p&&t.push(p)}}else{const m=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let b=m,g=x-1;b<g;b+=l){const p=Yc(this,e,_a,c,b,b+1);p&&t.push(p)}if(this.isLineLoop){const b=Yc(this,e,_a,c,x-1,m);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Yc(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(vl.fromBufferAttribute(o,i),yl.fromBufferAttribute(o,r),t.distanceSqToSegment(vl,yl,Tu,Zd)>n)return;Tu.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Tu);if(!(c<e.near||c>e.far))return{distance:c,point:Zd.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Jd=new O,Qd=new O;class lh extends ch{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Jd.fromBufferAttribute(t,i),Qd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Jd.distanceTo(Qd);e.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class I1 extends ch{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class k0 extends zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ep=new _t,kf=new Nr,jc=new ns,$c=new O;class uh extends un{constructor(e=new on,t=new k0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jc.copy(n.boundingSphere),jc.applyMatrix4(i),jc.radius+=r,e.ray.intersectsSphere(jc)===!1)return;ep.copy(i).invert(),kf.copy(e.ray).applyMatrix4(ep);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let x=h,b=m;x<b;x++){const g=l.getX(x);$c.fromBufferAttribute(f,g),tp($c,g,c,i,e,t,this)}}else{const h=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=h,b=m;x<b;x++)$c.fromBufferAttribute(f,x),tp($c,x,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function tp(s,e,t,n,i,r,o){const a=kf.distanceSqToPoint(s);if(a<t){const c=new O;kf.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class tt extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}}class zf extends Tn{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class z0 extends Tn{constructor(e,t,n,i,r,o,a,c,l,u=Ao){if(u!==Ao&&u!==Fo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ao&&(n=Dr),n===void 0&&u===Fo&&(n=Uo),super(null,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:di,this.minFilter=c!==void 0?c:di,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ws{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],h=n[i+1]-u,m=(o-u)/h;return(i+m)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new nt:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new O,i=[],r=[],o=[],a=new O,c=new _t;for(let m=0;m<=e;m++){const x=m/e;i[m]=this.getTangentAt(x,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(kt(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,x))}o[m].crossVectors(i[m],r[m])}if(t===!0){let m=Math.acos(kt(r[0].dot(r[e]),-1,1));m/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(i[x],m*x)),o[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class fh extends ws{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new nt){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,m=l-this.aY;c=h*u-m*f+this.aX,l=h*f+m*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class D1 extends fh{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function hh(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,m*=u,i(o,a,h,m)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Kc=new O,Au=new hh,Ru=new hh,Cu=new hh;class N1 extends ws{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new O){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(Kc.subVectors(i[0],i[1]).add(i[0]),l=Kc);const f=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Kc.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Kc),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(f),m),b=Math.pow(f.distanceToSquared(h),m),g=Math.pow(h.distanceToSquared(u),m);b<1e-4&&(b=1),x<1e-4&&(x=b),g<1e-4&&(g=b),Au.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,x,b,g),Ru.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,x,b,g),Cu.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,x,b,g)}else this.curveType==="catmullrom"&&(Au.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Ru.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Cu.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Au.calc(c),Ru.calc(c),Cu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function np(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function U1(s,e){const t=1-s;return t*t*e}function F1(s,e){return 2*(1-s)*s*e}function k1(s,e){return s*s*e}function Ua(s,e,t,n){return U1(s,e)+F1(s,t)+k1(s,n)}function z1(s,e){const t=1-s;return t*t*t*e}function O1(s,e){const t=1-s;return 3*t*t*s*e}function B1(s,e){return 3*(1-s)*s*s*e}function H1(s,e){return s*s*s*e}function Fa(s,e,t,n,i){return z1(s,e)+O1(s,t)+B1(s,n)+H1(s,i)}class O0 extends ws{constructor(e=new nt,t=new nt,n=new nt,i=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new nt){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fa(e,i.x,r.x,o.x,a.x),Fa(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class V1 extends ws{constructor(e=new O,t=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fa(e,i.x,r.x,o.x,a.x),Fa(e,i.y,r.y,o.y,a.y),Fa(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class B0 extends ws{constructor(e=new nt,t=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new nt){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new nt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class G1 extends ws{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class H0 extends ws{constructor(e=new nt,t=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new nt){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ua(e,i.x,r.x,o.x),Ua(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class W1 extends ws{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ua(e,i.x,r.x,o.x),Ua(e,i.y,r.y,o.y),Ua(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class V0 extends ws{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new nt){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(np(a,c.x,l.x,u.x,f.x),np(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new nt().fromArray(i))}return this}}var Of=Object.freeze({__proto__:null,ArcCurve:D1,CatmullRomCurve3:N1,CubicBezierCurve:O0,CubicBezierCurve3:V1,EllipseCurve:fh,LineCurve:B0,LineCurve3:G1,QuadraticBezierCurve:H0,QuadraticBezierCurve3:W1,SplineCurve:V0});class X1 extends ws{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Of[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Of[i.type]().fromJSON(i))}return this}}class ip extends X1{constructor(e){super(),this.type="Path",this.currentPoint=new nt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new B0(this.currentPoint.clone(),new nt(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new H0(this.currentPoint.clone(),new nt(e,t),new nt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new O0(this.currentPoint.clone(),new nt(e,t),new nt(n,i),new nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new V0(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new fh(e,t,n,i,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class dh extends on{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new O,u=new nt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const m=n+f/t*i;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Oi extends on{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],f=[],h=[],m=[];let x=0;const b=[],g=n/2;let p=0;S(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(m,2));function S(){const v=new O,C=new O;let w=0;const T=(t-e)/n;for(let L=0;L<=r;L++){const R=[],A=L/r,z=A*(t-e)+e;for(let N=0;N<=i;N++){const k=N/i,H=k*c+a,q=Math.sin(H),X=Math.cos(H);C.x=z*q,C.y=-A*n+g,C.z=z*X,f.push(C.x,C.y,C.z),v.set(q,T,X).normalize(),h.push(v.x,v.y,v.z),m.push(k,1-A),R.push(x++)}b.push(R)}for(let L=0;L<i;L++)for(let R=0;R<r;R++){const A=b[R][L],z=b[R+1][L],N=b[R+1][L+1],k=b[R][L+1];(e>0||R!==0)&&(u.push(A,z,k),w+=3),(t>0||R!==r-1)&&(u.push(z,N,k),w+=3)}l.addGroup(p,w,0),p+=w}function _(v){const C=x,w=new nt,T=new O;let L=0;const R=v===!0?e:t,A=v===!0?1:-1;for(let N=1;N<=i;N++)f.push(0,g*A,0),h.push(0,A,0),m.push(.5,.5),x++;const z=x;for(let N=0;N<=i;N++){const H=N/i*c+a,q=Math.cos(H),X=Math.sin(H);T.x=R*X,T.y=g*A,T.z=R*q,f.push(T.x,T.y,T.z),h.push(0,A,0),w.x=q*.5+.5,w.y=X*.5*A+.5,m.push(w.x,w.y),x++}for(let N=0;N<i;N++){const k=C+N,H=z+N;v===!0?u.push(H,H+1,k):u.push(H+1,H,k),L+=3}l.addGroup(p,L,v===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Sl extends Oi{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Sl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class El extends on{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const _=new O,v=new O,C=new O;for(let w=0;w<t.length;w+=3)m(t[w+0],_),m(t[w+1],v),m(t[w+2],C),c(_,v,C,S)}function c(S,_,v,C){const w=C+1,T=[];for(let L=0;L<=w;L++){T[L]=[];const R=S.clone().lerp(v,L/w),A=_.clone().lerp(v,L/w),z=w-L;for(let N=0;N<=z;N++)N===0&&L===w?T[L][N]=R:T[L][N]=R.clone().lerp(A,N/z)}for(let L=0;L<w;L++)for(let R=0;R<2*(w-L)-1;R++){const A=Math.floor(R/2);R%2===0?(h(T[L][A+1]),h(T[L+1][A]),h(T[L][A])):(h(T[L][A+1]),h(T[L+1][A+1]),h(T[L+1][A]))}}function l(S){const _=new O;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(S),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function u(){const S=new O;for(let _=0;_<r.length;_+=3){S.x=r[_+0],S.y=r[_+1],S.z=r[_+2];const v=g(S)/2/Math.PI+.5,C=p(S)/Math.PI+.5;o.push(v,1-C)}x(),f()}function f(){for(let S=0;S<o.length;S+=6){const _=o[S+0],v=o[S+2],C=o[S+4],w=Math.max(_,v,C),T=Math.min(_,v,C);w>.9&&T<.1&&(_<.2&&(o[S+0]+=1),v<.2&&(o[S+2]+=1),C<.2&&(o[S+4]+=1))}}function h(S){r.push(S.x,S.y,S.z)}function m(S,_){const v=S*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function x(){const S=new O,_=new O,v=new O,C=new O,w=new nt,T=new nt,L=new nt;for(let R=0,A=0;R<r.length;R+=9,A+=6){S.set(r[R+0],r[R+1],r[R+2]),_.set(r[R+3],r[R+4],r[R+5]),v.set(r[R+6],r[R+7],r[R+8]),w.set(o[A+0],o[A+1]),T.set(o[A+2],o[A+3]),L.set(o[A+4],o[A+5]),C.copy(S).add(_).add(v).divideScalar(3);const z=g(C);b(w,A+0,S,z),b(T,A+2,_,z),b(L,A+4,v,z)}}function b(S,_,v,C){C<0&&S.x===1&&(o[_]=S.x-1),v.x===0&&v.z===0&&(o[_]=C/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new El(e.vertices,e.indices,e.radius,e.details)}}class Tl extends ip{constructor(e){super(e),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new ip().fromJSON(i))}return this}}const q1={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=G0(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,f,h,m;if(n&&(r=Z1(s,e,r,t)),s.length>80*t){a=l=s[0],c=u=s[1];for(let x=t;x<i;x+=t)f=s[x],h=s[x+1],f<a&&(a=f),h<c&&(c=h),f>l&&(l=f),h>u&&(u=h);m=Math.max(l-a,u-c),m=m!==0?32767/m:0}return Wa(r,o,t,a,c,m,0),o}};function G0(s,e,t,n,i){let r,o;if(i===cx(s,e,t,n)>0)for(r=e;r<t;r+=n)o=sp(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=sp(r,s[r],s[r+1],o);return o&&Al(o,o.next)&&(qa(o),o=o.next),o}function Fr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Al(t,t.next)||En(t.prev,t,t.next)===0)){if(qa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Wa(s,e,t,n,i,r,o){if(!s)return;!o&&r&&nx(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?j1(s,n,i,r):Y1(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),qa(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=$1(Fr(s),e,t),Wa(s,e,t,n,i,r,2)):o===2&&K1(s,e,t,n,i,r):Wa(Fr(s),e,t,n,i,r,1);break}}}function Y1(s){const e=s.prev,t=s,n=s.next;if(En(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=i<r?i<o?i:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,h=i>r?i>o?i:o:r>o?r:o,m=a>c?a>l?a:l:c>l?c:l;let x=n.next;for(;x!==e;){if(x.x>=u&&x.x<=h&&x.y>=f&&x.y<=m&&Mo(i,a,r,c,o,l,x.x,x.y)&&En(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function j1(s,e,t,n){const i=s.prev,r=s,o=s.next;if(En(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,u=i.y,f=r.y,h=o.y,m=a<c?a<l?a:l:c<l?c:l,x=u<f?u<h?u:h:f<h?f:h,b=a>c?a>l?a:l:c>l?c:l,g=u>f?u>h?u:h:f>h?f:h,p=Bf(m,x,e,t,n),S=Bf(b,g,e,t,n);let _=s.prevZ,v=s.nextZ;for(;_&&_.z>=p&&v&&v.z<=S;){if(_.x>=m&&_.x<=b&&_.y>=x&&_.y<=g&&_!==i&&_!==o&&Mo(a,u,c,f,l,h,_.x,_.y)&&En(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=m&&v.x<=b&&v.y>=x&&v.y<=g&&v!==i&&v!==o&&Mo(a,u,c,f,l,h,v.x,v.y)&&En(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=m&&_.x<=b&&_.y>=x&&_.y<=g&&_!==i&&_!==o&&Mo(a,u,c,f,l,h,_.x,_.y)&&En(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=S;){if(v.x>=m&&v.x<=b&&v.y>=x&&v.y<=g&&v!==i&&v!==o&&Mo(a,u,c,f,l,h,v.x,v.y)&&En(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function $1(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Al(i,r)&&W0(i,n,n.next,r)&&Xa(i,r)&&Xa(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),qa(n),qa(n.next),n=s=r),n=n.next}while(n!==s);return Fr(n)}function K1(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&rx(o,a)){let c=X0(o,a);o=Fr(o,o.next),c=Fr(c,c.next),Wa(o,e,t,n,i,r,0),Wa(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Z1(s,e,t,n){const i=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=G0(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(sx(l));for(i.sort(J1),r=0;r<i.length;r++)t=Q1(i[r],t);return t}function J1(s,e){return s.x-e.x}function Q1(s,e){const t=ex(s,e);if(!t)return e;const n=X0(t,s);return Fr(n,n.next),Fr(t,t.next)}function ex(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const h=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=r&&h>n&&(n=h,i=t.x<t.next.x?t:t.next,h===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let u=1/0,f;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&Mo(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),Xa(t,s)&&(f<u||f===u&&(t.x>i.x||t.x===i.x&&tx(i,t)))&&(i=t,u=f)),t=t.next;while(t!==a);return i}function tx(s,e){return En(s.prev,s,e.prev)<0&&En(e.next,s,s.next)<0}function nx(s,e,t,n){let i=s;do i.z===0&&(i.z=Bf(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,ix(i)}function ix(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function Bf(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function sx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Mo(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function rx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!ox(s,e)&&(Xa(s,e)&&Xa(e,s)&&ax(s,e)&&(En(s.prev,s,e.prev)||En(s,e.prev,e))||Al(s,e)&&En(s.prev,s,s.next)>0&&En(e.prev,e,e.next)>0)}function En(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Al(s,e){return s.x===e.x&&s.y===e.y}function W0(s,e,t,n){const i=Jc(En(s,e,t)),r=Jc(En(s,e,n)),o=Jc(En(t,n,s)),a=Jc(En(t,n,e));return!!(i!==r&&o!==a||i===0&&Zc(s,t,e)||r===0&&Zc(s,n,e)||o===0&&Zc(t,s,n)||a===0&&Zc(t,e,n))}function Zc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Jc(s){return s>0?1:s<0?-1:0}function ox(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&W0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Xa(s,e){return En(s.prev,s,s.next)<0?En(s,e,s.next)>=0&&En(s,s.prev,e)>=0:En(s,e,s.prev)<0||En(s,s.next,e)<0}function ax(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function X0(s,e){const t=new Hf(s.i,s.x,s.y),n=new Hf(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function sp(s,e,t,n){const i=new Hf(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function qa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Hf(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function cx(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class ka{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return ka.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];rp(e),op(n,e);let o=e.length;t.forEach(rp);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,op(n,t[c]);const a=q1.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function rp(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function op(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Ka extends on{constructor(e=new Tl([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new Zt(i,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:m-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:lx;let _,v=!1,C,w,T,L;p&&(_=p.getSpacedPoints(u),v=!0,h=!1,C=p.computeFrenetFrames(u,!1),w=new O,T=new O,L=new O),h||(g=0,m=0,x=0,b=0);const R=a.extractPoints(l);let A=R.shape;const z=R.holes;if(!ka.isClockWise(A)){A=A.reverse();for(let ge=0,M=z.length;ge<M;ge++){const V=z[ge];ka.isClockWise(V)&&(z[ge]=V.reverse())}}const k=ka.triangulateShape(A,z),H=A;for(let ge=0,M=z.length;ge<M;ge++){const V=z[ge];A=A.concat(V)}function q(ge,M,V){return M||console.error("THREE.ExtrudeGeometry: vec does not exist"),ge.clone().addScaledVector(M,V)}const X=A.length,K=k.length;function j(ge,M,V){let xe,ae,Ne;const Ee=ge.x-M.x,Qe=ge.y-M.y,re=V.x-ge.x,F=V.y-ge.y,D=Ee*Ee+Qe*Qe,Z=Ee*F-Qe*re;if(Math.abs(Z)>Number.EPSILON){const pe=Math.sqrt(D),Ce=Math.sqrt(re*re+F*F),we=M.x-Qe/pe,qe=M.y+Ee/pe,Ye=V.x-F/Ce,de=V.y+re/Ce,We=((Ye-we)*F-(de-qe)*re)/(Ee*F-Qe*re);xe=we+Ee*We-ge.x,ae=qe+Qe*We-ge.y;const $=xe*xe+ae*ae;if($<=2)return new nt(xe,ae);Ne=Math.sqrt($/2)}else{let pe=!1;Ee>Number.EPSILON?re>Number.EPSILON&&(pe=!0):Ee<-Number.EPSILON?re<-Number.EPSILON&&(pe=!0):Math.sign(Qe)===Math.sign(F)&&(pe=!0),pe?(xe=-Qe,ae=Ee,Ne=Math.sqrt(D)):(xe=Ee,ae=Qe,Ne=Math.sqrt(D/2))}return new nt(xe/Ne,ae/Ne)}const oe=[];for(let ge=0,M=H.length,V=M-1,xe=ge+1;ge<M;ge++,V++,xe++)V===M&&(V=0),xe===M&&(xe=0),oe[ge]=j(H[ge],H[V],H[xe]);const fe=[];let he,Ie=oe.concat();for(let ge=0,M=z.length;ge<M;ge++){const V=z[ge];he=[];for(let xe=0,ae=V.length,Ne=ae-1,Ee=xe+1;xe<ae;xe++,Ne++,Ee++)Ne===ae&&(Ne=0),Ee===ae&&(Ee=0),he[xe]=j(V[xe],V[Ne],V[Ee]);fe.push(he),Ie=Ie.concat(he)}for(let ge=0;ge<g;ge++){const M=ge/g,V=m*Math.cos(M*Math.PI/2),xe=x*Math.sin(M*Math.PI/2)+b;for(let ae=0,Ne=H.length;ae<Ne;ae++){const Ee=q(H[ae],oe[ae],xe);se(Ee.x,Ee.y,-V)}for(let ae=0,Ne=z.length;ae<Ne;ae++){const Ee=z[ae];he=fe[ae];for(let Qe=0,re=Ee.length;Qe<re;Qe++){const F=q(Ee[Qe],he[Qe],xe);se(F.x,F.y,-V)}}}const ze=x+b;for(let ge=0;ge<X;ge++){const M=h?q(A[ge],Ie[ge],ze):A[ge];v?(T.copy(C.normals[0]).multiplyScalar(M.x),w.copy(C.binormals[0]).multiplyScalar(M.y),L.copy(_[0]).add(T).add(w),se(L.x,L.y,L.z)):se(M.x,M.y,0)}for(let ge=1;ge<=u;ge++)for(let M=0;M<X;M++){const V=h?q(A[M],Ie[M],ze):A[M];v?(T.copy(C.normals[ge]).multiplyScalar(V.x),w.copy(C.binormals[ge]).multiplyScalar(V.y),L.copy(_[ge]).add(T).add(w),se(L.x,L.y,L.z)):se(V.x,V.y,f/u*ge)}for(let ge=g-1;ge>=0;ge--){const M=ge/g,V=m*Math.cos(M*Math.PI/2),xe=x*Math.sin(M*Math.PI/2)+b;for(let ae=0,Ne=H.length;ae<Ne;ae++){const Ee=q(H[ae],oe[ae],xe);se(Ee.x,Ee.y,f+V)}for(let ae=0,Ne=z.length;ae<Ne;ae++){const Ee=z[ae];he=fe[ae];for(let Qe=0,re=Ee.length;Qe<re;Qe++){const F=q(Ee[Qe],he[Qe],xe);v?se(F.x,F.y+_[u-1].y,_[u-1].x+V):se(F.x,F.y,f+V)}}}ue(),Me();function ue(){const ge=i.length/3;if(h){let M=0,V=X*M;for(let xe=0;xe<K;xe++){const ae=k[xe];y(ae[2]+V,ae[1]+V,ae[0]+V)}M=u+g*2,V=X*M;for(let xe=0;xe<K;xe++){const ae=k[xe];y(ae[0]+V,ae[1]+V,ae[2]+V)}}else{for(let M=0;M<K;M++){const V=k[M];y(V[2],V[1],V[0])}for(let M=0;M<K;M++){const V=k[M];y(V[0]+X*u,V[1]+X*u,V[2]+X*u)}}n.addGroup(ge,i.length/3-ge,0)}function Me(){const ge=i.length/3;let M=0;Q(H,M),M+=H.length;for(let V=0,xe=z.length;V<xe;V++){const ae=z[V];Q(ae,M),M+=ae.length}n.addGroup(ge,i.length/3-ge,1)}function Q(ge,M){let V=ge.length;for(;--V>=0;){const xe=V;let ae=V-1;ae<0&&(ae=ge.length-1);for(let Ne=0,Ee=u+g*2;Ne<Ee;Ne++){const Qe=X*Ne,re=X*(Ne+1),F=M+xe+Qe,D=M+ae+Qe,Z=M+ae+re,pe=M+xe+re;Fe(F,D,Z,pe)}}}function se(ge,M,V){c.push(ge),c.push(M),c.push(V)}function y(ge,M,V){I(ge),I(M),I(V);const xe=i.length/3,ae=S.generateTopUV(n,i,xe-3,xe-2,xe-1);Xe(ae[0]),Xe(ae[1]),Xe(ae[2])}function Fe(ge,M,V,xe){I(ge),I(M),I(xe),I(M),I(V),I(xe);const ae=i.length/3,Ne=S.generateSideWallUV(n,i,ae-6,ae-3,ae-2,ae-1);Xe(Ne[0]),Xe(Ne[1]),Xe(Ne[3]),Xe(Ne[1]),Xe(Ne[2]),Xe(Ne[3])}function I(ge){i.push(c[ge*3+0]),i.push(c[ge*3+1]),i.push(c[ge*3+2])}function Xe(ge){r.push(ge.x),r.push(ge.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ux(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Of[i.type]().fromJSON(i)),new Ka(n,e.options)}}const lx={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new nt(r,o),new nt(a,c),new nt(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[i*3],m=e[i*3+1],x=e[i*3+2],b=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new nt(o,1-c),new nt(l,1-f),new nt(h,1-x),new nt(b,1-p)]:[new nt(a,1-c),new nt(u,1-f),new nt(m,1-x),new nt(g,1-p)]}};function ux(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ph extends El{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ph(e.radius,e.detail)}}class Za extends El{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Za(e.radius,e.detail)}}class Xs extends on{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,f=e/a,h=t/c,m=[],x=[],b=[],g=[];for(let p=0;p<u;p++){const S=p*h-o;for(let _=0;_<l;_++){const v=_*f-r;x.push(v,-S,0),b.push(0,0,1),g.push(_/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){const _=S+l*p,v=S+l*(p+1),C=S+1+l*(p+1),w=S+1+l*p;m.push(_,v,w),m.push(v,C,w)}this.setIndex(m),this.setAttribute("position",new Zt(x,3)),this.setAttribute("normal",new Zt(b,3)),this.setAttribute("uv",new Zt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xs(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ja extends on{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],u=[];let f=e;const h=(t-e)/i,m=new O,x=new nt;for(let b=0;b<=i;b++){for(let g=0;g<=n;g++){const p=r+g/n*o;m.x=f*Math.cos(p),m.y=f*Math.sin(p),c.push(m.x,m.y,m.z),l.push(0,0,1),x.x=(m.x/t+1)/2,x.y=(m.y/t+1)/2,u.push(x.x,x.y)}f+=h}for(let b=0;b<i;b++){const g=b*(n+1);for(let p=0;p<n;p++){const S=p+g,_=S,v=S+n+1,C=S+n+2,w=S+1;a.push(_,v,w),a.push(v,C,w)}}this.setIndex(a),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ja(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Xo extends on{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new O,h=new O,m=[],x=[],b=[],g=[];for(let p=0;p<=n;p++){const S=[],_=p/n;let v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let C=0;C<=t;C++){const w=C/t;f.x=-e*Math.cos(i+w*r)*Math.sin(o+_*a),f.y=e*Math.cos(o+_*a),f.z=e*Math.sin(i+w*r)*Math.sin(o+_*a),x.push(f.x,f.y,f.z),h.copy(f).normalize(),b.push(h.x,h.y,h.z),g.push(w+v,1-_),S.push(l++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){const _=u[p][S+1],v=u[p][S],C=u[p+1][S],w=u[p+1][S+1];(p!==0||o>0)&&m.push(_,v,w),(p!==n-1||c<Math.PI)&&m.push(v,C,w)}this.setIndex(m),this.setAttribute("position",new Zt(x,3)),this.setAttribute("normal",new Zt(b,3)),this.setAttribute("uv",new Zt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Co extends on{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],u=new O,f=new O,h=new O;for(let m=0;m<=n;m++)for(let x=0;x<=i;x++){const b=x/i*r,g=m/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(b),f.y=(e+t*Math.cos(g))*Math.sin(b),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(x/i),l.push(m/n)}for(let m=1;m<=n;m++)for(let x=1;x<=i;x++){const b=(i+1)*m+x-1,g=(i+1)*(m-1)+x-1,p=(i+1)*(m-1)+x,S=(i+1)*m+x;o.push(b,g,S),o.push(g,p,S)}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Co(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Bn extends zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=M0,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ss extends Bn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class fx extends zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ag,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hx extends zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Qc(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function dx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function px(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ap(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function q0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class Qa{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class mx extends Qa{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xd,endingEnd:xd}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case vd:r=e,a=2*t-n;break;case yd:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case vd:o=e,c=2*n-t;break;case yd:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,m=this._weightNext,x=(n-t)/(i-t),b=x*x,g=b*x,p=-h*g+2*h*b-h*x,S=(1+h)*g+(-1.5-2*h)*b+(-.5+h)*x+1,_=(-1-m)*g+(1.5+m)*b+.5*x,v=m*g-m*b;for(let C=0;C!==a;++C)r[C]=p*o[u+C]+S*o[l+C]+_*o[c+C]+v*o[f+C];return r}}class gx extends Qa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}}class xx extends Qa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Es{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qc(t,this.TimeBufferType),this.values=Qc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qc(e.times,Array),values:Qc(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ha:t=this.InterpolantFactoryMethodDiscrete;break;case Va:t=this.InterpolantFactoryMethodLinear;break;case nu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ha;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return nu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&dx(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===nu,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{const f=a*n,h=f-n,m=f+n;for(let x=0;x!==n;++x){const b=t[f+x];if(b!==t[h+x]||b!==t[m+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const f=a*n,h=o*n;for(let m=0;m!==n;++m)t[h+m]=t[f+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Es.prototype.TimeBufferType=Float32Array;Es.prototype.ValueBufferType=Float32Array;Es.prototype.DefaultInterpolation=Va;class qo extends Es{constructor(e,t,n){super(e,t,n)}}qo.prototype.ValueTypeName="bool";qo.prototype.ValueBufferType=Array;qo.prototype.DefaultInterpolation=Ha;qo.prototype.InterpolantFactoryMethodLinear=void 0;qo.prototype.InterpolantFactoryMethodSmooth=void 0;class Y0 extends Es{}Y0.prototype.ValueTypeName="color";class Oo extends Es{}Oo.prototype.ValueTypeName="number";class vx extends Qa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let u=l+a;l!==u;l+=4)Ms.slerpFlat(r,0,o,l-a,o,l,c);return r}}class Bo extends Es{InterpolantFactoryMethodLinear(e){return new vx(this.times,this.values,this.getValueSize(),e)}}Bo.prototype.ValueTypeName="quaternion";Bo.prototype.InterpolantFactoryMethodSmooth=void 0;class Yo extends Es{constructor(e,t,n){super(e,t,n)}}Yo.prototype.ValueTypeName="string";Yo.prototype.ValueBufferType=Array;Yo.prototype.DefaultInterpolation=Ha;Yo.prototype.InterpolantFactoryMethodLinear=void 0;Yo.prototype.InterpolantFactoryMethodSmooth=void 0;class Ho extends Es{}Ho.prototype.ValueTypeName="vector";class yx{constructor(e="",t=-1,n=[],i=Eg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ki(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(bx(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Es.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=px(c);c=ap(c,1,u),l=ap(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Oo(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const f=u[1];let h=i[f];h||(i[f]=h=[]),h.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,h,m,x,b){if(m.length!==0){const g=[],p=[];q0(m,g,p,x),g.length!==0&&b.push(new f(h,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let f=0;f<l.length;f++){const h=l[f].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const m={};let x;for(x=0;x<h.length;x++)if(h[x].morphTargets)for(let b=0;b<h[x].morphTargets.length;b++)m[h[x].morphTargets[b]]=-1;for(const b in m){const g=[],p=[];for(let S=0;S!==h[x].morphTargets.length;++S){const _=h[x];g.push(_.time),p.push(_.morphTarget===b?1:0)}i.push(new Oo(".morphTargetInfluence["+b+"]",g,p))}c=m.length*o}else{const m=".bones["+t[f].name+"]";n(Ho,m+".position",h,"pos",i),n(Bo,m+".quaternion",h,"rot",i),n(Ho,m+".scale",h,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function _x(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Oo;case"vector":case"vector2":case"vector3":case"vector4":return Ho;case"color":return Y0;case"quaternion":return Bo;case"bool":case"boolean":return qo;case"string":return Yo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function bx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=_x(s.type);if(s.times===void 0){const t=[],n=[];q0(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const fr={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Mx{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){const m=l[f],x=l[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null}}}const wx=new Mx;class jo{constructor(e){this.manager=e!==void 0?e:wx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}jo.DEFAULT_MATERIAL_NAME="__DEFAULT";const Os={};class Sx extends Error{constructor(e,t){super(e),this.response=t}}class j0 extends jo{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=fr.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Os[e]!==void 0){Os[e].push({onLoad:t,onProgress:n,onError:i});return}Os[e]=[],Os[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Os[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=h?parseInt(h):0,x=m!==0;let b=0;const g=new ReadableStream({start(p){S();function S(){f.read().then(({done:_,value:v})=>{if(_)p.close();else{b+=v.byteLength;const C=new ProgressEvent("progress",{lengthComputable:x,loaded:b,total:m});for(let w=0,T=u.length;w<T;w++){const L=u[w];L.onProgress&&L.onProgress(C)}p.enqueue(v),S()}},_=>{p.error(_)})}}});return new Response(g)}else throw new Sx(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,m=new TextDecoder(h);return l.arrayBuffer().then(x=>m.decode(x))}}}).then(l=>{fr.add(e,l);const u=Os[e];delete Os[e];for(let f=0,h=u.length;f<h;f++){const m=u[f];m.onLoad&&m.onLoad(l)}}).catch(l=>{const u=Os[e];if(u===void 0)throw this.manager.itemError(e),l;delete Os[e];for(let f=0,h=u.length;f<h;f++){const m=u[f];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Ex extends jo{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=fr.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Ga("img");function c(){u(),fr.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(f){u(),i&&i(f),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class mh extends jo{constructor(e){super(e)}load(e,t,n,i){const r=new Tn,o=new Ex(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class ec extends un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Ya extends ec{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Pu=new _t,cp=new O,lp=new O;class gh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ml,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;cp.setFromMatrixPosition(e.matrixWorld),t.position.copy(cp),lp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lp),t.updateMatrixWorld(),Pu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Tx extends gh{constructor(){super(new Xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ko*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Ax extends ec{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Tx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const up=new _t,ba=new O,Lu=new O;class Rx extends gh{constructor(){super(new Xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new Kt(2,1,1,1),new Kt(0,1,1,1),new Kt(3,1,1,1),new Kt(1,1,1,1),new Kt(3,0,1,1),new Kt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ba.setFromMatrixPosition(e.matrixWorld),n.position.copy(ba),Lu.copy(n.position),Lu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Lu),n.updateMatrixWorld(),i.makeTranslation(-ba.x,-ba.y,-ba.z),up.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(up)}}class $0 extends ec{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Rx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class xh extends L0{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Cx extends gh{constructor(){super(new xh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class mr extends ec{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Cx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class za{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Px extends on{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Lx extends jo{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=fr.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return fr.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),fr.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});fr.add(e,c),r.manager.itemStart(e)}}class Ix extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const vh="\\[\\]\\.:\\/",Dx=new RegExp("["+vh+"]","g"),yh="[^"+vh+"]",Nx="[^"+vh.replace("\\.","")+"]",Ux=/((?:WC+[\/:])*)/.source.replace("WC",yh),Fx=/(WCOD+)?/.source.replace("WCOD",Nx),kx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yh),zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yh),Ox=new RegExp("^"+Ux+Fx+kx+zx+"$"),Bx=["material","materials","bones","map"];class Hx{constructor(e,t,n){const i=n||ln.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ln{constructor(e,t,n){this.path=t,this.parsedPath=n||ln.parseTrackName(t),this.node=ln.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ln.Composite(e,t,n):new ln(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dx,"")}static parseTrackName(e){const t=Ox.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Bx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=ln.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ln.Composite=Hx;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Vx extends rh{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const fp=new _t;class Gx{constructor(e,t,n=0,i=1/0){this.ray=new Nr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new sh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fp),this}intersectObject(e,t=!0,n=[]){return Vf(e,this,n,t),n.sort(hp),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Vf(e[i],this,n,t);return n.sort(hp),n}}function hp(s,e){return s.distance-e.distance}function Vf(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Vf(r[o],e,t,!0)}}function dp(s,e,t,n){const i=Wx(n);switch(t){case m0:return s*e;case x0:return s*e;case v0:return s*e*2;case bl:return s*e/i.components*i.byteLength;case eh:return s*e/i.components*i.byteLength;case y0:return s*e*2/i.components*i.byteLength;case th:return s*e*2/i.components*i.byteLength;case g0:return s*e*3/i.components*i.byteLength;case Fi:return s*e*4/i.components*i.byteLength;case nh:return s*e*4/i.components*i.byteLength;case al:case cl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ll:case ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case lf:case ff:return Math.max(s,16)*Math.max(e,8)/4;case cf:case uf:return Math.max(s,8)*Math.max(e,8)/2;case hf:case df:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case pf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case mf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case gf:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case xf:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case vf:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case yf:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case _f:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case bf:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Mf:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case wf:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Sf:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ef:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Tf:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Af:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Rf:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case fl:case Cf:case Pf:return Math.ceil(s/4)*Math.ceil(e/4)*16;case _0:case Lf:return Math.ceil(s/4)*Math.ceil(e/4)*8;case If:case Df:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wx(s){switch(s){case bs:case h0:return{byteLength:1,components:1};case Ba:case d0:case Go:return{byteLength:2,components:1};case Jf:case Qf:return{byteLength:2,components:4};case Dr:case Zf:case es:return{byteLength:4,components:1};case p0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kf);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function K0(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Xx(s){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=s.SHORT;else if(l instanceof Uint32Array)m=s.UNSIGNED_INT;else if(l instanceof Int32Array)m=s.INT;else if(l instanceof Int8Array)m=s.BYTE;else if(l instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const u=c.array,f=c.updateRanges;if(s.bindBuffer(l,a),f.length===0)s.bufferSubData(l,0,u);else{f.sort((m,x)=>m.start-x.start);let h=0;for(let m=1;m<f.length;m++){const x=f[h],b=f[m];b.start<=x.start+x.count+1?x.count=Math.max(x.count,b.start+b.count-x.start):(++h,f[h]=b)}f.length=h+1;for(let m=0,x=f.length;m<x;m++){const b=f[m];s.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var qx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yx=`#ifdef USE_ALPHAHASH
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
#endif`,jx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$x=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jx=`#ifdef USE_AOMAP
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
#endif`,Qx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ev=`#ifdef USE_BATCHING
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
#endif`,tv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rv=`#ifdef USE_IRIDESCENCE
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
#endif`,ov=`#ifdef USE_BUMPMAP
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
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mv=`#define PI 3.141592653589793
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
} // validated`,gv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xv=`vec3 transformedNormal = objectNormal;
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
#endif`,vv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_v=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mv="gl_FragColor = linearToOutputTexel( gl_FragColor );",wv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sv=`#ifdef USE_ENVMAP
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
#endif`,Ev=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tv=`#ifdef USE_ENVMAP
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
#endif`,Av=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Cv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dv=`#ifdef USE_GRADIENTMAP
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
}`,Nv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kv=`uniform bool receiveShadow;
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
#endif`,zv=`#ifdef USE_ENVMAP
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
#endif`,Ov=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gv=`PhysicalMaterial material;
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
#endif`,Wv=`struct PhysicalMaterial {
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
}`,Xv=`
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
#endif`,qv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$v=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ey=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ty=`#if defined( USE_POINTS_UV )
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
#endif`,ny=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ry=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,oy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ay=`#ifdef USE_MORPHTARGETS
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
#endif`,cy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ly=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,py=`#ifdef USE_NORMALMAP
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
#endif`,my=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_y=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,by=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,My=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ey=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ty=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Py=`float getShadowMask() {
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
}`,Ly=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Iy=`#ifdef USE_SKINNING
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
#endif`,Dy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ny=`#ifdef USE_SKINNING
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
#endif`,Uy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ky=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Oy=`#ifdef USE_TRANSMISSION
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
#endif`,By=`#ifdef USE_TRANSMISSION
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
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qy=`uniform sampler2D t2D;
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
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ky=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zy=`#include <common>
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
}`,Jy=`#if DEPTH_PACKING == 3200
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
}`,Qy=`#define DISTANCE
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
}`,e_=`#define DISTANCE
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i_=`uniform float scale;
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
}`,s_=`uniform vec3 diffuse;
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
}`,r_=`#include <common>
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
}`,o_=`uniform vec3 diffuse;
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
}`,a_=`#define LAMBERT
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
}`,c_=`#define LAMBERT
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
}`,l_=`#define MATCAP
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
}`,u_=`#define MATCAP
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
}`,f_=`#define NORMAL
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
}`,h_=`#define NORMAL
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
}`,d_=`#define PHONG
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
}`,p_=`#define PHONG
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
}`,m_=`#define STANDARD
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
}`,g_=`#define STANDARD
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
}`,x_=`#define TOON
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
}`,v_=`#define TOON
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
}`,__=`uniform vec3 diffuse;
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
}`,M_=`uniform vec3 color;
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
}`,w_=`uniform float rotation;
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
}`,S_=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:qx,alphahash_pars_fragment:Yx,alphamap_fragment:jx,alphamap_pars_fragment:$x,alphatest_fragment:Kx,alphatest_pars_fragment:Zx,aomap_fragment:Jx,aomap_pars_fragment:Qx,batching_pars_vertex:ev,batching_vertex:tv,begin_vertex:nv,beginnormal_vertex:iv,bsdfs:sv,iridescence_fragment:rv,bumpmap_pars_fragment:ov,clipping_planes_fragment:av,clipping_planes_pars_fragment:cv,clipping_planes_pars_vertex:lv,clipping_planes_vertex:uv,color_fragment:fv,color_pars_fragment:hv,color_pars_vertex:dv,color_vertex:pv,common:mv,cube_uv_reflection_fragment:gv,defaultnormal_vertex:xv,displacementmap_pars_vertex:vv,displacementmap_vertex:yv,emissivemap_fragment:_v,emissivemap_pars_fragment:bv,colorspace_fragment:Mv,colorspace_pars_fragment:wv,envmap_fragment:Sv,envmap_common_pars_fragment:Ev,envmap_pars_fragment:Tv,envmap_pars_vertex:Av,envmap_physical_pars_fragment:zv,envmap_vertex:Rv,fog_vertex:Cv,fog_pars_vertex:Pv,fog_fragment:Lv,fog_pars_fragment:Iv,gradientmap_pars_fragment:Dv,lightmap_pars_fragment:Nv,lights_lambert_fragment:Uv,lights_lambert_pars_fragment:Fv,lights_pars_begin:kv,lights_toon_fragment:Ov,lights_toon_pars_fragment:Bv,lights_phong_fragment:Hv,lights_phong_pars_fragment:Vv,lights_physical_fragment:Gv,lights_physical_pars_fragment:Wv,lights_fragment_begin:Xv,lights_fragment_maps:qv,lights_fragment_end:Yv,logdepthbuf_fragment:jv,logdepthbuf_pars_fragment:$v,logdepthbuf_pars_vertex:Kv,logdepthbuf_vertex:Zv,map_fragment:Jv,map_pars_fragment:Qv,map_particle_fragment:ey,map_particle_pars_fragment:ty,metalnessmap_fragment:ny,metalnessmap_pars_fragment:iy,morphinstance_vertex:sy,morphcolor_vertex:ry,morphnormal_vertex:oy,morphtarget_pars_vertex:ay,morphtarget_vertex:cy,normal_fragment_begin:ly,normal_fragment_maps:uy,normal_pars_fragment:fy,normal_pars_vertex:hy,normal_vertex:dy,normalmap_pars_fragment:py,clearcoat_normal_fragment_begin:my,clearcoat_normal_fragment_maps:gy,clearcoat_pars_fragment:xy,iridescence_pars_fragment:vy,opaque_fragment:yy,packing:_y,premultiplied_alpha_fragment:by,project_vertex:My,dithering_fragment:wy,dithering_pars_fragment:Sy,roughnessmap_fragment:Ey,roughnessmap_pars_fragment:Ty,shadowmap_pars_fragment:Ay,shadowmap_pars_vertex:Ry,shadowmap_vertex:Cy,shadowmask_pars_fragment:Py,skinbase_vertex:Ly,skinning_pars_vertex:Iy,skinning_vertex:Dy,skinnormal_vertex:Ny,specularmap_fragment:Uy,specularmap_pars_fragment:Fy,tonemapping_fragment:ky,tonemapping_pars_fragment:zy,transmission_fragment:Oy,transmission_pars_fragment:By,uv_pars_fragment:Hy,uv_pars_vertex:Vy,uv_vertex:Gy,worldpos_vertex:Wy,background_vert:Xy,background_frag:qy,backgroundCube_vert:Yy,backgroundCube_frag:jy,cube_vert:$y,cube_frag:Ky,depth_vert:Zy,depth_frag:Jy,distanceRGBA_vert:Qy,distanceRGBA_frag:e_,equirect_vert:t_,equirect_frag:n_,linedashed_vert:i_,linedashed_frag:s_,meshbasic_vert:r_,meshbasic_frag:o_,meshlambert_vert:a_,meshlambert_frag:c_,meshmatcap_vert:l_,meshmatcap_frag:u_,meshnormal_vert:f_,meshnormal_frag:h_,meshphong_vert:d_,meshphong_frag:p_,meshphysical_vert:m_,meshphysical_frag:g_,meshtoon_vert:x_,meshtoon_frag:v_,points_vert:y_,points_frag:__,shadow_vert:b_,shadow_frag:M_,sprite_vert:w_,sprite_frag:S_},lt={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},vs={basic:{uniforms:ui([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:ui([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new gt(0)}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:ui([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:ui([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:ui([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new gt(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:ui([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:ui([lt.points,lt.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:ui([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:ui([lt.common,lt.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:ui([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:ui([lt.sprite,lt.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distanceRGBA:{uniforms:ui([lt.common,lt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distanceRGBA_vert,fragmentShader:Nt.distanceRGBA_frag},shadow:{uniforms:ui([lt.lights,lt.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};vs.physical={uniforms:ui([vs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};const el={r:0,b:0,g:0},wr=new ts,E_=new _t;function T_(s,e,t,n,i,r,o){const a=new gt(0);let c=r===!0?0:1,l,u,f=null,h=0,m=null;function x(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function b(_){let v=!1;const C=x(_);C===null?p(a,c):C&&C.isColor&&(p(C,1),v=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,v){const C=x(v);C&&(C.isCubeTexture||C.mapping===_l)?(u===void 0&&(u=new ut(new qs(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:zo(vs.backgroundCube.uniforms),vertexShader:vs.backgroundCube.vertexShader,fragmentShader:vs.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,T,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),wr.copy(v.backgroundRotation),wr.x*=-1,wr.y*=-1,wr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(E_.makeRotationFromEuler(wr)),u.material.toneMapped=Qt.getTransfer(C.colorSpace)!==hn,(f!==C||h!==C.version||m!==s.toneMapping)&&(u.material.needsUpdate=!0,f=C,h=C.version,m=s.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new ut(new Xs(2,2),new Fn({name:"BackgroundMaterial",uniforms:zo(vs.background.uniforms),vertexShader:vs.background.vertexShader,fragmentShader:vs.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(C.colorSpace)!==hn,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(f!==C||h!==C.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,f=C,h=C.version,m=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,v){_.getRGB(el,P0(s)),n.buffers.color.setClear(el.r,el.g,el.b,v,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:b,addToRenderList:g,dispose:S}}function A_(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null);let r=i,o=!1;function a(A,z,N,k,H){let q=!1;const X=f(k,N,z);r!==X&&(r=X,l(r.object)),q=m(A,k,N,H),q&&x(A,k,N,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(A,z,N,k),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return s.createVertexArray()}function l(A){return s.bindVertexArray(A)}function u(A){return s.deleteVertexArray(A)}function f(A,z,N){const k=N.wireframe===!0;let H=n[A.id];H===void 0&&(H={},n[A.id]=H);let q=H[z.id];q===void 0&&(q={},H[z.id]=q);let X=q[k];return X===void 0&&(X=h(c()),q[k]=X),X}function h(A){const z=[],N=[],k=[];for(let H=0;H<t;H++)z[H]=0,N[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:N,attributeDivisors:k,object:A,attributes:{},index:null}}function m(A,z,N,k){const H=r.attributes,q=z.attributes;let X=0;const K=N.getAttributes();for(const j in K)if(K[j].location>=0){const fe=H[j];let he=q[j];if(he===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(he=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(he=A.instanceColor)),fe===void 0||fe.attribute!==he||he&&fe.data!==he.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function x(A,z,N,k){const H={},q=z.attributes;let X=0;const K=N.getAttributes();for(const j in K)if(K[j].location>=0){let fe=q[j];fe===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(fe=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(fe=A.instanceColor));const he={};he.attribute=fe,fe&&fe.data&&(he.data=fe.data),H[j]=he,X++}r.attributes=H,r.attributesNum=X,r.index=k}function b(){const A=r.newAttributes;for(let z=0,N=A.length;z<N;z++)A[z]=0}function g(A){p(A,0)}function p(A,z){const N=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;N[A]=1,k[A]===0&&(s.enableVertexAttribArray(A),k[A]=1),H[A]!==z&&(s.vertexAttribDivisor(A,z),H[A]=z)}function S(){const A=r.newAttributes,z=r.enabledAttributes;for(let N=0,k=z.length;N<k;N++)z[N]!==A[N]&&(s.disableVertexAttribArray(N),z[N]=0)}function _(A,z,N,k,H,q,X){X===!0?s.vertexAttribIPointer(A,z,N,H,q):s.vertexAttribPointer(A,z,N,k,H,q)}function v(A,z,N,k){b();const H=k.attributes,q=N.getAttributes(),X=z.defaultAttributeValues;for(const K in q){const j=q[K];if(j.location>=0){let oe=H[K];if(oe===void 0&&(K==="instanceMatrix"&&A.instanceMatrix&&(oe=A.instanceMatrix),K==="instanceColor"&&A.instanceColor&&(oe=A.instanceColor)),oe!==void 0){const fe=oe.normalized,he=oe.itemSize,Ie=e.get(oe);if(Ie===void 0)continue;const ze=Ie.buffer,ue=Ie.type,Me=Ie.bytesPerElement,Q=ue===s.INT||ue===s.UNSIGNED_INT||oe.gpuType===Zf;if(oe.isInterleavedBufferAttribute){const se=oe.data,y=se.stride,Fe=oe.offset;if(se.isInstancedInterleavedBuffer){for(let I=0;I<j.locationSize;I++)p(j.location+I,se.meshPerAttribute);A.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let I=0;I<j.locationSize;I++)g(j.location+I);s.bindBuffer(s.ARRAY_BUFFER,ze);for(let I=0;I<j.locationSize;I++)_(j.location+I,he/j.locationSize,ue,fe,y*Me,(Fe+he/j.locationSize*I)*Me,Q)}else{if(oe.isInstancedBufferAttribute){for(let se=0;se<j.locationSize;se++)p(j.location+se,oe.meshPerAttribute);A.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let se=0;se<j.locationSize;se++)g(j.location+se);s.bindBuffer(s.ARRAY_BUFFER,ze);for(let se=0;se<j.locationSize;se++)_(j.location+se,he/j.locationSize,ue,fe,he*Me,he/j.locationSize*se*Me,Q)}}else if(X!==void 0){const fe=X[K];if(fe!==void 0)switch(fe.length){case 2:s.vertexAttrib2fv(j.location,fe);break;case 3:s.vertexAttrib3fv(j.location,fe);break;case 4:s.vertexAttrib4fv(j.location,fe);break;default:s.vertexAttrib1fv(j.location,fe)}}}}S()}function C(){L();for(const A in n){const z=n[A];for(const N in z){const k=z[N];for(const H in k)u(k[H].object),delete k[H];delete z[N]}delete n[A]}}function w(A){if(n[A.id]===void 0)return;const z=n[A.id];for(const N in z){const k=z[N];for(const H in k)u(k[H].object),delete k[H];delete z[N]}delete n[A.id]}function T(A){for(const z in n){const N=n[z];if(N[A.id]===void 0)continue;const k=N[A.id];for(const H in k)u(k[H].object),delete k[H];delete N[A.id]}}function L(){R(),o=!0,r!==i&&(r=i,l(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:b,enableAttribute:g,disableUnusedAttributes:S}}function R_(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(s.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=u[x];t.update(m,n,1)}function c(l,u,f,h){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<l.length;x++)o(l[x],u[x],h[x]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let x=0;for(let b=0;b<f;b++)x+=u[b]*h[b];t.update(x,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function C_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Fi&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const L=T===Go&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==bs&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==es&&!L)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=x>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:m,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:C,maxSamples:w}}function P_(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new or,a=new Ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const m=f.length!==0||h||n!==0||i;return i=h,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,m){const x=f.clippingPlanes,b=f.clipIntersection,g=f.clipShadows,p=s.get(f);if(!i||x===null||x.length===0||r&&!g)r?u(null):l();else{const S=r?0:n,_=S*4;let v=p.clippingState||null;c.value=v,v=u(x,h,_,m);for(let C=0;C!==_;++C)v[C]=t[C];p.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,m,x){const b=f!==null?f.length:0;let g=null;if(b!==0){if(g=c.value,x!==!0||g===null){const p=m+b*4,S=h.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=m;_!==b;++_,v+=4)o.copy(f[_]).applyMatrix4(S,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}function L_(s){let e=new WeakMap;function t(o,a){return a===of?o.mapping=Do:a===af&&(o.mapping=No),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===of||a===af)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new E1(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const wo=4,pp=[.125,.215,.35,.446,.526,.582],Cr=20,Iu=new xh,mp=new gt;let Du=null,Nu=0,Uu=0,Fu=!1;const Ar=(1+Math.sqrt(5))/2,mo=1/Ar,gp=[new O(-Ar,mo,0),new O(Ar,mo,0),new O(-mo,0,Ar),new O(mo,0,Ar),new O(0,Ar,-mo),new O(0,Ar,mo),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];class xp{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Du=this._renderer.getRenderTarget(),Nu=this._renderer.getActiveCubeFace(),Uu=this._renderer.getActiveMipmapLevel(),Fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_p(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Du,Nu,Uu),this._renderer.xr.enabled=Fu,e.scissorTest=!1,tl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Do||e.mapping===No?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Du=this._renderer.getRenderTarget(),Nu=this._renderer.getActiveCubeFace(),Uu=this._renderer.getActiveMipmapLevel(),Fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vi,minFilter:vi,generateMipmaps:!1,type:Go,format:Fi,colorSpace:pi,depthBuffer:!1},i=vp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vp(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=I_(r)),this._blurMaterial=D_(r,e,t)}return i}_compileMaterial(e){const t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,Iu)}_sceneToCubeUV(e,t,n,i){const a=new Xn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(mp),u.toneMapping=dr,u.autoClear=!1;const m=new Cn({name:"PMREM.Background",side:hi,depthWrite:!1,depthTest:!1}),x=new ut(new qs,m);let b=!1;const g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,b=!0):(m.color.copy(mp),b=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):S===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const _=this._cubeSize;tl(i,S*_,p>2?_:0,_,_),u.setRenderTarget(i),b&&u.render(x,a),u.render(e,a)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Do||e.mapping===No;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=_p()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yp());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;tl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Iu)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=gp[(i-r-1)%gp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new ut(this._lodPlanes[i],l),h=l.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Cr-1),b=r/x,g=isFinite(r)?1+Math.floor(u*b):Cr;g>Cr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Cr}`);const p=[];let S=0;for(let T=0;T<Cr;++T){const L=T/b,R=Math.exp(-L*L/2);p.push(R),T===0?S+=R:T<g&&(S+=2*R)}for(let T=0;T<p.length;T++)p[T]=p[T]/S;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:_}=this;h.dTheta.value=x,h.mipInt.value=_-n;const v=this._sizeLods[i],C=3*v*(i>_-wo?i-_+wo:0),w=4*(this._cubeSize-v);tl(t,C,w,3*v,2*v),c.setRenderTarget(t),c.render(f,Iu)}}function I_(s){const e=[],t=[],n=[];let i=s;const r=s-wo+1+pp.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-wo?c=pp[o-s+wo-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,x=6,b=3,g=2,p=1,S=new Float32Array(b*x*m),_=new Float32Array(g*x*m),v=new Float32Array(p*x*m);for(let w=0;w<m;w++){const T=w%3*2/3-1,L=w>2?0:-1,R=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];S.set(R,b*x*w),_.set(h,g*x*w);const A=[w,w,w,w,w,w];v.set(A,p*x*w)}const C=new on;C.setAttribute("position",new mn(S,b)),C.setAttribute("uv",new mn(_,g)),C.setAttribute("faceIndex",new mn(v,p)),e.push(C),i>wo&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function vp(s,e,t){const n=new gr(s,e,t);return n.texture.mapping=_l,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tl(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function D_(s,e,t){const n=new Float32Array(Cr),i=new O(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:Cr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:_h(),fragmentShader:`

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
		`,blending:hr,depthTest:!1,depthWrite:!1})}function yp(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_h(),fragmentShader:`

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
		`,blending:hr,depthTest:!1,depthWrite:!1})}function _p(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hr,depthTest:!1,depthWrite:!1})}function _h(){return`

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
	`}function N_(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===of||c===af,u=c===Do||c===No;if(l||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new xp(s)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return l&&m&&m.height>0||u&&m&&i(m)?(t===null&&(t=new xp(s)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function U_(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&bo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function F_(s,e,t,n){const i={},r=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",o),delete i[h.id];const m=r.get(h);m&&(e.remove(m),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function c(f){const h=f.attributes;for(const m in h)e.update(h[m],s.ARRAY_BUFFER)}function l(f){const h=[],m=f.index,x=f.attributes.position;let b=0;if(m!==null){const S=m.array;b=m.version;for(let _=0,v=S.length;_<v;_+=3){const C=S[_+0],w=S[_+1],T=S[_+2];h.push(C,w,w,T,T,C)}}else if(x!==void 0){const S=x.array;b=x.version;for(let _=0,v=S.length/3-1;_<v;_+=3){const C=_+0,w=_+1,T=_+2;h.push(C,w,w,T,T,C)}}else return;const g=new(S0(h)?C0:R0)(h,1);g.version=b;const p=r.get(f);p&&e.remove(p),r.set(f,g)}function u(f){const h=r.get(f);if(h){const m=f.index;m!==null&&h.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function k_(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,m){s.drawElements(n,m,r,h*o),t.update(m,n,1)}function l(h,m,x){x!==0&&(s.drawElementsInstanced(n,m,r,h*o,x),t.update(m,n,x))}function u(h,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,h,0,x);let g=0;for(let p=0;p<x;p++)g+=m[p];t.update(g,n,1)}function f(h,m,x,b){if(x===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)l(h[p]/o,m[p],b[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,h,0,b,0,x);let p=0;for(let S=0;S<x;S++)p+=m[S]*b[S];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function z_(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function O_(s,e,t){const n=new WeakMap,i=new Kt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let A=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",A)};var m=A;h!==void 0&&h.texture.dispose();const x=a.morphAttributes.position!==void 0,b=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let v=0;x===!0&&(v=1),b===!0&&(v=2),g===!0&&(v=3);let C=a.attributes.position.count*v,w=1;C>e.maxTextureSize&&(w=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const T=new Float32Array(C*w*4*f),L=new T0(T,C,w,f);L.type=es,L.needsUpdate=!0;const R=v*4;for(let z=0;z<f;z++){const N=p[z],k=S[z],H=_[z],q=C*w*4*z;for(let X=0;X<N.count;X++){const K=X*R;x===!0&&(i.fromBufferAttribute(N,X),T[q+K+0]=i.x,T[q+K+1]=i.y,T[q+K+2]=i.z,T[q+K+3]=0),b===!0&&(i.fromBufferAttribute(k,X),T[q+K+4]=i.x,T[q+K+5]=i.y,T[q+K+6]=i.z,T[q+K+7]=0),g===!0&&(i.fromBufferAttribute(H,X),T[q+K+8]=i.x,T[q+K+9]=i.y,T[q+K+10]=i.z,T[q+K+11]=H.itemSize===4?i.w:1)}}h={count:f,texture:L,size:new nt(C,w)},n.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let x=0;for(let g=0;g<l.length;g++)x+=l[g];const b=a.morphTargetsRelative?1:1-x;c.getUniforms().setValue(s,"morphTargetBaseInfluence",b),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function B_(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,f=e.get(c,u);if(i.get(f)!==l&&(e.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return f}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const Z0=new Tn,bp=new z0(1,1),J0=new T0,Q0=new l1,em=new I0,Mp=[],wp=[],Sp=new Float32Array(16),Ep=new Float32Array(9),Tp=new Float32Array(4);function $o(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Mp[i];if(r===void 0&&(r=new Float32Array(i),Mp[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Hn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Vn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Rl(s,e){let t=wp[e];t===void 0&&(t=new Int32Array(e),wp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function H_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function V_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;s.uniform2fv(this.addr,e),Vn(t,e)}}function G_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Hn(t,e))return;s.uniform3fv(this.addr,e),Vn(t,e)}}function W_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;s.uniform4fv(this.addr,e),Vn(t,e)}}function X_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Hn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Vn(t,e)}else{if(Hn(t,n))return;Tp.set(n),s.uniformMatrix2fv(this.addr,!1,Tp),Vn(t,n)}}function q_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Hn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Vn(t,e)}else{if(Hn(t,n))return;Ep.set(n),s.uniformMatrix3fv(this.addr,!1,Ep),Vn(t,n)}}function Y_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Hn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Vn(t,e)}else{if(Hn(t,n))return;Sp.set(n),s.uniformMatrix4fv(this.addr,!1,Sp),Vn(t,n)}}function j_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function $_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;s.uniform2iv(this.addr,e),Vn(t,e)}}function K_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Hn(t,e))return;s.uniform3iv(this.addr,e),Vn(t,e)}}function Z_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;s.uniform4iv(this.addr,e),Vn(t,e)}}function J_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Q_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;s.uniform2uiv(this.addr,e),Vn(t,e)}}function e2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Hn(t,e))return;s.uniform3uiv(this.addr,e),Vn(t,e)}}function t2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;s.uniform4uiv(this.addr,e),Vn(t,e)}}function n2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(bp.compareFunction=w0,r=bp):r=Z0,t.setTexture2D(e||r,i)}function i2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Q0,i)}function s2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||em,i)}function r2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||J0,i)}function o2(s){switch(s){case 5126:return H_;case 35664:return V_;case 35665:return G_;case 35666:return W_;case 35674:return X_;case 35675:return q_;case 35676:return Y_;case 5124:case 35670:return j_;case 35667:case 35671:return $_;case 35668:case 35672:return K_;case 35669:case 35673:return Z_;case 5125:return J_;case 36294:return Q_;case 36295:return e2;case 36296:return t2;case 35678:case 36198:case 36298:case 36306:case 35682:return n2;case 35679:case 36299:case 36307:return i2;case 35680:case 36300:case 36308:case 36293:return s2;case 36289:case 36303:case 36311:case 36292:return r2}}function a2(s,e){s.uniform1fv(this.addr,e)}function c2(s,e){const t=$o(e,this.size,2);s.uniform2fv(this.addr,t)}function l2(s,e){const t=$o(e,this.size,3);s.uniform3fv(this.addr,t)}function u2(s,e){const t=$o(e,this.size,4);s.uniform4fv(this.addr,t)}function f2(s,e){const t=$o(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function h2(s,e){const t=$o(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function d2(s,e){const t=$o(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function p2(s,e){s.uniform1iv(this.addr,e)}function m2(s,e){s.uniform2iv(this.addr,e)}function g2(s,e){s.uniform3iv(this.addr,e)}function x2(s,e){s.uniform4iv(this.addr,e)}function v2(s,e){s.uniform1uiv(this.addr,e)}function y2(s,e){s.uniform2uiv(this.addr,e)}function _2(s,e){s.uniform3uiv(this.addr,e)}function b2(s,e){s.uniform4uiv(this.addr,e)}function M2(s,e,t){const n=this.cache,i=e.length,r=Rl(t,i);Hn(n,r)||(s.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Z0,r[o])}function w2(s,e,t){const n=this.cache,i=e.length,r=Rl(t,i);Hn(n,r)||(s.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Q0,r[o])}function S2(s,e,t){const n=this.cache,i=e.length,r=Rl(t,i);Hn(n,r)||(s.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||em,r[o])}function E2(s,e,t){const n=this.cache,i=e.length,r=Rl(t,i);Hn(n,r)||(s.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||J0,r[o])}function T2(s){switch(s){case 5126:return a2;case 35664:return c2;case 35665:return l2;case 35666:return u2;case 35674:return f2;case 35675:return h2;case 35676:return d2;case 5124:case 35670:return p2;case 35667:case 35671:return m2;case 35668:case 35672:return g2;case 35669:case 35673:return x2;case 5125:return v2;case 36294:return y2;case 36295:return _2;case 36296:return b2;case 35678:case 36198:case 36298:case 36306:case 35682:return M2;case 35679:case 36299:case 36307:return w2;case 35680:case 36300:case 36308:case 36293:return S2;case 36289:case 36303:case 36311:case 36292:return E2}}class A2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=o2(t.type)}}class R2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T2(t.type)}}class C2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const ku=/(\w+)(\])?(\[|\.)?/g;function Ap(s,e){s.seq.push(e),s.map[e.id]=e}function P2(s,e,t){const n=s.name,i=n.length;for(ku.lastIndex=0;;){const r=ku.exec(n),o=ku.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Ap(t,l===void 0?new A2(a,s,e):new R2(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new C2(a),Ap(t,f)),t=f}}}class hl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);P2(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Rp(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const L2=37297;let I2=0;function D2(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Cp=new Ut;function N2(s){Qt._getMatrix(Cp,Qt.workingColorSpace,s);const e=`mat3( ${Cp.elements.map(t=>t.toFixed(4))} )`;switch(Qt.getTransfer(s)){case gl:return[e,"LinearTransferOETF"];case hn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Pp(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+D2(s.getShaderSource(e),o)}else return i}function U2(s,e){const t=N2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function F2(s,e){let t;switch(e){case xg:t="Linear";break;case vg:t="Reinhard";break;case yg:t="Cineon";break;case _g:t="ACESFilmic";break;case Mg:t="AgX";break;case wg:t="Neutral";break;case bg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const nl=new O;function k2(){Qt.getLuminanceCoefficients(nl);const s=nl.x.toFixed(4),e=nl.y.toFixed(4),t=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function O2(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function B2(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function La(s){return s!==""}function Lp(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ip(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const H2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gf(s){return s.replace(H2,G2)}const V2=new Map;function G2(s,e){let t=Nt[e];if(t===void 0){const n=V2.get(e);if(n!==void 0)t=Nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Gf(t)}const W2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dp(s){return s.replace(W2,X2)}function X2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Np(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function q2(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===a0?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===c0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Bs&&(e="SHADOWMAP_TYPE_VSM"),e}function Y2(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Do:case No:e="ENVMAP_TYPE_CUBE";break;case _l:e="ENVMAP_TYPE_CUBE_UV";break}return e}function j2(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case No:e="ENVMAP_MODE_REFRACTION";break}return e}function $2(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case l0:e="ENVMAP_BLENDING_MULTIPLY";break;case mg:e="ENVMAP_BLENDING_MIX";break;case gg:e="ENVMAP_BLENDING_ADD";break}return e}function K2(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Z2(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=q2(t),l=Y2(t),u=j2(t),f=$2(t),h=K2(t),m=z2(t),x=O2(r),b=i.createProgram();let g,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(La).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(La).join(`
`),p.length>0&&(p+=`
`)):(g=[Np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),p=[Np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==dr?"#define TONE_MAPPING":"",t.toneMapping!==dr?Nt.tonemapping_pars_fragment:"",t.toneMapping!==dr?F2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,U2("linearToOutputTexel",t.outputColorSpace),k2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(La).join(`
`)),o=Gf(o),o=Lp(o,t),o=Ip(o,t),a=Gf(a),a=Lp(a,t),a=Ip(a,t),o=Dp(o),a=Dp(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=S+g+o,v=S+p+a,C=Rp(i,i.VERTEX_SHADER,_),w=Rp(i,i.FRAGMENT_SHADER,v);i.attachShader(b,C),i.attachShader(b,w),t.index0AttributeName!==void 0?i.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b);function T(z){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(b).trim(),k=i.getShaderInfoLog(C).trim(),H=i.getShaderInfoLog(w).trim();let q=!0,X=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,b,C,w);else{const K=Pp(i,C,"vertex"),j=Pp(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+N+`
`+K+`
`+j)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(k===""||H==="")&&(X=!1);X&&(z.diagnostics={runnable:q,programLog:N,vertexShader:{log:k,prefix:g},fragmentShader:{log:H,prefix:p}})}i.deleteShader(C),i.deleteShader(w),L=new hl(i,b),R=B2(i,b)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let R;this.getAttributes=function(){return R===void 0&&T(this),R};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(b,L2)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=I2++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=C,this.fragmentShader=w,this}let J2=0;class Q2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new eb(e),t.set(e,n)),n}}class eb{constructor(e){this.id=J2++,this.code=e,this.usedTimes=0}}function tb(s,e,t,n,i,r,o){const a=new sh,c=new Q2,l=new Set,u=[],f=i.logarithmicDepthBuffer,h=i.vertexTextures;let m=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(R){return l.add(R),R===0?"uv":`uv${R}`}function g(R,A,z,N,k){const H=N.fog,q=k.geometry,X=R.isMeshStandardMaterial?N.environment:null,K=(R.isMeshStandardMaterial?t:e).get(R.envMap||X),j=K&&K.mapping===_l?K.image.height:null,oe=x[R.type];R.precision!==null&&(m=i.getMaxPrecision(R.precision),m!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",m,"instead."));const fe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,he=fe!==void 0?fe.length:0;let Ie=0;q.morphAttributes.position!==void 0&&(Ie=1),q.morphAttributes.normal!==void 0&&(Ie=2),q.morphAttributes.color!==void 0&&(Ie=3);let ze,ue,Me,Q;if(oe){const Pt=vs[oe];ze=Pt.vertexShader,ue=Pt.fragmentShader}else ze=R.vertexShader,ue=R.fragmentShader,c.update(R),Me=c.getVertexShaderID(R),Q=c.getFragmentShaderID(R);const se=s.getRenderTarget(),y=s.state.buffers.depth.getReversed(),Fe=k.isInstancedMesh===!0,I=k.isBatchedMesh===!0,Xe=!!R.map,ge=!!R.matcap,M=!!K,V=!!R.aoMap,xe=!!R.lightMap,ae=!!R.bumpMap,Ne=!!R.normalMap,Ee=!!R.displacementMap,Qe=!!R.emissiveMap,re=!!R.metalnessMap,F=!!R.roughnessMap,D=R.anisotropy>0,Z=R.clearcoat>0,pe=R.dispersion>0,Ce=R.iridescence>0,we=R.sheen>0,qe=R.transmission>0,Ye=D&&!!R.anisotropyMap,de=Z&&!!R.clearcoatMap,We=Z&&!!R.clearcoatNormalMap,$=Z&&!!R.clearcoatRoughnessMap,_e=Ce&&!!R.iridescenceMap,W=Ce&&!!R.iridescenceThicknessMap,J=we&&!!R.sheenColorMap,ce=we&&!!R.sheenRoughnessMap,De=!!R.specularMap,Be=!!R.specularColorMap,Je=!!R.specularIntensityMap,Y=qe&&!!R.transmissionMap,ke=qe&&!!R.thicknessMap,ve=!!R.gradientMap,Te=!!R.alphaMap,Ze=R.alphaTest>0,et=!!R.alphaHash,dt=!!R.extensions;let yt=dr;R.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(yt=s.toneMapping);const Bt={shaderID:oe,shaderType:R.type,shaderName:R.name,vertexShader:ze,fragmentShader:ue,defines:R.defines,customVertexShaderID:Me,customFragmentShaderID:Q,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:m,batching:I,batchingColor:I&&k._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&k.instanceColor!==null,instancingMorph:Fe&&k.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:se===null?s.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:pi,alphaToCoverage:!!R.alphaToCoverage,map:Xe,matcap:ge,envMap:M,envMapMode:M&&K.mapping,envMapCubeUVHeight:j,aoMap:V,lightMap:xe,bumpMap:ae,normalMap:Ne,displacementMap:h&&Ee,emissiveMap:Qe,normalMapObjectSpace:Ne&&R.normalMapType===Cg,normalMapTangentSpace:Ne&&R.normalMapType===M0,metalnessMap:re,roughnessMap:F,anisotropy:D,anisotropyMap:Ye,clearcoat:Z,clearcoatMap:de,clearcoatNormalMap:We,clearcoatRoughnessMap:$,dispersion:pe,iridescence:Ce,iridescenceMap:_e,iridescenceThicknessMap:W,sheen:we,sheenColorMap:J,sheenRoughnessMap:ce,specularMap:De,specularColorMap:Be,specularIntensityMap:Je,transmission:qe,transmissionMap:Y,thicknessMap:ke,gradientMap:ve,opaque:R.transparent===!1&&R.blending===To&&R.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ze,alphaHash:et,combine:R.combine,mapUv:Xe&&b(R.map.channel),aoMapUv:V&&b(R.aoMap.channel),lightMapUv:xe&&b(R.lightMap.channel),bumpMapUv:ae&&b(R.bumpMap.channel),normalMapUv:Ne&&b(R.normalMap.channel),displacementMapUv:Ee&&b(R.displacementMap.channel),emissiveMapUv:Qe&&b(R.emissiveMap.channel),metalnessMapUv:re&&b(R.metalnessMap.channel),roughnessMapUv:F&&b(R.roughnessMap.channel),anisotropyMapUv:Ye&&b(R.anisotropyMap.channel),clearcoatMapUv:de&&b(R.clearcoatMap.channel),clearcoatNormalMapUv:We&&b(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&b(R.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&b(R.iridescenceMap.channel),iridescenceThicknessMapUv:W&&b(R.iridescenceThicknessMap.channel),sheenColorMapUv:J&&b(R.sheenColorMap.channel),sheenRoughnessMapUv:ce&&b(R.sheenRoughnessMap.channel),specularMapUv:De&&b(R.specularMap.channel),specularColorMapUv:Be&&b(R.specularColorMap.channel),specularIntensityMapUv:Je&&b(R.specularIntensityMap.channel),transmissionMapUv:Y&&b(R.transmissionMap.channel),thicknessMapUv:ke&&b(R.thicknessMap.channel),alphaMapUv:Te&&b(R.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ne||D),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(Xe||Te),fog:!!H,useFog:R.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:y,skinning:k.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Ie,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:R.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:yt,decodeVideoTexture:Xe&&R.map.isVideoTexture===!0&&Qt.getTransfer(R.map.colorSpace)===hn,decodeVideoTextureEmissive:Qe&&R.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(R.emissiveMap.colorSpace)===hn,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Ti,flipSided:R.side===hi,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:dt&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&R.extensions.multiDraw===!0||I)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function p(R){const A=[];if(R.shaderID?A.push(R.shaderID):(A.push(R.customVertexShaderID),A.push(R.customFragmentShaderID)),R.defines!==void 0)for(const z in R.defines)A.push(z),A.push(R.defines[z]);return R.isRawShaderMaterial===!1&&(S(A,R),_(A,R),A.push(s.outputColorSpace)),A.push(R.customProgramCacheKey),A.join()}function S(R,A){R.push(A.precision),R.push(A.outputColorSpace),R.push(A.envMapMode),R.push(A.envMapCubeUVHeight),R.push(A.mapUv),R.push(A.alphaMapUv),R.push(A.lightMapUv),R.push(A.aoMapUv),R.push(A.bumpMapUv),R.push(A.normalMapUv),R.push(A.displacementMapUv),R.push(A.emissiveMapUv),R.push(A.metalnessMapUv),R.push(A.roughnessMapUv),R.push(A.anisotropyMapUv),R.push(A.clearcoatMapUv),R.push(A.clearcoatNormalMapUv),R.push(A.clearcoatRoughnessMapUv),R.push(A.iridescenceMapUv),R.push(A.iridescenceThicknessMapUv),R.push(A.sheenColorMapUv),R.push(A.sheenRoughnessMapUv),R.push(A.specularMapUv),R.push(A.specularColorMapUv),R.push(A.specularIntensityMapUv),R.push(A.transmissionMapUv),R.push(A.thicknessMapUv),R.push(A.combine),R.push(A.fogExp2),R.push(A.sizeAttenuation),R.push(A.morphTargetsCount),R.push(A.morphAttributeCount),R.push(A.numDirLights),R.push(A.numPointLights),R.push(A.numSpotLights),R.push(A.numSpotLightMaps),R.push(A.numHemiLights),R.push(A.numRectAreaLights),R.push(A.numDirLightShadows),R.push(A.numPointLightShadows),R.push(A.numSpotLightShadows),R.push(A.numSpotLightShadowsWithMaps),R.push(A.numLightProbes),R.push(A.shadowMapType),R.push(A.toneMapping),R.push(A.numClippingPlanes),R.push(A.numClipIntersection),R.push(A.depthPacking)}function _(R,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),R.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reverseDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),R.push(a.mask)}function v(R){const A=x[R.type];let z;if(A){const N=vs[A];z=b1.clone(N.uniforms)}else z=R.uniforms;return z}function C(R,A){let z;for(let N=0,k=u.length;N<k;N++){const H=u[N];if(H.cacheKey===A){z=H,++z.usedTimes;break}}return z===void 0&&(z=new Z2(s,A,R,r),u.push(z)),z}function w(R){if(--R.usedTimes===0){const A=u.indexOf(R);u[A]=u[u.length-1],u.pop(),R.destroy()}}function T(R){c.remove(R)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:w,releaseShaderCache:T,programs:u,dispose:L}}function nb(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function ib(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Up(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Fp(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f,h,m,x,b,g){let p=s[e];return p===void 0?(p={id:f.id,object:f,geometry:h,material:m,groupOrder:x,renderOrder:f.renderOrder,z:b,group:g},s[e]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=m,p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=b,p.group=g),e++,p}function a(f,h,m,x,b,g){const p=o(f,h,m,x,b,g);m.transmission>0?n.push(p):m.transparent===!0?i.push(p):t.push(p)}function c(f,h,m,x,b,g){const p=o(f,h,m,x,b,g);m.transmission>0?n.unshift(p):m.transparent===!0?i.unshift(p):t.unshift(p)}function l(f,h){t.length>1&&t.sort(f||ib),n.length>1&&n.sort(h||Up),i.length>1&&i.sort(h||Up)}function u(){for(let f=e,h=s.length;f<h;f++){const m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function sb(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Fp,s.set(n,[o])):i>=r.length?(o=new Fp,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function rb(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new gt};break;case"SpotLight":t={position:new O,direction:new O,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new O,halfWidth:new O,halfHeight:new O};break}return s[e.id]=t,t}}}function ob(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let ab=0;function cb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function lb(s){const e=new rb,t=ob(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);const i=new O,r=new _t,o=new _t;function a(l){let u=0,f=0,h=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let m=0,x=0,b=0,g=0,p=0,S=0,_=0,v=0,C=0,w=0,T=0;l.sort(cb);for(let R=0,A=l.length;R<A;R++){const z=l[R],N=z.color,k=z.intensity,H=z.distance,q=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)u+=N.r*k,f+=N.g*k,h+=N.b*k;else if(z.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(z.sh.coefficients[X],k);T++}else if(z.isDirectionalLight){const X=e.get(z);if(X.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const K=z.shadow,j=t.get(z);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=z.shadow.matrix,S++}n.directional[m]=X,m++}else if(z.isSpotLight){const X=e.get(z);X.position.setFromMatrixPosition(z.matrixWorld),X.color.copy(N).multiplyScalar(k),X.distance=H,X.coneCos=Math.cos(z.angle),X.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),X.decay=z.decay,n.spot[b]=X;const K=z.shadow;if(z.map&&(n.spotLightMap[C]=z.map,C++,K.updateMatrices(z),z.castShadow&&w++),n.spotLightMatrix[b]=K.matrix,z.castShadow){const j=t.get(z);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,n.spotShadow[b]=j,n.spotShadowMap[b]=q,v++}b++}else if(z.isRectAreaLight){const X=e.get(z);X.color.copy(N).multiplyScalar(k),X.halfWidth.set(z.width*.5,0,0),X.halfHeight.set(0,z.height*.5,0),n.rectArea[g]=X,g++}else if(z.isPointLight){const X=e.get(z);if(X.color.copy(z.color).multiplyScalar(z.intensity),X.distance=z.distance,X.decay=z.decay,z.castShadow){const K=z.shadow,j=t.get(z);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,j.shadowCameraNear=K.camera.near,j.shadowCameraFar=K.camera.far,n.pointShadow[x]=j,n.pointShadowMap[x]=q,n.pointShadowMatrix[x]=z.shadow.matrix,_++}n.point[x]=X,x++}else if(z.isHemisphereLight){const X=e.get(z);X.skyColor.copy(z.color).multiplyScalar(k),X.groundColor.copy(z.groundColor).multiplyScalar(k),n.hemi[p]=X,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const L=n.hash;(L.directionalLength!==m||L.pointLength!==x||L.spotLength!==b||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==S||L.numPointShadows!==_||L.numSpotShadows!==v||L.numSpotMaps!==C||L.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=b,n.rectArea.length=g,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+C-w,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,L.directionalLength=m,L.pointLength=x,L.spotLength=b,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=S,L.numPointShadows=_,L.numSpotShadows=v,L.numSpotMaps=C,L.numLightProbes=T,n.version=ab++)}function c(l,u){let f=0,h=0,m=0,x=0,b=0;const g=u.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const _=l[p];if(_.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(_.isSpotLight){const v=n.spot[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),m++}else if(_.isRectAreaLight){const v=n.rectArea[x];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){const v=n.point[h];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),h++}else if(_.isHemisphereLight){const v=n.hemi[b];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),b++}}}return{setup:a,setupView:c,state:n}}function kp(s){const e=new lb(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ub(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new kp(s),e.set(i,[a])):r>=o.length?(a=new kp(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const fb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hb=`uniform sampler2D shadow_pass;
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
}`;function db(s,e,t){let n=new Ml;const i=new nt,r=new nt,o=new Kt,a=new fx({depthPacking:Rg}),c=new hx,l={},u=t.maxTextureSize,f={[ys]:hi,[hi]:ys,[Ti]:Ti},h=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:fb,fragmentShader:hb}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const x=new on;x.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new ut(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=a0;let p=this.type;this.render=function(w,T,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const R=s.getRenderTarget(),A=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),N=s.state;N.setBlending(hr),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const k=p!==Bs&&this.type===Bs,H=p===Bs&&this.type!==Bs;for(let q=0,X=w.length;q<X;q++){const K=w[q],j=K.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;i.copy(j.mapSize);const oe=j.getFrameExtents();if(i.multiply(oe),r.copy(j.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/oe.x),i.x=r.x*oe.x,j.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/oe.y),i.y=r.y*oe.y,j.mapSize.y=r.y)),j.map===null||k===!0||H===!0){const he=this.type!==Bs?{minFilter:di,magFilter:di}:{};j.map!==null&&j.map.dispose(),j.map=new gr(i.x,i.y,he),j.map.texture.name=K.name+".shadowMap",j.camera.updateProjectionMatrix()}s.setRenderTarget(j.map),s.clear();const fe=j.getViewportCount();for(let he=0;he<fe;he++){const Ie=j.getViewport(he);o.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),N.viewport(o),j.updateMatrices(K,he),n=j.getFrustum(),v(T,L,j.camera,K,this.type)}j.isPointLightShadow!==!0&&this.type===Bs&&S(j,L),j.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(R,A,z)};function S(w,T){const L=e.update(b);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new gr(i.x,i.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(T,null,L,h,b,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(T,null,L,m,b,null)}function _(w,T,L,R){let A=null;const z=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(z!==void 0)A=z;else if(A=L.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const N=A.uuid,k=T.uuid;let H=l[N];H===void 0&&(H={},l[N]=H);let q=H[k];q===void 0&&(q=A.clone(),H[k]=q,T.addEventListener("dispose",C)),A=q}if(A.visible=T.visible,A.wireframe=T.wireframe,R===Bs?A.side=T.shadowSide!==null?T.shadowSide:T.side:A.side=T.shadowSide!==null?T.shadowSide:f[T.side],A.alphaMap=T.alphaMap,A.alphaTest=T.alphaTest,A.map=T.map,A.clipShadows=T.clipShadows,A.clippingPlanes=T.clippingPlanes,A.clipIntersection=T.clipIntersection,A.displacementMap=T.displacementMap,A.displacementScale=T.displacementScale,A.displacementBias=T.displacementBias,A.wireframeLinewidth=T.wireframeLinewidth,A.linewidth=T.linewidth,L.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const N=s.properties.get(A);N.light=L}return A}function v(w,T,L,R,A){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===Bs)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);const k=e.update(w),H=w.material;if(Array.isArray(H)){const q=k.groups;for(let X=0,K=q.length;X<K;X++){const j=q[X],oe=H[j.materialIndex];if(oe&&oe.visible){const fe=_(w,oe,R,A);w.onBeforeShadow(s,w,T,L,k,fe,j),s.renderBufferDirect(L,null,k,fe,w,j),w.onAfterShadow(s,w,T,L,k,fe,j)}}}else if(H.visible){const q=_(w,H,R,A);w.onBeforeShadow(s,w,T,L,k,q,null),s.renderBufferDirect(L,null,k,q,w,null),w.onAfterShadow(s,w,T,L,k,q,null)}}const N=w.children;for(let k=0,H=N.length;k<H;k++)v(N[k],T,L,R,A)}function C(w){w.target.removeEventListener("dispose",C);for(const L in l){const R=l[L],A=w.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}const pb={[Zu]:Ju,[Qu]:nf,[ef]:sf,[Io]:tf,[Ju]:Zu,[nf]:Qu,[sf]:ef,[tf]:Io};function mb(s,e){function t(){let Y=!1;const ke=new Kt;let ve=null;const Te=new Kt(0,0,0,0);return{setMask:function(Ze){ve!==Ze&&!Y&&(s.colorMask(Ze,Ze,Ze,Ze),ve=Ze)},setLocked:function(Ze){Y=Ze},setClear:function(Ze,et,dt,yt,Bt){Bt===!0&&(Ze*=yt,et*=yt,dt*=yt),ke.set(Ze,et,dt,yt),Te.equals(ke)===!1&&(s.clearColor(Ze,et,dt,yt),Te.copy(ke))},reset:function(){Y=!1,ve=null,Te.set(-1,0,0,0)}}}function n(){let Y=!1,ke=!1,ve=null,Te=null,Ze=null;return{setReversed:function(et){if(ke!==et){const dt=e.get("EXT_clip_control");ke?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT);const yt=Ze;Ze=null,this.setClear(yt)}ke=et},getReversed:function(){return ke},setTest:function(et){et?se(s.DEPTH_TEST):y(s.DEPTH_TEST)},setMask:function(et){ve!==et&&!Y&&(s.depthMask(et),ve=et)},setFunc:function(et){if(ke&&(et=pb[et]),Te!==et){switch(et){case Zu:s.depthFunc(s.NEVER);break;case Ju:s.depthFunc(s.ALWAYS);break;case Qu:s.depthFunc(s.LESS);break;case Io:s.depthFunc(s.LEQUAL);break;case ef:s.depthFunc(s.EQUAL);break;case tf:s.depthFunc(s.GEQUAL);break;case nf:s.depthFunc(s.GREATER);break;case sf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Te=et}},setLocked:function(et){Y=et},setClear:function(et){Ze!==et&&(ke&&(et=1-et),s.clearDepth(et),Ze=et)},reset:function(){Y=!1,ve=null,Te=null,Ze=null,ke=!1}}}function i(){let Y=!1,ke=null,ve=null,Te=null,Ze=null,et=null,dt=null,yt=null,Bt=null;return{setTest:function(Pt){Y||(Pt?se(s.STENCIL_TEST):y(s.STENCIL_TEST))},setMask:function(Pt){ke!==Pt&&!Y&&(s.stencilMask(Pt),ke=Pt)},setFunc:function(Pt,wt,Xt){(ve!==Pt||Te!==wt||Ze!==Xt)&&(s.stencilFunc(Pt,wt,Xt),ve=Pt,Te=wt,Ze=Xt)},setOp:function(Pt,wt,Xt){(et!==Pt||dt!==wt||yt!==Xt)&&(s.stencilOp(Pt,wt,Xt),et=Pt,dt=wt,yt=Xt)},setLocked:function(Pt){Y=Pt},setClear:function(Pt){Bt!==Pt&&(s.clearStencil(Pt),Bt=Pt)},reset:function(){Y=!1,ke=null,ve=null,Te=null,Ze=null,et=null,dt=null,yt=null,Bt=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,m=[],x=null,b=!1,g=null,p=null,S=null,_=null,v=null,C=null,w=null,T=new gt(0,0,0),L=0,R=!1,A=null,z=null,N=null,k=null,H=null;const q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,K=0;const j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(j)[1]),X=K>=1):j.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),X=K>=2);let oe=null,fe={};const he=s.getParameter(s.SCISSOR_BOX),Ie=s.getParameter(s.VIEWPORT),ze=new Kt().fromArray(he),ue=new Kt().fromArray(Ie);function Me(Y,ke,ve,Te){const Ze=new Uint8Array(4),et=s.createTexture();s.bindTexture(Y,et),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let dt=0;dt<ve;dt++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(ke,0,s.RGBA,1,1,Te,0,s.RGBA,s.UNSIGNED_BYTE,Ze):s.texImage2D(ke+dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ze);return et}const Q={};Q[s.TEXTURE_2D]=Me(s.TEXTURE_2D,s.TEXTURE_2D,1),Q[s.TEXTURE_CUBE_MAP]=Me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[s.TEXTURE_2D_ARRAY]=Me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Q[s.TEXTURE_3D]=Me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(s.DEPTH_TEST),o.setFunc(Io),ae(!1),Ne(pd),se(s.CULL_FACE),V(hr);function se(Y){u[Y]!==!0&&(s.enable(Y),u[Y]=!0)}function y(Y){u[Y]!==!1&&(s.disable(Y),u[Y]=!1)}function Fe(Y,ke){return f[Y]!==ke?(s.bindFramebuffer(Y,ke),f[Y]=ke,Y===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=ke),Y===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=ke),!0):!1}function I(Y,ke){let ve=m,Te=!1;if(Y){ve=h.get(ke),ve===void 0&&(ve=[],h.set(ke,ve));const Ze=Y.textures;if(ve.length!==Ze.length||ve[0]!==s.COLOR_ATTACHMENT0){for(let et=0,dt=Ze.length;et<dt;et++)ve[et]=s.COLOR_ATTACHMENT0+et;ve.length=Ze.length,Te=!0}}else ve[0]!==s.BACK&&(ve[0]=s.BACK,Te=!0);Te&&s.drawBuffers(ve)}function Xe(Y){return x!==Y?(s.useProgram(Y),x=Y,!0):!1}const ge={[Rr]:s.FUNC_ADD,[Jm]:s.FUNC_SUBTRACT,[Qm]:s.FUNC_REVERSE_SUBTRACT};ge[eg]=s.MIN,ge[tg]=s.MAX;const M={[ng]:s.ZERO,[ig]:s.ONE,[sg]:s.SRC_COLOR,[$u]:s.SRC_ALPHA,[ug]:s.SRC_ALPHA_SATURATE,[cg]:s.DST_COLOR,[og]:s.DST_ALPHA,[rg]:s.ONE_MINUS_SRC_COLOR,[Ku]:s.ONE_MINUS_SRC_ALPHA,[lg]:s.ONE_MINUS_DST_COLOR,[ag]:s.ONE_MINUS_DST_ALPHA,[fg]:s.CONSTANT_COLOR,[hg]:s.ONE_MINUS_CONSTANT_COLOR,[dg]:s.CONSTANT_ALPHA,[pg]:s.ONE_MINUS_CONSTANT_ALPHA};function V(Y,ke,ve,Te,Ze,et,dt,yt,Bt,Pt){if(Y===hr){b===!0&&(y(s.BLEND),b=!1);return}if(b===!1&&(se(s.BLEND),b=!0),Y!==Zm){if(Y!==g||Pt!==R){if((p!==Rr||v!==Rr)&&(s.blendEquation(s.FUNC_ADD),p=Rr,v=Rr),Pt)switch(Y){case To:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oa:s.blendFunc(s.ONE,s.ONE);break;case md:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gd:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case To:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oa:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case md:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gd:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}S=null,_=null,C=null,w=null,T.set(0,0,0),L=0,g=Y,R=Pt}return}Ze=Ze||ke,et=et||ve,dt=dt||Te,(ke!==p||Ze!==v)&&(s.blendEquationSeparate(ge[ke],ge[Ze]),p=ke,v=Ze),(ve!==S||Te!==_||et!==C||dt!==w)&&(s.blendFuncSeparate(M[ve],M[Te],M[et],M[dt]),S=ve,_=Te,C=et,w=dt),(yt.equals(T)===!1||Bt!==L)&&(s.blendColor(yt.r,yt.g,yt.b,Bt),T.copy(yt),L=Bt),g=Y,R=!1}function xe(Y,ke){Y.side===Ti?y(s.CULL_FACE):se(s.CULL_FACE);let ve=Y.side===hi;ke&&(ve=!ve),ae(ve),Y.blending===To&&Y.transparent===!1?V(hr):V(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);const Te=Y.stencilWrite;a.setTest(Te),Te&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Qe(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?se(s.SAMPLE_ALPHA_TO_COVERAGE):y(s.SAMPLE_ALPHA_TO_COVERAGE)}function ae(Y){A!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),A=Y)}function Ne(Y){Y!==$m?(se(s.CULL_FACE),Y!==z&&(Y===pd?s.cullFace(s.BACK):Y===Km?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):y(s.CULL_FACE),z=Y}function Ee(Y){Y!==N&&(X&&s.lineWidth(Y),N=Y)}function Qe(Y,ke,ve){Y?(se(s.POLYGON_OFFSET_FILL),(k!==ke||H!==ve)&&(s.polygonOffset(ke,ve),k=ke,H=ve)):y(s.POLYGON_OFFSET_FILL)}function re(Y){Y?se(s.SCISSOR_TEST):y(s.SCISSOR_TEST)}function F(Y){Y===void 0&&(Y=s.TEXTURE0+q-1),oe!==Y&&(s.activeTexture(Y),oe=Y)}function D(Y,ke,ve){ve===void 0&&(oe===null?ve=s.TEXTURE0+q-1:ve=oe);let Te=fe[ve];Te===void 0&&(Te={type:void 0,texture:void 0},fe[ve]=Te),(Te.type!==Y||Te.texture!==ke)&&(oe!==ve&&(s.activeTexture(ve),oe=ve),s.bindTexture(Y,ke||Q[Y]),Te.type=Y,Te.texture=ke)}function Z(){const Y=fe[oe];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function pe(){try{s.compressedTexImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ce(){try{s.compressedTexImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function we(){try{s.texSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function qe(){try{s.texSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ye(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function de(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function We(){try{s.texStorage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function $(){try{s.texStorage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _e(){try{s.texImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function W(){try{s.texImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function J(Y){ze.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),ze.copy(Y))}function ce(Y){ue.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),ue.copy(Y))}function De(Y,ke){let ve=l.get(ke);ve===void 0&&(ve=new WeakMap,l.set(ke,ve));let Te=ve.get(Y);Te===void 0&&(Te=s.getUniformBlockIndex(ke,Y.name),ve.set(Y,Te))}function Be(Y,ke){const Te=l.get(ke).get(Y);c.get(ke)!==Te&&(s.uniformBlockBinding(ke,Te,Y.__bindingPointIndex),c.set(ke,Te))}function Je(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},oe=null,fe={},f={},h=new WeakMap,m=[],x=null,b=!1,g=null,p=null,S=null,_=null,v=null,C=null,w=null,T=new gt(0,0,0),L=0,R=!1,A=null,z=null,N=null,k=null,H=null,ze.set(0,0,s.canvas.width,s.canvas.height),ue.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:y,bindFramebuffer:Fe,drawBuffers:I,useProgram:Xe,setBlending:V,setMaterial:xe,setFlipSided:ae,setCullFace:Ne,setLineWidth:Ee,setPolygonOffset:Qe,setScissorTest:re,activeTexture:F,bindTexture:D,unbindTexture:Z,compressedTexImage2D:pe,compressedTexImage3D:Ce,texImage2D:_e,texImage3D:W,updateUBOMapping:De,uniformBlockBinding:Be,texStorage2D:We,texStorage3D:$,texSubImage2D:we,texSubImage3D:qe,compressedTexSubImage2D:Ye,compressedTexSubImage3D:de,scissor:J,viewport:ce,reset:Je}}function gb(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new nt,u=new WeakMap;let f;const h=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(F,D){return m?new OffscreenCanvas(F,D):Ga("canvas")}function b(F,D,Z){let pe=1;const Ce=re(F);if((Ce.width>Z||Ce.height>Z)&&(pe=Z/Math.max(Ce.width,Ce.height)),pe<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const we=Math.floor(pe*Ce.width),qe=Math.floor(pe*Ce.height);f===void 0&&(f=x(we,qe));const Ye=D?x(we,qe):f;return Ye.width=we,Ye.height=qe,Ye.getContext("2d").drawImage(F,0,0,we,qe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ce.width+"x"+Ce.height+") to ("+we+"x"+qe+")."),Ye}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ce.width+"x"+Ce.height+")."),F;return F}function g(F){return F.generateMipmaps}function p(F){s.generateMipmap(F)}function S(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(F,D,Z,pe,Ce=!1){if(F!==null){if(s[F]!==void 0)return s[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let we=D;if(D===s.RED&&(Z===s.FLOAT&&(we=s.R32F),Z===s.HALF_FLOAT&&(we=s.R16F),Z===s.UNSIGNED_BYTE&&(we=s.R8)),D===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(we=s.R8UI),Z===s.UNSIGNED_SHORT&&(we=s.R16UI),Z===s.UNSIGNED_INT&&(we=s.R32UI),Z===s.BYTE&&(we=s.R8I),Z===s.SHORT&&(we=s.R16I),Z===s.INT&&(we=s.R32I)),D===s.RG&&(Z===s.FLOAT&&(we=s.RG32F),Z===s.HALF_FLOAT&&(we=s.RG16F),Z===s.UNSIGNED_BYTE&&(we=s.RG8)),D===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(we=s.RG8UI),Z===s.UNSIGNED_SHORT&&(we=s.RG16UI),Z===s.UNSIGNED_INT&&(we=s.RG32UI),Z===s.BYTE&&(we=s.RG8I),Z===s.SHORT&&(we=s.RG16I),Z===s.INT&&(we=s.RG32I)),D===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(we=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(we=s.RGB16UI),Z===s.UNSIGNED_INT&&(we=s.RGB32UI),Z===s.BYTE&&(we=s.RGB8I),Z===s.SHORT&&(we=s.RGB16I),Z===s.INT&&(we=s.RGB32I)),D===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(we=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(we=s.RGBA16UI),Z===s.UNSIGNED_INT&&(we=s.RGBA32UI),Z===s.BYTE&&(we=s.RGBA8I),Z===s.SHORT&&(we=s.RGBA16I),Z===s.INT&&(we=s.RGBA32I)),D===s.RGB&&Z===s.UNSIGNED_INT_5_9_9_9_REV&&(we=s.RGB9_E5),D===s.RGBA){const qe=Ce?gl:Qt.getTransfer(pe);Z===s.FLOAT&&(we=s.RGBA32F),Z===s.HALF_FLOAT&&(we=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(we=qe===hn?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT_4_4_4_4&&(we=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(we=s.RGB5_A1)}return(we===s.R16F||we===s.R32F||we===s.RG16F||we===s.RG32F||we===s.RGBA16F||we===s.RGBA32F)&&e.get("EXT_color_buffer_float"),we}function v(F,D){let Z;return F?D===null||D===Dr||D===Uo?Z=s.DEPTH24_STENCIL8:D===es?Z=s.DEPTH32F_STENCIL8:D===Ba&&(Z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===Dr||D===Uo?Z=s.DEPTH_COMPONENT24:D===es?Z=s.DEPTH_COMPONENT32F:D===Ba&&(Z=s.DEPTH_COMPONENT16),Z}function C(F,D){return g(F)===!0||F.isFramebufferTexture&&F.minFilter!==di&&F.minFilter!==vi?Math.log2(Math.max(D.width,D.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?D.mipmaps.length:1}function w(F){const D=F.target;D.removeEventListener("dispose",w),L(D),D.isVideoTexture&&u.delete(D)}function T(F){const D=F.target;D.removeEventListener("dispose",T),A(D)}function L(F){const D=n.get(F);if(D.__webglInit===void 0)return;const Z=F.source,pe=h.get(Z);if(pe){const Ce=pe[D.__cacheKey];Ce.usedTimes--,Ce.usedTimes===0&&R(F),Object.keys(pe).length===0&&h.delete(Z)}n.remove(F)}function R(F){const D=n.get(F);s.deleteTexture(D.__webglTexture);const Z=F.source,pe=h.get(Z);delete pe[D.__cacheKey],o.memory.textures--}function A(F){const D=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(D.__webglFramebuffer[pe]))for(let Ce=0;Ce<D.__webglFramebuffer[pe].length;Ce++)s.deleteFramebuffer(D.__webglFramebuffer[pe][Ce]);else s.deleteFramebuffer(D.__webglFramebuffer[pe]);D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer[pe])}else{if(Array.isArray(D.__webglFramebuffer))for(let pe=0;pe<D.__webglFramebuffer.length;pe++)s.deleteFramebuffer(D.__webglFramebuffer[pe]);else s.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&s.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let pe=0;pe<D.__webglColorRenderbuffer.length;pe++)D.__webglColorRenderbuffer[pe]&&s.deleteRenderbuffer(D.__webglColorRenderbuffer[pe]);D.__webglDepthRenderbuffer&&s.deleteRenderbuffer(D.__webglDepthRenderbuffer)}const Z=F.textures;for(let pe=0,Ce=Z.length;pe<Ce;pe++){const we=n.get(Z[pe]);we.__webglTexture&&(s.deleteTexture(we.__webglTexture),o.memory.textures--),n.remove(Z[pe])}n.remove(F)}let z=0;function N(){z=0}function k(){const F=z;return F>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+i.maxTextures),z+=1,F}function H(F){const D=[];return D.push(F.wrapS),D.push(F.wrapT),D.push(F.wrapR||0),D.push(F.magFilter),D.push(F.minFilter),D.push(F.anisotropy),D.push(F.internalFormat),D.push(F.format),D.push(F.type),D.push(F.generateMipmaps),D.push(F.premultiplyAlpha),D.push(F.flipY),D.push(F.unpackAlignment),D.push(F.colorSpace),D.join()}function q(F,D){const Z=n.get(F);if(F.isVideoTexture&&Ee(F),F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){const pe=F.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(Z,F,D);return}}t.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+D)}function X(F,D){const Z=n.get(F);if(F.version>0&&Z.__version!==F.version){ue(Z,F,D);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+D)}function K(F,D){const Z=n.get(F);if(F.version>0&&Z.__version!==F.version){ue(Z,F,D);return}t.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+D)}function j(F,D){const Z=n.get(F);if(F.version>0&&Z.__version!==F.version){Me(Z,F,D);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+D)}const oe={[_s]:s.REPEAT,[ur]:s.CLAMP_TO_EDGE,[ml]:s.MIRRORED_REPEAT},fe={[di]:s.NEAREST,[f0]:s.NEAREST_MIPMAP_NEAREST,[Pa]:s.NEAREST_MIPMAP_LINEAR,[vi]:s.LINEAR,[ol]:s.LINEAR_MIPMAP_NEAREST,[Vs]:s.LINEAR_MIPMAP_LINEAR},he={[Pg]:s.NEVER,[Fg]:s.ALWAYS,[Lg]:s.LESS,[w0]:s.LEQUAL,[Ig]:s.EQUAL,[Ug]:s.GEQUAL,[Dg]:s.GREATER,[Ng]:s.NOTEQUAL};function Ie(F,D){if(D.type===es&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===vi||D.magFilter===ol||D.magFilter===Pa||D.magFilter===Vs||D.minFilter===vi||D.minFilter===ol||D.minFilter===Pa||D.minFilter===Vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(F,s.TEXTURE_WRAP_S,oe[D.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,oe[D.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,oe[D.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,fe[D.magFilter]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,fe[D.minFilter]),D.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,he[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===di||D.minFilter!==Pa&&D.minFilter!==Vs||D.type===es&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(F,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,i.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function ze(F,D){let Z=!1;F.__webglInit===void 0&&(F.__webglInit=!0,D.addEventListener("dispose",w));const pe=D.source;let Ce=h.get(pe);Ce===void 0&&(Ce={},h.set(pe,Ce));const we=H(D);if(we!==F.__cacheKey){Ce[we]===void 0&&(Ce[we]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),Ce[we].usedTimes++;const qe=Ce[F.__cacheKey];qe!==void 0&&(Ce[F.__cacheKey].usedTimes--,qe.usedTimes===0&&R(D)),F.__cacheKey=we,F.__webglTexture=Ce[we].texture}return Z}function ue(F,D,Z){let pe=s.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(pe=s.TEXTURE_2D_ARRAY),D.isData3DTexture&&(pe=s.TEXTURE_3D);const Ce=ze(F,D),we=D.source;t.bindTexture(pe,F.__webglTexture,s.TEXTURE0+Z);const qe=n.get(we);if(we.version!==qe.__version||Ce===!0){t.activeTexture(s.TEXTURE0+Z);const Ye=Qt.getPrimaries(Qt.workingColorSpace),de=D.colorSpace===lr?null:Qt.getPrimaries(D.colorSpace),We=D.colorSpace===lr||Ye===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let $=b(D.image,!1,i.maxTextureSize);$=Qe(D,$);const _e=r.convert(D.format,D.colorSpace),W=r.convert(D.type);let J=_(D.internalFormat,_e,W,D.colorSpace,D.isVideoTexture);Ie(pe,D);let ce;const De=D.mipmaps,Be=D.isVideoTexture!==!0,Je=qe.__version===void 0||Ce===!0,Y=we.dataReady,ke=C(D,$);if(D.isDepthTexture)J=v(D.format===Fo,D.type),Je&&(Be?t.texStorage2D(s.TEXTURE_2D,1,J,$.width,$.height):t.texImage2D(s.TEXTURE_2D,0,J,$.width,$.height,0,_e,W,null));else if(D.isDataTexture)if(De.length>0){Be&&Je&&t.texStorage2D(s.TEXTURE_2D,ke,J,De[0].width,De[0].height);for(let ve=0,Te=De.length;ve<Te;ve++)ce=De[ve],Be?Y&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,ce.width,ce.height,_e,W,ce.data):t.texImage2D(s.TEXTURE_2D,ve,J,ce.width,ce.height,0,_e,W,ce.data);D.generateMipmaps=!1}else Be?(Je&&t.texStorage2D(s.TEXTURE_2D,ke,J,$.width,$.height),Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,$.width,$.height,_e,W,$.data)):t.texImage2D(s.TEXTURE_2D,0,J,$.width,$.height,0,_e,W,$.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Be&&Je&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ke,J,De[0].width,De[0].height,$.depth);for(let ve=0,Te=De.length;ve<Te;ve++)if(ce=De[ve],D.format!==Fi)if(_e!==null)if(Be){if(Y)if(D.layerUpdates.size>0){const Ze=dp(ce.width,ce.height,D.format,D.type);for(const et of D.layerUpdates){const dt=ce.data.subarray(et*Ze/ce.data.BYTES_PER_ELEMENT,(et+1)*Ze/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,et,ce.width,ce.height,1,_e,dt)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,ce.width,ce.height,$.depth,_e,ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ve,J,ce.width,ce.height,$.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?Y&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,ce.width,ce.height,$.depth,_e,W,ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ve,J,ce.width,ce.height,$.depth,0,_e,W,ce.data)}else{Be&&Je&&t.texStorage2D(s.TEXTURE_2D,ke,J,De[0].width,De[0].height);for(let ve=0,Te=De.length;ve<Te;ve++)ce=De[ve],D.format!==Fi?_e!==null?Be?Y&&t.compressedTexSubImage2D(s.TEXTURE_2D,ve,0,0,ce.width,ce.height,_e,ce.data):t.compressedTexImage2D(s.TEXTURE_2D,ve,J,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?Y&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,ce.width,ce.height,_e,W,ce.data):t.texImage2D(s.TEXTURE_2D,ve,J,ce.width,ce.height,0,_e,W,ce.data)}else if(D.isDataArrayTexture)if(Be){if(Je&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ke,J,$.width,$.height,$.depth),Y)if(D.layerUpdates.size>0){const ve=dp($.width,$.height,D.format,D.type);for(const Te of D.layerUpdates){const Ze=$.data.subarray(Te*ve/$.data.BYTES_PER_ELEMENT,(Te+1)*ve/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Te,$.width,$.height,1,_e,W,Ze)}D.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,_e,W,$.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,J,$.width,$.height,$.depth,0,_e,W,$.data);else if(D.isData3DTexture)Be?(Je&&t.texStorage3D(s.TEXTURE_3D,ke,J,$.width,$.height,$.depth),Y&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,_e,W,$.data)):t.texImage3D(s.TEXTURE_3D,0,J,$.width,$.height,$.depth,0,_e,W,$.data);else if(D.isFramebufferTexture){if(Je)if(Be)t.texStorage2D(s.TEXTURE_2D,ke,J,$.width,$.height);else{let ve=$.width,Te=$.height;for(let Ze=0;Ze<ke;Ze++)t.texImage2D(s.TEXTURE_2D,Ze,J,ve,Te,0,_e,W,null),ve>>=1,Te>>=1}}else if(De.length>0){if(Be&&Je){const ve=re(De[0]);t.texStorage2D(s.TEXTURE_2D,ke,J,ve.width,ve.height)}for(let ve=0,Te=De.length;ve<Te;ve++)ce=De[ve],Be?Y&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,_e,W,ce):t.texImage2D(s.TEXTURE_2D,ve,J,_e,W,ce);D.generateMipmaps=!1}else if(Be){if(Je){const ve=re($);t.texStorage2D(s.TEXTURE_2D,ke,J,ve.width,ve.height)}Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,_e,W,$)}else t.texImage2D(s.TEXTURE_2D,0,J,_e,W,$);g(D)&&p(pe),qe.__version=we.version,D.onUpdate&&D.onUpdate(D)}F.__version=D.version}function Me(F,D,Z){if(D.image.length!==6)return;const pe=ze(F,D),Ce=D.source;t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+Z);const we=n.get(Ce);if(Ce.version!==we.__version||pe===!0){t.activeTexture(s.TEXTURE0+Z);const qe=Qt.getPrimaries(Qt.workingColorSpace),Ye=D.colorSpace===lr?null:Qt.getPrimaries(D.colorSpace),de=D.colorSpace===lr||qe===Ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const We=D.isCompressedTexture||D.image[0].isCompressedTexture,$=D.image[0]&&D.image[0].isDataTexture,_e=[];for(let Te=0;Te<6;Te++)!We&&!$?_e[Te]=b(D.image[Te],!0,i.maxCubemapSize):_e[Te]=$?D.image[Te].image:D.image[Te],_e[Te]=Qe(D,_e[Te]);const W=_e[0],J=r.convert(D.format,D.colorSpace),ce=r.convert(D.type),De=_(D.internalFormat,J,ce,D.colorSpace),Be=D.isVideoTexture!==!0,Je=we.__version===void 0||pe===!0,Y=Ce.dataReady;let ke=C(D,W);Ie(s.TEXTURE_CUBE_MAP,D);let ve;if(We){Be&&Je&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ke,De,W.width,W.height);for(let Te=0;Te<6;Te++){ve=_e[Te].mipmaps;for(let Ze=0;Ze<ve.length;Ze++){const et=ve[Ze];D.format!==Fi?J!==null?Be?Y&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,0,0,et.width,et.height,J,et.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,De,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,0,0,et.width,et.height,J,ce,et.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,De,et.width,et.height,0,J,ce,et.data)}}}else{if(ve=D.mipmaps,Be&&Je){ve.length>0&&ke++;const Te=re(_e[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ke,De,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if($){Be?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,_e[Te].width,_e[Te].height,J,ce,_e[Te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,De,_e[Te].width,_e[Te].height,0,J,ce,_e[Te].data);for(let Ze=0;Ze<ve.length;Ze++){const dt=ve[Ze].image[Te].image;Be?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,0,0,dt.width,dt.height,J,ce,dt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,De,dt.width,dt.height,0,J,ce,dt.data)}}else{Be?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,J,ce,_e[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,De,J,ce,_e[Te]);for(let Ze=0;Ze<ve.length;Ze++){const et=ve[Ze];Be?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,0,0,J,ce,et.image[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,De,J,ce,et.image[Te])}}}g(D)&&p(s.TEXTURE_CUBE_MAP),we.__version=Ce.version,D.onUpdate&&D.onUpdate(D)}F.__version=D.version}function Q(F,D,Z,pe,Ce,we){const qe=r.convert(Z.format,Z.colorSpace),Ye=r.convert(Z.type),de=_(Z.internalFormat,qe,Ye,Z.colorSpace),We=n.get(D),$=n.get(Z);if($.__renderTarget=D,!We.__hasExternalTextures){const _e=Math.max(1,D.width>>we),W=Math.max(1,D.height>>we);Ce===s.TEXTURE_3D||Ce===s.TEXTURE_2D_ARRAY?t.texImage3D(Ce,we,de,_e,W,D.depth,0,qe,Ye,null):t.texImage2D(Ce,we,de,_e,W,0,qe,Ye,null)}t.bindFramebuffer(s.FRAMEBUFFER,F),Ne(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,Ce,$.__webglTexture,0,ae(D)):(Ce===s.TEXTURE_2D||Ce>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Ce<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pe,Ce,$.__webglTexture,we),t.bindFramebuffer(s.FRAMEBUFFER,null)}function se(F,D,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,F),D.depthBuffer){const pe=D.depthTexture,Ce=pe&&pe.isDepthTexture?pe.type:null,we=v(D.stencilBuffer,Ce),qe=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ye=ae(D);Ne(D)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ye,we,D.width,D.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ye,we,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,we,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,qe,s.RENDERBUFFER,F)}else{const pe=D.textures;for(let Ce=0;Ce<pe.length;Ce++){const we=pe[Ce],qe=r.convert(we.format,we.colorSpace),Ye=r.convert(we.type),de=_(we.internalFormat,qe,Ye,we.colorSpace),We=ae(D);Z&&Ne(D)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,We,de,D.width,D.height):Ne(D)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,We,de,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,de,D.width,D.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function y(F,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,F),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pe=n.get(D.depthTexture);pe.__renderTarget=D,(!pe.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),q(D.depthTexture,0);const Ce=pe.__webglTexture,we=ae(D);if(D.depthTexture.format===Ao)Ne(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ce,0,we):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ce,0);else if(D.depthTexture.format===Fo)Ne(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ce,0,we):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ce,0);else throw new Error("Unknown depthTexture format")}function Fe(F){const D=n.get(F),Z=F.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==F.depthTexture){const pe=F.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),pe){const Ce=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,pe.removeEventListener("dispose",Ce)};pe.addEventListener("dispose",Ce),D.__depthDisposeCallback=Ce}D.__boundDepthTexture=pe}if(F.depthTexture&&!D.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");y(D.__webglFramebuffer,F)}else if(Z){D.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer[pe]),D.__webglDepthbuffer[pe]===void 0)D.__webglDepthbuffer[pe]=s.createRenderbuffer(),se(D.__webglDepthbuffer[pe],F,!1);else{const Ce=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=D.__webglDepthbuffer[pe];s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ce,s.RENDERBUFFER,we)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=s.createRenderbuffer(),se(D.__webglDepthbuffer,F,!1);else{const pe=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=D.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,Ce)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function I(F,D,Z){const pe=n.get(F);D!==void 0&&Q(pe.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&Fe(F)}function Xe(F){const D=F.texture,Z=n.get(F),pe=n.get(D);F.addEventListener("dispose",T);const Ce=F.textures,we=F.isWebGLCubeRenderTarget===!0,qe=Ce.length>1;if(qe||(pe.__webglTexture===void 0&&(pe.__webglTexture=s.createTexture()),pe.__version=D.version,o.memory.textures++),we){Z.__webglFramebuffer=[];for(let Ye=0;Ye<6;Ye++)if(D.mipmaps&&D.mipmaps.length>0){Z.__webglFramebuffer[Ye]=[];for(let de=0;de<D.mipmaps.length;de++)Z.__webglFramebuffer[Ye][de]=s.createFramebuffer()}else Z.__webglFramebuffer[Ye]=s.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Ye=0;Ye<D.mipmaps.length;Ye++)Z.__webglFramebuffer[Ye]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(qe)for(let Ye=0,de=Ce.length;Ye<de;Ye++){const We=n.get(Ce[Ye]);We.__webglTexture===void 0&&(We.__webglTexture=s.createTexture(),o.memory.textures++)}if(F.samples>0&&Ne(F)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Ye=0;Ye<Ce.length;Ye++){const de=Ce[Ye];Z.__webglColorRenderbuffer[Ye]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[Ye]);const We=r.convert(de.format,de.colorSpace),$=r.convert(de.type),_e=_(de.internalFormat,We,$,de.colorSpace,F.isXRRenderTarget===!0),W=ae(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,W,_e,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ye,s.RENDERBUFFER,Z.__webglColorRenderbuffer[Ye])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),se(Z.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(we){t.bindTexture(s.TEXTURE_CUBE_MAP,pe.__webglTexture),Ie(s.TEXTURE_CUBE_MAP,D);for(let Ye=0;Ye<6;Ye++)if(D.mipmaps&&D.mipmaps.length>0)for(let de=0;de<D.mipmaps.length;de++)Q(Z.__webglFramebuffer[Ye][de],F,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,de);else Q(Z.__webglFramebuffer[Ye],F,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0);g(D)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(qe){for(let Ye=0,de=Ce.length;Ye<de;Ye++){const We=Ce[Ye],$=n.get(We);t.bindTexture(s.TEXTURE_2D,$.__webglTexture),Ie(s.TEXTURE_2D,We),Q(Z.__webglFramebuffer,F,We,s.COLOR_ATTACHMENT0+Ye,s.TEXTURE_2D,0),g(We)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let Ye=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Ye=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ye,pe.__webglTexture),Ie(Ye,D),D.mipmaps&&D.mipmaps.length>0)for(let de=0;de<D.mipmaps.length;de++)Q(Z.__webglFramebuffer[de],F,D,s.COLOR_ATTACHMENT0,Ye,de);else Q(Z.__webglFramebuffer,F,D,s.COLOR_ATTACHMENT0,Ye,0);g(D)&&p(Ye),t.unbindTexture()}F.depthBuffer&&Fe(F)}function ge(F){const D=F.textures;for(let Z=0,pe=D.length;Z<pe;Z++){const Ce=D[Z];if(g(Ce)){const we=S(F),qe=n.get(Ce).__webglTexture;t.bindTexture(we,qe),p(we),t.unbindTexture()}}}const M=[],V=[];function xe(F){if(F.samples>0){if(Ne(F)===!1){const D=F.textures,Z=F.width,pe=F.height;let Ce=s.COLOR_BUFFER_BIT;const we=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,qe=n.get(F),Ye=D.length>1;if(Ye)for(let de=0;de<D.length;de++)t.bindFramebuffer(s.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,qe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,qe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let de=0;de<D.length;de++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Ce|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Ce|=s.STENCIL_BUFFER_BIT)),Ye){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,qe.__webglColorRenderbuffer[de]);const We=n.get(D[de]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,We,0)}s.blitFramebuffer(0,0,Z,pe,0,0,Z,pe,Ce,s.NEAREST),c===!0&&(M.length=0,V.length=0,M.push(s.COLOR_ATTACHMENT0+de),F.depthBuffer&&F.resolveDepthBuffer===!1&&(M.push(we),V.push(we),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,V)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,M))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ye)for(let de=0;de<D.length;de++){t.bindFramebuffer(s.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,qe.__webglColorRenderbuffer[de]);const We=n.get(D[de]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,qe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,We,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,qe.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){const D=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[D])}}}function ae(F){return Math.min(i.maxSamples,F.samples)}function Ne(F){const D=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Ee(F){const D=o.render.frame;u.get(F)!==D&&(u.set(F,D),F.update())}function Qe(F,D){const Z=F.colorSpace,pe=F.format,Ce=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Z!==pi&&Z!==lr&&(Qt.getTransfer(Z)===hn?(pe!==Fi||Ce!==bs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),D}function re(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=X,this.setTexture3D=K,this.setTextureCube=j,this.rebindTextures=I,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=Ne}function xb(s,e){function t(n,i=lr){let r;const o=Qt.getTransfer(i);if(n===bs)return s.UNSIGNED_BYTE;if(n===Jf)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Qf)return s.UNSIGNED_SHORT_5_5_5_1;if(n===p0)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===h0)return s.BYTE;if(n===d0)return s.SHORT;if(n===Ba)return s.UNSIGNED_SHORT;if(n===Zf)return s.INT;if(n===Dr)return s.UNSIGNED_INT;if(n===es)return s.FLOAT;if(n===Go)return s.HALF_FLOAT;if(n===m0)return s.ALPHA;if(n===g0)return s.RGB;if(n===Fi)return s.RGBA;if(n===x0)return s.LUMINANCE;if(n===v0)return s.LUMINANCE_ALPHA;if(n===Ao)return s.DEPTH_COMPONENT;if(n===Fo)return s.DEPTH_STENCIL;if(n===bl)return s.RED;if(n===eh)return s.RED_INTEGER;if(n===y0)return s.RG;if(n===th)return s.RG_INTEGER;if(n===nh)return s.RGBA_INTEGER;if(n===al||n===cl||n===ll||n===ul)if(o===hn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===al)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===al)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ul)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cf||n===lf||n===uf||n===ff)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ff)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hf||n===df||n===pf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hf||n===df)return o===hn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===mf||n===gf||n===xf||n===vf||n===yf||n===_f||n===bf||n===Mf||n===wf||n===Sf||n===Ef||n===Tf||n===Af||n===Rf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_f)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ef)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Af)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rf)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fl||n===Cf||n===Pf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fl)return o===hn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_0||n===Lf||n===If||n===Df)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===If)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Df)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Uo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const vb={type:"move"};class zu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const b of e.hand.values()){const g=t.getJointPose(b,n),p=this._getHandJoint(l,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),m=.02,x=.005;l.inputState.pinching&&h>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vb)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const yb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_b=`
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

}`;class bb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Tn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Fn({vertexShader:yb,fragmentShader:_b,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Xs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Mb extends Wo{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,m=null,x=null;const b=new bb,g=t.getContextAttributes();let p=null,S=null;const _=[],v=[],C=new nt;let w=null;const T=new Xn;T.viewport=new Kt;const L=new Xn;L.viewport=new Kt;const R=[T,L],A=new Ix;let z=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let Me=_[ue];return Me===void 0&&(Me=new zu,_[ue]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(ue){let Me=_[ue];return Me===void 0&&(Me=new zu,_[ue]=Me),Me.getGripSpace()},this.getHand=function(ue){let Me=_[ue];return Me===void 0&&(Me=new zu,_[ue]=Me),Me.getHandSpace()};function k(ue){const Me=v.indexOf(ue.inputSource);if(Me===-1)return;const Q=_[Me];Q!==void 0&&(Q.update(ue.inputSource,ue.frame,l||o),Q.dispatchEvent({type:ue.type,data:ue.inputSource}))}function H(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",q);for(let ue=0;ue<_.length;ue++){const Me=v[ue];Me!==null&&(v[ue]=null,_[ue].disconnect(Me))}z=null,N=null,b.reset(),e.setRenderTarget(p),m=null,h=null,f=null,i=null,S=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){r=ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){a=ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ue){l=ue},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(ue){if(i=ue,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",H),i.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let Q=null,se=null,y=null;g.depth&&(y=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=g.stencil?Fo:Ao,se=g.stencil?Uo:Dr);const Fe={colorFormat:t.RGBA8,depthFormat:y,scaleFactor:r};f=new XRWebGLBinding(i,t),h=f.createProjectionLayer(Fe),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new gr(h.textureWidth,h.textureHeight,{format:Fi,type:bs,depthTexture:new z0(h.textureWidth,h.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}else{const Q={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,Q),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new gr(m.framebufferWidth,m.framebufferHeight,{format:Fi,type:bs,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ze.setContext(i),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function q(ue){for(let Me=0;Me<ue.removed.length;Me++){const Q=ue.removed[Me],se=v.indexOf(Q);se>=0&&(v[se]=null,_[se].disconnect(Q))}for(let Me=0;Me<ue.added.length;Me++){const Q=ue.added[Me];let se=v.indexOf(Q);if(se===-1){for(let Fe=0;Fe<_.length;Fe++)if(Fe>=v.length){v.push(Q),se=Fe;break}else if(v[Fe]===null){v[Fe]=Q,se=Fe;break}if(se===-1)break}const y=_[se];y&&y.connect(Q)}}const X=new O,K=new O;function j(ue,Me,Q){X.setFromMatrixPosition(Me.matrixWorld),K.setFromMatrixPosition(Q.matrixWorld);const se=X.distanceTo(K),y=Me.projectionMatrix.elements,Fe=Q.projectionMatrix.elements,I=y[14]/(y[10]-1),Xe=y[14]/(y[10]+1),ge=(y[9]+1)/y[5],M=(y[9]-1)/y[5],V=(y[8]-1)/y[0],xe=(Fe[8]+1)/Fe[0],ae=I*V,Ne=I*xe,Ee=se/(-V+xe),Qe=Ee*-V;if(Me.matrixWorld.decompose(ue.position,ue.quaternion,ue.scale),ue.translateX(Qe),ue.translateZ(Ee),ue.matrixWorld.compose(ue.position,ue.quaternion,ue.scale),ue.matrixWorldInverse.copy(ue.matrixWorld).invert(),y[10]===-1)ue.projectionMatrix.copy(Me.projectionMatrix),ue.projectionMatrixInverse.copy(Me.projectionMatrixInverse);else{const re=I+Ee,F=Xe+Ee,D=ae-Qe,Z=Ne+(se-Qe),pe=ge*Xe/F*re,Ce=M*Xe/F*re;ue.projectionMatrix.makePerspective(D,Z,pe,Ce,re,F),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert()}}function oe(ue,Me){Me===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(Me.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(i===null)return;let Me=ue.near,Q=ue.far;b.texture!==null&&(b.depthNear>0&&(Me=b.depthNear),b.depthFar>0&&(Q=b.depthFar)),A.near=L.near=T.near=Me,A.far=L.far=T.far=Q,(z!==A.near||N!==A.far)&&(i.updateRenderState({depthNear:A.near,depthFar:A.far}),z=A.near,N=A.far),T.layers.mask=ue.layers.mask|2,L.layers.mask=ue.layers.mask|4,A.layers.mask=T.layers.mask|L.layers.mask;const se=ue.parent,y=A.cameras;oe(A,se);for(let Fe=0;Fe<y.length;Fe++)oe(y[Fe],se);y.length===2?j(A,T,L):A.projectionMatrix.copy(T.projectionMatrix),fe(ue,A,se)};function fe(ue,Me,Q){Q===null?ue.matrix.copy(Me.matrixWorld):(ue.matrix.copy(Q.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(Me.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(Me.projectionMatrix),ue.projectionMatrixInverse.copy(Me.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=ko*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function(ue){c=ue,h!==null&&(h.fixedFoveation=ue),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ue)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(A)};let he=null;function Ie(ue,Me){if(u=Me.getViewerPose(l||o),x=Me,u!==null){const Q=u.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let se=!1;Q.length!==A.cameras.length&&(A.cameras.length=0,se=!0);for(let Fe=0;Fe<Q.length;Fe++){const I=Q[Fe];let Xe=null;if(m!==null)Xe=m.getViewport(I);else{const M=f.getViewSubImage(h,I);Xe=M.viewport,Fe===0&&(e.setRenderTargetTextures(S,M.colorTexture,h.ignoreDepthValues?void 0:M.depthStencilTexture),e.setRenderTarget(S))}let ge=R[Fe];ge===void 0&&(ge=new Xn,ge.layers.enable(Fe),ge.viewport=new Kt,R[Fe]=ge),ge.matrix.fromArray(I.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(I.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Fe===0&&(A.matrix.copy(ge.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),se===!0&&A.cameras.push(ge)}const y=i.enabledFeatures;if(y&&y.includes("depth-sensing")){const Fe=f.getDepthInformation(Q[0]);Fe&&Fe.isValid&&Fe.texture&&b.init(e,Fe,i.renderState)}}for(let Q=0;Q<_.length;Q++){const se=v[Q],y=_[Q];se!==null&&y!==void 0&&y.update(se,Me,l||o)}he&&he(ue,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),x=null}const ze=new K0;ze.setAnimationLoop(Ie),this.setAnimationLoop=function(ue){he=ue},this.dispose=function(){}}}const Sr=new ts,wb=new _t;function Sb(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,P0(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,S,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&m(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),b(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,S,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===hi&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===hi&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const S=e.get(p),_=S.envMap,v=S.envMapRotation;_&&(g.envMap.value=_,Sr.copy(v),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),g.envMapRotation.value.setFromMatrix4(wb.makeRotationFromEuler(Sr)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,S,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hi&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){const S=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Eb(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,_){const v=_.program;n.uniformBlockBinding(S,v)}function l(S,_){let v=i[S.id];v===void 0&&(x(S),v=u(S),i[S.id]=v,S.addEventListener("dispose",g));const C=_.program;n.updateUBOMapping(S,C);const w=e.render.frame;r[S.id]!==w&&(h(S),r[S.id]=w)}function u(S){const _=f();S.__bindingPointIndex=_;const v=s.createBuffer(),C=S.__size,w=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,C,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,v),v}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){const _=i[S.id],v=S.uniforms,C=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let w=0,T=v.length;w<T;w++){const L=Array.isArray(v[w])?v[w]:[v[w]];for(let R=0,A=L.length;R<A;R++){const z=L[R];if(m(z,w,R,C)===!0){const N=z.__offset,k=Array.isArray(z.value)?z.value:[z.value];let H=0;for(let q=0;q<k.length;q++){const X=k[q],K=b(X);typeof X=="number"||typeof X=="boolean"?(z.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,N+H,z.__data)):X.isMatrix3?(z.__data[0]=X.elements[0],z.__data[1]=X.elements[1],z.__data[2]=X.elements[2],z.__data[3]=0,z.__data[4]=X.elements[3],z.__data[5]=X.elements[4],z.__data[6]=X.elements[5],z.__data[7]=0,z.__data[8]=X.elements[6],z.__data[9]=X.elements[7],z.__data[10]=X.elements[8],z.__data[11]=0):(X.toArray(z.__data,H),H+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,z.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(S,_,v,C){const w=S.value,T=_+"_"+v;if(C[T]===void 0)return typeof w=="number"||typeof w=="boolean"?C[T]=w:C[T]=w.clone(),!0;{const L=C[T];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return C[T]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function x(S){const _=S.uniforms;let v=0;const C=16;for(let T=0,L=_.length;T<L;T++){const R=Array.isArray(_[T])?_[T]:[_[T]];for(let A=0,z=R.length;A<z;A++){const N=R[A],k=Array.isArray(N.value)?N.value:[N.value];for(let H=0,q=k.length;H<q;H++){const X=k[H],K=b(X),j=v%C,oe=j%K.boundary,fe=j+oe;v+=oe,fe!==0&&C-fe<K.storage&&(v+=C-fe),N.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=K.storage}}}const w=v%C;return w>0&&(v+=C-w),S.__size=v,S.__cache={},this}function b(S){const _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function g(S){const _=S.target;_.removeEventListener("dispose",g);const v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(const S in i)s.deleteBuffer(i[S]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class Tb{constructor(e={}){const{canvas:t=e1(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const x=new Uint32Array(4),b=new Int32Array(4);let g=null,p=null;const S=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rn,this.toneMapping=dr,this.toneMappingExposure=1;const v=this;let C=!1,w=0,T=0,L=null,R=-1,A=null;const z=new Kt,N=new Kt;let k=null;const H=new gt(0);let q=0,X=t.width,K=t.height,j=1,oe=null,fe=null;const he=new Kt(0,0,X,K),Ie=new Kt(0,0,X,K);let ze=!1;const ue=new Ml;let Me=!1,Q=!1;this.transmissionResolutionScale=1;const se=new _t,y=new _t,Fe=new O,I=new Kt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ge=!1;function M(){return L===null?j:1}let V=n;function xe(B,ie){return t.getContext(B,ie)}try{const B={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Kf}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",et,!1),V===null){const ie="webgl2";if(V=xe(ie,B),V===null)throw xe(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let ae,Ne,Ee,Qe,re,F,D,Z,pe,Ce,we,qe,Ye,de,We,$,_e,W,J,ce,De,Be,Je,Y;function ke(){ae=new U_(V),ae.init(),Be=new xb(V,ae),Ne=new C_(V,ae,e,Be),Ee=new mb(V,ae),Ne.reverseDepthBuffer&&h&&Ee.buffers.depth.setReversed(!0),Qe=new z_(V),re=new nb,F=new gb(V,ae,Ee,re,Ne,Be,Qe),D=new L_(v),Z=new N_(v),pe=new Xx(V),Je=new A_(V,pe),Ce=new F_(V,pe,Qe,Je),we=new B_(V,Ce,pe,Qe),J=new O_(V,Ne,F),$=new P_(re),qe=new tb(v,D,Z,ae,Ne,Je,$),Ye=new Sb(v,re),de=new sb,We=new ub(ae),W=new T_(v,D,Z,Ee,we,m,c),_e=new db(v,we,Ne),Y=new Eb(V,Qe,Ne,Ee),ce=new R_(V,ae,Qe),De=new k_(V,ae,Qe),Qe.programs=qe.programs,v.capabilities=Ne,v.extensions=ae,v.properties=re,v.renderLists=de,v.shadowMap=_e,v.state=Ee,v.info=Qe}ke();const ve=new Mb(v,V);this.xr=ve,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const B=ae.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){const B=ae.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(B){B!==void 0&&(j=B,this.setSize(X,K,!1))},this.getSize=function(B){return B.set(X,K)},this.setSize=function(B,ie,be=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=B,K=ie,t.width=Math.floor(B*j),t.height=Math.floor(ie*j),be===!0&&(t.style.width=B+"px",t.style.height=ie+"px"),this.setViewport(0,0,B,ie)},this.getDrawingBufferSize=function(B){return B.set(X*j,K*j).floor()},this.setDrawingBufferSize=function(B,ie,be){X=B,K=ie,j=be,t.width=Math.floor(B*be),t.height=Math.floor(ie*be),this.setViewport(0,0,B,ie)},this.getCurrentViewport=function(B){return B.copy(z)},this.getViewport=function(B){return B.copy(he)},this.setViewport=function(B,ie,be,Re){B.isVector4?he.set(B.x,B.y,B.z,B.w):he.set(B,ie,be,Re),Ee.viewport(z.copy(he).multiplyScalar(j).round())},this.getScissor=function(B){return B.copy(Ie)},this.setScissor=function(B,ie,be,Re){B.isVector4?Ie.set(B.x,B.y,B.z,B.w):Ie.set(B,ie,be,Re),Ee.scissor(N.copy(Ie).multiplyScalar(j).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(B){Ee.setScissorTest(ze=B)},this.setOpaqueSort=function(B){oe=B},this.setTransparentSort=function(B){fe=B},this.getClearColor=function(B){return B.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor.apply(W,arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha.apply(W,arguments)},this.clear=function(B=!0,ie=!0,be=!0){let Re=0;if(B){let le=!1;if(L!==null){const je=L.texture.format;le=je===nh||je===th||je===eh}if(le){const je=L.texture.type,ot=je===bs||je===Dr||je===Ba||je===Uo||je===Jf||je===Qf,rt=W.getClearColor(),ht=W.getClearAlpha(),Ge=rt.r,Tt=rt.g,xt=rt.b;ot?(x[0]=Ge,x[1]=Tt,x[2]=xt,x[3]=ht,V.clearBufferuiv(V.COLOR,0,x)):(b[0]=Ge,b[1]=Tt,b[2]=xt,b[3]=ht,V.clearBufferiv(V.COLOR,0,b))}else Re|=V.COLOR_BUFFER_BIT}ie&&(Re|=V.DEPTH_BUFFER_BIT),be&&(Re|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(Re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",et,!1),W.dispose(),de.dispose(),We.dispose(),re.dispose(),D.dispose(),Z.dispose(),we.dispose(),Je.dispose(),Y.dispose(),qe.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Hi),ve.removeEventListener("sessionend",is),Pn.stop()};function Te(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Ze(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const B=Qe.autoReset,ie=_e.enabled,be=_e.autoUpdate,Re=_e.needsUpdate,le=_e.type;ke(),Qe.autoReset=B,_e.enabled=ie,_e.autoUpdate=be,_e.needsUpdate=Re,_e.type=le}function et(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function dt(B){const ie=B.target;ie.removeEventListener("dispose",dt),yt(ie)}function yt(B){Bt(B),re.remove(B)}function Bt(B){const ie=re.get(B).programs;ie!==void 0&&(ie.forEach(function(be){qe.releaseProgram(be)}),B.isShaderMaterial&&qe.releaseShaderCache(B))}this.renderBufferDirect=function(B,ie,be,Re,le,je){ie===null&&(ie=Xe);const ot=le.isMesh&&le.matrixWorld.determinant()<0,rt=si(B,ie,be,Re,le);Ee.setMaterial(Re,ot);let ht=be.index,Ge=1;if(Re.wireframe===!0){if(ht=Ce.getWireframeAttribute(be),ht===void 0)return;Ge=2}const Tt=be.drawRange,xt=be.attributes.position;let Ft=Tt.start*Ge,zt=(Tt.start+Tt.count)*Ge;je!==null&&(Ft=Math.max(Ft,je.start*Ge),zt=Math.min(zt,(je.start+je.count)*Ge)),ht!==null?(Ft=Math.max(Ft,0),zt=Math.min(zt,ht.count)):xt!=null&&(Ft=Math.max(Ft,0),zt=Math.min(zt,xt.count));const pn=zt-Ft;if(pn<0||pn===1/0)return;Je.setup(le,Re,rt,be,ht);let dn,Rt=ce;if(ht!==null&&(dn=pe.get(ht),Rt=De,Rt.setIndex(dn)),le.isMesh)Re.wireframe===!0?(Ee.setLineWidth(Re.wireframeLinewidth*M()),Rt.setMode(V.LINES)):Rt.setMode(V.TRIANGLES);else if(le.isLine){let vt=Re.linewidth;vt===void 0&&(vt=1),Ee.setLineWidth(vt*M()),le.isLineSegments?Rt.setMode(V.LINES):le.isLineLoop?Rt.setMode(V.LINE_LOOP):Rt.setMode(V.LINE_STRIP)}else le.isPoints?Rt.setMode(V.POINTS):le.isSprite&&Rt.setMode(V.TRIANGLES);if(le.isBatchedMesh)if(le._multiDrawInstances!==null)Rt.renderMultiDrawInstances(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount,le._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))Rt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{const vt=le._multiDrawStarts,xn=le._multiDrawCounts,Lt=le._multiDrawCount,Yn=ht?pe.get(ht).bytesPerElement:1,ri=re.get(Re).currentProgram.getUniforms();for(let me=0;me<Lt;me++)ri.setValue(V,"_gl_DrawID",me),Rt.render(vt[me]/Yn,xn[me])}else if(le.isInstancedMesh)Rt.renderInstances(Ft,pn,le.count);else if(be.isInstancedBufferGeometry){const vt=be._maxInstanceCount!==void 0?be._maxInstanceCount:1/0,xn=Math.min(be.instanceCount,vt);Rt.renderInstances(Ft,pn,xn)}else Rt.render(Ft,pn)};function Pt(B,ie,be){B.transparent===!0&&B.side===Ti&&B.forceSinglePass===!1?(B.side=hi,B.needsUpdate=!0,Jt(B,ie,be),B.side=ys,B.needsUpdate=!0,Jt(B,ie,be),B.side=Ti):Jt(B,ie,be)}this.compile=function(B,ie,be=null){be===null&&(be=B),p=We.get(be),p.init(ie),_.push(p),be.traverseVisible(function(le){le.isLight&&le.layers.test(ie.layers)&&(p.pushLight(le),le.castShadow&&p.pushShadow(le))}),B!==be&&B.traverseVisible(function(le){le.isLight&&le.layers.test(ie.layers)&&(p.pushLight(le),le.castShadow&&p.pushShadow(le))}),p.setupLights();const Re=new Set;return B.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;const je=le.material;if(je)if(Array.isArray(je))for(let ot=0;ot<je.length;ot++){const rt=je[ot];Pt(rt,be,le),Re.add(rt)}else Pt(je,be,le),Re.add(je)}),_.pop(),p=null,Re},this.compileAsync=function(B,ie,be=null){const Re=this.compile(B,ie,be);return new Promise(le=>{function je(){if(Re.forEach(function(ot){re.get(ot).currentProgram.isReady()&&Re.delete(ot)}),Re.size===0){le(B);return}setTimeout(je,10)}ae.get("KHR_parallel_shader_compile")!==null?je():setTimeout(je,10)})};let wt=null;function Xt(B){wt&&wt(B)}function Hi(){Pn.stop()}function is(){Pn.start()}const Pn=new K0;Pn.setAnimationLoop(Xt),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(B){wt=B,ve.setAnimationLoop(B),B===null?Pn.stop():Pn.start()},ve.addEventListener("sessionstart",Hi),ve.addEventListener("sessionend",is),this.render=function(B,ie){if(ie!==void 0&&ie.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(ie),ie=ve.getCamera()),B.isScene===!0&&B.onBeforeRender(v,B,ie,L),p=We.get(B,_.length),p.init(ie),_.push(p),y.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),ue.setFromProjectionMatrix(y),Q=this.localClippingEnabled,Me=$.init(this.clippingPlanes,Q),g=de.get(B,S.length),g.init(),S.push(g),ve.enabled===!0&&ve.isPresenting===!0){const je=v.xr.getDepthSensingMesh();je!==null&&Vi(je,ie,-1/0,v.sortObjects)}Vi(B,ie,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(oe,fe),ge=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,ge&&W.addToRenderList(g,B),this.info.render.frame++,Me===!0&&$.beginShadows();const be=p.state.shadowsArray;_e.render(be,B,ie),Me===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();const Re=g.opaque,le=g.transmissive;if(p.setupLights(),ie.isArrayCamera){const je=ie.cameras;if(le.length>0)for(let ot=0,rt=je.length;ot<rt;ot++){const ht=je[ot];qn(Re,le,B,ht)}ge&&W.render(B);for(let ot=0,rt=je.length;ot<rt;ot++){const ht=je[ot];Kn(g,B,ht,ht.viewport)}}else le.length>0&&qn(Re,le,B,ie),ge&&W.render(B),Kn(g,B,ie);L!==null&&T===0&&(F.updateMultisampleRenderTarget(L),F.updateRenderTargetMipmap(L)),B.isScene===!0&&B.onAfterRender(v,B,ie),Je.resetDefaultState(),R=-1,A=null,_.pop(),_.length>0?(p=_[_.length-1],Me===!0&&$.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function Vi(B,ie,be,Re){if(B.visible===!1)return;if(B.layers.test(ie.layers)){if(B.isGroup)be=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(ie);else if(B.isLight)p.pushLight(B),B.castShadow&&p.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||ue.intersectsSprite(B)){Re&&I.setFromMatrixPosition(B.matrixWorld).applyMatrix4(y);const ot=we.update(B),rt=B.material;rt.visible&&g.push(B,ot,rt,be,I.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||ue.intersectsObject(B))){const ot=we.update(B),rt=B.material;if(Re&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),I.copy(B.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),I.copy(ot.boundingSphere.center)),I.applyMatrix4(B.matrixWorld).applyMatrix4(y)),Array.isArray(rt)){const ht=ot.groups;for(let Ge=0,Tt=ht.length;Ge<Tt;Ge++){const xt=ht[Ge],Ft=rt[xt.materialIndex];Ft&&Ft.visible&&g.push(B,ot,Ft,be,I.z,xt)}}else rt.visible&&g.push(B,ot,rt,be,I.z,null)}}const je=B.children;for(let ot=0,rt=je.length;ot<rt;ot++)Vi(je[ot],ie,be,Re)}function Kn(B,ie,be,Re){const le=B.opaque,je=B.transmissive,ot=B.transparent;p.setupLightsView(be),Me===!0&&$.setGlobalState(v.clippingPlanes,be),Re&&Ee.viewport(z.copy(Re)),le.length>0&&vn(le,ie,be),je.length>0&&vn(je,ie,be),ot.length>0&&vn(ot,ie,be),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function qn(B,ie,be,Re){if((be.isScene===!0?be.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Re.id]===void 0&&(p.state.transmissionRenderTarget[Re.id]=new gr(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Go:bs,minFilter:Vs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));const je=p.state.transmissionRenderTarget[Re.id],ot=Re.viewport||z;je.setSize(ot.z*v.transmissionResolutionScale,ot.w*v.transmissionResolutionScale);const rt=v.getRenderTarget();v.setRenderTarget(je),v.getClearColor(H),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),ge&&W.render(be);const ht=v.toneMapping;v.toneMapping=dr;const Ge=Re.viewport;if(Re.viewport!==void 0&&(Re.viewport=void 0),p.setupLightsView(Re),Me===!0&&$.setGlobalState(v.clippingPlanes,Re),vn(B,be,Re),F.updateMultisampleRenderTarget(je),F.updateRenderTargetMipmap(je),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let xt=0,Ft=ie.length;xt<Ft;xt++){const zt=ie[xt],pn=zt.object,dn=zt.geometry,Rt=zt.material,vt=zt.group;if(Rt.side===Ti&&pn.layers.test(Re.layers)){const xn=Rt.side;Rt.side=hi,Rt.needsUpdate=!0,gn(pn,be,Re,dn,Rt,vt),Rt.side=xn,Rt.needsUpdate=!0,Tt=!0}}Tt===!0&&(F.updateMultisampleRenderTarget(je),F.updateRenderTargetMipmap(je))}v.setRenderTarget(rt),v.setClearColor(H,q),Ge!==void 0&&(Re.viewport=Ge),v.toneMapping=ht}function vn(B,ie,be){const Re=ie.isScene===!0?ie.overrideMaterial:null;for(let le=0,je=B.length;le<je;le++){const ot=B[le],rt=ot.object,ht=ot.geometry,Ge=Re===null?ot.material:Re,Tt=ot.group;rt.layers.test(be.layers)&&gn(rt,ie,be,ht,Ge,Tt)}}function gn(B,ie,be,Re,le,je){B.onBeforeRender(v,ie,be,Re,le,je),B.modelViewMatrix.multiplyMatrices(be.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),le.onBeforeRender(v,ie,be,Re,B,je),le.transparent===!0&&le.side===Ti&&le.forceSinglePass===!1?(le.side=hi,le.needsUpdate=!0,v.renderBufferDirect(be,ie,Re,le,B,je),le.side=ys,le.needsUpdate=!0,v.renderBufferDirect(be,ie,Re,le,B,je),le.side=Ti):v.renderBufferDirect(be,ie,Re,le,B,je),B.onAfterRender(v,ie,be,Re,le,je)}function Jt(B,ie,be){ie.isScene!==!0&&(ie=Xe);const Re=re.get(B),le=p.state.lights,je=p.state.shadowsArray,ot=le.state.version,rt=qe.getParameters(B,le.state,je,ie,be),ht=qe.getProgramCacheKey(rt);let Ge=Re.programs;Re.environment=B.isMeshStandardMaterial?ie.environment:null,Re.fog=ie.fog,Re.envMap=(B.isMeshStandardMaterial?Z:D).get(B.envMap||Re.environment),Re.envMapRotation=Re.environment!==null&&B.envMap===null?ie.environmentRotation:B.envMapRotation,Ge===void 0&&(B.addEventListener("dispose",dt),Ge=new Map,Re.programs=Ge);let Tt=Ge.get(ht);if(Tt!==void 0){if(Re.currentProgram===Tt&&Re.lightsStateVersion===ot)return Ln(B,rt),Tt}else rt.uniforms=qe.getUniforms(B),B.onBeforeCompile(rt,v),Tt=qe.acquireProgram(rt,ht),Ge.set(ht,Tt),Re.uniforms=rt.uniforms;const xt=Re.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(xt.clippingPlanes=$.uniform),Ln(B,rt),Re.needsLights=yi(B),Re.lightsStateVersion=ot,Re.needsLights&&(xt.ambientLightColor.value=le.state.ambient,xt.lightProbe.value=le.state.probe,xt.directionalLights.value=le.state.directional,xt.directionalLightShadows.value=le.state.directionalShadow,xt.spotLights.value=le.state.spot,xt.spotLightShadows.value=le.state.spotShadow,xt.rectAreaLights.value=le.state.rectArea,xt.ltc_1.value=le.state.rectAreaLTC1,xt.ltc_2.value=le.state.rectAreaLTC2,xt.pointLights.value=le.state.point,xt.pointLightShadows.value=le.state.pointShadow,xt.hemisphereLights.value=le.state.hemi,xt.directionalShadowMap.value=le.state.directionalShadowMap,xt.directionalShadowMatrix.value=le.state.directionalShadowMatrix,xt.spotShadowMap.value=le.state.spotShadowMap,xt.spotLightMatrix.value=le.state.spotLightMatrix,xt.spotLightMap.value=le.state.spotLightMap,xt.pointShadowMap.value=le.state.pointShadowMap,xt.pointShadowMatrix.value=le.state.pointShadowMatrix),Re.currentProgram=Tt,Re.uniformsList=null,Tt}function Mn(B){if(B.uniformsList===null){const ie=B.currentProgram.getUniforms();B.uniformsList=hl.seqWithValue(ie.seq,B.uniforms)}return B.uniformsList}function Ln(B,ie){const be=re.get(B);be.outputColorSpace=ie.outputColorSpace,be.batching=ie.batching,be.batchingColor=ie.batchingColor,be.instancing=ie.instancing,be.instancingColor=ie.instancingColor,be.instancingMorph=ie.instancingMorph,be.skinning=ie.skinning,be.morphTargets=ie.morphTargets,be.morphNormals=ie.morphNormals,be.morphColors=ie.morphColors,be.morphTargetsCount=ie.morphTargetsCount,be.numClippingPlanes=ie.numClippingPlanes,be.numIntersection=ie.numClipIntersection,be.vertexAlphas=ie.vertexAlphas,be.vertexTangents=ie.vertexTangents,be.toneMapping=ie.toneMapping}function si(B,ie,be,Re,le){ie.isScene!==!0&&(ie=Xe),F.resetTextureUnits();const je=ie.fog,ot=Re.isMeshStandardMaterial?ie.environment:null,rt=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:pi,ht=(Re.isMeshStandardMaterial?Z:D).get(Re.envMap||ot),Ge=Re.vertexColors===!0&&!!be.attributes.color&&be.attributes.color.itemSize===4,Tt=!!be.attributes.tangent&&(!!Re.normalMap||Re.anisotropy>0),xt=!!be.morphAttributes.position,Ft=!!be.morphAttributes.normal,zt=!!be.morphAttributes.color;let pn=dr;Re.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(pn=v.toneMapping);const dn=be.morphAttributes.position||be.morphAttributes.normal||be.morphAttributes.color,Rt=dn!==void 0?dn.length:0,vt=re.get(Re),xn=p.state.lights;if(Me===!0&&(Q===!0||B!==A)){const bt=B===A&&Re.id===R;$.setState(Re,B,bt)}let Lt=!1;Re.version===vt.__version?(vt.needsLights&&vt.lightsStateVersion!==xn.state.version||vt.outputColorSpace!==rt||le.isBatchedMesh&&vt.batching===!1||!le.isBatchedMesh&&vt.batching===!0||le.isBatchedMesh&&vt.batchingColor===!0&&le.colorTexture===null||le.isBatchedMesh&&vt.batchingColor===!1&&le.colorTexture!==null||le.isInstancedMesh&&vt.instancing===!1||!le.isInstancedMesh&&vt.instancing===!0||le.isSkinnedMesh&&vt.skinning===!1||!le.isSkinnedMesh&&vt.skinning===!0||le.isInstancedMesh&&vt.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&vt.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&vt.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&vt.instancingMorph===!1&&le.morphTexture!==null||vt.envMap!==ht||Re.fog===!0&&vt.fog!==je||vt.numClippingPlanes!==void 0&&(vt.numClippingPlanes!==$.numPlanes||vt.numIntersection!==$.numIntersection)||vt.vertexAlphas!==Ge||vt.vertexTangents!==Tt||vt.morphTargets!==xt||vt.morphNormals!==Ft||vt.morphColors!==zt||vt.toneMapping!==pn||vt.morphTargetsCount!==Rt)&&(Lt=!0):(Lt=!0,vt.__version=Re.version);let Yn=vt.currentProgram;Lt===!0&&(Yn=Jt(Re,ie,le));let ri=!1,me=!1,He=!1;const st=Yn.getUniforms(),at=vt.uniforms;if(Ee.useProgram(Yn.program)&&(ri=!0,me=!0,He=!0),Re.id!==R&&(R=Re.id,me=!0),ri||A!==B){Ee.buffers.depth.getReversed()?(se.copy(B.projectionMatrix),n1(se),i1(se),st.setValue(V,"projectionMatrix",se)):st.setValue(V,"projectionMatrix",B.projectionMatrix),st.setValue(V,"viewMatrix",B.matrixWorldInverse);const Mt=st.map.cameraPosition;Mt!==void 0&&Mt.setValue(V,Fe.setFromMatrixPosition(B.matrixWorld)),Ne.logarithmicDepthBuffer&&st.setValue(V,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(Re.isMeshPhongMaterial||Re.isMeshToonMaterial||Re.isMeshLambertMaterial||Re.isMeshBasicMaterial||Re.isMeshStandardMaterial||Re.isShaderMaterial)&&st.setValue(V,"isOrthographic",B.isOrthographicCamera===!0),A!==B&&(A=B,me=!0,He=!0)}if(le.isSkinnedMesh){st.setOptional(V,le,"bindMatrix"),st.setOptional(V,le,"bindMatrixInverse");const bt=le.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),st.setValue(V,"boneTexture",bt.boneTexture,F))}le.isBatchedMesh&&(st.setOptional(V,le,"batchingTexture"),st.setValue(V,"batchingTexture",le._matricesTexture,F),st.setOptional(V,le,"batchingIdTexture"),st.setValue(V,"batchingIdTexture",le._indirectTexture,F),st.setOptional(V,le,"batchingColorTexture"),le._colorsTexture!==null&&st.setValue(V,"batchingColorTexture",le._colorsTexture,F));const pt=be.morphAttributes;if((pt.position!==void 0||pt.normal!==void 0||pt.color!==void 0)&&J.update(le,be,Yn),(me||vt.receiveShadow!==le.receiveShadow)&&(vt.receiveShadow=le.receiveShadow,st.setValue(V,"receiveShadow",le.receiveShadow)),Re.isMeshGouraudMaterial&&Re.envMap!==null&&(at.envMap.value=ht,at.flipEnvMap.value=ht.isCubeTexture&&ht.isRenderTargetTexture===!1?-1:1),Re.isMeshStandardMaterial&&Re.envMap===null&&ie.environment!==null&&(at.envMapIntensity.value=ie.environmentIntensity),me&&(st.setValue(V,"toneMappingExposure",v.toneMappingExposure),vt.needsLights&&Gi(at,He),je&&Re.fog===!0&&Ye.refreshFogUniforms(at,je),Ye.refreshMaterialUniforms(at,Re,j,K,p.state.transmissionRenderTarget[B.id]),hl.upload(V,Mn(vt),at,F)),Re.isShaderMaterial&&Re.uniformsNeedUpdate===!0&&(hl.upload(V,Mn(vt),at,F),Re.uniformsNeedUpdate=!1),Re.isSpriteMaterial&&st.setValue(V,"center",le.center),st.setValue(V,"modelViewMatrix",le.modelViewMatrix),st.setValue(V,"normalMatrix",le.normalMatrix),st.setValue(V,"modelMatrix",le.matrixWorld),Re.isShaderMaterial||Re.isRawShaderMaterial){const bt=Re.uniformsGroups;for(let Mt=0,Ht=bt.length;Mt<Ht;Mt++){const At=bt[Mt];Y.update(At,Yn),Y.bind(At,Yn)}}return Yn}function Gi(B,ie){B.ambientLightColor.needsUpdate=ie,B.lightProbe.needsUpdate=ie,B.directionalLights.needsUpdate=ie,B.directionalLightShadows.needsUpdate=ie,B.pointLights.needsUpdate=ie,B.pointLightShadows.needsUpdate=ie,B.spotLights.needsUpdate=ie,B.spotLightShadows.needsUpdate=ie,B.rectAreaLights.needsUpdate=ie,B.hemisphereLights.needsUpdate=ie}function yi(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(B,ie,be){re.get(B.texture).__webglTexture=ie,re.get(B.depthTexture).__webglTexture=be;const Re=re.get(B);Re.__hasExternalTextures=!0,Re.__autoAllocateDepthBuffer=be===void 0,Re.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Re.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(B,ie){const be=re.get(B);be.__webglFramebuffer=ie,be.__useDefaultFramebuffer=ie===void 0};const An=V.createFramebuffer();this.setRenderTarget=function(B,ie=0,be=0){L=B,w=ie,T=be;let Re=!0,le=null,je=!1,ot=!1;if(B){const ht=re.get(B);if(ht.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(V.FRAMEBUFFER,null),Re=!1;else if(ht.__webglFramebuffer===void 0)F.setupRenderTarget(B);else if(ht.__hasExternalTextures)F.rebindTextures(B,re.get(B.texture).__webglTexture,re.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){const xt=B.depthTexture;if(ht.__boundDepthTexture!==xt){if(xt!==null&&re.has(xt)&&(B.width!==xt.image.width||B.height!==xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(B)}}const Ge=B.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(ot=!0);const Tt=re.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Tt[ie])?le=Tt[ie][be]:le=Tt[ie],je=!0):B.samples>0&&F.useMultisampledRTT(B)===!1?le=re.get(B).__webglMultisampledFramebuffer:Array.isArray(Tt)?le=Tt[be]:le=Tt,z.copy(B.viewport),N.copy(B.scissor),k=B.scissorTest}else z.copy(he).multiplyScalar(j).floor(),N.copy(Ie).multiplyScalar(j).floor(),k=ze;if(be!==0&&(le=An),Ee.bindFramebuffer(V.FRAMEBUFFER,le)&&Re&&Ee.drawBuffers(B,le),Ee.viewport(z),Ee.scissor(N),Ee.setScissorTest(k),je){const ht=re.get(B.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ht.__webglTexture,be)}else if(ot){const ht=re.get(B.texture),Ge=ie;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,ht.__webglTexture,be,Ge)}else if(B!==null&&be!==0){const ht=re.get(B.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ht.__webglTexture,be)}R=-1},this.readRenderTargetPixels=function(B,ie,be,Re,le,je,ot){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let rt=re.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&ot!==void 0&&(rt=rt[ot]),rt){Ee.bindFramebuffer(V.FRAMEBUFFER,rt);try{const ht=B.texture,Ge=ht.format,Tt=ht.type;if(!Ne.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ie>=0&&ie<=B.width-Re&&be>=0&&be<=B.height-le&&V.readPixels(ie,be,Re,le,Be.convert(Ge),Be.convert(Tt),je)}finally{const ht=L!==null?re.get(L).__webglFramebuffer:null;Ee.bindFramebuffer(V.FRAMEBUFFER,ht)}}},this.readRenderTargetPixelsAsync=async function(B,ie,be,Re,le,je,ot){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let rt=re.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&ot!==void 0&&(rt=rt[ot]),rt){const ht=B.texture,Ge=ht.format,Tt=ht.type;if(!Ne.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ie>=0&&ie<=B.width-Re&&be>=0&&be<=B.height-le){Ee.bindFramebuffer(V.FRAMEBUFFER,rt);const xt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,xt),V.bufferData(V.PIXEL_PACK_BUFFER,je.byteLength,V.STREAM_READ),V.readPixels(ie,be,Re,le,Be.convert(Ge),Be.convert(Tt),0);const Ft=L!==null?re.get(L).__webglFramebuffer:null;Ee.bindFramebuffer(V.FRAMEBUFFER,Ft);const zt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await t1(V,zt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,xt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,je),V.deleteBuffer(xt),V.deleteSync(zt),je}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(B,ie=null,be=0){B.isTexture!==!0&&(bo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ie=arguments[0]||null,B=arguments[1]);const Re=Math.pow(2,-be),le=Math.floor(B.image.width*Re),je=Math.floor(B.image.height*Re),ot=ie!==null?ie.x:0,rt=ie!==null?ie.y:0;F.setTexture2D(B,0),V.copyTexSubImage2D(V.TEXTURE_2D,be,0,0,ot,rt,le,je),Ee.unbindTexture()};const Wi=V.createFramebuffer(),Ts=V.createFramebuffer();this.copyTextureToTexture=function(B,ie,be=null,Re=null,le=0,je=null){B.isTexture!==!0&&(bo("WebGLRenderer: copyTextureToTexture function signature has changed."),Re=arguments[0]||null,B=arguments[1],ie=arguments[2],je=arguments[3]||0,be=null),je===null&&(le!==0?(bo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),je=le,le=0):je=0);let ot,rt,ht,Ge,Tt,xt,Ft,zt,pn;const dn=B.isCompressedTexture?B.mipmaps[je]:B.image;if(be!==null)ot=be.max.x-be.min.x,rt=be.max.y-be.min.y,ht=be.isBox3?be.max.z-be.min.z:1,Ge=be.min.x,Tt=be.min.y,xt=be.isBox3?be.min.z:0;else{const pt=Math.pow(2,-le);ot=Math.floor(dn.width*pt),rt=Math.floor(dn.height*pt),B.isDataArrayTexture?ht=dn.depth:B.isData3DTexture?ht=Math.floor(dn.depth*pt):ht=1,Ge=0,Tt=0,xt=0}Re!==null?(Ft=Re.x,zt=Re.y,pn=Re.z):(Ft=0,zt=0,pn=0);const Rt=Be.convert(ie.format),vt=Be.convert(ie.type);let xn;ie.isData3DTexture?(F.setTexture3D(ie,0),xn=V.TEXTURE_3D):ie.isDataArrayTexture||ie.isCompressedArrayTexture?(F.setTexture2DArray(ie,0),xn=V.TEXTURE_2D_ARRAY):(F.setTexture2D(ie,0),xn=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,ie.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,ie.unpackAlignment);const Lt=V.getParameter(V.UNPACK_ROW_LENGTH),Yn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),ri=V.getParameter(V.UNPACK_SKIP_PIXELS),me=V.getParameter(V.UNPACK_SKIP_ROWS),He=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,dn.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,dn.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ge),V.pixelStorei(V.UNPACK_SKIP_ROWS,Tt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,xt);const st=B.isDataArrayTexture||B.isData3DTexture,at=ie.isDataArrayTexture||ie.isData3DTexture;if(B.isDepthTexture){const pt=re.get(B),bt=re.get(ie),Mt=re.get(pt.__renderTarget),Ht=re.get(bt.__renderTarget);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,Mt.__webglFramebuffer),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let At=0;At<ht;At++)st&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,re.get(B).__webglTexture,le,xt+At),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,re.get(ie).__webglTexture,je,pn+At)),V.blitFramebuffer(Ge,Tt,ot,rt,Ft,zt,ot,rt,V.DEPTH_BUFFER_BIT,V.NEAREST);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(le!==0||B.isRenderTargetTexture||re.has(B)){const pt=re.get(B),bt=re.get(ie);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,Wi),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ts);for(let Mt=0;Mt<ht;Mt++)st?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,pt.__webglTexture,le,xt+Mt):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,pt.__webglTexture,le),at?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,bt.__webglTexture,je,pn+Mt):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,bt.__webglTexture,je),le!==0?V.blitFramebuffer(Ge,Tt,ot,rt,Ft,zt,ot,rt,V.COLOR_BUFFER_BIT,V.NEAREST):at?V.copyTexSubImage3D(xn,je,Ft,zt,pn+Mt,Ge,Tt,ot,rt):V.copyTexSubImage2D(xn,je,Ft,zt,Ge,Tt,ot,rt);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else at?B.isDataTexture||B.isData3DTexture?V.texSubImage3D(xn,je,Ft,zt,pn,ot,rt,ht,Rt,vt,dn.data):ie.isCompressedArrayTexture?V.compressedTexSubImage3D(xn,je,Ft,zt,pn,ot,rt,ht,Rt,dn.data):V.texSubImage3D(xn,je,Ft,zt,pn,ot,rt,ht,Rt,vt,dn):B.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,je,Ft,zt,ot,rt,Rt,vt,dn.data):B.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,je,Ft,zt,dn.width,dn.height,Rt,dn.data):V.texSubImage2D(V.TEXTURE_2D,je,Ft,zt,ot,rt,Rt,vt,dn);V.pixelStorei(V.UNPACK_ROW_LENGTH,Lt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Yn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ri),V.pixelStorei(V.UNPACK_SKIP_ROWS,me),V.pixelStorei(V.UNPACK_SKIP_IMAGES,He),je===0&&ie.generateMipmaps&&V.generateMipmap(xn),Ee.unbindTexture()},this.copyTextureToTexture3D=function(B,ie,be=null,Re=null,le=0){return B.isTexture!==!0&&(bo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),be=arguments[0]||null,Re=arguments[1]||null,B=arguments[2],ie=arguments[3],le=arguments[4]||0),bo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(B,ie,be,Re,le)},this.initRenderTarget=function(B){re.get(B).__webglFramebuffer===void 0&&F.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?F.setTextureCube(B,0):B.isData3DTexture?F.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?F.setTexture2DArray(B,0):F.setTexture2D(B,0),Ee.unbindTexture()},this.resetState=function(){w=0,T=0,L=null,Ee.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qt._getUnpackColorSpace()}}globalThis.__summerInstallGameAudio=function(s){if(s.__summerGameAudioInstalled)return;const e=s.__summerGameAudioState??{muted:!1,volume:1};let t=!1;const n=()=>t||e.muted||e.volume<=.001?0:e.volume,i=new WeakMap,r=new Set;let o;s.__summerRecordMix=g=>{let p;const S=_=>{const v=_.context;if(p||v.state==="closed"||!v.createScriptProcessor)return;const C=v.createScriptProcessor(2048,2,2);C.onaudioprocess=({inputBuffer:w})=>{const T=w.getChannelData(0),L=w.getChannelData(1),R=new Float32Array(T.length*2);for(let A=0;A<T.length;++A)R[2*A]=T[A],R[2*A+1]=L[A];g(w.sampleRate,R.buffer)},_.connect(C),c.call(C,v.destination),p=()=>{C.onaudioprocess=null,_.disconnect(C),C.disconnect()}};o=S;for(const _ of r)S(_);return()=>{o===S&&(o=void 0),p?.()}};const a=globalThis.AudioNode?.prototype,c=a?.connect;if(a){const{connect:g,disconnect:p}=a;a.connect=function(S,..._){const v=this.context;if(S!==v.destination)return g.call(this,S,..._);let C=i.get(v);if(!C){try{C=v.createGain(),C.gain.value=n(),g.call(C,S)}catch{return g.call(this,S,..._)}i.set(v,C),r.add(C),o?.(C)}return g.call(this,C,..._),S},a.disconnect=function(...S){const _=i.get(this.context);if(!_||S[0]!==this.context.destination)return p.apply(this,S);try{p.call(this,_,...S.slice(1))}catch(v){if(v.name!=="InvalidAccessError")throw v;return p.apply(this,S)}try{return p.apply(this,S)}catch(v){if(v.name!=="InvalidAccessError")throw v}}}const l=globalThis.HTMLMediaElement?.prototype,u=new WeakMap,f=new Set;let h;if(l){let S=function(C){let w=u.get(C);return w||(w={volume:g.get.call(C),muted:p.get.call(C)},u.set(C,w),f.add(new WeakRef(C))),w},_=function(C){const w=S(C),T=n(),L=w.volume*T,R=w.muted||T===0;g.get.call(C)!==L&&g.set.call(C,L),p.get.call(C)!==R&&p.set.call(C,R)};var x=S,b=_;const g=Object.getOwnPropertyDescriptor(l,"volume"),p=Object.getOwnPropertyDescriptor(l,"muted");for(const[C,w]of[["volume",g],["muted",p]])Object.defineProperty(l,C,{...w,set(T){const L=S(this);w.set.call(this,T),L[C]=w.get.call(this),_(this)}});const v=l.play;l.play=function(...C){return _(this),v.apply(this,C)},h=()=>{for(const C of document.querySelectorAll("audio, video"))S(C);for(const C of f){const w=C.deref();w?_(w):f.delete(C)}}}const m=()=>{for(const g of r)g.context.state==="closed"?r.delete(g):g.gain.value=n();h?.()};s.__summerSetBoardSilent=g=>{t!==g&&(t=g,m())},s.__summerSetGameAudio=(g,p)=>(e.muted=!!g,e.volume=Number.isFinite(p)?Math.max(0,Math.min(1,p)):1,s.__summerGameAudioState={...e},m(),{...e}),s.__summerGameAudioInstalled=!0,s.__summerSetGameAudio(e.muted,e.volume)};function Ab(s){let e=0;return{getMode:()=>"play",getActiveCamera:()=>s.camera,getSceneTree:()=>[],setActiveScene:()=>{},refreshSceneTree:()=>{},tick(t,n){const i=Math.min(Math.max(t,0),.1);e+=i,n(i,e),s.renderer.render(s.scene,s.camera)},dispose:()=>{}}}function Rb(s){return Ab(s)}const Ou=.28,go=4,zp=(s,e)=>s+65536*e;function Cb(s,e,t){if(e-=s.x,t-=s.z,s.round)return Math.hypot(e,t)-s.width;const n=Math.abs(e*s.u+t*s.v)-s.width,i=Math.abs(t*s.u-e*s.v)-s.depth;return n>0&&i>0?Math.hypot(n,i):Math.max(n,i)}function Pb(s){const e=s.attributes.position,t=s.index,n=s.boundingBox.min,i=s.boundingBox.max,r=Math.min(48,Math.max(1,Math.ceil(Math.sqrt((t?.count??e.count)/54)))),o=Array.from({length:r*r},()=>[]),a=[],c=(S,_,v)=>Math.max(0,Math.min(r-1,Math.floor((S-_)*r/Math.max(v-_,1e-5)))),l=S=>c(S,n.x,i.x),u=S=>c(S,n.z,i.z),f=new Ai;function h(S){f.a.fromBufferAttribute(e,t?t.getX(S):S),f.b.fromBufferAttribute(e,t?t.getX(S+1):S+1),f.c.fromBufferAttribute(e,t?t.getX(S+2):S+2)}const{start:m,count:x}=s.drawRange,b=Math.min(t?.count??e.count,m+x);for(let S=m;S+2<b;S+=3){h(S);const{a:_,b:v,c:C}=f,w=l(Math.min(_.x,v.x,C.x)),T=l(Math.max(_.x,v.x,C.x)),L=u(Math.min(_.z,v.z,C.z)),R=u(Math.max(_.z,v.z,C.z));if((T-w+1)*(R-L+1)>64)a.push(S);else for(let A=w;A<=T;A++)for(let z=L;z<=R;z++)o[A+z*r].push(S)}const g=new Un,p=new _t;return(S,_)=>{g.copy(S).applyMatrix4(p.copy(_).invert());function v(T){return h(T),f.a.applyMatrix4(_),f.b.applyMatrix4(_),f.c.applyMatrix4(_),S.intersectsTriangle(f)}const C=l(g.max.x),w=u(g.max.z);for(let T=l(g.min.x);T<=C;T++)for(let L=u(g.min.z);L<=w;L++)if(o[T+L*r].some(v))return!0;return a.some(v)}}function tm(s,e){const t=new Map,n=[],i=[],r=new O,o=new O,a=new _t,c=new Un,l=new WeakMap;let u=0,f=-1/0;function h(g,p,S,_,v,C){g.getCenter(r).applyMatrix4(p),g.getSize(o).multiplyScalar(.5);const w=p.elements,T=Math.abs(w[1])*o.x+Math.abs(w[5])*o.y+Math.abs(w[9])*o.z;if(T<.025&&C?.userData.collision!==!0||!Number.isFinite(T+r.x+r.y+r.z))return;const L=n[u]??={};L.x=r.x,L.z=r.z,L.bottom=r.y-T,L.top=r.y+T,L.playerOnly=v;const R=Math.hypot(w[0],w[2]),A=L.u=R>1e-5?w[0]/R:1,z=L.v=R>1e-5?w[2]/R:0,N=(he,Ie)=>Math.abs(he*w[0]+Ie*w[2])*o.x+Math.abs(he*w[4]+Ie*w[6])*o.y+Math.abs(he*w[8]+Ie*w[10])*o.z;if(L.width=N(A,z),L.depth=N(-z,A),!Number.isFinite(L.width+L.depth)||Math.max(L.width,L.depth)<.035)return;L.round=_||S&&Math.abs(L.width-L.depth)<.12*Math.max(L.width,L.depth),_&&(L.width=Math.min(T*.36,Math.max(L.width,L.depth)));const k=Math.abs(w[1])+Math.abs(w[9])>1e-4,H=C&&!S&&C.geometry.type!=="BoxGeometry";C&&(k||H&&Math.max(L.width,L.depth)>.65)&&(L.geometry=C.geometry,(L.matrix??=new _t).copy(p)),u++;const q=(L.round?L.width:Math.abs(A)*L.width+Math.abs(z)*L.depth)+Ou,X=(L.round?L.width:Math.abs(z)*L.width+Math.abs(A)*L.depth)+Ou,K=Math.floor((L.x-q)/go),j=Math.floor((L.x+q)/go),oe=Math.floor((L.z-X)/go),fe=Math.floor((L.z+X)/go);if(!Number.isSafeInteger(K)||!Number.isSafeInteger(oe)||!Number.isSafeInteger(j)||!Number.isSafeInteger(fe)||(j-K+1)*(fe-oe+1)>64){i.push(L);return}for(let he=K;he<=j;he++)for(let Ie=oe;Ie<=fe;Ie++){const ze=zp(he,Ie),ue=t.get(ze);ue?ue.push(L):t.set(ze,[L])}}function m(g,p){const S=g.geometry;if(!S.attributes.position||!S.drawRange.count)return;if(g.userData.collision!==!0){const v=C=>C.visible&&C.opacity>.05&&(!C.transparent||C.depthWrite||C.opacity>.8);if(Array.isArray(g.material)?!g.material.some(v):!v(g.material))return}if(S.boundingBox||S.computeBoundingBox(),!S.boundingBox||S.boundingBox.isEmpty())return;const _=S.type==="SphereGeometry"||S.type==="CylinderGeometry"||S.type==="CapsuleGeometry";if(g instanceof Bi)for(let v=0;v<g.count;v++)g.getMatrixAt(v,a),h(S.boundingBox,a.premultiply(g.matrixWorld),_,!1,p,g);else if(g instanceof $a){const v=g.skeleton?.bones[0],C=g.skeleton?.boneInverses[0];v&&C&&g.bindMode===rf?(v.updateWorldMatrix(!0,!1),a.multiplyMatrices(v.matrixWorld,C).multiply(g.bindMatrix)):a.copy(g.matrixWorld),h(S.boundingBox,a,!0,!0,p)}else h(S.boundingBox,g.matrixWorld,_,!1,p,g)}function x(g,p){if(!(!g.visible||g.userData.collision===!1||g.userData.decoration===!0)){g instanceof ut&&m(g,p);for(const S of g.children)x(S,p)}}function b(g){f=g;for(const[p,S]of t)S.length?S.length=0:t.delete(p);for(let p=0;p<u;p++)n[p].geometry=void 0;i.length=u=0;for(const{node:p,playerOnly:S}of e)p.parent!==s||!p.visible||(p.updateWorldMatrix(!0,!0),x(p,S))}return(g,p,S,_,v,C)=>{if(!e.length)return!1;f!==g&&b(g);function w(T){if(!C&&T.playerOnly||_+.06>=T.top||_+v+.13<=T.bottom||Cb(T,p,S)>=Ou)return!1;if(T.geometry&&T.matrix){const R=T.geometry;let A=l.get(R);return A||(A=Pb(R),l.set(R,A)),c.min.set(p-.24,_+.06,S-.24),c.max.set(p+.24,_+v+.13,S+.24),A(c,T.matrix)}return!0}return!!t.get(zp(Math.floor(p/go),Math.floor(S/go)))?.some(w)||i.some(w)}}function Lb(){const s=document.querySelector("#app"),e=new Tb({antialias:!0,alpha:!1}),t=e.domElement;t.style.touchAction="none",s.appendChild(t);const n=new D0,i=new Xn(68,1,.08,1200);function r(){const a=Math.max(1,s.clientWidth),c=Math.max(1,s.clientHeight);e.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(3e6/(a*c)))),e.setSize(a,c,!1),i.aspect=a/c,i.updateProjectionMatrix()}return r(),new ResizeObserver(r).observe(s),{scene:n,camera:i,renderer:e,canvas:t,options:{scene:n,camera:i,renderer:e},bridge:void 0,player:void 0,nativeCapture:!1,parts:new Map,frame:0,time:0,levelVersion:0,build:void 0,place:a=>{},finish:(a,c)=>{},turnStart:void 0,ground:(a,c,l)=>0,support:(a,c,l)=>Et.ground(a,c,l),collisions:(a,c,l,u)=>!1,solids:tm(n,[]),blocks(a,c,l,u){if(Et.collisions(a,c,l,u))return!0;for(const[f,h]of Et.parts)if(!bh.has(f)&&h.value.blocks?.(a,c,l,u))return!0;return Et.solids(Et.time,a,c,l??Et.ground(a,c),u??1.62,l===void 0?void 0:Et.player?.position)}}}const Et=Lb(),bh=new Set(["mountains","valley","water","grass","summer","gameCompanion","player","site","pulse","hand","sound","swing","direction"]),Ib=new Set(["boat","rowing","rowingChallenge"]);function Op(s,e){return bh.has(s)?[]:e.nodes.filter(t=>t.visible&&(t instanceof tt||t instanceof ut))}function Bp(s,e,t=!0){try{e==="player"?s.value.dispose(t):s.value.dispose()}catch(n){console.warn(n)}for(const n of s.nodes)n.parent===Et.scene&&n.removeFromParent()}function Db(){const s=new Map,e=[];let t=!1;const n=new Set(Et.scene.children),{ground:i,collisions:r,time:o}=Et,{background:a,fog:c,environment:l}=Et.scene,u=Et.player?.snapshot(),{enabled:f,type:h,autoUpdate:m,needsUpdate:x}=Et.renderer.shadowMap,b=Et.camera.clone(),g=Et.canvas.parentElement,p=new Set(Array.from(g.children));queueMicrotask(()=>{if(!t){for(const[C,w]of[...s].reverse())Et.parts.get(C)!==w&&Bp(w,C);Object.assign(Et,{ground:i,collisions:r,time:o}),Object.assign(Et.scene,{background:a,fog:c,environment:l}),Object.assign(Et.renderer.shadowMap,{enabled:f,type:h,autoUpdate:m,needsUpdate:x}),u&&Et.player?.restore(u),Et.camera.copy(b,!1);for(const C of[...Et.scene.children])n.has(C)||C.removeFromParent();for(const C of Array.from(g.children))p.has(C)||C.remove()}});function S(C,w,...T){if(s.has(C))throw new Error("Duplicate part: "+C);const L=Et.parts.get(C),R=L?.create===w&&L.args.length===T.length&&T.every((N,k)=>Object.is(N,L.args[k])),A=Et.scene.children.length,z=R?L:{create:w,args:T,value:w(...T),nodes:Et.scene.children.slice(A)};if(!R){const N=Op(C,z);for(const k of N)k.userData.summerPart=C;Et.bridge&&e.push(...N)}return s.set(C,z),z.value}function _(C,w,T,L){for(const[k,H]of s){const q=Et.parts.get(k);if(!q||q===H||k==="player")continue;const X=q.value,K=H.value;X.snapshot&&K.restore&&K.restore(X.snapshot())}C&&Et.player!==C&&(u?C.restore(u):Et.nativeCapture&&C.restore({...C.snapshot(),nativeCapture:!0}));const R=s.get("game"),A=R&&R!==Et.parts.get("game")?1/60:0;Et.bridge&&L?.(A,Et.bridge.getMode()==="play");const z=[];for(const[k,H]of s){if(bh.has(k)||Ib.has(k)||H.value.blocks||H.value.collision===!1)continue;const q=H.args.includes(Et.blocks);for(const X of H.nodes)z.push({node:X,playerOnly:q})}const N=tm(Et.scene,z);t=!0;for(const[k,H]of[...Et.parts].reverse())s.get(k)!==H&&Bp(H,k,!!C);Et.player=C,Et.parts=s,Et.solids=N,Et.build=T,Et.renderer.shadowMap.needsUpdate=!0,Object.assign(Et.options,w),Et.bridge?Et.bridge.refreshSceneTree():Et.bridge=Rb(Et.options);for(const k of e)k.parent&&T(k);return n.size,cancelAnimationFrame(Et.frame),Et.bridge}function v(C){for(const w of C){const T=w.slice(4,-3).toLowerCase().replace(/s$/,"");for(const[L,R]of Et.parts){if(L.toLowerCase().replace(/s$/,"")!==T)continue;const A=Op(L,R)[0];if(A)return A}}}return{view:Et,part:S,commit:_,subject:v,current:()=>Et.parts===s}}function Nb(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new on;let l=0;for(let u=0;u<s.length;++u){const f=s[u];let h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m])}if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(t){let u=0;const f=[];for(let h=0;h<s.length;++h){const m=s[h].index;for(let x=0;x<m.count;++x)f.push(m.getX(x)+u);u+=s[h].attributes.position.count}c.setIndex(f)}for(const u in r){const f=Hp(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){const m=[];for(let b=0;b<o[u].length;++b)m.push(o[u][b][h]);const x=Hp(m);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(x)}}return c}function Hp(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new mn(o,t,n);let c=0;for(let l=0;l<s.length;++l){const u=s[l];if(u.isInterleavedBufferAttribute){const f=c/t;for(let h=0,m=u.count;h<m;h++)for(let x=0;x<t;x++){const b=u.getComponent(h,x);a.setComponent(h+f,x,b)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Vp(s,e){if(e===Tg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Nf||e===b0){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Nf)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class nm extends jo{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ob(t)}),this.register(function(t){return new Bb(t)}),this.register(function(t){return new $b(t)}),this.register(function(t){return new Kb(t)}),this.register(function(t){return new Zb(t)}),this.register(function(t){return new Vb(t)}),this.register(function(t){return new Gb(t)}),this.register(function(t){return new Wb(t)}),this.register(function(t){return new Xb(t)}),this.register(function(t){return new zb(t)}),this.register(function(t){return new qb(t)}),this.register(function(t){return new Hb(t)}),this.register(function(t){return new jb(t)}),this.register(function(t){return new Yb(t)}),this.register(function(t){return new Fb(t)}),this.register(function(t){return new Jb(t)}),this.register(function(t){return new Qb(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=za.extractUrlBase(e);o=za.resolveURL(l,this.path)}else o=za.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new j0(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===im){try{o[Wt.KHR_BINARY_GLTF]=new eM(e)}catch(f){i&&i(f);return}r=JSON.parse(o[Wt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new dM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case Wt.KHR_MATERIALS_UNLIT:o[f]=new kb;break;case Wt.KHR_DRACO_MESH_COMPRESSION:o[f]=new tM(r,this.dracoLoader);break;case Wt.KHR_TEXTURE_TRANSFORM:o[f]=new nM;break;case Wt.KHR_MESH_QUANTIZATION:o[f]=new iM;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Ub(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Wt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Fb{constructor(e){this.parser=e,this.name=Wt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new gt(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],pi);const f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new mr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new $0(u),l.distance=f;break;case"spot":l=new Ax(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Hs(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class kb{constructor(){this.name=Wt.KHR_MATERIALS_UNLIT}getMaterialType(){return Cn}extendParams(e,t,n){const i=[];e.color=new gt(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],pi),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Rn))}return Promise.all(i)}}class zb{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Ob{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ss}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new nt(a,a)}return Promise.all(r)}}class Bb{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ss}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Hb{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ss}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class Vb{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ss}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new gt(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],pi)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Rn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Gb{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ss}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class Wb{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ss}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new gt().setRGB(a[0],a[1],a[2],pi),Promise.all(r)}}class Xb{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ss}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class qb{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ss}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new gt().setRGB(a[0],a[1],a[2],pi),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Rn)),Promise.all(r)}}class Yb{constructor(e){this.parser=e,this.name=Wt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ss}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class jb{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ss}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class $b{constructor(e){this.parser=e,this.name=Wt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class Kb{constructor(e){this.parser=e,this.name=Wt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Zb{constructor(e){this.parser=e,this.name=Wt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Jb{constructor(e){this.name=Wt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,f=i.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,i.mode,i.filter).then(function(m){return m.buffer}):o.ready.then(function(){const m=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(m),u,f,h,i.mode,i.filter),m})})}else return null}}class Qb{constructor(e){this.name=Wt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Ni.TRIANGLES&&l.mode!==Ni.TRIANGLE_STRIP&&l.mode!==Ni.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,m=[];for(const x of f){const b=new _t,g=new O,p=new Ms,S=new O(1,1,1),_=new Bi(x.geometry,x.material,h);for(let v=0;v<h;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&S.fromBufferAttribute(c.SCALE,v),_.setMatrixAt(v,b.compose(g,p,S));for(const v in c)if(v==="_COLOR_0"){const C=c[v];_.instanceColor=new Ff(C.array,C.itemSize,C.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&x.geometry.setAttribute(v,c[v]);un.prototype.copy.call(_,x),this.parser.assignFinalMaterial(_),m.push(_)}return u.isGroup?(u.clear(),u.add(...m),u):m[0]}))}}const im="glTF",Ma=12,Gp={JSON:1313821514,BIN:5130562};class eM{constructor(e){this.name=Wt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ma),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==im)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ma,r=new DataView(e,Ma);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Gp.JSON){const l=new Uint8Array(e,Ma+o,a);this.content=n.decode(l)}else if(c===Gp.BIN){const l=Ma+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class tM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Wt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const f=Wf[u]||u.toLowerCase();a[f]=o[u]}for(const u in e.attributes){const f=Wf[u]||u.toLowerCase();if(o[u]!==void 0){const h=n.accessors[e.attributes[u]],m=Po[h.componentType];l[f]=m.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){i.decodeDracoFile(u,function(m){for(const x in m.attributes){const b=m.attributes[x],g=c[x];g!==void 0&&(b.normalized=g)}f(m)},a,l,pi,h)})})}}class nM{constructor(){this.name=Wt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class iM{constructor(){this.name=Wt.KHR_MESH_QUANTIZATION}}class sm extends Qa{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,f=(n-t)/u,h=f*f,m=h*f,x=e*l,b=x-l,g=-2*m+3*h,p=m-h,S=1-g,_=p-h+f;for(let v=0;v!==a;v++){const C=o[b+v+a],w=o[b+v+c]*u,T=o[x+v+a],L=o[x+v]*u;r[v]=S*C+_*w+g*T+p*L}return r}}const sM=new Ms;class rM extends sm{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return sM.fromArray(r).normalize().toArray(r),r}}const Ni={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Po={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wp={9728:di,9729:vi,9984:f0,9985:ol,9986:Pa,9987:Vs},Xp={33071:ur,33648:ml,10497:_s},Bu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Wf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},sr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},oM={CUBICSPLINE:void 0,LINEAR:Va,STEP:Ha},Hu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function aM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Bn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ys})),s.DefaultMaterial}function Er(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Hs(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function cM(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const f=e[l];if(n){const h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(h)}if(i){const h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(h)}if(r){const h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],f=l[1],h=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function lM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function uM(s){let e;const t=s.extensions&&s.extensions[Wt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Vu(t.attributes):e=s.indices+":"+Vu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Vu(s.targets[n]);return e}function Vu(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Xf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function fM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const hM=new _t;class dM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ub,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new mh(this.options.manager):this.textureLoader=new Lx(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new j0(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Er(r,a,i),Hs(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Wt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(za.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Bu[i.type],a=Po[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new mn(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Bu[i.type],l=Po[i.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=i.byteOffset||0,m=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0;let b,g;if(m&&m!==f){const p=Math.floor(h/m),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let _=t.cache.get(S);_||(b=new l(a,p*m,i.count*m/u),_=new rh(b,m/u),t.cache.add(S,_)),g=new Ur(_,c,h%m/u,x)}else a===null?b=new l(i.count*c):b=new l(a,h,i.count*c),g=new mn(b,c,x);if(i.sparse!==void 0){const p=Bu.SCALAR,S=Po[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,C=new S(o[1],_,i.sparse.count*p),w=new l(o[2],v,i.sparse.count*c);a!==null&&(g=new mn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,L=C.length;T<L;T++){const R=C[T];if(g.setX(R,w[T*c]),c>=2&&g.setY(R,w[T*c+1]),c>=3&&g.setZ(R,w[T*c+2]),c>=4&&g.setW(R,w[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=x}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const h=(r.samplers||{})[o.sampler]||{};return u.magFilter=Wp[h.magFilter]||vi,u.minFilter=Wp[h.minFilter]||Vs,u.wrapS=Xp[h.wrapS]||_s,u.wrapT=Xp[h.wrapT]||_s,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==di&&u.minFilter!==vi,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;const h=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(h),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(f){return new Promise(function(h,m){let x=h;t.isImageBitmapLoader===!0&&(x=function(b){const g=new Tn(b);g.needsUpdate=!0,h(g)}),t.load(za.resolveURL(f,r.path),x,void 0,m)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),Hs(f,o),f.userData.mimeType=o.mimeType||fM(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Wt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Wt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Wt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new k0,zi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new wl,zi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Bn}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[Wt.KHR_MATERIALS_UNLIT]){const f=i[Wt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{const f=r.pbrMetallicRoughness||{};if(a.color=new gt(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){const h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],pi),a.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,Rn)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ti);const u=r.alphaMode||Hu.OPAQUE;if(u===Hu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Hu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Cn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new nt(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Cn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Cn){const f=r.emissiveFactor;a.emissive=new gt().setRGB(f[0],f[1],f[2],pi)}return r.emissiveTexture!==void 0&&o!==Cn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Rn)),Promise.all(l).then(function(){const f=new o(a);return r.name&&(f.name=r.name),Hs(f,r),t.associations.set(f,{materials:e}),r.extensions&&Er(i,f,r),f})}createUniqueName(e){const t=ln.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Wt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return qp(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=uM(l),f=i[u];if(f)o.push(f.promise);else{let h;l.extensions&&l.extensions[Wt.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=qp(new on,l,t),i[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?aM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let m=0,x=u.length;m<x;m++){const b=u[m],g=o[m];let p;const S=l[m];if(g.mode===Ni.TRIANGLES||g.mode===Ni.TRIANGLE_STRIP||g.mode===Ni.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new $a(b,S):new ut(b,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Ni.TRIANGLE_STRIP?p.geometry=Vp(p.geometry,b0):g.mode===Ni.TRIANGLE_FAN&&(p.geometry=Vp(p.geometry,Nf));else if(g.mode===Ni.LINES)p=new lh(b,S);else if(g.mode===Ni.LINE_STRIP)p=new ch(b,S);else if(g.mode===Ni.LINE_LOOP)p=new I1(b,S);else if(g.mode===Ni.POINTS)p=new uh(b,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&lM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Hs(p,r),g.extensions&&Er(i,p,g),t.assignFinalMaterial(p),f.push(p)}for(let m=0,x=f.length;m<x;m++)t.associations.set(f[m],{meshes:e,primitives:m});if(f.length===1)return r.extensions&&Er(i,f[0],r),f[0];const h=new tt;r.extensions&&Er(i,h,r),t.associations.set(h,{meshes:e});for(let m=0,x=f.length;m<x;m++)h.add(f[m]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xn(ii.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new xh(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Hs(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const f=o[l];if(f){a.push(f);const h=new _t;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ah(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let f=0,h=i.channels.length;f<h;f++){const m=i.channels[f],x=i.samplers[m.sampler],b=m.target,g=b.node,p=i.parameters!==void 0?i.parameters[x.input]:x.input,S=i.parameters!==void 0?i.parameters[x.output]:x.output;b.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",S)),l.push(x),u.push(b))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){const h=f[0],m=f[1],x=f[2],b=f[3],g=f[4],p=[];for(let S=0,_=h.length;S<_;S++){const v=h[S],C=m[S],w=x[S],T=b[S],L=g[S];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const R=n._createAnimationTracks(v,C,w,T,L);if(R)for(let A=0;A<R.length;A++)p.push(R[A])}return new yx(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(m){m.isSkinnedMesh&&m.bind(h,hM)});for(let m=0,x=f.length;m<x;m++)u.add(f[m]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new F0:l.length>1?u=new tt:l.length===1?u=l[0]:u=new un,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=o),Hs(u,r),r.extensions&&Er(n,u,r),r.matrix!==void 0){const f=new _t;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new tt;n.name&&(r.name=i.createUniqueName(n.name)),Hs(r,n),n.extensions&&Er(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,f=c.length;u<f;u++)r.add(c[u]);const l=u=>{const f=new Map;for(const[h,m]of i.associations)(h instanceof zi||h instanceof Tn)&&f.set(h,m);return u.traverse(h=>{const m=i.associations.get(h);m!=null&&f.set(h,m)}),f};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];sr[r.path]===sr.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(a);let l;switch(sr[r.path]){case sr.weights:l=Oo;break;case sr.rotation:l=Bo;break;case sr.position:case sr.scale:l=Ho;break;default:switch(n.itemSize){case 1:l=Oo;break;case 2:case 3:default:l=Ho;break}break}const u=i.interpolation!==void 0?oM[i.interpolation]:Va,f=this._getArrayFromAccessor(n);for(let h=0,m=c.length;h<m;h++){const x=new l(c[h]+"."+sr[r.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Xf(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Bo?rM:sm;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function pM(s,e,t){const n=e.attributes,i=new Un;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),a.normalized){const u=Xf(Po[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new O,c=new O;for(let l=0,u=r.length;l<u;l++){const f=r[l];if(f.POSITION!==void 0){const h=t.json.accessors[f.POSITION],m=h.min,x=h.max;if(m!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(x[2]))),h.normalized){const b=Xf(Po[h.componentType]);c.multiplyScalar(b)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new ns;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function qp(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=Wf[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Qt.workingColorSpace!==pi&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qt.workingColorSpace}" not supported.`),Hs(s,e),pM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?cM(s,e.targets,t):s})}const Zi=Math.PI*2,tn=(s,e,t)=>Math.min(t,Math.max(e,s)),ps=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n)),ft=(s,e)=>s+Math.random()*(e-s);function xo(s,e,t){let n=(e-s+Math.PI)%Zi;return n<0&&(n+=Zi),n-=Math.PI,s+n*t}function Yp(s){return 1+(2.4+1)*Math.pow(s-1,3)+2.4*Math.pow(s-1,2)}function wa(s){let e=s;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const ms=[{id:"wheat",name:"Trigo",icon:"🌾",cost:2,sell:6,grow:9,stageNames:["semilla","crecimiento","listo"]},{id:"carrot",name:"Zanahoria",icon:"🥕",cost:5,sell:14,grow:15,stageNames:["semilla","crecimiento","listo"]},{id:"berry",name:"Fresa",icon:"🍓",cost:9,sell:24,grow:21,stageNames:["semilla","crecimiento","listo"]},{id:"pumpkin",name:"Calabaza",icon:"🎃",cost:12,sell:30,grow:18,stageNames:["semilla","crecimiento","listo"]},{id:"melon",name:"Melón",icon:"🍈",cost:15,sell:35,grow:20,stageNames:["semilla","crecimiento","listo"]}],jp=[{id:"carpa",name:"Carpa",icon:"🐟",value:10,weight:.55},{id:"trucha",name:"Trucha",icon:"🐠",value:18,weight:.32},{id:"dorado",name:"Pez dorado",icon:"🐡",value:40,weight:.13}],mM=()=>{let s=Math.random();for(const e of jp)if(s-=e.weight,s<=0)return e;return jp[0]},Gu="untitled-farm-save-v1",Sa=[1,2,4,8],gM=({scene:s,camera:e,canvas:t,hud:n,keys:i,pressed:r,on:o,signal:a})=>{n.style.fontFamily='"Arial Rounded MT Bold", "Trebuchet MS", "Segoe UI", system-ui, sans-serif';const c=document.createElement("style");c.textContent=`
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
`,n.appendChild(c);const l='<svg class="farm-leaf" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 3.2C11 3.2 3.8 8.2 3.8 16.2c0 1.6.4 3 1.2 4.1 1-5.7 4.1-9.8 9.6-12.4-4.9 3.1-7.8 7-8.8 12.9.9.4 1.9.6 2.9.6 7.6 0 11.9-7.5 11.9-18.2z" fill="#5fc24e" stroke="#2c7427" stroke-width="1.5" stroke-linejoin="round"/><path d="M5.4 20.4c2.5-5.5 6.4-9.4 11.8-11.9" fill="none" stroke="#2c7427" stroke-width="1.4" stroke-linecap="round"/></svg>',u=(d,E)=>{const P=document.createElement(d);return P.className=E,n.appendChild(P),P};let f=540,h=!1;const m=u("div","farm-wallet"),x=document.createElement("div");x.className="farm-coin",x.innerHTML=`<span class="badge">${l}</span><span class="v">30</span>`,m.appendChild(x);const b=x.querySelector(".v"),g=document.createElement("div");g.className="farm-chip farm-lvl",g.textContent="🛖 Choza · nivel 1",m.appendChild(g);const p=u("div","farm-status"),S=document.createElement("div");S.className="farm-chip farm-clock";const _=h?"🌧️":"☀️";S.innerHTML=`<span class="clock-v">${_} Día ${Math.floor(f/1440)+1} · ${String(Math.floor(f%1440/60)).padStart(2,"0")}:${String(Math.floor(f%60)).padStart(2,"0")}</span>`,p.appendChild(S);const v=S.querySelector(".clock-v"),C=document.createElement("div");C.className="farm-chip farm-pantry",p.appendChild(C);const w=document.createElement("div");w.className="farm-tools",p.appendChild(w);const T=(d,E,P)=>{const G=document.createElement("button");return G.type="button",G.className="farm-tool",G.textContent=d,G.title=E,G.addEventListener("pointerdown",te=>te.preventDefault()),G.addEventListener("click",()=>{jr(),P()}),w.appendChild(G),G},L=T("⏸️","Pausar (P)",()=>ed(!Cs)),R=T("⏩ 1x","Velocidad del tiempo (T)",()=>td()),A=T("🎵","Sonido ambiente (M)",()=>nd());T("↺","Nueva partida (borra el guardado)",()=>{if(window.confirm("¿Empezar una granja nueva? Se borrará tu progreso guardado.")){jh=!0;try{localStorage.removeItem(Gu)}catch{}location.reload()}});const z=u("div","farm-chip farm-goal"),N=u("div","farm-toast"),k=u("div","farm-paused");k.innerHTML="<b>⏸️ PAUSA</b><small>Pulsa P o ▶️ para continuar</small>";const H=u("div","farm-intro");H.innerHTML=`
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
    </div>`;const q=H.querySelector("#farm-intro-btn"),X=u("div","farm-seeds"),K=u("div","farm-hint");K.innerHTML="<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> moverse <i>·</i> <kbd>E</kbd> interactuar <i>·</i> <kbd>1</kbd>-<kbd>5</kbd> semilla/cargar <i>·</i> <kbd>F</kbd> comedero <i>·</i> <kbd>P</kbd> pausa <i>·</i> <kbd>T</kbd> velocidad <i>·</i> <kbd>M</kbd> sonido";const j=u("div","farm-prompt"),oe=u("div","farm-water");oe.style.cssText='position:absolute;top:14px;right:14px;padding:8px 12px;border-radius:999px;background:rgba(255,250,235,.94);color:#2f6f93;font:800 14px/1 "Trebuchet MS",system-ui,sans-serif;box-shadow:0 4px 12px rgba(0,0,0,.12);pointer-events:none;z-index:6',n.appendChild(oe);const fe=[];ms.forEach((d,E)=>{const P=document.createElement("button");P.type="button",P.className="farm-seed",P.innerHTML=`<span class="key">${E+1}</span><span class="ico">${d.icon}</span><span class="nm">${d.name}</span><span class="pr"><b>${d.cost} ${l}</b> → +${d.sell-d.cost}</span>`,P.addEventListener("pointerdown",G=>G.preventDefault()),P.addEventListener("click",()=>{Rs=E,vc(),jr()}),X.appendChild(P),fe.push(P)});const he=d=>{const E=document.createElement("div");return E.className="farm-bubble",E.textContent=d,n.appendChild(E),E},Ie=he("⬆️"),ze=(d,E,P,G=1,te=1)=>{const ee=document.createElement("canvas");ee.width=d,ee.height=E,P(ee.getContext("2d"));const ye=new zf(ee);return ye.colorSpace=Rn,ye.wrapS=ye.wrapT=_s,ye.repeat.set(G,te),ye.anisotropy=4,ye},ue=ze(256,256,d=>{d.fillStyle="#8ccf5c",d.fillRect(0,0,256,256);for(let G=0;G<8;G+=2)d.fillStyle="rgba(255,255,255,0.055)",d.fillRect(0,G*32,256,32);for(let G=1;G<8;G+=2)d.fillStyle="rgba(20,80,20,0.05)",d.fillRect(0,G*32,256,32);const E=wa(7),P=["#7fc252","#97d769","#84c857","#a2dd75","#74b74c","#8fd260"];for(let G=0;G<1100;G++)d.fillStyle=P[Math.floor(E()*P.length)],d.globalAlpha=.35+E()*.4,d.fillRect(E()*256,E()*256,1.5+E()*2.5,2+E()*4);d.globalAlpha=1},15,12),Me=ze(128,128,d=>{d.fillStyle="#7c4e2d",d.fillRect(0,0,128,128);const E=wa(21);for(let P=0;P<4;P++){const G=P*32;d.fillStyle="#61391f",d.fillRect(0,G+20,128,7),d.fillStyle="rgba(255,220,170,0.16)",d.fillRect(0,G+4,128,5)}for(let P=0;P<260;P++)d.fillStyle=E()>.5?"rgba(0,0,0,0.12)":"rgba(255,210,160,0.12)",d.fillRect(E()*128,E()*128,2,2)}),Q=(d,E,P,G,te)=>ze(128,128,ee=>{ee.fillStyle=d,ee.fillRect(0,0,128,128);for(let ye=0;ye<4;ye++){const Pe=ye*32;ee.fillStyle=P,ee.fillRect(0,Pe+1,128,4),ee.fillStyle=E,ee.fillRect(0,Pe+27,128,5);for(let Ue=-1;Ue<5;Ue++){const Oe=Ue*32+(ye%2?16:0);ee.fillStyle=E,ee.fillRect(Oe,Pe,3,32),ee.fillStyle="rgba(0,0,0,0.10)",ee.fillRect(Oe+3,Pe+1,5,30)}}},G,te),se=(()=>{const d=document.createElement("canvas");d.width=256,d.height=96;const E=d.getContext("2d");E.fillStyle="#f9e9c4",E.fillRect(0,0,256,96),E.strokeStyle="#9a6634",E.lineWidth=10,E.strokeRect(5,5,246,86),E.fillStyle="#6b3f1c",E.font='bold 48px "Trebuchet MS", "Segoe UI", sans-serif',E.textAlign="center",E.textBaseline="middle",E.fillText("Mi Granja",128,52);const P=new zf(d);return P.colorSpace=Rn,P})(),y={box:new qs(1,1,1),sph:new Xo(1,16,12),puff:new ph(1,1),cone:new Sl(1,1,12),cyl:new Oi(1,1,1,14),plane:new Xs(1,1),quad:new Xs(1,1).rotateX(-Math.PI/2),ring:new Ja(.46,.6,28)},Fe=new Map,I=(d,E={})=>{const P=`${d}|${E.rough??.85}|${E.metal??0}|${E.emissive??""}|${E.ei??1}|${E.flat?1:0}|${E.map?.uuid??""}|${E.opacity??1}`;let G=Fe.get(P);return G||(G=new Bn({color:d,roughness:E.rough??.85,metalness:E.metal??0,flatShading:!!E.flat,map:E.map??null}),E.emissive!==void 0&&(G.emissive=new gt(E.emissive),G.emissiveIntensity=E.ei??1),E.opacity!==void 0&&(G.transparent=!0,G.opacity=E.opacity),Fe.set(P,G)),G},Xe=new Map,ge=(d,E=1)=>{const P=d+"|"+E;let G=Xe.get(P);return G||(G=new Cn({color:d,transparent:E<1,opacity:E}),Xe.set(P,G)),G},M=(d,E,P,G,te,ee,ye=1,Pe=1,Ue=1,Oe={})=>{const Le=new ut(E,P);return Le.position.set(G,te,ee),Le.scale.set(ye,Pe,Ue),Oe.r&&Le.rotation.set(Oe.r[0],Oe.r[1],Oe.r[2]),Le.castShadow=Oe.s!==!1,Le.receiveShadow=!!Oe.rec,d.add(Le),Le},V=ze(1,256,d=>{const E=d.createLinearGradient(0,0,0,256);E.addColorStop(0,"#7ec8f2"),E.addColorStop(.45,"#bfe8ff"),E.addColorStop(.78,"#eaf8ff"),E.addColorStop(1,"#f8fff0"),d.fillStyle=E,d.fillRect(0,0,1,256)});s.background=V,s.fog=new pr(13625855,35,95);const xe=new Ya(16774878,7317594,1.35);s.add(xe);const ae=new mr(16770736,2.65);ae.position.set(-16,26,12),ae.target.position.set(1,0,-.5),ae.castShadow=!0,ae.shadow.mapSize.set(2048,2048),ae.shadow.camera.left=-26,ae.shadow.camera.right=26,ae.shadow.camera.top=24,ae.shadow.camera.bottom=-24,ae.shadow.camera.near=6,ae.shadow.camera.far=75,ae.shadow.bias=-5e-4,ae.shadow.normalBias=.02,s.add(ae,ae.target);const Ne=new mr(14217215,.55);Ne.position.set(18,14,-10),s.add(Ne);const Ee=new mr(16767144,.25);Ee.position.set(-10,10,-18),s.add(Ee),M(s,y.plane,I(16777215,{map:ue,rough:1}),2,0,-8.75,70,53.5,1,{r:[-Math.PI/2,0,0],s:!1,rec:!0});const Qe=[I(9161067,{flat:!0,rough:1}),I(8241248,{flat:!0,rough:1}),I(9752692,{flat:!0,rough:1})];M(s,y.sph,Qe[0],7,-.9,-15.5,10,3.9,5.5,{s:!1}),M(s,y.sph,Qe[1],-8,-1,-17.5,11,4.6,6,{s:!1}),M(s,y.sph,Qe[2],20,-.8,-17,9,3.6,5,{s:!1}),M(s,y.sph,Qe[1],-22,-.9,-15.5,9,3.6,5,{s:!1}),M(s,y.sph,Qe[2],-1,-.7,-20,14,3.6,6,{s:!1});const re=I(16777215,{rough:1,flat:!0,emissive:16777215,ei:.15}),F=[],D=(d,E,P,G,te)=>{const ee=new tt;ee.position.set(d,E,P),s.add(ee),M(ee,y.sph,re,0,0,0,1.8*G,.7*G,1.1*G,{s:!1}),M(ee,y.sph,re,-1.2*G,-.05*G,.2*G,1.2*G,.55*G,.9*G,{s:!1}),M(ee,y.sph,re,1.25*G,-.05*G,-.1*G,1.3*G,.58*G,.95*G,{s:!1}),M(ee,y.sph,re,.3*G,.22*G,-.1*G,1*G,.5*G,.8*G,{s:!1}),F.push({g:ee,baseX:d,sp:te,phase:Math.random()*Math.PI*2})};D(-18,14,-28,1.2,.08),D(-2,15.5,-34,1.6,.05),D(16,13.5,-30,1.1,.07),D(28,16,-36,1.8,.04),D(-32,15,-35,1.4,.045);const Z=I(14204810,{rough:1,flat:!0}),pe=I(13610616,{rough:1,flat:!0});M(s,y.box,Z,-3.8,.015,-.2,2.2,.03,4.2,{s:!1,rec:!0,r:[0,.08,0]}),M(s,y.box,pe,-1.4,.015,2.2,2.6,.03,1.6,{s:!1,rec:!0,r:[0,-.12,0]}),M(s,y.box,Z,-6.2,.015,-1.2,1.8,.03,3.8,{s:!1,rec:!0}),M(s,y.box,pe,4.6,.015,3.2,3.2,.03,1.5,{s:!1,rec:!0,r:[0,.18,0]}),M(s,y.box,Z,-9.2,.015,4.8,1.4,.03,2.6,{s:!1,rec:!0,r:[0,-.35,0]});const Ce=I(14275270,{rough:1,flat:!0});for(let d=0;d<5;d++)M(s,y.cyl,Ce,-4.6-d*.55,.03,1.1+d*.52,.28,.06,.24,{s:!1,rec:!0,r:[0,d*.5,0]});const we=[],qe=[{x1:-9.15,x2:-3.25,z1:-8.35,z2:-3.6}],Ye=.3;let de=!1;const We={bed:!1,table:!1,lamp:!1,rug:!1,kitchen:!1},$=(d,E)=>{if(de){const P=d-60,G=E-60;return!!(P<-2.75||P>2.75||G<-2.2||G>2.35||We.bed&&P>-2.8&&P<-1&&G>-2.5&&G<-.2||We.table&&Math.hypot(P-.2,G-.1)<.85||We.kitchen&&P>-3&&P<-1.4&&G>.9&&G<1.8||P>1.45&&P<2.8&&G>-2.3&&G<-1.2)}if(d<-14.5||d>16.5||E<-11.5||E>11.5)return!0;for(const P of qe)if(d>P.x1-Ye&&d<P.x2+Ye&&E>P.z1-Ye&&E<P.z2+Ye)return!0;for(const P of we){const G=d-P.x,te=E-P.z,ee=P.r+Ye;if(G*G+te*te<ee*ee)return!0}if(d>6.1&&d<12.9&&E>-3.6&&E<4.3){const P=d>6.78&&d<12.22&&E>-2.98&&E<3.62,G=d>8.86&&d<10.34&&E>3.3;if(!P&&!G)return!0}return!1},_e=I(9067062),W=[I(5810251,{flat:!0,rough:1}),I(7060824,{flat:!0,rough:1}),I(4888132,{flat:!0,rough:1})],J=(d,E,P,G)=>{const te=new tt;te.position.set(d,0,E),s.add(te),M(te,y.cyl,_e,0,.8*P,0,.17*P,1.6*P,.17*P);const ee=W[G%3],ye=W[(G+1)%3];M(te,y.puff,ee,0,2.3*P,0,1.15*P,.95*P,1.15*P),M(te,y.puff,ye,.7*P,1.9*P,.25*P,.75*P,.65*P,.75*P,{s:!1}),M(te,y.puff,ee,-.65*P,2*P,-.2*P,.72*P,.62*P,.72*P,{s:!1}),M(te,y.puff,ye,.1*P,3*P,-.15*P,.68*P,.58*P,.68*P,{s:!1})};J(-15,-12,1.6,0),J(-9.5,-13.5,1.45,1),J(-3.8,-14.2,1.7,2),J(2.6,-14.6,1.5,0),J(8.5,-13.2,1.6,1),J(14.5,-12.6,1.8,2),J(19.5,-13.4,1.5,0),J(-11.2,-6.6,1.05,1),J(-2.2,-9.4,1.1,2),J(4.3,-9,1,0),J(13.7,-8.2,1.15,1),J(15.3,-3.4,.95,2),J(-13.4,.4,1.1,0),J(16.4,4.6,.95,1),we.push({x:-11.2,z:-6.6,r:.5},{x:-2.2,z:-9.4,r:.5},{x:4.3,z:-9,r:.5},{x:13.7,z:-8.2,r:.55});const ce=wa(31),De=[I(14272674,{rough:1}),I(13482131,{rough:1}),I(14865328,{rough:1})],Be=(d,E)=>M(s,y.cyl,De[Math.floor(ce()*3)],d+(ce()-.5)*.14,.045,E+(ce()-.5)*.1,.42+ce()*.1,.09,.38+ce()*.08,{r:[0,ce()*3,0],s:!1,rec:!0});for(let d=-2.95;d<5.25;d+=.74)Be(-6.2,d);for(let d=-5.45;d<12.3;d+=.74)Be(d,5.6);Be(9.6,4.95),Be(9.6,4.35);const Je=new tt;Je.position.set(10.2,0,6.6),s.add(Je);const Y=new ut(new dh(1,30),I(6078688,{rough:.25,metal:.15,emissive:1926272,ei:.35}));Y.rotation.x=-Math.PI/2,Y.position.y=.03,Y.scale.set(1.85,1.25,1),Y.receiveShadow=!0,Je.add(Y);const ke=I(12105130,{flat:!0,rough:1});for(let d=0;d<7;d++){const E=d/7*Zi+.3;M(Je,y.puff,d%2?ke:I(13026232,{flat:!0,rough:1}),Math.cos(E)*1.9,.1,Math.sin(E)*1.3,.27,.18,.22,{s:!1})}for(let d=0;d<3;d++){const E=d*2.1+.5;M(Je,y.cyl,I(5221964),Math.cos(E)*.9,.055,Math.sin(E)*.6,.26-d*.04,.02,.24,{s:!1})}M(Je,y.sph,I(16773621),.5,.09,.2,.08,.06,.08,{s:!1}),we.push({x:10.2,z:6.6,r:1.8});const ve=M(s,y.cyl,I(7323482,{flat:!0,rough:1}),10.7,.06,6.2,.22,.03,.22,{s:!1});ve.rotation.y=.4,M(s,y.sph,I(16762845,{rough:.7}),10.7,.09,6.2,.06,.04,.06,{s:!1}),M(s,y.cyl,I(7323482,{flat:!0,rough:1}),9.7,.06,7,.16,.03,.16,{s:!1});const Te=new tt;Te.visible=!1,s.add(Te),M(Te,y.sph,I(14698554,{rough:.5}),0,.04,0,.07,.07,.07,{s:!1}),M(Te,y.sph,I(16775920,{rough:.5}),0,.08,0,.05,.05,.05,{s:!1}),M(Te,y.cyl,I(7029800),0,.15,0,.018,.14,.018,{s:!1});const Ze=new ut(y.ring,new Cn({color:16777215,transparent:!0,opacity:.75,depthWrite:!1}));Ze.rotation.x=-Math.PI/2,Ze.position.set(9.6,.045,6.2),Ze.visible=!1,s.add(Ze);const et=I(5217863,{flat:!0,rough:1}),dt=I(6533974,{flat:!0,rough:1}),yt=(d,E,P)=>{M(s,y.puff,et,d,.3*P,E,.5*P,.42*P,.48*P),M(s,y.puff,dt,d+.35*P,.26*P,E+.1*P,.36*P,.32*P,.36*P,{s:!1}),M(s,y.puff,et,d-.32*P,.24*P,E-.05*P,.34*P,.3*P,.34*P,{s:!1})};yt(-8.5,-3.05,.85),yt(-7.55,-3.2,.62),yt(-10,-2.9,.95),yt(13.4,5,.9),yt(5.2,-3.5,.8),yt(-.9,-3.6,.85),yt(-5.4,7.4,.9),M(s,y.puff,ke,-1.2,.16,7.5,.4,.26,.34,{s:!1}),we.push({x:-1.2,z:7.5,r:.3});const Bt=wa(1337),Pt=[16775408,16767050,16224179,16747100,12164336],wt=Pt.map(d=>I(d,{rough:.7,emissive:d,ei:.08})),Xt=I(5217855),Hi=(d,E)=>!(d<-11.2||d>14.4||E<-9||E>7.9||d>-9.9&&d<-2.6&&E>-9&&E<-2.3||d>-3.6&&d<4.7&&E>-2.1&&E<4.4||d>5.9&&d<13.1&&E>-3.9&&E<4.7||Math.abs(d+6.2)<.75&&E>-3.4&&E<6||Math.abs(E-5.6)<.75&&d>-6.9&&d<13||Math.hypot(d-10.2,E-6.6)<2.3||Math.abs(d-9.6)<.6&&E>3.8&&E<6.1);for(let d=0,E=0;d<46&&E<600;E++){const P=-11+Bt()*25.2,G=-8.8+Bt()*16.6;if(!Hi(P,G))continue;d++;const te=.16+Bt()*.14;M(s,y.cyl,Xt,P,te/2,G,.018,te,.018,{s:!1}),M(s,y.sph,wt[Math.floor(Bt()*Pt.length)],P,te+.04,G,.075,.06,.075,{s:!1})}const is=I(10132110,{flat:!0,rough:1}),Pn=I(11710626,{flat:!0,rough:1}),Vi=(d,E,P)=>M(s,y.sph,Math.random()>.5?is:Pn,d,.08*P,E,.28*P,.16*P,.24*P,{s:!1});[[-5.2,-2.8],[-4.6,-2],[-4,-1.1],[-3.2,-.3],[-2.4,.5],[-1.8,1],[-1.2,1.4],[-.6,1.8]].forEach(([d,E],P)=>M(s,y.cyl,I(14207400,{rough:1}),d,.03,E,.28+P%2*.05,.06,.24+P%2*.04,{s:!1,rec:!0})),[[8.8,5.4],[9,7.8],[11.6,7.5],[11.8,5.6],[9.6,5],[10.9,8]].forEach(([d,E],P)=>Vi(d,E,.7+P%3*.25));const Kn=I(6986309,{flat:!0,rough:1});[[9,5.2],[9.3,7.9],[11.5,7.8],[11.7,5.3],[8.6,6.8]].forEach(([d,E],P)=>{M(s,y.cyl,I(8030789),d,.35,E,.02,.7,.02,{s:!1}),M(s,y.sph,Kn,d,.72,E,.07,.16,.07,{s:!1}),P%2===0&&(M(s,y.cyl,I(8030789),d+.08,.28,E+.05,.018,.56,.018,{s:!1}),M(s,y.sph,Kn,d+.08,.58,E+.05,.06,.13,.06,{s:!1}))});const qn=new tt;qn.position.set(-4.4,-.01,-1.6),s.add(qn),M(qn,y.cyl,I(5916210),0,.7,0,.05,1.4,.05),M(qn,y.box,I(6968888),0,1.42,0,.22,.08,.22,{s:!1}),M(qn,y.box,I(16773808,{emissive:16765802,ei:.9,rough:.4}),0,1.58,0,.16,.24,.16,{s:!1}),M(qn,y.box,I(6968888),0,1.74,0,.24,.08,.24,{s:!1}),M(qn,y.sph,I(6968888),0,1.84,0,.08,.1,.08,{s:!1}),we.push({x:-4.4,z:-1.6,r:.22});for(let d=0;d<7;d++){const E=-12+d*2.2;M(s,y.box,I(13148266),E,.32,-8.8,.1,.64,.1,{s:!1}),M(s,y.box,I(13148266),E,.55,-8.8,2.1,.08,.08,{s:!1})}yt(7.5,6.8,.85),yt(12.8,5.8,.7),yt(4.2,-7.8,.9),yt(-12.5,5.5,.8);for(let d=0;d<10;d++){const E=3+Math.random()*8,P=4.5+Math.random()*3.5;M(s,y.sph,wt[Math.floor(Math.random()*Pt.length)],E,.18,P,.075,.06,.075,{s:!1}),M(s,y.cyl,I(5216838),E,.09,P,.018,.18,.018,{s:!1})}const vn=new tt;vn.position.set(-3.9,0,4.68),s.add(vn);for(const d of[-.55,.55])M(vn,y.box,I(9067060),d,.62,0,.1,1.24,.1);M(vn,y.box,I(10512954),0,1.18,0,1.6,.66,.1);const gn=new ut(y.plane,I(16777215,{map:se,rough:.9}));gn.position.set(0,1.18,.056),gn.scale.set(1.5,.58,1),vn.add(gn),we.push({x:-3.9,z:4.68,r:.3});const Jt=new tt;Jt.position.set(-6.2,0,-6),s.add(Jt);const Mn=I(16642521),Ln=I(8145962),si=I(12235430),Gi=I(12086071),yi=I(16767095,{emissive:16758346,ei:.7}),An=I(16777215,{map:Q("#b9533a","#8e3a26","#d97a5a",3.2,1.6),rough:.9}),Wi=I(16777215,{map:Q("#d4643e","#a94527","#e88a62",3,1.5),rough:.9}),Ts=I(16777215,{map:Q("#2f9b97","#1d6f6f","#63c5bd",3,1.5),rough:.9}),B=(d,E,P,G,te,ee,ye,Pe)=>{const Ue=new tt;d.add(Ue);const Oe=P/2,Le=Math.hypot(Oe,te),ne=Math.atan2(te,Oe),Se=M(Ue,y.box,ye,0,G+te/2,ee+Oe/2,E,.16,Le,{r:[ne,0,0]}),$e=M(Ue,y.box,ye,0,G+te/2,ee-Oe/2,E,.16,Le,{r:[-ne,0,0]}),Ke=new Tl;Ke.moveTo(-Oe,0),Ke.lineTo(Oe,0),Ke.lineTo(0,te),Ke.closePath();const ct=new Ka(Ke,{depth:E,bevelEnabled:!1});ct.rotateY(Math.PI/2),ct.translate(-E/2,0,0),M(Ue,ct,Mn,0,G,ee),M(Ue,y.box,I(Pe),0,G+te+.05,ee,E+.14,.16,.3);for(const mt of[-1,1])M(Ue,y.cyl,yi,mt*(E/2+.012),G+te*.4,ee,.21,.05,.21,{r:[0,0,Math.PI/2],s:!1});return{group:Ue,front:Se,back:$e}},ie=(d,E,P,G,te)=>{const ee=new tt;ee.position.set(E,P,G),ee.scale.setScalar(te),d.add(ee),M(ee,y.box,I(16775920),0,0,0,1.16,1.12,.12),M(ee,y.box,yi,0,0,.05,.92,.88,.08,{s:!1}),M(ee,y.box,Ln,0,0,.1,.08,.9,.04,{s:!1}),M(ee,y.box,Ln,0,0,.1,.94,.08,.04,{s:!1}),M(ee,y.box,I(11105343),0,-.66,.16,1.22,.2,.28);for(let ye=0;ye<4;ye++){const Pe=-.42+ye*.28;M(ee,y.sph,I([16739179,16767050,16224179,16777215][ye]),Pe,-.5,.22,.075,.075,.075,{s:!1}),M(ee,y.sph,I(5217855),Pe+.07,-.56,.2,.06,.05,.06,{s:!1})}};M(Jt,y.box,si,0,.2,0,5.8,.4,4.6,{rec:!0}),M(Jt,y.box,Mn,0,1.65,0,5.4,2.5,4.2);for(const d of[-1,1])for(const E of[-1,1])M(Jt,y.box,Ln,d*2.7,1.65,E*2.1,.18,2.5,.18);M(Jt,y.box,Ln,0,2.86,2.12,5.5,.16,.1),M(Jt,y.box,Ln,0,1.46,2.16,1.18,1.92,.16);const be=new tt;be.position.set(-.44,.4,2.25),Jt.add(be),M(be,y.box,Gi,.44,.8,0,.88,1.6,.09),M(be,y.cyl,Gi,.44,1.6,0,.44,.09,.44,{r:[Math.PI/2,0,0]}),M(be,y.box,I(9392424),.44,.62,.05,.88,.08,.03,{s:!1}),M(be,y.box,I(9392424),.44,1.05,.05,.88,.08,.03,{s:!1}),M(be,y.sph,I(15909198,{rough:.35,metal:.6}),.75,.82,.08,.065,.065,.065,{s:!1}),M(Jt,y.box,I(13483944),0,.08,2.62,2.1,.16,.9,{rec:!0}),M(Jt,y.box,I(13000010),0,.17,2.56,1.25,.04,.62,{s:!1}),ie(Jt,-1.65,1.95,2.15,1),ie(Jt,1.65,1.95,2.15,1),M(Jt,y.cyl,Ln,.95,.95,2.72,.05,1.6,.05),M(Jt,y.box,Ln,.82,1.72,2.72,.3,.06,.06,{s:!1}),M(Jt,y.sph,I(16771496,{emissive:16761418,ei:1.1}),.68,1.58,2.72,.11,.15,.11,{s:!1});const Re=B(Jt,6,5,2.9,1.35,-.05,An,9324080),le=new tt;Jt.add(le),M(le,y.box,I(12015679),1.7,3.55,-.85,.55,1.6,.55),M(le,y.box,I(9388591),1.7,4.42,-.85,.7,.16,.7);const je=new tt;Jt.add(je),M(je,y.box,Mn,0,3.65,-.05,4.6,1.5,3.5),M(je,y.box,I(15260093),0,2.97,1.86,5,.16,.5);for(const d of[-1,1])M(je,y.box,Ln,d*2.3,3.65,1.7,.16,1.5,.16);for(const d of[-1,1])M(je,y.box,Ln,d*2.3,3.65,-1.8,.16,1.5,.16);M(je,y.box,Ln,0,4.38,1.73,4.7,.14,.1),ie(je,-1.1,3.76,1.74,.84),ie(je,1.1,3.76,1.74,.84);const ot=B(je,5.6,4.6,4.48,1.5,-.15,Wi,10240809);M(je,y.box,I(12015679),1.45,5.12,-.85,.6,1.7,.6),M(je,y.box,I(9388591),1.45,6.04,-.85,.76,.18,.76);const rt=new tt;Jt.add(rt);const ht=I(15974734,{rough:.35,metal:.6});M(rt,y.box,ht,0,6.06,-.15,5.2,.1,.14,{s:!1}),M(rt,y.cyl,I(14263866,{rough:.4,metal:.5}),0,6.52,-.15,.035,1,.035,{s:!1}),M(rt,y.cone,ht,.16,6.86,-.15,.1,.34,.1,{s:!1,r:[0,0,-Math.PI/2]}),M(rt,y.sph,ht,0,7.04,-.15,.09,.09,.09,{s:!1});for(const d of[-.95,.95])M(rt,y.cyl,Ln,d,1.15,2.72,.06,2.3,.06);for(let d=0;d<6;d++)M(rt,y.box,I(d%2?16774108:14833226),-.92+d*.368,2.46,2.6,.37,.08,1.05,{r:[.33,0,0]});for(let d=0;d<7;d++)M(rt,y.cone,I([16767050,14833226,6538685,16774108,16224179][d%5]),-1.02+d*.34,2.12,3.14,.11,.24,.05,{r:[0,0,Math.PI],s:!1});const Ge=new tt;Ge.position.set(60,0,60),Ge.visible=!1,s.add(Ge);const Tt=ze(128,128,d=>{d.fillStyle="#d8b07a",d.fillRect(0,0,128,128);for(let E=0;E<8;E++)for(let P=0;P<2;P++)d.fillStyle=E%2===0?"#deb782":"#cfa46c",d.fillRect(P*64+(E%2?16:0),E*16,62,14),d.strokeStyle="rgba(120,75,35,0.25)",d.strokeRect(P*64+(E%2?16:0),E*16,62,14)},2,2),xt=ze(128,128,d=>{d.fillStyle="#f6e7c8",d.fillRect(0,0,128,128);for(let E=0;E<220;E++)d.fillStyle="rgba(170,130,80,"+Math.random()*.06+")",d.fillRect(Math.random()*128,Math.random()*128,2,2);d.fillStyle="#e8d3aa",d.fillRect(0,96,128,32),d.fillStyle="#c79a63",d.fillRect(0,94,128,4)},2,1),Ft=I(16777215,{map:Tt,rough:1}),zt=I(16777215,{map:xt,rough:1}),pn=I(15983298,{rough:1}),dn=I(12155466,{rough:1}),Rt=I(9067062,{rough:1});M(Ge,y.box,Ft,0,.05,0,6.4,.1,5.4,{s:!1,rec:!0}),M(Ge,y.box,zt,0,1.5,-2.65,6.4,3,.2,{s:!1,rec:!0}),M(Ge,y.box,zt,-3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),M(Ge,y.box,zt,3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),M(Ge,y.box,pn,-1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),M(Ge,y.box,pn,1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),M(Ge,y.box,pn,0,2.45,2.65,1.2,1.1,.2,{s:!1,rec:!0});const vt=I(10119746,{rough:1});M(Ge,y.box,vt,0,.18,-2.53,6.1,.18,.06,{s:!1}),M(Ge,y.box,vt,-3.03,.18,0,.06,.18,5,{s:!1}),M(Ge,y.box,vt,3.03,.18,0,.06,.18,5,{s:!1}),M(Ge,y.box,vt,-1.9,.18,2.53,2.4,.18,.06,{s:!1}),M(Ge,y.box,vt,1.9,.18,2.53,2.4,.18,.06,{s:!1}),M(Ge,y.box,I(14266490,{rough:1}),0,1.02,-2.54,6,.06,.04,{s:!1}),M(Ge,y.box,I(14266490,{rough:1}),-3.04,1.02,0,.04,.06,5,{s:!1}),M(Ge,y.box,I(14266490,{rough:1}),3.04,1.02,0,.04,.06,5,{s:!1}),M(Ge,y.box,I(13208162),1.5,1.55,-2.53,.6,.9,.04,{s:!1}),M(Ge,y.box,I(15918799),1.5,1.55,-2.5,.48,.74,.03,{s:!1}),M(Ge,y.sph,I(15231610),1.5,1.45,-2.47,.1,.1,.03,{s:!1}),M(Ge,y.sph,I(15900853),1.62,1.55,-2.47,.07,.07,.03,{s:!1}),M(Ge,y.box,I(7250506),1.5,1.28,-2.47,.26,.16,.03,{s:!1}),M(Ge,y.box,Rt,0,2.95,0,6.6,.18,.22,{s:!1}),M(Ge,y.box,Rt,0,2.95,-1.2,6.6,.14,.16,{s:!1}),M(Ge,y.box,Rt,0,2.95,1.2,6.6,.14,.16,{s:!1}),M(Ge,y.box,dn,-1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,.35]}),M(Ge,y.box,dn,1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,-.35]}),M(Ge,y.box,I(15984844,{rough:1}),0,3.05,0,6.2,.08,5.2,{s:!1,rec:!0}),M(Ge,y.box,I(11065584,{emissive:13233407,ei:.7,rough:.2,metal:.05}),-3.04,1.7,-.8,.05,.95,.95,{s:!1}),M(Ge,y.box,I(16774863,{emissive:16771240,ei:.25,rough:.4}),-3.01,1.7,-.8,.04,.82,.82,{s:!1}),M(Ge,y.box,Rt,-3.02,1.7,-.8,.1,1.08,.1,{s:!1}),M(Ge,y.box,Rt,-3.02,1.7,-.8,.1,.1,1.08,{s:!1}),M(Ge,y.box,Rt,-3.02,1.7,-1.28,.12,1.08,.1,{s:!1}),M(Ge,y.box,Rt,-3.02,1.7,-.32,.12,1.08,.1,{s:!1}),M(Ge,y.box,Rt,-3.02,2.2,-.8,.12,.1,1.08,{s:!1}),M(Ge,y.box,Rt,-3.02,1.2,-.8,.12,.1,1.08,{s:!1}),M(Ge,y.box,I(11565642,{rough:1}),-2.92,1.14,-.8,.34,.08,1.2,{s:!1,rec:!0});for(const d of[-1,1]){const E=-.8+d*.24;M(Ge,y.box,I(11035962,{rough:.95}),-2.97,1.7,E,.07,.9,.42,{s:!1}),M(Ge,y.box,I(9392685,{rough:1}),-2.93,1.7,E,.02,.78,.06,{s:!1}),M(Ge,y.box,I(9392685,{rough:1}),-2.93,1.95,E,.02,.06,.3,{s:!1}),M(Ge,y.box,I(9392685,{rough:1}),-2.93,1.45,E,.02,.06,.3,{s:!1})}M(Ge,y.box,I(15902648,{rough:1}),-2.9,1.72,-1.23,.06,1,.22,{s:!1}),M(Ge,y.box,I(15902648,{rough:1}),-2.9,1.72,-.37,.06,1,.22,{s:!1}),M(Ge,y.box,I(15239584,{rough:1}),-2.88,2.18,-.8,.08,.12,1.02,{s:!1}),M(Ge,y.box,I(9067062),-.8,1.85,-2.53,1.1,.8,.06,{s:!1}),M(Ge,y.box,I(12575656),-.8,1.85,-2.5,.92,.62,.04,{s:!1}),M(Ge,y.sph,I(16043866),-.95,1.97,-2.47,.12,.12,.03,{s:!1}),M(Ge,y.box,I(7250506),-.65,1.73,-2.47,.35,.22,.03,{s:!1}),M(Ge,y.box,I(8308978),-.8,1.85,-2.48,.86,.28,.02,{s:!1}),M(Ge,y.box,I(10119743),2.5,1.1,-2.45,.9,.08,.35,{s:!1,rec:!0}),M(Ge,y.cyl,I(13204050),2.5,1.26,-2.45,.12,.2,.12,{s:!1}),M(Ge,y.sph,I(6796372),2.5,1.45,-2.45,.18,.16,.18,{s:!1}),M(Ge,y.sph,I(8834146),2.38,1.5,-2.52,.1,.09,.1,{s:!1});const xn=new ut(y.box,I(13204050,{rough:1}));xn.position.set(0,.06,2.2),xn.scale.set(1.2,.04,.7),xn.receiveShadow=!0,Ge.add(xn);const Lt=new tt;Lt.position.set(0,0,2.56),Ge.add(Lt),M(Lt,y.box,I(8014378,{rough:1}),0,1,0,1.28,2.05,.1,{s:!1}),M(Lt,y.box,I(12086071,{rough:.9}),0,.98,.04,1.05,1.86,.08,{s:!1}),M(Lt,y.box,I(10771248,{rough:.95}),-.24,.98,.09,.08,1.6,.02,{s:!1}),M(Lt,y.box,I(10771248,{rough:.95}),0,.98,.09,.08,1.6,.02,{s:!1}),M(Lt,y.box,I(10771248,{rough:.95}),.24,.98,.09,.08,1.6,.02,{s:!1}),M(Lt,y.box,I(9391914,{rough:1}),0,1.35,.09,.72,.08,.02,{s:!1}),M(Lt,y.box,I(9391914,{rough:1}),0,.62,.09,.72,.08,.02,{s:!1}),M(Lt,y.sph,I(16765802,{rough:.35,metal:.4}),.36,.95,.12,.05,.05,.05,{s:!1});const Yn=new $0(16769704,0,12);Yn.position.set(0,2.6,0),Ge.add(Yn),M(Ge,y.sph,I(16773296,{emissive:16769162,ei:1.2}),0,2.7,0,.18,.12,.18,{s:!1});const ri=new tt;ri.position.set(2.1,0,-1.8),Ge.add(ri),M(ri,y.box,I(10512959,{rough:1}),0,.45,0,1.1,.12,.7,{s:!1,rec:!0});for(const d of[-1,1])for(const E of[-1,1])M(ri,y.box,I(8015406,{rough:1}),d*.45,.22,E*.28,.1,.44,.1,{s:!1});M(ri,y.box,I(15194040,{rough:.8}),0,.56,0,.45,.05,.32,{s:!1}),M(ri,y.cyl,I(12105919,{rough:.4,metal:.5}),-.22,.6,.1,.03,.22,.03,{s:!1,r:[.2,0,.5]});const me={},Mt={bed:()=>{const d=new tt;return d.position.set(-1.9,0,-1.4),Ge.add(d),M(d,y.box,I(9067062),0,.25,0,1.6,.2,2.4,{s:!1,rec:!0}),M(d,y.box,I(15914664),0,.42,.1,1.35,.18,1.9,{s:!1}),M(d,y.box,I(15895712),0,.5,-.45,1.25,.16,.9,{s:!1}),M(d,y.box,I(16774109),0,.58,-.8,.9,.12,.45,{s:!1}),M(d,y.box,I(9067062),0,.75,-1.15,1.7,.9,.12,{s:!1}),d},table:()=>{const d=new tt;return d.position.set(.2,0,.1),Ge.add(d),M(d,y.cyl,I(13208150),0,.55,0,.75,.1,.75,{s:!1,rec:!0}),M(d,y.cyl,I(10119743),0,.28,0,.1,.56,.1,{s:!1}),M(d,y.sph,I(16773580),0,.68,0,.18,.12,.18,{s:!1}),M(d,y.sph,I(15899182),.08,.72,.06,.07,.07,.07,{s:!1}),M(d,y.sph,I(8114010),-.05,.72,.1,.07,.07,.07,{s:!1}),d},lamp:()=>{const d=new tt;return d.position.set(2.5,0,.9),Ge.add(d),M(d,y.cyl,I(10119743),0,.55,0,.08,1.1,.08,{s:!1}),M(d,y.cyl,I(16773304,{emissive:16765802,ei:1.1,rough:.5}),0,1.2,0,.35,.45,.28,{s:!1}),M(d,y.sph,I(16774863,{emissive:16769162,ei:.8}),0,1.2,0,.16,.2,.16,{s:!1}),d},rug:()=>{const d=new tt;return d.position.set(-.2,0,.2),Ge.add(d),M(d,y.cyl,I(15764640,{rough:1}),0,.07,0,1.2,.04,.9,{s:!1,rec:!0}),M(d,y.cyl,I(16774104,{rough:1}),0,.075,0,.75,.04,.55,{s:!1}),d},kitchen:()=>{const d=new tt;return d.position.set(-2.2,0,1.3),Ge.add(d),M(d,y.box,I(12093272),0,.45,0,1.4,.9,.7,{s:!1,rec:!0}),M(d,y.box,I(14140068),0,.92,0,1.45,.08,.75,{s:!1}),M(d,y.box,I(10395302),-.35,.98,.05,.35,.04,.28,{s:!1}),M(d,y.cyl,I(8947856),-.35,1.02,.05,.11,.04,.11,{s:!1}),M(d,y.box,I(8018498),.35,.45,.36,.45,.7,.04,{s:!1}),d}},Ht=()=>{for(const d of Object.keys(We)){const E=We[d],P=!!me[d];E&&!P&&(me[d]=Mt[d]()),!E&&P&&(me[d].removeFromParent(),delete me[d])}};Ht();const At=new tt;At.position.set(-11.2,0,-5.6),s.add(At),M(At,y.box,I(15918799,{rough:1}),0,1.1,0,3.6,2.2,3),M(At,y.box,I(14139285,{rough:1}),0,.1,1.55,1.1,.08,.55,{s:!1}),M(At,y.box,I(8015663,{rough:1}),0,1,1.52,1.05,1.85,.1,{s:!1}),M(At,y.box,I(11102527,{rough:.95}),0,.95,1.56,.86,1.65,.08,{s:!1}),M(At,y.sph,I(16765802,{rough:.4}),.3,.95,1.62,.045,.045,.045,{s:!1}),M(At,y.box,I(8015663),-1.05,1.25,1.52,.1,.85,.1,{s:!1}),M(At,y.box,I(8015663),1.05,1.25,1.52,.1,.85,.1,{s:!1}),M(At,y.box,I(16774064,{emissive:16768901,ei:.9}),1.15,1.35,0,.06,.6,.6,{s:!1}),M(At,y.box,I(8015663),1.15,1.35,0,.1,.68,.08,{s:!1}),M(At,y.box,I(8015663),1.15,1.35,0,.1,.08,.68,{s:!1}),M(At,y.box,I(16774064,{emissive:16768901,ei:.7}),-1.15,1.35,0,.06,.55,.55,{s:!1}),M(At,y.box,I(8015663),-1.15,1.35,0,.1,.62,.08,{s:!1}),M(At,y.box,I(8015663),-1.15,1.35,0,.1,.08,.62,{s:!1}),M(At,y.box,I(5212794,{rough:1}),-.95,2.55,0,2.3,.14,3.5,{s:!1,r:[0,0,.42]}),M(At,y.box,I(5212794,{rough:1}),.95,2.55,0,2.3,.14,3.5,{s:!1,r:[0,0,-.42]}),M(At,y.box,I(8015663),0,2.98,0,.14,.14,3.7,{s:!1}),M(At,y.cyl,I(9067062),1.9,.7,1.2,.06,1.4,.06,{s:!1}),M(At,y.box,I(16181192),1.9,1.45,1.2,1.2,.7,.08,{s:!1}),M(At,y.box,I(13208162),1.9,1.45,1.16,1.32,.82,.04,{s:!1}),M(At,y.cyl,I(14603974),0,3.2,0,.03,.8,.03,{s:!1}),M(At,y.box,I(16767050,{rough:.8}),.28,3.45,0,.55,.32,.04,{s:!1}),qe.push({x1:-11.2-1.8,x2:-11.2+1.8,z1:-5.6-1.6,z2:-5.6+1.6}),M(s,y.cyl,I(16181192,{rough:1}),-9.4,.03,-3.8,.9,.06,.9,{s:!1}),M(s,y.cyl,I(5212794,{rough:1}),-9.4,.04,-3.8,.72,.06,.72,{s:!1}),M(s,y.cyl,I(9067062),-8.9,.9,-3.3,.06,1.8,.06,{s:!1}),M(s,y.box,I(16773320),-8.9,1.75,-3.3,1.1,.7,.08,{s:!1}),M(s,y.box,I(5212794),-8.9,1.75,-3.34,1.2,.8,.04,{s:!1});const ss=()=>{const d=new tt;s.add(d);const E=I(15909775),P=I(5214155),G=I(6968898),te=I(15190378),ee=I(7029800),ye=I(2761504),Pe=[],Ue=[];for(const ne of[-1,1]){const Se=new tt;Se.position.set(ne*.1,.45,0),d.add(Se),M(Se,y.box,G,0,-.16,0,.14,.34,.16),M(Se,y.box,ee,0,-.36,.03,.16,.12,.22,{s:!1}),Pe.push(Se)}const Oe=new tt;d.add(Oe),M(Oe,y.box,P,0,.68,0,.4,.4,.28),M(Oe,y.box,G,0,.5,0,.42,.12,.3);for(const ne of[-1,1]){const Se=new tt;Se.position.set(ne*.28,.8,0),Oe.add(Se),M(Se,y.box,P,0,-.11,0,.12,.24,.14),M(Se,y.sph,E,0,-.27,0,.07,.07,.07,{s:!1}),Ue.push(Se)}const Le=new tt;Le.position.set(0,.95,0),Oe.add(Le),M(Le,y.sph,E,0,.1,0,.2,.2,.18),M(Le,y.cyl,te,0,.24,0,.34,.04,.34),M(Le,y.cyl,te,0,.34,0,.18,.16,.18);for(const ne of[-1,1])M(Le,y.sph,ye,ne*.07,.13,.16,.025,.03,.02,{s:!1});return d.visible=!1,{group:d,legs:Pe,arms:Ue,head:Le}},xr=()=>{for(;na.length<Zn.length;)na.push(ss());for(let d=0;d<na.length;d++)na[d].group.visible=d<Zn.length},Ko=()=>{if(Zn.length>=Wr){Ct.error(),Vt("Ya tienes el máximo de empleados (2)",1.6);return}if(an<Xr){Ct.error(),Ps=.5,Vt(`Te faltan ${Xr-an} 🪙 para contratar`,1.6);return}Mi(-Xr);const d={x:-8.4+Zn.length*.8,z:-2.8,yaw:0,phase:Math.random()*3,move:0,task:"idle",target:-1,workT:0,wait:ft(.5,1.5),tx:-7.8,tz:-2.4,cd:0};Zn.push(d),xr(),en(new O(d.x,1.8,d.z),"👷 ¡Contratado!","#ffe36e",22),Dn(new O(d.x,1,d.z),[16767050,9425770,16777215],14,3),la(),Ct.goal(),ai()},kr=he("👷"),yn=[],Ys=I(6963750,{rough:1}),Cl=I(16777215,{map:Me,rough:1}),tc=[Ys,Ys,Cl,Ys,Ys,Ys],zr=I(16773258,{emissive:16767050,ei:.9,rough:.6});for(let d=0;d<3;d++)for(let E=0;E<4;E++){const P=.6+(E-1.5)*1.85,G=1.15+(d-1)*1.85,te=new tt;te.position.set(P,0,G),s.add(te);const ee=new ut(y.box,tc);ee.position.set(0,.08,0),ee.scale.set(1.35,.16,1.35),ee.receiveShadow=!0,te.add(ee);const ye=I(11039812);M(te,y.box,ye,0,.09,.71,1.48,.13,.09,{s:!1,rec:!0}),M(te,y.box,ye,0,.09,-.71,1.48,.13,.09,{s:!1,rec:!0}),M(te,y.box,ye,.71,.09,0,.09,.13,1.34,{s:!1,rec:!0}),M(te,y.box,ye,-.71,.09,0,.09,.13,1.34,{s:!1,rec:!0});const Pe=new Cn({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}),Ue=new ut(y.ring,Pe);Ue.rotation.x=-Math.PI/2,Ue.position.y=.19,Ue.visible=!1,te.add(Ue);const Oe=new Cn({color:4886754,transparent:!0,opacity:.8,depthWrite:!1}),Le=new ut(y.sph,Oe);Le.scale.set(.1,.15,.1),Le.position.set(0,.25,0),Le&&(Le.visible=!1),te.add(Le);const ne=new tt;ne.visible=!1,te.add(ne),M(ne,y.box,zr,0,.2,.75,1.6,.05,.06,{s:!1}),M(ne,y.box,zr,0,.2,-.75,1.6,.05,.06,{s:!1}),M(ne,y.box,zr,.75,.2,0,.06,.05,1.44,{s:!1}),M(ne,y.box,zr,-.75,.2,0,.06,.05,1.44,{s:!1}),yn.push({x:P,z:G,col:E,row:d,group:te,state:"empty",watered:!1,crop:ms[0],stage:0,t:0,pop:1,cropGroup:null,glow:Ue,glowMat:Pe,waterDrop:Le,sparkleT:ft(.4,1.4),frame:ne})}const Or=new Map,Pl=(d,E)=>{const P=d+E,G=Or.get(P);if(G)return G.clone();const te=new tt;if(d==="wheat")for(let ee=0;ee<8;ee++){const ye=ee/8*Zi+ee%2*.3,Pe=ee===0?0:.34+ee%3*.07,Ue=Math.cos(ye)*Pe,Oe=Math.sin(ye)*Pe,Le=E===0?.18:E===1?.42:.64;M(te,y.cyl,I(E===2?14659131:E===0?9425770:6271050),Ue,Le/2,Oe,.026,Le,.026,{s:!1}),E>=1&&M(te,y.cone,I(E===2?15581519:7322965),Ue+.07,Le*.55,Oe,.04,.2,.04,{s:!1,r:[0,0,-.7]}),E===2&&M(te,y.sph,I(15779407),Ue,Le+.05,Oe,.06,.13,.06,{s:!1})}else if(d==="carrot"){const ee=E===0?3:E===1?5:7,ye=E===0?.15:E===1?.3:.44;for(let Pe=0;Pe<ee;Pe++){const Ue=Pe/ee*Zi+.4,Oe=Pe===0?0:.08;M(te,y.cone,I(E===2?4168252:E===1?6008906:9425770),Math.cos(Ue)*Oe,ye/2,Math.sin(Ue)*Oe,.055,ye,.055,{s:!1,r:[Math.sin(Ue)*.5,0,-Math.cos(Ue)*.5]})}E===2&&M(te,y.sph,I(15764014),0,.07,0,.14,.11,.14,{s:!1})}else if(d==="pumpkin")if(E===0)M(te,y.sph,I(7317578),0,.08,0,.2,.08,.2,{s:!1}),M(te,y.cone,I(8370768),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,-.25]}),M(te,y.cone,I(6989891),.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,.6,-.6]});else if(E===1){M(te,y.sph,I(7250506),0,.14,0,.38,.16,.38,{s:!1});for(let ee=0;ee<5;ee++){const ye=ee/5*Math.PI*2;M(te,y.sph,I(15374895),Math.cos(ye)*.1,.28,Math.sin(ye)*.1,.16,.16,.16,{s:!1})}M(te,y.sph,I(15904069),0,.32,0,.16,.14,.16,{s:!1}),M(te,y.cyl,I(8032058),0,.48,0,.035,.14,.035,{s:!1,r:[.08,0,.05]})}else{for(let ee=0;ee<8;ee++){const ye=ee/8*Math.PI*2,Pe=ee%2===0?15763997:15105302;M(te,y.sph,I(Pe),Math.cos(ye)*.16,.33,Math.sin(ye)*.16,.2,.28,.2,{s:!1})}M(te,y.sph,I(16095786),0,.36,0,.2,.24,.2,{s:!1}),M(te,y.sph,I(14249746),0,.18,0,.28,.1,.28,{s:!1}),M(te,y.cyl,I(7309881),0,.66,0,.055,.2,.05,{s:!1,r:[.12,0,.1]}),M(te,y.cyl,I(8033858),.02,.74,.01,.04,.1,.04,{s:!1,r:[.25,.2,.25]}),M(te,y.sph,I(7646534),.2,.16,.18,.18,.04,.14,{s:!1,r:[.1,.7,0]}),M(te,y.sph,I(6789694),-.24,.14,-.12,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]}),M(te,y.cyl,I(8038474),.1,.1,.22,.015,.22,.015,{s:!1,r:[1.2,.4,.2]})}else if(d==="melon")if(E===0)M(te,y.sph,I(7317578),0,.08,0,.2,.08,.2,{s:!1}),M(te,y.cone,I(8370768),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,.25]}),M(te,y.cone,I(6989891),-.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,-.6,.6]});else if(E===1){M(te,y.sph,I(7250506),0,.14,0,.38,.16,.38,{s:!1}),M(te,y.sph,I(8832095),0,.3,0,.24,.2,.3,{s:!1}),M(te,y.sph,I(7319115),.08,.32,.05,.2,.18,.24,{s:!1});for(let ee=0;ee<3;ee++){const ye=ee/3*Math.PI*2;M(te,y.box,I(5214008),Math.cos(ye)*.1,.31,Math.sin(ye)*.12,.03,.28,.18,{s:!1,r:[0,-ye,0]})}}else{M(te,y.sph,I(6267462),0,.3,0,.46,.3,.56,{s:!1}),M(te,y.sph,I(7649368),.08,.31,.06,.36,.27,.44,{s:!1}),M(te,y.sph,I(5213756),-.1,.28,-.06,.3,.24,.4,{s:!1});for(let ee=0;ee<6;ee++){const ye=ee/6*Math.PI*2;M(te,y.box,I(3108650),Math.cos(ye)*.2,.3,Math.sin(ye)*.26,.05,.46,.36,{s:!1,r:[0,-ye,0]})}M(te,y.sph,I(14543016),0,.12,.34,.16,.08,.12,{s:!1}),M(te,y.cyl,I(7309881),0,.58,-.05,.04,.14,.04,{s:!1,r:[-.2,0,.1]}),M(te,y.sph,I(7646534),.24,.14,.2,.18,.04,.14,{s:!1,r:[.1,.7,0]}),M(te,y.sph,I(6789694),-.26,.13,-.16,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]})}else{const ee=E===1?.19:.24;if(E===0)for(let ye=0;ye<3;ye++){const Pe=ye*2.1;M(te,y.sph,I(9425770),Math.cos(Pe)*.09,.07,Math.sin(Pe)*.09,.07,.06,.07,{s:!1})}else{for(let ye=0;ye<4;ye++){const Pe=ye*1.57+.5;M(te,y.puff,I(4165436),Math.cos(Pe)*.2,.13,Math.sin(Pe)*.2,ee,ee*.72,ee,{s:!1})}M(te,y.puff,I(5087302),0,.17,0,ee,ee*.7,ee,{s:!1});for(let ye=0;ye<3;ye++){const Pe=ye*2.1+1;M(te,y.sph,I(16777215),Math.cos(Pe)*.3,.3,Math.sin(Pe)*.3,.045,.04,.045,{s:!1})}if(E===2)for(let ye=0;ye<6;ye++){const Pe=ye*1.05;M(te,y.sph,I(14826299),Math.cos(Pe)*.27,.17,Math.sin(Pe)*.27,.08,.085,.08,{s:!1})}}}return Or.set(P,te),te.clone()},Ot=(d,E)=>{d.cropGroup&&d.cropGroup.removeFromParent();const P=Pl(d.crop.id,E);P.position.set(0,.16,0),P.scale.setScalar(.01),d.group.add(P),d.cropGroup=P,d.pop=0},Gn=new tt;Gn.position.set(4.85,0,-1.35),s.add(Gn),M(Gn,y.cyl,I(10119743),0,.95,0,.07,1.9,.07),M(Gn,y.box,I(10119743),0,1.35,0,1.25,.08,.08),M(Gn,y.box,I(14046783),0,1.18,.02,.62,.5,.26),M(Gn,y.box,I(4156853),0,1.2,.03,.14,.48,.27,{s:!1}),M(Gn,y.sph,I(14858359),0,1.64,0,.22,.23,.22),M(Gn,y.cyl,I(15780186),0,1.84,0,.38,.04,.38),M(Gn,y.cone,I(15780186),0,1.98,0,.22,.28,.22);for(const d of[-1,1])M(Gn,y.cone,I(15780186),d*.66,1.3,0,.08,.24,.08,{r:[0,0,d*Math.PI/2],s:!1}),M(Gn,y.sph,I(2761504),d*.07,1.67,.2,.026,.03,.02,{s:!1});we.push({x:4.85,z:-1.35,r:.3});const kn=[{id:0,name:"Corral principal",x1:6.4,x2:12.6,z1:-3.3,z2:4,gateX:9.6,gateZ:4.2,cost:0,built:!0},{id:1,name:"Corral norte",x1:6.4,x2:12.6,z1:-8.8,z2:-4.2,gateX:9.5,gateZ:-4,cost:80,built:!1},{id:2,name:"Corral oeste",x1:-1.5,x2:4.5,z1:-8.8,z2:-4.8,gateX:1.5,gateZ:-4.6,cost:120,built:!1}],Ri=d=>kn.find(E=>E.id===d)??kn[0],nc=d=>wn.filter(E=>E.penId===d),ic=d=>d===0?10:6;let sc=()=>{};const rc=I(11565637),Th=I(13209430),Zo=(d,E,P,G)=>{const te=Math.hypot(P-d,G-E),ee=Math.max(1,Math.round(te/1.15));for(let Oe=0;Oe<=ee;Oe++){const Le=Oe/ee;M(s,y.box,rc,d+(P-d)*Le,.5,E+(G-E)*Le,.17,1,.17)}const ye=(d+P)/2,Pe=(E+G)/2,Ue=Math.atan2(P-d,G-E);for(const Oe of[.38,.74])M(s,y.box,Th,ye,Oe,Pe,.09,.12,te,{r:[0,Ue,0]})};Zo(6.4,-3.3,12.6,-3.3),Zo(12.6,-3.3,12.6,4),Zo(6.4,-3.3,6.4,4),Zo(6.4,4,8.6,4),Zo(10.6,4,12.6,4);for(const d of[8.6,10.6])M(s,y.box,I(10119224),d,.72,4,.24,1.44,.24),M(s,y.sph,rc,d,1.52,4,.17,.13,.17,{s:!1});qe.push({x1:6.8,x2:8.65,z1:-2.95,z2:-1.35},{x1:10.95,x2:12.05,z1:-2.9,z2:-2},{x1:6.95,x2:8.55,z1:2.3,z2:3});const Ah=new Map,fm=d=>{if(Ah.has(d.id))return;const E=new tt;s.add(E),Ah.set(d.id,E);const P=(ee,ye,Pe,Ue)=>{const Oe=Math.hypot(Pe-ee,Ue-ye),Le=Math.max(1,Math.round(Oe/1.15));for(let Ke=0;Ke<=Le;Ke++){const ct=Ke/Le;M(E,y.box,rc,ee+(Pe-ee)*ct,.5,ye+(Ue-ye)*ct,.17,1,.17)}const ne=(ee+Pe)/2,Se=(ye+Ue)/2,$e=Math.atan2(Pe-ee,Ue-ye);for(const Ke of[.38,.74])M(E,y.box,Th,ne,Ke,Se,.09,.12,Oe,{r:[0,$e,0]})};P(d.x1,d.z1,d.x2,d.z1),P(d.x2,d.z1,d.x2,d.z2),P(d.x1,d.z1,d.x1,d.z2);const G=d.gateX-1,te=d.gateX+1;P(d.x1,d.z2,G,d.z2),P(te,d.z2,d.x2,d.z2);for(const ee of[G,te])M(E,y.box,I(10119224),ee,.72,d.z2,.24,1.44,.24),M(E,y.sph,rc,ee,1.52,d.z2,.17,.13,.17,{s:!1});M(E,y.cyl,I(9067062),d.gateX+1.8,.5,d.z2+.25,.05,1,.05,{s:!1}),M(E,y.box,I(16181192),d.gateX+1.8,1,d.z2+.25,.9,.5,.06,{s:!1}),M(E,y.box,I(13208162),d.gateX+1.8,1,d.z2+.22,1,.6,.04,{s:!1}),qe.push({x1:d.x1-.1,x2:d.x1+.1,z1:d.z1,z2:d.z2}),qe.push({x1:d.x2-.1,x2:d.x2+.1,z1:d.z1,z2:d.z2}),qe.push({x1:d.x1,x2:d.x2,z1:d.z1-.1,z2:d.z1+.1}),qe.push({x1:d.x1,x2:d.gateX-1,z1:d.z2-.1,z2:d.z2+.1}),qe.push({x1:d.gateX+1,x2:d.x2,z1:d.z2-.1,z2:d.z2+.1})},hm=()=>{for(const d of kn)d.built&&d.id!==0&&fm(d)},Ll=new Map,dm=d=>{if(Ll.has(d.id)||d.built||d.id===0)return;const E=new tt;E.position.set(d.gateX,0,d.z2+.3),s.add(E),Ll.set(d.id,E),M(E,y.cyl,I(9067062),0,.6,0,.06,1.2,.06,{s:!1}),M(E,y.box,I(16773320),0,1.2,0,1.1,.65,.08,{s:!1}),M(E,y.box,I(13208162),0,1.2,-.04,1.2,.75,.04,{s:!1})};for(const d of kn)dm(d);sc=()=>{hm();for(const d of kn){const E=Ll.get(d.id);E&&(E.visible=!d.built)}},sc();const js=new tt;js.position.set(7.7,0,-2.15),s.add(js),M(js,y.box,I(13587264),0,.62,0,1.9,1.24,1.55),M(js,y.box,I(16247504),0,1.34,0,2.2,.12,1.95,{r:[.16,0,0]}),M(js,y.box,I(7028516),0,.4,.79,.5,.62,.06,{s:!1}),M(js,y.box,I(16767095,{emissive:16758346,ei:.5}),0,1.02,.78,.32,.26,.05,{s:!1}),M(js,y.box,I(16774108),0,1.24,.78,.36,.06,.06,{s:!1}),M(js,y.box,I(16774108),0,1.02,.8,.06,.26,.05,{s:!1});const oc=I(15253850,{rough:1});M(s,y.cyl,oc,11.5,.5,-2.45,.5,.95,.5,{r:[Math.PI/2,0,0]}),M(s,y.cyl,oc,11.42,1.4,-2.45,.46,.9,.46,{r:[Math.PI/2,0,.15]});const rs=new tt;rs.position.set(7.75,0,2.65),s.add(rs);const Jo=I(10119743);for(const d of[-.6,.6])M(rs,y.box,I(9067060),d,.18,0,.12,.36,.5);M(rs,y.box,Jo,0,.36,0,1.55,.14,.62),M(rs,y.box,Jo,0,.52,.28,1.55,.3,.07),M(rs,y.box,Jo,0,.52,-.28,1.55,.3,.07),M(rs,y.box,Jo,.76,.52,0,.07,.3,.56),M(rs,y.box,Jo,-.76,.52,0,.07,.3,.56),M(rs,y.box,I(7030054),0,.43,0,1.42,.06,.5,{s:!1});const vr=new tt;vr.position.set(0,.48,0),rs.add(vr),M(vr,y.sph,oc,-.35,.04,0,.32,.18,.24,{s:!1}),M(vr,y.sph,oc,.12,.06,.04,.36,.2,.26,{s:!1}),M(vr,y.sph,I(14266442),.5,.04,-.03,.28,.16,.22,{s:!1});const Xi=new tt;Xi.position.set(-2.6,0,-5.5),s.add(Xi);const pm=ze(128,128,d=>{d.fillStyle="#9a6a45",d.fillRect(0,0,128,128);for(let E=0;E<128;E+=16)d.fillStyle="rgba(70,40,20,0.18)",d.fillRect(0,E,128,2);for(let E=0;E<128;E+=18)d.fillStyle="rgba(55,30,15,0.22)",d.fillRect(E,0,3,128);for(let E=0;E<220;E++)d.fillStyle="rgba(255,220,170,"+Math.random()*.08+")",d.fillRect(Math.random()*128,Math.random()*128,2,2)},2,1);M(Xi,y.cyl,I(11565648,{rough:.95,map:pm}),0,.45,0,.42,.9,.42),M(Xi,y.cyl,I(6242084,{rough:.9}),0,.12,0,.45,.06,.45,{s:!1}),M(Xi,y.cyl,I(6242084,{rough:.9}),0,.45,0,.45,.06,.45,{s:!1}),M(Xi,y.cyl,I(6242084,{rough:.9}),0,.78,0,.45,.06,.45,{s:!1});const Rh=M(Xi,y.cyl,I(4892632,{rough:.2,metal:.1,emissive:1924998,ei:.25}),0,.72,0,.34,.12,.34,{s:!1});M(Xi,y.box,I(3100511),.46,.55,0,.06,.72,.18,{s:!1});const Ch=M(Xi,y.box,I(8378367,{emissive:5227519,ei:.6}),.47,.22,0,.05,.06,.14,{s:!1});M(Xi,y.box,I(9067062),0,1.05,-.25,.08,.5,.08,{s:!1,r:[.35,0,0]}),M(Xi,y.box,I(8015663),0,1.28,-.45,.7,.06,.5,{s:!1,r:[.35,0,0]}),qe.push({x1:-3.05,x2:-2.15,z1:-5.95,z2:-5.05});const Ph=he("💧");M(s,y.box,I(10189399,{rough:1}),-11.8,.025,-.5,2.6,.05,16,{s:!1,rec:!0}),M(s,y.box,I(11569762,{rough:1}),-11.8,.03,-.5,2,.05,15.5,{s:!1,rec:!0});for(let d=-7.8;d<=6.8;d+=1.4)M(s,y.box,I(9070664,{rough:1}),-11.8,.035,d,.5,.02,.25,{s:!1});const In=new tt;In.position.set(-11.7,0,3),In.rotation.y=Math.PI,s.add(In);const Lh=I(13191738,{rough:.7}),ac=I(6961706,{rough:.8}),mm=I(14145490,{rough:.35,metal:.3}),Il=I(12576511,{rough:.1,metal:.2,emissive:8374271,ei:.15});M(In,y.box,I(9067066,{rough:.9}),0,.72,-.9,1.8,.16,2.2),M(In,y.box,ac,0,1.05,-1.95,1.8,.7,.1),M(In,y.box,ac,-.86,1.05,-.9,.08,.7,2.1),M(In,y.box,ac,.86,1.05,-.9,.08,.7,2.1),M(In,y.box,ac,0,1.05,.15,1.8,.7,.1),M(In,y.box,Lh,0,.95,.95,1.7,1.1,1.3),M(In,y.box,Lh,0,1.55,.75,1.62,.55,1),M(In,y.box,Il,0,1.58,1.18,1.35,.42,.08,{s:!1}),M(In,y.box,Il,-.82,1.55,.72,.06,.38,.7,{s:!1}),M(In,y.box,Il,.82,1.55,.72,.06,.38,.7,{s:!1}),M(In,y.box,mm,0,.58,1.62,1.75,.22,.12),M(In,y.box,I(16773800,{emissive:16773280,ei:.8}),-.6,.62,1.69,.28,.16,.06,{s:!1}),M(In,y.box,I(16773800,{emissive:16773280,ei:.8}),.6,.62,1.69,.28,.16,.06,{s:!1}),M(In,y.box,I(16738906,{emissive:16730682,ei:.5}),-.65,.78,-1.98,.25,.12,.05,{s:!1}),M(In,y.box,I(16738906,{emissive:16730682,ei:.5}),.65,.78,-1.98,.25,.12,.05,{s:!1});for(const d of[-1,1])for(const E of[1.05,-1.35])M(In,y.cyl,I(3092271,{rough:.9}),d*.92,.34,E,.34,.22,.34,{r:[0,0,Math.PI/2],s:!1}),M(In,y.cyl,I(12434872,{rough:.4,metal:.4}),d*.93,.34,E,.16,.24,.16,{r:[0,0,Math.PI/2],s:!1});const Dl=new tt;Dl.position.set(0,.82,-.85),In.add(Dl);const Nl=[],Ih=[15909198,15895115,15231594,10474346,8376486];for(let d=0;d<10;d++){const E=Math.floor(d/5),P=d%5,G=new ut(y.box,I(Ih[d%Ih.length],{rough:.9}));G.position.set(-.56+P*.28,E*.28,-.35+E*.25),G.scale.set(.24,.22,.24),G.castShadow=!0,G.visible=!1,Dl.add(G),Nl.push(G)}const Ul=()=>{const d=qt.wheat+qt.carrot+qt.berry+qt.pumpkin+qt.melon;for(let E=0;E<Nl.length;E++)Nl[E].visible=E<Math.min(10,d)},Dh=he("🚚");M(s,y.cyl,I(9067062),-10.6,.7,1.2,.06,1.4,.06,{s:!1}),M(s,y.box,I(16181192),-10.6,1.45,1.2,1.2,.7,.08,{s:!1}),M(s,y.box,I(13208162),-10.6,1.45,1.16,1.32,.82,.04,{s:!1}),qe.push({x1:-12.7,x2:-10.8,z1:1.1,z2:4.9});const Br="./art/",gm={farmer:Br+"farmer/3d_6425731ed8c348b1a37e40ff_1784360151678.glb",cow:Br+"cow/3d_785ef7a3f6864fe59fa465c7_1789083132834.glb",sheep:Br+"sheep/3d_834b965170e44da398486680_1788121692057.glb",chicken:Br+"chicken/3d_1782483095223.glb",dog:Br+"dog/3d_599da9af7cbc49bfb71a2998_1794272035206.glb",pig:Br+"pig/3d_1781346002611.glb"},Qo={farmer:{h:1.78},cow:{len:2.15,trimY:-.38},sheep:{h:1.1},chicken:{h:.78},dog:{h:.95},pig:{h:.82}},xm=new nm,Nh=new Map,Fl=d=>{let E=Nh.get(d);return E||(E=xm.loadAsync(gm[d]).then(P=>P.scene).catch(P=>(console.warn("[farm] no se pudo cargar",d,P),null)),Nh.set(d,E)),E},kl=(d,E)=>{if(d.traverse(Pe=>{Pe.isMesh&&(Pe.castShadow=!0,Pe.receiveShadow=!0)}),E.trimY!==void 0){const Pe=E.trimY;d.traverse(Ue=>{const Oe=Ue;if(!Oe.isMesh)return;const Le=Oe.geometry.getAttribute("position"),ne=Oe.geometry.getIndex();if(!Le||!ne)return;const Se=[];for(let $e=0;$e<ne.count;$e+=3){const Ke=ne.getX($e),ct=ne.getX($e+1),mt=ne.getX($e+2);Le.getY(Ke)<Pe&&Le.getY(ct)<Pe&&Le.getY(mt)<Pe||Se.push(Ke,ct,mt)}Oe.geometry.setIndex(Se),Oe.geometry.computeBoundingBox(),Oe.geometry.computeBoundingSphere()})}const P=new tt;P.add(d),d.rotation.set(E.rotX??0,E.yaw??0,0),P.updateMatrixWorld(!0);let G=new Un().setFromObject(P);const te=G.getSize(new O),ee=E.h?E.h/te.y:E.len?E.len/te.z:E.w?E.w/te.x:1;d.scale.setScalar(ee),P.updateMatrixWorld(!0),G=new Un().setFromObject(P);const ye=G.getCenter(new O);return d.position.x-=ye.x,d.position.z-=ye.z,d.position.y-=G.min.y,P},zl=(d,E)=>kl(d.clone(!0),E),Uh=(d,E)=>{const P=new on;for(const G of Object.keys(d.attributes))P.setAttribute(G,d.getAttribute(G));return P.setIndex(E),P.computeBoundingBox(),P.computeBoundingSphere(),P},vm=d=>{const E=it=>{if(it.isMesh)return it;for(const $t of it.children){const Sn=E($t);if(Sn)return Sn}return null},P=E(d);if(!P)return null;const G=P.geometry,te=G.getAttribute("position"),ee=G.getIndex();if(!te||!ee)return null;const ye=[[],[],[],[],[],[]];for(let it=0;it<ee.count;it+=3){const $t=ee.getX(it),Sn=ee.getX(it+1),Dt=ee.getX(it+2),zn=(te.getX($t)+te.getX(Sn)+te.getX(Dt))/3,U=(te.getY($t)+te.getY(Sn)+te.getY(Dt))/3;let Ve=0;U>.335?Ve=1:Math.abs(zn)>.29&&U>-.2&&U<.35?Ve=zn>0?2:3:U<-.44&&(Ve=zn>=0?4:5),ye[Ve].push($t,Sn,Dt)}const Pe=P.material,Ue=new tt,Oe=new tt;Oe.position.set(0,-.44,0),Ue.add(Oe);const Le=new ut(Uh(G,ye[0]),Pe);Le.position.set(0,.44,0),Oe.add(Le);const ne=(it,$t,Sn,Dt)=>{const zn=new tt;zn.position.set($t,Sn+.44,Dt);const U=new ut(Uh(G,it),Pe);return U.position.set(-$t,-(Sn+.44),-Dt),zn.add(U),Oe.add(zn),zn},Se=ne(ye[1],0,.335,0),$e=ne(ye[2],.29,.115,0),Ke=ne(ye[3],-.29,.115,0),ct=ne(ye[4],.115,-.44,0),mt=ne(ye[5],-.115,-.44,0);return $e.rotation.z=-1.2,Ke.rotation.z=1.2,{root:Ue,rig:{hips:Oe,head:Se,armL:$e,armR:Ke,legL:ct,legR:mt}}},ym=d=>{const E=Se=>{if(Se.isMesh)return Se;for(const $e of Se.children){const Ke=E($e);if(Ke)return Ke}return null},P=E(d);if(!P)return null;const G=P.geometry,te=G.getAttribute("position"),ee=G.getIndex();if(!te||!ee)return null;const ye=[[],[],[],[],[]];for(let Se=0;Se<ee.count;Se+=3){const $e=ee.getX(Se),Ke=ee.getX(Se+1),ct=ee.getX(Se+2),mt=te.getY($e),it=te.getY(Ke),$t=te.getY(ct);if(mt<-.38&&it<-.38&&$t<-.38)continue;const Sn=(te.getX($e)+te.getX(Ke)+te.getX(ct))/3,Dt=(mt+it+$t)/3,zn=(te.getZ($e)+te.getZ(Ke)+te.getZ(ct))/3;let U=0;Dt<-.17&&zn>.055&&zn<.34?U=Sn<0?1:2:Dt<-.2&&zn<-.235&&zn>-.46&&(U=Sn<0?3:4),ye[U].push($e,Ke,ct)}const Pe=Se=>{const $e=new on;for(const Ke of Object.keys(G.attributes))$e.setAttribute(Ke,G.getAttribute(Ke));return $e.setIndex(Se),$e.computeBoundingBox(),$e.computeBoundingSphere(),$e},Ue=P.material,Oe=new tt;Oe.add(new ut(Pe(ye[0]),Ue));const Le=[],ne=new O;for(let Se=1;Se<=4;Se++){const $e=new Un;for(const it of ye[Se])$e.expandByPoint(ne.fromBufferAttribute(te,it));const Ke=$e.getCenter(new O),ct=new tt;ct.position.set(Ke.x,-.11,Ke.z);const mt=new ut(Pe(ye[Se]),Ue);mt.position.set(-ct.position.x,-ct.position.y,-ct.position.z),ct.add(mt),Oe.add(ct),Le.push(ct)}return{root:Oe,legs:Le}},cc=d=>{Fl(d.kind).then(E=>{if(!E||ca)return;let P=null;if(d.kind==="cow"){const G=ym(E);G&&(P=kl(G.root,{len:Qo.cow.len}),d.legs=G.legs)}P||(P=zl(E,Qo[d.kind]));for(const G of d.group.children)G.visible=!1;d.group.add(P),d.glb=P})},wn=[],lc=(d,E,P,G,te=0,ee=!1,ye=1,Pe=ft(20,40))=>{const Ue=new tt,Oe=I(16775920),Le=I(15787216),ne=I(14698554),Se=I(15899182),$e=I(2761504);M(Ue,y.sph,Oe,0,.3,0,.2,.2,.26);for(const mt of[-1,1])M(Ue,y.sph,Le,mt*.17,.31,-.02,.07,.11,.14,{s:!1});for(let mt=0;mt<3;mt++)M(Ue,y.cone,mt===1?Le:Oe,(mt-1)*.06,.46,-.22,.06,.24,.06,{s:!1,r:[-.6+mt*.1,0,(mt-1)*.35]});const Ke=new tt;Ke.position.set(0,.46,.15),Ue.add(Ke),M(Ke,y.sph,Oe,0,.06,.04,.13,.13,.13),M(Ke,y.sph,ne,0,.19,.02,.055,.07,.09,{s:!1}),M(Ke,y.sph,ne,0,-.04,.1,.035,.055,.035,{s:!1}),M(Ke,y.cone,Se,0,.04,.19,.045,.11,.045,{s:!1,r:[Math.PI/2,0,0]});for(const mt of[-1,1])M(Ke,y.sph,$e,mt*.085,.09,.085,.024,.024,.024,{s:!1});for(const mt of[-1,1])M(Ue,y.cyl,Se,mt*.07,.08,.02,.018,.16,.018,{s:!1});Ue.position.set(d,0,E),s.add(Ue);const ct={kind:"chicken",group:Ue,glb:null,legs:null,gait:0,head:Ke,tail:null,fluff:null,x:d,z:E,yaw:ft(0,Zi),tx:d,tz:E,hasTarget:!1,wait:ft(.4,1.8),phase:ft(0,5),speed:1.15,timer:P,slot:G,eat:0,bubble:null,penId:te,baby:ee,grow:ye,breedCd:Pe};return wn.push(ct),cc(ct),ct},Ol=(d,E,P,G,te=0,ee=!1,ye=1,Pe=ft(25,45))=>{const Ue=new tt,Oe=I(16249315,{rough:1,flat:!0}),Le=I(4207919),ne=I(15781311,{rough:1}),Se=I(1906452);M(Ue,y.sph,ne,0,.5,0,.24,.2,.3,{s:!1});const $e=new tt;Ue.add($e),M($e,y.puff,Oe,0,.55,0,.34,.3,.42),M($e,y.puff,Oe,.2,.58,.1,.2,.2,.24,{s:!1}),M($e,y.puff,Oe,-.2,.58,.08,.2,.2,.24,{s:!1}),M($e,y.puff,Oe,.16,.6,-.2,.2,.2,.22,{s:!1}),M($e,y.puff,Oe,-.16,.62,-.2,.2,.2,.22,{s:!1}),M($e,y.puff,Oe,0,.78,-.02,.22,.18,.26,{s:!1});const Ke=new tt;Ke.position.set(0,.64,.38),Ue.add(Ke),M(Ke,y.sph,Le,0,0,.05,.15,.16,.17),M(Ke,y.puff,Oe,0,.14,0,.11,.09,.11,{s:!1});for(const mt of[-1,1])M(Ke,y.sph,Le,mt*.16,.03,0,.07,.04,.05,{s:!1,r:[0,0,mt*.5]}),M(Ke,y.sph,I(16777215),mt*.07,.04,.2,.028,.032,.02,{s:!1}),M(Ke,y.sph,Se,mt*.07,.04,.215,.016,.02,.012,{s:!1});for(const mt of[-1,1])for(const it of[-1,1])M(Ue,y.cyl,Le,mt*.15,.15,it*.2,.055,.3,.055,{s:!1});Ue.position.set(d,0,E),s.add(Ue);const ct={kind:"sheep",group:Ue,glb:null,legs:null,gait:0,head:Ke,tail:null,fluff:$e,x:d,z:E,yaw:ft(0,Zi),tx:d,tz:E,hasTarget:!1,wait:ft(.6,2),phase:ft(0,5),speed:.85,timer:P,slot:G,eat:0,bubble:he("🧶"),penId:te,baby:ee,grow:ye,breedCd:Pe};return wn.push(ct),cc(ct),ct},Fh=(d,E,P,G,te=0,ee=!1,ye=1,Pe=ft(30,55))=>{const Ue=new tt,Oe=I(16775150),Le=I(3814192),ne=I(15972022),Se=I(15918018),$e=I(2301210);M(Ue,y.sph,Oe,0,.84,0,.42,.36,.62),M(Ue,y.sph,Le,.34,.98,.12,.1,.2,.26,{s:!1}),M(Ue,y.sph,Le,-.36,.78,-.18,.08,.2,.24,{s:!1}),M(Ue,y.sph,Le,.1,1.17,-.22,.2,.06,.26,{s:!1});for(const it of[-1,1])for(const $t of[-1,1])M(Ue,y.cyl,Oe,it*.24,.26,$t*.4,.09,.52,.09),M(Ue,y.cyl,Le,it*.24,.055,$t*.4,.095,.11,.095,{s:!1});const Ke=new tt;Ke.position.set(0,1.02,.56),Ue.add(Ke),M(Ke,y.box,Oe,0,.12,.14,.32,.3,.34),M(Ke,y.box,ne,0,0,.36,.3,.19,.18);for(const it of[-1,1])M(Ke,y.sph,$e,it*.068,.03,.455,.024,.03,.02,{s:!1}),M(Ke,y.sph,$e,it*.13,.18,.31,.03,.035,.03,{s:!1}),M(Ke,y.sph,Oe,it*.2,.22,.08,.12,.05,.08,{s:!1,r:[0,0,it*.35]}),M(Ke,y.cone,Se,it*.1,.33,.1,.045,.16,.045,{s:!1,r:[0,0,-it*.35]});const ct=new tt;ct.position.set(0,.9,-.58),Ue.add(ct),M(ct,y.cyl,Oe,0,-.22,0,.03,.46,.03,{s:!1}),M(ct,y.sph,Le,0,-.46,0,.06,.09,.06,{s:!1}),Ue.position.set(d,0,E),s.add(Ue);const mt={kind:"cow",group:Ue,glb:null,legs:null,gait:0,head:Ke,tail:ct,fluff:null,x:d,z:E,yaw:ft(0,Zi),tx:d,tz:E,hasTarget:!1,wait:ft(.5,1.8),phase:ft(0,5),speed:.85,timer:P,slot:G,eat:0,bubble:he("🥛"),penId:te,baby:ee,grow:ye,breedCd:Pe};return wn.push(mt),cc(mt),mt},kh=(d,E,P,G,te=0,ee=!1,ye=1,Pe=ft(25,45))=>{const Ue=new tt,Oe=I(16033720),Le=I(14713755),ne=I(2761504);M(Ue,y.sph,Oe,0,.42,0,.3,.28,.44);for(const Ke of[-1,1])for(const ct of[-1,1])M(Ue,y.cyl,Le,Ke*.16,.12,ct*.26,.07,.24,.07,{s:!1});const Se=new tt;Se.position.set(0,.5,.34),Ue.add(Se),M(Se,y.sph,Oe,0,0,.05,.2,.19,.2),M(Se,y.cyl,Le,0,-.03,.22,.11,.08,.11,{r:[Math.PI/2,0,0],s:!1});for(const Ke of[-1,1])M(Se,y.cone,Oe,Ke*.12,.17,.02,.06,.12,.05,{s:!1,r:[0,0,Ke*-.35]}),M(Se,y.sph,ne,Ke*.085,.07,.16,.024,.028,.02,{s:!1});Ue.position.set(d,0,E),s.add(Ue);const $e={kind:"pig",group:Ue,glb:null,legs:null,gait:0,head:Se,tail:null,fluff:null,x:d,z:E,yaw:ft(0,Zi),tx:d,tz:E,hasTarget:!1,wait:ft(.5,1.8),phase:ft(0,5),speed:.62,timer:P,slot:G,eat:0,bubble:he("🍄"),penId:te,baby:ee,grow:ye,breedCd:Pe};return wn.push($e),cc($e),$e},Bl=(d,E,P,G,te=0,ee=!1,ye=1)=>{const Pe=wn.length;return(d==="chicken"?lc:d==="sheep"?Ol:d==="cow"?Fh:kh)(E,P,G,Pe,te,ee,ye)},_m=(d,E)=>{const P=Ri(E),G=tn(P.gateX+ft(-1.2,1.2),P.x1+.9,P.x2-.9),te=tn((P.z1+P.z2)/2+ft(-.8,.8),P.z1+.9,P.z2-.9),ee=Bl(d,G,te,999,E,!0,.15);return en(new O(G,1.6,te),d==="cow"?"🐄 ¡Nació un ternero!":d==="sheep"?"🐑 ¡Nació un corderito!":d==="pig"?"🐷 ¡Nació un lechón!":"🐣 ¡Nació un pollito!","#ffe36e",20),Dn(new O(G,.8,te),[16773288,16758741,16777215],10,2.6),Ct.ready(),ai(),ee};lc(8.45,1.55,3,0),lc(10.2,2.05,6.5,1),lc(11.8,-.85,10,2),Ol(9.1,.55,5,3),Ol(11.35,1,13,4),Fh(10.55,-.55,6,5),kh(9.4,2.35,8,6);const bm=(d,E,P)=>{const G=Ri(d);return!(!G.built||E<G.x1+.7||E>G.x2-.7||P<G.z1+.7||P>G.z2-.7||d===0&&(E<9.05&&P<-1.05||E>10.65&&P<-1.75||E<8.8&&P>2))},zh=(d,E,P,G,te)=>{const ee=E-d.x,ye=P-d.z,Pe=Math.hypot(ee,ye);if(Pe<=.06)return!1;const Ue=Math.min(Pe,G*te);return d.x+=ee/Pe*Ue,d.z+=ye/Pe*Ue,d.yaw=xo(d.yaw,Math.atan2(ee,ye),1-Math.exp(-7*te)),d.phase+=te*G*4.4,!0},As=new tt;s.add(As);const Oh=I(15909775),Bh=I(14240573),Hl=I(4156853),Hh=I(16042847),Mm=I(7029800),Vl=I(2366488),uc=[],ea=[];for(const d of[-1,1]){const E=new tt;E.position.set(d*.115,.52,0),As.add(E),M(E,y.box,Hl,0,-.2,0,.17,.4,.19),M(E,y.box,Mm,0,-.44,.035,.19,.15,.27,{s:!1}),uc.push(E)}const os=new tt;As.add(os),M(os,y.box,Hl,0,.76,0,.5,.46,.34),M(os,y.box,Bh,0,.98,0,.54,.2,.36),M(os,y.box,Hl,0,.92,.18,.28,.24,.03,{s:!1});for(const d of[-1,1])M(os,y.sph,I(16767050,{rough:.5}),d*.09,.97,.2,.03,.03,.02,{s:!1});for(const d of[-1,1]){const E=new tt;E.position.set(d*.34,.97,0),os.add(E),M(E,y.box,Bh,0,-.13,0,.15,.3,.17),M(E,y.sph,Oh,0,-.34,0,.085,.085,.085,{s:!1}),ea.push(E)}const as=new tt;as.position.set(0,1.13,0),os.add(as),M(as,y.sph,Oh,0,.12,0,.23,.23,.22);for(const d of[-1,1])M(as,y.sph,Vl,d*.082,.15,.195,.03,.036,.02,{s:!1}),M(as,y.sph,I(16095898),d*.14,.08,.172,.048,.036,.03,{s:!1});M(as,y.sph,I(15774084),0,.09,.225,.038,.034,.03,{s:!1}),M(as,y.cyl,Hh,0,.28,0,.43,.045,.43),M(as,y.cyl,Hh,0,.4,0,.21,.21,.21),M(as,y.cyl,I(14240573),0,.325,0,.222,.06,.222,{s:!1}),As.position.set(-3.25,0,3.85),As.rotation.y=.85;let $s=null,Gl=null;Fl("farmer").then(d=>{if(!d||ca)return;const E=vm(d),P=E?kl(E.root,Qo.farmer):zl(d,Qo.farmer);for(const G of uc)G.visible=!1;os.visible=!1,As.add(P),$s=P,E&&(Gl=E.rig)});const qi=new tt;s.add(qi);const fc=I(13208139),Vh=I(15982528),wm=I(4863011);M(qi,y.sph,fc,0,.38,0,.2,.19,.32),M(qi,y.sph,Vh,0,.36,.2,.15,.15,.16,{s:!1});for(const d of[-1,1])for(const E of[-1,1])M(qi,y.box,fc,d*.11,.1,E*.2,.075,.2,.075,{s:!1});const Ks=new tt;Ks.position.set(0,.56,.26),qi.add(Ks),M(Ks,y.sph,fc,0,0,0,.16,.15,.15),M(Ks,y.sph,Vh,0,-.035,.14,.085,.07,.11,{s:!1}),M(Ks,y.sph,Vl,0,-.02,.24,.035,.03,.03,{s:!1});for(const d of[-1,1])M(Ks,y.box,wm,d*.13,.09,-.03,.07,.17,.06,{r:[0,0,d*.3],s:!1}),M(Ks,y.sph,Vl,d*.07,.05,.13,.024,.028,.02,{s:!1});const hc=new tt;hc.position.set(0,.45,-.3),qi.add(hc),M(hc,y.box,fc,0,.12,-.08,.06,.06,.26,{r:[-.7,0,0],s:!1});const It={x:-4.7,z:-1.5,yaw:.4,phase:0,happy:0};qi.position.set(It.x,0,It.z);let dc=null;Fl("dog").then(d=>{if(!d||ca)return;const E=zl(d,Qo.dog);for(const P of qi.children)P.visible=!1;qi.add(E),dc=E});const Gh=[],Wh=[16767050,16777215,16224179,9425919,16757611];for(let d=0;d<5;d++){const E=new tt,P=I(Wh[d],{rough:.6,emissive:Wh[d],ei:.2}),G=M(E,y.quad,P,-.1,0,0,.22,1,.16,{s:!1}),te=M(E,y.quad,P,.1,0,0,.22,1,.16,{s:!1});s.add(E),Gh.push({g:E,w1:G,w2:te,cx:ft(-1.5,4),cz:ft(0,5.2),r:ft(1.2,3),sp:ft(.4,.8),ph:ft(0,6)})}const Wl=520,Xh=15,cs=new Float32Array(Wl*6);{const d=wa(99);for(let E=0;E<Wl;E++){const P=d()*34-15,G=d()*27-12,te=d()*Xh;cs[E*6]=P,cs[E*6+1]=te,cs[E*6+2]=G,cs[E*6+3]=P+.06,cs[E*6+4]=te-.45,cs[E*6+5]=G}}const qh=new on,Xl=new mn(cs,3);Xl.setUsage(kg),qh.setAttribute("position",Xl);const Yh=new wl({color:13625855,transparent:!0,opacity:0,depthWrite:!1}),Hr=new lh(qh,Yh);Hr.frustumCulled=!1,Hr.visible=!1,s.add(Hr);let an=30,Rs=0,Cs=!1,ta=!0,Vr=0,ls=!0,_i=0,Gr=0,jh=!1,$h=!1;const Zn=[],na=[],Wr=2,Xr=60;let ia=0,pc=0,qr=0,Kh=-1;const mi={wheat:0,carrot:0,berry:0,fish:0,pumpkin:0,melon:0},qt={wheat:0,carrot:0,berry:0,pumpkin:0,melon:0},us={wheat:6,carrot:14,berry:24,pumpkin:30,melon:35},Yt={state:"idle",t:0,x:9.6,z:6.2};let fn=1,sa=1,mc=0,Ps=0,Ci=0;const Jn=24;let _n=10,gc=0,Ls=0,ra=0,jt=0,oa="",fs=null;const Qn={planted:0,harvests:0,animalGoods:0,golden:0,fish:0,pets:0},Ae={x:-3.25,z:3.85,yaw:.85,pitch:0,phase:0,move:0,act:0},hs={x:Ae.x,z:Ae.z},Pi=[],Yr=[],xc=[],ql=26,Sm=22,Em=18,Zh=26;let bi=null,aa=null;const Tm=d=>{if(!aa)try{const E=d.createBuffer(1,Math.floor(d.sampleRate*2),d.sampleRate),P=E.getChannelData(0);for(let Pe=0;Pe<P.length;Pe++)P[Pe]=Math.random()*2-1;const G=d.createBufferSource();G.buffer=E,G.loop=!0;const te=d.createBiquadFilter();te.type="highpass",te.frequency.value=380;const ee=d.createBiquadFilter();ee.type="lowpass",ee.frequency.value=1900;const ye=d.createGain();ye.gain.value=0,G.connect(te).connect(ee).connect(ye).connect(d.destination),G.start(),aa={src:G,gain:ye}}catch{aa=null}},jr=()=>{if(!bi)try{const d=window.AudioContext??window.webkitAudioContext;d&&(bi=new d)}catch{bi=null}return bi&&bi.state==="suspended"&&bi.resume().catch(()=>{}),bi&&Tm(bi),bi},nn=(d,E=.12,P="sine",G=.07,te=0,ee=0)=>{const ye=bi;if(!ye)return;const Pe=ye.currentTime+ee,Ue=ye.createOscillator(),Oe=ye.createGain();Ue.type=P,Ue.frequency.setValueAtTime(d,Pe),te&&Ue.frequency.exponentialRampToValueAtTime(Math.max(30,d+te),Pe+E),Oe.gain.setValueAtTime(1e-4,Pe),Oe.gain.exponentialRampToValueAtTime(G,Pe+.012),Oe.gain.exponentialRampToValueAtTime(1e-4,Pe+E),Ue.connect(Oe).connect(ye.destination),Ue.start(Pe),Ue.stop(Pe+E+.03)},ds=(d=.12,E=.05,P=0)=>{const G=bi;if(!G)return;const te=G.currentTime+P,ee=Math.max(1,Math.floor(G.sampleRate*d)),ye=G.createBuffer(1,ee,G.sampleRate),Pe=ye.getChannelData(0);for(let Le=0;Le<ee;Le++)Pe[Le]=(Math.random()*2-1)*(1-Le/ee);const Ue=G.createBufferSource();Ue.buffer=ye;const Oe=G.createGain();Oe.gain.value=E,Ue.connect(Oe).connect(G.destination),Ue.start(te)},Ct={plant:()=>{ds(.08,.05),nn(300,.1,"triangle",.08,160)},harvest:(d=!1)=>{nn(660,.09,"triangle",.07),nn(880,.09,"triangle",.07,0,.07),nn(d?1320:1100,.16,"triangle",.075,0,.14),d&&nn(1760,.22,"sine",.06,0,.24)},egg:()=>{nn(520,.08,"sine",.07,220)},milk:()=>{nn(300,.12,"triangle",.08,180),nn(520,.1,"triangle",.06,0,.09)},shear:()=>{ds(.14,.06),ds(.09,.045,.1),nn(620,.1,"triangle",.06,120,.16)},feed:()=>{ds(.07,.06),ds(.07,.05,.1),ds(.07,.055,.2),nn(700,.12,"sine",.05,0,.26)},water:()=>{ds(.16,.05),nn(620,.1,"sine",.05,260,.03),nn(880,.14,"sine",.04,320,.11)},cast:()=>{ds(.09,.04),nn(420,.12,"sine",.05,240)},bite:()=>{nn(880,.08,"triangle",.07),nn(1180,.1,"triangle",.07,0,.09)},catch:()=>{[660,880,1320].forEach((d,E)=>nn(d,.14,"triangle",.07,0,E*.08))},pet:()=>{nn(720,.09,"sine",.05,180),nn(980,.12,"sine",.05,140,.09)},upgrade:()=>{[523,659,784,1047,1319].forEach((d,E)=>{nn(d,.22,"triangle",.08,0,E*.09),nn(d*2,.18,"sine",.03,0,E*.09)})},goal:()=>{[784,988,1175].forEach((d,E)=>nn(d,.16,"sine",.06,0,E*.07))},error:()=>{nn(180,.1,"square",.035,-40)},ready:()=>{nn(880,.08,"sine",.035)}},oi={bird:2.5,cricket:1.2,moo:7,cluck:4,wave:2.5},Am=(d,E)=>{const P=bi;if(!P||!aa)return;const G=ls&&P.state==="running"&&!document.hidden;if(aa.gain.gain.setTargetAtTime(G&&h?.075:0,P.currentTime,.45),!G||Cs)return;const te=E>.38,ee=E<.22;if(oi.bird-=d,oi.bird<=0&&(oi.bird=ft(2.4,6.8),te&&!h)){const ye=ft(2200,3300),Pe=2+Math.floor(Math.random()*3);for(let Ue=0;Ue<Pe;Ue++)nn(ye+ft(-180,260),ft(.05,.09),"sine",ft(.009,.018),ft(420,950),Ue*ft(.09,.15))}if(oi.cricket-=d,oi.cricket<=0&&(oi.cricket=ft(1.1,3),ee&&!h)){const ye=ft(3900,4500),Pe=3+Math.floor(Math.random()*3);for(let Ue=0;Ue<Pe;Ue++)nn(ye,.032,"sine",.007,0,Ue*.075)}if(oi.moo-=d,oi.moo<=0&&(oi.moo=ft(10,22),!h)){const ye=wn.find(Pe=>Pe.kind==="cow"&&Math.hypot(Pe.x-Ae.x,Pe.z-Ae.z)<12);if(ye){const Pe=tn(1-Math.hypot(ye.x-Ae.x,ye.z-Ae.z)/14,.2,1)*.03;nn(150,.17,"triangle",Pe,26),nn(134,.62,"triangle",Pe*1.15,-50,.14)}}if(oi.cluck-=d,oi.cluck<=0&&(oi.cluck=ft(4,9),!h)){const ye=wn.find(Pe=>Pe.kind==="chicken"&&Math.hypot(Pe.x-Ae.x,Pe.z-Ae.z)<8);if(ye){const Pe=tn(1-Math.hypot(ye.x-Ae.x,ye.z-Ae.z)/10,.25,1)*.022;nn(780,.055,"triangle",Pe,150),nn(650,.07,"triangle",Pe,-50,.1),Math.random()<.6&&nn(730,.055,"triangle",Pe,140,.24)}}if(oi.wave-=d,oi.wave<=0){oi.wave=ft(2.6,5.4);const ye=Math.hypot(Ae.x-10.2,Ae.z-6.6);if(ye<10.5&&!h){const Pe=tn(1-ye/11.5,.2,1)*.03;ds(.9,Pe),ds(.65,Pe*.55,.32)}}};o("keydown",()=>{jr()}),o("pointerdown",()=>{jr()}),o("pointerdown",()=>{de&&document.pointerLockElement!==t&&t.requestPointerLock?.()}),o("mousemove",d=>{de&&document.pointerLockElement===t&&(Ae.yaw-=d.movementX*.0032,Ae.pitch=tn(Ae.pitch-d.movementY*.0026,-1.2,1.2))});const Yl=()=>{ta&&(ta=!1,H.classList.add("hide"),jr(),window.setTimeout(()=>{H.isConnected&&(H.style.display="none")},480))};q.addEventListener("click",d=>{d.preventDefault(),d.stopPropagation(),Yl()}),H.addEventListener("pointerdown",d=>{q.contains(d.target)||Yl()}),o("keydown",d=>{ta&&(d.code==="Enter"||d.code==="Space"||d.code==="KeyE")&&(d.preventDefault(),Yl())});let ca=!1;a.addEventListener("abort",()=>{ca=!0;try{bi?.close()}catch{}});const Vt=(d,E=1.9)=>{N.textContent=d,gc=E,N.style.opacity="1"},en=(d,E,P="#ffffff",G=20,te=1.1)=>{Yr.length>34&&Yr.shift().el.remove();const ee=document.createElement("div");ee.className="farm-float",ee.textContent=E,ee.style.color=P,ee.style.fontSize=G+"px",n.appendChild(ee),Yr.push({el:ee,pos:d.clone(),life:te,max:te,vel:1.15})},Dn=(d,E,P=8,G=3)=>{for(let te=0;te<P;te++){let ee=xc.find(Ue=>Ue.life<=0);if(!ee){if(xc.length>=96)break;const Ue=new ut(y.box,ge(E[0]));Ue.castShadow=!1,s.add(Ue),ee={mesh:Ue,v:new O,spin:new O,life:0,max:1},xc.push(ee)}ee.mesh.visible=!0,ee.mesh.material=ge(E[te%E.length]),ee.mesh.position.set(d.x+ft(-.15,.15),d.y+ft(-.1,.15),d.z+ft(-.15,.15));const ye=ft(0,Zi),Pe=ft(.4,1)*G;ee.v.set(Math.cos(ye)*Pe*.7,ft(.6,1.3)*G,Math.sin(ye)*Pe*.7),ee.spin.set(ft(-8,8),ft(-8,8),ft(-8,8)),ee.max=ee.life=ft(.55,.95),ee.mesh.scale.setScalar(ft(.06,.11))}},jl=()=>fn===1?150:fn===2?320:0,$r=[{text:"Planta tu primer cultivo",done:()=>Qn.planted>=1},{text:"Cosecha 3 cultivos",done:()=>Qn.harvests>=3},{text:"Recoge 3 productos de tus animales",done:()=>Qn.animalGoods>=3},{text:"Ahorra 150 🪙 y mejora tu casa",done:()=>fn>=2},{text:"Ahorra 320 🪙 y amplía la granja",done:()=>fn>=3}],Jh=()=>{ra=1,z.innerHTML=Ls<$r.length?`<span class="g-ico">${l}</span><span><b>Tu tarea</b> · ${$r[Ls].text}</span>`:'<span class="g-ico">🌟</span><span><b>¡Granja de ensueño!</b> · Sigue cultivando</span>'},Qh=()=>{const d=Math.floor(f/1440)+1,E=Math.floor(f%1440),P=String(Math.floor(E/60)).padStart(2,"0"),G=String(E%60).padStart(2,"0"),te=h?"🌧️":E>=360&&E<1140?"🌤️":"🌙";v.textContent=`${te} Día ${d} · ${P}:${G}`},la=()=>{C.innerHTML=`<span>🌾<b>${mi.wheat}</b></span><span>🥕<b>${mi.carrot}</b></span><span>🍓<b>${mi.berry}</b></span><span>🎃<b>${mi.pumpkin}</b></span><span>🍈<b>${mi.melon}</b></span><span>🐟<b>${mi.fish}</b></span>`},vc=()=>{fe.forEach((d,E)=>{d.classList.toggle("sel",E===Rs),d.classList.toggle("off",an<ms[E].cost)})},yc=()=>{L.textContent=Cs?"▶️":"⏸️",L.title=Cs?"Reanudar (P)":"Pausar (P)",R.textContent=`⏩ ${Sa[Vr]}x`,R.classList.toggle("off",Sa[Vr]===1),A.textContent=ls?"🎵":"🔇",A.classList.toggle("off",!ls),A.title=ls?"Sonido ambiente: activado (M)":"Sonido ambiente: silenciado (M)",k.style.display=Cs?"block":"none"},ed=d=>{Cs!==d&&(Cs=d,yc())},td=()=>{Vr=(Vr+1)%Sa.length,yc(),Vt(`Velocidad del tiempo: ${Sa[Vr]}x ⏩`,1.2),Ct.ready()},nd=()=>{ls=!ls,yc(),Vt(ls?"Sonido ambiente activado 🎵":"Sonido ambiente silenciado 🔇",1.3),ls&&jr()},ai=()=>{(Gr>2||Gr<=0)&&(Gr=2)},Mi=d=>{an+=d,mc=1,d<0&&(Ps=.35),b.textContent=String(an),vc(),ai()},id=()=>{Re.group.visible=fn===1,le.visible=fn===1,je.visible=fn>=2,rt.visible=fn>=3;const d=fn>=3?Ts:Wi;ot.front.material=d,ot.back.material=d,g.textContent=fn===1?"🛖 Choza · nivel 1":`🏡 Casa · nivel ${fn}`},Rm=d=>{const E=ms[Rs];if(an<E.cost){Ct.error(),Ps=.5,Vt(`Te faltan ${E.cost-an} 🪙 para sembrar ${E.name.toLowerCase()}`);return}Mi(-E.cost),d.state="growing",d.watered=!1,d.waterDrop.visible=!1,d.crop=E,d.stage=0,d.t=0,Ot(d,0),Qn.planted++,en(new O(d.x,1,d.z),`${E.icon} ${E.name}`,"#fff8e8",15),Dn(new O(d.x,.3,d.z),[10119743,8146477,12552792],5,1.8),Ct.plant()},sd=d=>{const E=d.crop,P=Math.random()<.12,G=P?2:1;Qn.harvests++,mi[E.id]+=G,la(),P&&Qn.golden++,d.state="empty",d.t=0,d.watered=!1,d.waterDrop.visible=!1,d.glow.visible=!1,d.cropGroup&&(d.cropGroup.removeFromParent(),d.cropGroup=null),en(new O(d.x,1.25,d.z),P?`¡Dorada! +${G} ${E.icon}`:`+${G} ${E.icon}`,P?"#ffe36e":"#fff2b0",P?24:22),en(new O(d.x,.85,d.z),E.icon,"#ffffff",20,.9),Dn(new O(d.x,.7,d.z),P?[16767050,16774056,16756778]:[16767050,16773560,9425770],P?18:11,2.8),Ct.harvest(P),P?Vt("¡Cosecha dorada! Doble cosecha ✨ (véndela en la camioneta)"):Qn.harvests===1&&Vt("Lleva la cosecha a la camioneta para venderla 🚚",2.2),ai()},Cm=()=>{if(fn>=3){Ct.error();return}const d=jl();if(an<d){Ct.error(),Vt(`Faltan ${d-an} 🪙 para mejorar la casa`);return}Mi(-d),fn++,id(),sa=0,Ct.upgrade(),Vt(fn===2?"¡Casa ampliada! Nivel 2 🏡":"¡Casa de ensueño! Nivel 3 ✨",2.4);const E=new O(-6.2,2.6,-2.9);Dn(E,[16739179,16767050,6538685,16224179,9425770],28,5.6),Dn(new O(-7.8,4.6,-3),[16767050,16777215],14,4.6),Dn(new O(-4.6,4.6,-3),[16767050,16777215],14,4.6),en(new O(-6.2,4.8+fn*1.1,-4.6),`¡Nivel ${fn}!`,"#ffe36e",28,1.6)},Pm={chicken:25,sheep:45,cow:90,pig:60},Lm={chicken:"gallina",sheep:"oveja",cow:"vaca",pig:"cerdo"},Im={chicken:"🐔",sheep:"🐑",cow:"🐄",pig:"🐷"},rd=(d,E)=>{const P=Ri(E);if(!P.built){Ct.error(),Vt("Primero construye el corral",1.4);return}if(nc(E).length>=ic(E)){Ct.error(),Vt("Este corral est? lleno",1.6);return}const G=Pm[d];if(an<G){Ct.error(),Ps=.5,Vt("Te faltan "+(G-an)+" 🪙 para comprar "+Lm[d],1.6);return}Mi(-G);const te=tn(P.gateX+ft(-1.2,1.2),P.x1+.9,P.x2-.9),ee=tn((P.z1+P.z2)/2+ft(-.8,.8),P.z1+.9,P.z2-.9);Bl(d,te,ee,d==="chicken"?6:d==="cow"?18:d==="pig"?16:20,E,!1,1),en(new O(te,1.8,ee),Im[d]+" ?Comprado!","#ffe36e",20),Dn(new O(te,.8,ee),[16767050,9425770,16777215],10,2.6),Ct.ready(),ai()},Dm=d=>{const E=Ri(d);if(!(!E||E.built)){if(an<E.cost){Ct.error(),Ps=.5,Vt("Te faltan "+(E.cost-an)+" 🪙 para construir el corral",1.6);return}Mi(-E.cost),E.built=!0,sc(),Dn(new O(E.gateX,1,E.z2),[16767050,13208162,9425770],18,3.2),en(new O(E.gateX,2,E.z2),"📦 ¡Corral listo!","#ffe36e",22),Ct.upgrade(),ai()}},Nm=d=>{const E=kn.filter(ye=>ye.built);if(E.length<2){Vt("Construye otro corral para mover animales",1.6);return}const P=E.map(ye=>ye.id),G=P.indexOf(d.penId),te=P[(G+1)%P.length],ee=Ri(te);if(nc(te).length>=ic(te)){Ct.error(),Vt("Ese corral est? lleno",1.4);return}d.penId=te,d.x=tn(ee.gateX+ft(-1,1),ee.x1+.9,ee.x2-.9),d.z=tn((ee.z1+ee.z2)/2+ft(-.8,.8),ee.z1+.9,ee.z2-.9),d.tx=d.x,d.tz=d.z,d.hasTarget=!1,d.wait=.2,d.group.position.set(d.x,0,d.z),en(new O(d.x,1.6,d.z),"📦 Movido a "+ee.name,"#cfefff",18),Ct.plant(),ai()},od=d=>{if(d.baby){Ct.error(),Vt("Aún es pequeño, deja que crezca 🍼",1.4);return}if(d.timer>0){Ct.error();return}const E=new O(d.x,d.kind==="cow"?1.45:1.05,d.z);Qn.animalGoods++,d.kind==="cow"?(Mi(14),d.timer=Sm,en(new O(d.x,2.35,d.z),"+14 🥛","#ffd84a",21),Dn(E,[16777215,16774089,12576511],9,2.2),Ct.milk()):d.kind==="pig"?(Mi(12),d.timer=Em,en(new O(d.x,1.5,d.z),"+12 🍄","#ffd84a",21),Dn(E,[10119743,14266442,16033720],9,2.2),Ct.shear()):(Mi(18),d.timer=ql,en(new O(d.x,1.6,d.z),"+18 🧶","#ffd84a",21),Dn(E,[16777215,16249315,15721161],11,2.2),Ct.shear()),en(new O(d.x,d.kind==="cow"?2.4:2,d.z),"❤️","#ff6b81",19)},ad=()=>{if(Ci>0){Ct.error(),Vt(`El comedero estará listo en ${Math.ceil(Ci)} s`);return}Ci=Zh,ai(),vr.visible=!1,Ct.feed(),Vt("¡A comer! 🐔🐑🐄",1.6);for(const d of wn)d.eat=4.8,d.wait=0,d.hasTarget=!1,d.kind==="chicken"?d.timer=Math.max(.8,d.timer-5):d.kind==="cow"?d.timer=Math.max(0,d.timer-9):d.timer=Math.max(0,d.timer-10),en(new O(d.x,d.kind==="cow"?1.9:d.kind==="sheep"?1.45:d.kind==="pig"?1.25:.95,d.z),"❤️","#ff6b81",d.kind==="chicken"?14:19,1.2);Dn(new O(7.75,.8,2.35),[15253850,15913594,14266442],12,2.8);for(const d of kn)if(d.built)for(const E of["chicken","sheep","cow","pig"]){const P=wn.filter(G=>G.penId===d.id&&G.kind===E&&!G.baby&&G.breedCd<=0);P.length>=2&&nc(d.id).length<ic(d.id)&&(P[0].breedCd=120,P[1].breedCd=120,_m(E,d.id))}},cd=(d,E,P)=>{const G=new tt;G.position.set(d,.1,E),G.scale.setScalar(.01),s.add(G),M(G,y.sph,I(16775920,{rough:.45}),0,.11,0,.09,.12,.09,{s:!1});const te=new ut(y.ring,new Cn({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}));te.rotation.x=-Math.PI/2,te.position.y=.02,te.scale.setScalar(.28),G.add(te),Pi.push({group:G,x:d,z:E,age:P})},Um=d=>{const E=tn(d.x+Math.sin(d.yaw)*.42,7.05,11.9),P=tn(d.z+Math.cos(d.yaw)*.42,-2.7,3.35);cd(E,P,0),Ct.egg(),ai()},ld=d=>d.watered||d.state!=="growing"?!1:_n<=0&&!h?(Ct.error(),Vt("No tienes agua. Recógela en el barril o en el estanque 💧",1.8),!1):(h||(_n=Math.max(0,_n-1)),d.watered=!0,d.waterDrop.visible=!0,d.t=Math.min(d.crop.grow,d.t+d.crop.grow*.3),ai(),en(new O(d.x,1,d.z),h?"🌧️ ¡Regada!":"💧 ¡Regada!","#8fd3ff",16),Dn(new O(d.x,.45,d.z),[9425919,12576511,16777215],8,2),Ct.water(),!0),ud=(d=Jn)=>{if(_n>=Jn)return Vt("El agua ya está llena 💧",1.2),!1;const E=_n;return _n=tn(_n+d,0,Jn),en(new O(Ae.x,1.6,Ae.z),`+${Math.round(_n-E)} 💧`,"#8fd3ff",18),Ct.water(),ai(),!0},Fm=()=>{const d=Ae.x-10.2,E=Ae.z-6.6,P=Math.hypot(d,E)||1;Yt.state="cast",Yt.t=ft(1.3,2.9),Yt.x=10.2+d/P*1,Yt.z=6.6+E/P*.72,Te.position.set(Yt.x,.07,Yt.z),Te.visible=!0,Ze.position.set(Yt.x,.045,Yt.z),Ze.visible=!0,Ct.cast(),Vt("🎣 Lanzas el anzuelo… espera a que pique",1.8)},km=()=>{const d=mM();Yt.state="idle",Yt.t=0,Te.visible=!1,Ze.visible=!1,Mi(d.value),Qn.fish++,mi.fish++,la(),en(new O(Ae.x,1.8,Ae.z),`${d.icon} +${d.value} 🪙`,"#ffe36e",23),en(new O(Ae.x,1.35,Ae.z),`${d.name}`,"#ffffff",16,1.3),Dn(new O(Ae.x,1,Ae.z),d.id==="dorado"?[16767050,16774056,16756778]:[9425919,16777215,12576511],d.id==="dorado"?20:12,3),Ct.catch(),Vt(d.id==="dorado"?`✨ ¡Pez dorado! +${d.value} 🪙`:`¡Has pescado ${d.name.toLowerCase()}! +${d.value} 🪙`,2.2)},zm=()=>{It.happy=2.2,Qn.pets++,en(new O(It.x,1.05,It.z),"❤️","#ff6b81",24),en(new O(It.x,1.35,It.z),"¡Guau!","#fff8e8",15,1.1),Dn(new O(It.x,.7,It.z),[16748453,16765404,16777215],9,2.3),Ct.pet(),ai()},sn=(d,E,P=-1/0,G=1/0)=>typeof d=="number"&&Number.isFinite(d)?tn(d,P,G):E,_c=()=>{if(!(jh||ca||!n.isConnected))try{localStorage.setItem(Gu,JSON.stringify({v:1,savedAt:Date.now(),coins:an,selected:Rs,houseLevel:fn,feedT:Ci,goalIndex:Ls,worldMinutes:f,isRaining:h,rainTimer:ia,rainDuration:pc,rainCheckTimer:qr,ambientOn:ls,waterStored:_n,pantry:{...mi},truckCargo:{...qt},stats:{...Qn},player:[Ae.x,Ae.z,Ae.yaw],homeItems:{...We},pens:kn.map(d=>({id:d.id,built:d.built})),workers:Zn.map(d=>({x:+d.x.toFixed(2),z:+d.z.toFixed(2)})),plots:yn.map(d=>[d.state,d.crop.id,Math.round(d.t*100)/100,d.watered?1:0]),animals:wn.map(d=>({kind:d.kind,x:+d.x.toFixed(2),z:+d.z.toFixed(2),timer:Math.round(Math.max(0,d.timer)*10)/10,penId:d.penId,baby:d.baby?1:0,grow:+d.grow.toFixed(3),breedCd:Math.round(Math.max(0,d.breedCd)*10)/10})),eggs:Pi.map(d=>[d.x,d.z,d.age])}))}catch{}},Om=()=>{let d;try{const E=localStorage.getItem(Gu);if(!E)return!1;const P=JSON.parse(E);if(!P||typeof P!="object")return!1;d=P}catch{return!1}if(!d||d.v!==1)return!1;try{an=Math.round(sn(d.coins,30,0,1e9)),Rs=Math.round(sn(d.selected,0,0,ms.length-1)),fn=Math.round(sn(d.houseLevel,1,1,3)),Ls=Math.round(sn(d.goalIndex,0,0,$r.length)),Ci=sn(d.feedT,0,0,Zh),_n=sn(d.waterStored,10,0,Jn),f=sn(d.worldMinutes,540,0,1e9),h=d.isRaining===!0,ia=sn(d.rainTimer,0,0,7200),pc=sn(d.rainDuration,0,0,7200),qr=sn(d.rainCheckTimer,10,0,10),ls=d.ambientOn!==!1;const E=Array.isArray(d.pens)?d.pens:[];for(const Le of E){if(!Le||typeof Le!="object")continue;const ne=Le,Se=kn.find($e=>$e.id===Math.round(sn(ne.id,-1)));Se&&Se.id!==0&&(Se.built=ne.built===!0)}const P=d.homeItems;if(P&&typeof P=="object"){const Le=P;for(const ne of Object.keys(We))We[ne]=Le[ne]===!0}const G=d.pantry;if(G&&typeof G=="object"){const Le=G;for(const ne of Object.keys(mi))mi[ne]=Math.round(sn(Le[ne],0,0,1e9))}const te=d.truckCargo;if(te&&typeof te=="object"){const Le=te;for(const ne of Object.keys(qt))qt[ne]=Math.round(sn(Le[ne],0,0,999))}const ee=d.stats;if(ee&&typeof ee=="object"){const Le=ee;for(const ne of Object.keys(Qn))Qn[ne]=Math.round(sn(Le[ne],0,0,1e9))}if(Array.isArray(d.player)){const Le=sn(d.player[0],Ae.x,-16,16),ne=sn(d.player[1],Ae.z,-12,12);$(Le,ne)||(Ae.x=Le,Ae.z=ne,Ae.yaw=sn(d.player[2],Ae.yaw),hs.x=Ae.x,hs.z=Ae.z)}const ye=Array.isArray(d.plots)?d.plots:[];for(let Le=0;Le<yn.length&&Le<ye.length;Le++){const ne=yn[Le],Se=ye[Le];if(!Array.isArray(Se))continue;const $e=Se[0]==="growing"||Se[0]==="ready"?Se[0]:"empty",Ke=ms.find(mt=>mt.id===Se[1]);if($e==="empty"||!Ke)continue;ne.crop=Ke,ne.state=$e,ne.watered=Se[3]===1||Se[3]===!0,ne.t=sn(Se[2],0,0,Ke.grow*6);const ct=Ke.grow*(ne.watered?.5:1);ne.stage=$e==="ready"||ne.t>=ct?2:ne.t>=ct*.45?1:0,Ot(ne,ne.stage),ne.glow.visible=$e==="ready",ne.waterDrop.visible=ne.watered&&$e==="growing"}const Pe=Array.isArray(d.animals)?d.animals:[];if(Pe.length>0&&typeof Pe[0]=="object"&&Pe[0]!==null&&"kind"in Pe[0]){for(const Le of wn)Le.group.removeFromParent(),Le.bubble&&Le.bubble.remove();wn.length=0;for(const Le of Pe.slice(0,30)){if(!Le||typeof Le!="object")continue;const ne=Le,Se=ne.kind==="sheep"||ne.kind==="cow"||ne.kind==="pig"?ne.kind:"chicken",$e=Math.round(sn(ne.penId,0,0,2)),Ke=sn(ne.x,9,-12,12),ct=sn(ne.z,0,-10,10),mt=sn(ne.timer,10,0,600),it=ne.baby===1||ne.baby===!0,$t=sn(ne.grow,it?.2:1,0,1),Sn=sn(ne.breedCd,30,0,999),Dt=Bl(Se,Ke,ct,mt,$e,it,$t);Dt&&(Dt.breedCd=Sn)}}else wn.forEach((Le,ne)=>{Le.timer=sn(Pe[ne],Le.timer,0,600)});const Ue=Array.isArray(d.eggs)?d.eggs:[];for(const Le of Ue.slice(0,8))Array.isArray(Le)&&cd(sn(Le[0],9,7.05,11.9),sn(Le[1],.5,-2.7,3.35),sn(Le[2],0,0,60));const Oe=Array.isArray(d.workers)?d.workers:[];for(const Le of Oe.slice(0,Wr)){if(!Le||typeof Le!="object")continue;const ne=Le;let Se=sn(ne.x,-8.8,-13,13),$e=sn(ne.z,-3.2,-10,10);$(Se,$e)&&(Se=-8.2,$e=-2.6),Zn.push({x:Se,z:$e,yaw:0,phase:Math.random()*3,move:0,task:"idle",target:-1,workT:0,wait:ft(.3,1.2),tx:-7.8,tz:-2.4,cd:0})}return xr(),!0}catch{return!1}},$l=[{key:"bed",label:"Cama de paja",icon:"🛏️",cost:25,level:1,x:-1.9,z:-1.4},{key:"table",label:"Mesa",icon:"🪑",cost:40,level:1,x:.2,z:.1},{key:"rug",label:"Alfombra",icon:"🧶",cost:55,level:2,x:-.2,z:.2},{key:"lamp",label:"Lámpara",icon:"🪔",cost:70,level:2,x:2.5,z:.9},{key:"kitchen",label:"Cocina",icon:"🍳",cost:120,level:3,x:-2.2,z:1.3}],Bm=()=>{let d=null;const E=Oe=>{(!d||Oe.score<d.score)&&(d=Oe)};if(de){const Oe=Math.hypot(Ae.x-60,Ae.z-62.15);Oe<1.2&&E({kind:"exit",plot:null,animal:null,score:Oe/1.2});const Le=Math.hypot(Ae.x-(60+2.1),Ae.z-(60-1.8));Le<1.2&&E({kind:"workbench",plot:null,animal:null,score:Le/1.2+.05});for(const ne of $l){if(We[ne.key])continue;const Se=Math.hypot(Ae.x-(60+ne.x),Ae.z-(60+ne.z));Se<1.1&&E({kind:"homeitem",plot:null,animal:null,score:Se/1.1+.1,item:ne.key})}return d}for(const Oe of yn){const Le=Math.max(Math.abs(Ae.x-Oe.x)-.675,0),ne=Math.max(Math.abs(Ae.z-Oe.z)-.675,0),Se=Math.hypot(Le,ne);Se<.55&&E({kind:"plot",plot:Oe,animal:null,score:Se/.55+.2})}const P=Math.hypot(Ae.x+6.2,Ae.z+3.05);P<1.35&&E({kind:"door",plot:null,animal:null,score:P/1.35+.1});const G=Math.hypot(Ae.x-7.75,Ae.z-2.65);G<1.45&&E({kind:"trough",plot:null,animal:null,score:G/1.45+.15});const te=Math.hypot(Ae.x- -2.6,Ae.z- -5.5);te<1.4&&E({kind:"barrel",plot:null,animal:null,score:te/1.4+.1});const ee=Math.hypot(Ae.x-10.2,Ae.z-6.6);if(Yt.state!=="idle"&&ee<3.6)return{kind:"pond",plot:null,animal:null,score:0};ee<3.05&&E({kind:"pond",plot:null,animal:null,score:ee/3.05*.5+.2});const ye=Math.hypot(Ae.x-It.x,Ae.z-It.z);ye<1.45&&E({kind:"dog",plot:null,animal:null,score:ye/1.45+.12});const Pe=Math.hypot(Ae.x- -9.4,Ae.z- -3.8);Pe<1.4&&E({kind:"hire",plot:null,animal:null,score:Pe/1.4+.1});const Ue=Math.hypot(Ae.x- -10.4,Ae.z-3);Ue<1.8&&E({kind:"truck",plot:null,animal:null,score:Ue/1.8+.1});for(const Oe of kn){const Le=Math.hypot(Ae.x-Oe.gateX,Ae.z-(Oe.z2+.4));Le<1.5&&(Oe.built?E({kind:"buy",plot:null,animal:null,score:Le/1.5+.12,penId:Oe.id,buyKind:"chicken"}):E({kind:"pen",plot:null,animal:null,score:Le/1.5+.1,penId:Oe.id}))}for(const Oe of wn){const Le=Oe.kind==="cow"?1.5:Oe.kind==="chicken"?.85:1.05,ne=Math.hypot(Ae.x-Oe.x,Ae.z-Oe.z);ne<Le&&E({kind:Oe.kind,plot:null,animal:Oe,score:ne/Le+.15})}return d},Hm=()=>{de=!0,Ge.visible=!0,Ae.x=60,Ae.z=60+1.4,Ae.yaw=Math.PI,Ae.pitch=0,Ht(),Vt("🛖 Dentro de tu casa. ¡Constrúyela a tu gusto!",2)},Vm=()=>{de=!1,Ge.visible=!1,Ae.x=-6.2,Ae.z=-2.2,Ae.yaw=Math.PI,hs.x=Ae.x,hs.z=Ae.z,Vt("🌿 De vuelta a la granja",1.2)},Gm=d=>{const E=$l.find(P=>P.key===d);if(!(!E||We[d])){if(fn<E.level){Ct.error(),Vt(`Necesitas casa nivel ${E.level} para construir esto`,1.8);return}if(an<E.cost){Ct.error(),Ps=.5,Vt(`Te faltan ${E.cost-an} 🪙 para ${E.label.toLowerCase()}`,1.6);return}Mi(-E.cost),We[d]=!0,Ht(),Dn(new O(60+E.x,1,60+E.z),[16767050,16774056,9425770,16224179],16,3),en(new O(60+E.x,1.5,60+E.z),`${E.icon} ¡Listo!`,"#ffe36e",22),Ct.upgrade(),ai()}},Wm=()=>{const d=fs;if(d)if((d.kind!=="pond"||Yt.state==="idle")&&(Ae.act=1),d.kind==="plot"&&d.plot)d.plot.state==="empty"?Rm(d.plot):d.plot.state==="ready"?sd(d.plot):d.plot.watered?Vt("Esta parcela ya está regada 💧",1.2):ld(d.plot);else if(d.kind==="door")Hm();else if(d.kind==="exit")Vm();else if(d.kind==="workbench")Cm();else if(d.kind==="homeitem"&&d.item)Gm(d.item);else if(d.animal){const E=d.animal;!E.baby&&E.kind!=="chicken"&&E.timer<=0?od(E):Nm(E)}else if(d.kind==="trough")ad();else if(d.kind==="dog")zm();else if(d.kind==="hire")Ko();else if(d.kind==="pen"&&d.penId!=null)Dm(d.penId);else if(d.kind==="buy"&&d.penId!=null)rd("chicken",d.penId);else if(d.kind==="truck"){const E=qt.wheat+qt.carrot+qt.berry+qt.pumpkin+qt.melon,P=qt.wheat*us.wheat+qt.carrot*us.carrot+qt.berry*us.berry+qt.pumpkin*us.pumpkin+qt.melon*us.melon;if(E<=0){Ct.error(),Vt("Carga la camioneta con 1-5 y luego pulsa E para vender",1.8);return}Mi(P);for(const G of Object.keys(qt))qt[G]=0;Ul(),en(new O(-11.2,2,3),`+${P} 🪙`,"#ffd84a",24),Dn(new O(-11.2,1,3),[16767050,16773560,9425770],14,3),Ct.ready(),Vt(`¡Venta enviada! +${P} 🪙 🚚`,2),ai()}else d.kind==="barrel"?_n>=Jn?Vt("El barril ya está lleno 💧",1.2):ud(8):d.kind==="pond"&&(Yt.state==="bite"?km():Yt.state==="cast"?Vt("Aún no pica… espera un poco 🎣",1.2):_n<Jn?ud(Jn-_n):Fm())},Kl=[];for(let d=0;d<12;d++){const E=new Bn({color:16777215,roughness:1,transparent:!0,opacity:0,emissive:8947848,emissiveIntensity:.4}),P=new ut(y.puff,E);P.visible=!1,P.castShadow=!1,s.add(P),Kl.push({m:P,mt:E,v:new O,life:0,max:1})}let Zl=0;$h=Om(),id(),sc(),Ul(),b.textContent=String(an),vc(),Jh(),Qh(),la(),yc(),$h&&(Vt("💾 Partida recuperada",2.2),ra=0),o("pagehide",()=>_c()),o("beforeunload",()=>_c()),document.addEventListener("visibilitychange",()=>{document.hidden&&_c()},{signal:a});const Jl=new O,jn=new O,Xm=()=>({w:n.clientWidth||t.clientWidth||1,h:n.clientHeight||t.clientHeight||1});let fd=1,hd=1;const Ql=(d,E,P)=>(Jl.set(d,E,P).project(e),{x:(Jl.x*.5+.5)*fd,y:(1-(Jl.y*.5+.5))*hd}),ua=(d,E,P,G,te)=>{if(!d)return;if(!te){d.style.display!=="none"&&(d.style.display="none");return}const ee=Ql(E,P,G);d.style.display="block",d.style.transform=`translate(-50%,-100%) translate(${ee.x.toFixed(1)}px,${(ee.y+Math.sin(jt*4+E)*4).toFixed(1)}px)`},bc=(d,E,P)=>Zn.some((G,te)=>te!==P&&G.task===d&&G.target===E),qm=d=>{xr();for(let E=0;E<Zn.length;E++){const P=Zn[E],G=na[E];P.cd=Math.max(0,P.cd-d);const te=()=>{for(let ne=0;ne<10;ne++){const Se=-9.2+ft(-2.2,2.2),$e=-3+ft(-1.8,2.2);if(!$(Se,$e)){P.tx=Se,P.tz=$e;return}}P.tx=-7.8,P.tz=-2.2};if(P.task==="idle"&&(P.wait-=d,P.wait<=0&&P.cd<=0)){let ne=!1;for(let Se=0;Se<yn.length;Se++)if(yn[Se].state==="ready"&&!bc("harvest",Se,E)){P.task="harvest",P.target=Se,ne=!0;break}if(!ne){for(let Se=0;Se<Pi.length;Se++)if(!bc("egg",Se,E)){P.task="egg",P.target=Se,ne=!0;break}}if(!ne)for(let Se=0;Se<wn.length;Se++){const $e=wn[Se];if($e.kind!=="chicken"&&!$e.baby&&$e.timer<=0&&!bc("animal",Se,E)){P.task="animal",P.target=Se,ne=!0;break}}if(!ne&&(_n>0||h))for(let Se=0;Se<yn.length;Se++){const $e=yn[Se];if($e.state==="growing"&&!$e.watered&&!bc("water",Se,E)){P.task="water",P.target=Se,ne=!0;break}}ne||(te(),P.wait=ft(1.2,2.4),P.cd=.6)}let ee=P.tx,ye=P.tz,Pe=.35,Ue=!1,Oe=!1;const Le=kn.find(ne=>ne.built&&ne.id!==0&&P.x>=ne.x1+.2&&P.x<=ne.x2-.2&&P.z>=ne.z1+.2&&P.z<=ne.z2-.2);if(Le){let ne=P.task==="idle";if(!ne){if(P.task==="harvest"||P.task==="water"){const Se=yn[P.target];Se&&(ne=!(Se.x>=Le.x1&&Se.x<=Le.x2&&Se.z>=Le.z1&&Se.z<=Le.z2))}else if(P.task==="animal"){const Se=wn[P.target];Se&&(ne=Se.penId!==Le.id)}else if(P.task==="egg"){const Se=Pi[P.target];Se&&(ne=!(Se.x>=Le.x1&&Se.x<=Le.x2&&Se.z>=Le.z1&&Se.z<=Le.z2))}}if(ne){const Se=Le.gateX,$e=Le.z2+.9,Ke=Le.z2-.8,ct=Math.hypot(P.x-Se,P.z-Ke)<1;ee=Se,ye=ct?$e:Ke,Pe=.35,Oe=!0}}if(!Oe){if(P.task==="harvest"||P.task==="water"){const ne=yn[P.target];!ne||P.task==="harvest"&&ne.state!=="ready"||P.task==="water"&&!(ne.state==="growing"&&!ne.watered)?(P.task="idle",P.wait=.2):(ee=ne.x,ye=ne.z+.55,Pe=.55,Ue=Math.hypot(P.x-ee,P.z-ye)<Pe)}else if(P.task==="animal"){const ne=wn[P.target];if(!ne||ne.kind==="chicken"||ne.baby||ne.timer>0)P.task="idle",P.wait=.2;else{const Se=Ri(ne.penId),$e=ne.x,Ke=ne.z+(ne.kind==="cow"?.9:.7);if(P.x>=Se.x1+.2&&P.x<=Se.x2-.2&&P.z>=Se.z1+.2&&P.z<=Se.z2-.2)ee=$e,ye=Ke,Pe=.85,Ue=Math.hypot(P.x-$e,P.z-Ke)<.95;else{const mt=Se.gateX,it=Se.z2+.8,$t=Se.z2-.9,Sn=Math.hypot(P.x-mt,P.z-it)<1;ee=mt,ye=Sn?$t:it,Pe=.35,Ue=!1}}}else if(P.task==="egg"){const ne=Pi[P.target];if(!ne)P.task="idle",P.wait=.2;else{const Se=kn.find($e=>ne.x>=$e.x1&&ne.x<=$e.x2&&ne.z>=$e.z1&&ne.z<=$e.z2)??null;if(Se)if(P.x>=Se.x1+.2&&P.x<=Se.x2-.2&&P.z>=Se.z1+.2&&P.z<=Se.z2-.2)ee=ne.x,ye=ne.z,Pe=.6,Ue=Math.hypot(P.x-ne.x,P.z-ne.z)<.7;else{const Ke=Se.gateX,ct=Se.z2+.8,mt=Se.z2-.9,it=Math.hypot(P.x-Ke,P.z-ct)<1;ee=Ke,ye=it?mt:ct,Pe=.35,Ue=!1}else ee=ne.x,ye=ne.z,Pe=.6,Ue=Math.hypot(P.x-ee,P.z-ye)<Pe}}}if(Ue){if(P.move=ps(P.move,0,10,d),P.workT+=d,P.workT>.45){if(P.task==="harvest"){const ne=yn[P.target];ne&&ne.state==="ready"&&(sd(ne),en(new O(ne.x,1.8,ne.z),"?","#fff2b8",16,.9))}else if(P.task==="water"){const ne=yn[P.target];ne&&ne.state==="growing"&&!ne.watered&&ld(ne)&&en(new O(ne.x,1.8,ne.z),"??","#cfefff",16,.9)}else if(P.task==="animal"){const ne=wn[P.target];ne&&ne.kind!=="chicken"&&ne.timer<=0&&(od(ne),en(new O(ne.x,2.2,ne.z),"?","#fff2b8",16,.9))}else if(P.task==="egg"){const ne=Pi[P.target];if(ne){Mi(6),Qn.animalGoods++,en(new O(ne.x,.95,ne.z),"+6 🪙","#ffd84a",18),Dn(new O(ne.x,.35,ne.z),[16767050,16774872,16769902],7,2.2),Ct.egg(),ne.group.removeFromParent();const Se=P.target;Pi.splice(Se,1);for(const $e of Zn)$e.task==="egg"&&($e.target===Se?($e.task="idle",$e.target=-1):$e.target>Se&&$e.target--)}}P.task="idle",P.target=-1,P.workT=0,P.wait=ft(.4,1),P.cd=.4}}else{P.workT=0;const ne=ee-P.x,Se=ye-P.z,$e=Math.hypot(ne,Se);if($e>Pe){const ct=P.x,mt=P.z,it=Math.min($e-Pe*.5,2.4*d),$t=P.x+ne/$e*it,Sn=P.z+Se/$e*it;let Dt=!1,zn=!1;if($($t,P.z)||(P.x=$t,Dt=!0),$(P.x,Sn)||(P.z=Sn,zn=!0),!Dt&&!zn){const Ve=-Se/$e*it,St=ne/$e*it,Gt=Math.random()<.5?1:-1;$(P.x+Ve*Gt,P.z+St*Gt)?$(P.x-Ve*Gt,P.z-St*Gt)?(P.task="idle",P.target=-1,P.wait=.8,P.cd=1,te()):(P.x-=Ve*Gt,P.z-=St*Gt,Dt=!0):(P.x+=Ve*Gt,P.z+=St*Gt,Dt=!0)}const U=Math.hypot(P.x-ct,P.z-mt);P.move=ps(P.move,U>5e-4?1:0,10,d),P.phase+=U*3.4,U>1e-4&&(P.yaw=xo(P.yaw,Math.atan2(P.x-ct,P.z-mt),1-Math.exp(-10*d)))}else P.move=ps(P.move,0,10,d),P.task==="idle"&&(P.wait-=d*.5)}if(G){G.group.visible=!de,G.group.position.set(P.x,0,P.z),G.group.rotation.y=P.yaw;const ne=Math.sin(P.phase)*.6*P.move;G.legs[0].rotation.x=ne,G.legs[1].rotation.x=-ne,G.arms[0].rotation.x=-ne*.8,G.arms[1].rotation.x=ne*.8,G.head.rotation.y=Math.sin(jt*.9+E)*.15*(1-P.move),G.group.position.y=Math.abs(Math.sin(P.phase))*.04*P.move}}};function Ym(d){const E=tn(d,0,.05);!ta&&r.has("KeyP")&&ed(!Cs),r.has("KeyT")&&td(),r.has("KeyM")&&nd();const P=Cs||ta,G=P?0:E*Sa[Vr];jt+=G,f+=G*1.5,Math.floor(f)!==Kh&&(Kh=Math.floor(f),Qh());const te=.5-.5*Math.cos(f%1440/1440*Zi),ee=de;ae.intensity=ee?.25:(1.55+.95*te)*(1-.38*_i),xe.intensity=ee?1.15:(.85+.45*te)*(1-.22*_i),Ne.intensity=ee?.15:(.25+.25*te)*(1-.2*_i);const ye=tn(1-te*1.15,0,.55);ee?(s.background=new gt(15984328),s.fog=null,xe.color.setHSL(.1,.25,.95),xe.groundColor.setHSL(.08,.2,.45)):(s.fog instanceof pr||(s.fog=new pr(14676991,28,78)),s.fog.color.setHSL(.58,.35,tn(.9-ye*.55-_i*.12,.18,.92)),s.fog.near=26-_i*6,s.fog.far=78-_i*18,s.background=V,xe.color.setHSL(.58,.25,tn(.92-ye*.45,.25,.95)),xe.groundColor.setHSL(.28,.28,tn(.45-ye*.2,.12,.5))),re.opacity=ee?0:1-_i*.35,re.transparent=!0,re.emissiveIntensity=.15+te*.25,re.color.setHSL(0,0,tn(1-ye*.35,.55,1)),Hr.visible=!ee&&_i>.01;const Pe=.1;ia-=G;const Ue=10;if(qr=qr-G,qr<=0&&(qr=Ue,!h&&Math.random()<Pe*(Ue/60))){h=!0,pc=ft(120,600),ia=pc;for(const Ke of yn)Ke.state==="growing"&&!Ke.watered&&(Ke.watered=!0,Ke.waterDrop.visible=!0);Vt("🌧️ ¡Empieza a llover! Tus cultivos se riegan solos y el barril se llena",2.6)}if(h&&ia<=0&&(h=!1,Vt("🌤️ Vuelve a salir el sol",1.8)),_i=ps(_i,h?1:0,2.2,E),Hr.visible=!de&&_i>.01,Yn.intensity=de?1.4:0,_i>.01&&G>0){const Ke=15*G;for(let ct=0;ct<Wl;ct++){let mt=cs[ct*6+1]-Ke;mt<0&&(mt+=Xh),cs[ct*6+1]=mt,cs[ct*6+4]=mt-.45}Xl.needsUpdate=!0}Hr.visible&&(Yh.opacity=.46*_i),h&&(_n=tn(_n+G*.8,0,Jn));const Oe=tn(_n/Jn,0,1);Rh.scale.set(1,.2+Oe*.9,1),Rh.position.y=.18+Oe*.58,Ch.scale.y=Math.max(.05,Oe*1),Ch.position.y=.22+Oe*.66/2,Am(E,te),Gr-=E,Gr<=0&&(_c(),Gr=20);const Le=Xm();fd=Le.w,hd=Le.h,oe.textContent=`💧 Agua: ${Math.floor(_n)}/${Jn}`,oe.style.display=de?"none":"block";const ne=e.aspect||1,Se=de?45:40;if(e.fov!==Se&&(e.fov=Se,e.near=.1,e.far=de?40:160,e.updateProjectionMatrix()),de){const mt=Math.cos(Ae.pitch);e.position.set(Ae.x,1.62,Ae.z),e.lookAt(Ae.x+Math.sin(Ae.yaw)*mt*2.2,1.62+Math.sin(Ae.pitch)*2.2,Ae.z+Math.cos(Ae.yaw)*mt*2.2)}else{const Ke=tn(13.6/(Math.tan(ii.degToRad(Se/2))*ne),22,40),ct=ii.degToRad(50);hs.x=ps(hs.x,Ae.x,4.5,E),hs.z=ps(hs.z,Ae.z,4.5,E);const mt=hs.x,it=hs.z;e.position.set(mt,.6+Math.sin(ct)*Ke,it+Math.cos(ct)*Ke),e.lookAt(mt,.6,it)}e.updateMatrixWorld();const $e=r.has("Digit1")?0:r.has("Digit2")?1:r.has("Digit3")?2:r.has("Digit4")?3:r.has("Digit5")?4:-1;if($e>=0)if(!de&&fs&&fs.kind==="buy"&&fs.penId!=null&&$e<=3){const ct=["chicken","sheep","cow","pig"][$e];rd(ct,fs.penId)}else if(!de&&fs&&fs.kind==="truck"){const Ke=["wheat","carrot","berry","pumpkin","melon"],ct=$e,mt=Ke[ct];mi[mt]>0?(mi[mt]--,qt[mt]++,la(),Ul(),Ct.plant(),en(new O(-11.2,1.2,3),`${ms[ct].icon} cargado`,"#ffe36e",16,.8)):(Ct.error(),Vt(`No tienes ${ms[ct].name.toLowerCase()} en la despensa`,1.2))}else $e!==Rs&&(Rs=$e,vc());if(P){j.style.display="none",oa="";for(const Ke of yn)Ke.frame.visible=!1;fs=null}else{let Ke=0;if(de){let U=0;(i.has("KeyA")||i.has("ArrowLeft"))&&(U-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(U+=1);let Ve=0;if((i.has("KeyW")||i.has("ArrowUp"))&&(Ve+=1),(i.has("KeyS")||i.has("ArrowDown"))&&(Ve-=1),Ae.yaw+=U*G*2.6,Ve!==0){const St=(i.has("ShiftLeft")||i.has("ShiftRight")?4.2:2.8)*Ve,Gt=Ae.x,On=Ae.z,Yi=Ae.x+Math.sin(Ae.yaw)*St*G;$(Yi,Ae.z)||(Ae.x=Yi);const Is=Ae.z+Math.cos(Ae.yaw)*St*G;$(Ae.x,Is)||(Ae.z=Is),Ke=Math.hypot(Ae.x-Gt,Ae.z-On)}}else{let U=0,Ve=0;(i.has("KeyW")||i.has("ArrowUp"))&&(Ve-=1),(i.has("KeyS")||i.has("ArrowDown"))&&(Ve+=1),(i.has("KeyA")||i.has("ArrowLeft"))&&(U-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(U+=1);const St=Math.hypot(U,Ve);if(St>0){U/=St,Ve/=St;const Gt=i.has("ShiftLeft")||i.has("ShiftRight")?6.3:4.3,On=Ae.x,Yi=Ae.z,Is=Ae.x+U*Gt*G;$(Is,Ae.z)||(Ae.x=Is);const gi=Ae.z+Ve*Gt*G;$(Ae.x,gi)||(Ae.z=gi),Ke=Math.hypot(Ae.x-On,Ae.z-Yi),Ae.yaw=xo(Ae.yaw,Math.atan2(U,Ve),1-Math.exp(-14*G))}}Ae.phase+=Ke*3.2,Ae.move=ps(Ae.move,Ke>1e-4?1:0,12,G),Ae.act=Math.max(0,Ae.act-G*3.2),As.position.set(Ae.x,0,Ae.z),As.rotation.y=Ae.yaw,As.visible=!de;const ct=Math.sin(Ae.phase)*.7*Ae.move;if(uc[0].rotation.x=ct,uc[1].rotation.x=-ct,ea[0].rotation.x=-ct*.85,ea[1].rotation.x=ct*.85,ea[0].rotation.z=.14+Math.sin(jt*1.8)*.025,ea[1].rotation.z=-.14-Math.sin(jt*1.8)*.025,os.position.y=Math.abs(Math.sin(Ae.phase))*.055*Ae.move+Math.sin(jt*2)*.006,os.rotation.x=Ae.move*.06,as.rotation.y=Math.sin(jt*.8)*.08*(1-Ae.move),$s){const U=Ae.move;if(Gl){const Ve=Gl,St=Math.sin(Ae.phase),Gt=Ae.act>0?Math.sin(tn(1-Ae.act,0,1)*Math.PI):0;Ve.hips.position.y=-.44+Math.abs(St)*.045*U+Math.sin(jt*2.2)*.006,Ve.hips.rotation.x=U*.08+Gt*.2,Ve.hips.rotation.z=St*.04*U,Ve.legL.rotation.x=St*.72*U,Ve.legR.rotation.x=-St*.72*U,Ve.armL.rotation.x=-St*.62*U+Math.sin(jt*1.7)*.05*(1-U)-Gt*1.5,Ve.armR.rotation.x=St*.62*U-Math.sin(jt*1.7)*.05*(1-U)-Gt*1.5,Ve.armL.rotation.z=-1.2-Gt*.25,Ve.armR.rotation.z=1.2+Gt*.25,Ve.head.rotation.x=-.03*U+Math.sin(jt*1.3)*.03*(1-U)+Gt*.22,Ve.head.rotation.y=Math.sin(jt*.8)*.12*(1-U),$s.position.y=0,$s.rotation.set(0,0,0)}else $s.position.y=Math.abs(Math.sin(Ae.phase))*.07*U+Math.sin(jt*2)*.008,$s.rotation.x=U*.1+Math.sin(Ae.phase*2)*.025*U,$s.rotation.z=Math.sin(Ae.phase)*.055*U,$s.rotation.y=Math.sin(jt*.8)*.06*(1-U)}{const U=Ae.x-It.x,Ve=Ae.z-It.z,St=Math.hypot(U,Ve);let Gt=0;if(St>1.75){const gi=Math.min(6.4,2.5+(St-1.75)*1.9),Ds=It.x,Zs=It.z,Mc=It.x+U/St*gi*G;$(Mc,It.z)||(It.x=Mc);const wc=It.z+Ve/St*gi*G;$(It.x,wc)||(It.z=wc),Gt=Math.hypot(It.x-Ds,It.z-Zs),It.yaw=xo(It.yaw,Math.atan2(U,Ve),1-Math.exp(-10*G)),It.phase+=Gt*4.2}else St>.5&&(It.yaw=xo(It.yaw,Math.atan2(U,Ve),1-Math.exp(-4*G)));if(St>11&&!$(Ae.x,Ae.z)){const gi=Ae.x-Math.sin(Ae.yaw)*1.8,Ds=Ae.z-Math.cos(Ae.yaw)*1.8;$(gi,Ds)||(It.x=gi,It.z=Ds)}const On=Gt>5e-4||St>1.75;It.happy>0&&(It.happy=Math.max(0,It.happy-G));const Yi=It.happy>0,Is=Yi?Math.abs(Math.sin(jt*9))*.22:0;qi.position.set(It.x,(On?Math.abs(Math.sin(It.phase))*.07:0)+Is,It.z),qi.rotation.y=It.yaw+(Yi?Math.sin(jt*9)*.35:0),hc.rotation.y=Math.sin(jt*(Yi?24:On?16:7))*(Yi?.7:On?.55:.35),Ks.rotation.x=On?Math.sin(It.phase*2)*.08:-.08+Math.sin(jt*2)*.03,dc&&(dc.rotation.z=On?Math.sin(It.phase)*.06:0,dc.rotation.x=On?Math.abs(Math.sin(It.phase))*.06:Math.sin(jt*1.6)*.015)}const mt=Math.hypot(Ae.x+6.2,Ae.z+3.1)<2.5;be.rotation.y=ps(be.rotation.y,mt?1.25:0,7,G),sa<1&&(sa=Math.min(1,sa+G*2.4),Jt.scale.setScalar(.9+.1*Yp(sa)));for(const U of yn){if(U.state==="growing"){U.t+=G;const Ve=U.watered,St=1+(te-.5)*1,Gt=Ve?U.crop.grow*.5*St:U.crop.grow*St,On=U.t>=Gt?2:U.t>=Gt*.45?1:0;On!==U.stage&&(U.stage=On,Ot(U,On)),U.t>=Gt&&(U.state="ready",U.glow.visible=!0,en(new O(U.x,1.05,U.z),"¡Listo! ✨","#ffe36e",15,.9),Math.hypot(Ae.x-U.x,Ae.z-U.z)<9&&Ct.ready())}U.cropGroup&&(U.pop<1&&(U.pop=Math.min(1,U.pop+G*4.6)),U.cropGroup.rotation.z=Math.sin(jt*1.7+U.col*1.3+U.row*.8)*(U.state==="ready"?.04:.022),U.cropGroup.position.y=.16+(U.state==="ready"?Math.sin(jt*2.6+U.col+U.row)*.02:0),U.cropGroup.scale.setScalar(Math.max(.01,Yp(U.pop)))),U.state==="ready"&&(U.glowMat.opacity=.5+.3*Math.sin(jt*4+U.col+U.row),U.sparkleT-=G,U.sparkleT<=0&&(U.sparkleT=ft(1.2,2.4),Math.abs(U.x-Ae.x)+Math.abs(U.z-Ae.z)<11&&en(new O(U.x+ft(-.3,.3),1.15,U.z+ft(-.2,.2)),"✨","#fff3a8",14,.85)))}for(const U of wn){U.baby&&(U.grow=Math.min(1,U.grow+G/120),U.grow>=1&&(U.baby=!1,en(new O(U.x,1.2,U.z),"🐣 ¡Creció!","#ffe36e",18))),U.breedCd=Math.max(0,U.breedCd-G),U.kind==="chicken"?U.baby||(U.timer<=0?Pi.length<8?(Um(U),U.timer=ft(11,16)):U.timer=.6:U.timer-=G):U.eat<=0&&!U.baby&&(U.timer=Math.max(0,U.timer-G));let Ve=!1;const St=U.slot%5,Gt=7.02+St*.29,On=1.92+St%2*.12;if(U.eat>0)U.eat-=G,Ve=zh(U,Gt,On,U.kind==="chicken"?2.7:U.kind==="sheep"?2:U.kind==="pig"?1.25:1.5,G),Ve||(U.yaw=xo(U.yaw,0,1-Math.exp(-8*G)),U.head.rotation.x=.5+Math.sin(jt*7+U.slot)*.1);else if(U.wait>0)U.wait-=G;else if(U.hasTarget)Ve=zh(U,U.tx,U.tz,U.speed,G),Ve||(U.hasTarget=!1,U.wait=ft(1.1,3.2));else{const gi=Ri(U.penId),Ds=U.kind==="cow",Zs=gi.x1+(Ds?1.2:.8),Mc=gi.x2-(Ds?1.2:.8),wc=gi.z1+.8,jm=gi.z2-.8;for(let dd=0;dd<14&&!U.hasTarget;dd++){const eu=ft(Zs,Mc),tu=ft(wc,jm);bm(U.penId,eu,tu)&&Math.hypot(eu-U.x,tu-U.z)>.7&&(U.tx=eu,U.tz=tu,U.hasTarget=!0)}U.hasTarget||(U.wait=.4)}const Yi=Ve?Math.abs(Math.sin(U.phase))*(U.kind==="chicken"?.045:U.kind==="cow"?.05:.02):0,Is=U.baby?.55+.45*U.grow:1;if(U.group.scale.setScalar(Is),U.group.position.set(U.x,Yi,U.z),U.group.rotation.y=U.yaw,U.kind==="chicken"?(U.group.rotation.z=Ve?Math.sin(U.phase)*.1:0,U.eat<=0&&(U.head.rotation.x=Ve?Math.sin(U.phase*2)*.12:Math.max(0,Math.sin(jt*2.6+U.slot*1.9))**3*.85)):U.kind==="sheep"&&U.fluff?(U.fluff.scale.setScalar(.42+.58*tn(1-U.timer/ql,0,1)),U.head.rotation.x=Ve?Math.sin(U.phase*2)*.08:.06*Math.sin(jt*1.4+U.slot)):(U.tail&&(U.tail.rotation.z=Math.sin(jt*4.5+U.slot)*.35),U.eat<=0&&(U.head.rotation.x=Ve?Math.sin(U.phase*2)*.05:0)),U.glb){const Ds=U.eat>0&&Math.hypot(U.x-Gt,U.z-On)<.4?.23+Math.sin(jt*7+U.slot)*.05:Ve?Math.sin(U.phase*2)*.045:Math.sin(jt*1.3+U.slot)*.015;if(U.glb.rotation.x=ps(U.glb.rotation.x,Ds,10,G),U.kind==="sheep"&&U.glb.scale.setScalar(.84+.16*tn(1-U.timer/ql,0,1)),(U.kind==="cow"||U.kind==="pig")&&(U.glb.rotation.y=Math.sin(jt*1.1+U.slot)*.04),U.legs){U.gait=ps(U.gait,Ve?1:0,9,G);const Zs=Math.sin(U.phase*2)*.58*U.gait;U.legs[0].rotation.x=Zs,U.legs[1].rotation.x=-Zs,U.legs[2].rotation.x=-Zs,U.legs[3].rotation.x=Zs,U.glb.rotation.z=Math.sin(U.phase)*.035*U.gait}}}for(let U=Pi.length-1;U>=0;U--){const Ve=Pi[U];if(Ve.age+=G,Ve.group.scale.setScalar(Math.min(1,.15+Ve.age*3.2)*(1+Math.sin(Ve.age*5)*.035)),Ve.group.position.y=.1+Math.sin(Ve.age*3+Ve.x)*.015,Math.hypot(Ae.x-Ve.x,Ae.z-Ve.z)<.74){Mi(6),Qn.animalGoods++,en(new O(Ve.x,.95,Ve.z),"+6 🥚","#ffd84a",18),Dn(new O(Ve.x,.35,Ve.z),[16767050,16774872,16769902],7,2.2),Ct.egg(),Ve.group.removeFromParent(),Pi.splice(U,1);for(const St of Zn)St.task==="egg"&&(St.target===U?(St.task="idle",St.target=-1):St.target>U&&St.target--)}}if(Ci>0&&(Ci-=G,Ci<=0&&(Ci=0,vr.visible=!0,ai())),de||qm(G),Yt.state!=="idle"&&(Math.hypot(Ae.x-10.2,Ae.z-6.6)>3.7?(Yt.state="idle",Yt.t=0,Te.visible=!1,Ze.visible=!1):Yt.state==="cast"?(Yt.t-=G,Yt.t<=0&&(Yt.state="bite",Yt.t=.95,Ct.bite(),en(new O(Yt.x,.7,Yt.z),"¡Pica! 🎣","#ffe36e",20,.9))):(Yt.t-=G,Yt.t<=0&&(Yt.state="idle",Te.visible=!1,Ze.visible=!1,Vt("Se escapó el pez… 🐟",1.6)))),Te.visible){Te.position.y=.06+Math.sin(jt*5.5)*.018+(Yt.state==="bite"?Math.abs(Math.sin(jt*22))*.07:0);const U=1.5+Math.sin(jt*(Yt.state==="bite"?12:4.2))*.25;Ze.scale.set(U,U,1),Ze.position.set(Yt.x,.045,Yt.z)}fs=Bm(),(r.has("KeyE")||r.has("Space")||r.has("MouseLeft"))&&Wm(),r.has("KeyF")&&ad();let it="",$t=!1,Sn=!1;for(const U of yn)U.frame.visible=!1;const Dt=fs;if(Dt){if(Dt.kind==="plot"&&Dt.plot){const U=Dt.plot;if(U.frame.visible=!0,jn.set(U.x,1.15,U.z),U.state==="empty"){const Ve=ms[Rs];an>=Ve.cost?it=`<kbd>E</kbd>Plantar ${Ve.icon} ${Ve.name}<span class="cost">${Ve.cost} 🪙</span>`:($t=!0,it=`Sin monedas para ${Ve.icon} ${Ve.name} (${Ve.cost} 🪙)`)}else if(U.state==="growing"){const Ve=Math.max(0,U.crop.grow-U.t),St=Math.round(tn(U.t/U.crop.grow,0,1)*100);U.watered?($t=!0,it=`💧 ${U.crop.icon} ${U.crop.name} · ${Math.ceil(Ve)} s<span class="bar"><i style="width:${St}%"></i></span>`):it=`<kbd>E</kbd>Regar ${U.crop.icon} ${U.crop.name}<span class="gain">+30%</span><span class="bar"><i style="width:${St}%"></i></span>`}else it=`<kbd>E</kbd>Cosechar ${U.crop.icon} ${U.crop.name}<span class="gain">+1 a despensa</span>`}else if(Dt.kind==="door")jn.set(-6.2,2.8,-2.95),it="<kbd>E</kbd>Entrar en la casa 🛖";else if(Dt.kind==="exit")jn.set(60,1.1,62.15),it="<kbd>E</kbd>Salir a la granja 🌿";else if(Dt.kind==="workbench"){jn.set(62.1,1.3,58.2);const U=jl();fn>=3?($t=!0,it="🏡 ¡Casa al máximo nivel!"):an>=U?it=`<kbd>E</kbd>Mejorar casa · nivel ${fn+1}<span class="cost">${U} 🪙</span>`:($t=!0,it=`🛠️ Mejorar a nivel ${fn+1} · faltan ${U-an} 🪙`)}else if(Dt.kind==="homeitem"&&Dt.item){const U=$l.find(Ve=>Ve.key===Dt.item);U&&(jn.set(60+U.x,1.2,60+U.z),fn<U.level?($t=!0,it=`${U.icon} ${U.label} · requiere nivel ${U.level}`):an>=U.cost?it=`<kbd>E</kbd>Construir ${U.icon} ${U.label}<span class="cost">${U.cost} 🪙</span>`:($t=!0,it=`${U.icon} ${U.label} · faltan ${U.cost-an} 🪙`))}else if(Dt.kind==="trough")jn.set(7.75,1.3,2.65),Ci<=0?it='<kbd>E</kbd>Llenar el comedero<span class="gain">gratis</span>':($t=!0,it=`🌾 Comedero listo en ${Math.ceil(Ci)} s`);else if(Dt.kind==="barrel")jn.set(-2.6,1.5,-5.5),_n>=Jn?($t=!0,it=`💧 Barril lleno (${_n}/${Jn})`):it=`<kbd>E</kbd>Recoger agua del barril<span class="gain">+8 💧</span><span class="cost">${_n}/${Jn}</span>`;else if(Dt.animal){const U=Dt.animal;jn.set(U.x,U.kind==="cow"?2.25:U.kind==="pig"?1.3:1.5,U.z),U.kind==="chicken"?it='<kbd>E</kbd>Mover gallina a otro corral<span class="cost">📦</span>':U.baby?it=`<kbd>E</kbd>Mover bebé ${U.kind==="cow"?"ternero":U.kind==="sheep"?"cordero":"lechón"}<span class="cost">${Math.round(U.grow*100)}%</span>`:U.kind==="cow"?U.timer<=0?it='<kbd>E</kbd>Ordeñar vaca<span class="gain">+14 🪙</span>':it=`<kbd>E</kbd>Mover vaca · leche en ${Math.ceil(U.timer)}s<span class="cost">📦</span>`:U.kind==="pig"?U.timer<=0?it='<kbd>E</kbd>Recoger trufa<span class="gain">+12 🪙</span>':it=`<kbd>E</kbd>Mover cerdo · trufa en ${Math.ceil(U.timer)}s<span class="cost">📦</span>`:U.timer<=0?it='<kbd>E</kbd>Esquilar oveja<span class="gain">+18 🪙</span>':it=`<kbd>E</kbd>Mover oveja · lana en ${Math.ceil(U.timer)}s<span class="cost">📦</span>`}else if(Dt.kind==="pond")jn.set(Yt.x,.5,Yt.z),Yt.state==="bite"?(Sn=!0,it="<kbd>E</kbd>¡Tira del anzuelo ahora!"):Yt.state==="cast"?($t=!0,it="🎣 Esperando que pique…"):_n<Jn?it=`<kbd>E</kbd>Recoger agua del estanque<span class="gain">llenar 💧</span><span class="cost">${_n}/${Jn}</span>`:it="<kbd>E</kbd>Pescar en el estanque 🎣";else if(Dt.kind==="dog")jn.set(It.x,1.2,It.z),it="<kbd>E</kbd>Acariciar a Toby 🐶";else if(Dt.kind==="truck"){jn.set(-10.4,1.8,3);const U=qt.wheat+qt.carrot+qt.berry+qt.pumpkin+qt.melon,Ve=qt.wheat*us.wheat+qt.carrot*us.carrot+qt.berry*us.berry+qt.pumpkin*us.pumpkin+qt.melon*us.melon;U>0?it=`<kbd>1</kbd>-<kbd>5</kbd> cargar · <kbd>E</kbd> vender carga<span class="gain">+${Ve} 🪙</span>`:it='<kbd>1</kbd>🌾6 <kbd>2</kbd>🥕14 <kbd>3</kbd>🍓24 <kbd>4</kbd>🎃30 <kbd>5</kbd>🍈35 <span class="cost">cargar</span>'}else if(Dt.kind==="hire")jn.set(-9.4,1.9,-3.8),Zn.length>=Wr?($t=!0,it=`👷 Empleados: ${Zn.length}/${Wr} (completo)`):an>=Xr?it=`<kbd>E</kbd>Contratar empleado ${Zn.length}/${Wr}<span class="cost">${Xr} 🪙</span>`:($t=!0,it=`👷 Contratar empleado · faltan ${Xr-an} 🪙`);else if(Dt.kind==="pen"&&Dt.penId!=null){const U=Ri(Dt.penId);jn.set(U.gateX,1.8,U.z2+.4),an>=U.cost?it=`<kbd>E</kbd>Construir ${U.name}<span class="cost">${U.cost} 🪙</span>`:($t=!0,it=`🪵 ${U.name} · faltan ${U.cost-an} 🪙`)}else if(Dt.kind==="buy"&&Dt.penId!=null){const U=Ri(Dt.penId);jn.set(U.gateX,1.8,U.z2+.4),it=`<kbd>1</kbd>🐔25 <kbd>2</kbd>🐑45 <kbd>3</kbd>🐄90 <kbd>4</kbd>🐷60 <span class="cost">${nc(U.id).length}/${ic(U.id)}</span>`}}if(it){const U=it+($t?"|s":Sn?"|a":"|n");U!==oa&&(oa=U,j.innerHTML=it.replace(/🪙/g,l),j.classList.toggle("soft",$t),j.classList.toggle("alert",Sn),j.style.display="flex");const Ve=Ql(jn.x,jn.y,jn.z);j.style.transform=`translate(-50%,-100%) translate(${Ve.x.toFixed(1)}px,${(Ve.y-12).toFixed(1)}px)`}else oa!==""&&(oa="",j.style.display="none");for(const U of wn)U.bubble&&ua(U.bubble,U.x,U.kind==="cow"?2.85:U.kind==="pig"?1.45:2,U.z,!de&&U.timer<=0&&U.eat<=0);ua(Ie,-6.2,fn===1?4.8:6.6,-5.9,!de&&fn<3&&an>=jl()),ua(kr,-9.4,3.8,-3.8,!de&&Zn.length<Wr),Ph.textContent=`💧 ${Math.floor(_n)}/${Jn}`,ua(Ph,-2.6,2.2,-5.5,!de);const zn=qt.wheat+qt.carrot+qt.berry+qt.pumpkin+qt.melon;Dh.textContent=zn>0?`🚚 ${zn}`:"🚚",ua(Dh,-10.4,2.8,3,!de);for(const U of F)U.g.position.x=U.baseX+Math.sin(jt*U.sp+U.phase)*1.6;for(const U of Gh){const Ve=jt*U.sp+U.ph;U.g.position.set(U.cx+Math.cos(Ve)*U.r+Math.sin(Ve*2.3)*.4,.9+Math.sin(Ve*3)*.25,U.cz+Math.sin(Ve*1.4)*U.r*.7),U.g.rotation.y=Math.sin(Ve)*.6;const St=Math.sin(jt*22+U.ph)*.85;U.w1.rotation.z=St,U.w2.rotation.z=-St}if(Zl-=G,Zl<=0){Zl=.5;const U=Kl.find(Ve=>Ve.life<=0);if(U){const Ve=-6.2+(fn===1?1.7:1.45),St=fn===1?4.52:6.16;U.m.position.set(Ve+ft(-.08,.08),St,-6-.85),U.v.set(ft(-.18,.26),ft(.75,1.05),ft(-.06,.1)),U.max=U.life=ft(2,2.8),U.m.visible=!0}}for(const U of Kl){if(U.life<=0){U.m.visible&&(U.m.visible=!1);continue}U.life-=G;const Ve=tn(1-U.life/U.max,0,1);U.m.position.addScaledVector(U.v,G),U.m.scale.setScalar(.2+Ve*.85),U.mt.opacity=(1-Ve)*.62,U.life<=0&&(U.m.visible=!1)}for(const U of xc){if(U.life<=0)continue;if(U.life-=G,U.life<=0){U.mesh.visible=!1;continue}U.v.y-=9.5*G,U.mesh.position.addScaledVector(U.v,G);const Ve=.06;U.mesh.position.y<Ve&&(U.mesh.position.y=Ve,U.v.y*=-.35,U.v.x*=.6,U.v.z*=.6),U.mesh.rotation.x+=U.spin.x*G,U.mesh.rotation.y+=U.spin.y*G,U.mesh.rotation.z+=U.spin.z*G,U.mesh.scale.setScalar(Math.max(.005,U.mesh.scale.x*(1-G*.9)))}for(let U=Yr.length-1;U>=0;U--){const Ve=Yr[U];if(Ve.life-=G,Ve.life<=0){Ve.el.remove(),Yr.splice(U,1);continue}Ve.pos.y+=Ve.vel*G,Ve.vel=Math.max(.25,Ve.vel-G*.9);const St=Ql(Ve.pos.x,Ve.pos.y,Ve.pos.z),Gt=1-Ve.life/Ve.max,On=Gt<.16?.55+Gt/.16*.6:1.15-Math.min(.15,(Gt-.16)*.45);Ve.el.style.transform=`translate(-50%,-50%) translate(${St.x.toFixed(1)}px,${St.y.toFixed(1)}px) scale(${On.toFixed(3)})`,Ve.el.style.opacity=(Gt>.7?tn((1-Gt)/.3,0,1):1).toFixed(2)}if(Ls<$r.length&&$r[Ls].done()){const U=Ls===$r.length-1;Ls++,Jh(),Vt(U?"¡Objetivo final completado! 🌟":"¡Objetivo completado! 🎉",2.2),Ct.goal()}}mc=Math.max(0,mc-E*3.6),Ps=Math.max(0,Ps-E*2.2),x.style.transform=`scale(${(1+mc*.16).toFixed(3)}) rotate(${(Math.sin(jt*55)*Ps*7).toFixed(2)}deg)`,ra=Math.max(0,ra-E*2.5),z.style.transform=`translateX(-50%) scale(${(1+ra*.07).toFixed(3)})`,gc>0&&(gc-=E,N.style.opacity=tn(gc/.35,0,1).toFixed(2))}return{update:Ym,state:()=>({coins:an,seed:ms[Rs].id,houseLevel:fn,feedReady:Ci<=0,plots:yn.map(d=>d.state==="empty"?"empty":`${d.crop.id}:${d.state}:${Math.round(tn(d.state==="growing"?d.t/d.crop.grow:1,0,1)*100)}%`),animals:wn.map(d=>`${d.kind}:${d.timer<=0?"ready":Math.ceil(d.timer)}`),eggs:Pi.length,player:[Number(Ae.x.toFixed(2)),Number(Ae.z.toFixed(2))],stats:Qn,goal:Ls,day:Math.floor(f/1440)+1,clock:`${String(Math.floor(f%1440/60)).padStart(2,"0")}:${String(Math.floor(f%60)).padStart(2,"0")}`,fishing:Yt.state,pantry:{...mi}})}};function xM(s){const e=new Set;s.background instanceof Tn&&e.add(s.background),s.environment&&e.add(s.environment),s.traverse(t=>{if(t instanceof Bi&&e.add(t),t instanceof $a&&t.skeleton&&e.add(t.skeleton),t instanceof ec&&e.add(t),"geometry"in t&&t.geometry instanceof on&&e.add(t.geometry),"material"in t){for(const n of[t.material].flat())if(n instanceof zi){e.add(n);for(const i of Object.values(n))i instanceof Tn&&e.add(i);if(n instanceof Fn)for(const{value:i}of Object.values(n.uniforms))i instanceof Tn&&e.add(i)}}}),s.clear();for(const t of e)try{t.dispose()}catch(n){console.warn(n)}}function vM(s,e,t){const n=new D0;n.background=new gt(11458026);const i=new Xn(55,t,.05,2e3);i.position.set(0,2.8,9),i.lookAt(0,1,0);const r=new AbortController,o=new Set,a=new Set,c={x:0,y:0,dx:0,dy:0},l=document.createElement("div");l.dataset.gameHud="",l.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2";function u(m,x){window.addEventListener(m,b=>{l.isConnected&&!l.hidden&&x(b)},{signal:r.signal})}let f;function h(){r.abort(),l.remove(),n.removeFromParent();try{f?.dispose?.()}catch(m){console.warn(m)}xM(n)}try{if(f=s({scene:n,camera:i,canvas:e,hud:l,keys:o,pressed:a,pointer:c,on:u,signal:r.signal}),typeof f?.update!="function")throw new Error("src/game.ts must return { update(dt) { … } }");if(!n.getObjectByProperty("isLight",!0)){const m=new mr(16770493,2.3);m.position.set(4,8,3),n.add(new Ya(15004927,11575703,1.8),m)}return f.update(0),{api:f,scene:n,camera:i,hud:l,keys:o,pressed:a,pointer:c,dispose:h,failed:!1}}catch(m){throw h(),m}}function yM(s,e){const{scene:t,camera:n,canvas:i}=e,r=()=>!e.bridge||e.bridge.getActiveCamera()===n,o=()=>vM(s,i,n.aspect);let a=o(),c=a;const l=new tt;l.name="Game",t.add(l);const u=new AbortController,{signal:f}=u;function h(){const w=!r();c.hud.hidden!==w&&(c.hud.hidden=w,w&&x());const T=c.scene,L=c.camera;t.background=T.background,t.environment=T.environment,t.fog=T.fog,L.getWorldPosition(n.position),L.getWorldQuaternion(n.quaternion),n.up.copy(L.up),(n.fov!==L.fov||n.zoom!==L.zoom||n.near!==L.near||n.far!==L.far)&&(n.fov=L.fov,n.zoom=L.zoom,n.near=L.near,n.far=L.far,n.updateProjectionMatrix())}function m(){c.pressed.clear(),c.pointer.dx=c.pointer.dy=0}function x(){c.keys.clear(),m()}function b(w){x(),c.scene.removeFromParent(),c.hud.remove(),c=w,l.add(c.scene),i.parentElement.append(c.hud),h()}try{b(a)}catch(w){throw a.dispose(),l.removeFromParent(),w}function g(w){if(w===(c!==a))return;const T=c;b(w?o():a),w||T.dispose(),e.parts.get("game")?.value===C&&e.bridge?.refreshSceneTree()}function p(){const w=c;b(o()),w===a&&(a=c),w.dispose(),e.parts.get("game")?.value===C&&e.bridge?.refreshSceneTree()}function S(w,T){if(!T)return c.keys.delete(w);c.keys.has(w)||(c.keys.add(w),c.pressed.add(w))}function _(w,T){const L=Number(i.parentElement?.dataset.sensitivity)||1;c.pointer.dx+=w*L,c.pointer.dy+=T*L}function v(w){if(document.pointerLockElement===i){c.pointer.x=c.pointer.y=0;return}const T=i.getBoundingClientRect();!T.width||!T.height||(c.pointer.x=(w.clientX-T.left)*2/T.width-1,c.pointer.y=1-(w.clientY-T.top)*2/T.height)}window.addEventListener("summer:walk",w=>{const T=w.detail;if(!T||T.captured===!1)return x();T.captured===!0&&(c.pointer.x=c.pointer.y=0),Number.isFinite(T.dx)&&Number.isFinite(T.dy)&&_(T.dx,T.dy),!(typeof T.code!="string"||typeof T.down!="boolean")&&T.code!=="KeyN"&&(T.code==="MouseLeft"&&T.down?c.pressed.add("MouseLeft"):S(T.code,T.down))},{signal:f}),window.addEventListener("keydown",w=>{if(!r()||w.defaultPrevented||w.isComposing||w.metaKey||w.ctrlKey||w.altKey)return;const T=w.target===window?document.activeElement:w.target;if(!(T!==i&&T!==document.body&&T!==document.documentElement)){if(w.code==="Tab"||w.code==="Escape")return x();w.repeat||w.code==="KeyN"||(S(w.code,!0),(w.code==="Space"||w.code.startsWith("Arrow"))&&w.preventDefault())}},{signal:f}),window.addEventListener("keyup",w=>S(w.code,!1),{signal:f}),window.addEventListener("pointerdown",w=>{w.target!==i||w.button!==0||!r()||(v(w),S("MouseLeft",!0))},{signal:f,capture:!0}),window.addEventListener("pointermove",w=>{w.target!==i||!r()||(v(w),_(w.movementX,w.movementY))},{signal:f,capture:!0}),window.addEventListener("pointerup",w=>{w.button===0&&S("MouseLeft",!1)},{signal:f,capture:!0}),window.addEventListener("pointercancel",x,{signal:f,capture:!0}),window.addEventListener("blur",x,{signal:f}),window.addEventListener("focusin",w=>{w.target!==i&&x()},{signal:f}),window.addEventListener("summer:restart",p,{signal:f}),window.addEventListener("summer:settings",w=>{w.detail?.typing&&x()},{signal:f}),window.addEventListener("summer:scene",w=>{w.detail||x()},{signal:f}),document.addEventListener("visibilitychange",x,{signal:f});const C={collision:!1,testing:()=>c!==a,setMode:g,restart:p,update(w){c.pressed.has("KeyR")&&p(),c.camera.aspect!==n.aspect&&(c.camera.aspect=n.aspect,c.camera.updateProjectionMatrix());try{c.failed||c.api.update(w)}catch(T){throw c.failed=!0,T}finally{m()}h()},state:()=>c.api.state?.()??{},snapshot:()=>({live:a.api.snapshot?.(),test:c!==a,run:c!==a?c.api.snapshot?.():void 0,held:[...c.keys],x:c.pointer.x,y:c.pointer.y}),restore(w){w.live!==void 0&&a.api.restore?.(w.live),w.test&&(b(o()),w.run!==void 0&&c.api.restore?.(w.run));for(const T of w.held??[])c.keys.add(T);c.pointer.x=w.x??0,c.pointer.y=w.y??0},dispose(){u.abort(),c!==a&&c.dispose(),a.dispose(),l.removeFromParent()}};return C}const{cos:ar,sin:fi,exp:vo,hypot:Mh}=Math,Ea=ii.smoothstep;function rm(s,e){return Mh((s+14)/24,(e+20)/13)+.027*fi(s*.45)*ar(e*.32)}function _M(s,e){const t=Mh(s,e),n=24*vo(-(((s-51)/34)**2+((e+68)/28)**2))+27*vo(-(((s+75)/42)**2+((e+82)/36)**2))+12*vo(-(((s-74)/36)**2+((e+12)/26)**2))+18*vo(-(((s+57)/28)**2+((e-14)/42)**2))+9*vo(-(((s+1)/24)**2+((e+99)/17)**2)),i=fi(s*.083+e*.017)*ar(e*.098)+.54*fi(s*.21+e*.056)+.31*fi(e*.17),r=(.22*fi(s*.31+e*.19)+.11*fi(e*.4)+Ea(t,18,90)*(4.9+2.4*i)+n)*Ea(t,1,9),o=2.55*vo(-((s/11)**2+((e-1)/6.9)**2)),a=rm(s,e),c=2.9*(1-Ea(a,.64,1.13)),l=(5.6+.45*i)*(1-Ea(a,.12,.86));return(r+o)*Ea(a,.91,1.3)-c-l}function bM(s,e){const t=new tt;t.name="Valley",s.add(t),s.fog=new pr(13097706,26,167);const n=new mr(16770223,4.1);n.position.set(-40,24.8,-80),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:190}),n.shadow.camera.updateProjectionMatrix(),n.shadow.normalBias=.045,n.shadow.bias=-25e-5,t.add(n,new Ya(13427967,6781264,1.12)),e.shadowMap.enabled=!0,e.shadowMap.type=c0,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;const i=new mh;function r(Q,se=!0){const y=i.load("./summer/"+Q+".png");return y.wrapS=y.wrapT=_s,y.anisotropy=4,se&&(y.colorSpace=Rn),y.repeat.set(72,72),y}const o=r("grass_albedo"),a=r("grass_normal",!1),c=r("rock_albedo"),l=new Xs(360,360,256,256).rotateX(-Math.PI/2),u=l.attributes.position,f=new Float32Array(3*u.count),h=new gt,m=Q=>Q*(.4+.6*Math.abs(Q/180));for(let Q=0;Q<u.count;Q++){const se=m(u.getX(Q)),y=m(u.getZ(Q)),Fe=_M(se,y);u.setXYZ(Q,se,Fe,y),l.attributes.uv.setXY(Q,se/360,y/360);const I=.5+.23*fi(se*.34+fi(y*.54))+.22*ar(y*.41+se*.19)+.1*fi(se*1.6+y*.83);h.setRGB(.62+.7*I,1.13+.32*I,.38+.19*I),h.multiplyScalar(.95+.13*fi(se*.19+ar(y*.21))+.12*fi(y*.092+se*.14)),h.toArray(f,3*Q)}const x=Q=>Math.max(0,Math.min(255,Math.floor(128+Math.sign(Q)*Math.abs(Q)*256/360/(.2+Math.sqrt(.04+Math.abs(Q)/300)))));function b(Q,se){const y=x(Q)+x(se)*257,Fe=(Q-u.getX(y))/(u.getX(y+1)-u.getX(y)),I=(se-u.getZ(y))/(u.getZ(y+257)-u.getZ(y));return Fe+I<=1?u.getY(y)*(1-Fe-I)+u.getY(y+1)*Fe+u.getY(y+257)*I:u.getY(y+258)*(Fe+I-1)+u.getY(y+1)*(1-I)+u.getY(y+257)*(1-Fe)}l.setAttribute("color",new mn(f,3)),l.computeVertexNormals();const g=new Bn({map:o,roughness:1,vertexColors:!0});g.onBeforeCompile=Q=>{Q.uniforms.reliefMap={value:a},Q.uniforms.rockMap={value:c},Q.vertexShader=`varying vec3 landPos; varying float slope;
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
      `)};const p=new ut(l,g);p.receiveShadow=!0,p.name="Meadow",t.add(p);let S=1277;const _=()=>(S=Math.imul(S,1664525)+1013904223>>>0)/4294967296,v=[[-11,-7.7,7.9],[-15,-6,5],[13,-16,8.8],[16,-17,6],[-22,-40,8],[22,19,7],[-15,21,9]],C=[[-37,-55,6],[-40,-51,4],[-42,-56,7],[41,-72,7],[44,-72,5],[32,-80,5],[17,-54,6],[20,-50,7]],w=[[-6,-8,1.1],[6,-10,.61],[6.9,-10,.39],[12,-14,.96]],T=[[-8,-7,.86],[12,-13,1.2]],L=[];for(let Q=0;Q<135;Q++){const se=_()*Math.PI*2,y=32+_()*79,Fe=y*fi(se),I=y*ar(se);if(rm(Fe,I)<1.15||Math.abs(Fe)<14&&I<0)continue;const Xe=Fe>13&&I<0||Fe<-47?C:v;Q<58?Xe.push([Fe,I,3+_()*6]):w.push([Fe,I,.5+_()*2.6]),Q%4===0&&T.push([Fe+2,I+1,1.2+_()])}for(const Q of[.41,1.72,2.35,3.81,5.74])for(let se=0;se<12;se++){const y=Q+_()*.115;L.push([-14+23.4*ar(y),-20+12.6*fi(y),.4+_()*.67])}const R=Array.from({length:8},(Q,se)=>[ar(se*Math.PI/8),fi(se*Math.PI/8)]);function A(Q,se,y){const Fe=Q==="rock_c",I=Q==="broad_a",Xe=y.max.y-y.min.y,ge=y.getCenter(new O),M=new Un,V=[],xe=new O;for(const Ne of se){if(Ne.material.alphaTest)continue;const Ee=Ne.geometry.attributes.position;for(let Qe=0;Qe<Ee.count;Qe++)xe.fromBufferAttribute(Ee,Qe).applyMatrix4(Ne.matrixWorld),!Fe&&xe.y<=y.min.y+.125*Xe&&M.expandByPoint(xe),(Fe||xe.y<=y.min.y+Xe*(I?.36:.155))&&V.push(xe.clone())}M.isEmpty()?ge.y=y.min.y:(M.getCenter(ge),ge.y=M.min.y);const ae=R.map(([Ne,Ee])=>{let Qe=1/0,re=-1/0;for(const D of V){const Z=D.x-ge.x,pe=D.z-ge.z;if(!Fe&&!I&&Z*Z+pe*pe>(.05*Xe)**2)continue;const Ce=Z*Ne+pe*Ee;Qe=Math.min(Qe,Ce),re=Math.max(re,Ce)}const F=Xe*.016;return[Ne,Ee,Math.min(Qe,-F),Math.max(re,F)]});return{center:ge,outline:ae}}const z=new Map,N=(Q,se)=>Q*256+se,k=6;function H(Q){const{x:se,z:y,r:Fe}=Q,I=Fe+5;for(let Xe=Math.floor((se-I)/k);Xe<=Math.floor((se+I)/k);Xe++)for(let ge=Math.floor((y-I)/k);ge<=Math.floor((y+I)/k);ge++){const M=N(Xe,ge),V=z.get(M);V?V.push(Q):z.set(M,[Q])}}const q=(Q,se)=>z.get(N(Math.floor(Q/k),Math.floor(se/k)));function X(Q,se,y=-1/0,Fe){const I=q(Q,se);if(!I)return!1;for(const Xe of I){if(y>=Xe.top)continue;const ge=Q-Xe.x,M=se-Xe.z;if(ge*ge+M*M>(Xe.r+.28)**2)continue;let V=!0;for(const[xe,ae,Ne,Ee]of Xe.planes){const Qe=ge*xe+M*ae;if(Qe<Ne-.28||Qe>Ee+.28){V=!1;break}}if(V)return!0}return!1}function K(Q,se,y,Fe,I=!1){const Xe=q(Q,se);if(!Xe)return!0;for(const{x:ge,z:M,r:V}of Xe){const xe=ge-Q,ae=M-se;if(I){if(xe*xe+ae*ae<(V+.75)**2)return!1}else if(Math.abs(xe*Fe-ae*y)<3.2+V&&Math.abs(xe*y+ae*Fe-.4)<3.1+V)return!1}return!0}const j=[],oe=new O,fe=[];function he(Q){if(!(oe.distanceToSquared(Q)<4)){oe.copy(Q);for(const se of fe)se()}}const Ie=new nm;let ze=!1;const ue=new Set;function Me(Q,se){const y=se.map(()=>_()*Math.PI*2);Ie.load("./summer/"+Q+".glb",({scene:Fe})=>{Fe.updateMatrixWorld(!0);const I=[],Xe=[],ge=new Un;if(Fe.traverse(re=>{if(!(re instanceof ut))return;const F=re.material;if(ze){re.geometry.dispose(),F.map?.dispose(),F.dispose();return}if(ue.add(F),re.parent?.name==="lod1"||re.name==="lod1"){Xe.push(re);return}I.push(re),ge.expandByObject(re)}),ze||ge.isEmpty())return;const M=A(Q,I,ge),V=se.map(([re,F,D],Z)=>{const pe=D/(ge.max.y-ge.min.y),Ce=y[Z],we=fi(Ce),qe=ar(Ce),Ye=Q==="rock_c",de=Q==="cattails",We=b(re,F)-D*(Ye?.43:de?.083:.038),$=new un;if($.scale.setScalar(pe),$.rotation.y=Ce,$.position.set(re,We-M.center.y*pe,F),$.translateX(-M.center.x*pe),$.translateZ(-M.center.z*pe),$.updateMatrix(),!de){const _e=M.outline.map(([De,Be,Je,Y])=>[De*qe+Be*we,Be*qe-De*we,Je*pe,Y*pe]),W=De=>Math.max(-_e[De][2],_e[De][3]),J=Mh(W(0),W(4)),ce=We+(ge.max.y-M.center.y)*pe;if(H({x:re,z:F,r:J,top:ce,planes:_e}),Ye||Q==="broad_a"||Q==="fir_c"){const De=J+.42;j.push(new Un(new O(re-De,We-.42,F-De),new O(re+De,ce+.42,F+De)))}}return $.matrix}),xe=new _t,ae=new Uint8Array(se.length);function Ne(re,F){const D=re.material;D.alphaTest&&(D.alphaTest=.65,D.alphaToCoverage=!1,D.color.setRGB(.46,.66,.31),D.metalness=0,D.roughness=1);const Z=new Bi(re.geometry,D,se.length);return Z.name=Q,Z.castShadow=Z.receiveShadow=!0,t.add(Z),()=>{Z.count=0;for(let pe=0;pe<V.length;pe++)ae[pe]===F&&Z.setMatrixAt(Z.count++,xe.multiplyMatrices(V[pe],re.matrixWorld));Z.visible=Z.count>0,Z.instanceMatrix.needsUpdate=!0,Z.computeBoundingSphere()}}const Ee=[...I.map(re=>Ne(re,0)),...Xe.map(re=>Ne(re,1))];function Qe(re=!1){let F=re;if(Xe.length)for(let D=0;D<se.length;D++){const[Z,pe,Ce]=se[D],we=ii.clamp(Ce*6,24,46)+(ae[D]?-3:3),qe=(Z-oe.x)**2+(pe-oe.z)**2>we*we?1:0;qe!==ae[D]&&(ae[D]=qe,F=!0)}if(F)for(const D of Ee)D()}Qe(!0),Xe.length&&fe.push(Qe),e.shadowMap.needsUpdate=!0,window.dispatchEvent(new Event("summer:terrain-ready"))})}return Me("broad_a",v),Me("fir_c",C),Me("rock_c",w),Me("bush_a",T),Me("cattails",L),{ground:b,blocks:X,clearSite:K,avoidance:j,update:he,dispose(){ze=!0,s.remove(t),n.shadow.dispose(),t.traverse(Q=>{Q instanceof ut&&Q.geometry.dispose(),Q instanceof Bi&&Q.dispose()});for(const Q of ue){for(const se of Object.values(Q))se instanceof Tn&&se.dispose();Q.dispose()}for(const Q of[g,o,a,c])Q.dispose()}}}function MM(){let s=59304;const e=new Uint8Array(256*256);for(let i=0;i<e.length;i++)s=Math.imul(s,1664525)+1013904223>>>0,e[i]=s>>>24;const t=new oh(e,256,256,bl);t.wrapS=t.wrapT=_s,t.magFilter=t.minFilter=vi,t.needsUpdate=!0;function n(i,r){const o=Math.floor(i),a=Math.floor(r),c=o&255,l=o+1&255,u=(a&255)<<8,f=(a+1&255)<<8;let h=i-o,m=r-a;h=h*h*(3-2*h),m=m*m*(3-2*m);const x=e[c+u]+h*(e[l+u]-e[c+u]),b=e[c+f]+h*(e[l+f]-e[c+f]);return(x+m*(b-x))/127.5-1}return{tile:t,noise:n}}function wM(s){const n=new on,i=new Float32Array(896*83*3),r=new Uint32Array(896*82*6),{cos:o,sin:a,abs:c,max:l,min:u,exp:f}=Math;for(let h=0;h<896;h++){const m=h*Math.PI*2/896,x=a(m),b=-o(m),g=.86+.14*o(m*3)-c(a(5*m-.42+.46*a(m*9)))*.38,p=1+.21*a(7*m-.6)+.14*a(18*m);for(let S=0;S<=82;S++){const _=175+3.55*S,v=x*_,C=b*_,w=v+s(v*.014,C*.014)*11,T=C+s(C*.011,v*.011)*14;let L=0;for(let X=0,K=.016,j=1;X<5;X++,K*=2.14,j*=.48)L+=(.39-c(s(w*K+3.6*X,T*K+37)))*j;const R=36*p*f(-(((_-246)/45)**2)),A=122*g*f(-(((_-368)/61)**2)),z=u(1,S/10),N=(l(R,A)*(1+L*.41)+L*14)*z-8*(1-z)-48*l(0,1-S*.5),k=h*83+S;if(i[k*3]=v,i[k*3+1]=N,i[k*3+2]=C,S===82)continue;const H=(h+1)%896*83+S,q=(h*82+S)*6;r[q]=k,r[q+1]=H,r[q+2]=H+1,r[q+3]=H+1,r[q+4]=k+1,r[q+5]=k}}return n.setAttribute("position",new mn(i,3)),n.setIndex(new mn(r,1)),n.computeVertexNormals(),n}const SM=`
  varying vec3 p;
  varying vec3 n;
  void main() {
    p = (modelMatrix * vec4(position, 1.)).xyz;
    n = normal;
    gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
  }
`,om=`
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
`,EM=om+`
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
`,TM=om+`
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
`;function AM(s){const{tile:e,noise:t}=MM(),n={value:0};function i(a){return new Fn({uniforms:{field:{value:e},time:n},vertexShader:SM,fragmentShader:a})}const r=new ut(new Xo(900,36,18),i(EM));r.material.side=hi,r.material.depthWrite=!1,r.renderOrder=5,r.name="Clouds";const o=new ut(wM(t),i(TM));return o.name="High country",s.add(r,o),{update(a){n.value=a},dispose(){s.remove(r,o);for(const a of[r,o])a.geometry.dispose(),a.material.dispose();e.dispose()}}}const Pr=-.75;function RM(s,e,t){const n=new Xn,i=new gr(640,384,{type:e.extensions.has("EXT_color_buffer_float")?Go:bs}),r=new _t,o={value:0},a={value:new O(0,0,-100)},c={value:0},l=new Fn({uniforms:{glitterTint:{value:new gt(16777215)},lakeTint:{value:new gt(16777215)},clock:o,splash:a,wake:c,image:{value:i.texture},projected:{value:r}},transparent:!0,depthWrite:!1,side:Ti,forceSinglePass:!0,vertexShader:`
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
    `}),u=new ut(new Xs(56,34),l);u.name="Lake",u.rotation.x=-Math.PI/2,u.position.set(-14,Pr,-20),s.add(u);const f=CM(s,o,a),h=new O;let m=!1,x=-1;const b=new _t,g=new O,p=new O,S=new _t,_=new Un().setFromObject(u),v=new _t,C=new or,w=new Kt,T=new Kt,L=new O,R=new O(0,1,0),A=new Ml;let z=-1/0;function N(k){o.value=k,t.updateWorldMatrix(!0,!1);const H=h.x,q=h.z;h.setFromMatrixPosition(t.matrixWorld);const X=Math.max(.001,k-x),K=Math.hypot(h.x-H,h.z-q)/X,j=Pr-h.y,oe=u.visible&&Math.abs(h.x+14)<28&&Math.abs(h.z+20)<17,fe=oe&&j>0;oe&&m!==fe&&x>=0&&K<30&&a.value.set(h.x,h.z,k);const he=oe&&j>-.56&&j<.7&&K<30;if(c.value=ii.damp(c.value,he?Math.min(K*.42,1):0,4,X),x=k,m=fe,f.update(fe?j:0),!u.visible||fe){z=-1/0;return}const Ie=t.matrixWorld,ze=t.projectionMatrix;if(k>=z&&!e.shadowMap.needsUpdate&&v.equals(ze)){const y=k-z;if(y<.2&&b.equals(Ie)||y<1/30-.001&&h.distanceToSquared(g)<1&&L.setFromMatrixColumn(Ie,2).dot(p)>.993)return}if(A.setFromProjectionMatrix(S.multiplyMatrices(ze,t.matrixWorldInverse)),!A.intersectsBox(_))return;n.position.copy(h),n.position.y=2*Pr-n.position.y,n.up.setFromMatrixColumn(Ie,1).reflect(R).negate(),L.setFromMatrixColumn(Ie,2).negate().reflect(R),n.lookAt(L.add(n.position)),n.updateMatrixWorld(),n.layers.mask=t.layers.mask,n.near=t.near,n.far=t.far,n.projectionMatrix.copy(ze),C.set(R,-Pr).applyMatrix4(n.matrixWorldInverse),w.set(C.normal.x,C.normal.y,C.normal.z,C.constant),T.set(Math.sign(w.x),Math.sign(w.y),1,1).applyMatrix4(t.projectionMatrixInverse);const ue=w.dot(T);if(ue<=1e-4)return;w.multiplyScalar(2/ue);const Me=n.projectionMatrix.elements;Me[2]=w.x,Me[6]=w.y,Me[10]=w.z+1,Me[14]=w.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();const Q=e.getRenderTarget(),se=e.shadowMap.autoUpdate;u.visible=!1,e.shadowMap.autoUpdate=!1;try{e.setRenderTarget(i),e.autoClear||e.clear(),e.render(s,n),b.copy(Ie),v.copy(ze),g.copy(h),p.setFromMatrixColumn(Ie,2),r.multiplyMatrices(ze,n.matrixWorldInverse),z=k}finally{e.setRenderTarget(Q),e.shadowMap.autoUpdate=se,u.visible=!0}}return{level:Pr,update:N,dispose(){f.dispose(),s.remove(u),u.geometry.dispose(),l.dispose(),i.dispose()}}}function CM(s,e,t){const n=new tt;n.name="Lake light",n.visible=!1,s.add(n);const r={uniforms:{clock:e,splash:t,surfaceY:{value:Pr}},transparent:!0,depthWrite:!1,blending:Oa},o=new pr(1669245,.2,20);o.name="Water";const a=new gt(1669245),c=new gt(405582);let l=null;const u=new Fn({...r,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`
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
    `});let f;const h=new Fn({...r,vertexShader:`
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
    `}),m=new Bi(new Oi(.48,1.05,10,12,1,!0),h,48);let x=145;const b=()=>(x=Math.imul(x,1664525)+1013904223>>>0)/4294967296,g=new _t;for(let w=0;w<m.count;w++){const T=b()*Math.PI*2,L=Math.sqrt(b()),R=.25+b()*1.25;m.setMatrixAt(w,g.makeScale(R,1,R).setPosition(-15+22*L*Math.cos(T),Pr-5,-23+12*L*Math.sin(T)))}m.frustumCulled=!1,n.add(m);const p=new on,S=new Float32Array(720*3);for(let w=0;w<S.length;w++)S[w]=b();p.setAttribute("position",new mn(S,3));const _=new Fn({...r,vertexShader:`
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
    `}),v=new uh(p,_);v.frustumCulled=!1,n.add(v);function C(w){if(w<=0){s.fog===o&&(s.fog=l),n.visible=!1;return}s.fog!==o&&(l=s.fog),s.fog=o,o.color.copy(a).lerp(c,Math.min(1,w/7.2)),o.far=Math.max(10,20-w*1.65),n.visible=!0;const T=s.getObjectByName("Meadow");T instanceof ut?(f||(f=new ut(T.geometry,u),n.add(f)),f.geometry=T.geometry,f.visible=T.visible):f&&(f.visible=!1)}return{update:C,dispose(){C(0),n.removeFromParent(),m.dispose(),m.geometry.dispose(),p.dispose();for(const w of[u,h,_])w.dispose()}}}const Vo=void 0??{getItem(s){return localStorage.getItem(s)},setItem(s,e){localStorage.setItem(s,e)}},$p={sprint:[[-3.2,-14.9],[-9,-17.8],[-13,-23.5]],slalom:[[-3.2,-14.9],[-9,-21],[-16,-15],[-23,-22],[-28,-17]],circuit:[[-3.2,-14.9],[-13,-13.4],[-23,-16],[-27,-22],[-19,-27],[-9,-27],[-2,-22],[-3.2,-14.9]]},PM=ii.clamp,Kp=s=>s.toFixed(2)+"s";function LM(s,e,t,n,i,r){const o=new tt;o.name="Lake sparks",o.userData.collision=!1,s.add(o);const a=new Za(.24),c=new Ja(.95,1,48).rotateX(-Math.PI/2),l=new Cn({color:16772523,toneMapped:!1}),u=new Cn({color:16762481,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:Ti}),f=document.createElement("canvas");f.width=f.height=64;const h=f.getContext("2d"),m=h.createRadialGradient(32,32,0,32,32,32);m.addColorStop(0,"rgba(255,245,187,.95)"),m.addColorStop(.27,"rgba(255,188,88,.63)"),m.addColorStop(1,"rgba(255,145,40,0)"),h.fillStyle=m,h.fillRect(0,0,64,64);const x=new zf(f);x.colorSpace=Rn;const b=new N0({map:x,depthWrite:!1,blending:Oa,toneMapped:!1}),g=[1,.52].map(xe=>{const ae=new tt,Ne=new ut(a,l);Ne.scale.set(xe,xe*1.48,xe);const Ee=new T1(b),Qe=new ut(c,u);return Qe.position.y=.07,Qe.visible=xe===1,ae.add(Ne,Ee,Qe),ae.visible=!1,o.add(ae),{beacon:ae,jewel:Ne,glow:Ee,ring:Qe,size:xe}}),p=new ut(a,l);p.scale.set(.7,1.15,.7),p.visible=!1,o.add(p);const S=new Bi(a,l,14),_=new un;S.frustumCulled=!1,S.visible=!1,o.add(S);let v=1;function C(xe){if(S.visible){if(v+=xe,v>=.64){S.visible=!1;return}for(let ae=0;ae<S.count;ae++){const Ne=ae*2.4,Ee=(.36+2.2*v)*(.86+.26*Math.sin(ae));_.position.set(Math.cos(Ne)*Ee,.85+v*(3.4+Math.sin(ae*5))-7*v*v,Math.sin(Ne)*Ee),_.rotation.set(v*5,Ne,v*3),_.scale.setScalar((.64-v)*.46),_.updateMatrix(),S.setMatrixAt(ae,_.matrix)}S.instanceMatrix.needsUpdate=!0}}const w=document.createElement("div");w.hidden=!0,w.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 32px);box-sizing:border-box;padding:8px 16px;text-align:center;border-radius:18px;background:#131b20ac;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#ffe3a4;font:600 14px/1.4 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",e.append(w);function T(xe,ae="#ffe3a4"){w.hidden!==!xe&&(w.hidden=!xe),w.textContent!==xe&&(w.textContent=xe),w.dataset.accent!==ae&&(w.dataset.accent=ae,w.style.color=ae)}let L="ready",R="sprint",A=!0,z=34,N=z,k=0,H=0,q=0,X=0,K=0,j=!1,oe=0,fe=!1,he=0;const Ie=()=>"summer.rowing.v1."+R;function ze(){try{const xe=Number(Vo.getItem(Ie()));oe=xe>0&&xe<=120?xe:0}catch{oe=0}}ze();function ue(){L==="rowing"&&i?.finishChallenge(),L="ready",N=z,H=k=X=q=K=he=0,j=fe=!1,e.removeAttribute("data-rowing"),n.setSparkBoost(0),g.forEach(xe=>{xe.beacon.visible=!1}),S.visible=p.visible=!1,w.hidden=!0}function Me(xe){const ae=xe&&typeof xe=="object"?xe:void 0,Ne=ae?.route==="slalom"||ae?.route==="circuit"?ae.route:"sprint",Ee=ae?.seconds,Qe=typeof Ee=="number"&&Number.isFinite(Ee)?PM(Ee,3,120):34;(R!==Ne||A!==(xe!==!1))&&(R=Ne,A=xe!==!1,ue(),ze()),Qe!==z&&(N=Math.max(0,N+Qe-z),z=Qe)}function Q(){L="rowing",e.setAttribute("data-rowing",""),H=k=q=0,N=z,n.setSparkBoost(0),i?.startChallenge()}function se(xe){const ae=r?.location();return A&&!!ae&&n.available()&&!n.isAboard()&&!n.canBoard(xe)&&xe.y>=t-.3&&xe.distanceToSquared(ae)<=3.5**2}function y(xe){return L==="rowing"||!se(xe)?!1:(Q(),K=3,!0)}function Fe(xe){if(L=xe,e.removeAttribute("data-rowing"),X=6,i?.finishChallenge(),j=xe==="success"&&k>0&&(!oe||k<oe),j){oe=k;try{Vo.setItem(Ie(),String(oe))}catch{}}xe==="timeout"&&n.setSparkBoost(0)}const I=new AbortController,{signal:Xe}=I;function ge(){if(!(!A||!n.available()||!n.isAboard())){if(!n.relaunch()){he=2;return}ue()}}window.addEventListener("summer:restart",ue,{signal:Xe}),window.addEventListener("keydown",xe=>{xe.code!=="KeyR"||xe.repeat||xe.isComposing||xe.ctrlKey||xe.altKey||xe.metaKey||xe.defaultPrevented||xe.target instanceof HTMLElement&&xe.target.matches("input,textarea,[contenteditable=true]")||ge()},{signal:Xe}),window.addEventListener("summer:walk",xe=>{const ae=xe.detail;ae?.code==="KeyR"&&ae.down&&ae.captured!==!1&&ge()},{signal:Xe});function M(xe,ae,Ne,Ee,Qe){if(Me(Qe),!A)return;const re=n.isAboard(),F=n.available()&&!document.hidden;re&&!fe&&(K=4),e.hasAttribute("data-rowing")!==(L==="rowing")&&e.toggleAttribute("data-rowing",L==="rowing"),fe=re,L==="rowing"&&i?.syncChallenge?.(1-N/z);const D=!!Qe&&!e.hasAttribute("data-racing")&&!e.hasAttribute("data-swing"),Z=F?ae:0,pe=F&&se(Ee),Ce=r?.location(),we=!re&&(L==="rowing"||D),qe=we||!Ce;p.visible=!re&&!n.canBoard(Ee)&&(we||F&&(!!Ce||Ee.z<-3)),p.visible&&(qe?p.position.fromArray(n.state().position):p.position.copy(Ce),p.position.y+=(qe?1.36:2.15)+.12*Math.sin(xe*3),p.rotation.y=xe*2);const Ye=$p[R],de=Ye[H];if(K=Math.max(0,K-Z),he=Math.max(0,he-Z),q=Math.max(0,q-Z),L==="rowing"&&(N=Math.max(0,N-Z),H>0&&(k+=Z),N||Fe("timeout")),F&&re&&de&&(L==="ready"||L==="rowing")&&Math.hypot(Ee.x-de[0],Ee.z-de[1])<1.55){L==="ready"&&Q(),H++,q=.75,n.setSparkBoost(Math.min(H,4)*.75);const We=H===Ye.length;window.dispatchEvent(new CustomEvent("summer:spark",{detail:{collected:H,final:We}})),S.position.set(de[0],t,de[1]),S.visible=!0,v=0,We&&Fe("success")}if(C(ae),g.forEach(({beacon:We,jewel:$,glow:_e,ring:W,size:J},ce)=>{const De=Ye[H+ce];if(We.visible=!!De&&(L==="ready"&&(re||D)||L==="rowing"),!We.visible)return;We.position.set(De[0],t,De[1]);const Be=Math.sin(xe*4+ce*1.5);$.position.y=_e.position.y=1.12+.16*Be,$.rotation.set(.23*Math.sin(xe),xe*2,0),_e.scale.setScalar((2.3+.25*Be)*J),W.scale.setScalar(1.39+.13*Be)}),!F){w.hidden=!0;return}if(he)return T("Clear the launch spot to retry","#ffc1a5");if(L==="success"||L==="timeout")if(X-=ae,X<=0)ue();else{const We=re?"   ·   R to retry":pe?"   ·   E to retry":"";return L==="timeout"?T("Time’s up"+We,"#ffc1a5"):T((j?"Personal best   ":"Finished   ")+Kp(k)+We,"#baffcf")}if(L==="rowing"){let We="";if(!re)We=n.canBoard(Ee)?"":"Reach the boat";else{const[$,_e]=Ye[H],W=n.state().heading,J=Math.atan2(Ee.x-$,Ee.z-_e)-W,ce=Math.atan2(Math.sin(J),Math.cos(J));We=Math.abs(ce)>.51?ce>0?"← Left":"Right →":q?"Boost":""}return T([H+" / "+Ye.length,Math.ceil(N)+"s",We].filter(Boolean).join("   ·   "),N<=6?"#ffc1a5":"#ffe3a4")}if(pe)return T("E   ·   Start the rowing challenge");if(re&&K)return T("Row through the gold spark"+(oe?"   ·   Best "+Kp(oe):""));T("")}function V(){return{phase:L,route:R,seconds:z,remaining:N,elapsed:k,collected:H,feedback:q,resultTime:X,showIntro:K,wasAboard:fe,record:j}}return{collision:!1,talk:y,update:M,reset:ue,snapshot:V,state:()=>({phase:L,route:R,enabled:A,collected:H,total:$p[R].length,remaining:N,elapsed:k,best:oe}),restore(xe){L=xe.phase,R=xe.route??"sprint",z=xe.seconds??34,N=xe.remaining??z,k=xe.elapsed??0,H=xe.collected,q=xe.feedback,X=xe.resultTime,K=xe.showIntro,fe=xe.wasAboard??n.isAboard(),j=xe.record??!1,ze(),S.visible=p.visible=!1,g.forEach(ae=>{ae.beacon.visible=!1}),e.toggleAttribute("data-rowing",L==="rowing"),L==="rowing"?(i?.syncChallenge?.(1-N/z),n.setSparkBoost(Math.min(H,4)*.75)):i?.finishChallenge()},dispose(){I.abort(),e.removeAttribute("data-rowing"),o.removeFromParent(),w.remove(),S.dispose(),a.dispose(),c.dispose(),l.dispose(),u.dispose(),b.dispose(),x.dispose()}}}const wh={fieldstone:[2,9011053,.688],plaster:[2,14276050,.548],planks:[2,8282958,.701],rooftiles:[2.6,9392690,.85],brick:[2,8544588,.937],metal:[1,4144960,.354],concrete:[2,9012868,.989],paving:[1.96,9801347,.74]},Wu=["base","walls","wood","roof"],IM=new mh;function DM(s){const[e,t,n]=wh[s],i=new Kt(1,1,1,0),r=new gt(t);let o=2;function a(u){const f=IM.load("./summer/materials/"+s+"_"+u+".png",()=>{--o===0&&i.set(r.r,r.g,r.b,1)});return u==="albedo"&&(f.colorSpace=Rn),f.wrapS=f.wrapT=_s,f.anisotropy=s==="planks"?8:4,f}const c=s==="metal"?.58:0,l=c?.18:s==="plaster"?.46:.78;return{albedo:a("albedo"),shape:a("shape"),response:i,meters:e,roughness:n,metal:c,relief:l}}const Zp=new Map;function ja(s){const e=Zp.get(s)??DM(s);return Zp.set(s,e),e}function NM(s,e=16777215){const t=ja(s),n=new Bn({color:e,map:t.albedo,normalMap:t.shape,roughness:t.roughness,metalness:t.metal,normalScale:new nt(t.relief,t.relief)});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",Nt.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.z = sqrt(max(.001, 1. - dot(mapN.xy,mapN.xy))); mapN.xy *= normalScale;"))},n}const dl={cottage:["fieldstone","plaster","planks","rooftiles"],brick:["fieldstone","brick","planks","rooftiles"],timber:["fieldstone","planks","planks","rooftiles"],stone:["paving","fieldstone","planks","metal"],industrial:["paving","concrete","metal","metal"]};function UM(){dl.cottage.forEach(ja);const s=setTimeout(()=>Object.keys(wh).forEach(ja),1200);return()=>clearTimeout(s)}const Xu=new WeakMap;function FM(s,e="cottage",t,n){const r=(Object.hasOwn(dl,e)?dl[e]:dl.cottage).map((c,l)=>{const u=t?.[Wu[l]];return ja(u&&Object.hasOwn(wh,u)?u:c)});Object.assign(s,{summerTextures:r.flatMap(({albedo:c,shape:l})=>[c,l])});const o=Xu.get(s)??{},a=(c,l)=>{o[c]?o[c].value=l:o[c]={value:l}};a("finishPaint",n??Array.from({length:9},()=>new gt)),a("finishMeters",r.map(c=>c.meters)),r.forEach((c,l)=>{a("base"+l,c.albedo),a("relief"+l,c.shape),a("average"+l,c.response);const u=t?.[Wu[l]]?.75:[.33,.34,.08,.05][l];a("tile"+l,new Kt(c.roughness,c.metal,c.relief,u))}),!Xu.has(s)&&(Xu.set(s,o),s.onBeforeCompile=c=>{Object.assign(c.uniforms,o);let l="",u="";Wu.forEach((h,m)=>{l+=`uniform sampler2D base${m}, relief${m};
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
      `)})}const Ta=[[0,-1.86],[.39,-1.49],[.68,-.92],[.78,-.24],[.76,.46],[.63,1.13],[.45,1.58],[-.45,1.58],[-.63,1.13],[-.76,.46],[-.78,-.24],[-.68,-.92],[-.39,-1.49]];function kM(s,e,t,n,i){const r=new tt;r.name="Rowboat";const o=new O(1.9,e,-12.6),a=1.25;for(let $=0;$<10&&!Ee(o.x,o.z,a,!0);$++)o.x-=.3*Math.sin(a),o.z-=.3*Math.cos(a);r.position.copy(o),r.rotation.order="YXZ",r.rotation.y=a;const{albedo:c,shape:l}=ja("planks"),u=new Bn({map:c,color:2262916,roughness:.7}),f=new Bn({color:"#d4ab71",map:c,bumpMap:l,bumpScale:.013,roughness:.64}),h=new Bn({color:"#795035",map:c,bumpMap:l,bumpScale:.017,roughness:.87}),m=new Bn({color:"#b58250",map:c,bumpMap:l,bumpScale:.014,roughness:.78}),x=new Bn({color:"#e1cc9b",map:c,roughness:.75}),b=[[.57,.78,-.3,.05],[.78,.89,-.08,.06],[.89,.94,.14,.08],[.91,.95,.18,.08],[.97,.99,.38,.17],[1,1,.43,.17],[.91,.94,.43,.17],[.87,.92,.37,.17],[.68,.81,.105,0]],g=[];for(const[$,_e,W,J]of b)for(const[ce,De]of Ta)g.push(ce*$,W+J*(Math.abs(De)/1.86)**2,De*_e);const p=new on,S=[],_=[],v=Ta.length,C=[0];for(let $=0;$<v;$++){const[_e,W]=Ta[$],[J,ce]=Ta[($+1)%v];C.push(C[$]+Math.hypot(J-_e,ce-W))}const w=[.07,.3,.58,.65,.93,1.1,1.29,1.46,2.01];for(const[$,_e]of[0,0,4,0,1,1,1,2].entries()){const W=S.length;for(let J=0;J<v;J++){const ce=$*v+J,De=$*v+(J+1)%v;S.push(ce,ce+v,De+v,ce,De+v,De);const Be=4*C[J]/C[v],Je=4*C[J+1]/C[v],Y=w[$],ke=w[$+1];_.push(Be,Y,Be,ke,Je,ke,Be,Y,Je,ke,Je,Y)}p.addGroup(W,S.length-W,_e)}for(const[$,_e,W]of[[0,-.3,0],[b.length-1,.105,3]]){const J=g.length/3;g.push(0,_e,0);const ce=S.length;for(let De=0;De<v;De++){const Be=$*v+De,Je=$*v+(De+1)%v;$===0?S.push(J,Be,Je):S.push(J,Je,Be)}for(const De of S.slice(ce))_.push(g[3*De+2]/1.9,g[3*De]/.42);p.addGroup(ce,S.length-ce,W)}p.setAttribute("position",new Zt(g,3)),p.setIndex(S),p.computeVertexNormals();const T=p.toNonIndexed();T.setAttribute("uv",new Zt(_,2));const L=[u,f,h,m,x],R=new ut(T,L);R.name="Painted hull",r.add(R);const A=[];function z($,_e,W,J,ce,De,Be,Je=r){const Y=new qs(ce,De,Be),{position:ke,normal:ve,uv:Te}=Y.attributes,Ze=ce>Be;for(let dt=0;dt<ke.count;dt++){const yt=Ze?ke.getX(dt):ke.getZ(dt),Bt=Ze?ke.getZ(dt):ke.getX(dt),Pt=ke.getY(dt),wt=Math.abs(Ze?ve.getX(dt):ve.getZ(dt))>.5,Xt=Math.abs(ve.getY(dt))<.5;Te.setXY(dt,(wt?Bt:yt)/1.8+_e*1.7+J*.48,(Xt?Pt+Bt:Bt)/.37+_e*2.1+J*.65)}A.push(Y);const et=new ut(Y,$);et.position.set(_e,W,J),Je.add(et)}for(const[$,_e,W]of[[-.71,1.17,.28],[.15,1.37,.33],[1.1,.99,.26]])z(h,0,.245,$,_e,.045,W*.65),z(m,0,.3,$,_e,.074,W);for(const[$,_e]of[[-.32,1.45],[-.16,2.04],[0,2.39],[.16,2.04],[.32,1.45]])z(f,$,.12,-.015,.148,.033,_e);const N=new Tl;N.moveTo(.68,-.027),N.lineTo(.91,-.081),N.quadraticCurveTo(1.35,-.13,1.43,-.089),N.quadraticCurveTo(1.48,0,1.43,.089),N.quadraticCurveTo(1.35,.13,.91,.081),N.lineTo(.68,.027),N.closePath();const k=new Ka(N,{depth:.022,bevelThickness:.008,bevelSize:.008,bevelSegments:1,curveSegments:5}).translate(0,0,-.011).rotateX(Math.PI/2),H=new Oi(.022,.029,1.37,10).rotateZ(-Math.PI/2);for(const $ of[k,H]){const{position:_e,uv:W}=$.attributes;for(let J=0;J<_e.count;J++)W.setXY(J,_e.getX(J)/1.8+.22,$===H?W.getX(J)*.32:_e.getZ(J)/.37+.25)}const q=[-1,1].map($=>{const _e=new tt;_e.name="Oar",_e.rotation.order="YXZ";const W=new ut(H,h);return W.position.x=.12,_e.add(W,new ut(k,f)),r.add(_e),z(h,$*.755,.451,.09,.087,.052,.17),{pivot:_e,side:$}}),X=new AbortController,{signal:K}=X,j=document.createElement("div");j.style.cssText="position:absolute;bottom:56px;left:50%;transform:translateX(-50%);max-width:calc(100% - 20px);padding:6px 13px;border-radius:24px;background:#100f0b9f;box-shadow:inset 0 0 0 1px #ffffff22;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#fffdf5;font:500 12px/18px -apple-system,system-ui,sans-serif;white-space:nowrap;pointer-events:none",j.hidden=!0,t.append(j),s.add(r);let oe="";function fe($){if($!==oe&&(oe=$,j.hidden=!$,!!$)){j.style.bottom=he?"10px":"54px",j.replaceChildren();for(const _e of $.split("|")){const[W,J]=_e.split(":"),ce=document.createElement("kbd");ce.style.cssText="margin-right:5px;padding:2px 5px;box-shadow:inset 0 0 0 1px #ffffff33;background:#ffffff1a;border-radius:5px;font:600 11px -apple-system,system-ui,sans-serif",j.childNodes.length&&(ce.style.marginLeft="12px"),ce.textContent=W,j.append(ce,J)}}}let he=!1,Ie=0,ze=0,ue=0,Me=0,Q=0,se=!1,y=!1,Fe=!1,I=!1,Xe=0,ge=0;const M=()=>se&&!y&&!Fe&&!t.hasAttribute("data-hand")&&!t.hasAttribute("data-racing")&&!t.hasAttribute("data-swing")&&!t.hasAttribute("data-direction");window.addEventListener("summer:locomotion",$=>{const _e=$.detail;y=!!_e?.underwater,Fe=!!_e?.flying},{signal:K});function V($){return!he&&!Fe&&!y&&Math.hypot($.x-r.position.x,$.z-r.position.z)<=2.85&&Math.abs($.y-e)<1.65}function xe($,_e){const W=$-r.position.x,J=_e-r.position.z;if(W*W+J*J>5)return!1;const ce=Math.cos(r.rotation.y),De=Math.sin(r.rotation.y),Be=W*ce-J*De,Je=W*De+J*ce,Y=Je-ii.clamp(Je,-1.02,.72);return Be*Be+Y*Y<1.07*1.07}const ae=new O;function Ne($){if(!he)return!1;let _e=!1,W=!1;e:for(let J=1.32;J<2.85;J+=.24)for(let ce=0;ce<18;ce++){const De=r.rotation.y+ce*Math.PI/9,Be=r.position.x+Math.cos(De)*J,Je=r.position.z-Math.sin(De)*J,Y=n(Be,Je);if(!(xe(Be,Je)||Y>e+1.1||i(Be,Je,Math.max(Y,e-1.3),1.62))){if(Y>=e){$.set(Be,Y,Je),W=!0;break e}_e||(ae.set(Be,Math.max(Y,e-1.3),Je),_e=!0)}}return!W&&!_e?!1:(W||$.copy(ae),he=!1,t.removeAttribute("data-riding"),Ie=ze=Me=Q=0,!0)}function Ee($,_e,W,J=!1){const ce=Math.sin(W),De=Math.cos(W);for(const[Be,Je]of Ta){const Y=$+.8*(Be*De+Je*ce),ke=_e+.8*(Je*De-Be*ce);if(n(Y,ke)>=e-.23||!J&&i(Y,ke,e-.3,1.6))return!1}return!0}function Qe($){const{position:_e,interact:W,throttle:J,steer:ce,dt:De}=$;if(se=$.active,I=V(_e),W&&M()){if(I)he=!0,t.setAttribute("data-riding","");else if(he){if(Ne(_e))return;Xe=2}}if(he){if(M()){Q=ce,Me=ii.damp(Me,Math.max(Math.abs(J),Math.abs(ce)*.7),6,De);const Be=(5.4+.55*ze)*Me,Je=ue;ue+=De*(J<0?-1:1)*Be;const Y=ce?Math.PI:2*Math.PI;Me>.28&&Math.floor(Je/Y)!==Math.floor(ue/Y)&&window.dispatchEvent(new CustomEvent("summer:oar",{detail:Me})),Ie=ii.damp(Ie,J*(J<0?2.05:3.8+ze),2.2,De);const ke=r.rotation.y-ce*(1.1+Math.abs(Ie)*.14)*De,ve=r.position.x-Math.sin(ke)*Ie*De,Te=r.position.z-Math.cos(ke)*Ie*De;(Math.abs(Ie)>.002||ce)&&(Ee(ve,Te,ke)?(r.position.x=ve,r.position.z=Te,r.rotation.y=ke,ge=0):(J>0&&(ge=1.25),Ie=0,ce&&Ee(r.position.x,r.position.z,ke)&&(r.rotation.y=ke)))}else Ie=Q=Me=0;return Xe=Math.max(0,Xe-De),ge=Math.max(0,ge-De),_e.set(r.position.x,r.position.y+.2,r.position.z),r.rotation.y}}const re=new Ja(.84,1,18).rotateX(-Math.PI/2),F=new Cn({color:15335423,transparent:!0,opacity:.42,depthWrite:!1}),D=new Bi(re,F,40);D.frustumCulled=!1,D.count=0,s.add(D);const Z=Array.from({length:40},()=>({x:0,z:0,dx:0,dz:0,age:2})),pe=new un;let Ce=0,we=0,qe=0;function Ye($){const _e=ii.clamp($-qe,0,.1);if(qe=$,he&&Me>.15&&$-we>.064){we=$;const J=Math.sin(r.rotation.y),ce=Math.cos(r.rotation.y);for(const{pivot:De,side:Be}of q){const Je=De.rotation.z<-.29,Y=Be*(Je?1.94:.61),ke=Je?-.32*Math.sin(ue):1.3,ve=Z[Ce++%Z.length];ve.x=r.position.x+Y*ce+ke*J,ve.z=r.position.z-Y*J+ke*ce,ve.dx=ce*Be*.38+J*Ie*.12,ve.dz=-J*Be*.38+ce*Ie*.12,ve.age=0}}let W=0;for(const J of Z){if(J.age>=1.2)continue;J.age+=_e;const ce=Math.min(1,J.age/1.2);pe.position.set(J.x+J.dx*ce,e+.045,J.z+J.dz*ce),pe.scale.setScalar((.055+ce*.72)*(1-ce)),pe.updateMatrix(),D.setMatrixAt(W++,pe.matrix)}D.count=W,D.visible=W>0,W&&(D.instanceMatrix.needsUpdate=!0)}function de(){he=I=!1,r.position.copy(o),r.rotation.y=a,Ie=ze=Me=ue=Q=Xe=ge=0;for(const $ of Z)$.age=2;D.count=0,D.visible=!1,t.removeAttribute("data-riding"),fe("")}function We(){if(!he||!M())return!1;const $=Math.sin(a),_e=Math.cos(a);for(let W=0;W<=8;W++){const J=o.x-W*.45*$,ce=o.z-W*.45*_e;if(Ee(J,ce,a))return de(),r.position.set(J,e,ce),he=!0,t.setAttribute("data-riding",""),!0}return!1}return window.addEventListener("summer:restart",de,{signal:K}),{control:Qe,canBoard:V,disembark:Ne,reset:de,available:M,relaunch:We,blocks:($,_e,W=e,J=1.62)=>!he&&W+J>e-.49&&W<e+.58&&xe($,_e),isAboard:()=>he,setSparkBoost($){ze=$},snapshot:()=>({aboard:he,position:r.position.clone(),heading:r.rotation.y,speed:Ie,stroke:ue,effort:Me,steer:Q,sparkBoost:ze,underwater:y,flying:Fe}),restore($){for(const _e of Z)_e.age=2;D.count=0,D.visible=!1,Xe=ge=0,r.position.copy($.position),r.rotation.y=$.heading,t.toggleAttribute("data-riding",$.aboard),{aboard:he,speed:Ie,stroke:ue,effort:Me,steer:Q,sparkBoost:ze=0,underwater:y=!1,flying:Fe=!1}=$},state:()=>({aboard:he,position:r.position.toArray(),heading:r.rotation.y}),update($,_e=!1){t.hasAttribute("data-riding")!==he&&t.toggleAttribute("data-riding",he),M()?fe(he?Xe?"S:Back into open water":ge?"S:Reverse|A/D:Steer|E:Get out":"W/S:Row|A/D:Steer|E:Get out"+(_e||t.clientWidth<410?"":"|Tab:Chat"):I?"E:Board rowboat":""):fe(""),r.position.y=e+.025*Math.sin($*1.35),r.rotation.x=.017*Math.sin($*1.1+.4),r.rotation.z=.024*Math.sin($*1.48)-(he?Q*Me*.022:0);for(const{pivot:W,side:J}of q)if(he){const ce=ue+(J*Q>0?Math.PI:0);W.position.set(J*.766,.47,.09),W.rotation.y=(J<0?Math.PI:0)+J*Math.sin(ce)*Me*.58,W.rotation.z=-.14-Math.cos(ce)*Me*.3}else W.position.set(J*.415,.378,.61),W.rotation.y=Math.PI/2,W.rotation.z=0;Ye($)},dispose(){X.abort(),t.removeAttribute("data-riding"),s.remove(r,D),re.dispose(),F.dispose(),D.dispose(),p.dispose(),j.remove(),T.dispose();for(const $ of A)$.dispose();k.dispose(),H.dispose();for(const $ of L)$.dispose()}}}const zM=`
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
`,OM=`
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
`;function BM(s,e){const t={value:0},n=new Fn({vertexShader:zM,fragmentShader:OM,side:Ti,uniforms:{time:t}});let i=32201;const r=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,o=[];for(let u=0;u<155;u++){const f=2.4+r()*27,h=r()*2*Math.PI,m=Math.cos(h)*f,x=Math.sin(h)*f,b=r(),g=2+Math.floor(r()*6);for(let p=0;p<g;p++){const S=m+r()-.5,_=x+r()-.5,v=e(S,_);v<-.15||Math.hypot(e(S+.2,_)-v,e(S,_+.2)-v)>.095||o.push(S,v-.06,_,.24+r()*.21,r()*.44-.14,r()*.4-.2,.04+.026*r(),r()<.8?b:r())}}const a=new Px;a.setAttribute("position",new Zt([-1,0,0,1,0,0,-1,1,0,1,1,0,-1,1,-1,1,1,-1,-1,1,1,1,1,1],3)),a.setIndex([0,1,2,2,1,3,4,5,6,6,5,7]);const c=new Vx(new Float32Array(o),8);a.setAttribute("root",new Ur(c,4,0)),a.setAttribute("tilt",new Ur(c,4,4)),a.instanceCount=o.length/8,a.boundingSphere=new ns(new O,35);const l=new ut(a,n);return l.name="Wildflowers",s.add(l),{update(u){t.value=u},dispose(){l.removeFromParent(),a.dispose(),n.dispose()}}}const il=[{id:"day",name:"Daylight",sky:"#4685ca,#bdeaff 58%,#7ca53f",glitter:16777215,water:16777215},{id:"sunset",name:"Afterglow",sky:"#524390,#ff8372 48%,#ffd179 60%,#77334b",lamp:16756313,power:4.2,high:13612799,low:13267802,fill:1.05,fog:16298135,near:18,far:146,glitter:16756075,water:15113398},{id:"mist",name:"Sea mist",sky:"#86a0b6,#edf1ec 54%,#356e6a",lamp:15068662,power:1.25,high:15070463,low:8033938,fill:1.55,fog:13426656,near:7,far:74,glitter:7439505,water:12054516},{id:"aurora",name:"Aurora",sky:"#160d3f,#384e9a 25%,#66edbb 54%,#12274d",lamp:9554431,power:1.02,high:9545206,low:5724040,fill:.6,fog:2704498,near:20,far:128,glitter:8637183,water:7370406}],HM=`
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
`,VM=`
  {
    vec3 day = gl_FragColor.rgb;
    float snowLight = smoothstep(.40,.89,day.g);
    vec3 dusk = day*vec3(.84,.32,.22) + vec3(.128,.042,.12) + vec3(.14,.068,.03)*snowLight;
    vec3 night = day*vec3(.047,.093,.22) + vec3(.006,.014,.042) + vec3(.01,.052,.08)*snowLight;
    vec3 pearl = mix(day*vec3(.48,.71,.84),vec3(.60,.74,.74),.90);
    gl_FragColor.rgb = day*summerSky.x + dusk*summerSky.y + pearl*summerSky.z + night*summerSky.w;
  }
`;function GM(s,e){const t=e.parentElement,n=new AbortController,i=new Kt(1,0,0,0),r=new Map;let o=!1,a=0,c=-1,l=-1,u=0,f=!0;function h(C,w,T){const L=s.getObjectByName(C);if(!(L instanceof ut)||r.has(L))return;const R=L.material;if(!(R instanceof Fn))return;const A=R.fragmentShader,z="#include <colorspace_fragment>";if(!A.includes(T)||!A.includes(z))return;R.uniforms.summerSky={value:i};const N=`uniform vec4 summerSky;
`+A.replace(z,w+`
`+z);R.fragmentShader=N,R.needsUpdate=!0,r.set(L,()=>{R.fragmentShader===N&&(R.fragmentShader=A,delete R.uniforms.summerSky,R.needsUpdate=!0)})}function m(){for(const[C,w]of r)C.parent||(w(),r.delete(C));h("Clouds",HM,"float cover = smoothstep"),h("High country",VM,"vec3 mist = mix"),h("Wildflowers",`
      gl_FragColor.rgb *= summerSky.x + summerSky.y*vec3(1.,.62,.43)
         + summerSky.z*vec3(.63,.74,.81) + summerSky.w*vec3(.12,.24,.42);
    `,"vec3 paint = tint;"),f=!1,c=-1}function x(){const C=s.getObjectByName("Valley"),w=C?.children.find(R=>R instanceof mr),T=C?.children.find(R=>R instanceof Ya);if(!(w instanceof mr&&T instanceof Ya))return;const L={lamp:w.color.clone(),power:w.intensity,high:T.color.clone(),low:T.groundColor.clone(),fill:T.intensity};return{group:C,apply(R){const A=il[R],z=A.id==="day"?L:A;w.color.set(z.lamp),w.intensity=z.power,T.color.set(z.high),T.groundColor.set(z.low),T.intensity=z.fill}}}let b,g,p;function S(C){if(f&&(m(),b?.group?.parent||(b=x())),s.fog instanceof pr&&s.fog.name!=="Water"&&s.fog!==g&&(g=s.fog,p={fog:g.color.clone(),near:g.near,far:g.far},c=-1),c===C)return;const w=il[C];b?.apply(C);const T=w.id==="day"?p:w;g&&T&&(g.color.set(T.fog),g.near=T.near,g.far=T.far);const L=s.getObjectByName("Lake");if(L instanceof ut&&L.material instanceof Fn){const R=L.material.uniforms;R.glitterTint?.value.set(w.glitter),R.lakeTint?.value.set(w.water)}i.set(0,0,0,0).setComponent(C,1),c=C}function _(){}const v=C=>{["Valley","Lake","Clouds","High country","Wildflowers"].includes(C.child.name)&&(f=!0)};return s.addEventListener("childadded",v),s.addEventListener("childremoved",v),window.addEventListener("blur",_,{signal:n.signal}),window.addEventListener("summer:walk",C=>{const{code:w,down:T,captured:L}=C.detail??{};if(L===!1||t.hasAttribute("data-hand")||o)return void 0},{signal:n.signal}),{update(C,w){o=C;const T=Math.max(0,il.findIndex(L=>L.id===w));(T!==a||T===l||performance.now()>u)&&(l=-1),a=T,S(l>=0?l:a)},state:()=>il[a].id,dispose(){n.abort(),s.removeEventListener("childadded",v),s.removeEventListener("childremoved",v),c>0&&S(0);for(const C of r.values())C();r.clear()}}}const{sin:qu,cos:WM,PI:Yu,hypot:XM}=Math,Jp=30;function qM(s,e,t,n){let i;return{collision:!1,update(r,o,a){if(a!==!0){i?.dispose(),i=void 0;return}i??=Qp(s,e,t,n),i.update(r,o)},state:()=>i?.state()??null,save:()=>i?.save(),resume(r){i??=Qp(s,e,t,n),i.resume(r)},dispose(){i?.dispose()}}}function Qp(s,e,t,n){const i=new tt;i.name="Sky relay",i.userData.collision=!1;const r=[0,3,-3,-1,6,0].map((re,F)=>new O(re,Jp,30-F*21)),o=r.length-1,a=new Bn({color:6903148,flatShading:!0}),c=new Bn({color:8761973,flatShading:!0}),l=new Cn({color:16764248}),u=new Cn({color:16775900}),f=new Cn({color:5893628}),h=new Za(1),m=new Co(1,.018,5,40),x=new Oi(1,1.04,.42,12),b=new Oi(1,.5,2.6,12),g=new tt,p=[4.9,4.8,4.45,4,3.7,3.35];for(const[re,F]of r.entries()){const D=new tt,Z=p[re];D.position.copy(F);const pe=new ut(b,a),Ce=new ut(x,c);Ce.position.y=-.21,Ce.scale.set(Z,1,Z),pe.position.y=-1.72,pe.scale.set(Z*1.04,1,Z*1.04);const we=new ut(m,re===o?l:u);we.scale.setScalar(Z*.89),we.rotation.x=Yu/2,D.add(pe,Ce,we);for(let qe=0;qe<8;qe++){const Ye=qe*Yu/4,de=new ut(h,qe%4===0?f:a);de.position.set(WM(Ye)*Z*.45,-2.5,qu(Ye)*Z*.45),de.scale.set(1.24,2+.8*qu(re*19+qe*4),1.24),D.add(de)}i.add(D)}const S=new ut(h,l),_=new ut(m,u);S.scale.set(.48,.95,.48),_.scale.setScalar(1.08),g.add(S,_);const v=new ut(m,f);v.rotation.x=Yu/2;const C=new ut(new Oi(.044,.024,1,6),f),w=new O(0,1,0),T=new O;i.add(g,v,C),s.add(i);const L=t.parentElement,R=document.createElement("div");R.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);color:#fff;white-space:nowrap;text-align:center;background:#0e1823ae;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:9px 16px;border-radius:24px;font:550 14px/1.25 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",L.append(R);const A=new AbortController,z={signal:A.signal};let N="available",k=!1,H=0,q=0,X,K=0,j=!1,oe=0,fe=!1;const he="summer.swing.relay.v1";try{oe=Number(Vo.getItem(he))||0}catch{}const Ie=r[0].clone(),ze=Ie.clone(),ue=Ie.clone();let Me=0,Q=0,se=0,y=0,Fe=1;const I=()=>n.riding()||L.hasAttribute("data-rowing")||L.hasAttribute("data-hand")||L.hasAttribute("data-direction"),Xe=re=>re.toFixed(2)+"s";function ge(){if(X){const re=n.snapshot();n.restore({...X,nativeCapture:re.nativeCapture,keys:[],playing:re.playing}),X=void 0}N="available",j=!1,L.removeAttribute("data-swing"),C.visible=!1}function M(){if(N=H===o?"finished":"ready",K=0,H===o){if(fe=!oe||q<oe,fe){oe=q;try{Vo.setItem(he,String(oe))}catch{}}return}ze.copy(Ie),ue.subVectors(r[H+1],ze),Fe=ue.length()/21.5,ue.normalize(),g.position.copy(ze).addScaledVector(ue,9*Fe),g.position.y+=7+1.25,v.position.copy(r[H+1]),v.position.y+=.1}function V(){X??=n.snapshot(),H=0,q=0,j=!1,Ie.copy(r[0]),L.setAttribute("data-swing",""),M();const re=n.snapshot(),F=Math.atan2(-ue.x,-ue.z);n.restore({...re,yaw:F,targetYaw:F,pitch:-.12,targetPitch:-.12})}function xe(re,F){if(re==="KeyQ"&&!F){j=!1;return}if(!(!F||!n.captured()&&!k||I())){if(re==="KeyR"&&X){V();return}re!=="KeyQ"||j||(N==="available"&&V(),j=!0,N==="ready"&&(N="tethered",Me=Q=y=K=0,se=7))}}window.addEventListener("summer:walk",re=>{const F=re.detail;F?.captured===!1&&(j=!1),F?.code==="KeyB"&&F.down&&!k&&ge(),F?.code&&xe(F.code,F.down)},z),window.addEventListener("keydown",re=>{!re.repeat&&!re.isComposing&&!re.ctrlKey&&!re.metaKey&&!re.altKey&&!re.defaultPrevented&&!(re.target instanceof HTMLElement&&re.target.matches("input,textarea,[contenteditable=true]"))&&xe(re.code,!0)},z),window.addEventListener("keyup",re=>xe(re.code,!1),z),window.addEventListener("blur",()=>{j=!1},z),window.addEventListener("summer:restart",()=>{X=void 0,ge(),k&&V()},z);function ae(re){if(K+=re,N==="missed"){K>.53&&(Ie.copy(r[H]),M());return}if(N!=="tethered"&&N!=="coasting")return;N==="tethered"&&!j&&(N="coasting",y+=4.6,se+=1.2);const F=9-Me,D=7-Q,Z=XM(F,D)||.001,pe=(F*se+D*y)/Z,Ce=N==="tethered"&&Z>9.4?Math.max(0,65*(Z-9.4)-5*pe):0;se+=re*Ce*F/Z,y+=re*(Ce*D/Z-16),Me+=se*re;const we=Q;Q+=y*re,Ie.copy(ze).addScaledVector(ue,Me*Fe),Ie.y+=Q,N==="coasting"&&we>=0&&Q<=0&&Math.abs(21.5-Me)*Fe<p[H+1]*.92?(Ie.y=Jp,H++,M()):(Q<-7||K>3.35||Me>27)&&(N="missed",K=0)}function Ne(re,F){k!==F&&(k=F,ge(),F&&!I()&&V()),X&&I()&&ge();const D=k||n.captured();if(!!X&&D){N!=="finished"&&(H>0||N!=="ready")&&(q+=re);const qe=Math.ceil(re*120);for(let Ye=0;Ye<qe;Ye++)ae(re/qe)}if(X){const qe=n.snapshot();n.restore({...qe,position:Ie.toArray(),eye:1.62,stepOffset:0,bob:0,vx:0,vy:0,vz:0,flight:!1,lift:0,jump:0})}const pe=N==="tethered"&&K>=1.09&&K<1.87;if(S.rotation.y+=re*2,g.visible=v.visible=!!X&&N!=="finished",v.scale.setScalar((p[H+1]??1)*(.62+.06*qu(6*K))),C.visible=N==="tethered",C.visible&&(T.set(.28,-.22,-.44).applyQuaternion(e.quaternion).add(e.position),C.position.lerpVectors(T,g.position,.5),T.subVectors(g.position,T),C.scale.y=T.length(),C.quaternion.setFromUnitVectors(w,T.normalize()),C.material=pe?l:f),R.hidden=!D||I(),R.hidden)return;const Ce=N==="available"?"Hold Q to swing across the sky islands":N==="finished"?(fe?"Personal best  ":"Finished  ")+Xe(q)+"   ·   R to retry":N==="missed"?"Missed   ·   Back to the last island":N==="tethered"?pe?"Release Q now":K<1.09?"Hold Q…":"Too late":N==="coasting"?"Coasting":"Hold Q to swing";R.style.color=pe?"#ffe388":"#fff";const we=X&&N!=="finished"?H+" / "+o+"   ·   "+Ce+"   ·   "+Xe(q):Ce;R.textContent!==we&&(R.textContent=we)}function Ee(){if(X)return{home:X,phase:N,index:H,elapsed:q,age:K,record:fe,horizontal:Me,vertical:Q,vx:se,vy:y,start:ze.clone(),position:Ie.clone()}}function Qe(re){X=re.home,H=re.index,H<o&&(Ie.copy(re.start),M()),Ie.copy(re.position),{phase:N,elapsed:q,age:K,record:fe,horizontal:Me,vertical:Q,vx:se,vy:y}=re,j=!1,L.setAttribute("data-swing",""),Ne(0,!1)}return{save:Ee,resume:Qe,state:()=>({phase:N,index:H,total:o,elapsed:q,best:oe}),update:Ne,dispose(){A.abort(),ge(),R.remove(),i.removeFromParent();for(const re of[a,c,l,u,f,h,m,x,b,C.geometry])re.dispose()}}}const rn="#613925",Di="#ac6739",cr="#356564",xs="#efc58b",Ei="#84786c",Ji="#ffebc4",Lr="#4d4745",Sh="#b54f32",am=["",rn,Di,cr,xs,Ei,Ji,Lr,Sh];function Aa(...s){return[new gt,...s.map((e,t)=>{const n=new gt(am[t+1]),i=new gt(e);return i.setRGB(i.r/n.r,i.g/n.g,i.b/n.b)})]}const ju={cottage:Aa(rn,Di,cr,xs,Ei,Ji,Lr,Sh),brick:Aa("#46332e","#9b673f","#243f53","#eac99f","#776f64","#bb5b3f","#363439","#444e61"),timber:Aa("#472e21","#bf834c","#933f32","#f6cc86","#7b7368","#b57c48","#494038","#3d6058"),stone:Aa("#473732","#976b4d","#474763","#dcb683","#807c78","#c5bba2","#403943","#3d5060"),industrial:Aa("#394555","#647587","#d78437","#eeb871","#747579","#aab7bc","#303941","#576571")},YM=new qs,{sin:xi,cos:Ir,atan2:pl,hypot:e0}=Math,Tr=pl(1.84,2.7),gs=.72,Lo=.35,Ui=s=>.86*(1-s*s/25),cm=.712,So=1.968,Eh=new WeakMap;function jM(s,e,t){const n=Eh.get(s);if(!n)return;const i=e.x-s.position.x,r=e.z-s.position.z;if(i*i+r*r<64)n.age+=t,n.hearth.scale.y=.92+.09*xi(n.age*11)+.07*xi(n.age*19);else if(!n.phase)return;const o=xi(s.rotation.y),a=Ir(s.rotation.y),c=i*a-r*o,l=i*o+r*a-So,u=c*c+l*l,f=e.y-s.position.y,h=f>-.1&&f<4&&u<(n.open?2.35**2:1.9**2);h&&!n.phase&&(n.swing=l<0?-1:1),n.open=h;const m=ii.clamp(n.phase+t*(h?4:-2.1),0,1);if(n.phase===m)return;n.phase=m;const x=n.swing*Math.PI*.5*m*m*(3-2*m);return n.leaves[0].rotation.y=x,n.leaves[1].rotation.y=-x,!0}function $M(s,e,t,n,i,r,o=1.62){const a=Math.abs(e),c=Math.abs(t),l=r??Lo,u=l+o+.13;function f(g,p){const S=Math.max(0,g),_=Math.max(0,p);return S===0&&_===0||S*S+_*_<n*n}if(s==="tower"){if(l>9.42)return!1;const g=l<=5.7?2.46:Math.max(.13,2.52-(l-5.7)*.8);return e*e+t*t<(g+n)**2||l<.19&&f(a-.65,Math.abs(t-2.28)-.33)}if(s==="bridge"){if(r!==void 0&&l>=Math.max(0,Ui(t))+1.19)return!1;if(f(a-1.48,Math.abs(c-5)-.39)&&l<-.04)return!0;const g=Math.max(0,Ui(t));return u<g-.39?!1:r!==void 0&&l<g-.06&&u>g-.02&&f(a-1.36,c-5)?!0:f(Math.abs(a-1.18)-.17,c-5.09)}if(s!=="house")return!1;if(l<5.36&&u>3.28&&f(Math.abs(e-1.68)-.35,Math.abs(t+.82)-.35))return!0;if(l>5.03)return!1;if(u>2.72&&f(a-2.76,c-2.2)&&l<5.02-.68*Math.max(0,a-n)||u>4.62-.68*Math.min(3.18,a+n)&&f(a-3.18,c-2.58)&&l<5.02-.68*Math.max(0,a-n))return!0;if(l>=2.92)return!1;if(f(Math.abs(a-2.59)-.17,c-2.18)||f(a-2.7,Math.abs(t+2.03)-.17)||f(Math.max(gs-a,a-2.7),Math.abs(t-2.03)-.17)||u>2.55&&f(a-.9,Math.abs(t-2.21)-.62)||l<1.55&&f(Math.abs(e+1.5)-.74,Math.abs(t+1.54)-.33)||l<1.95&&f(Math.abs(e-1.6)-.62,Math.abs(t+1.52)-.35))return!0;const h=i&&Eh.get(i);if(!h||l>=2.55)return!1;const m=h.leaves[0].rotation.y,x=cm-a,b=t-So;return f(Math.abs(x*Ir(m)-b*xi(m)-.354)-.35,Math.abs(x*xi(m)+b*Ir(m))-.061)}function KM(s,e,t,n=0,i){if(s==="bridge"&&Math.abs(e)<=1.36&&Math.abs(t)<=5.39){const r=Math.max(0,Ui(t))+.11;return i===void 0||i>=r-.14?r:void 0}if(s==="house"){if(Math.abs(e)<=2.7&&Math.abs(t)<=2.16)return Lo;if(Math.abs(e)<=.95&&t>=2.16&&t<=3.14)return(Lo+n)*(3.14-t)/.98-n}}function lm(s,e="cottage",t,n=new Bn({vertexColors:!0,roughness:.86})){s==="bridge"&&(t={...{timber:{base:"planks"},brick:{base:"brick",wood:"brick"},stone:{base:"fieldstone",wood:"paving"},industrial:{base:"concrete",wood:"metal"}}[e??"cottage"],...t});const i=Object.hasOwn(ju,e)?ju[e]:ju.cottage;return FM(n,e,t,i),n}function ZM(s,e,t){const n=s.children.find(i=>i instanceof ut&&i.geometry.hasAttribute("finishStyle"));n instanceof ut&&n.material instanceof Bn&&lm(s.name,e,t,n.material)}function JM(s,e,t,n,i=0,r=0){const o=new tt;o.name=s;const a=e||Sh,c=lm(s,t,n);s==="house"&&(c.shadowSide=ys);const l=new Bn({vertexColors:!0,emissive:"#ffad44",emissiveIntensity:1.35,roughness:.23}),u=[],f=[],h=[],m=[],x=new O,b=new gt,g=new O,p=new ts;function S(N,k,H,q,X,K=1,j=1,oe=1,fe=0,he=0,Ie=1,ze=!1){b.set(k).multiplyScalar(Ie);const ue=N.attributes.position,Me=s==="bridge"&&k===e,Q=ze?4:[rn,Di,cr,xs].includes(k)||Me?3:k===Ji?2:k===Ei||k===Lr?1:k==="#98472d"?5:0,se=Me||ze&&e?0:Math.max(0,am.indexOf(k)),y=K>=j&&K>=oe?0:j>=oe?1:2,Fe=N instanceof Oi?N.parameters:void 0,I=Fe?Math.PI*(Fe.radiusTop+Fe.radiusBottom):0;p.set(0,he,fe,"YZX");const Xe=new Ms().setFromEuler(p);for(let ge=0;ge<(N.index?.count??ue.count);ge++){const M=N.index?.getX(ge)??ge;x.fromBufferAttribute(ue,M),x.set(x.x*K,x.y*j,x.z*oe),g.fromBufferAttribute(N.attributes.normal,M);const V=Q===3&&!Fe;if(V){const Ne=g.x?0:g.y?1:2,Ee=Ne===y?(y+1)%3:y,Qe=x.getComponent(Ee),re=x.getComponent(3-Ne-Ee);h.push(Qe+H*.71+X,re+q*.37+H-X*.23,0)}const xe=ze&&fe&&g.y;if(x.applyQuaternion(Xe),!V)if(Fe&&Math.abs(g.y)<.9999)h.push(N.attributes.uv.getX(M),x.y+q,I);else if(xe){const Ne=Math.abs(x.x+H)*Ir(Tr)+(4.9-x.y-q)*xi(Tr);h.push(x.z+X,-Ne*.325/.34,0)}else{g.applyQuaternion(Xe);const Ne=Math.abs(g.y)>.65,Ee=Ne||Math.abs(g.z)>Math.abs(g.x)?x.x+H:x.z+X;h.push(Ee,Ne?x.z+X:x.y+q,0)}m.push(Q,se),u.push(x.x+H,x.y+q,x.z+X);let ae=1;if(s==="house"){const Ne=x.y+q;if(Q===2&&(ae-=.2*Math.max(0,1-Math.abs(Ne-2.91)*1.7)),Ne<=.38&&Q>0&&Q<4){const Ee=Math.max(Math.abs(x.x+H)/2.57,Math.abs(x.z+X)/1.98);ae-=.23*Math.min(1,Math.max(0,Ee-.5)*2)}}f.push(b.r*ae,b.g*ae,b.b*ae)}}function _(N,k,H,q,X,K,j,oe=0,fe=0,he=1,Ie=!1){S(YM,N,k,H,q,X,K,j,oe,fe,he,Ie)}function v(N,k=c){const H=new on;H.setAttribute("position",new Zt(u,3)),H.setAttribute("color",new Zt(f,3)),k===c&&(H.setAttribute("finishUv",new Zt(h,3)),H.setAttribute("finishStyle",new Zt(m,2))),H.computeVertexNormals(),H.computeBoundingBox();const q=new ut(H,k);return H.boundingBox.getCenter(q.position),H.center(),q.name=N,q.castShadow=q.receiveShadow=k===c,o.add(q),u.length=f.length=0,h.length=m.length=0,q}if(s==="bridge"){const N=Math.max(.32,i+.22);for(const k of[-5,5])_(Ei,0,.025-N/2,k,2.96,N,.78);v("Stone abutments");for(const k of[-1.13,1.13])for(let H=-5;H<5;H++){const q=Ui(H+1)-Ui(H);_(rn,k,Ui(H+.5)-.18,H+.5,e0(1,q)+.04,.34,.23,pl(q,1),-Math.PI/2)}v("Arched supports");for(let k=0;k<4;k++){for(let H=0;H<8;H++){const q=-5+(k*8+H+.5)*10/32;_(e||Di,0,Ui(q)+.05,q,.304,.12,2.72,pl(-1.72*q,25),-Math.PI/2,.95+.11*xi(H*8))}v("Deck "+(k+1))}for(const k of[-1.22,1.22]){for(let H=-5;H<=5;H+=2){if(_(rn,k,Ui(H)+.51,H,.15,1.18,.15),_(xs,k,Ui(H)+1.1,H,.2,.07,.2),H===5)continue;const q=Ui(H+2)-Ui(H);for(const X of[.47,.96])_(Di,k,Ui(H)+q*.5+X,H+1,e0(2,q),.1,.12,pl(q,2),-Math.PI/2)}v("Handrail")}return o}if(s==="tower"){let N=function(H,q,X,K,j,oe=!1){S(new Oi(Math.max(.01,K),X,j,16,1,!1,Math.PI),H,0,q,0,1,1,1,0,0,1,oe)};const k=Math.max(1,i+.95);N(Ei,.7-k/2,2.45,2.12,k),N(Lr,.7,2.16,2.16,.18),v("Stone footing"),N(Ji,2.05,2.05,1.85,2.6),_(rn,0,1.25,2,.99,2.2,.24),_(cr,0,1.19,2.14,.8,2,.07),_(Ei,0,.17-k/2,2.28,1.3,k,.65),v("Gate"),N(Ei,3.32,1.98,1.98,.23),N(Ji,4.58,1.85,1.8,2.4),N(rn,5.76,1.9,2.25,.42),v("Keep");for(let H=0;H<8;H++){const q=H*Math.PI/4;_(rn,1.82*xi(q),4.65,1.82*Ir(q),.62,1.36,.15,0,q)}v("Window recesses");for(let H=0;H<8;H++){const q=H*Math.PI/4;_(xs,1.91*xi(q),4.65,1.91*Ir(q),.36,1.11,.04,0,q)}v("Lanterns",l);for(let H=0;H<7;H++)N(a,6+H*.42,2.51-H*.34,1.98-H*.34,.48,!0);return N(xs,9,.15,.01,.8),v("Spire"),o}const C=Math.max(i,r,.15)+.35;_(Ei,0,(.29-C)/2,0,5.52,C+.29,4.3);for(let N=0;N<3;N++){const k=(N+1)*(Lo+r)/3-r;_(Ei,0,(k-C)/2,2.975-N*.33,1.9,C+k,.34)}v("Stone footing");for(let N=0;N<16;N++){const k=(7*N%13-6)*.24;for(const[H,q]of[[-2.625,k],[k,2.625]])_(Di,(H+q)/2,Lo-.035,(N-7.5)*.27,q-H-.004,.07,.266,0,0,.84+.12*xi(N*9+H))}v("Floorboards");for(const N of[-1,1]){let k=function(X,K,j,oe){_(Ji,(X+K)/2,(oe+j)/2,N*1.98,K-X,oe-j,.24)};const H=N>0?[[-2.7,-gs],[gs,2.7]]:[[-2.7,2.7]];for(const[X,K]of H)k(X,K,Lo,1.15),k(X,K,2.23,2.92);for(const[X,K]of[[-2.7,-2.18],[-1.18,-gs],[gs,1.18],[2.18,2.7]])k(X,K,1.15,2.23);N>0?k(-gs,gs,2.55,2.92):k(-gs,gs,1.15,2.23);const q=N*2.56;_(Ji,q,.75,0,.28,.8,3.72),_(Ji,q,2.575,0,.28,.69,3.72),_(Ji,q,1.69,-1.055,.28,1.08,1.61),_(Ji,q,1.69,1.305,.28,1.08,1.11)}const w=new Tl;w.moveTo(-2.7,0),w.lineTo(2.7,0),w.lineTo(0,1.84),w.closePath(),S(new Ka(w,{depth:4.2,bevelEnabled:!1}),Ji,0,2.91,-2.1),v("Lime plaster"),_(Di,0,2.895,0,5.24,.08,4.04);for(const N of[-1,1]){for(const k of[-2.65,-.79,.79,2.65])_(rn,k,1.64,N*2.12,.14,2.64,.14);for(const k of[.36,2.88]){if(N>0&&k<1)for(const H of[-1,1])_(rn,H*1.77,k,2.12,2.1,.18,.17);else _(rn,0,k,N*2.12,5.65,.18,.17);_(rn,N*2.68,k,0,.16,.18,4.3)}_(rn,N*1.39,3.44,2.13,1.56,.13,.13,-N*.72),_(rn,N*.56,3.56,2.13,.11,1.35,.14)}for(const N of[-1.78,-.64,.64,1.78])_(rn,0,2.8,N,5.18,.15,.15);v("Oak frame"),_(rn,0,2.63,2.04,1.78,.16,.39);for(const N of[-1,1])_(rn,N*.79,1.45,1.965,.14,2.2,.3);_(Di,0,2.72,2.42,1.82,.11,.83),_(rn,0,2.68,2.81,1.9,.13,.08),_(Di,0,.36,2.025,1.45,.025,.44),v("Lintel and threshold");const T=[],L=gs/5;for(const N of[-1,1]){const k=N*cm;for(let q=0;q<5;q++)_(cr,N*(q+.5)*L,1.45,So,L,2.2,.07,0,0,.88+.05*q);for(const q of[-1,1]){const X=So+.045*q;for(const K of[.49,1.2,2.39])_(cr,N*.358,K,X,.69,.095,.028);for(const K of[.053,.66])_(cr,N*K,1.45,X,.066,2.16,.024);for(const K of[.61,2.28]){_(Lr,N*.48,K,X+q*.02,.44,.045,.025);for(const j of[.29,.59])_(xs,N*j,K,X+q*.037,.023,.023,.012)}_(Lr,N*.114,1.376,X,.074,.21,.026),_(xs,N*.114,1.4,X+q*.045,.065,.065,.073)}const H=v("Painted door");H.geometry.translate(H.position.x-k,H.position.y,H.position.z-So),H.position.set(k,0,So),T.push(H)}for(const N of[-2.12,-.88])for(const k of[-1.78,-1.31])_(rn,N,.704,k,.083,.73,.083);_(rn,-1.5,.98,-1.54,1.36,.14,.54),_(Di,-1.5,1.087,-1.54,1.47,.08,.65),_("#f2d394",-1.45,1.131,-1.51,.56,.008,.36,0,.09);for(let N=0;N<4;N++)_(N%2?"#638e89":"#a76a39",-1.54+N*.059,1.137,-1.55+.035*xi(N*2),.115,.003,.056,0,N*.76);for(const N of[-.24,.24])_(xs,-1.45+N,1.15,-1.51,.04,.04,.38,0,.09);for(let N=0;N<3;N++){const k=1.13+N*.065;_(["#4a725d","#96422a","#415677"][N],-1.97,k+.033,-1.57,.269,.065,.35,0,.12*N),_("#fee4a3",-1.97,k+.033,-1.57,.262,.044,.358,0,.12*N)}_(Ei,1.6,.405,-1.51,1.24,.11,.69),_("#291d1c",1.6,.79,-1.8,.86,.7,.09);for(const N of[1.1,2.1])_(Ei,N,.79,-1.54,.21,.71,.59);_(Ei,1.6,1.22,-1.54,1.22,.21,.6),_(rn,1.6,1.38,-1.51,1.24,.105,.7);for(const N of[-1,1])_(rn,1.6,.56,-1.48,.76,.1,.12,.12*N,.38*N);_("#98472d",0,.358,-.08,2.16,.013,1.78);for(const N of[-1,1]){_("#ecc389",0,.366,-.08+.79*N,2.04,.003,.038),_("#ecc389",.995*N,.366,-.08,.038,.003,1.56);for(let k=0;k<15;k++)_("#ddad7a",-.98+k*.14,.357,-.08+.922*N,.048,.009,.076);for(let k=-3;k<=3;k++)_("#e69957",k*.247,.366,-.08+.58*N,.11,.003,.11,0,.785)}for(let N=0;N<3;N++){const k=.62-.17*N;_(["#ebba70","#69423b","#317674"][N],0,.367+N*.002,-.08,k,.002,k,0,.785)}v("Map table, kilim and fireplace");const R=new Sl(1,1,6);for(let N=0;N<5;N++){const k=.19+Math.sin((N+1)*.51)*.27;S(R,N%2?"#ffac36":"#ffce59",1.34+N*.13,.57+k/2,-1.53,.099,k,.123,.2*xi(N))}const A=v("Glowing coals",l);A.geometry.translate(0,A.position.y-.57,0),A.position.y=.57,Eh.set(o,{leaves:T,phase:0,swing:1,open:!1,hearth:A,age:0});function z(N){function k(H,q,X){function K(j,oe,fe,he,Ie,ze,ue){H?_(j,q*(2.56+he),fe,X+oe,ue,ze,Ie):_(j,X+oe,fe,q*(1.98+he),Ie,ze,ue)}if(N){K("#aed6ce",0,1.69,0,.93,1,.018);return}for(const j of[-1,1]){K(rn,j*.49,1.69,0,.075,1.13,.34),K(rn,0,1.69+j*.525,0,1.08,.08,.34),K(cr,j*.675,1.69,.2,.29,1.05,.08);for(const oe of[1.38,2])K(rn,j*.675,oe,.26,.295,.055,.04)}K(Di,0,1.1,.05,1.16,.1,.46),K(rn,0,1.69,0,.055,1,.09),K(rn,0,1.69,0,.94,.055,.09)}for(const H of[-1,1]){k(!0,H,.25);for(const q of[-1.68,1.68])k(!1,H,q)}}z(!1),_(rn,0,3.56,2.16,.96,.9,.16),v("Shutters"),z(!0),v("Glazing",new Bn({vertexColors:!0,transparent:!0,opacity:.21,depthWrite:!1,emissive:"#db9e53",emissiveIntensity:.24,roughness:.16}));for(const N of[-.2,.2])for(const k of[-.19,.19])_(xs,N,3.56+k,2.25,.35,.33,.04);v("Hearth light",l);for(const N of[-1,1]){_(rn,N*1.54,3.7,0,3.8,.16,5.04,-N*Tr);for(const k of[-2.54,2.54])_(Di,N*1.54,3.7,k,3.88,.19,.1,-N*Tr)}v("Rafters");for(const N of[-1,1]){for(let k=0;k<11;k++){const H=(10.5-k)*.34,q=k%2*.5;for(let X=0;X<16+q;X++){const K=Math.max(0,X-q)*.314,j=Math.min(16,X+1-q)*.314,oe=(K+j)*.5-2.512;_(a,N*H*Ir(Tr),4.9-H*xi(Tr),oe,.4,.085,j-K-.004,-N*(Tr+.075),0,1+.17*xi(k*7.8+X*32.5+N),!0)}}v("Clay shingles")}return _(a,0,4.92,0,.29,.19,5.13,0,0,1,!0),_(Ei,1.68,4.31,-.82,.56,1.97,.53),_(Lr,1.68,5.25,-.82,.7,.14,.69),_(rn,1.68,5.33,-.82,.43,.04,.41),v("Ridge and chimney"),o}function QM(s,e,t,n,i,r){return{update(o){},dispose(){}}}function ew(s){return{update(e,t=!1){},dispose(){}}}function tw(s,e,t){const n=Array.from({length:7},()=>({lines:[],target:new O,nearest:1/0})),i=new O,r=i.clone(),o=i.clone(),a=i.clone(),c=i.clone(),l=i.clone(),u=e.max.y-e.min.y;let f=3584;function h(m,x,b,g){m.lerpVectors(x,b,(g-x.y)/(b.y-x.y))}return s.traverseVisible(m=>{if(!f||!(m instanceof ut)||m instanceof Bi||m instanceof $a)return;const x=m.geometry,b=x.getAttribute("position");if(!b)return;const g=x.index,p=x.drawRange.start,S=Math.min(g?.count??b.count,p+x.drawRange.count),_=3*Math.max(1,Math.ceil((S-p)/(3*Math.min(f,768))));function v(C,w){C.fromBufferAttribute(b,g?g.getX(w):w).applyMatrix4(m.matrixWorld)}for(let C=p;C+2<S&&f>0;C+=_){f--,v(i,C),v(r,C+1),v(o,C+2);const w=Math.min(i.y,r.y,o.y),T=Math.max(i.y,r.y,o.y);for(let L=0;L<n.length;L++){const R=n[L],A=e.min.y+u*(L+.45)/n.length;if(!(A>=w&&A<T)||(i.y>A==r.y>A?(h(a,i,o,A),h(c,r,o,A)):(h(a,i,r,A),i.y>A==o.y>A?h(c,r,o,A):h(c,i,o,A)),a.distanceToSquared(c)<4e-4))continue;const z=l.lerpVectors(a,c,.5).distanceToSquared(t);Number.isFinite(z)&&(z<R.nearest&&(R.nearest=z,R.target.copy(l)),R.lines.length<48&&R.lines.push(a.clone(),c.clone()))}}}),n.filter(m=>m.lines.length)}function t0(s,e,t=()=>0,n=[],i=!0){const r=new tt;r.name="Summer",r.visible=i;const o={value:0},a={value:1},c={value:0},l={value:new nt},u={value:0},f={value:0},h=new AbortController,m={};function x(me){typeof me?.call=="boolean"&&(m.call=me.call),typeof me?.micMuted=="boolean"&&(m.micMuted=me.micMuted),typeof me?.speaking=="boolean"&&(m.speaking=me.speaking)}x(window.__summerHints),window.addEventListener("summer:settings",me=>{x(me.detail)},{signal:h.signal});const b=`
    varying vec3 local, viewNormal;
    void main() {
      local = position;
      viewNormal = normalMatrix * normal;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }
  `,g=new ut(new Xo(1,40,26),new Fn({uniforms:{t:o,lid:a,eyes:l,smile:u,work:c},vertexShader:b,fragmentShader:`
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
    `})),p=new ut(new Xs(2,2),new Fn({uniforms:{t:o,work:c,voice:f},vertexShader:b,transparent:!0,depthWrite:!1,blending:Oa,fragmentShader:`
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
    `}));r.add(g,p),s.add(r);const S=new on,_=new mn(new Float32Array(1024*3),3),v=new mn(new Float32Array(1024),1),C=new mn(new Float32Array(1024),1);S.setAttribute("opacityScale",C),S.setAttribute("position",_),S.setAttribute("power",v);const w=new uh(S,new Fn({transparent:!0,depthWrite:!1,vertexShader:`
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
    `}));w.name="Summer • stardust",w.visible=!1,w.frustumCulled=!1,w.renderOrder=2,s.add(w);const T=new lh(new on,new wl({color:4767743,transparent:!0,depthWrite:!1,toneMapped:!1}));T.name="Summer • survey",T.renderOrder=1,T.visible=!1,T.frustumCulled=!1,s.add(T);const L=new mn(new Float32Array(6*488),3);T.geometry.setAttribute("position",L);let R=0,A=0;function z(me,He,st=1){R>=v.count||st<=0||He<=.001||(_.setXYZ(R,me.x,me.y,me.z),v.setX(R,He),C.setX(R++,st))}function N(me,He){A>=L.count||(L.setXYZ(A++,me.x,me.y,me.z),L.setXYZ(A++,He.x,He.y,He.z))}const{clamp:k,smoothstep:H,damp:q}=ii,X=new O,K=new O,j=new O,oe=new O,fe=new O,he=new O,Ie=new O,ze=new O,ue=new O,Me=me=>Math.max(-.75,t(me.x,me.z));let Q=!1,se=Number(i),y=0,Fe=0,I=0,Xe=0,ge=0,M=0,V=0,xe=0,ae=-10,Ne=0,Ee=!1,Qe=!1;const re=new O,F=new O,D=new O,Z=new O,pe=new _t,Ce=new _t;let we=-1/0;const qe=new O,Ye=new O;let de=!1,We=0;const $=[];let _e=[];const W=Array.from({length:28},()=>({at:new O,time:-1/0}));let J=-1,ce=!1,De=0,Be=6,Je=0,Y=!1,ke=0,ve=-10;const Te=new O,Ze=new Ms;let et=!1;function dt(){if(et)return!1;et=!0;try{const me="summer-world-first-flight";if(localStorage.getItem(me))return!1;localStorage.setItem(me,"1")}catch{}return!0}const yt=[];let Bt=0,Pt=0,wt=0;const Xt=new Map;let Hi=0,is=0,Pn;const Vi=new WeakMap,Kn=[];let qn=!1,vn;window.addEventListener("summer:locomotion",me=>{qn=!!me.detail?.riding},{signal:h.signal});const gn=new Nr,Jt=new O,Mn=new O;let Ln=!0;const si=()=>{Ln=!0};s.addEventListener("childadded",si),s.addEventListener("childremoved",si),window.addEventListener("summer:terrain-ready",si,{signal:h.signal});function Gi(){if(Ln){Ln=!1,Kn.length=0,vn=void 0;for(const me of n)Kn.push(me);for(const me of s.children){if(me.userData.summerPart==="boat"&&me.name==="Rowboat"&&(vn=me),!me.visible||typeof me.userData.summerLevelId!="string")continue;let He=Vi.get(me);He||(He=new Un().setFromObject(me).expandByScalar(.42),Vi.set(me,He)),He.isEmpty()||Kn.push(He)}}}function yi(me){for(const He of Kn){if(!He.containsPoint(me))continue;const{min:st,max:at}=He,pt=me.x-st.x<at.x-me.x?st.x-.35:at.x+.35,bt=me.z-st.z<at.z-me.z?st.z-.35:at.z+.35;Math.abs(me.x-pt)<Math.abs(me.z-bt)?me.x=pt:me.z=bt}me.y=Math.max(me.y,Me(me)+.78)}function An(me){yi(me);const He=r.position;gn.direction.subVectors(me,He).setY(0);const st=gn.direction.length();if(st<.001)return;gn.direction.divideScalar(st),gn.origin.copy(He);let at=st;for(const pt of Kn){if(pt.min.x>He.x+14||pt.max.x<He.x-14||pt.min.z>He.z+14||pt.max.z<He.z-14)continue;gn.origin.y=pt.max.y-.01;const bt=pt.containsPoint(gn.origin);if(!bt&&!gn.intersectBox(pt,Jt))continue;const Mt=bt?0:gn.origin.distanceTo(Jt);Mt>st||Mt>14||bt&&He.y<pt.max.y||(me.y=Math.max(me.y,pt.max.y+.85),He.y<pt.max.y+.1&&(at=Math.min(at,Math.max(0,Mt-.4))))}at<st&&(me.x=He.x+gn.direction.x*at,me.z=He.z+gn.direction.z*at)}function Wi(){gn.origin.copy(Mn),gn.direction.subVectors(r.position,Mn);let me=gn.direction.length();if(!(me<1e-6)){gn.direction.divideScalar(me);for(const He of Kn){if(He.min.x>Mn.x+me||He.max.x<Mn.x-me||He.min.z>Mn.z+me||He.max.z<Mn.z-me||He.containsPoint(Mn)||!gn.intersectBox(He,Jt))continue;const st=Jt.distanceTo(Mn);if(!(st>me)){me=Math.max(0,st-.015),gn.at(me,r.position);for(const at of["x","y","z"])Math.min(Math.abs(Jt[at]-He.min[at]),Math.abs(Jt[at]-He.max[at]))<.001&&(K[at]=0)}}}}function Ts(){e.getWorldDirection(he).setY(0).normalize(),ze.set(-he.z,0,he.x),X.copy(e.position).addScaledVector(he,5).addScaledVector(ze,1.7),X.y=k(e.position.y-.37,Me(X)+1.25,Me(X)+2.8),Gi(),yi(X),r.position.copy(X),F.copy(X),he.subVectors(e.position,X),y=Math.atan2(he.x,he.z),Q=!0}function B(me,He){Q||Ts(),Xe=0,Bt=0,Pt=0,$.length=0,j.copy(me),He?oe.copy(He).multiplyScalar(.5).clampScalar(.25,20):(oe.set(1.6,1,1.6),j.y+=oe.y),Ie.subVectors(e.position,j).setY(0),Ie.length()<.3&&Ie.set(1,0,0),Ie.normalize(),ze.set(-Ie.z,0,Ie.x);const st=ze.dot(he.subVectors(r.position,j))>=0?1:-1,at=Math.min(12,Math.max(oe.x,oe.z))+1.4;X.copy(j).addScaledVector(Ie,.88*at).addScaledVector(ze,.47*st*at),X.y=Math.max(Me(X),j.y-oe.y)+1.1+Math.min(oe.y*.6,1.5),Gi(),yi(X);const pt=X.distanceTo(r.position);ce=pt>4&&Xt.size===0&&dt(),de=pt>3&&Xt.size===0,We=0,ce?(e.getWorldDirection(Z),ue.copy(e.position).addScaledVector(Z,4.2),ue.y=Math.max(ue.y-.2,Me(ue)+1.25),yi(ue)):de&&(ue.lerpVectors(r.position,X,.52).addScaledVector(ze,st*Math.min(pt*.15,2.4)),ue.y=Math.max(Me(ue)+1.6,ue.y+Math.min(2.9,.32*pt)))}function ie(me,He){re.copy(me),xe=wt+1.7}function be(){xe=0}function Re(me){Q||Ts(),!Ee&&(X.copy(me),Gi(),yi(X),F.copy(X),Ne=wt+2)}function le(me,He){const st=e.position;if(qn&&vn?.visible){const Mt=vn.rotation.y;return X.copy(vn.position),X.x+=1.31*Math.cos(Mt)-.85*Math.sin(Mt),X.z-=1.31*Math.sin(Mt)+.85*Math.cos(Mt),X.y+=1.52+.065*Math.sin(1.6*me),6}const at=He&&!Qe&&st.distanceToSquared(F)>625;if(Qe=He,(wt>=Ne||at)&&(Ne=wt+.3,D.subVectors(st,F),at||Math.abs(D.y)<1.65&&D.setY(0).lengthSq()<1.12)){e.getWorldDirection(Z).setY(0).normalize();const Mt=Z.z*D.x-Z.x*D.z>0?1:-1;ze.set(-Z.z,0,Z.x),F.copy(st).addScaledVector(Z,at?6:.9).addScaledVector(ze,Mt*(at?1.6:1.5)),F.y=k(st.y-.37,Me(F)+1.25,Me(F)+2.8),yi(F),Ne=wt+1.3}const pt=.54-.4*Math.max(V,ke);X.copy(F),X.x+=pt*(.52*Math.sin(.62*me)+.18*Math.cos(1.22*me)),X.z+=pt*.4*Math.sin(.88*me),X.y+=.1*Math.sin(me*1.6)+.11*V;const bt=2.4+1.35*V;return ii.lerp(bt,5.4,H(X.distanceTo(r.position),1.8,8))}function je(me){me.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!1);const He=new O;let st,at=1/0;return me.traverseVisible(pt=>{if(!(pt instanceof ut)||pt instanceof Bi||pt instanceof $a)return;const bt=pt.geometry;if(!bt.attributes.position||!bt.drawRange.count)return;bt.boundingSphere||bt.computeBoundingSphere();const Mt=bt.boundingSphere;if(!Mt)return;He.copy(Mt.center).applyMatrix4(pt.matrixWorld);const Ht=He.distanceTo(e.position),At=Mt.radius*pt.matrixWorld.getMaxScaleOnAxis();if(Ht>80||At<.01*Ht||At>Math.min(12,.72*Ht)||(He.project(e),Math.abs(He.x)>1||Math.abs(He.y)>1||Math.abs(He.z)>1))return;const ss=He.x**2+He.y**2+.005*Ht;ss<at&&(st=pt,at=ss)}),st}function ot(me){if(!(!me||me===r||me===T||me===w)){if(me.userData.summerPart==="game"){const He=je(me);if(!He)return;me=He}Vi.delete(me),si(),Xt.set(me.userData.summerLevelId??me.uuid,me),is=Math.min(.16,3/Xt.size)}}function rt(me){for(let He=me;He;He=He.parent){if(!He.visible)return!1;if(He===s)return!0}return!1}function ht(){const me=Pn?j:r.position;let He=1/0,st="";for(const[bt,Mt]of Xt){if(!rt(Mt)){Xt.delete(bt);continue}const Ht=Mt.getWorldPosition(fe).distanceToSquared(me);if(!Number.isFinite(Ht)){Xt.delete(bt);continue}if(Ht<He&&(He=Ht,st=bt),Xt.size>240)break}const at=Xt.get(st);if(!at)return;Xt.delete(st),at.updateWorldMatrix(!0,!0);const pt=new Un().setFromObject(at);if(!(pt.isEmpty()||!Number.isFinite(pt.getSize(fe).lengthSq()))){Pn=at,pe.copy(at.matrixWorld),xe=0,B(pt.getCenter(fe),pt.getSize(new O)),_e=Xt.size?[]:tw(at,pt,e.position);for(const bt of _e)$.push(bt.target);if(!$.length){const Mt=new Nr(e.position,new O().subVectors(j,e.position).normalize()).intersectBox(pt,new O);$.push(Mt??j.clone())}we=wt,ge=Math.max(1.45,.15*$.length+.66)+k(r.position.distanceTo(X)*.035,0,.82),ce&&(ge+=.86),Xt.size&&(X.copy(j),X.y+=oe.y+1.7),Xt.size?Rt():Bt=ce?.64:Math.min(.34,r.position.distanceTo(X)*.04)}}const Ge=new O;function Tt(me){if(me.updateWorldMatrix(!0,!1),!me.matrixWorld.equals(pe)&&!(Math.abs(pe.determinant())<1e-9||!Number.isFinite(me.matrixWorld.determinant()))){Ce.copy(pe).invert().premultiply(me.matrixWorld),pe.copy(me.matrixWorld),Ge.copy(j),j.applyMatrix4(Ce),qe.subVectors(j,Ge),X.add(qe),ue.add(qe);for(const He of _e)for(const st of He.lines)st.applyMatrix4(Ce);for(const He of $)He.applyMatrix4(Ce);for(const He of yt)He.sent>=we&&He.goal.applyMatrix4(Ce)}}const xt=new O,Ft=new O;function zt(me,He){return me.copy(He).addScaledVector(he.subVectors(e.position,He).normalize(),.018)}function pn(){const me=Xe/Math.max(.1,ge-.28);for(let He=0;He<_e.length;He++){const st=_e[He],at=(me-.58*He/_e.length)/.38;if(at<0||at>=1)continue;const pt=H(at,0,.45),bt=H(at,.55,1),Mt=Math.sin(Math.PI*at);for(let Ht=0;Ht<st.lines.length;Ht+=2){const At=st.lines[Ht],ss=st.lines[Ht+1];zt(xt,At),zt(Ft,ss),fe.lerpVectors(xt,Ft,pt),N(xt.lerp(Ft,bt),fe),Ht%4===0&&z(fe,.52,Mt)}z(zt(fe,st.target),1.1,Mt)}Xe>=Bt&&!Xt.size&&Xe+.32<ge&&Rt()}function dn(me){if(me&&(J<0||wt-W[J].time>.018)&&(J=(J+1)%W.length,W[J].at.copy(r.position),W[J].time=wt),J<0)return;let He;for(let st=0;st<W.length;st++){const at=W[(J+W.length-st)%W.length],pt=1-(wt-at.time)/.42;if(pt<=0)break;He&&He.distanceToSquared(at.at)>.001&&(pt>.5&&N(at.at,He),z(at.at,.24+.58*pt,pt*pt*.85)),He=at.at}}function Rt(){const me=$[Pt%$.length]??j;yt.length>=16&&yt.shift(),yt.push({goal:me.clone(),sent:wt}),Pt++,Bt=Xe+(Pt<$.length?.16:.36)}function vt(){for(;yt.length&&wt-yt[0].sent>1.25;)yt.shift();for(const{goal:me,sent:He}of yt){const st=wt-He,at=Math.min(1,st/.35),pt=k((st-.35*.55)/(.35*1.2),0,1);if(pt<1){const Mt=k(r.position.distanceTo(me)*.28,.25,9);for(let Ht=0;Ht<=18;Ht++){const At=pt+(at-pt)*Ht/18;fe.lerpVectors(r.position,me,At),fe.y+=2*Mt*At*(1-At),Ht&&N(xt,fe),xt.copy(fe),z(fe,(.22+.61*(Ht/18)**5)*(1-pt),.7)}}const bt=(st-.28)/.9;if(!(bt<=0||bt>=1)){z(me,2.8*(1-bt),1-H(bt,.18,.8));for(let Mt=0;Mt<12;Mt++){const Ht=(.2+.75*bt)*(.6+.18*Math.sin(Mt*13));fe.copy(me),fe.x+=Ht*Math.sin(2.4*Mt),fe.z+=Ht*Math.cos(2.4*Mt),fe.y+=Ht*(.55+Math.sin(3.8*Mt))-bt*bt*.35,z(fe,.45,1-bt)}}}}const xn=me=>Math.atan2(Math.sin(me),Math.cos(me));let Lt=-10;window.addEventListener("summer:walk",me=>{const He=me.detail;if(He?.code!=="MouseLeft"||!He.down||!Q||!r.visible||Ee||document.querySelector("#app[data-hand], #app[data-direction]"))return;e.getWorldDirection(Z),D.subVectors(r.position,e.position);const st=Z.dot(D);st>0&&st<14&&D.lengthSq()-st*st<.31**2&&(Lt=ve=wt)},{signal:h.signal});function Yn(me,He,st){if(st&&!se){Xt.clear();return}if(Q||Ts(),He=k(He,0,.05),Xe+=He,wt+=He,st){Xt.clear(),se=Math.max(0,se-5*He),r.scale.setScalar(.225*se),r.visible=se>0,T.visible=w.visible=!1,Ee&&F.copy(r.position),Pn=void 0,Ee=de=!1,ge=c.value=0,ae=-10,yt.length=0,K.setScalar(0);for(const Ot of W)Ot.time=-1/0;return}if(Pn&&!rt(Pn)){Pn=void 0,ge=0,$.length=0,_e.length=0,yt.length=0,c.value=0;for(const Ot of W)Ot.time=-1/0;ae=-10,Ee=de=!1,F.copy(r.position)}for(let Ot=0;Ot<4&&Xt.size&&wt>=Hi;Ot++)ht(),Hi=Math.max(Hi,wt-He)+is;const at=Xe<ge;at&&Pn&&Tt(Pn);const pt=!!m.call&&!!m.speaking,bt=!!m.call&&!m.micMuted;V=q(V,pt||bt?1:0,4,He),e.getWorldDirection(Z),D.subVectors(r.position,e.position);const Mt=D.length(),Ht=!at&&Mt<14&&Z.dot(D)>.974*Mt;Ht&&!Y&&wt-ve>3&&(ve=wt),Y=Ht,ke=q(ke,Ht?1:0,7,He),u.value=1-H(wt-ve,.08,1.16),f.value=q(f.value,pt?(.3+.5*Math.abs(Math.sin(me*9.1)*Math.sin(me*2.7+1)))*(.6+.4*Math.abs(Math.sin(me*.9))):0,15,He),c.value=q(c.value,at?1:0,6,He),Ee&&!at&&(ae=wt,Ye.copy(r.position),F.copy(X).addScaledVector(ze,X.dot(ze)>j.dot(ze)?.78:-.78),F.y=k(F.y,Me(F)+1.21,Me(F)+2.76),Ne=wt+2.2,Pn=void 0,de=!1),Ee=at,se=Math.min(1,se+He*4),r.visible=!0;const At=wt-ae,ss=At<.64?Math.sin(At*Math.PI/.32)*Math.exp(-3*At):0,xr=wt-Lt,Ko=!at&&xr<.52?Math.sin(xr*Math.PI/.52):0;Gi();let kr=at?ce?3.65:5.8:le(me,bt||pt);if(fe.copy(X),de&&(We+=He,r.position.distanceTo(ue)<.72||We>(ce?.78:.34)?de=!1:(fe.copy(ue),kr=ce?4.2:7)),at&&!de&&!Xt.size){const Ot=Math.max(oe.x,oe.z);Ot>7?(fe.set(j.x+Math.cos(Xe*1.5)*Ot*.5,0,j.z+Math.sin(Xe*1.5)*Ot*.5),fe.y=Math.max(Me(fe)+3.2+Ot*.07,j.y+oe.y+.78)):(fe.addScaledVector(ze,Math.min(1,Ot*.35)*Math.sin(Xe*1.5)),fe.y+=.18*Math.sin(Xe*2.6))}if(fe.y+=.055*Math.sin(me*1.45)+.02*Math.sin(me*2.7)+.28*ss+.42*Ko,Mn.copy(r.position),An(fe),K.multiplyScalar(1-2*kr*He).addScaledVector(he.subVectors(fe,r.position),kr*kr*He),r.position.addScaledVector(K,He),r.position.y=Math.max(r.position.y,Me(r.position)+.78),he.subVectors(r.position,e.position),Math.abs(he.y)<.7){const Ot=he.setY(0).length();Ot<.66&&(Ot<.001&&he.set(1,0,0),he.normalize(),r.position.addScaledVector(he,.66-Ot),K.addScaledVector(he,-Math.min(0,K.dot(he))))}Wi();const yn=K.length();he.subVectors(at?j:wt<xe?re:e.position,r.position),Ht||at||pt||bt||Mt>8||yn>1.5?De=0:wt>Be&&(De=Math.sin(me*1.9)>0?.88:-.91,Je=wt+1.6+.4*Math.sin(me),Be=wt+7+2*Math.sin(.6*me));const Ys=Math.atan2(he.x,he.z)+De*(1-H(wt-Je,-.4,0)),Cl=Ys+xn(Math.atan2(K.x,K.z)-Ys)*H(yn,3,5),tc=xn(Cl-y)*(1-Math.exp(-7*He));y+=tc;const zr=k(-Math.atan2(he.y,Math.hypot(he.x,he.z)),-.65,.68);Fe=q(Fe,zr*(1-H(yn,1,7))+.34*H(yn,1,12)+.03*Math.sin(me*1.1)+.38*ss+.06*f.value,9,He),I=q(I,.045*Math.sin(me*.9)+.14*V*Math.sin(.74*me+1)-k(tc/Math.max(He,.001)*.05,-.3,.3),5,He),g.rotation.set(Fe,y,I,"YXZ"),Te.copy(he).normalize().applyQuaternion(Ze.copy(g.quaternion).invert()),l.value.x=q(l.value.x,k(Te.x*1.7,-1,1),11,He),l.value.y=q(l.value.y,k(Te.y*1.7,-1,1),11,He),p.quaternion.copy(e.quaternion);const Or=.1*Ko*Math.cos(xr*Math.PI*4);r.scale.set(1-Or*.5,1+Or,1-Or*.5).multiplyScalar(.262*.86*se*(1+.012*Math.sin(2.3*me))),p.scale.setScalar(3.25+.8*Ko+.15*Math.sin(me*1.69)+.26*f.value+.64*Math.max(ss,0)),o.value=me;const Pl=Math.min(Math.abs(me%7.6-2.4),Math.abs(me%7.6-6.65));if(a.value=H(Pl,.018,.1),R=A=0,at&&pn(),dn(at),vt(),M+=He*(1+2.5*c.value),At<.62){const Ot=At/.62;for(let Gn=0;Gn<16;Gn++){const kn=Gn*Math.PI/8,Ri=.24+.68*Ot;fe.copy(Ye),fe.x+=Math.cos(kn)*Ri,fe.y+=(.28+.24*Math.sin(kn*3))*Ot-.46*Ot*Ot,fe.z+=Math.sin(kn)*Ri,z(fe,.48*(1-Ot),se*(1-Ot))}}for(let Ot=0;Ot<Math.floor(28*c.value);Ot++){const Gn=Ot*2.4+M*(.4+.2*Math.cos(Ot*5))*(Ot%2?1:-1),kn=(.48+.16*Math.cos(Ot*7))*(1+.5*c.value);fe.set(Math.cos(Gn)*kn,.35*Math.sin(Ot*2.8)+.1*Math.sin(me*.8+Ot),Math.sin(Gn)*kn),fe.addScaledVector(K,-Math.min(.03+.16*(Ot/28),1.6/Math.max(.1,yn))),fe.add(r.position),z(fe,.17+.29*c.value,se*(.55+.42*Math.sin(Ot*9+me*2.4)))}T.visible=A>0,T.material.opacity=se*(.67+.12*Math.sin(me*5)),T.geometry.setDrawRange(0,A),A&&(L.needsUpdate=!0),w.visible=R>0,S.setDrawRange(0,R),R&&(_.needsUpdate=v.needsUpdate=C.needsUpdate=!0)}function ri(){h.abort(),s.removeEventListener("childadded",si),s.removeEventListener("childremoved",si),T.removeFromParent(),T.geometry.dispose(),T.material.dispose(),w.removeFromParent(),S.dispose(),w.material.dispose(),r.removeFromParent(),g.geometry.dispose(),g.material.dispose(),p.geometry.dispose(),p.material.dispose()}return{update:Yn,begin:ie,finish:be,build:ot,flyTo:Re,building:()=>Xt.size>0||Xe<ge,dispose:ri,snapshot:()=>({placed:Q,welcomed:et,riding:qn,yaw:y,pitch:Fe,roll:I,pos:r.position.clone(),home:(Ee?X:F).clone()}),restore(me){Q=me.placed,et=me.welcomed,qn=me.riding??!1,y=me.yaw,Fe=me.pitch,I=me.roll,r.position.copy(me.pos),F.copy(me.home)}}}function nw(s,e,t,n,i=()=>!1,r=-.75){const{clamp:o,damp:a,smoothstep:c,lerp:l}=ii,u=1.75*.28,f=1.75*.55,h=1.3,m=r-h,x=r+.24,b=new O(0,Math.max(n(0,0),m),0),g=()=>Math.max(0,r-b.y);let p=!1,S=0;const _=()=>!p&&Q===void 0&&b.y<=m+.001,v=()=>_()&&e.position.y<r;let C=1.62,w=0,T=0,L=-1;const R=new Set,A=new AbortController,z={signal:A.signal};let N=!1,k=0,H=-.15,q=k,X=H,K=0,j=0,oe=0,fe=0,he=0,Ie=0,ze=0,ue=0,Me=!1,Q,se=!1,y,Fe=!1;const I=()=>document.pointerLockElement===t,Xe=()=>se||I(),ge=()=>R.size>0||Me||he>0||fe>0||Math.abs(T)>.001||Math.abs(K)+Math.abs(oe)+Math.abs(j)>.01,M=document.createElement("div");M.style.cssText="position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff;box-shadow:0 0 0 1.5px #0008;pointer-events:none",M.hidden=!0,t.parentElement?.append(M);function V(W,J){if(!Number.isFinite(W)||!Number.isFinite(J))return;const ce=t.parentElement?.dataset,De=.0025*o(Number(ce?.sensitivity)||1,.1,5);q-=W*De,X=o(X+J*De*(ce?.invertY==="true"?1:-1),-1.38,1.38)}function xe(){y&&t.hasPointerCapture(y.pointerId)&&t.releasePointerCapture(y.pointerId),y=void 0,Fe=!1}function ae(){R.clear(),K=j=he=0,(p||_())&&(oe=0),Me=!1,se=!1,M.hidden=!0,xe(),k=q,H=X,qe()}function Ne(){ae(),I()&&document.exitPointerLock()}function Ee(W,J){return/^(Key[EWASDCG]|Shift(Left|Right)|Arrow(Up|Down|Left|Right)|Space)$/.test(W)?(J?R.has(W)||(R.add(W),W==="Space"&&!p&&!_()&&Q===void 0&&(he=.13),W==="KeyE"&&!p&&(Me=!0),W==="KeyG"&&!N&&Q===void 0&&!v()&&(p=!p,oe=he=0,p||(fe=Math.max(0,b.y-n(b.x,b.z))))):R.delete(W),!0):!1}window.addEventListener("summer:walk",W=>{const J=W.detail;if(!J||J.captured===!1)return Ne();J.captured===!0&&(se=!0,M.hidden=!1),se&&V(J.dx??0,J.dy??0),typeof J.code=="string"&&typeof J.down=="boolean"&&Ee(J.code,J.down)},z);const Qe=W=>W.code||(W.key===" "?"Space":W.key.length===1?"Key"+W.key.toUpperCase():W.key);window.addEventListener("blur",Ne,z),window.addEventListener("focusin",W=>{W.target!==t&&Ne()},z),window.addEventListener("keydown",W=>{if(!N&&!Xe()||W.defaultPrevented||W.isComposing||W.metaKey||W.ctrlKey||W.altKey)return;const J=W.target===window?document.activeElement:W.target;if(!(J!==t&&J!==document.body&&J!==document.documentElement)){if(W.key==="Tab"||W.key==="Escape"){Xe()&&(W.preventDefault(),Ne());return}Ee(Qe(W),!0)&&W.preventDefault()}},z),window.addEventListener("keyup",W=>Ee(Qe(W),!1),z),document.addEventListener("pointerlockchange",()=>{if(!I())return ae();if(!N)return Ne();xe(),M.hidden=!1},z),document.addEventListener("mousemove",W=>{I()&&V(W.movementX,W.movementY)},z),t.addEventListener("pointerdown",W=>{if(!(!N||Xe()||!W.isPrimary||W.button!==0||y)&&(y=W,t.setPointerCapture(W.pointerId),W.pointerType==="mouse"&&t.requestPointerLock))try{t.requestPointerLock()?.catch(()=>{})}catch{}},z),t.addEventListener("pointermove",W=>{if(!y||y.pointerId!==W.pointerId||Xe())return;const J=W.clientX-y.clientX,ce=W.clientY-y.clientY;!Fe&&Math.hypot(J,ce)<=6||(Fe=!0,V(J*1.6,ce*1.6),y=W)},z),t.addEventListener("lostpointercapture",W=>{y?.pointerId===W.pointerId&&xe()},z);const re=(W,J)=>n(W,J,b.y+C);function F(W,J){return W*W+J*J<=10816&&!i(W,J,b.y,C)&&re(W,J)<=b.y+.45}function D(W,J,ce){if(ce<=b.y||W*W+J*J>10816||re(W,J)>ce||i(W,J,ce,C)||i(b.x,b.z,b.y,C+ce-b.y))return!1;let De=b.y,Be=ce;for(let Je=0;Je<7;Je++){const Y=(De+Be)*.5;i(W,J,Y,C)?De=Y:Be=Y}return T-=Be-b.y,b.y=Be,!0}function Z(W,J,ce){const De=b.x,Be=b.z;if(F(De+W,Be+J)||D(De+W,Be+J,ce)){b.x+=W,b.z+=J;return}let Je=0,Y=0;for(let dt=0;dt<12;dt++){const yt=dt*Math.PI/6,Bt=Math.cos(yt),Pt=Math.sin(yt);F(De+.13*Bt,Be+.13*Pt)||(Je+=Bt,Y+=Pt)}const ke=Je*Je+Y*Y;if(ke<.01)return;const ve=W*Je+J*Y;if(ve>0&&ve*ve>.955*ke*(W*W+J*J))return;const Te=Math.max(0,ve)/ke,Ze=W-Te*Je,et=J-Te*Y;F(De+Ze,Be+et)?(b.x+=Ze,b.z+=et):F(De+W,Be)?b.x+=W:F(De,Be+J)&&(b.z+=J)}let pe=0;function Ce(W){if(pe-=W,pe>0)return;pe=.2;const{x:J,y:ce,z:De}=b,Be=re(J,De);if(!i(J,De,ce,C)&&Be<=ce+.45)return!p&&!_()&&!ge()&&!N&&!Xe()&&Math.abs(ce-Be)>.005&&!i(J,De,ce-.025,C);for(let Je=0;Je<=8;Je+=.2){const Y=Je?24:1;for(let ke=0;ke<Y;ke++){const ve=k+ke*Math.PI*2/Y,Te=J+Je*Math.sin(ve),Ze=De+Je*Math.cos(ve);if(Te*Te+Ze*Ze>10816)continue;const et=re(Te,Ze),dt=p||_()||fe>0?Math.max(ce,et):Math.max(m,et);if(!i(Te,Ze,dt,C)){b.set(Te,dt,Ze),K=oe=j=he=T=0,fe=p?0:Math.max(0,dt-Math.max(et,m)),qe();return}}}}function we(W,J){const{x:ce,z:De}=b,Be=b.y-W,Je=C-J,Y=Math.ceil(Math.max(Math.abs(Be),Math.abs(Be+Je))/.18);for(let ke=1;ke<=Y;ke++){if(!i(ce,De,W+Be*ke/Y,J+Je*ke/Y))continue;let ve=(ke-1)/Y,Te=ke/Y;for(let Ze=0;Ze<7;Ze++){const et=(ve+Te)*.5;i(ce,De,W+Be*et,J+Je*et)?Te=et:ve=et}b.y=W+Be*ve,C=J+Je*ve,oe=0,Be<0?fe=0:T=0;break}}function qe(){e.position.copy(b);const W=T>0&&i(b.x,b.z,b.y,C+T)?0:T;e.position.y+=(Q===void 0?C+W:1.06)+ze,e.rotation.set(H+ue,k,0,"YXZ");const J=Number(_())|Number(v())<<1|Number(p)<<2|+(Q!==void 0)<<3;L!==J&&(L=J,window.dispatchEvent(new CustomEvent("summer:locomotion",{detail:{swimming:_(),underwater:v(),flying:p,riding:Q!==void 0}})))}qe();const Ye=(W,J)=>Number(R.has(W))-Number(R.has(J));function de(W,J,ce){N&&!J&&Ne(),N=J,N&&p&&(p=!1,oe=0,fe=Math.max(0,b.y-n(b.x,b.z))),W=o(W,0,.065);const De=Ye("KeyD","KeyA"),Be=Ye("KeyS","KeyW"),Je=ce?.({position:b,active:N||Xe(),interact:Me,throttle:-Be,steer:De,dt:W});Me=!1;const Y=Q;if(Q=Je,!(Je===void 0&&Ce(W))&&!N&&!Xe()&&!ge()&&!_()&&Y===void 0&&Je===void 0)return;if(Je!==void 0&&(Y===void 0?(k=q=Je,H=X=-.23):(k+=Je-Y,q+=Je-Y)),q+=Ye("ArrowLeft","ArrowRight")*2.2*W,X=o(X+Ye("ArrowUp","ArrowDown")*1.6*W,-1.38,1.38),k=a(k,q,35,W),H=a(H,X,35,W),ue=a(ue,0,13,W),Je!==void 0){K=j=oe=fe=he=ze=T=0,qe();return}Y!==void 0&&(C=_()?1.54:1.62);const ve=R.has("ShiftLeft")||R.has("ShiftRight"),Te=_(),Ze=Ye("Space","KeyC"),et=c(g(),u*.6,f),dt=p||Te&&(v()||H<-.48)?H:0,yt=Ze||-Be*Math.sin(dt),Bt=Be*(Ze?1:Math.cos(dt)),wt=(p?ve?15:6:l(ve?5.2:2.25,ve?4:2.5,et))/Math.max(1,Math.hypot(De,Bt,yt)),Xt=Math.cos(k),Hi=Math.sin(k),is=p?9:Te?7:14;K=a(K,(Xt*De+Hi*Bt)*wt,is,W),j=a(j,(Xt*Bt-Hi*De)*wt,is,W);const Pn=b.x,Vi=b.z,Kn=Math.ceil(Math.hypot(K,j)*W/.075),qn=!p&&!Te&&!fe&&!oe?b.y+.32:b.y;for(let An=0;An<Kn;An++)Z(K*W/Kn,j*W/Kn,qn);const vn=b.y,gn=C;let Jt=!1;const Mn=re(b.x,b.z);if(p){oe=a(oe,yt*wt,10,W);const An=Math.max(Mn,m),Wi=vn+oe*W;b.y=o(Wi,An,Math.max(70,An)),Wi!==b.y&&(oe=0),C=a(C,1.62,8,W),fe=T=he=0}else if(Te&&Mn<=m){const An=r-Mn,Wi=l(1.54,.48,c(An,h,h+.88)),Ts=vn+C>r-.16?.68:.055;oe=a(oe,yt?yt*wt:Ts,8,W);const B=vn+C+oe*W,ie=o(B,Mn+Wi,x);ie!==B&&(oe=0),b.y=Math.max(Mn,ie-1.54),C=ie-b.y,fe=T=he=0}else{const An=Math.max(Mn,m);Te&&(oe=0),he>0&&fe===0&&!Te&&(oe=6.8,he=0),he=Math.max(0,he-W),oe<=0&&fe===0&&Math.abs(vn-An)<=.45?(b.y=An,Jt=!Te):(b.y=Math.max(An,vn+(oe-12*W)*W),oe=b.y>An?oe-24*W:0),fe=Math.max(0,b.y-An),C=a(C,_()?1.54:1.62,8,W)}we(vn,gn);const Ln=vn-b.y;Jt&&Math.abs(Ln)>.12&&(T+=Ln),T=a(o(T,-.35,.35),0,16,W);const si=Math.hypot(b.x-Pn,b.z-Vi);if(p||_()||fe>0)S=0;else{S+=si;const An=ve?1.12:.76;S>=An&&(S%=An,window.dispatchEvent(new CustomEvent("summer:step",{detail:{wet:g()>.02,sprint:ve}})))}Ie+=si;const Gi=p||fe>0?0:Math.min(1,si/Math.max(1e-5,W*5.2));w+=W*2.3+si*.85;const yi=(Math.sin(w)*.02+Math.sin(w*.57)*.014)*c(b.y+C-r,.04,.22);ze=a(ze,_()?yi:Math.sin(5*Ie)*.035*Gi,18,W),qe()}function We(){return{position:b.toArray(),eye:C,stroke:w,stepOffset:T,yaw:k,pitch:H,targetYaw:q,targetPitch:X,distance:Ie,bob:ze,kick:ue,vx:K,vz:j,vy:oe,lift:fe,jump:he,nativeCapture:se,playing:N,rideHeading:Q,flight:p,keys:[...R]}}function $(W){b.fromArray(W.position),p=W.flight??!1,pe=S=0,C=W.eye??1.62,w=W.stroke??0,T=W.stepOffset??0,{yaw:k,pitch:H,targetYaw:q,targetPitch:X,distance:Ie,bob:ze,kick:ue,vx:K,vz:j,vy:oe,lift:fe,jump:he,nativeCapture:se,playing:N,rideHeading:Q}=W,R.clear();for(const J of W.keys)R.add(J);M.hidden=!Xe(),qe()}function _e(){p=Me=!1,S=0,Q=void 0,R.clear(),K=j=oe=fe=he=Ie=T=ze=ue=w=0,b.set(0,Math.max(n(0,0),m),0),k=q=0,H=X=-.15,C=_()?1.54:1.62,pe=0,Ce(0),qe()}return{position:b,update:de,captured:Xe,walking:ge,swimming:_,waterDepth:g,underwater:v,flying:()=>p,riding:()=>Q!==void 0,snapshot:We,restore:$,reset:_e,cast(){N&&(ue=.019)},dispose(W=!1){A.abort(),xe(),!W&&I()&&document.exitPointerLock(),M.remove()}}}const{sin:Eo,cos:qf,PI:Ia,hypot:Yf}=Math,{clamp:iw}=ii;function sl(s){const e=typeof s=="object"&&s?s:{},t=(n,i,r,o)=>typeof n=="number"&&Number.isFinite(n)?iw(n,i,r):o;return{layout:e.layout==="slalom"||e.layout==="circuit"?e.layout:"sprint",count:Math.round(t(e.count,3,16,7)),seconds:t(e.seconds,0,120,0),radius:t(e.radius,.7,2.5,1.4)}}function sw(s,e,t,n,i,r){const{count:o,layout:a,radius:c}=s,l=Array.from({length:o+1},()=>new O),u=(x,b)=>x*x+b*b<1e4&&e(x,b)>n+.14&&!t(x,b),f=[[0,0],[0,7],[-7,4],[9,8],[-3,17],[19,3],[-19,13],[0,26]];function h(x,b,g,p){if(!u(x,b))return!1;l[0].set(x,e(x,b),b);for(let S=1;S<=o;S++){const _=a==="circuit"?(S-1)*2*Ia/o:a==="slalom"?S===1?0:S%2?-.58:.58:.37*Eo((S-1)*1.2),v=Eo(g+_),C=qf(g+_),w=l[S-1],T=S===1&&a!=="circuit"?4:p,L=l[S].set(w.x+T*v,0,w.z+T*C);if(!u(L.x,L.z))return!1;L.y=e(L.x,L.z);for(const A of[-c,c]){const z=L.x+C*A,N=L.z-v*A;if(!u(z,N)||Math.abs(e(z,N)-L.y)>.8)return!1}let R=w.y;for(let A=.21;A<T;A+=.21){const z=w.x+A*v,N=w.z+A*C,k=e(z,N);if(Math.abs(k-R)>.31||k<=n+.14||t(z,N))return!1;R=k}}return!0}const m=Math.atan2(r.x,r.z);for(const x of[0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7,8])for(const b of[5.6,4.3,3.5])if(h(i.x,i.z,m+x*Ia/8,b))return l;f.sort(([x,b],[g,p])=>Yf(x-i.x,b-i.z)-Yf(g-i.x,p-i.z));for(const x of[5.6,4.3,3.5])for(const[b,g]of f)for(let p=0;p<16;p++)if(h(b,g,Ia*.5+p*Ia/8,x))return l;return[]}function rw(s,e,t,n,i,r=()=>!1,o=-.75){const a=t.parentElement,c=()=>a.hasAttribute("data-rowing")||a.hasAttribute("data-riding"),l=()=>a.hasAttribute("data-hand"),u=new tt;u.name="Sun run";const f=new Cn({color:16755991}),h=new Cn({color:16776160}),m=new Cn({color:16772785,transparent:!0,opacity:.48,depthWrite:!1}),x=new Cn({color:16762698,transparent:!0,opacity:.26,depthWrite:!1}),b=new Co(1,.055,8,56),g=new Co(.97,.019,6,56),p=new Co(1,.108,6,56),S=new Za(1),_=new tt;_.add(new ut(b,f),new ut(g,h),new ut(p,x));const v=new ut(b,m),C=new tt;for(const de of[!0,!1]){const We=new ut(S,h);We.scale.set(de?.105:.25,de?.32:.085,.1),C.add(We)}_.add(C);const w=new un,T=new Bi(S,h,26);T.frustumCulled=!1;const L=new Bi(S,f,9);L.frustumCulled=!1,u.add(_,v,T,L);const R=document.createElement("div");R.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);text-align:center;color:#fffdf6;font:550 14px/1.3 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none;text-shadow:0 1px 4px #241d1370;white-space:nowrap";const A=document.createElement("div");A.style.cssText="display:inline-flex;gap:14px;padding:8px 16px;align-items:center;border-radius:22px;background:#17150f9e;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px #ffffff22";const z=document.createElement("span"),N=document.createElement("span");z.style.color="#ffe095",A.append(z,N);const k=document.createElement("div");k.style.cssText="margin-top:8px;font-size:13px;text-shadow:0 1px 5px #000,0 0 12px #0009",R.append(A,k);let H;function q(){if(!(document.hidden||!window.AudioContext))try{H??=new AudioContext,H.state==="suspended"&&H.resume().catch(()=>{})}catch{}}function X(de,We=0){if(!H||H.state!=="running")return;const $=H.currentTime+We,_e=H.createOscillator(),W=H.createGain();_e.frequency.value=329.63*2**(de/12),W.gain.setValueAtTime(1e-4,$),W.gain.exponentialRampToValueAtTime(.085,$+.009),W.gain.exponentialRampToValueAtTime(1e-4,$+.42),_e.connect(W),W.connect(H.destination),_e.onended=()=>{_e.disconnect(),W.disconnect()},_e.start($),_e.stop($+.43)}let K=sl(!0),j,oe=!1,fe=0;const he=de=>a.toggleAttribute("data-racing",de);let Ie=[],ze="idle",ue="",Me=0,Q=0,se=0,y=-10,Fe=0,I;const Xe=de=>Math.max(0,de).toFixed(2)+"s",ge={sprint:"Sun sprint",slalom:"Sun slalom",circuit:"Sun circuit"},M=new O,V=new O;function xe(de,We){const $=Ie[We-1],_e=Ie[We];de.position.copy(_e),de.position.y+=Math.max(1.1,K.radius),de.rotation.y=Math.atan2($.x-_e.x,$.z-_e.z),de.scale.setScalar(K.radius)}function ae(){const de=Ie[Fe],We=Ie[Fe+1];xe(_,Fe+1),v.visible=Fe+1<K.count,v.visible&&xe(v,Fe+2);for(let $=0;$<L.count;$++)V.lerpVectors(de,We,($+1)/(L.count+1)),w.position.set(V.x,i(V.x,V.z)+.15,V.z),w.rotation.set(0,_.rotation.y,0),w.scale.set(.045,.06,.135),w.updateMatrix(),L.setMatrixAt($,w.matrix);L.instanceMatrix.needsUpdate=!0}function Ne(){if(!(!Ie.length||c()||l())){if(oe){const[de,We]=Ie,$=Math.atan2(de.x-We.x,de.z-We.z);n.restore({...n.snapshot(),position:de.toArray(),yaw:$,targetYaw:$,pitch:-.12,targetPitch:-.12,vx:0,vy:0,vz:0,jump:0,lift:0,stepOffset:0,bob:0,kick:0,eye:1.62,flight:!1,rideHeading:void 0})}Ee()}}function Ee(){ze="ready",Q=Fe=se=0,y=-10,_.visible=L.visible=!0,T.visible=!1,ae(),he(!1),N.style.color="white",z.textContent=ge[K.layout],N.textContent="Run through the gold ring to start",k.textContent=""}function Qe(){I?.abort(),I=void 0,u.removeFromParent(),R.remove(),he(!1),ze="idle",Ie=[],j=void 0,Fe=Q=Me=0}function re(de,We){if(j=de,K=sl(de),e.getWorldDirection(M),Ie=We??sw(K,i,r,o,n.position,M),a.append(R),se=0,!Ie.length){ze="blocked",he(!1),u.removeFromParent(),z.textContent="No clear route",N.textContent="Try fewer rings",k.textContent="";return}ue="summer.run."+JSON.stringify([K,Ie.map(W=>[W.x.toFixed(1),W.z.toFixed(1)])]);try{Me=Number(Vo.getItem(ue))||0}catch{Me=0}if(u.parent||s.add(u),Ee(),I)return;I=new AbortController;const{signal:$}=I,_e=()=>{(oe||ze!=="ready")&&Ne()};window.addEventListener("keydown",W=>{W.repeat||W.isComposing||W.ctrlKey||W.altKey||W.metaKey||W.defaultPrevented||W.target instanceof HTMLElement&&W.target.matches("textarea,input,[contenteditable=true]")||!oe&&!n.captured()||(q(),W.code==="KeyR"&&_e())},{signal:$}),window.addEventListener("summer:walk",W=>{const J=W.detail;J?.code==="KeyR"&&J.down&&_e(),J?.down&&q()},{signal:$}),window.addEventListener("summer:restart",Ne,{signal:$}),t.addEventListener("pointerdown",q,{signal:$})}function F(de){ze=de?"expired":"finished",fe=se,he(!1),_.visible=v.visible=L.visible=!1;const We=!de&&(!Me||Q<Me);if(We){Me=Q;try{Vo.setItem(ue,String(Me))}catch{}}z.textContent=de?"Time up":We?"Personal best":"Finished",N.textContent=Xe(Q),k.textContent=(Me&&!We?"Best "+Xe(Me)+" · ":"")+"R to retry",de?(X(3),X(-2,.15)):(X(12,.09),X(16,.19),X(19,.3),X(24,.46))}function D(de,We){return de.layout===We.layout&&de.count===We.count&&de.seconds===We.seconds&&de.radius===We.radius}function Z(de){return de.length&&de.every((We,$)=>{if(r(We.x,We.z))return!1;if($===0)return!0;for(let _e=.05;_e<1;_e+=.05)if(V.lerpVectors(de[$-1],We,_e),r(V.x,V.z))return!1;return!0})}function pe(){if(Ie.length)return{rules:K,route:Ie,phase:ze,index:Fe,elapsed:Q,time:se,finishedAt:fe,progress:z.textContent,guide:k.textContent}}function Ce(de,We){if(D(sl(We),de.rules)){if(!Z(de.route))return re(We);Ie!==de.route&&re(We,de.route),{phase:ze,index:Fe,elapsed:Q,time:se,finishedAt:fe}=de,ze==="running"?(he(!0),z.textContent=de.progress,ae()):(ze==="finished"||ze==="expired")&&(_.visible=v.visible=L.visible=!1,z.textContent=de.progress,N.textContent=Xe(Q),k.textContent=de.guide)}}function we(de,We,$=!1){const _e=$!==oe;if(oe=$,!We){ze!=="idle"&&Qe();return}if(j!==We){const ce=sl(We);D(ce,K)&&Z(Ie)?j=We:re(We)}se+=de;const W=l()||c()||!oe&&(n.flying()||n.swimming());if(ze==="blocked"){R.hidden=W||se>5;return}if(_e){if(oe&&!c())Ne();else if(Ee(),!oe&&!de)return}if(W){R.hidden=!0,ze==="running"&&!l()&&Ee(),he(!1);return}if((ze==="expired"||ze==="finished")&&!oe&&se-fe>5&&(Ee(),se=12),ze==="running"&&!a.hasAttribute("data-racing")&&he(!0),R.hidden=!1,ze==="running"||ze==="ready"){if(C.rotation.z=se*.84,C.position.y=.09*Eo(se*3),x.opacity=.23+.08*qf(se*4),ze==="running"){Q+=de;const ke=K.seconds-Q;if(N.textContent=Xe(K.seconds?ke:Q),N.style.color=K.seconds&&ke<3?"#ffb99b":"white",K.seconds&&ke<=0){F(!0);return}}const ce=Ie[Fe+1],De=ce.x-n.position.x,Be=ce.z-n.position.z,Je=Yf(De,Be);e.getWorldDirection(M);const Y=Math.atan2(M.x*Be-M.z*De,M.x*De+M.z*Be);ze==="ready"&&!oe&&se>9&&(Je>6||Math.abs(Y)>1)&&(R.hidden=!0),Math.abs(Y)>.78?k.textContent=Y<0?"← Turn left":"Turn right →":ze==="running"?k.textContent="Shift to sprint · R to retry":k.textContent="WASD to move · Shift to sprint"+(Me?" · Best "+Xe(Me):""),Je<=K.radius*.92&&Math.abs(n.position.y-ce.y)<1.6&&(y=se,T.position.copy(_.position),T.rotation.copy(_.rotation),X([0,2,4,7,9,12,14,16][Fe%8]),n.cast(),ze="running",he(!0),z.textContent=++Fe+" / "+K.count,N.textContent=Xe(K.seconds?K.seconds-Q:Q),Fe===K.count?F(!1):ae())}const J=se-y;if(T.visible=J<.54,T.visible){const ce=J/.54;for(let De=0;De<T.count;De++){const Be=De*Ia*2/T.count,Je=K.radius*(.8+ce*(.8+.3*Eo(De*3)));w.position.set(qf(Be)*Je,Eo(Be)*Je-ce*ce*.7,Eo(De)*ce),w.rotation.set(ce,Be,Be+ce),w.scale.set(.17,.035,.06).multiplyScalar(1-ce),w.updateMatrix(),T.setMatrixAt(De,w.matrix)}T.instanceMatrix.needsUpdate=!0}}function qe(){Qe(),H&&H.close().catch(()=>{}),T.dispose(),L.dispose();for(const de of[b,g,p,S,h,f,m,x])de.dispose()}function Ye(){return{phase:ze,gate:Fe,total:K.count,elapsed:Q,best:Me}}return{update:we,state:Ye,save:pe,resume:Ce,dispose:qe}}const Ra=new O;function Ii(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Ra.copy(e),Ra[n]=0,Ra.normalize();const l=.5*o/(o+a),u=1-Ra.angleTo(s)/c;return Math.sign(Ra[t])===1?u*l:a/(o+a)+l+l*(1-u)}class ow extends qs{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new O,c=new O,l=new O(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,m=u.length/6,x=new O,b=.5/i;for(let g=0,p=0;g<u.length;g+=3,p+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*b,c.y-=Math.sign(c.y)*b,c.z-=Math.sign(c.z)*b,c.normalize(),u[g+0]=l.x*Math.sign(a.x)+c.x*r,u[g+1]=l.y*Math.sign(a.y)+c.y*r,u[g+2]=l.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/m)){case 0:x.set(1,0,0),h[p+0]=Ii(x,c,"z","y",r,n),h[p+1]=1-Ii(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),h[p+0]=1-Ii(x,c,"z","y",r,n),h[p+1]=1-Ii(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),h[p+0]=1-Ii(x,c,"x","z",r,e),h[p+1]=Ii(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),h[p+0]=1-Ii(x,c,"x","z",r,e),h[p+1]=1-Ii(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),h[p+0]=1-Ii(x,c,"x","y",r,e),h[p+1]=1-Ii(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),h[p+0]=Ii(x,c,"x","y",r,e),h[p+1]=1-Ii(x,c,"y","x",r,t);break}}}const n0={fieldstone:2,plaster:2,planks:2,rooftiles:2.6,brick:2,metal:1,concrete:2,paving:1.96},jf=Math.PI/180;function aw([s,e,t,n,i,r,o,a,c=0],l){const u=s==="box",f=u?new ow(i,r,o,1,Math.min(.035,.08*Math.min(i,r,o))):(s==="ball"?new Xo(.5,20,12):new Oi(s==="cone"?0:.5,.5,1,24)).scale(i,r,o).toNonIndexed(),{position:h,normal:m,uv:x}=f.attributes,b=new gt(/^#[0-9a-f]{6}$/i.test(a)?a:"#ffffff"),g=new Float32Array(h.count*3),p=Math.max(1,Math.round(Math.PI*(i+o)*.5/l));for(let S=0;S<h.count;S++){let _=x.getX(S),v=x.getY(S);if(u){const w=Math.floor(S*3/h.count),T=w===0?o:i,L=w===1?o:r;_*=T/l,v*=L/l,a==="planks"&&L>T&&([_,v]=[v,-_])}else s!=="ball"&&Math.abs(m.getY(S))>.9999?(_*=i/l,v*=o/l):(_*=p,v*=r/l);x.setXY(S,_+e*.317,v+n*.413);const C=.88+.12*(h.getY(S)/r+.5);g[3*S]=b.r*C,g[3*S+1]=b.g*C,g[3*S+2]=b.b*C}return f.setAttribute("color",new mn(g,3)),f.clearGroups(),f.rotateY(c*jf).translate(e,t,n)}function cw(s){const e=new tt;e.name="prop";const t=s.slice().sort((i,r)=>i[2]-r[2]),n=Math.max(1,Math.ceil(t.length/6));for(let i=0;i<t.length;i+=n){const r=new tt;r.name="Part "+(e.children.length+1);const o=new Map;for(const a of t.slice(i,i+n)){const c=Object.hasOwn(n0,a[7])?a[7]:"paint",l=o.get(c)??[];l.push(aw(a,c==="paint"?1:n0[c])),o.set(c,l)}for(const[a,c]of o){const l=a==="paint"?new Bn({roughness:.7}):NM(a);l.vertexColors=!0;const u=new ut(c.length===1?c[0]:Nb(c),l);u.name=a,u.castShadow=u.receiveShadow=!0,r.add(u)}e.add(r)}return $f.delete(s),e}function lw(s){let e=0;const t=[];for(const[n,i,r,o,a,c,l,,u=0,f]of s){const h=r-c*.5;e=Math.max(e,Math.hypot(i,o)+Math.hypot(a,l)*.5),f!==!1&&t.push({x:i,y:r,z:o,h:c,bottom:h,a:a*.5,b:l*.5,box:n==="box",shape:n,sin:Math.sin(u*jf),cos:Math.cos(u*jf)})}return{radius:e,bodies:t}}const $f=new WeakMap;function um(s){let e=$f.get(s);return e||(e=lw(s),$f.set(s,e)),e}function uw(s){return um(s).radius}function fw(s,e,t,n,i=0,r=1.62){for(const o of um(s).bodies){const a=i+r+.1,c=i+.005;if(o.bottom>=a||o.bottom+o.h<=c)continue;let l=1;if(o.shape==="cone"&&(l-=Math.max(0,c-o.bottom)/o.h),o.shape==="ball"){const S=Math.max(0,c-o.y,o.y-a)*2/o.h;l=Math.sqrt(Math.max(0,1-S*S))}const u=e-o.x,f=t-o.z,{sin:h,cos:m}=o,x=o.a*l,b=o.b*l,g=Math.abs(u*m-f*h),p=Math.abs(u*h+f*m);if(!(g>x+n||p>b+n)){if(o.box){if(g<=x&&p<=b||Math.max(0,g-x)**2+Math.max(0,p-b)**2<n*n)return!0}else if(x===b){if(g*g+p*p<=(x+n)**2)return!0}else if((g/(x+n))**2+(p/(b+n))**2<=1)return!0}}return!1}function hw(s,e,t,n,i=-.75,r){const o=UM(),a=new Map;new O,new O,new O,new O,new O;const c=new Gx;c.camera=e;let l;const u=()=>{};window.addEventListener("summer:terrain-ready",u),s.addEventListener("childadded",u),s.addEventListener("childremoved",u);function f(g,p,S,_,v=!1){let C=1/0,w=-1/0;const T=v?12:2;for(let A=-T;A<=T;A++){const z=2.76*A/T;for(let N=-T;N<=T;N++){const k=2.15*N/T,H=t(g+_*z+S*k,p-S*z+_*k);C=Math.min(C,H),w=Math.max(w,H)}}const L=t(g+3.14*S,p+3.14*_),R=Math.max(L,w-.2);return{lo:C,hi:w,entry:L,base:R}}function h(g,p,S=p){}function m(g){g.removeFromParent(),g.traverse(p=>{if(p instanceof ut){p.geometry.dispose();for(const S of[p.material].flat())S.dispose()}})}function x(g,p,S,_){if(g!=="bridge"&&g!=="house"&&g!=="tower")return{y:g==="water"||g==="boat"?i:t(p,S),depth:0,drop:0};const v=Math.sin(_),C=Math.cos(_),{lo:w,hi:T,base:L,entry:R}=f(p,S,v,C,!0);let A=L,z=w;if(g==="bridge"){const N=[-5,5].map(k=>t(p+k*v,S+k*C));A=Math.max(i+.06,...N.map(k=>k-.11)),z=Math.min(...N);for(const k of[-1.48,1.48])for(const H of[-5.39,-4.61,4.61,5.39])z=Math.min(z,t(p+k*C+H*v,S-k*v+H*C))}else g==="tower"&&(A=Math.max(t(p,S),T-.5));return{y:A,depth:A-z,drop:L-R}}function b(g=[],p=!0){if(!Array.isArray(g))return;const S=new Set;for(const v of g){if(!(v?.kind==="prop"?Array.isArray(v.pieces)&&v.pieces.length&&v.pieces.every(w=>Array.isArray(w)&&["box","ball","cylinder","cone"].includes(w[0])&&w.length>=8&&w.slice(1,7).every(Number.isFinite)&&Math.min(w[4],w[5],w[6])>0&&typeof w[7]=="string"&&Number.isFinite(w[8]??0)):["house","tower","bridge"].includes(v?.kind))||!v.id||S.has(v.id)||![v.x,v.z,v.yaw??0].every(Number.isFinite))throw new Error("Incomplete build in level. Kept the current world.");S.add(v.id)}const _=new Set(a.keys());for(const v of g){_.delete(v.id);const C=JSON.stringify(v),w=a.get(v.id);if(w?.key===C)continue;const T=JSON.stringify([v.kind,v.x,v.z,v.yaw,v.color,v.pieces,v.anchor]);if(w?.structure===T){ZM(w.group,v.style,v.finishes),Object.assign(w.group.userData,{style:v.style,finishes:v.finishes}),p&&n.build(w.group),w.key=C;continue}const{x:L,z:R}=v,A=v.yaw??0,z=v.kind==="prop"?v.pieces:void 0,{y:N,depth:k,drop:H}=x(z&&v.anchor==="water"?"water":v.kind,L,R,A),q=z?cw(z):JM(v.kind,v.color,v.style,v.finishes,k,H);q.userData.summerPart=v.kind,q.userData.summerLevelId=v.id,Object.assign(q.userData,{style:v.style,finishes:v.finishes,stepDrop:H}),z&&(q.userData.pieces=z,q.userData.radius=Math.max(.6,uw(z)+.28)),q.position.set(L,N,R),q.rotation.y=A,w&&m(w.group),s.add(q),a.set(v.id,{key:C,structure:T,group:q}),p&&n.build(q)}for(const v of _)m(a.get(v).group),a.delete(v)}return{sync:b,look:h,foundation:x,target:()=>l,baseHeight:(g,p,S,_=0)=>x(g,p,S,_).y,ids:()=>[...a.keys()],object:g=>a.get(g)?.group,floor(g,p,S){let _;for(const{group:v}of a.values()){const C=g-v.position.x,w=p-v.position.z;if(C*C+w*w>36)continue;const T=Math.sin(v.rotation.y),L=Math.cos(v.rotation.y),R=S===void 0?void 0:S-v.position.y,A=KM(v.name,C*L-w*T,C*T+w*L,v.userData.stepDrop,R);A!==void 0&&(_=Math.max(_??-1/0,v.position.y+A))}return _},update(g){let p=!1;for(const{group:S}of a.values())jM(S,e.position,g)&&(p=!0);return p},blocks(g,p,S,_){for(const{group:v}of a.values()){const C=g-v.position.x,w=p-v.position.z;if(C*C+w*w>(v.userData.radius??6)**2)continue;const T=Math.sin(v.rotation.y),L=Math.cos(v.rotation.y),R=S===void 0?void 0:S-v.position.y;if(v.userData.pieces){if(fw(v.userData.pieces,C*L-w*T,C*T+w*L,.28,R,_))return!0}else if($M(v.name,C*L-w*T,C*T+w*L,.28,v,R,_))return!0}return!1},dispose(){o(),window.removeEventListener("summer:terrain-ready",u),s.removeEventListener("childadded",u),s.removeEventListener("childremoved",u);for(const{group:g}of a.values())m(g)}}}const dw=!1,pw=!1,mw="day",gw=[],xw={rings:dw,swing:pw,mood:mw,builds:gw};document.documentElement.dataset.summerSketch="true";const{view:bn,part:ni,commit:i0,current:s0}=Db(),{scene:$n,renderer:yo,canvas:rr,camera:li}=bn,rl=ni("sound",ew,rr.parentElement),_o="levels/main.level.json",r0=gM,o0=void 0;if(r0!==null){let s=function(o,a){t.setMode(a&&!1),t.update(o),rl.update(a,!0),n.update(bn.time+=o,o,a||!n.building())},e=function(o){if(!s0())return;bn.frame=requestAnimationFrame(e);const a=i.getMode()==="play",c=Math.min(.06,(o-r)/1e3);r=o,a||s(c,!1),i.tick(c,l=>s(l,a))};const t=ni("game",yM,r0,bn),n=ni("gameCompanion",t0,$n,li,void 0,void 0,!1);bn.ground=()=>0,bn.collisions=()=>!1,yo.shadowMap.enabled=yo.shadowMap.autoUpdate=!0;const i=i0(void 0,{activeScene:_o,getState:()=>({game:t.state(),eye:li.position.toArray(),direction:li.getWorldDirection(new O).toArray()}),setMode(o){o==="play"&&t.testing()?t.restart():t.setMode(o==="play"),rl.update(o==="play",!0)},loadScene(){}},n.build,s);let r=performance.now();e(r)}else{let s=function(){return{player:h.snapshot(),boat:c.snapshot(),rowing:l.snapshot(),relay:x.save(),race:m.save()}},e=function(T){c.restore(T.boat),l.restore(T.rowing);const L=T.relay&&!p.swing?T.relay.home:T.player;h.restore({...L,keys:[],playing:!1,nativeCapture:bn.nativeCapture}),p.swing&&T.relay&&x.resume(T.relay),!p.swing&&p.rings&&T.race&&m.resume(T.race,p.rings)},t=function(T,L){const R=bn.time+=T;h.update(T,L,c.control),x.update(T,L,p.swing),f.update(T)&&(yo.shadowMap.needsUpdate=!0),f.look(R,L||h.captured()||h.walking(),h.captured()),g.update(L),rl.update(L),m.update(T,!p.swing&&p.rings,L),i.update(R),o.update(R),u.update(R,T,L),c.update(R,L),l.update(R,T,L,h.position,p.rowing),b.update(L,p.mood),r.update(li.position),a.update(R);const A=new Set(p.builds?.map(H=>H.id)??[]),z=new Set([]);if(o0?.previousLevel!==p.activeScene||!A.equals(z)||o0?.irrigationCached===!1){p.irrigation={};for(const H of p.builds??[])if(H.kind==="plot"&&H.x!==void 0&&H.z!==void 0){const X=Math.hypot(H.x,H.z)<30&&Math.abs((H.y??0)-S)<5;p.irrigation[H.id]=X;const K=f.object(H.id);K&&(K.traverse(j=>{j.userData&&j.userData.waterDrop&&(j.userData.waterDrop.visible=X),j.userData&&j.userData.glowMat&&(j.material.opacity=X?1:.7,j.material.needsUpdate=!0)}),H.watered=X)}}},n=function(T){if(!s0())return;bn.frame=requestAnimationFrame(n);const L=v.getMode()==="play";if(!L&&!h.captured()&&!h.walking()&&T>w&&T-w<32.333333333333336)return;const R=Math.min(.06,(T-w)/1e3);w=T,L||t(R,!1),v.tick(R,A=>t(A,!0))};bn.parts.has("game")&&(li.copy(new Xn(68,li.aspect,.08,1200),!1),$n.background=$n.environment=$n.fog=null);const i=ni("mountains",AM,$n),r=ni("valley",bM,$n,yo),o=ni("grass",BM,$n,r.ground),a=ni("water",RM,$n,yo,li),c=ni("boat",kM,$n,a.level,rr.parentElement,r.ground,bn.blocks),l=ni("rowingChallenge",LM,$n,rr.parentElement,a.level,c),u=ni("summer",t0,$n,li,r.ground,r.avoidance),f=ni("site",hw,$n,li,r.ground,u,a.level,r.clearSite);bn.ground=(T,L,R)=>f.floor(T,L,R)??r.ground(T,L);const h=ni("player",nw,$n,li,rr,bn.support,bn.blocks,a.level),m=ni("pulse",rw,$n,li,rr,h,bn.support,bn.blocks,a.level),x=ni("swing",qM,$n,li,rr,h),b=ni("direction",GM,$n,rr),g=ni("hand",QM,$n,li,rr,f,bn.place,bn.finish);let p=xw;const S=-.75;f.sync(p.builds,!1),p.irrigation=p.irrigation??{};let _;bn.bridge?.getMode()==="play"&&(_=s());const v=i0(h,{activeScene:_o,getState:()=>({swimming:h.swimming(),underwater:h.underwater(),flying:h.flying(),swing:x.state(),mood:b.state(),rowing:l.state(),race:m.state(),player:h.position.toArray(),boat:c.state(),rings:p.rings,builds:f.ids(),eye:li.position.toArray(),direction:li.getWorldDirection(new O).toArray(),target:f.target()}),setMode(T){const L=T==="play";rl.update(L),g.update(L),L&&(_&&(m.update(0,!p.swing&&p.rings,!1),x.update(0,!1,p.swing)),_??=s(),c.reset(),l.reset(),h.reset()),m.update(0,!p.swing&&p.rings,L),x.update(0,L,p.swing),L||(h.update(0,!1),_&&(e(_),_=void 0),f.look(bn.time,!1))},loadScene:C},u.build,t);window.addEventListener("summer:water-plot",T=>{const L=p.builds?.filter(R=>R.kind==="plot")??[];for(const R of L){p.irrigation||(p.irrigation={}),p.irrigation[R.id]=!0;const A=f.object(R.id);A&&A.traverse(z=>{z instanceof ut&&(z.userData&&z.userData.glowMat&&(z.userData.glowMat.opacity=1),z.material&&(z.material.needsUpdate=!0))})}});async function C(T){const L=++bn.levelVersion;if(T.replace(/^\.\//,"")!==_o)throw new Error("Unknown level "+T);const R=await fetch("./"+_o,{cache:"no-store"});if(!R.ok)throw new Error("Cannot load "+_o);const A=await R.json();if(L===bn.levelVersion){if(!Array.isArray(A?.builds))throw new Error("Incomplete level. Kept the current world.");if(bn.options.loadScene!==C)return bn.options.loadScene?.(_o);f.sync(A.builds),yo.shadowMap.needsUpdate=!0,p=A}}let w=performance.now();n(w)}document.querySelector("#summer-loader")?.remove();const vw=document.getElementById("loader-overlay"),yw=document.getElementById("loader-percent");document.getElementById("loader-subtext");const _w=document.getElementById("loader-progress-fill");setTimeout(()=>{vw.classList.add("is-hidden")},1e3);let Ca=0;const bw=setInterval(()=>{Ca+=Math.random()*15,Ca>=95&&(Ca=95,clearInterval(bw)),yw.textContent=Math.round(Ca)+"%",_w.style.width=Ca+"%"},200);
