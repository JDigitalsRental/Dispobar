"use strict";(()=>{var C2=Object.create;var Vm=Object.defineProperty;var L2=Object.getOwnPropertyDescriptor;var T2=Object.getOwnPropertyNames;var E2=Object.getPrototypeOf,A2=Object.prototype.hasOwnProperty;var Gd=(t,e)=>()=>(t&&(e=t(t=0)),e);var xn=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports),k2=(t,e)=>{for(var a in e)Vm(t,a,{get:e[a],enumerable:!0})},R2=(t,e,a,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of T2(e))!A2.call(t,r)&&r!==a&&Vm(t,r,{get:()=>e[r],enumerable:!(n=L2(e,r))||n.enumerable});return t};var ze=(t,e,a)=>(a=t!=null?C2(E2(t)):{},R2(e||!t||!t.__esModule?Vm(a,"default",{value:t,enumerable:!0}):a,t));var vb=xn(ue=>{"use strict";/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fm=Symbol.for("react.transitional.element"),D2=Symbol.for("react.portal"),P2=Symbol.for("react.fragment"),N2=Symbol.for("react.strict_mode"),M2=Symbol.for("react.profiler"),O2=Symbol.for("react.consumer"),V2=Symbol.for("react.context"),B2=Symbol.for("react.forward_ref"),U2=Symbol.for("react.suspense"),F2=Symbol.for("react.memo"),fb=Symbol.for("react.lazy"),z2=Symbol.for("react.activity"),lb=Symbol.iterator;function q2(t){return t===null||typeof t!="object"?null:(t=lb&&t[lb]||t["@@iterator"],typeof t=="function"?t:null)}var hb={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},pb=Object.assign,mb={};function Js(t,e,a){this.props=t,this.context=e,this.refs=mb,this.updater=a||hb}Js.prototype.isReactComponent={};Js.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Js.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function gb(){}gb.prototype=Js.prototype;function zm(t,e,a){this.props=t,this.context=e,this.refs=mb,this.updater=a||hb}var qm=zm.prototype=new gb;qm.constructor=zm;pb(qm,Js.prototype);qm.isPureReactComponent=!0;var ub=Array.isArray;function Um(){}var qe={H:null,A:null,T:null,S:null},yb=Object.prototype.hasOwnProperty;function Hm(t,e,a){var n=a.ref;return{$$typeof:Fm,type:t,key:e,ref:n!==void 0?n:null,props:a}}function H2(t,e){return Hm(t.type,e,t.props)}function Gm(t){return typeof t=="object"&&t!==null&&t.$$typeof===Fm}function G2(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var cb=/\/+/g;function Bm(t,e){return typeof t=="object"&&t!==null&&t.key!=null?G2(""+t.key):e.toString(36)}function j2(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(Um,Um):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Zs(t,e,a,n,r){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var s=!1;if(t===null)s=!0;else switch(i){case"bigint":case"string":case"number":s=!0;break;case"object":switch(t.$$typeof){case Fm:case D2:s=!0;break;case fb:return s=t._init,Zs(s(t._payload),e,a,n,r)}}if(s)return r=r(t),s=n===""?"."+Bm(t,0):n,ub(r)?(a="",s!=null&&(a=s.replace(cb,"$&/")+"/"),Zs(r,e,a,"",function(c){return c})):r!=null&&(Gm(r)&&(r=H2(r,a+(r.key==null||t&&t.key===r.key?"":(""+r.key).replace(cb,"$&/")+"/")+s)),e.push(r)),1;s=0;var l=n===""?".":n+":";if(ub(t))for(var u=0;u<t.length;u++)n=t[u],i=l+Bm(n,u),s+=Zs(n,e,a,i,r);else if(u=q2(t),typeof u=="function")for(t=u.call(t),u=0;!(n=t.next()).done;)n=n.value,i=l+Bm(n,u++),s+=Zs(n,e,a,i,r);else if(i==="object"){if(typeof t.then=="function")return Zs(j2(t),e,a,n,r);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return s}function jd(t,e,a){if(t==null)return t;var n=[],r=0;return Zs(t,n,"","",function(i){return e.call(a,i,r++)}),n}function K2(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(a){(t._status===0||t._status===-1)&&(t._status=1,t._result=a)},function(a){(t._status===0||t._status===-1)&&(t._status=2,t._result=a)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var db=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},W2={map:jd,forEach:function(t,e,a){jd(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return jd(t,function(){e++}),e},toArray:function(t){return jd(t,function(e){return e})||[]},only:function(t){if(!Gm(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ue.Activity=z2;ue.Children=W2;ue.Component=Js;ue.Fragment=P2;ue.Profiler=M2;ue.PureComponent=zm;ue.StrictMode=N2;ue.Suspense=U2;ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=qe;ue.__COMPILER_RUNTIME={__proto__:null,c:function(t){return qe.H.useMemoCache(t)}};ue.cache=function(t){return function(){return t.apply(null,arguments)}};ue.cacheSignal=function(){return null};ue.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var n=pb({},t.props),r=t.key;if(e!=null)for(i in e.key!==void 0&&(r=""+e.key),e)!yb.call(e,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&e.ref===void 0||(n[i]=e[i]);var i=arguments.length-2;if(i===1)n.children=a;else if(1<i){for(var s=Array(i),l=0;l<i;l++)s[l]=arguments[l+2];n.children=s}return Hm(t.type,r,n)};ue.createContext=function(t){return t={$$typeof:V2,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:O2,_context:t},t};ue.createElement=function(t,e,a){var n,r={},i=null;if(e!=null)for(n in e.key!==void 0&&(i=""+e.key),e)yb.call(e,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(r[n]=e[n]);var s=arguments.length-2;if(s===1)r.children=a;else if(1<s){for(var l=Array(s),u=0;u<s;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(n in s=t.defaultProps,s)r[n]===void 0&&(r[n]=s[n]);return Hm(t,i,r)};ue.createRef=function(){return{current:null}};ue.forwardRef=function(t){return{$$typeof:B2,render:t}};ue.isValidElement=Gm;ue.lazy=function(t){return{$$typeof:fb,_payload:{_status:-1,_result:t},_init:K2}};ue.memo=function(t,e){return{$$typeof:F2,type:t,compare:e===void 0?null:e}};ue.startTransition=function(t){var e=qe.T,a={};qe.T=a;try{var n=t(),r=qe.S;r!==null&&r(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(Um,db)}catch(i){db(i)}finally{e!==null&&a.types!==null&&(e.types=a.types),qe.T=e}};ue.unstable_useCacheRefresh=function(){return qe.H.useCacheRefresh()};ue.use=function(t){return qe.H.use(t)};ue.useActionState=function(t,e,a){return qe.H.useActionState(t,e,a)};ue.useCallback=function(t,e){return qe.H.useCallback(t,e)};ue.useContext=function(t){return qe.H.useContext(t)};ue.useDebugValue=function(){};ue.useDeferredValue=function(t,e){return qe.H.useDeferredValue(t,e)};ue.useEffect=function(t,e){return qe.H.useEffect(t,e)};ue.useEffectEvent=function(t){return qe.H.useEffectEvent(t)};ue.useId=function(){return qe.H.useId()};ue.useImperativeHandle=function(t,e,a){return qe.H.useImperativeHandle(t,e,a)};ue.useInsertionEffect=function(t,e){return qe.H.useInsertionEffect(t,e)};ue.useLayoutEffect=function(t,e){return qe.H.useLayoutEffect(t,e)};ue.useMemo=function(t,e){return qe.H.useMemo(t,e)};ue.useOptimistic=function(t,e){return qe.H.useOptimistic(t,e)};ue.useReducer=function(t,e,a){return qe.H.useReducer(t,e,a)};ue.useRef=function(t){return qe.H.useRef(t)};ue.useState=function(t){return qe.H.useState(t)};ue.useSyncExternalStore=function(t,e,a){return qe.H.useSyncExternalStore(t,e,a)};ue.useTransition=function(){return qe.H.useTransition()};ue.version="19.2.6"});var ya=xn((C6,Ib)=>{"use strict";Ib.exports=vb()});var Ab=xn(Xe=>{"use strict";/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function Xm(t,e){var a=t.length;t.push(e);e:for(;0<a;){var n=a-1>>>1,r=t[n];if(0<Kd(r,e))t[n]=e,t[a]=r,a=n;else break e}}function bn(t){return t.length===0?null:t[0]}function Xd(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;e:for(var n=0,r=t.length,i=r>>>1;n<i;){var s=2*(n+1)-1,l=t[s],u=s+1,c=t[u];if(0>Kd(l,a))u<r&&0>Kd(c,l)?(t[n]=c,t[u]=a,n=u):(t[n]=l,t[s]=a,n=s);else if(u<r&&0>Kd(c,a))t[n]=c,t[u]=a,n=u;else break e}}return e}function Kd(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}Xe.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(xb=performance,Xe.unstable_now=function(){return xb.now()}):(jm=Date,bb=jm.now(),Xe.unstable_now=function(){return jm.now()-bb});var xb,jm,bb,Wn=[],Fr=[],X2=1,Va=null,Wt=3,Qm=!1,Zl=!1,Jl=!1,Ym=!1,_b=typeof setTimeout=="function"?setTimeout:null,Cb=typeof clearTimeout=="function"?clearTimeout:null,wb=typeof setImmediate<"u"?setImmediate:null;function Wd(t){for(var e=bn(Fr);e!==null;){if(e.callback===null)Xd(Fr);else if(e.startTime<=t)Xd(Fr),e.sortIndex=e.expirationTime,Xm(Wn,e);else break;e=bn(Fr)}}function Zm(t){if(Jl=!1,Wd(t),!Zl)if(bn(Wn)!==null)Zl=!0,eo||(eo=!0,$s());else{var e=bn(Fr);e!==null&&Jm(Zm,e.startTime-t)}}var eo=!1,$l=-1,Lb=5,Tb=-1;function Eb(){return Ym?!0:!(Xe.unstable_now()-Tb<Lb)}function Km(){if(Ym=!1,eo){var t=Xe.unstable_now();Tb=t;var e=!0;try{e:{Zl=!1,Jl&&(Jl=!1,Cb($l),$l=-1),Qm=!0;var a=Wt;try{t:{for(Wd(t),Va=bn(Wn);Va!==null&&!(Va.expirationTime>t&&Eb());){var n=Va.callback;if(typeof n=="function"){Va.callback=null,Wt=Va.priorityLevel;var r=n(Va.expirationTime<=t);if(t=Xe.unstable_now(),typeof r=="function"){Va.callback=r,Wd(t),e=!0;break t}Va===bn(Wn)&&Xd(Wn),Wd(t)}else Xd(Wn);Va=bn(Wn)}if(Va!==null)e=!0;else{var i=bn(Fr);i!==null&&Jm(Zm,i.startTime-t),e=!1}}break e}finally{Va=null,Wt=a,Qm=!1}e=void 0}}finally{e?$s():eo=!1}}}var $s;typeof wb=="function"?$s=function(){wb(Km)}:typeof MessageChannel<"u"?(Wm=new MessageChannel,Sb=Wm.port2,Wm.port1.onmessage=Km,$s=function(){Sb.postMessage(null)}):$s=function(){_b(Km,0)};var Wm,Sb;function Jm(t,e){$l=_b(function(){t(Xe.unstable_now())},e)}Xe.unstable_IdlePriority=5;Xe.unstable_ImmediatePriority=1;Xe.unstable_LowPriority=4;Xe.unstable_NormalPriority=3;Xe.unstable_Profiling=null;Xe.unstable_UserBlockingPriority=2;Xe.unstable_cancelCallback=function(t){t.callback=null};Xe.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Lb=0<t?Math.floor(1e3/t):5};Xe.unstable_getCurrentPriorityLevel=function(){return Wt};Xe.unstable_next=function(t){switch(Wt){case 1:case 2:case 3:var e=3;break;default:e=Wt}var a=Wt;Wt=e;try{return t()}finally{Wt=a}};Xe.unstable_requestPaint=function(){Ym=!0};Xe.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=Wt;Wt=t;try{return e()}finally{Wt=a}};Xe.unstable_scheduleCallback=function(t,e,a){var n=Xe.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,t){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=a+r,t={id:X2++,callback:e,priorityLevel:t,startTime:a,expirationTime:r,sortIndex:-1},a>n?(t.sortIndex=a,Xm(Fr,t),bn(Wn)===null&&t===bn(Fr)&&(Jl?(Cb($l),$l=-1):Jl=!0,Jm(Zm,a-n))):(t.sortIndex=r,Xm(Wn,t),Zl||Qm||(Zl=!0,eo||(eo=!0,$s()))),t};Xe.unstable_shouldYield=Eb;Xe.unstable_wrapCallback=function(t){var e=Wt;return function(){var a=Wt;Wt=e;try{return t.apply(this,arguments)}finally{Wt=a}}}});var Rb=xn((T6,kb)=>{"use strict";kb.exports=Ab()});var Pb=xn(na=>{"use strict";/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Q2=ya();function Db(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function zr(){}var aa={d:{f:zr,r:function(){throw Error(Db(522))},D:zr,C:zr,L:zr,m:zr,X:zr,S:zr,M:zr},p:0,findDOMNode:null},Y2=Symbol.for("react.portal");function Z2(t,e,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Y2,key:n==null?null:""+n,children:t,containerInfo:e,implementation:a}}var eu=Q2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Qd(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}na.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=aa;na.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(Db(299));return Z2(t,e,null,a)};na.flushSync=function(t){var e=eu.T,a=aa.p;try{if(eu.T=null,aa.p=2,t)return t()}finally{eu.T=e,aa.p=a,aa.d.f()}};na.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,aa.d.C(t,e))};na.prefetchDNS=function(t){typeof t=="string"&&aa.d.D(t)};na.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,n=Qd(a,e.crossOrigin),r=typeof e.integrity=="string"?e.integrity:void 0,i=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?aa.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:n,integrity:r,fetchPriority:i}):a==="script"&&aa.d.X(t,{crossOrigin:n,integrity:r,fetchPriority:i,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};na.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=Qd(e.as,e.crossOrigin);aa.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&aa.d.M(t)};na.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,n=Qd(a,e.crossOrigin);aa.d.L(t,a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};na.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=Qd(e.as,e.crossOrigin);aa.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else aa.d.m(t)};na.requestFormReset=function(t){aa.d.r(t)};na.unstable_batchedUpdates=function(t,e){return t(e)};na.useFormState=function(t,e,a){return eu.H.useFormState(t,e,a)};na.useFormStatus=function(){return eu.H.useHostTransitionStatus()};na.version="19.2.6"});var Ob=xn((A6,Mb)=>{"use strict";function Nb(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Nb)}catch(t){console.error(t)}}Nb(),Mb.exports=Pb()});var XC=xn(bh=>{"use strict";/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wt=Rb(),lS=ya(),J2=Ob();function U(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function uS(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Fu(t){var e=t,a=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(a=e.return),t=e.return;while(t)}return e.tag===3?a:null}function cS(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function dS(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Vb(t){if(Fu(t)!==t)throw Error(U(188))}function $2(t){var e=t.alternate;if(!e){if(e=Fu(t),e===null)throw Error(U(188));return e!==t?null:t}for(var a=t,n=e;;){var r=a.return;if(r===null)break;var i=r.alternate;if(i===null){if(n=r.return,n!==null){a=n;continue}break}if(r.child===i.child){for(i=r.child;i;){if(i===a)return Vb(r),t;if(i===n)return Vb(r),e;i=i.sibling}throw Error(U(188))}if(a.return!==n.return)a=r,n=i;else{for(var s=!1,l=r.child;l;){if(l===a){s=!0,a=r,n=i;break}if(l===n){s=!0,n=r,a=i;break}l=l.sibling}if(!s){for(l=i.child;l;){if(l===a){s=!0,a=i,n=r;break}if(l===n){s=!0,n=i,a=r;break}l=l.sibling}if(!s)throw Error(U(189))}}if(a.alternate!==n)throw Error(U(190))}if(a.tag!==3)throw Error(U(188));return a.stateNode.current===a?t:e}function fS(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=fS(t),e!==null)return e;t=t.sibling}return null}var je=Object.assign,eR=Symbol.for("react.element"),Yd=Symbol.for("react.transitional.element"),lu=Symbol.for("react.portal"),so=Symbol.for("react.fragment"),hS=Symbol.for("react.strict_mode"),Dg=Symbol.for("react.profiler"),pS=Symbol.for("react.consumer"),tr=Symbol.for("react.context"),Ty=Symbol.for("react.forward_ref"),Pg=Symbol.for("react.suspense"),Ng=Symbol.for("react.suspense_list"),Ey=Symbol.for("react.memo"),qr=Symbol.for("react.lazy"),Mg=Symbol.for("react.activity"),tR=Symbol.for("react.memo_cache_sentinel"),Bb=Symbol.iterator;function tu(t){return t===null||typeof t!="object"?null:(t=Bb&&t[Bb]||t["@@iterator"],typeof t=="function"?t:null)}var aR=Symbol.for("react.client.reference");function Og(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===aR?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case so:return"Fragment";case Dg:return"Profiler";case hS:return"StrictMode";case Pg:return"Suspense";case Ng:return"SuspenseList";case Mg:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case lu:return"Portal";case tr:return t.displayName||"Context";case pS:return(t._context.displayName||"Context")+".Consumer";case Ty:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Ey:return e=t.displayName||null,e!==null?e:Og(t.type)||"Memo";case qr:e=t._payload,t=t._init;try{return Og(t(e))}catch{}}return null}var uu=Array.isArray,se=lS.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ee=J2.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$i={pending:!1,data:null,method:null,action:null},Vg=[],oo=-1;function Ln(t){return{current:t}}function kt(t){0>oo||(t.current=Vg[oo],Vg[oo]=null,oo--)}function Be(t,e){oo++,Vg[oo]=t.current,t.current=e}var Cn=Ln(null),Lu=Ln(null),$r=Ln(null),kf=Ln(null);function Rf(t,e){switch(Be($r,e),Be(Lu,t),Be(Cn,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?jw(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=jw(e),t=NC(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}kt(Cn),Be(Cn,t)}function Lo(){kt(Cn),kt(Lu),kt($r)}function Bg(t){t.memoizedState!==null&&Be(kf,t);var e=Cn.current,a=NC(e,t.type);e!==a&&(Be(Lu,t),Be(Cn,a))}function Df(t){Lu.current===t&&(kt(Cn),kt(Lu)),kf.current===t&&(kt(kf),Vu._currentValue=$i)}var $m,Ub;function Qi(t){if($m===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);$m=e&&e[1]||"",Ub=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+$m+t+Ub}var eg=!1;function tg(t,e){if(!t||eg)return"";eg=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var m=function(){throw Error()};if(Object.defineProperty(m.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(m,[])}catch(g){var p=g}Reflect.construct(t,[],m)}else{try{m.call()}catch(g){p=g}t.call(m.prototype)}}else{try{throw Error()}catch(g){p=g}(m=t())&&typeof m.catch=="function"&&m.catch(function(){})}}catch(g){if(g&&p&&typeof g.stack=="string")return[g.stack,p.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=n.DetermineComponentFrameRoot(),s=i[0],l=i[1];if(s&&l){var u=s.split(`
`),c=l.split(`
`);for(r=n=0;n<u.length&&!u[n].includes("DetermineComponentFrameRoot");)n++;for(;r<c.length&&!c[r].includes("DetermineComponentFrameRoot");)r++;if(n===u.length||r===c.length)for(n=u.length-1,r=c.length-1;1<=n&&0<=r&&u[n]!==c[r];)r--;for(;1<=n&&0<=r;n--,r--)if(u[n]!==c[r]){if(n!==1||r!==1)do if(n--,r--,0>r||u[n]!==c[r]){var f=`
`+u[n].replace(" at new "," at ");return t.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",t.displayName)),f}while(1<=n&&0<=r);break}}}finally{eg=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Qi(a):""}function nR(t,e){switch(t.tag){case 26:case 27:case 5:return Qi(t.type);case 16:return Qi("Lazy");case 13:return t.child!==e&&e!==null?Qi("Suspense Fallback"):Qi("Suspense");case 19:return Qi("SuspenseList");case 0:case 15:return tg(t.type,!1);case 11:return tg(t.type.render,!1);case 1:return tg(t.type,!0);case 31:return Qi("Activity");default:return""}}function Fb(t){try{var e="",a=null;do e+=nR(t,a),a=t,t=t.return;while(t);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Ug=Object.prototype.hasOwnProperty,Ay=wt.unstable_scheduleCallback,ag=wt.unstable_cancelCallback,rR=wt.unstable_shouldYield,iR=wt.unstable_requestPaint,wa=wt.unstable_now,sR=wt.unstable_getCurrentPriorityLevel,mS=wt.unstable_ImmediatePriority,gS=wt.unstable_UserBlockingPriority,Pf=wt.unstable_NormalPriority,oR=wt.unstable_LowPriority,yS=wt.unstable_IdlePriority,lR=wt.log,uR=wt.unstable_setDisableYieldValue,zu=null,Sa=null;function Xr(t){if(typeof lR=="function"&&uR(t),Sa&&typeof Sa.setStrictMode=="function")try{Sa.setStrictMode(zu,t)}catch{}}var _a=Math.clz32?Math.clz32:fR,cR=Math.log,dR=Math.LN2;function fR(t){return t>>>=0,t===0?32:31-(cR(t)/dR|0)|0}var Zd=256,Jd=262144,$d=4194304;function Yi(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ih(t,e,a){var n=t.pendingLanes;if(n===0)return 0;var r=0,i=t.suspendedLanes,s=t.pingedLanes;t=t.warmLanes;var l=n&134217727;return l!==0?(n=l&~i,n!==0?r=Yi(n):(s&=l,s!==0?r=Yi(s):a||(a=l&~t,a!==0&&(r=Yi(a))))):(l=n&~i,l!==0?r=Yi(l):s!==0?r=Yi(s):a||(a=n&~t,a!==0&&(r=Yi(a)))),r===0?0:e!==0&&e!==r&&(e&i)===0&&(i=r&-r,a=e&-e,i>=a||i===32&&(a&4194048)!==0)?e:r}function qu(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function hR(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function vS(){var t=$d;return $d<<=1,($d&62914560)===0&&($d=4194304),t}function ng(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function Hu(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function pR(t,e,a,n,r,i){var s=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var l=t.entanglements,u=t.expirationTimes,c=t.hiddenUpdates;for(a=s&~a;0<a;){var f=31-_a(a),m=1<<f;l[f]=0,u[f]=-1;var p=c[f];if(p!==null)for(c[f]=null,f=0;f<p.length;f++){var g=p[f];g!==null&&(g.lane&=-536870913)}a&=~m}n!==0&&IS(t,n,0),i!==0&&r===0&&t.tag!==0&&(t.suspendedLanes|=i&~(s&~e))}function IS(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var n=31-_a(e);t.entangledLanes|=e,t.entanglements[n]=t.entanglements[n]|1073741824|a&261930}function xS(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var n=31-_a(a),r=1<<n;r&e|t[n]&e&&(t[n]|=e),a&=~r}}function bS(t,e){var a=e&-e;return a=(a&42)!==0?1:ky(a),(a&(t.suspendedLanes|e))!==0?0:a}function ky(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Ry(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function wS(){var t=Ee.p;return t!==0?t:(t=window.event,t===void 0?32:jC(t.type))}function zb(t,e){var a=Ee.p;try{return Ee.p=t,e()}finally{Ee.p=a}}var fi=Math.random().toString(36).slice(2),zt="__reactFiber$"+fi,da="__reactProps$"+fi,Vo="__reactContainer$"+fi,Fg="__reactEvents$"+fi,mR="__reactListeners$"+fi,gR="__reactHandles$"+fi,qb="__reactResources$"+fi,Gu="__reactMarker$"+fi;function Dy(t){delete t[zt],delete t[da],delete t[Fg],delete t[mR],delete t[gR]}function lo(t){var e=t[zt];if(e)return e;for(var a=t.parentNode;a;){if(e=a[Vo]||a[zt]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=Yw(t);t!==null;){if(a=t[zt])return a;t=Yw(t)}return e}t=a,a=t.parentNode}return null}function Bo(t){if(t=t[zt]||t[Vo]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function cu(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(U(33))}function Io(t){var e=t[qb];return e||(e=t[qb]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function At(t){t[Gu]=!0}var SS=new Set,_S={};function us(t,e){To(t,e),To(t+"Capture",e)}function To(t,e){for(_S[t]=e,t=0;t<e.length;t++)SS.add(e[t])}var yR=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Hb={},Gb={};function vR(t){return Ug.call(Gb,t)?!0:Ug.call(Hb,t)?!1:yR.test(t)?Gb[t]=!0:(Hb[t]=!0,!1)}function mf(t,e,a){if(vR(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+a)}}function ef(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+a)}}function Xn(t,e,a,n){if(n===null)t.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,""+n)}}function Ua(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function CS(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function IR(t,e,a){var n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,i=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(s){a=""+s,i.call(this,s)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(s){a=""+s},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function zg(t){if(!t._valueTracker){var e=CS(t)?"checked":"value";t._valueTracker=IR(t,e,""+t[e])}}function LS(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),n="";return t&&(n=CS(t)?t.checked?"true":"false":t.value),t=n,t!==a?(e.setValue(t),!0):!1}function Nf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var xR=/[\n"\\]/g;function qa(t){return t.replace(xR,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function qg(t,e,a,n,r,i,s,l){t.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?t.type=s:t.removeAttribute("type"),e!=null?s==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Ua(e)):t.value!==""+Ua(e)&&(t.value=""+Ua(e)):s!=="submit"&&s!=="reset"||t.removeAttribute("value"),e!=null?Hg(t,s,Ua(e)):a!=null?Hg(t,s,Ua(a)):n!=null&&t.removeAttribute("value"),r==null&&i!=null&&(t.defaultChecked=!!i),r!=null&&(t.checked=r&&typeof r!="function"&&typeof r!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?t.name=""+Ua(l):t.removeAttribute("name")}function TS(t,e,a,n,r,i,s,l){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(t.type=i),e!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||e!=null)){zg(t);return}a=a!=null?""+Ua(a):"",e=e!=null?""+Ua(e):a,l||e===t.value||(t.value=e),t.defaultValue=e}n=n??r,n=typeof n!="function"&&typeof n!="symbol"&&!!n,t.checked=l?t.checked:!!n,t.defaultChecked=!!n,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.name=s),zg(t)}function Hg(t,e,a){e==="number"&&Nf(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function xo(t,e,a,n){if(t=t.options,e){e={};for(var r=0;r<a.length;r++)e["$"+a[r]]=!0;for(a=0;a<t.length;a++)r=e.hasOwnProperty("$"+t[a].value),t[a].selected!==r&&(t[a].selected=r),r&&n&&(t[a].defaultSelected=!0)}else{for(a=""+Ua(a),e=null,r=0;r<t.length;r++){if(t[r].value===a){t[r].selected=!0,n&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function ES(t,e,a){if(e!=null&&(e=""+Ua(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+Ua(a):""}function AS(t,e,a,n){if(e==null){if(n!=null){if(a!=null)throw Error(U(92));if(uu(n)){if(1<n.length)throw Error(U(93));n=n[0]}a=n}a==null&&(a=""),e=a}a=Ua(e),t.defaultValue=a,n=t.textContent,n===a&&n!==""&&n!==null&&(t.value=n),zg(t)}function Eo(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var bR=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function jb(t,e,a){var n=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":n?t.setProperty(e,a):typeof a!="number"||a===0||bR.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function kS(t,e,a){if(e!=null&&typeof e!="object")throw Error(U(62));if(t=t.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="");for(var r in e)n=e[r],e.hasOwnProperty(r)&&a[r]!==n&&jb(t,r,n)}else for(var i in e)e.hasOwnProperty(i)&&jb(t,i,e[i])}function Py(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wR=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),SR=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function gf(t){return SR.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ar(){}var Gg=null;function Ny(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var uo=null,bo=null;function Kb(t){var e=Bo(t);if(e&&(t=e.stateNode)){var a=t[da]||null;e:switch(t=e.stateNode,e.type){case"input":if(qg(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+qa(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var n=a[e];if(n!==t&&n.form===t.form){var r=n[da]||null;if(!r)throw Error(U(90));qg(n,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(e=0;e<a.length;e++)n=a[e],n.form===t.form&&LS(n)}break e;case"textarea":ES(t,a.value,a.defaultValue);break e;case"select":e=a.value,e!=null&&xo(t,!!a.multiple,e,!1)}}}var rg=!1;function RS(t,e,a){if(rg)return t(e,a);rg=!0;try{var n=t(e);return n}finally{if(rg=!1,(uo!==null||bo!==null)&&(yh(),uo&&(e=uo,t=bo,bo=uo=null,Kb(e),t)))for(e=0;e<t.length;e++)Kb(t[e])}}function Tu(t,e){var a=t.stateNode;if(a===null)return null;var n=a[da]||null;if(n===null)return null;a=n[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(t=t.type,n=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!n;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(U(231,e,typeof a));return a}var or=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),jg=!1;if(or)try{to={},Object.defineProperty(to,"passive",{get:function(){jg=!0}}),window.addEventListener("test",to,to),window.removeEventListener("test",to,to)}catch{jg=!1}var to,Qr=null,My=null,yf=null;function DS(){if(yf)return yf;var t,e=My,a=e.length,n,r="value"in Qr?Qr.value:Qr.textContent,i=r.length;for(t=0;t<a&&e[t]===r[t];t++);var s=a-t;for(n=1;n<=s&&e[a-n]===r[i-n];n++);return yf=r.slice(t,1<n?1-n:void 0)}function vf(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function tf(){return!0}function Wb(){return!1}function fa(t){function e(a,n,r,i,s){this._reactName=a,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var l in t)t.hasOwnProperty(l)&&(a=t[l],this[l]=a?a(i):i[l]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?tf:Wb,this.isPropagationStopped=Wb,this}return je(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=tf)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=tf)},persist:function(){},isPersistent:tf}),e}var cs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},sh=fa(cs),ju=je({},cs,{view:0,detail:0}),_R=fa(ju),ig,sg,au,oh=je({},ju,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Oy,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==au&&(au&&t.type==="mousemove"?(ig=t.screenX-au.screenX,sg=t.screenY-au.screenY):sg=ig=0,au=t),ig)},movementY:function(t){return"movementY"in t?t.movementY:sg}}),Xb=fa(oh),CR=je({},oh,{dataTransfer:0}),LR=fa(CR),TR=je({},ju,{relatedTarget:0}),og=fa(TR),ER=je({},cs,{animationName:0,elapsedTime:0,pseudoElement:0}),AR=fa(ER),kR=je({},cs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),RR=fa(kR),DR=je({},cs,{data:0}),Qb=fa(DR),PR={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},NR={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},MR={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function OR(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=MR[t])?!!e[t]:!1}function Oy(){return OR}var VR=je({},ju,{key:function(t){if(t.key){var e=PR[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=vf(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?NR[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Oy,charCode:function(t){return t.type==="keypress"?vf(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?vf(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),BR=fa(VR),UR=je({},oh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Yb=fa(UR),FR=je({},ju,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Oy}),zR=fa(FR),qR=je({},cs,{propertyName:0,elapsedTime:0,pseudoElement:0}),HR=fa(qR),GR=je({},oh,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),jR=fa(GR),KR=je({},cs,{newState:0,oldState:0}),WR=fa(KR),XR=[9,13,27,32],Vy=or&&"CompositionEvent"in window,hu=null;or&&"documentMode"in document&&(hu=document.documentMode);var QR=or&&"TextEvent"in window&&!hu,PS=or&&(!Vy||hu&&8<hu&&11>=hu),Zb=" ",Jb=!1;function NS(t,e){switch(t){case"keyup":return XR.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function MS(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var co=!1;function YR(t,e){switch(t){case"compositionend":return MS(e);case"keypress":return e.which!==32?null:(Jb=!0,Zb);case"textInput":return t=e.data,t===Zb&&Jb?null:t;default:return null}}function ZR(t,e){if(co)return t==="compositionend"||!Vy&&NS(t,e)?(t=DS(),yf=My=Qr=null,co=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return PS&&e.locale!=="ko"?null:e.data;default:return null}}var JR={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function $b(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!JR[t.type]:e==="textarea"}function OS(t,e,a,n){uo?bo?bo.push(n):bo=[n]:uo=n,e=Jf(e,"onChange"),0<e.length&&(a=new sh("onChange","change",null,a,n),t.push({event:a,listeners:e}))}var pu=null,Eu=null;function $R(t){RC(t,0)}function lh(t){var e=cu(t);if(LS(e))return t}function ew(t,e){if(t==="change")return e}var VS=!1;or&&(or?(nf="oninput"in document,nf||(lg=document.createElement("div"),lg.setAttribute("oninput","return;"),nf=typeof lg.oninput=="function"),af=nf):af=!1,VS=af&&(!document.documentMode||9<document.documentMode));var af,nf,lg;function tw(){pu&&(pu.detachEvent("onpropertychange",BS),Eu=pu=null)}function BS(t){if(t.propertyName==="value"&&lh(Eu)){var e=[];OS(e,Eu,t,Ny(t)),RS($R,e)}}function eD(t,e,a){t==="focusin"?(tw(),pu=e,Eu=a,pu.attachEvent("onpropertychange",BS)):t==="focusout"&&tw()}function tD(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return lh(Eu)}function aD(t,e){if(t==="click")return lh(e)}function nD(t,e){if(t==="input"||t==="change")return lh(e)}function rD(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var La=typeof Object.is=="function"?Object.is:rD;function Au(t,e){if(La(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),n=Object.keys(e);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var r=a[n];if(!Ug.call(e,r)||!La(t[r],e[r]))return!1}return!0}function aw(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function nw(t,e){var a=aw(t);t=0;for(var n;a;){if(a.nodeType===3){if(n=t+a.textContent.length,t<=e&&n>=e)return{node:a,offset:e-t};t=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=aw(a)}}function US(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?US(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function FS(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Nf(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=Nf(t.document)}return e}function By(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var iD=or&&"documentMode"in document&&11>=document.documentMode,fo=null,Kg=null,mu=null,Wg=!1;function rw(t,e,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Wg||fo==null||fo!==Nf(n)||(n=fo,"selectionStart"in n&&By(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),mu&&Au(mu,n)||(mu=n,n=Jf(Kg,"onSelect"),0<n.length&&(e=new sh("onSelect","select",null,e,a),t.push({event:e,listeners:n}),e.target=fo)))}function Xi(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var ho={animationend:Xi("Animation","AnimationEnd"),animationiteration:Xi("Animation","AnimationIteration"),animationstart:Xi("Animation","AnimationStart"),transitionrun:Xi("Transition","TransitionRun"),transitionstart:Xi("Transition","TransitionStart"),transitioncancel:Xi("Transition","TransitionCancel"),transitionend:Xi("Transition","TransitionEnd")},ug={},zS={};or&&(zS=document.createElement("div").style,"AnimationEvent"in window||(delete ho.animationend.animation,delete ho.animationiteration.animation,delete ho.animationstart.animation),"TransitionEvent"in window||delete ho.transitionend.transition);function ds(t){if(ug[t])return ug[t];if(!ho[t])return t;var e=ho[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in zS)return ug[t]=e[a];return t}var qS=ds("animationend"),HS=ds("animationiteration"),GS=ds("animationstart"),sD=ds("transitionrun"),oD=ds("transitionstart"),lD=ds("transitioncancel"),jS=ds("transitionend"),KS=new Map,Xg="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Xg.push("scrollEnd");function on(t,e){KS.set(t,e),us(e,[t])}var Mf=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ba=[],po=0,Uy=0;function uh(){for(var t=po,e=Uy=po=0;e<t;){var a=Ba[e];Ba[e++]=null;var n=Ba[e];Ba[e++]=null;var r=Ba[e];Ba[e++]=null;var i=Ba[e];if(Ba[e++]=null,n!==null&&r!==null){var s=n.pending;s===null?r.next=r:(r.next=s.next,s.next=r),n.pending=r}i!==0&&WS(a,r,i)}}function ch(t,e,a,n){Ba[po++]=t,Ba[po++]=e,Ba[po++]=a,Ba[po++]=n,Uy|=n,t.lanes|=n,t=t.alternate,t!==null&&(t.lanes|=n)}function Fy(t,e,a,n){return ch(t,e,a,n),Of(t)}function fs(t,e){return ch(t,null,null,e),Of(t)}function WS(t,e,a){t.lanes|=a;var n=t.alternate;n!==null&&(n.lanes|=a);for(var r=!1,i=t.return;i!==null;)i.childLanes|=a,n=i.alternate,n!==null&&(n.childLanes|=a),i.tag===22&&(t=i.stateNode,t===null||t._visibility&1||(r=!0)),t=i,i=i.return;return t.tag===3?(i=t.stateNode,r&&e!==null&&(r=31-_a(a),t=i.hiddenUpdates,n=t[r],n===null?t[r]=[e]:n.push(e),e.lane=a|536870912),i):null}function Of(t){if(50<_u)throw _u=0,my=null,Error(U(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var mo={};function uD(t,e,a,n){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xa(t,e,a,n){return new uD(t,e,a,n)}function zy(t){return t=t.prototype,!(!t||!t.isReactComponent)}function rr(t,e){var a=t.alternate;return a===null?(a=xa(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function XS(t,e){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function If(t,e,a,n,r,i){var s=0;if(n=t,typeof t=="function")zy(t)&&(s=1);else if(typeof t=="string")s=fP(t,a,Cn.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case Mg:return t=xa(31,a,e,r),t.elementType=Mg,t.lanes=i,t;case so:return es(a.children,r,i,e);case hS:s=8,r|=24;break;case Dg:return t=xa(12,a,e,r|2),t.elementType=Dg,t.lanes=i,t;case Pg:return t=xa(13,a,e,r),t.elementType=Pg,t.lanes=i,t;case Ng:return t=xa(19,a,e,r),t.elementType=Ng,t.lanes=i,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case tr:s=10;break e;case pS:s=9;break e;case Ty:s=11;break e;case Ey:s=14;break e;case qr:s=16,n=null;break e}s=29,a=Error(U(130,t===null?"null":typeof t,"")),n=null}return e=xa(s,a,e,r),e.elementType=t,e.type=n,e.lanes=i,e}function es(t,e,a,n){return t=xa(7,t,n,e),t.lanes=a,t}function cg(t,e,a){return t=xa(6,t,null,e),t.lanes=a,t}function QS(t){var e=xa(18,null,null,0);return e.stateNode=t,e}function dg(t,e,a){return e=xa(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var iw=new WeakMap;function Ha(t,e){if(typeof t=="object"&&t!==null){var a=iw.get(t);return a!==void 0?a:(e={value:t,source:e,stack:Fb(e)},iw.set(t,e),e)}return{value:t,source:e,stack:Fb(e)}}var go=[],yo=0,Vf=null,ku=0,Fa=[],za=0,li=null,wn=1,Sn="";function $n(t,e){go[yo++]=ku,go[yo++]=Vf,Vf=t,ku=e}function YS(t,e,a){Fa[za++]=wn,Fa[za++]=Sn,Fa[za++]=li,li=t;var n=wn;t=Sn;var r=32-_a(n)-1;n&=~(1<<r),a+=1;var i=32-_a(e)+r;if(30<i){var s=r-r%5;i=(n&(1<<s)-1).toString(32),n>>=s,r-=s,wn=1<<32-_a(e)+r|a<<r|n,Sn=i+t}else wn=1<<i|a<<r|n,Sn=t}function qy(t){t.return!==null&&($n(t,1),YS(t,1,0))}function Hy(t){for(;t===Vf;)Vf=go[--yo],go[yo]=null,ku=go[--yo],go[yo]=null;for(;t===li;)li=Fa[--za],Fa[za]=null,Sn=Fa[--za],Fa[za]=null,wn=Fa[--za],Fa[za]=null}function ZS(t,e){Fa[za++]=wn,Fa[za++]=Sn,Fa[za++]=li,wn=e.id,Sn=e.overflow,li=t}var qt=null,Ge=null,be=!1,ei=null,Ga=!1,Qg=Error(U(519));function ui(t){var e=Error(U(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ru(Ha(e,t)),Qg}function sw(t){var e=t.stateNode,a=t.type,n=t.memoizedProps;switch(e[zt]=t,e[da]=n,a){case"dialog":me("cancel",e),me("close",e);break;case"iframe":case"object":case"embed":me("load",e);break;case"video":case"audio":for(a=0;a<Mu.length;a++)me(Mu[a],e);break;case"source":me("error",e);break;case"img":case"image":case"link":me("error",e),me("load",e);break;case"details":me("toggle",e);break;case"input":me("invalid",e),TS(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":me("invalid",e);break;case"textarea":me("invalid",e),AS(e,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||n.suppressHydrationWarning===!0||PC(e.textContent,a)?(n.popover!=null&&(me("beforetoggle",e),me("toggle",e)),n.onScroll!=null&&me("scroll",e),n.onScrollEnd!=null&&me("scrollend",e),n.onClick!=null&&(e.onclick=ar),e=!0):e=!1,e||ui(t,!0)}function ow(t){for(qt=t.return;qt;)switch(qt.tag){case 5:case 31:case 13:Ga=!1;return;case 27:case 3:Ga=!0;return;default:qt=qt.return}}function ao(t){if(t!==qt)return!1;if(!be)return ow(t),be=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||xy(t.type,t.memoizedProps)),a=!a),a&&Ge&&ui(t),ow(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(U(317));Ge=Qw(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(U(317));Ge=Qw(t)}else e===27?(e=Ge,hi(t.type)?(t=_y,_y=null,Ge=t):Ge=e):Ge=qt?Ka(t.stateNode.nextSibling):null;return!0}function rs(){Ge=qt=null,be=!1}function fg(){var t=ei;return t!==null&&(ua===null?ua=t:ua.push.apply(ua,t),ei=null),t}function Ru(t){ei===null?ei=[t]:ei.push(t)}var Yg=Ln(null),hs=null,nr=null;function Gr(t,e,a){Be(Yg,e._currentValue),e._currentValue=a}function ir(t){t._currentValue=Yg.current,kt(Yg)}function Zg(t,e,a){for(;t!==null;){var n=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),t===a)break;t=t.return}}function Jg(t,e,a,n){var r=t.child;for(r!==null&&(r.return=t);r!==null;){var i=r.dependencies;if(i!==null){var s=r.child;i=i.firstContext;e:for(;i!==null;){var l=i;i=r;for(var u=0;u<e.length;u++)if(l.context===e[u]){i.lanes|=a,l=i.alternate,l!==null&&(l.lanes|=a),Zg(i.return,a,t),n||(s=null);break e}i=l.next}}else if(r.tag===18){if(s=r.return,s===null)throw Error(U(341));s.lanes|=a,i=s.alternate,i!==null&&(i.lanes|=a),Zg(s,a,t),s=null}else s=r.child;if(s!==null)s.return=r;else for(s=r;s!==null;){if(s===t){s=null;break}if(r=s.sibling,r!==null){r.return=s.return,s=r;break}s=s.return}r=s}}function Uo(t,e,a,n){t=null;for(var r=e,i=!1;r!==null;){if(!i){if((r.flags&524288)!==0)i=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var s=r.alternate;if(s===null)throw Error(U(387));if(s=s.memoizedProps,s!==null){var l=r.type;La(r.pendingProps.value,s.value)||(t!==null?t.push(l):t=[l])}}else if(r===kf.current){if(s=r.alternate,s===null)throw Error(U(387));s.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(t!==null?t.push(Vu):t=[Vu])}r=r.return}t!==null&&Jg(e,t,a,n),e.flags|=262144}function Bf(t){for(t=t.firstContext;t!==null;){if(!La(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function is(t){hs=t,nr=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Ht(t){return JS(hs,t)}function rf(t,e){return hs===null&&is(t),JS(t,e)}function JS(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},nr===null){if(t===null)throw Error(U(308));nr=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else nr=nr.next=e;return a}var cD=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,n){t.push(n)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},dD=wt.unstable_scheduleCallback,fD=wt.unstable_NormalPriority,ht={$$typeof:tr,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Gy(){return{controller:new cD,data:new Map,refCount:0}}function Ku(t){t.refCount--,t.refCount===0&&dD(fD,function(){t.controller.abort()})}var gu=null,$g=0,Ao=0,wo=null;function hD(t,e){if(gu===null){var a=gu=[];$g=0,Ao=mv(),wo={status:"pending",value:void 0,then:function(n){a.push(n)}}}return $g++,e.then(lw,lw),e}function lw(){if(--$g===0&&gu!==null){wo!==null&&(wo.status="fulfilled");var t=gu;gu=null,Ao=0,wo=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function pD(t,e){var a=[],n={status:"pending",value:null,reason:null,then:function(r){a.push(r)}};return t.then(function(){n.status="fulfilled",n.value=e;for(var r=0;r<a.length;r++)(0,a[r])(e)},function(r){for(n.status="rejected",n.reason=r,r=0;r<a.length;r++)(0,a[r])(void 0)}),n}var uw=se.S;se.S=function(t,e){fC=wa(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&hD(t,e),uw!==null&&uw(t,e)};var ts=Ln(null);function jy(){var t=ts.current;return t!==null?t:Oe.pooledCache}function xf(t,e){e===null?Be(ts,ts.current):Be(ts,e.pool)}function $S(){var t=jy();return t===null?null:{parent:ht._currentValue,pool:t}}var Fo=Error(U(460)),Ky=Error(U(474)),dh=Error(U(542)),Uf={then:function(){}};function cw(t){return t=t.status,t==="fulfilled"||t==="rejected"}function e_(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(ar,ar),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,fw(t),t;default:if(typeof e.status=="string")e.then(ar,ar);else{if(t=Oe,t!==null&&100<t.shellSuspendCounter)throw Error(U(482));t=e,t.status="pending",t.then(function(n){if(e.status==="pending"){var r=e;r.status="fulfilled",r.value=n}},function(n){if(e.status==="pending"){var r=e;r.status="rejected",r.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,fw(t),t}throw as=e,Fo}}function Zi(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(as=a,Fo):a}}var as=null;function dw(){if(as===null)throw Error(U(459));var t=as;return as=null,t}function fw(t){if(t===Fo||t===dh)throw Error(U(483))}var So=null,Du=0;function sf(t){var e=Du;return Du+=1,So===null&&(So=[]),e_(So,t,e)}function nu(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function of(t,e){throw e.$$typeof===eR?Error(U(525)):(t=Object.prototype.toString.call(e),Error(U(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function t_(t){function e(x,y){if(t){var S=x.deletions;S===null?(x.deletions=[y],x.flags|=16):S.push(y)}}function a(x,y){if(!t)return null;for(;y!==null;)e(x,y),y=y.sibling;return null}function n(x){for(var y=new Map;x!==null;)x.key!==null?y.set(x.key,x):y.set(x.index,x),x=x.sibling;return y}function r(x,y){return x=rr(x,y),x.index=0,x.sibling=null,x}function i(x,y,S){return x.index=S,t?(S=x.alternate,S!==null?(S=S.index,S<y?(x.flags|=67108866,y):S):(x.flags|=67108866,y)):(x.flags|=1048576,y)}function s(x){return t&&x.alternate===null&&(x.flags|=67108866),x}function l(x,y,S,L){return y===null||y.tag!==6?(y=cg(S,x.mode,L),y.return=x,y):(y=r(y,S),y.return=x,y)}function u(x,y,S,L){var M=S.type;return M===so?f(x,y,S.props.children,L,S.key):y!==null&&(y.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===qr&&Zi(M)===y.type)?(y=r(y,S.props),nu(y,S),y.return=x,y):(y=If(S.type,S.key,S.props,null,x.mode,L),nu(y,S),y.return=x,y)}function c(x,y,S,L){return y===null||y.tag!==4||y.stateNode.containerInfo!==S.containerInfo||y.stateNode.implementation!==S.implementation?(y=dg(S,x.mode,L),y.return=x,y):(y=r(y,S.children||[]),y.return=x,y)}function f(x,y,S,L,M){return y===null||y.tag!==7?(y=es(S,x.mode,L,M),y.return=x,y):(y=r(y,S),y.return=x,y)}function m(x,y,S){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return y=cg(""+y,x.mode,S),y.return=x,y;if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Yd:return S=If(y.type,y.key,y.props,null,x.mode,S),nu(S,y),S.return=x,S;case lu:return y=dg(y,x.mode,S),y.return=x,y;case qr:return y=Zi(y),m(x,y,S)}if(uu(y)||tu(y))return y=es(y,x.mode,S,null),y.return=x,y;if(typeof y.then=="function")return m(x,sf(y),S);if(y.$$typeof===tr)return m(x,rf(x,y),S);of(x,y)}return null}function p(x,y,S,L){var M=y!==null?y.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return M!==null?null:l(x,y,""+S,L);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Yd:return S.key===M?u(x,y,S,L):null;case lu:return S.key===M?c(x,y,S,L):null;case qr:return S=Zi(S),p(x,y,S,L)}if(uu(S)||tu(S))return M!==null?null:f(x,y,S,L,null);if(typeof S.then=="function")return p(x,y,sf(S),L);if(S.$$typeof===tr)return p(x,y,rf(x,S),L);of(x,S)}return null}function g(x,y,S,L,M){if(typeof L=="string"&&L!==""||typeof L=="number"||typeof L=="bigint")return x=x.get(S)||null,l(y,x,""+L,M);if(typeof L=="object"&&L!==null){switch(L.$$typeof){case Yd:return x=x.get(L.key===null?S:L.key)||null,u(y,x,L,M);case lu:return x=x.get(L.key===null?S:L.key)||null,c(y,x,L,M);case qr:return L=Zi(L),g(x,y,S,L,M)}if(uu(L)||tu(L))return x=x.get(S)||null,f(y,x,L,M,null);if(typeof L.then=="function")return g(x,y,S,sf(L),M);if(L.$$typeof===tr)return g(x,y,S,rf(y,L),M);of(y,L)}return null}function A(x,y,S,L){for(var M=null,z=null,b=y,v=y=0,w=null;b!==null&&v<S.length;v++){b.index>v?(w=b,b=null):w=b.sibling;var C=p(x,b,S[v],L);if(C===null){b===null&&(b=w);break}t&&b&&C.alternate===null&&e(x,b),y=i(C,y,v),z===null?M=C:z.sibling=C,z=C,b=w}if(v===S.length)return a(x,b),be&&$n(x,v),M;if(b===null){for(;v<S.length;v++)b=m(x,S[v],L),b!==null&&(y=i(b,y,v),z===null?M=b:z.sibling=b,z=b);return be&&$n(x,v),M}for(b=n(b);v<S.length;v++)w=g(b,x,v,S[v],L),w!==null&&(t&&w.alternate!==null&&b.delete(w.key===null?v:w.key),y=i(w,y,v),z===null?M=w:z.sibling=w,z=w);return t&&b.forEach(function(E){return e(x,E)}),be&&$n(x,v),M}function k(x,y,S,L){if(S==null)throw Error(U(151));for(var M=null,z=null,b=y,v=y=0,w=null,C=S.next();b!==null&&!C.done;v++,C=S.next()){b.index>v?(w=b,b=null):w=b.sibling;var E=p(x,b,C.value,L);if(E===null){b===null&&(b=w);break}t&&b&&E.alternate===null&&e(x,b),y=i(E,y,v),z===null?M=E:z.sibling=E,z=E,b=w}if(C.done)return a(x,b),be&&$n(x,v),M;if(b===null){for(;!C.done;v++,C=S.next())C=m(x,C.value,L),C!==null&&(y=i(C,y,v),z===null?M=C:z.sibling=C,z=C);return be&&$n(x,v),M}for(b=n(b);!C.done;v++,C=S.next())C=g(b,x,v,C.value,L),C!==null&&(t&&C.alternate!==null&&b.delete(C.key===null?v:C.key),y=i(C,y,v),z===null?M=C:z.sibling=C,z=C);return t&&b.forEach(function(R){return e(x,R)}),be&&$n(x,v),M}function T(x,y,S,L){if(typeof S=="object"&&S!==null&&S.type===so&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case Yd:e:{for(var M=S.key;y!==null;){if(y.key===M){if(M=S.type,M===so){if(y.tag===7){a(x,y.sibling),L=r(y,S.props.children),L.return=x,x=L;break e}}else if(y.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===qr&&Zi(M)===y.type){a(x,y.sibling),L=r(y,S.props),nu(L,S),L.return=x,x=L;break e}a(x,y);break}else e(x,y);y=y.sibling}S.type===so?(L=es(S.props.children,x.mode,L,S.key),L.return=x,x=L):(L=If(S.type,S.key,S.props,null,x.mode,L),nu(L,S),L.return=x,x=L)}return s(x);case lu:e:{for(M=S.key;y!==null;){if(y.key===M)if(y.tag===4&&y.stateNode.containerInfo===S.containerInfo&&y.stateNode.implementation===S.implementation){a(x,y.sibling),L=r(y,S.children||[]),L.return=x,x=L;break e}else{a(x,y);break}else e(x,y);y=y.sibling}L=dg(S,x.mode,L),L.return=x,x=L}return s(x);case qr:return S=Zi(S),T(x,y,S,L)}if(uu(S))return A(x,y,S,L);if(tu(S)){if(M=tu(S),typeof M!="function")throw Error(U(150));return S=M.call(S),k(x,y,S,L)}if(typeof S.then=="function")return T(x,y,sf(S),L);if(S.$$typeof===tr)return T(x,y,rf(x,S),L);of(x,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,y!==null&&y.tag===6?(a(x,y.sibling),L=r(y,S),L.return=x,x=L):(a(x,y),L=cg(S,x.mode,L),L.return=x,x=L),s(x)):a(x,y)}return function(x,y,S,L){try{Du=0;var M=T(x,y,S,L);return So=null,M}catch(b){if(b===Fo||b===dh)throw b;var z=xa(29,b,null,x.mode);return z.lanes=L,z.return=x,z}}}var ss=t_(!0),a_=t_(!1),Hr=!1;function Wy(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ey(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ti(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ai(t,e,a){var n=t.updateQueue;if(n===null)return null;if(n=n.shared,(Te&2)!==0){var r=n.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),n.pending=e,e=Of(t),WS(t,null,a),e}return ch(t,n,e,a),Of(t)}function yu(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,xS(t,a)}}function hg(t,e){var a=t.updateQueue,n=t.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var r=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var s={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?r=i=s:i=i.next=s,a=a.next}while(a!==null);i===null?r=i=e:i=i.next=e}else r=i=e;a={baseState:n.baseState,firstBaseUpdate:r,lastBaseUpdate:i,shared:n.shared,callbacks:n.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var ty=!1;function vu(){if(ty){var t=wo;if(t!==null)throw t}}function Iu(t,e,a,n){ty=!1;var r=t.updateQueue;Hr=!1;var i=r.firstBaseUpdate,s=r.lastBaseUpdate,l=r.shared.pending;if(l!==null){r.shared.pending=null;var u=l,c=u.next;u.next=null,s===null?i=c:s.next=c,s=u;var f=t.alternate;f!==null&&(f=f.updateQueue,l=f.lastBaseUpdate,l!==s&&(l===null?f.firstBaseUpdate=c:l.next=c,f.lastBaseUpdate=u))}if(i!==null){var m=r.baseState;s=0,f=c=u=null,l=i;do{var p=l.lane&-536870913,g=p!==l.lane;if(g?(ye&p)===p:(n&p)===p){p!==0&&p===Ao&&(ty=!0),f!==null&&(f=f.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var A=t,k=l;p=e;var T=a;switch(k.tag){case 1:if(A=k.payload,typeof A=="function"){m=A.call(T,m,p);break e}m=A;break e;case 3:A.flags=A.flags&-65537|128;case 0:if(A=k.payload,p=typeof A=="function"?A.call(T,m,p):A,p==null)break e;m=je({},m,p);break e;case 2:Hr=!0}}p=l.callback,p!==null&&(t.flags|=64,g&&(t.flags|=8192),g=r.callbacks,g===null?r.callbacks=[p]:g.push(p))}else g={lane:p,tag:l.tag,payload:l.payload,callback:l.callback,next:null},f===null?(c=f=g,u=m):f=f.next=g,s|=p;if(l=l.next,l===null){if(l=r.shared.pending,l===null)break;g=l,l=g.next,g.next=null,r.lastBaseUpdate=g,r.shared.pending=null}}while(!0);f===null&&(u=m),r.baseState=u,r.firstBaseUpdate=c,r.lastBaseUpdate=f,i===null&&(r.shared.lanes=0),di|=s,t.lanes=s,t.memoizedState=m}}function n_(t,e){if(typeof t!="function")throw Error(U(191,t));t.call(e)}function r_(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)n_(a[t],e)}var ko=Ln(null),Ff=Ln(0);function hw(t,e){t=dr,Be(Ff,t),Be(ko,e),dr=t|e.baseLanes}function ay(){Be(Ff,dr),Be(ko,ko.current)}function Xy(){dr=Ff.current,kt(ko),kt(Ff)}var Ta=Ln(null),ja=null;function jr(t){var e=t.alternate;Be(ot,ot.current&1),Be(Ta,t),ja===null&&(e===null||ko.current!==null||e.memoizedState!==null)&&(ja=t)}function ny(t){Be(ot,ot.current),Be(Ta,t),ja===null&&(ja=t)}function i_(t){t.tag===22?(Be(ot,ot.current),Be(Ta,t),ja===null&&(ja=t)):Kr(t)}function Kr(){Be(ot,ot.current),Be(Ta,Ta.current)}function Ia(t){kt(Ta),ja===t&&(ja=null),kt(ot)}var ot=Ln(0);function zf(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||wy(a)||Sy(a)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var lr=0,ce=null,Pe=null,dt=null,qf=!1,_o=!1,os=!1,Hf=0,Pu=0,Co=null,mD=0;function at(){throw Error(U(321))}function Qy(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!La(t[a],e[a]))return!1;return!0}function Yy(t,e,a,n,r,i){return lr=i,ce=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,se.H=t===null||t.memoizedState===null?O_:ov,os=!1,i=a(n,r),os=!1,_o&&(i=o_(e,a,n,r)),s_(t),i}function s_(t){se.H=Nu;var e=Pe!==null&&Pe.next!==null;if(lr=0,dt=Pe=ce=null,qf=!1,Pu=0,Co=null,e)throw Error(U(300));t===null||pt||(t=t.dependencies,t!==null&&Bf(t)&&(pt=!0))}function o_(t,e,a,n){ce=t;var r=0;do{if(_o&&(Co=null),Pu=0,_o=!1,25<=r)throw Error(U(301));if(r+=1,dt=Pe=null,t.updateQueue!=null){var i=t.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}se.H=V_,i=e(a,n)}while(_o);return i}function gD(){var t=se.H,e=t.useState()[0];return e=typeof e.then=="function"?Wu(e):e,t=t.useState()[0],(Pe!==null?Pe.memoizedState:null)!==t&&(ce.flags|=1024),e}function Zy(){var t=Hf!==0;return Hf=0,t}function Jy(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function $y(t){if(qf){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}qf=!1}lr=0,dt=Pe=ce=null,_o=!1,Pu=Hf=0,Co=null}function ra(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dt===null?ce.memoizedState=dt=t:dt=dt.next=t,dt}function lt(){if(Pe===null){var t=ce.alternate;t=t!==null?t.memoizedState:null}else t=Pe.next;var e=dt===null?ce.memoizedState:dt.next;if(e!==null)dt=e,Pe=t;else{if(t===null)throw ce.alternate===null?Error(U(467)):Error(U(310));Pe=t,t={memoizedState:Pe.memoizedState,baseState:Pe.baseState,baseQueue:Pe.baseQueue,queue:Pe.queue,next:null},dt===null?ce.memoizedState=dt=t:dt=dt.next=t}return dt}function fh(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Wu(t){var e=Pu;return Pu+=1,Co===null&&(Co=[]),t=e_(Co,t,e),e=ce,(dt===null?e.memoizedState:dt.next)===null&&(e=e.alternate,se.H=e===null||e.memoizedState===null?O_:ov),t}function hh(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Wu(t);if(t.$$typeof===tr)return Ht(t)}throw Error(U(438,String(t)))}function ev(t){var e=null,a=ce.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var n=ce.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(r){return r.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=fh(),ce.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),n=0;n<t;n++)a[n]=tR;return e.index++,a}function ur(t,e){return typeof e=="function"?e(t):e}function bf(t){var e=lt();return tv(e,Pe,t)}function tv(t,e,a){var n=t.queue;if(n===null)throw Error(U(311));n.lastRenderedReducer=a;var r=t.baseQueue,i=n.pending;if(i!==null){if(r!==null){var s=r.next;r.next=i.next,i.next=s}e.baseQueue=r=i,n.pending=null}if(i=t.baseState,r===null)t.memoizedState=i;else{e=r.next;var l=s=null,u=null,c=e,f=!1;do{var m=c.lane&-536870913;if(m!==c.lane?(ye&m)===m:(lr&m)===m){var p=c.revertLane;if(p===0)u!==null&&(u=u.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),m===Ao&&(f=!0);else if((lr&p)===p){c=c.next,p===Ao&&(f=!0);continue}else m={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},u===null?(l=u=m,s=i):u=u.next=m,ce.lanes|=p,di|=p;m=c.action,os&&a(i,m),i=c.hasEagerState?c.eagerState:a(i,m)}else p={lane:m,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},u===null?(l=u=p,s=i):u=u.next=p,ce.lanes|=m,di|=m;c=c.next}while(c!==null&&c!==e);if(u===null?s=i:u.next=l,!La(i,t.memoizedState)&&(pt=!0,f&&(a=wo,a!==null)))throw a;t.memoizedState=i,t.baseState=s,t.baseQueue=u,n.lastRenderedState=i}return r===null&&(n.lanes=0),[t.memoizedState,n.dispatch]}function pg(t){var e=lt(),a=e.queue;if(a===null)throw Error(U(311));a.lastRenderedReducer=t;var n=a.dispatch,r=a.pending,i=e.memoizedState;if(r!==null){a.pending=null;var s=r=r.next;do i=t(i,s.action),s=s.next;while(s!==r);La(i,e.memoizedState)||(pt=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),a.lastRenderedState=i}return[i,n]}function l_(t,e,a){var n=ce,r=lt(),i=be;if(i){if(a===void 0)throw Error(U(407));a=a()}else a=e();var s=!La((Pe||r).memoizedState,a);if(s&&(r.memoizedState=a,pt=!0),r=r.queue,av(d_.bind(null,n,r,t),[t]),r.getSnapshot!==e||s||dt!==null&&dt.memoizedState.tag&1){if(n.flags|=2048,Ro(9,{destroy:void 0},c_.bind(null,n,r,a,e),null),Oe===null)throw Error(U(349));i||(lr&127)!==0||u_(n,e,a)}return a}function u_(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=ce.updateQueue,e===null?(e=fh(),ce.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function c_(t,e,a,n){e.value=a,e.getSnapshot=n,f_(e)&&h_(t)}function d_(t,e,a){return a(function(){f_(e)&&h_(t)})}function f_(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!La(t,a)}catch{return!0}}function h_(t){var e=fs(t,2);e!==null&&ca(e,t,2)}function ry(t){var e=ra();if(typeof t=="function"){var a=t;if(t=a(),os){Xr(!0);try{a()}finally{Xr(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ur,lastRenderedState:t},e}function p_(t,e,a,n){return t.baseState=a,tv(t,Pe,typeof n=="function"?n:ur)}function yD(t,e,a,n,r){if(mh(t))throw Error(U(485));if(t=e.action,t!==null){var i={payload:r,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){i.listeners.push(s)}};se.T!==null?a(!0):i.isTransition=!1,n(i),a=e.pending,a===null?(i.next=e.pending=i,m_(e,i)):(i.next=a.next,e.pending=a.next=i)}}function m_(t,e){var a=e.action,n=e.payload,r=t.state;if(e.isTransition){var i=se.T,s={};se.T=s;try{var l=a(r,n),u=se.S;u!==null&&u(s,l),pw(t,e,l)}catch(c){iy(t,e,c)}finally{i!==null&&s.types!==null&&(i.types=s.types),se.T=i}}else try{i=a(r,n),pw(t,e,i)}catch(c){iy(t,e,c)}}function pw(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){mw(t,e,n)},function(n){return iy(t,e,n)}):mw(t,e,a)}function mw(t,e,a){e.status="fulfilled",e.value=a,g_(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,m_(t,a)))}function iy(t,e,a){var n=t.pending;if(t.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=a,g_(e),e=e.next;while(e!==n)}t.action=null}function g_(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function y_(t,e){return e}function gw(t,e){if(be){var a=Oe.formState;if(a!==null){e:{var n=ce;if(be){if(Ge){t:{for(var r=Ge,i=Ga;r.nodeType!==8;){if(!i){r=null;break t}if(r=Ka(r.nextSibling),r===null){r=null;break t}}i=r.data,r=i==="F!"||i==="F"?r:null}if(r){Ge=Ka(r.nextSibling),n=r.data==="F!";break e}}ui(n)}n=!1}n&&(e=a[0])}}return a=ra(),a.memoizedState=a.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:y_,lastRenderedState:e},a.queue=n,a=P_.bind(null,ce,n),n.dispatch=a,n=ry(!1),i=sv.bind(null,ce,!1,n.queue),n=ra(),r={state:e,dispatch:null,action:t,pending:null},n.queue=r,a=yD.bind(null,ce,r,i,a),r.dispatch=a,n.memoizedState=t,[e,a,!1]}function yw(t){var e=lt();return v_(e,Pe,t)}function v_(t,e,a){if(e=tv(t,e,y_)[0],t=bf(ur)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=Wu(e)}catch(s){throw s===Fo?dh:s}else n=e;e=lt();var r=e.queue,i=r.dispatch;return a!==e.memoizedState&&(ce.flags|=2048,Ro(9,{destroy:void 0},vD.bind(null,r,a),null)),[n,i,t]}function vD(t,e){t.action=e}function vw(t){var e=lt(),a=Pe;if(a!==null)return v_(e,a,t);lt(),e=e.memoizedState,a=lt();var n=a.queue.dispatch;return a.memoizedState=t,[e,n,!1]}function Ro(t,e,a,n){return t={tag:t,create:a,deps:n,inst:e,next:null},e=ce.updateQueue,e===null&&(e=fh(),ce.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(n=a.next,a.next=t,t.next=n,e.lastEffect=t),t}function I_(){return lt().memoizedState}function wf(t,e,a,n){var r=ra();ce.flags|=t,r.memoizedState=Ro(1|e,{destroy:void 0},a,n===void 0?null:n)}function ph(t,e,a,n){var r=lt();n=n===void 0?null:n;var i=r.memoizedState.inst;Pe!==null&&n!==null&&Qy(n,Pe.memoizedState.deps)?r.memoizedState=Ro(e,i,a,n):(ce.flags|=t,r.memoizedState=Ro(1|e,i,a,n))}function Iw(t,e){wf(8390656,8,t,e)}function av(t,e){ph(2048,8,t,e)}function ID(t){ce.flags|=4;var e=ce.updateQueue;if(e===null)e=fh(),ce.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function x_(t){var e=lt().memoizedState;return ID({ref:e,nextImpl:t}),function(){if((Te&2)!==0)throw Error(U(440));return e.impl.apply(void 0,arguments)}}function b_(t,e){return ph(4,2,t,e)}function w_(t,e){return ph(4,4,t,e)}function S_(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function __(t,e,a){a=a!=null?a.concat([t]):null,ph(4,4,S_.bind(null,e,t),a)}function nv(){}function C_(t,e){var a=lt();e=e===void 0?null:e;var n=a.memoizedState;return e!==null&&Qy(e,n[1])?n[0]:(a.memoizedState=[t,e],t)}function L_(t,e){var a=lt();e=e===void 0?null:e;var n=a.memoizedState;if(e!==null&&Qy(e,n[1]))return n[0];if(n=t(),os){Xr(!0);try{t()}finally{Xr(!1)}}return a.memoizedState=[n,e],n}function rv(t,e,a){return a===void 0||(lr&1073741824)!==0&&(ye&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=pC(),ce.lanes|=t,di|=t,a)}function T_(t,e,a,n){return La(a,e)?a:ko.current!==null?(t=rv(t,a,n),La(t,e)||(pt=!0),t):(lr&42)===0||(lr&1073741824)!==0&&(ye&261930)===0?(pt=!0,t.memoizedState=a):(t=pC(),ce.lanes|=t,di|=t,e)}function E_(t,e,a,n,r){var i=Ee.p;Ee.p=i!==0&&8>i?i:8;var s=se.T,l={};se.T=l,sv(t,!1,e,a);try{var u=r(),c=se.S;if(c!==null&&c(l,u),u!==null&&typeof u=="object"&&typeof u.then=="function"){var f=pD(u,n);xu(t,e,f,Ca(t))}else xu(t,e,n,Ca(t))}catch(m){xu(t,e,{then:function(){},status:"rejected",reason:m},Ca())}finally{Ee.p=i,s!==null&&l.types!==null&&(s.types=l.types),se.T=s}}function xD(){}function sy(t,e,a,n){if(t.tag!==5)throw Error(U(476));var r=A_(t).queue;E_(t,r,e,$i,a===null?xD:function(){return k_(t),a(n)})}function A_(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:$i,baseState:$i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ur,lastRenderedState:$i},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ur,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function k_(t){var e=A_(t);e.next===null&&(e=t.alternate.memoizedState),xu(t,e.next.queue,{},Ca())}function iv(){return Ht(Vu)}function R_(){return lt().memoizedState}function D_(){return lt().memoizedState}function bD(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=Ca();t=ti(a);var n=ai(e,t,a);n!==null&&(ca(n,e,a),yu(n,e,a)),e={cache:Gy()},t.payload=e;return}e=e.return}}function wD(t,e,a){var n=Ca();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},mh(t)?N_(e,a):(a=Fy(t,e,a,n),a!==null&&(ca(a,t,n),M_(a,e,n)))}function P_(t,e,a){var n=Ca();xu(t,e,a,n)}function xu(t,e,a,n){var r={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(mh(t))N_(e,r);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var s=e.lastRenderedState,l=i(s,a);if(r.hasEagerState=!0,r.eagerState=l,La(l,s))return ch(t,e,r,0),Oe===null&&uh(),!1}catch{}if(a=Fy(t,e,r,n),a!==null)return ca(a,t,n),M_(a,e,n),!0}return!1}function sv(t,e,a,n){if(n={lane:2,revertLane:mv(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},mh(t)){if(e)throw Error(U(479))}else e=Fy(t,a,n,2),e!==null&&ca(e,t,2)}function mh(t){var e=t.alternate;return t===ce||e!==null&&e===ce}function N_(t,e){_o=qf=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function M_(t,e,a){if((a&4194048)!==0){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,xS(t,a)}}var Nu={readContext:Ht,use:hh,useCallback:at,useContext:at,useEffect:at,useImperativeHandle:at,useLayoutEffect:at,useInsertionEffect:at,useMemo:at,useReducer:at,useRef:at,useState:at,useDebugValue:at,useDeferredValue:at,useTransition:at,useSyncExternalStore:at,useId:at,useHostTransitionStatus:at,useFormState:at,useActionState:at,useOptimistic:at,useMemoCache:at,useCacheRefresh:at};Nu.useEffectEvent=at;var O_={readContext:Ht,use:hh,useCallback:function(t,e){return ra().memoizedState=[t,e===void 0?null:e],t},useContext:Ht,useEffect:Iw,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,wf(4194308,4,S_.bind(null,e,t),a)},useLayoutEffect:function(t,e){return wf(4194308,4,t,e)},useInsertionEffect:function(t,e){wf(4,2,t,e)},useMemo:function(t,e){var a=ra();e=e===void 0?null:e;var n=t();if(os){Xr(!0);try{t()}finally{Xr(!1)}}return a.memoizedState=[n,e],n},useReducer:function(t,e,a){var n=ra();if(a!==void 0){var r=a(e);if(os){Xr(!0);try{a(e)}finally{Xr(!1)}}}else r=e;return n.memoizedState=n.baseState=r,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:r},n.queue=t,t=t.dispatch=wD.bind(null,ce,t),[n.memoizedState,t]},useRef:function(t){var e=ra();return t={current:t},e.memoizedState=t},useState:function(t){t=ry(t);var e=t.queue,a=P_.bind(null,ce,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:nv,useDeferredValue:function(t,e){var a=ra();return rv(a,t,e)},useTransition:function(){var t=ry(!1);return t=E_.bind(null,ce,t.queue,!0,!1),ra().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var n=ce,r=ra();if(be){if(a===void 0)throw Error(U(407));a=a()}else{if(a=e(),Oe===null)throw Error(U(349));(ye&127)!==0||u_(n,e,a)}r.memoizedState=a;var i={value:a,getSnapshot:e};return r.queue=i,Iw(d_.bind(null,n,i,t),[t]),n.flags|=2048,Ro(9,{destroy:void 0},c_.bind(null,n,i,a,e),null),a},useId:function(){var t=ra(),e=Oe.identifierPrefix;if(be){var a=Sn,n=wn;a=(n&~(1<<32-_a(n)-1)).toString(32)+a,e="_"+e+"R_"+a,a=Hf++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=mD++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:iv,useFormState:gw,useActionState:gw,useOptimistic:function(t){var e=ra();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=sv.bind(null,ce,!0,a),a.dispatch=e,[t,e]},useMemoCache:ev,useCacheRefresh:function(){return ra().memoizedState=bD.bind(null,ce)},useEffectEvent:function(t){var e=ra(),a={impl:t};return e.memoizedState=a,function(){if((Te&2)!==0)throw Error(U(440));return a.impl.apply(void 0,arguments)}}},ov={readContext:Ht,use:hh,useCallback:C_,useContext:Ht,useEffect:av,useImperativeHandle:__,useInsertionEffect:b_,useLayoutEffect:w_,useMemo:L_,useReducer:bf,useRef:I_,useState:function(){return bf(ur)},useDebugValue:nv,useDeferredValue:function(t,e){var a=lt();return T_(a,Pe.memoizedState,t,e)},useTransition:function(){var t=bf(ur)[0],e=lt().memoizedState;return[typeof t=="boolean"?t:Wu(t),e]},useSyncExternalStore:l_,useId:R_,useHostTransitionStatus:iv,useFormState:yw,useActionState:yw,useOptimistic:function(t,e){var a=lt();return p_(a,Pe,t,e)},useMemoCache:ev,useCacheRefresh:D_};ov.useEffectEvent=x_;var V_={readContext:Ht,use:hh,useCallback:C_,useContext:Ht,useEffect:av,useImperativeHandle:__,useInsertionEffect:b_,useLayoutEffect:w_,useMemo:L_,useReducer:pg,useRef:I_,useState:function(){return pg(ur)},useDebugValue:nv,useDeferredValue:function(t,e){var a=lt();return Pe===null?rv(a,t,e):T_(a,Pe.memoizedState,t,e)},useTransition:function(){var t=pg(ur)[0],e=lt().memoizedState;return[typeof t=="boolean"?t:Wu(t),e]},useSyncExternalStore:l_,useId:R_,useHostTransitionStatus:iv,useFormState:vw,useActionState:vw,useOptimistic:function(t,e){var a=lt();return Pe!==null?p_(a,Pe,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:ev,useCacheRefresh:D_};V_.useEffectEvent=x_;function mg(t,e,a,n){e=t.memoizedState,a=a(n,e),a=a==null?e:je({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var oy={enqueueSetState:function(t,e,a){t=t._reactInternals;var n=Ca(),r=ti(n);r.payload=e,a!=null&&(r.callback=a),e=ai(t,r,n),e!==null&&(ca(e,t,n),yu(e,t,n))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var n=Ca(),r=ti(n);r.tag=1,r.payload=e,a!=null&&(r.callback=a),e=ai(t,r,n),e!==null&&(ca(e,t,n),yu(e,t,n))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=Ca(),n=ti(a);n.tag=2,e!=null&&(n.callback=e),e=ai(t,n,a),e!==null&&(ca(e,t,a),yu(e,t,a))}};function xw(t,e,a,n,r,i,s){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(n,i,s):e.prototype&&e.prototype.isPureReactComponent?!Au(a,n)||!Au(r,i):!0}function bw(t,e,a,n){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,n),e.state!==t&&oy.enqueueReplaceState(e,e.state,null)}function ls(t,e){var a=e;if("ref"in e){a={};for(var n in e)n!=="ref"&&(a[n]=e[n])}if(t=t.defaultProps){a===e&&(a=je({},a));for(var r in t)a[r]===void 0&&(a[r]=t[r])}return a}function B_(t){Mf(t)}function U_(t){console.error(t)}function F_(t){Mf(t)}function Gf(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function ww(t,e,a){try{var n=t.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function ly(t,e,a){return a=ti(a),a.tag=3,a.payload={element:null},a.callback=function(){Gf(t,e)},a}function z_(t){return t=ti(t),t.tag=3,t}function q_(t,e,a,n){var r=a.type.getDerivedStateFromError;if(typeof r=="function"){var i=n.value;t.payload=function(){return r(i)},t.callback=function(){ww(e,a,n)}}var s=a.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){ww(e,a,n),typeof r!="function"&&(ni===null?ni=new Set([this]):ni.add(this));var l=n.stack;this.componentDidCatch(n.value,{componentStack:l!==null?l:""})})}function SD(t,e,a,n,r){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=a.alternate,e!==null&&Uo(e,a,r,!0),a=Ta.current,a!==null){switch(a.tag){case 31:case 13:return ja===null?Qf():a.alternate===null&&nt===0&&(nt=3),a.flags&=-257,a.flags|=65536,a.lanes=r,n===Uf?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([n]):e.add(n),Lg(t,n,r)),!1;case 22:return a.flags|=65536,n===Uf?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([n]):a.add(n)),Lg(t,n,r)),!1}throw Error(U(435,a.tag))}return Lg(t,n,r),Qf(),!1}if(be)return e=Ta.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=r,n!==Qg&&(t=Error(U(422),{cause:n}),Ru(Ha(t,a)))):(n!==Qg&&(e=Error(U(423),{cause:n}),Ru(Ha(e,a))),t=t.current.alternate,t.flags|=65536,r&=-r,t.lanes|=r,n=Ha(n,a),r=ly(t.stateNode,n,r),hg(t,r),nt!==4&&(nt=2)),!1;var i=Error(U(520),{cause:n});if(i=Ha(i,a),Su===null?Su=[i]:Su.push(i),nt!==4&&(nt=2),e===null)return!0;n=Ha(n,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=r&-r,a.lanes|=t,t=ly(a.stateNode,n,t),hg(a,t),!1;case 1:if(e=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(ni===null||!ni.has(i))))return a.flags|=65536,r&=-r,a.lanes|=r,r=z_(r),q_(r,t,a,n),hg(a,r),!1}a=a.return}while(a!==null);return!1}var lv=Error(U(461)),pt=!1;function Ft(t,e,a,n){e.child=t===null?a_(e,null,a,n):ss(e,t.child,a,n)}function Sw(t,e,a,n,r){a=a.render;var i=e.ref;if("ref"in n){var s={};for(var l in n)l!=="ref"&&(s[l]=n[l])}else s=n;return is(e),n=Yy(t,e,a,s,i,r),l=Zy(),t!==null&&!pt?(Jy(t,e,r),cr(t,e,r)):(be&&l&&qy(e),e.flags|=1,Ft(t,e,n,r),e.child)}function _w(t,e,a,n,r){if(t===null){var i=a.type;return typeof i=="function"&&!zy(i)&&i.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=i,H_(t,e,i,n,r)):(t=If(a.type,null,n,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!uv(t,r)){var s=i.memoizedProps;if(a=a.compare,a=a!==null?a:Au,a(s,n)&&t.ref===e.ref)return cr(t,e,r)}return e.flags|=1,t=rr(i,n),t.ref=e.ref,t.return=e,e.child=t}function H_(t,e,a,n,r){if(t!==null){var i=t.memoizedProps;if(Au(i,n)&&t.ref===e.ref)if(pt=!1,e.pendingProps=n=i,uv(t,r))(t.flags&131072)!==0&&(pt=!0);else return e.lanes=t.lanes,cr(t,e,r)}return uy(t,e,a,n,r)}function G_(t,e,a,n){var r=n.children,i=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(i=i!==null?i.baseLanes|a:a,t!==null){for(n=e.child=t.child,r=0;n!==null;)r=r|n.lanes|n.childLanes,n=n.sibling;n=r&~i}else n=0,e.child=null;return Cw(t,e,i,a,n)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&xf(e,i!==null?i.cachePool:null),i!==null?hw(e,i):ay(),i_(e);else return n=e.lanes=536870912,Cw(t,e,i!==null?i.baseLanes|a:a,a,n)}else i!==null?(xf(e,i.cachePool),hw(e,i),Kr(e),e.memoizedState=null):(t!==null&&xf(e,null),ay(),Kr(e));return Ft(t,e,r,a),e.child}function du(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Cw(t,e,a,n,r){var i=jy();return i=i===null?null:{parent:ht._currentValue,pool:i},e.memoizedState={baseLanes:a,cachePool:i},t!==null&&xf(e,null),ay(),i_(e),t!==null&&Uo(t,e,n,!0),e.childLanes=r,null}function Sf(t,e){return e=jf({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Lw(t,e,a){return ss(e,t.child,null,a),t=Sf(e,e.pendingProps),t.flags|=2,Ia(e),e.memoizedState=null,t}function _D(t,e,a){var n=e.pendingProps,r=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(be){if(n.mode==="hidden")return t=Sf(e,n),e.lanes=536870912,du(null,t);if(ny(e),(t=Ge)?(t=OC(t,Ga),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:li!==null?{id:wn,overflow:Sn}:null,retryLane:536870912,hydrationErrors:null},a=QS(t),a.return=e,e.child=a,qt=e,Ge=null)):t=null,t===null)throw ui(e);return e.lanes=536870912,null}return Sf(e,n)}var i=t.memoizedState;if(i!==null){var s=i.dehydrated;if(ny(e),r)if(e.flags&256)e.flags&=-257,e=Lw(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(U(558));else if(pt||Uo(t,e,a,!1),r=(a&t.childLanes)!==0,pt||r){if(n=Oe,n!==null&&(s=bS(n,a),s!==0&&s!==i.retryLane))throw i.retryLane=s,fs(t,s),ca(n,t,s),lv;Qf(),e=Lw(t,e,a)}else t=i.treeContext,Ge=Ka(s.nextSibling),qt=e,be=!0,ei=null,Ga=!1,t!==null&&ZS(e,t),e=Sf(e,n),e.flags|=4096;return e}return t=rr(t.child,{mode:n.mode,children:n.children}),t.ref=e.ref,e.child=t,t.return=e,t}function _f(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(U(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function uy(t,e,a,n,r){return is(e),a=Yy(t,e,a,n,void 0,r),n=Zy(),t!==null&&!pt?(Jy(t,e,r),cr(t,e,r)):(be&&n&&qy(e),e.flags|=1,Ft(t,e,a,r),e.child)}function Tw(t,e,a,n,r,i){return is(e),e.updateQueue=null,a=o_(e,n,a,r),s_(t),n=Zy(),t!==null&&!pt?(Jy(t,e,i),cr(t,e,i)):(be&&n&&qy(e),e.flags|=1,Ft(t,e,a,i),e.child)}function Ew(t,e,a,n,r){if(is(e),e.stateNode===null){var i=mo,s=a.contextType;typeof s=="object"&&s!==null&&(i=Ht(s)),i=new a(n,i),e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=oy,e.stateNode=i,i._reactInternals=e,i=e.stateNode,i.props=n,i.state=e.memoizedState,i.refs={},Wy(e),s=a.contextType,i.context=typeof s=="object"&&s!==null?Ht(s):mo,i.state=e.memoizedState,s=a.getDerivedStateFromProps,typeof s=="function"&&(mg(e,a,s,n),i.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(s=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),s!==i.state&&oy.enqueueReplaceState(i,i.state,null),Iu(e,n,i,r),vu(),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(t===null){i=e.stateNode;var l=e.memoizedProps,u=ls(a,l);i.props=u;var c=i.context,f=a.contextType;s=mo,typeof f=="object"&&f!==null&&(s=Ht(f));var m=a.getDerivedStateFromProps;f=typeof m=="function"||typeof i.getSnapshotBeforeUpdate=="function",l=e.pendingProps!==l,f||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l||c!==s)&&bw(e,i,n,s),Hr=!1;var p=e.memoizedState;i.state=p,Iu(e,n,i,r),vu(),c=e.memoizedState,l||p!==c||Hr?(typeof m=="function"&&(mg(e,a,m,n),c=e.memoizedState),(u=Hr||xw(e,a,u,n,p,c,s))?(f||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(e.flags|=4194308)):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=c),i.props=n,i.state=c,i.context=s,n=u):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{i=e.stateNode,ey(t,e),s=e.memoizedProps,f=ls(a,s),i.props=f,m=e.pendingProps,p=i.context,c=a.contextType,u=mo,typeof c=="object"&&c!==null&&(u=Ht(c)),l=a.getDerivedStateFromProps,(c=typeof l=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==m||p!==u)&&bw(e,i,n,u),Hr=!1,p=e.memoizedState,i.state=p,Iu(e,n,i,r),vu();var g=e.memoizedState;s!==m||p!==g||Hr||t!==null&&t.dependencies!==null&&Bf(t.dependencies)?(typeof l=="function"&&(mg(e,a,l,n),g=e.memoizedState),(f=Hr||xw(e,a,f,n,p,g,u)||t!==null&&t.dependencies!==null&&Bf(t.dependencies))?(c||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(n,g,u),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(n,g,u)),typeof i.componentDidUpdate=="function"&&(e.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===t.memoizedProps&&p===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===t.memoizedProps&&p===t.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=g),i.props=n,i.state=g,i.context=u,n=f):(typeof i.componentDidUpdate!="function"||s===t.memoizedProps&&p===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===t.memoizedProps&&p===t.memoizedState||(e.flags|=1024),n=!1)}return i=n,_f(t,e),n=(e.flags&128)!==0,i||n?(i=e.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:i.render(),e.flags|=1,t!==null&&n?(e.child=ss(e,t.child,null,r),e.child=ss(e,null,a,r)):Ft(t,e,a,r),e.memoizedState=i.state,t=e.child):t=cr(t,e,r),t}function Aw(t,e,a,n){return rs(),e.flags|=256,Ft(t,e,a,n),e.child}var gg={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function yg(t){return{baseLanes:t,cachePool:$S()}}function vg(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=ba),t}function j_(t,e,a){var n=e.pendingProps,r=!1,i=(e.flags&128)!==0,s;if((s=i)||(s=t!==null&&t.memoizedState===null?!1:(ot.current&2)!==0),s&&(r=!0,e.flags&=-129),s=(e.flags&32)!==0,e.flags&=-33,t===null){if(be){if(r?jr(e):Kr(e),(t=Ge)?(t=OC(t,Ga),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:li!==null?{id:wn,overflow:Sn}:null,retryLane:536870912,hydrationErrors:null},a=QS(t),a.return=e,e.child=a,qt=e,Ge=null)):t=null,t===null)throw ui(e);return Sy(t)?e.lanes=32:e.lanes=536870912,null}var l=n.children;return n=n.fallback,r?(Kr(e),r=e.mode,l=jf({mode:"hidden",children:l},r),n=es(n,r,a,null),l.return=e,n.return=e,l.sibling=n,e.child=l,n=e.child,n.memoizedState=yg(a),n.childLanes=vg(t,s,a),e.memoizedState=gg,du(null,n)):(jr(e),cy(e,l))}var u=t.memoizedState;if(u!==null&&(l=u.dehydrated,l!==null)){if(i)e.flags&256?(jr(e),e.flags&=-257,e=Ig(t,e,a)):e.memoizedState!==null?(Kr(e),e.child=t.child,e.flags|=128,e=null):(Kr(e),l=n.fallback,r=e.mode,n=jf({mode:"visible",children:n.children},r),l=es(l,r,a,null),l.flags|=2,n.return=e,l.return=e,n.sibling=l,e.child=n,ss(e,t.child,null,a),n=e.child,n.memoizedState=yg(a),n.childLanes=vg(t,s,a),e.memoizedState=gg,e=du(null,n));else if(jr(e),Sy(l)){if(s=l.nextSibling&&l.nextSibling.dataset,s)var c=s.dgst;s=c,n=Error(U(419)),n.stack="",n.digest=s,Ru({value:n,source:null,stack:null}),e=Ig(t,e,a)}else if(pt||Uo(t,e,a,!1),s=(a&t.childLanes)!==0,pt||s){if(s=Oe,s!==null&&(n=bS(s,a),n!==0&&n!==u.retryLane))throw u.retryLane=n,fs(t,n),ca(s,t,n),lv;wy(l)||Qf(),e=Ig(t,e,a)}else wy(l)?(e.flags|=192,e.child=t.child,e=null):(t=u.treeContext,Ge=Ka(l.nextSibling),qt=e,be=!0,ei=null,Ga=!1,t!==null&&ZS(e,t),e=cy(e,n.children),e.flags|=4096);return e}return r?(Kr(e),l=n.fallback,r=e.mode,u=t.child,c=u.sibling,n=rr(u,{mode:"hidden",children:n.children}),n.subtreeFlags=u.subtreeFlags&65011712,c!==null?l=rr(c,l):(l=es(l,r,a,null),l.flags|=2),l.return=e,n.return=e,n.sibling=l,e.child=n,du(null,n),n=e.child,l=t.child.memoizedState,l===null?l=yg(a):(r=l.cachePool,r!==null?(u=ht._currentValue,r=r.parent!==u?{parent:u,pool:u}:r):r=$S(),l={baseLanes:l.baseLanes|a,cachePool:r}),n.memoizedState=l,n.childLanes=vg(t,s,a),e.memoizedState=gg,du(t.child,n)):(jr(e),a=t.child,t=a.sibling,a=rr(a,{mode:"visible",children:n.children}),a.return=e,a.sibling=null,t!==null&&(s=e.deletions,s===null?(e.deletions=[t],e.flags|=16):s.push(t)),e.child=a,e.memoizedState=null,a)}function cy(t,e){return e=jf({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function jf(t,e){return t=xa(22,t,null,e),t.lanes=0,t}function Ig(t,e,a){return ss(e,t.child,null,a),t=cy(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function kw(t,e,a){t.lanes|=e;var n=t.alternate;n!==null&&(n.lanes|=e),Zg(t.return,e,a)}function xg(t,e,a,n,r,i){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:r,treeForkCount:i}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=n,s.tail=a,s.tailMode=r,s.treeForkCount=i)}function K_(t,e,a){var n=e.pendingProps,r=n.revealOrder,i=n.tail;n=n.children;var s=ot.current,l=(s&2)!==0;if(l?(s=s&1|2,e.flags|=128):s&=1,Be(ot,s),Ft(t,e,n,a),n=be?ku:0,!l&&t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&kw(t,a,e);else if(t.tag===19)kw(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(r){case"forwards":for(a=e.child,r=null;a!==null;)t=a.alternate,t!==null&&zf(t)===null&&(r=a),a=a.sibling;a=r,a===null?(r=e.child,e.child=null):(r=a.sibling,a.sibling=null),xg(e,!1,r,a,i,n);break;case"backwards":case"unstable_legacy-backwards":for(a=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&zf(t)===null){e.child=r;break}t=r.sibling,r.sibling=a,a=r,r=t}xg(e,!0,a,null,i,n);break;case"together":xg(e,!1,null,null,void 0,n);break;default:e.memoizedState=null}return e.child}function cr(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),di|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(Uo(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(U(153));if(e.child!==null){for(t=e.child,a=rr(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=rr(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function uv(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Bf(t)))}function CD(t,e,a){switch(e.tag){case 3:Rf(e,e.stateNode.containerInfo),Gr(e,ht,t.memoizedState.cache),rs();break;case 27:case 5:Bg(e);break;case 4:Rf(e,e.stateNode.containerInfo);break;case 10:Gr(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,ny(e),null;break;case 13:var n=e.memoizedState;if(n!==null)return n.dehydrated!==null?(jr(e),e.flags|=128,null):(a&e.child.childLanes)!==0?j_(t,e,a):(jr(e),t=cr(t,e,a),t!==null?t.sibling:null);jr(e);break;case 19:var r=(t.flags&128)!==0;if(n=(a&e.childLanes)!==0,n||(Uo(t,e,a,!1),n=(a&e.childLanes)!==0),r){if(n)return K_(t,e,a);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Be(ot,ot.current),n)break;return null;case 22:return e.lanes=0,G_(t,e,a,e.pendingProps);case 24:Gr(e,ht,t.memoizedState.cache)}return cr(t,e,a)}function W_(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)pt=!0;else{if(!uv(t,a)&&(e.flags&128)===0)return pt=!1,CD(t,e,a);pt=(t.flags&131072)!==0}else pt=!1,be&&(e.flags&1048576)!==0&&YS(e,ku,e.index);switch(e.lanes=0,e.tag){case 16:e:{var n=e.pendingProps;if(t=Zi(e.elementType),e.type=t,typeof t=="function")zy(t)?(n=ls(t,n),e.tag=1,e=Ew(null,e,t,n,a)):(e.tag=0,e=uy(null,e,t,n,a));else{if(t!=null){var r=t.$$typeof;if(r===Ty){e.tag=11,e=Sw(null,e,t,n,a);break e}else if(r===Ey){e.tag=14,e=_w(null,e,t,n,a);break e}}throw e=Og(t)||t,Error(U(306,e,""))}}return e;case 0:return uy(t,e,e.type,e.pendingProps,a);case 1:return n=e.type,r=ls(n,e.pendingProps),Ew(t,e,n,r,a);case 3:e:{if(Rf(e,e.stateNode.containerInfo),t===null)throw Error(U(387));n=e.pendingProps;var i=e.memoizedState;r=i.element,ey(t,e),Iu(e,n,null,a);var s=e.memoizedState;if(n=s.cache,Gr(e,ht,n),n!==i.cache&&Jg(e,[ht],a,!0),vu(),n=s.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:s.cache},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){e=Aw(t,e,n,a);break e}else if(n!==r){r=Ha(Error(U(424)),e),Ru(r),e=Aw(t,e,n,a);break e}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ge=Ka(t.firstChild),qt=e,be=!0,ei=null,Ga=!0,a=a_(e,null,n,a),e.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(rs(),n===r){e=cr(t,e,a);break e}Ft(t,e,n,a)}e=e.child}return e;case 26:return _f(t,e),t===null?(a=Jw(e.type,null,e.pendingProps,null))?e.memoizedState=a:be||(a=e.type,t=e.pendingProps,n=$f($r.current).createElement(a),n[zt]=e,n[da]=t,Gt(n,a,t),At(n),e.stateNode=n):e.memoizedState=Jw(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Bg(e),t===null&&be&&(n=e.stateNode=VC(e.type,e.pendingProps,$r.current),qt=e,Ga=!0,r=Ge,hi(e.type)?(_y=r,Ge=Ka(n.firstChild)):Ge=r),Ft(t,e,e.pendingProps.children,a),_f(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&be&&((r=n=Ge)&&(n=$D(n,e.type,e.pendingProps,Ga),n!==null?(e.stateNode=n,qt=e,Ge=Ka(n.firstChild),Ga=!1,r=!0):r=!1),r||ui(e)),Bg(e),r=e.type,i=e.pendingProps,s=t!==null?t.memoizedProps:null,n=i.children,xy(r,i)?n=null:s!==null&&xy(r,s)&&(e.flags|=32),e.memoizedState!==null&&(r=Yy(t,e,gD,null,null,a),Vu._currentValue=r),_f(t,e),Ft(t,e,n,a),e.child;case 6:return t===null&&be&&((t=a=Ge)&&(a=eP(a,e.pendingProps,Ga),a!==null?(e.stateNode=a,qt=e,Ge=null,t=!0):t=!1),t||ui(e)),null;case 13:return j_(t,e,a);case 4:return Rf(e,e.stateNode.containerInfo),n=e.pendingProps,t===null?e.child=ss(e,null,n,a):Ft(t,e,n,a),e.child;case 11:return Sw(t,e,e.type,e.pendingProps,a);case 7:return Ft(t,e,e.pendingProps,a),e.child;case 8:return Ft(t,e,e.pendingProps.children,a),e.child;case 12:return Ft(t,e,e.pendingProps.children,a),e.child;case 10:return n=e.pendingProps,Gr(e,e.type,n.value),Ft(t,e,n.children,a),e.child;case 9:return r=e.type._context,n=e.pendingProps.children,is(e),r=Ht(r),n=n(r),e.flags|=1,Ft(t,e,n,a),e.child;case 14:return _w(t,e,e.type,e.pendingProps,a);case 15:return H_(t,e,e.type,e.pendingProps,a);case 19:return K_(t,e,a);case 31:return _D(t,e,a);case 22:return G_(t,e,a,e.pendingProps);case 24:return is(e),n=Ht(ht),t===null?(r=jy(),r===null&&(r=Oe,i=Gy(),r.pooledCache=i,i.refCount++,i!==null&&(r.pooledCacheLanes|=a),r=i),e.memoizedState={parent:n,cache:r},Wy(e),Gr(e,ht,r)):((t.lanes&a)!==0&&(ey(t,e),Iu(e,null,null,a),vu()),r=t.memoizedState,i=e.memoizedState,r.parent!==n?(r={parent:n,cache:n},e.memoizedState=r,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=r),Gr(e,ht,n)):(n=i.cache,Gr(e,ht,n),n!==r.cache&&Jg(e,[ht],a,!0))),Ft(t,e,e.pendingProps.children,a),e.child;case 29:throw e.pendingProps}throw Error(U(156,e.tag))}function Qn(t){t.flags|=4}function bg(t,e,a,n,r){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(r&335544128)===r)if(t.stateNode.complete)t.flags|=8192;else if(yC())t.flags|=8192;else throw as=Uf,Ky}else t.flags&=-16777217}function Rw(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!FC(e))if(yC())t.flags|=8192;else throw as=Uf,Ky}function lf(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?vS():536870912,t.lanes|=e,Do|=e)}function ru(t,e){if(!be)switch(t.tailMode){case"hidden":e=t.tail;for(var a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:n.sibling=null}}function He(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,n=0;if(e)for(var r=t.child;r!==null;)a|=r.lanes|r.childLanes,n|=r.subtreeFlags&65011712,n|=r.flags&65011712,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)a|=r.lanes|r.childLanes,n|=r.subtreeFlags,n|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=n,t.childLanes=a,e}function LD(t,e,a){var n=e.pendingProps;switch(Hy(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return He(e),null;case 1:return He(e),null;case 3:return a=e.stateNode,n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),ir(ht),Lo(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(ao(e)?Qn(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,fg())),He(e),null;case 26:var r=e.type,i=e.memoizedState;return t===null?(Qn(e),i!==null?(He(e),Rw(e,i)):(He(e),bg(e,r,null,n,a))):i?i!==t.memoizedState?(Qn(e),He(e),Rw(e,i)):(He(e),e.flags&=-16777217):(t=t.memoizedProps,t!==n&&Qn(e),He(e),bg(e,r,t,n,a)),null;case 27:if(Df(e),a=$r.current,r=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&Qn(e);else{if(!n){if(e.stateNode===null)throw Error(U(166));return He(e),null}t=Cn.current,ao(e)?sw(e,t):(t=VC(r,n,a),e.stateNode=t,Qn(e))}return He(e),null;case 5:if(Df(e),r=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&Qn(e);else{if(!n){if(e.stateNode===null)throw Error(U(166));return He(e),null}if(i=Cn.current,ao(e))sw(e,i);else{var s=$f($r.current);switch(i){case 1:i=s.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:i=s.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":i=s.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":i=s.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":i=s.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof n.is=="string"?s.createElement("select",{is:n.is}):s.createElement("select"),n.multiple?i.multiple=!0:n.size&&(i.size=n.size);break;default:i=typeof n.is=="string"?s.createElement(r,{is:n.is}):s.createElement(r)}}i[zt]=e,i[da]=n;e:for(s=e.child;s!==null;){if(s.tag===5||s.tag===6)i.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===e)break e;for(;s.sibling===null;){if(s.return===null||s.return===e)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}e.stateNode=i;e:switch(Gt(i,r,n),r){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&Qn(e)}}return He(e),bg(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==n&&Qn(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(U(166));if(t=$r.current,ao(e)){if(t=e.stateNode,a=e.memoizedProps,n=null,r=qt,r!==null)switch(r.tag){case 27:case 5:n=r.memoizedProps}t[zt]=e,t=!!(t.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||PC(t.nodeValue,a)),t||ui(e,!0)}else t=$f(t).createTextNode(n),t[zt]=e,e.stateNode=t}return He(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(n=ao(e),a!==null){if(t===null){if(!n)throw Error(U(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(U(557));t[zt]=e}else rs(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;He(e),t=!1}else a=fg(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(Ia(e),e):(Ia(e),null);if((e.flags&128)!==0)throw Error(U(558))}return He(e),null;case 13:if(n=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(r=ao(e),n!==null&&n.dehydrated!==null){if(t===null){if(!r)throw Error(U(318));if(r=e.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(U(317));r[zt]=e}else rs(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;He(e),r=!1}else r=fg(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=r),r=!0;if(!r)return e.flags&256?(Ia(e),e):(Ia(e),null)}return Ia(e),(e.flags&128)!==0?(e.lanes=a,e):(a=n!==null,t=t!==null&&t.memoizedState!==null,a&&(n=e.child,r=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(r=n.alternate.memoizedState.cachePool.pool),i=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(i=n.memoizedState.cachePool.pool),i!==r&&(n.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),lf(e,e.updateQueue),He(e),null);case 4:return Lo(),t===null&&gv(e.stateNode.containerInfo),He(e),null;case 10:return ir(e.type),He(e),null;case 19:if(kt(ot),n=e.memoizedState,n===null)return He(e),null;if(r=(e.flags&128)!==0,i=n.rendering,i===null)if(r)ru(n,!1);else{if(nt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(i=zf(t),i!==null){for(e.flags|=128,ru(n,!1),t=i.updateQueue,e.updateQueue=t,lf(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)XS(a,t),a=a.sibling;return Be(ot,ot.current&1|2),be&&$n(e,n.treeForkCount),e.child}t=t.sibling}n.tail!==null&&wa()>Wf&&(e.flags|=128,r=!0,ru(n,!1),e.lanes=4194304)}else{if(!r)if(t=zf(i),t!==null){if(e.flags|=128,r=!0,t=t.updateQueue,e.updateQueue=t,lf(e,t),ru(n,!0),n.tail===null&&n.tailMode==="hidden"&&!i.alternate&&!be)return He(e),null}else 2*wa()-n.renderingStartTime>Wf&&a!==536870912&&(e.flags|=128,r=!0,ru(n,!1),e.lanes=4194304);n.isBackwards?(i.sibling=e.child,e.child=i):(t=n.last,t!==null?t.sibling=i:e.child=i,n.last=i)}return n.tail!==null?(t=n.tail,n.rendering=t,n.tail=t.sibling,n.renderingStartTime=wa(),t.sibling=null,a=ot.current,Be(ot,r?a&1|2:a&1),be&&$n(e,n.treeForkCount),t):(He(e),null);case 22:case 23:return Ia(e),Xy(),n=e.memoizedState!==null,t!==null?t.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(a&536870912)!==0&&(e.flags&128)===0&&(He(e),e.subtreeFlags&6&&(e.flags|=8192)):He(e),a=e.updateQueue,a!==null&&lf(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==a&&(e.flags|=2048),t!==null&&kt(ts),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),ir(ht),He(e),null;case 25:return null;case 30:return null}throw Error(U(156,e.tag))}function TD(t,e){switch(Hy(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ir(ht),Lo(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Df(e),null;case 31:if(e.memoizedState!==null){if(Ia(e),e.alternate===null)throw Error(U(340));rs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Ia(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(U(340));rs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return kt(ot),null;case 4:return Lo(),null;case 10:return ir(e.type),null;case 22:case 23:return Ia(e),Xy(),t!==null&&kt(ts),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return ir(ht),null;case 25:return null;default:return null}}function X_(t,e){switch(Hy(e),e.tag){case 3:ir(ht),Lo();break;case 26:case 27:case 5:Df(e);break;case 4:Lo();break;case 31:e.memoizedState!==null&&Ia(e);break;case 13:Ia(e);break;case 19:kt(ot);break;case 10:ir(e.type);break;case 22:case 23:Ia(e),Xy(),t!==null&&kt(ts);break;case 24:ir(ht)}}function Xu(t,e){try{var a=e.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var r=n.next;a=r;do{if((a.tag&t)===t){n=void 0;var i=a.create,s=a.inst;n=i(),s.destroy=n}a=a.next}while(a!==r)}}catch(l){Re(e,e.return,l)}}function ci(t,e,a){try{var n=e.updateQueue,r=n!==null?n.lastEffect:null;if(r!==null){var i=r.next;n=i;do{if((n.tag&t)===t){var s=n.inst,l=s.destroy;if(l!==void 0){s.destroy=void 0,r=e;var u=a,c=l;try{c()}catch(f){Re(r,u,f)}}}n=n.next}while(n!==i)}}catch(f){Re(e,e.return,f)}}function Q_(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{r_(e,a)}catch(n){Re(t,t.return,n)}}}function Y_(t,e,a){a.props=ls(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(n){Re(t,e,n)}}function bu(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var n=t.stateNode;break;case 30:n=t.stateNode;break;default:n=t.stateNode}typeof a=="function"?t.refCleanup=a(n):a.current=n}}catch(r){Re(t,e,r)}}function _n(t,e){var a=t.ref,n=t.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(r){Re(t,e,r)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(r){Re(t,e,r)}else a.current=null}function Z_(t){var e=t.type,a=t.memoizedProps,n=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(r){Re(t,t.return,r)}}function wg(t,e,a){try{var n=t.stateNode;WD(n,t.type,a,e),n[da]=e}catch(r){Re(t,t.return,r)}}function J_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&hi(t.type)||t.tag===4}function Sg(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||J_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&hi(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function dy(t,e,a){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(t),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=ar));else if(n!==4&&(n===27&&hi(t.type)&&(a=t.stateNode,e=null),t=t.child,t!==null))for(dy(t,e,a),t=t.sibling;t!==null;)dy(t,e,a),t=t.sibling}function Kf(t,e,a){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?a.insertBefore(t,e):a.appendChild(t);else if(n!==4&&(n===27&&hi(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Kf(t,e,a),t=t.sibling;t!==null;)Kf(t,e,a),t=t.sibling}function $_(t){var e=t.stateNode,a=t.memoizedProps;try{for(var n=t.type,r=e.attributes;r.length;)e.removeAttributeNode(r[0]);Gt(e,n,a),e[zt]=t,e[da]=a}catch(i){Re(t,t.return,i)}}var er=!1,ft=!1,_g=!1,Dw=typeof WeakSet=="function"?WeakSet:Set,Et=null;function ED(t,e){if(t=t.containerInfo,vy=nh,t=FS(t),By(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var r=n.anchorOffset,i=n.focusNode;n=n.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break e}var s=0,l=-1,u=-1,c=0,f=0,m=t,p=null;t:for(;;){for(var g;m!==a||r!==0&&m.nodeType!==3||(l=s+r),m!==i||n!==0&&m.nodeType!==3||(u=s+n),m.nodeType===3&&(s+=m.nodeValue.length),(g=m.firstChild)!==null;)p=m,m=g;for(;;){if(m===t)break t;if(p===a&&++c===r&&(l=s),p===i&&++f===n&&(u=s),(g=m.nextSibling)!==null)break;m=p,p=m.parentNode}m=g}a=l===-1||u===-1?null:{start:l,end:u}}else a=null}a=a||{start:0,end:0}}else a=null;for(Iy={focusedElem:t,selectionRange:a},nh=!1,Et=e;Et!==null;)if(e=Et,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Et=t;else for(;Et!==null;){switch(e=Et,i=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)r=t[a],r.ref.impl=r.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&i!==null){t=void 0,a=e,r=i.memoizedProps,i=i.memoizedState,n=a.stateNode;try{var A=ls(a.type,r);t=n.getSnapshotBeforeUpdate(A,i),n.__reactInternalSnapshotBeforeUpdate=t}catch(k){Re(a,a.return,k)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,a=t.nodeType,a===9)by(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":by(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(U(163))}if(t=e.sibling,t!==null){t.return=e.return,Et=t;break}Et=e.return}}function eC(t,e,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Zn(t,a),n&4&&Xu(5,a);break;case 1:if(Zn(t,a),n&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(s){Re(a,a.return,s)}else{var r=ls(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(r,e,t.__reactInternalSnapshotBeforeUpdate)}catch(s){Re(a,a.return,s)}}n&64&&Q_(a),n&512&&bu(a,a.return);break;case 3:if(Zn(t,a),n&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{r_(t,e)}catch(s){Re(a,a.return,s)}}break;case 27:e===null&&n&4&&$_(a);case 26:case 5:Zn(t,a),e===null&&n&4&&Z_(a),n&512&&bu(a,a.return);break;case 12:Zn(t,a);break;case 31:Zn(t,a),n&4&&nC(t,a);break;case 13:Zn(t,a),n&4&&rC(t,a),n&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=VD.bind(null,a),tP(t,a))));break;case 22:if(n=a.memoizedState!==null||er,!n){e=e!==null&&e.memoizedState!==null||ft,r=er;var i=ft;er=n,(ft=e)&&!i?Jn(t,a,(a.subtreeFlags&8772)!==0):Zn(t,a),er=r,ft=i}break;case 30:break;default:Zn(t,a)}}function tC(t){var e=t.alternate;e!==null&&(t.alternate=null,tC(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Dy(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Qe=null,la=!1;function Yn(t,e,a){for(a=a.child;a!==null;)aC(t,e,a),a=a.sibling}function aC(t,e,a){if(Sa&&typeof Sa.onCommitFiberUnmount=="function")try{Sa.onCommitFiberUnmount(zu,a)}catch{}switch(a.tag){case 26:ft||_n(a,e),Yn(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ft||_n(a,e);var n=Qe,r=la;hi(a.type)&&(Qe=a.stateNode,la=!1),Yn(t,e,a),Cu(a.stateNode),Qe=n,la=r;break;case 5:ft||_n(a,e);case 6:if(n=Qe,r=la,Qe=null,Yn(t,e,a),Qe=n,la=r,Qe!==null)if(la)try{(Qe.nodeType===9?Qe.body:Qe.nodeName==="HTML"?Qe.ownerDocument.body:Qe).removeChild(a.stateNode)}catch(i){Re(a,e,i)}else try{Qe.removeChild(a.stateNode)}catch(i){Re(a,e,i)}break;case 18:Qe!==null&&(la?(t=Qe,Ww(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Oo(t)):Ww(Qe,a.stateNode));break;case 4:n=Qe,r=la,Qe=a.stateNode.containerInfo,la=!0,Yn(t,e,a),Qe=n,la=r;break;case 0:case 11:case 14:case 15:ci(2,a,e),ft||ci(4,a,e),Yn(t,e,a);break;case 1:ft||(_n(a,e),n=a.stateNode,typeof n.componentWillUnmount=="function"&&Y_(a,e,n)),Yn(t,e,a);break;case 21:Yn(t,e,a);break;case 22:ft=(n=ft)||a.memoizedState!==null,Yn(t,e,a),ft=n;break;default:Yn(t,e,a)}}function nC(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Oo(t)}catch(a){Re(e,e.return,a)}}}function rC(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Oo(t)}catch(a){Re(e,e.return,a)}}function AD(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Dw),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Dw),e;default:throw Error(U(435,t.tag))}}function uf(t,e){var a=AD(t);e.forEach(function(n){if(!a.has(n)){a.add(n);var r=BD.bind(null,t,n);n.then(r,r)}})}function sa(t,e){var a=e.deletions;if(a!==null)for(var n=0;n<a.length;n++){var r=a[n],i=t,s=e,l=s;e:for(;l!==null;){switch(l.tag){case 27:if(hi(l.type)){Qe=l.stateNode,la=!1;break e}break;case 5:Qe=l.stateNode,la=!1;break e;case 3:case 4:Qe=l.stateNode.containerInfo,la=!0;break e}l=l.return}if(Qe===null)throw Error(U(160));aC(i,s,r),Qe=null,la=!1,i=r.alternate,i!==null&&(i.return=null),r.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)iC(e,t),e=e.sibling}var sn=null;function iC(t,e){var a=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:sa(e,t),oa(t),n&4&&(ci(3,t,t.return),Xu(3,t),ci(5,t,t.return));break;case 1:sa(e,t),oa(t),n&512&&(ft||a===null||_n(a,a.return)),n&64&&er&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var r=sn;if(sa(e,t),oa(t),n&512&&(ft||a===null||_n(a,a.return)),n&4){var i=a!==null?a.memoizedState:null;if(n=t.memoizedState,a===null)if(n===null)if(t.stateNode===null){e:{n=t.type,a=t.memoizedProps,r=r.ownerDocument||r;t:switch(n){case"title":i=r.getElementsByTagName("title")[0],(!i||i[Gu]||i[zt]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=r.createElement(n),r.head.insertBefore(i,r.querySelector("head > title"))),Gt(i,n,a),i[zt]=t,At(i),n=i;break e;case"link":var s=eS("link","href",r).get(n+(a.href||""));if(s){for(var l=0;l<s.length;l++)if(i=s[l],i.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&i.getAttribute("rel")===(a.rel==null?null:a.rel)&&i.getAttribute("title")===(a.title==null?null:a.title)&&i.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){s.splice(l,1);break t}}i=r.createElement(n),Gt(i,n,a),r.head.appendChild(i);break;case"meta":if(s=eS("meta","content",r).get(n+(a.content||""))){for(l=0;l<s.length;l++)if(i=s[l],i.getAttribute("content")===(a.content==null?null:""+a.content)&&i.getAttribute("name")===(a.name==null?null:a.name)&&i.getAttribute("property")===(a.property==null?null:a.property)&&i.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&i.getAttribute("charset")===(a.charSet==null?null:a.charSet)){s.splice(l,1);break t}}i=r.createElement(n),Gt(i,n,a),r.head.appendChild(i);break;default:throw Error(U(468,n))}i[zt]=t,At(i),n=i}t.stateNode=n}else tS(r,t.type,t.stateNode);else t.stateNode=$w(r,n,t.memoizedProps);else i!==n?(i===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):i.count--,n===null?tS(r,t.type,t.stateNode):$w(r,n,t.memoizedProps)):n===null&&t.stateNode!==null&&wg(t,t.memoizedProps,a.memoizedProps)}break;case 27:sa(e,t),oa(t),n&512&&(ft||a===null||_n(a,a.return)),a!==null&&n&4&&wg(t,t.memoizedProps,a.memoizedProps);break;case 5:if(sa(e,t),oa(t),n&512&&(ft||a===null||_n(a,a.return)),t.flags&32){r=t.stateNode;try{Eo(r,"")}catch(A){Re(t,t.return,A)}}n&4&&t.stateNode!=null&&(r=t.memoizedProps,wg(t,r,a!==null?a.memoizedProps:r)),n&1024&&(_g=!0);break;case 6:if(sa(e,t),oa(t),n&4){if(t.stateNode===null)throw Error(U(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n}catch(A){Re(t,t.return,A)}}break;case 3:if(Tf=null,r=sn,sn=eh(e.containerInfo),sa(e,t),sn=r,oa(t),n&4&&a!==null&&a.memoizedState.isDehydrated)try{Oo(e.containerInfo)}catch(A){Re(t,t.return,A)}_g&&(_g=!1,sC(t));break;case 4:n=sn,sn=eh(t.stateNode.containerInfo),sa(e,t),oa(t),sn=n;break;case 12:sa(e,t),oa(t);break;case 31:sa(e,t),oa(t),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,uf(t,n)));break;case 13:sa(e,t),oa(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(gh=wa()),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,uf(t,n)));break;case 22:r=t.memoizedState!==null;var u=a!==null&&a.memoizedState!==null,c=er,f=ft;if(er=c||r,ft=f||u,sa(e,t),ft=f,er=c,oa(t),n&8192)e:for(e=t.stateNode,e._visibility=r?e._visibility&-2:e._visibility|1,r&&(a===null||u||er||ft||Ji(t)),a=null,e=t;;){if(e.tag===5||e.tag===26){if(a===null){u=a=e;try{if(i=u.stateNode,r)s=i.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none";else{l=u.stateNode;var m=u.memoizedProps.style,p=m!=null&&m.hasOwnProperty("display")?m.display:null;l.style.display=p==null||typeof p=="boolean"?"":(""+p).trim()}}catch(A){Re(u,u.return,A)}}}else if(e.tag===6){if(a===null){u=e;try{u.stateNode.nodeValue=r?"":u.memoizedProps}catch(A){Re(u,u.return,A)}}}else if(e.tag===18){if(a===null){u=e;try{var g=u.stateNode;r?Xw(g,!0):Xw(u.stateNode,!1)}catch(A){Re(u,u.return,A)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;a===e&&(a=null),e=e.return}a===e&&(a=null),e.sibling.return=e.return,e=e.sibling}n&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,uf(t,a))));break;case 19:sa(e,t),oa(t),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,uf(t,n)));break;case 30:break;case 21:break;default:sa(e,t),oa(t)}}function oa(t){var e=t.flags;if(e&2){try{for(var a,n=t.return;n!==null;){if(J_(n)){a=n;break}n=n.return}if(a==null)throw Error(U(160));switch(a.tag){case 27:var r=a.stateNode,i=Sg(t);Kf(t,i,r);break;case 5:var s=a.stateNode;a.flags&32&&(Eo(s,""),a.flags&=-33);var l=Sg(t);Kf(t,l,s);break;case 3:case 4:var u=a.stateNode.containerInfo,c=Sg(t);dy(t,c,u);break;default:throw Error(U(161))}}catch(f){Re(t,t.return,f)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function sC(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;sC(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function Zn(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)eC(t,e.alternate,e),e=e.sibling}function Ji(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:ci(4,e,e.return),Ji(e);break;case 1:_n(e,e.return);var a=e.stateNode;typeof a.componentWillUnmount=="function"&&Y_(e,e.return,a),Ji(e);break;case 27:Cu(e.stateNode);case 26:case 5:_n(e,e.return),Ji(e);break;case 22:e.memoizedState===null&&Ji(e);break;case 30:Ji(e);break;default:Ji(e)}t=t.sibling}}function Jn(t,e,a){for(a=a&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var n=e.alternate,r=t,i=e,s=i.flags;switch(i.tag){case 0:case 11:case 15:Jn(r,i,a),Xu(4,i);break;case 1:if(Jn(r,i,a),n=i,r=n.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(c){Re(n,n.return,c)}if(n=i,r=n.updateQueue,r!==null){var l=n.stateNode;try{var u=r.shared.hiddenCallbacks;if(u!==null)for(r.shared.hiddenCallbacks=null,r=0;r<u.length;r++)n_(u[r],l)}catch(c){Re(n,n.return,c)}}a&&s&64&&Q_(i),bu(i,i.return);break;case 27:$_(i);case 26:case 5:Jn(r,i,a),a&&n===null&&s&4&&Z_(i),bu(i,i.return);break;case 12:Jn(r,i,a);break;case 31:Jn(r,i,a),a&&s&4&&nC(r,i);break;case 13:Jn(r,i,a),a&&s&4&&rC(r,i);break;case 22:i.memoizedState===null&&Jn(r,i,a),bu(i,i.return);break;case 30:break;default:Jn(r,i,a)}e=e.sibling}}function cv(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Ku(a))}function dv(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Ku(t))}function rn(t,e,a,n){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)oC(t,e,a,n),e=e.sibling}function oC(t,e,a,n){var r=e.flags;switch(e.tag){case 0:case 11:case 15:rn(t,e,a,n),r&2048&&Xu(9,e);break;case 1:rn(t,e,a,n);break;case 3:rn(t,e,a,n),r&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Ku(t)));break;case 12:if(r&2048){rn(t,e,a,n),t=e.stateNode;try{var i=e.memoizedProps,s=i.id,l=i.onPostCommit;typeof l=="function"&&l(s,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(u){Re(e,e.return,u)}}else rn(t,e,a,n);break;case 31:rn(t,e,a,n);break;case 13:rn(t,e,a,n);break;case 23:break;case 22:i=e.stateNode,s=e.alternate,e.memoizedState!==null?i._visibility&2?rn(t,e,a,n):wu(t,e):i._visibility&2?rn(t,e,a,n):(i._visibility|=2,ro(t,e,a,n,(e.subtreeFlags&10256)!==0||!1)),r&2048&&cv(s,e);break;case 24:rn(t,e,a,n),r&2048&&dv(e.alternate,e);break;default:rn(t,e,a,n)}}function ro(t,e,a,n,r){for(r=r&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var i=t,s=e,l=a,u=n,c=s.flags;switch(s.tag){case 0:case 11:case 15:ro(i,s,l,u,r),Xu(8,s);break;case 23:break;case 22:var f=s.stateNode;s.memoizedState!==null?f._visibility&2?ro(i,s,l,u,r):wu(i,s):(f._visibility|=2,ro(i,s,l,u,r)),r&&c&2048&&cv(s.alternate,s);break;case 24:ro(i,s,l,u,r),r&&c&2048&&dv(s.alternate,s);break;default:ro(i,s,l,u,r)}e=e.sibling}}function wu(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,n=e,r=n.flags;switch(n.tag){case 22:wu(a,n),r&2048&&cv(n.alternate,n);break;case 24:wu(a,n),r&2048&&dv(n.alternate,n);break;default:wu(a,n)}e=e.sibling}}var fu=8192;function no(t,e,a){if(t.subtreeFlags&fu)for(t=t.child;t!==null;)lC(t,e,a),t=t.sibling}function lC(t,e,a){switch(t.tag){case 26:no(t,e,a),t.flags&fu&&t.memoizedState!==null&&hP(a,sn,t.memoizedState,t.memoizedProps);break;case 5:no(t,e,a);break;case 3:case 4:var n=sn;sn=eh(t.stateNode.containerInfo),no(t,e,a),sn=n;break;case 22:t.memoizedState===null&&(n=t.alternate,n!==null&&n.memoizedState!==null?(n=fu,fu=16777216,no(t,e,a),fu=n):no(t,e,a));break;default:no(t,e,a)}}function uC(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function iu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];Et=n,dC(n,t)}uC(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)cC(t),t=t.sibling}function cC(t){switch(t.tag){case 0:case 11:case 15:iu(t),t.flags&2048&&ci(9,t,t.return);break;case 3:iu(t);break;case 12:iu(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Cf(t)):iu(t);break;default:iu(t)}}function Cf(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];Et=n,dC(n,t)}uC(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:ci(8,e,e.return),Cf(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,Cf(e));break;default:Cf(e)}t=t.sibling}}function dC(t,e){for(;Et!==null;){var a=Et;switch(a.tag){case 0:case 11:case 15:ci(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Ku(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,Et=n;else e:for(a=t;Et!==null;){n=Et;var r=n.sibling,i=n.return;if(tC(n),n===a){Et=null;break e}if(r!==null){r.return=i,Et=r;break e}Et=i}}}var kD={getCacheForType:function(t){var e=Ht(ht),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return Ht(ht).controller.signal}},RD=typeof WeakMap=="function"?WeakMap:Map,Te=0,Oe=null,ge=null,ye=0,ke=0,va=null,Yr=!1,zo=!1,fv=!1,dr=0,nt=0,di=0,ns=0,hv=0,ba=0,Do=0,Su=null,ua=null,fy=!1,gh=0,fC=0,Wf=1/0,Xf=null,ni=null,bt=0,ri=null,Po=null,sr=0,hy=0,py=null,hC=null,_u=0,my=null;function Ca(){return(Te&2)!==0&&ye!==0?ye&-ye:se.T!==null?mv():wS()}function pC(){if(ba===0)if((ye&536870912)===0||be){var t=Jd;Jd<<=1,(Jd&3932160)===0&&(Jd=262144),ba=t}else ba=536870912;return t=Ta.current,t!==null&&(t.flags|=32),ba}function ca(t,e,a){(t===Oe&&(ke===2||ke===9)||t.cancelPendingCommit!==null)&&(No(t,0),Zr(t,ye,ba,!1)),Hu(t,a),((Te&2)===0||t!==Oe)&&(t===Oe&&((Te&2)===0&&(ns|=a),nt===4&&Zr(t,ye,ba,!1)),Tn(t))}function mC(t,e,a){if((Te&6)!==0)throw Error(U(327));var n=!a&&(e&127)===0&&(e&t.expiredLanes)===0||qu(t,e),r=n?ND(t,e):Cg(t,e,!0),i=n;do{if(r===0){zo&&!n&&Zr(t,e,0,!1);break}else{if(a=t.current.alternate,i&&!DD(a)){r=Cg(t,e,!1),i=!1;continue}if(r===2){if(i=e,t.errorRecoveryDisabledLanes&i)var s=0;else s=t.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){e=s;e:{var l=t;r=Su;var u=l.current.memoizedState.isDehydrated;if(u&&(No(l,s).flags|=256),s=Cg(l,s,!1),s!==2){if(fv&&!u){l.errorRecoveryDisabledLanes|=i,ns|=i,r=4;break e}i=ua,ua=r,i!==null&&(ua===null?ua=i:ua.push.apply(ua,i))}r=s}if(i=!1,r!==2)continue}}if(r===1){No(t,0),Zr(t,e,0,!0);break}e:{switch(n=t,i=r,i){case 0:case 1:throw Error(U(345));case 4:if((e&4194048)!==e)break;case 6:Zr(n,e,ba,!Yr);break e;case 2:ua=null;break;case 3:case 5:break;default:throw Error(U(329))}if((e&62914560)===e&&(r=gh+300-wa(),10<r)){if(Zr(n,e,ba,!Yr),ih(n,0,!0)!==0)break e;sr=e,n.timeoutHandle=MC(Pw.bind(null,n,a,ua,Xf,fy,e,ba,ns,Do,Yr,i,"Throttled",-0,0),r);break e}Pw(n,a,ua,Xf,fy,e,ba,ns,Do,Yr,i,null,-0,0)}}break}while(!0);Tn(t)}function Pw(t,e,a,n,r,i,s,l,u,c,f,m,p,g){if(t.timeoutHandle=-1,m=e.subtreeFlags,m&8192||(m&16785408)===16785408){m={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ar},lC(e,i,m);var A=(i&62914560)===i?gh-wa():(i&4194048)===i?fC-wa():0;if(A=pP(m,A),A!==null){sr=i,t.cancelPendingCommit=A(Mw.bind(null,t,e,i,a,n,r,s,l,u,f,m,null,p,g)),Zr(t,i,s,!c);return}}Mw(t,e,i,a,n,r,s,l,u)}function DD(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var r=a[n],i=r.getSnapshot;r=r.value;try{if(!La(i(),r))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Zr(t,e,a,n){e&=~hv,e&=~ns,t.suspendedLanes|=e,t.pingedLanes&=~e,n&&(t.warmLanes|=e),n=t.expirationTimes;for(var r=e;0<r;){var i=31-_a(r),s=1<<i;n[i]=-1,r&=~s}a!==0&&IS(t,a,e)}function yh(){return(Te&6)===0?(Qu(0,!1),!1):!0}function pv(){if(ge!==null){if(ke===0)var t=ge.return;else t=ge,nr=hs=null,$y(t),So=null,Du=0,t=ge;for(;t!==null;)X_(t.alternate,t),t=t.return;ge=null}}function No(t,e){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,YD(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),sr=0,pv(),Oe=t,ge=a=rr(t.current,null),ye=e,ke=0,va=null,Yr=!1,zo=qu(t,e),fv=!1,Do=ba=hv=ns=di=nt=0,ua=Su=null,fy=!1,(e&8)!==0&&(e|=e&32);var n=t.entangledLanes;if(n!==0)for(t=t.entanglements,n&=e;0<n;){var r=31-_a(n),i=1<<r;e|=t[r],n&=~i}return dr=e,uh(),a}function gC(t,e){ce=null,se.H=Nu,e===Fo||e===dh?(e=dw(),ke=3):e===Ky?(e=dw(),ke=4):ke=e===lv?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,va=e,ge===null&&(nt=1,Gf(t,Ha(e,t.current)))}function yC(){var t=Ta.current;return t===null?!0:(ye&4194048)===ye?ja===null:(ye&62914560)===ye||(ye&536870912)!==0?t===ja:!1}function vC(){var t=se.H;return se.H=Nu,t===null?Nu:t}function IC(){var t=se.A;return se.A=kD,t}function Qf(){nt=4,Yr||(ye&4194048)!==ye&&Ta.current!==null||(zo=!0),(di&134217727)===0&&(ns&134217727)===0||Oe===null||Zr(Oe,ye,ba,!1)}function Cg(t,e,a){var n=Te;Te|=2;var r=vC(),i=IC();(Oe!==t||ye!==e)&&(Xf=null,No(t,e)),e=!1;var s=nt;e:do try{if(ke!==0&&ge!==null){var l=ge,u=va;switch(ke){case 8:pv(),s=6;break e;case 3:case 2:case 9:case 6:Ta.current===null&&(e=!0);var c=ke;if(ke=0,va=null,vo(t,l,u,c),a&&zo){s=0;break e}break;default:c=ke,ke=0,va=null,vo(t,l,u,c)}}PD(),s=nt;break}catch(f){gC(t,f)}while(!0);return e&&t.shellSuspendCounter++,nr=hs=null,Te=n,se.H=r,se.A=i,ge===null&&(Oe=null,ye=0,uh()),s}function PD(){for(;ge!==null;)xC(ge)}function ND(t,e){var a=Te;Te|=2;var n=vC(),r=IC();Oe!==t||ye!==e?(Xf=null,Wf=wa()+500,No(t,e)):zo=qu(t,e);e:do try{if(ke!==0&&ge!==null){e=ge;var i=va;t:switch(ke){case 1:ke=0,va=null,vo(t,e,i,1);break;case 2:case 9:if(cw(i)){ke=0,va=null,Nw(e);break}e=function(){ke!==2&&ke!==9||Oe!==t||(ke=7),Tn(t)},i.then(e,e);break e;case 3:ke=7;break e;case 4:ke=5;break e;case 7:cw(i)?(ke=0,va=null,Nw(e)):(ke=0,va=null,vo(t,e,i,7));break;case 5:var s=null;switch(ge.tag){case 26:s=ge.memoizedState;case 5:case 27:var l=ge;if(s?FC(s):l.stateNode.complete){ke=0,va=null;var u=l.sibling;if(u!==null)ge=u;else{var c=l.return;c!==null?(ge=c,vh(c)):ge=null}break t}}ke=0,va=null,vo(t,e,i,5);break;case 6:ke=0,va=null,vo(t,e,i,6);break;case 8:pv(),nt=6;break e;default:throw Error(U(462))}}MD();break}catch(f){gC(t,f)}while(!0);return nr=hs=null,se.H=n,se.A=r,Te=a,ge!==null?0:(Oe=null,ye=0,uh(),nt)}function MD(){for(;ge!==null&&!rR();)xC(ge)}function xC(t){var e=W_(t.alternate,t,dr);t.memoizedProps=t.pendingProps,e===null?vh(t):ge=e}function Nw(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=Tw(a,e,e.pendingProps,e.type,void 0,ye);break;case 11:e=Tw(a,e,e.pendingProps,e.type.render,e.ref,ye);break;case 5:$y(e);default:X_(a,e),e=ge=XS(e,dr),e=W_(a,e,dr)}t.memoizedProps=t.pendingProps,e===null?vh(t):ge=e}function vo(t,e,a,n){nr=hs=null,$y(e),So=null,Du=0;var r=e.return;try{if(SD(t,r,e,a,ye)){nt=1,Gf(t,Ha(a,t.current)),ge=null;return}}catch(i){if(r!==null)throw ge=r,i;nt=1,Gf(t,Ha(a,t.current)),ge=null;return}e.flags&32768?(be||n===1?t=!0:zo||(ye&536870912)!==0?t=!1:(Yr=t=!0,(n===2||n===9||n===3||n===6)&&(n=Ta.current,n!==null&&n.tag===13&&(n.flags|=16384))),bC(e,t)):vh(e)}function vh(t){var e=t;do{if((e.flags&32768)!==0){bC(e,Yr);return}t=e.return;var a=LD(e.alternate,e,dr);if(a!==null){ge=a;return}if(e=e.sibling,e!==null){ge=e;return}ge=e=t}while(e!==null);nt===0&&(nt=5)}function bC(t,e){do{var a=TD(t.alternate,t);if(a!==null){a.flags&=32767,ge=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){ge=t;return}ge=t=a}while(t!==null);nt=6,ge=null}function Mw(t,e,a,n,r,i,s,l,u){t.cancelPendingCommit=null;do Ih();while(bt!==0);if((Te&6)!==0)throw Error(U(327));if(e!==null){if(e===t.current)throw Error(U(177));if(i=e.lanes|e.childLanes,i|=Uy,pR(t,a,i,s,l,u),t===Oe&&(ge=Oe=null,ye=0),Po=e,ri=t,sr=a,hy=i,py=r,hC=n,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,UD(Pf,function(){return LC(),null})):(t.callbackNode=null,t.callbackPriority=0),n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=se.T,se.T=null,r=Ee.p,Ee.p=2,s=Te,Te|=4;try{ED(t,e,a)}finally{Te=s,Ee.p=r,se.T=n}}bt=1,wC(),SC(),_C()}}function wC(){if(bt===1){bt=0;var t=ri,e=Po,a=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||a){a=se.T,se.T=null;var n=Ee.p;Ee.p=2;var r=Te;Te|=4;try{iC(e,t);var i=Iy,s=FS(t.containerInfo),l=i.focusedElem,u=i.selectionRange;if(s!==l&&l&&l.ownerDocument&&US(l.ownerDocument.documentElement,l)){if(u!==null&&By(l)){var c=u.start,f=u.end;if(f===void 0&&(f=c),"selectionStart"in l)l.selectionStart=c,l.selectionEnd=Math.min(f,l.value.length);else{var m=l.ownerDocument||document,p=m&&m.defaultView||window;if(p.getSelection){var g=p.getSelection(),A=l.textContent.length,k=Math.min(u.start,A),T=u.end===void 0?k:Math.min(u.end,A);!g.extend&&k>T&&(s=T,T=k,k=s);var x=nw(l,k),y=nw(l,T);if(x&&y&&(g.rangeCount!==1||g.anchorNode!==x.node||g.anchorOffset!==x.offset||g.focusNode!==y.node||g.focusOffset!==y.offset)){var S=m.createRange();S.setStart(x.node,x.offset),g.removeAllRanges(),k>T?(g.addRange(S),g.extend(y.node,y.offset)):(S.setEnd(y.node,y.offset),g.addRange(S))}}}}for(m=[],g=l;g=g.parentNode;)g.nodeType===1&&m.push({element:g,left:g.scrollLeft,top:g.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<m.length;l++){var L=m[l];L.element.scrollLeft=L.left,L.element.scrollTop=L.top}}nh=!!vy,Iy=vy=null}finally{Te=r,Ee.p=n,se.T=a}}t.current=e,bt=2}}function SC(){if(bt===2){bt=0;var t=ri,e=Po,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=se.T,se.T=null;var n=Ee.p;Ee.p=2;var r=Te;Te|=4;try{eC(t,e.alternate,e)}finally{Te=r,Ee.p=n,se.T=a}}bt=3}}function _C(){if(bt===4||bt===3){bt=0,iR();var t=ri,e=Po,a=sr,n=hC;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?bt=5:(bt=0,Po=ri=null,CC(t,t.pendingLanes));var r=t.pendingLanes;if(r===0&&(ni=null),Ry(a),e=e.stateNode,Sa&&typeof Sa.onCommitFiberRoot=="function")try{Sa.onCommitFiberRoot(zu,e,void 0,(e.current.flags&128)===128)}catch{}if(n!==null){e=se.T,r=Ee.p,Ee.p=2,se.T=null;try{for(var i=t.onRecoverableError,s=0;s<n.length;s++){var l=n[s];i(l.value,{componentStack:l.stack})}}finally{se.T=e,Ee.p=r}}(sr&3)!==0&&Ih(),Tn(t),r=t.pendingLanes,(a&261930)!==0&&(r&42)!==0?t===my?_u++:(_u=0,my=t):_u=0,Qu(0,!1)}}function CC(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Ku(e)))}function Ih(){return wC(),SC(),_C(),LC()}function LC(){if(bt!==5)return!1;var t=ri,e=hy;hy=0;var a=Ry(sr),n=se.T,r=Ee.p;try{Ee.p=32>a?32:a,se.T=null,a=py,py=null;var i=ri,s=sr;if(bt=0,Po=ri=null,sr=0,(Te&6)!==0)throw Error(U(331));var l=Te;if(Te|=4,cC(i.current),oC(i,i.current,s,a),Te=l,Qu(0,!1),Sa&&typeof Sa.onPostCommitFiberRoot=="function")try{Sa.onPostCommitFiberRoot(zu,i)}catch{}return!0}finally{Ee.p=r,se.T=n,CC(t,e)}}function Ow(t,e,a){e=Ha(a,e),e=ly(t.stateNode,e,2),t=ai(t,e,2),t!==null&&(Hu(t,2),Tn(t))}function Re(t,e,a){if(t.tag===3)Ow(t,t,a);else for(;e!==null;){if(e.tag===3){Ow(e,t,a);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(ni===null||!ni.has(n))){t=Ha(a,t),a=z_(2),n=ai(e,a,2),n!==null&&(q_(a,n,e,t),Hu(n,2),Tn(n));break}}e=e.return}}function Lg(t,e,a){var n=t.pingCache;if(n===null){n=t.pingCache=new RD;var r=new Set;n.set(e,r)}else r=n.get(e),r===void 0&&(r=new Set,n.set(e,r));r.has(a)||(fv=!0,r.add(a),t=OD.bind(null,t,e,a),e.then(t,t))}function OD(t,e,a){var n=t.pingCache;n!==null&&n.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Oe===t&&(ye&a)===a&&(nt===4||nt===3&&(ye&62914560)===ye&&300>wa()-gh?(Te&2)===0&&No(t,0):hv|=a,Do===ye&&(Do=0)),Tn(t)}function TC(t,e){e===0&&(e=vS()),t=fs(t,e),t!==null&&(Hu(t,e),Tn(t))}function VD(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),TC(t,a)}function BD(t,e){var a=0;switch(t.tag){case 31:case 13:var n=t.stateNode,r=t.memoizedState;r!==null&&(a=r.retryLane);break;case 19:n=t.stateNode;break;case 22:n=t.stateNode._retryCache;break;default:throw Error(U(314))}n!==null&&n.delete(e),TC(t,a)}function UD(t,e){return Ay(t,e)}var Yf=null,io=null,gy=!1,Zf=!1,Tg=!1,Jr=0;function Tn(t){t!==io&&t.next===null&&(io===null?Yf=io=t:io=io.next=t),Zf=!0,gy||(gy=!0,zD())}function Qu(t,e){if(!Tg&&Zf){Tg=!0;do for(var a=!1,n=Yf;n!==null;){if(!e)if(t!==0){var r=n.pendingLanes;if(r===0)var i=0;else{var s=n.suspendedLanes,l=n.pingedLanes;i=(1<<31-_a(42|t)+1)-1,i&=r&~(s&~l),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,Vw(n,i))}else i=ye,i=ih(n,n===Oe?i:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(i&3)===0||qu(n,i)||(a=!0,Vw(n,i));n=n.next}while(a);Tg=!1}}function FD(){EC()}function EC(){Zf=gy=!1;var t=0;Jr!==0&&QD()&&(t=Jr);for(var e=wa(),a=null,n=Yf;n!==null;){var r=n.next,i=AC(n,e);i===0?(n.next=null,a===null?Yf=r:a.next=r,r===null&&(io=a)):(a=n,(t!==0||(i&3)!==0)&&(Zf=!0)),n=r}bt!==0&&bt!==5||Qu(t,!1),Jr!==0&&(Jr=0)}function AC(t,e){for(var a=t.suspendedLanes,n=t.pingedLanes,r=t.expirationTimes,i=t.pendingLanes&-62914561;0<i;){var s=31-_a(i),l=1<<s,u=r[s];u===-1?((l&a)===0||(l&n)!==0)&&(r[s]=hR(l,e)):u<=e&&(t.expiredLanes|=l),i&=~l}if(e=Oe,a=ye,a=ih(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n=t.callbackNode,a===0||t===e&&(ke===2||ke===9)||t.cancelPendingCommit!==null)return n!==null&&n!==null&&ag(n),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||qu(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(n!==null&&ag(n),Ry(a)){case 2:case 8:a=gS;break;case 32:a=Pf;break;case 268435456:a=yS;break;default:a=Pf}return n=kC.bind(null,t),a=Ay(a,n),t.callbackPriority=e,t.callbackNode=a,e}return n!==null&&n!==null&&ag(n),t.callbackPriority=2,t.callbackNode=null,2}function kC(t,e){if(bt!==0&&bt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Ih()&&t.callbackNode!==a)return null;var n=ye;return n=ih(t,t===Oe?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n===0?null:(mC(t,n,e),AC(t,wa()),t.callbackNode!=null&&t.callbackNode===a?kC.bind(null,t):null)}function Vw(t,e){if(Ih())return null;mC(t,e,!0)}function zD(){ZD(function(){(Te&6)!==0?Ay(mS,FD):EC()})}function mv(){if(Jr===0){var t=Ao;t===0&&(t=Zd,Zd<<=1,(Zd&261888)===0&&(Zd=256)),Jr=t}return Jr}function Bw(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:gf(""+t)}function Uw(t,e){var a=e.ownerDocument.createElement("input");return a.name=e.name,a.value=e.value,t.id&&a.setAttribute("form",t.id),e.parentNode.insertBefore(a,e),t=new FormData(t),a.parentNode.removeChild(a),t}function qD(t,e,a,n,r){if(e==="submit"&&a&&a.stateNode===r){var i=Bw((r[da]||null).action),s=n.submitter;s&&(e=(e=s[da]||null)?Bw(e.formAction):s.getAttribute("formAction"),e!==null&&(i=e,s=null));var l=new sh("action","action",null,n,r);t.push({event:l,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Jr!==0){var u=s?Uw(r,s):new FormData(r);sy(a,{pending:!0,data:u,method:r.method,action:i},null,u)}}else typeof i=="function"&&(l.preventDefault(),u=s?Uw(r,s):new FormData(r),sy(a,{pending:!0,data:u,method:r.method,action:i},i,u))},currentTarget:r}]})}}for(cf=0;cf<Xg.length;cf++)df=Xg[cf],Fw=df.toLowerCase(),zw=df[0].toUpperCase()+df.slice(1),on(Fw,"on"+zw);var df,Fw,zw,cf;on(qS,"onAnimationEnd");on(HS,"onAnimationIteration");on(GS,"onAnimationStart");on("dblclick","onDoubleClick");on("focusin","onFocus");on("focusout","onBlur");on(sD,"onTransitionRun");on(oD,"onTransitionStart");on(lD,"onTransitionCancel");on(jS,"onTransitionEnd");To("onMouseEnter",["mouseout","mouseover"]);To("onMouseLeave",["mouseout","mouseover"]);To("onPointerEnter",["pointerout","pointerover"]);To("onPointerLeave",["pointerout","pointerover"]);us("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));us("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));us("onBeforeInput",["compositionend","keypress","textInput","paste"]);us("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));us("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));us("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Mu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),HD=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Mu));function RC(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var n=t[a],r=n.event;n=n.listeners;e:{var i=void 0;if(e)for(var s=n.length-1;0<=s;s--){var l=n[s],u=l.instance,c=l.currentTarget;if(l=l.listener,u!==i&&r.isPropagationStopped())break e;i=l,r.currentTarget=c;try{i(r)}catch(f){Mf(f)}r.currentTarget=null,i=u}else for(s=0;s<n.length;s++){if(l=n[s],u=l.instance,c=l.currentTarget,l=l.listener,u!==i&&r.isPropagationStopped())break e;i=l,r.currentTarget=c;try{i(r)}catch(f){Mf(f)}r.currentTarget=null,i=u}}}}function me(t,e){var a=e[Fg];a===void 0&&(a=e[Fg]=new Set);var n=t+"__bubble";a.has(n)||(DC(e,t,2,!1),a.add(n))}function Eg(t,e,a){var n=0;e&&(n|=4),DC(a,t,n,e)}var ff="_reactListening"+Math.random().toString(36).slice(2);function gv(t){if(!t[ff]){t[ff]=!0,SS.forEach(function(a){a!=="selectionchange"&&(HD.has(a)||Eg(a,!1,t),Eg(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[ff]||(e[ff]=!0,Eg("selectionchange",!1,e))}}function DC(t,e,a,n){switch(jC(e)){case 2:var r=yP;break;case 8:r=vP;break;default:r=xv}a=r.bind(null,e,a,t),r=void 0,!jg||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),n?r!==void 0?t.addEventListener(e,a,{capture:!0,passive:r}):t.addEventListener(e,a,!0):r!==void 0?t.addEventListener(e,a,{passive:r}):t.addEventListener(e,a,!1)}function Ag(t,e,a,n,r){var i=n;if((e&1)===0&&(e&2)===0&&n!==null)e:for(;;){if(n===null)return;var s=n.tag;if(s===3||s===4){var l=n.stateNode.containerInfo;if(l===r)break;if(s===4)for(s=n.return;s!==null;){var u=s.tag;if((u===3||u===4)&&s.stateNode.containerInfo===r)return;s=s.return}for(;l!==null;){if(s=lo(l),s===null)return;if(u=s.tag,u===5||u===6||u===26||u===27){n=i=s;continue e}l=l.parentNode}}n=n.return}RS(function(){var c=i,f=Ny(a),m=[];e:{var p=KS.get(t);if(p!==void 0){var g=sh,A=t;switch(t){case"keypress":if(vf(a)===0)break e;case"keydown":case"keyup":g=BR;break;case"focusin":A="focus",g=og;break;case"focusout":A="blur",g=og;break;case"beforeblur":case"afterblur":g=og;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=Xb;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=LR;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=zR;break;case qS:case HS:case GS:g=AR;break;case jS:g=HR;break;case"scroll":case"scrollend":g=_R;break;case"wheel":g=jR;break;case"copy":case"cut":case"paste":g=RR;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=Yb;break;case"toggle":case"beforetoggle":g=WR}var k=(e&4)!==0,T=!k&&(t==="scroll"||t==="scrollend"),x=k?p!==null?p+"Capture":null:p;k=[];for(var y=c,S;y!==null;){var L=y;if(S=L.stateNode,L=L.tag,L!==5&&L!==26&&L!==27||S===null||x===null||(L=Tu(y,x),L!=null&&k.push(Ou(y,L,S))),T)break;y=y.return}0<k.length&&(p=new g(p,A,null,a,f),m.push({event:p,listeners:k}))}}if((e&7)===0){e:{if(p=t==="mouseover"||t==="pointerover",g=t==="mouseout"||t==="pointerout",p&&a!==Gg&&(A=a.relatedTarget||a.fromElement)&&(lo(A)||A[Vo]))break e;if((g||p)&&(p=f.window===f?f:(p=f.ownerDocument)?p.defaultView||p.parentWindow:window,g?(A=a.relatedTarget||a.toElement,g=c,A=A?lo(A):null,A!==null&&(T=Fu(A),k=A.tag,A!==T||k!==5&&k!==27&&k!==6)&&(A=null)):(g=null,A=c),g!==A)){if(k=Xb,L="onMouseLeave",x="onMouseEnter",y="mouse",(t==="pointerout"||t==="pointerover")&&(k=Yb,L="onPointerLeave",x="onPointerEnter",y="pointer"),T=g==null?p:cu(g),S=A==null?p:cu(A),p=new k(L,y+"leave",g,a,f),p.target=T,p.relatedTarget=S,L=null,lo(f)===c&&(k=new k(x,y+"enter",A,a,f),k.target=S,k.relatedTarget=T,L=k),T=L,g&&A)t:{for(k=GD,x=g,y=A,S=0,L=x;L;L=k(L))S++;L=0;for(var M=y;M;M=k(M))L++;for(;0<S-L;)x=k(x),S--;for(;0<L-S;)y=k(y),L--;for(;S--;){if(x===y||y!==null&&x===y.alternate){k=x;break t}x=k(x),y=k(y)}k=null}else k=null;g!==null&&qw(m,p,g,k,!1),A!==null&&T!==null&&qw(m,T,A,k,!0)}}e:{if(p=c?cu(c):window,g=p.nodeName&&p.nodeName.toLowerCase(),g==="select"||g==="input"&&p.type==="file")var z=ew;else if($b(p))if(VS)z=nD;else{z=tD;var b=eD}else g=p.nodeName,!g||g.toLowerCase()!=="input"||p.type!=="checkbox"&&p.type!=="radio"?c&&Py(c.elementType)&&(z=ew):z=aD;if(z&&(z=z(t,c))){OS(m,z,a,f);break e}b&&b(t,p,c),t==="focusout"&&c&&p.type==="number"&&c.memoizedProps.value!=null&&Hg(p,"number",p.value)}switch(b=c?cu(c):window,t){case"focusin":($b(b)||b.contentEditable==="true")&&(fo=b,Kg=c,mu=null);break;case"focusout":mu=Kg=fo=null;break;case"mousedown":Wg=!0;break;case"contextmenu":case"mouseup":case"dragend":Wg=!1,rw(m,a,f);break;case"selectionchange":if(iD)break;case"keydown":case"keyup":rw(m,a,f)}var v;if(Vy)e:{switch(t){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else co?NS(t,a)&&(w="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(w="onCompositionStart");w&&(PS&&a.locale!=="ko"&&(co||w!=="onCompositionStart"?w==="onCompositionEnd"&&co&&(v=DS()):(Qr=f,My="value"in Qr?Qr.value:Qr.textContent,co=!0)),b=Jf(c,w),0<b.length&&(w=new Qb(w,t,null,a,f),m.push({event:w,listeners:b}),v?w.data=v:(v=MS(a),v!==null&&(w.data=v)))),(v=QR?YR(t,a):ZR(t,a))&&(w=Jf(c,"onBeforeInput"),0<w.length&&(b=new Qb("onBeforeInput","beforeinput",null,a,f),m.push({event:b,listeners:w}),b.data=v)),qD(m,t,c,a,f)}RC(m,e)})}function Ou(t,e,a){return{instance:t,listener:e,currentTarget:a}}function Jf(t,e){for(var a=e+"Capture",n=[];t!==null;){var r=t,i=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||i===null||(r=Tu(t,a),r!=null&&n.unshift(Ou(t,r,i)),r=Tu(t,e),r!=null&&n.push(Ou(t,r,i))),t.tag===3)return n;t=t.return}return[]}function GD(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function qw(t,e,a,n,r){for(var i=e._reactName,s=[];a!==null&&a!==n;){var l=a,u=l.alternate,c=l.stateNode;if(l=l.tag,u!==null&&u===n)break;l!==5&&l!==26&&l!==27||c===null||(u=c,r?(c=Tu(a,i),c!=null&&s.unshift(Ou(a,c,u))):r||(c=Tu(a,i),c!=null&&s.push(Ou(a,c,u)))),a=a.return}s.length!==0&&t.push({event:e,listeners:s})}var jD=/\r\n?/g,KD=/\u0000|\uFFFD/g;function Hw(t){return(typeof t=="string"?t:""+t).replace(jD,`
`).replace(KD,"")}function PC(t,e){return e=Hw(e),Hw(t)===e}function De(t,e,a,n,r,i){switch(a){case"children":typeof n=="string"?e==="body"||e==="textarea"&&n===""||Eo(t,n):(typeof n=="number"||typeof n=="bigint")&&e!=="body"&&Eo(t,""+n);break;case"className":ef(t,"class",n);break;case"tabIndex":ef(t,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":ef(t,a,n);break;case"style":kS(t,n,i);break;case"data":if(e!=="object"){ef(t,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=gf(""+n),t.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(e!=="input"&&De(t,e,"name",r.name,r,null),De(t,e,"formEncType",r.formEncType,r,null),De(t,e,"formMethod",r.formMethod,r,null),De(t,e,"formTarget",r.formTarget,r,null)):(De(t,e,"encType",r.encType,r,null),De(t,e,"method",r.method,r,null),De(t,e,"target",r.target,r,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=gf(""+n),t.setAttribute(a,n);break;case"onClick":n!=null&&(t.onclick=ar);break;case"onScroll":n!=null&&me("scroll",t);break;case"onScrollEnd":n!=null&&me("scrollend",t);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(U(61));if(a=n.__html,a!=null){if(r.children!=null)throw Error(U(60));t.innerHTML=a}}break;case"multiple":t.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":t.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){t.removeAttribute("xlink:href");break}a=gf(""+n),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""+n):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":n===!0?t.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?t.setAttribute(a,n):t.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?t.removeAttribute(a):t.setAttribute(a,n);break;case"popover":me("beforetoggle",t),me("toggle",t),mf(t,"popover",n);break;case"xlinkActuate":Xn(t,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Xn(t,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Xn(t,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Xn(t,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Xn(t,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Xn(t,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Xn(t,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Xn(t,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Xn(t,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":mf(t,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=wR.get(a)||a,mf(t,a,n))}}function yy(t,e,a,n,r,i){switch(a){case"style":kS(t,n,i);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(U(61));if(a=n.__html,a!=null){if(r.children!=null)throw Error(U(60));t.innerHTML=a}}break;case"children":typeof n=="string"?Eo(t,n):(typeof n=="number"||typeof n=="bigint")&&Eo(t,""+n);break;case"onScroll":n!=null&&me("scroll",t);break;case"onScrollEnd":n!=null&&me("scrollend",t);break;case"onClick":n!=null&&(t.onclick=ar);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!_S.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(r=a.endsWith("Capture"),e=a.slice(2,r?a.length-7:void 0),i=t[da]||null,i=i!=null?i[a]:null,typeof i=="function"&&t.removeEventListener(e,i,r),typeof n=="function")){typeof i!="function"&&i!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(e,n,r);break e}a in t?t[a]=n:n===!0?t.setAttribute(a,""):mf(t,a,n)}}}function Gt(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":me("error",t),me("load",t);var n=!1,r=!1,i;for(i in a)if(a.hasOwnProperty(i)){var s=a[i];if(s!=null)switch(i){case"src":n=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(U(137,e));default:De(t,e,i,s,a,null)}}r&&De(t,e,"srcSet",a.srcSet,a,null),n&&De(t,e,"src",a.src,a,null);return;case"input":me("invalid",t);var l=i=s=r=null,u=null,c=null;for(n in a)if(a.hasOwnProperty(n)){var f=a[n];if(f!=null)switch(n){case"name":r=f;break;case"type":s=f;break;case"checked":u=f;break;case"defaultChecked":c=f;break;case"value":i=f;break;case"defaultValue":l=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(U(137,e));break;default:De(t,e,n,f,a,null)}}TS(t,i,l,u,c,s,r,!1);return;case"select":me("invalid",t),n=s=i=null;for(r in a)if(a.hasOwnProperty(r)&&(l=a[r],l!=null))switch(r){case"value":i=l;break;case"defaultValue":s=l;break;case"multiple":n=l;default:De(t,e,r,l,a,null)}e=i,a=s,t.multiple=!!n,e!=null?xo(t,!!n,e,!1):a!=null&&xo(t,!!n,a,!0);return;case"textarea":me("invalid",t),i=r=n=null;for(s in a)if(a.hasOwnProperty(s)&&(l=a[s],l!=null))switch(s){case"value":n=l;break;case"defaultValue":r=l;break;case"children":i=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(U(91));break;default:De(t,e,s,l,a,null)}AS(t,n,r,i);return;case"option":for(u in a)a.hasOwnProperty(u)&&(n=a[u],n!=null)&&(u==="selected"?t.selected=n&&typeof n!="function"&&typeof n!="symbol":De(t,e,u,n,a,null));return;case"dialog":me("beforetoggle",t),me("toggle",t),me("cancel",t),me("close",t);break;case"iframe":case"object":me("load",t);break;case"video":case"audio":for(n=0;n<Mu.length;n++)me(Mu[n],t);break;case"image":me("error",t),me("load",t);break;case"details":me("toggle",t);break;case"embed":case"source":case"link":me("error",t),me("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in a)if(a.hasOwnProperty(c)&&(n=a[c],n!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(U(137,e));default:De(t,e,c,n,a,null)}return;default:if(Py(e)){for(f in a)a.hasOwnProperty(f)&&(n=a[f],n!==void 0&&yy(t,e,f,n,a,void 0));return}}for(l in a)a.hasOwnProperty(l)&&(n=a[l],n!=null&&De(t,e,l,n,a,null))}function WD(t,e,a,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,i=null,s=null,l=null,u=null,c=null,f=null;for(g in a){var m=a[g];if(a.hasOwnProperty(g)&&m!=null)switch(g){case"checked":break;case"value":break;case"defaultValue":u=m;default:n.hasOwnProperty(g)||De(t,e,g,null,n,m)}}for(var p in n){var g=n[p];if(m=a[p],n.hasOwnProperty(p)&&(g!=null||m!=null))switch(p){case"type":i=g;break;case"name":r=g;break;case"checked":c=g;break;case"defaultChecked":f=g;break;case"value":s=g;break;case"defaultValue":l=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(U(137,e));break;default:g!==m&&De(t,e,p,g,n,m)}}qg(t,s,l,u,c,f,i,r);return;case"select":g=s=l=p=null;for(i in a)if(u=a[i],a.hasOwnProperty(i)&&u!=null)switch(i){case"value":break;case"multiple":g=u;default:n.hasOwnProperty(i)||De(t,e,i,null,n,u)}for(r in n)if(i=n[r],u=a[r],n.hasOwnProperty(r)&&(i!=null||u!=null))switch(r){case"value":p=i;break;case"defaultValue":l=i;break;case"multiple":s=i;default:i!==u&&De(t,e,r,i,n,u)}e=l,a=s,n=g,p!=null?xo(t,!!a,p,!1):!!n!=!!a&&(e!=null?xo(t,!!a,e,!0):xo(t,!!a,a?[]:"",!1));return;case"textarea":g=p=null;for(l in a)if(r=a[l],a.hasOwnProperty(l)&&r!=null&&!n.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:De(t,e,l,null,n,r)}for(s in n)if(r=n[s],i=a[s],n.hasOwnProperty(s)&&(r!=null||i!=null))switch(s){case"value":p=r;break;case"defaultValue":g=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(U(91));break;default:r!==i&&De(t,e,s,r,n,i)}ES(t,p,g);return;case"option":for(var A in a)p=a[A],a.hasOwnProperty(A)&&p!=null&&!n.hasOwnProperty(A)&&(A==="selected"?t.selected=!1:De(t,e,A,null,n,p));for(u in n)p=n[u],g=a[u],n.hasOwnProperty(u)&&p!==g&&(p!=null||g!=null)&&(u==="selected"?t.selected=p&&typeof p!="function"&&typeof p!="symbol":De(t,e,u,p,n,g));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var k in a)p=a[k],a.hasOwnProperty(k)&&p!=null&&!n.hasOwnProperty(k)&&De(t,e,k,null,n,p);for(c in n)if(p=n[c],g=a[c],n.hasOwnProperty(c)&&p!==g&&(p!=null||g!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(U(137,e));break;default:De(t,e,c,p,n,g)}return;default:if(Py(e)){for(var T in a)p=a[T],a.hasOwnProperty(T)&&p!==void 0&&!n.hasOwnProperty(T)&&yy(t,e,T,void 0,n,p);for(f in n)p=n[f],g=a[f],!n.hasOwnProperty(f)||p===g||p===void 0&&g===void 0||yy(t,e,f,p,n,g);return}}for(var x in a)p=a[x],a.hasOwnProperty(x)&&p!=null&&!n.hasOwnProperty(x)&&De(t,e,x,null,n,p);for(m in n)p=n[m],g=a[m],!n.hasOwnProperty(m)||p===g||p==null&&g==null||De(t,e,m,p,n,g)}function Gw(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function XD(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var r=a[n],i=r.transferSize,s=r.initiatorType,l=r.duration;if(i&&l&&Gw(s)){for(s=0,l=r.responseEnd,n+=1;n<a.length;n++){var u=a[n],c=u.startTime;if(c>l)break;var f=u.transferSize,m=u.initiatorType;f&&Gw(m)&&(u=u.responseEnd,s+=f*(u<l?1:(l-c)/(u-c)))}if(--n,e+=8*(i+s)/(r.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var vy=null,Iy=null;function $f(t){return t.nodeType===9?t:t.ownerDocument}function jw(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function NC(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function xy(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var kg=null;function QD(){var t=window.event;return t&&t.type==="popstate"?t===kg?!1:(kg=t,!0):(kg=null,!1)}var MC=typeof setTimeout=="function"?setTimeout:void 0,YD=typeof clearTimeout=="function"?clearTimeout:void 0,Kw=typeof Promise=="function"?Promise:void 0,ZD=typeof queueMicrotask=="function"?queueMicrotask:typeof Kw<"u"?function(t){return Kw.resolve(null).then(t).catch(JD)}:MC;function JD(t){setTimeout(function(){throw t})}function hi(t){return t==="head"}function Ww(t,e){var a=e,n=0;do{var r=a.nextSibling;if(t.removeChild(a),r&&r.nodeType===8)if(a=r.data,a==="/$"||a==="/&"){if(n===0){t.removeChild(r),Oo(e);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")Cu(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Cu(a);for(var i=a.firstChild;i;){var s=i.nextSibling,l=i.nodeName;i[Gu]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=s}}else a==="body"&&Cu(t.ownerDocument.body);a=r}while(a);Oo(e)}function Xw(t,e){var a=t;t=0;do{var n=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=n}while(a)}function by(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":by(a),Dy(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function $D(t,e,a,n){for(;t.nodeType===1;){var r=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(n){if(!t[Gu])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(i=t.getAttribute("rel"),i==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(i!==r.rel||t.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||t.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||t.getAttribute("title")!==(r.title==null?null:r.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(i=t.getAttribute("src"),(i!==(r.src==null?null:r.src)||t.getAttribute("type")!==(r.type==null?null:r.type)||t.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&i&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var i=r.name==null?null:""+r.name;if(r.type==="hidden"&&t.getAttribute("name")===i)return t}else return t;if(t=Ka(t.nextSibling),t===null)break}return null}function eP(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ka(t.nextSibling),t===null))return null;return t}function OC(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Ka(t.nextSibling),t===null))return null;return t}function wy(t){return t.data==="$?"||t.data==="$~"}function Sy(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function tP(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var n=function(){e(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),t._reactRetry=n}}function Ka(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var _y=null;function Qw(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return Ka(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function Yw(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function VC(t,e,a){switch(e=$f(a),t){case"html":if(t=e.documentElement,!t)throw Error(U(452));return t;case"head":if(t=e.head,!t)throw Error(U(453));return t;case"body":if(t=e.body,!t)throw Error(U(454));return t;default:throw Error(U(451))}}function Cu(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Dy(t)}var Wa=new Map,Zw=new Set;function eh(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var fr=Ee.d;Ee.d={f:aP,r:nP,D:rP,C:iP,L:sP,m:oP,X:uP,S:lP,M:cP};function aP(){var t=fr.f(),e=yh();return t||e}function nP(t){var e=Bo(t);e!==null&&e.tag===5&&e.type==="form"?k_(e):fr.r(t)}var qo=typeof document>"u"?null:document;function BC(t,e,a){var n=qo;if(n&&typeof e=="string"&&e){var r=qa(e);r='link[rel="'+t+'"][href="'+r+'"]',typeof a=="string"&&(r+='[crossorigin="'+a+'"]'),Zw.has(r)||(Zw.add(r),t={rel:t,crossOrigin:a,href:e},n.querySelector(r)===null&&(e=n.createElement("link"),Gt(e,"link",t),At(e),n.head.appendChild(e)))}}function rP(t){fr.D(t),BC("dns-prefetch",t,null)}function iP(t,e){fr.C(t,e),BC("preconnect",t,e)}function sP(t,e,a){fr.L(t,e,a);var n=qo;if(n&&t&&e){var r='link[rel="preload"][as="'+qa(e)+'"]';e==="image"&&a&&a.imageSrcSet?(r+='[imagesrcset="'+qa(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(r+='[imagesizes="'+qa(a.imageSizes)+'"]')):r+='[href="'+qa(t)+'"]';var i=r;switch(e){case"style":i=Mo(t);break;case"script":i=Ho(t)}Wa.has(i)||(t=je({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),Wa.set(i,t),n.querySelector(r)!==null||e==="style"&&n.querySelector(Yu(i))||e==="script"&&n.querySelector(Zu(i))||(e=n.createElement("link"),Gt(e,"link",t),At(e),n.head.appendChild(e)))}}function oP(t,e){fr.m(t,e);var a=qo;if(a&&t){var n=e&&typeof e.as=="string"?e.as:"script",r='link[rel="modulepreload"][as="'+qa(n)+'"][href="'+qa(t)+'"]',i=r;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Ho(t)}if(!Wa.has(i)&&(t=je({rel:"modulepreload",href:t},e),Wa.set(i,t),a.querySelector(r)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Zu(i)))return}n=a.createElement("link"),Gt(n,"link",t),At(n),a.head.appendChild(n)}}}function lP(t,e,a){fr.S(t,e,a);var n=qo;if(n&&t){var r=Io(n).hoistableStyles,i=Mo(t);e=e||"default";var s=r.get(i);if(!s){var l={loading:0,preload:null};if(s=n.querySelector(Yu(i)))l.loading=5;else{t=je({rel:"stylesheet",href:t,"data-precedence":e},a),(a=Wa.get(i))&&yv(t,a);var u=s=n.createElement("link");At(u),Gt(u,"link",t),u._p=new Promise(function(c,f){u.onload=c,u.onerror=f}),u.addEventListener("load",function(){l.loading|=1}),u.addEventListener("error",function(){l.loading|=2}),l.loading|=4,Lf(s,e,n)}s={type:"stylesheet",instance:s,count:1,state:l},r.set(i,s)}}}function uP(t,e){fr.X(t,e);var a=qo;if(a&&t){var n=Io(a).hoistableScripts,r=Ho(t),i=n.get(r);i||(i=a.querySelector(Zu(r)),i||(t=je({src:t,async:!0},e),(e=Wa.get(r))&&vv(t,e),i=a.createElement("script"),At(i),Gt(i,"link",t),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(r,i))}}function cP(t,e){fr.M(t,e);var a=qo;if(a&&t){var n=Io(a).hoistableScripts,r=Ho(t),i=n.get(r);i||(i=a.querySelector(Zu(r)),i||(t=je({src:t,async:!0,type:"module"},e),(e=Wa.get(r))&&vv(t,e),i=a.createElement("script"),At(i),Gt(i,"link",t),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(r,i))}}function Jw(t,e,a,n){var r=(r=$r.current)?eh(r):null;if(!r)throw Error(U(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(e=Mo(a.href),a=Io(r).hoistableStyles,n=a.get(e),n||(n={type:"style",instance:null,count:0,state:null},a.set(e,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Mo(a.href);var i=Io(r).hoistableStyles,s=i.get(t);if(s||(r=r.ownerDocument||r,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(t,s),(i=r.querySelector(Yu(t)))&&!i._p&&(s.instance=i,s.state.loading=5),Wa.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Wa.set(t,a),i||dP(r,t,a,s.state))),e&&n===null)throw Error(U(528,""));return s}if(e&&n!==null)throw Error(U(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=Ho(a),a=Io(r).hoistableScripts,n=a.get(e),n||(n={type:"script",instance:null,count:0,state:null},a.set(e,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(U(444,t))}}function Mo(t){return'href="'+qa(t)+'"'}function Yu(t){return'link[rel="stylesheet"]['+t+"]"}function UC(t){return je({},t,{"data-precedence":t.precedence,precedence:null})}function dP(t,e,a,n){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?n.loading=1:(e=t.createElement("link"),n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2}),Gt(e,"link",a),At(e),t.head.appendChild(e))}function Ho(t){return'[src="'+qa(t)+'"]'}function Zu(t){return"script[async]"+t}function $w(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var n=t.querySelector('style[data-href~="'+qa(a.href)+'"]');if(n)return e.instance=n,At(n),n;var r=je({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(t.ownerDocument||t).createElement("style"),At(n),Gt(n,"style",r),Lf(n,a.precedence,t),e.instance=n;case"stylesheet":r=Mo(a.href);var i=t.querySelector(Yu(r));if(i)return e.state.loading|=4,e.instance=i,At(i),i;n=UC(a),(r=Wa.get(r))&&yv(n,r),i=(t.ownerDocument||t).createElement("link"),At(i);var s=i;return s._p=new Promise(function(l,u){s.onload=l,s.onerror=u}),Gt(i,"link",n),e.state.loading|=4,Lf(i,a.precedence,t),e.instance=i;case"script":return i=Ho(a.src),(r=t.querySelector(Zu(i)))?(e.instance=r,At(r),r):(n=a,(r=Wa.get(i))&&(n=je({},a),vv(n,r)),t=t.ownerDocument||t,r=t.createElement("script"),At(r),Gt(r,"link",n),t.head.appendChild(r),e.instance=r);case"void":return null;default:throw Error(U(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,Lf(n,a.precedence,t));return e.instance}function Lf(t,e,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=n.length?n[n.length-1]:null,i=r,s=0;s<n.length;s++){var l=n[s];if(l.dataset.precedence===e)i=l;else if(i!==r)break}i?i.parentNode.insertBefore(t,i.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function yv(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function vv(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Tf=null;function eS(t,e,a){if(Tf===null){var n=new Map,r=Tf=new Map;r.set(a,n)}else r=Tf,n=r.get(a),n||(n=new Map,r.set(a,n));if(n.has(t))return n;for(n.set(t,null),a=a.getElementsByTagName(t),r=0;r<a.length;r++){var i=a[r];if(!(i[Gu]||i[zt]||t==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var s=i.getAttribute(e)||"";s=t+s;var l=n.get(s);l?l.push(i):n.set(s,[i])}}return n}function tS(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function fP(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function FC(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function hP(t,e,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var r=Mo(n.href),i=e.querySelector(Yu(r));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=th.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=i,At(i);return}i=e.ownerDocument||e,n=UC(n),(r=Wa.get(r))&&yv(n,r),i=i.createElement("link"),At(i);var s=i;s._p=new Promise(function(l,u){s.onload=l,s.onerror=u}),Gt(i,"link",n),a.instance=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=th.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var Rg=0;function pP(t,e){return t.stylesheets&&t.count===0&&Ef(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var n=setTimeout(function(){if(t.stylesheets&&Ef(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},6e4+e);0<t.imgBytes&&Rg===0&&(Rg=62500*XD());var r=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Ef(t,t.stylesheets),t.unsuspend)){var i=t.unsuspend;t.unsuspend=null,i()}},(t.imgBytes>Rg?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(n),clearTimeout(r)}}:null}function th(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Ef(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var ah=null;function Ef(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ah=new Map,e.forEach(mP,t),ah=null,th.call(t))}function mP(t,e){if(!(e.state.loading&4)){var a=ah.get(t);if(a)var n=a.get(null);else{a=new Map,ah.set(t,a);for(var r=t.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<r.length;i++){var s=r[i];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(a.set(s.dataset.precedence,s),n=s)}n&&a.set(null,n)}r=e.instance,s=r.getAttribute("data-precedence"),i=a.get(s)||n,i===n&&a.set(null,r),a.set(s,r),this.count++,n=th.bind(this),r.addEventListener("load",n),r.addEventListener("error",n),i?i.parentNode.insertBefore(r,i.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(r,t.firstChild)),e.state.loading|=4}}var Vu={$$typeof:tr,Provider:null,Consumer:null,_currentValue:$i,_currentValue2:$i,_threadCount:0};function gP(t,e,a,n,r,i,s,l,u){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ng(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ng(0),this.hiddenUpdates=ng(null),this.identifierPrefix=n,this.onUncaughtError=r,this.onCaughtError=i,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=u,this.incompleteTransitions=new Map}function zC(t,e,a,n,r,i,s,l,u,c,f,m){return t=new gP(t,e,a,s,u,c,f,m,l),e=1,i===!0&&(e|=24),i=xa(3,null,null,e),t.current=i,i.stateNode=t,e=Gy(),e.refCount++,t.pooledCache=e,e.refCount++,i.memoizedState={element:n,isDehydrated:a,cache:e},Wy(i),t}function qC(t){return t?(t=mo,t):mo}function HC(t,e,a,n,r,i){r=qC(r),n.context===null?n.context=r:n.pendingContext=r,n=ti(e),n.payload={element:a},i=i===void 0?null:i,i!==null&&(n.callback=i),a=ai(t,n,e),a!==null&&(ca(a,t,e),yu(a,t,e))}function aS(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function Iv(t,e){aS(t,e),(t=t.alternate)&&aS(t,e)}function GC(t){if(t.tag===13||t.tag===31){var e=fs(t,67108864);e!==null&&ca(e,t,67108864),Iv(t,67108864)}}function nS(t){if(t.tag===13||t.tag===31){var e=Ca();e=ky(e);var a=fs(t,e);a!==null&&ca(a,t,e),Iv(t,e)}}var nh=!0;function yP(t,e,a,n){var r=se.T;se.T=null;var i=Ee.p;try{Ee.p=2,xv(t,e,a,n)}finally{Ee.p=i,se.T=r}}function vP(t,e,a,n){var r=se.T;se.T=null;var i=Ee.p;try{Ee.p=8,xv(t,e,a,n)}finally{Ee.p=i,se.T=r}}function xv(t,e,a,n){if(nh){var r=Cy(n);if(r===null)Ag(t,e,n,rh,a),rS(t,n);else if(xP(r,t,e,a,n))n.stopPropagation();else if(rS(t,n),e&4&&-1<IP.indexOf(t)){for(;r!==null;){var i=Bo(r);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var s=Yi(i.pendingLanes);if(s!==0){var l=i;for(l.pendingLanes|=2,l.entangledLanes|=2;s;){var u=1<<31-_a(s);l.entanglements[1]|=u,s&=~u}Tn(i),(Te&6)===0&&(Wf=wa()+500,Qu(0,!1))}}break;case 31:case 13:l=fs(i,2),l!==null&&ca(l,i,2),yh(),Iv(i,2)}if(i=Cy(n),i===null&&Ag(t,e,n,rh,a),i===r)break;r=i}r!==null&&n.stopPropagation()}else Ag(t,e,n,null,a)}}function Cy(t){return t=Ny(t),bv(t)}var rh=null;function bv(t){if(rh=null,t=lo(t),t!==null){var e=Fu(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=cS(e),t!==null)return t;t=null}else if(a===31){if(t=dS(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return rh=t,null}function jC(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(sR()){case mS:return 2;case gS:return 8;case Pf:case oR:return 32;case yS:return 268435456;default:return 32}default:return 32}}var Ly=!1,ii=null,si=null,oi=null,Bu=new Map,Uu=new Map,Wr=[],IP="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function rS(t,e){switch(t){case"focusin":case"focusout":ii=null;break;case"dragenter":case"dragleave":si=null;break;case"mouseover":case"mouseout":oi=null;break;case"pointerover":case"pointerout":Bu.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Uu.delete(e.pointerId)}}function su(t,e,a,n,r,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:a,eventSystemFlags:n,nativeEvent:i,targetContainers:[r]},e!==null&&(e=Bo(e),e!==null&&GC(e)),t):(t.eventSystemFlags|=n,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function xP(t,e,a,n,r){switch(e){case"focusin":return ii=su(ii,t,e,a,n,r),!0;case"dragenter":return si=su(si,t,e,a,n,r),!0;case"mouseover":return oi=su(oi,t,e,a,n,r),!0;case"pointerover":var i=r.pointerId;return Bu.set(i,su(Bu.get(i)||null,t,e,a,n,r)),!0;case"gotpointercapture":return i=r.pointerId,Uu.set(i,su(Uu.get(i)||null,t,e,a,n,r)),!0}return!1}function KC(t){var e=lo(t.target);if(e!==null){var a=Fu(e);if(a!==null){if(e=a.tag,e===13){if(e=cS(a),e!==null){t.blockedOn=e,zb(t.priority,function(){nS(a)});return}}else if(e===31){if(e=dS(a),e!==null){t.blockedOn=e,zb(t.priority,function(){nS(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Af(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=Cy(t.nativeEvent);if(a===null){a=t.nativeEvent;var n=new a.constructor(a.type,a);Gg=n,a.target.dispatchEvent(n),Gg=null}else return e=Bo(a),e!==null&&GC(e),t.blockedOn=a,!1;e.shift()}return!0}function iS(t,e,a){Af(t)&&a.delete(e)}function bP(){Ly=!1,ii!==null&&Af(ii)&&(ii=null),si!==null&&Af(si)&&(si=null),oi!==null&&Af(oi)&&(oi=null),Bu.forEach(iS),Uu.forEach(iS)}function hf(t,e){t.blockedOn===e&&(t.blockedOn=null,Ly||(Ly=!0,wt.unstable_scheduleCallback(wt.unstable_NormalPriority,bP)))}var pf=null;function sS(t){pf!==t&&(pf=t,wt.unstable_scheduleCallback(wt.unstable_NormalPriority,function(){pf===t&&(pf=null);for(var e=0;e<t.length;e+=3){var a=t[e],n=t[e+1],r=t[e+2];if(typeof n!="function"){if(bv(n||a)===null)continue;break}var i=Bo(a);i!==null&&(t.splice(e,3),e-=3,sy(i,{pending:!0,data:r,method:a.method,action:n},n,r))}}))}function Oo(t){function e(u){return hf(u,t)}ii!==null&&hf(ii,t),si!==null&&hf(si,t),oi!==null&&hf(oi,t),Bu.forEach(e),Uu.forEach(e);for(var a=0;a<Wr.length;a++){var n=Wr[a];n.blockedOn===t&&(n.blockedOn=null)}for(;0<Wr.length&&(a=Wr[0],a.blockedOn===null);)KC(a),a.blockedOn===null&&Wr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var r=a[n],i=a[n+1],s=r[da]||null;if(typeof i=="function")s||sS(a);else if(s){var l=null;if(i&&i.hasAttribute("formAction")){if(r=i,s=i[da]||null)l=s.formAction;else if(bv(r)!==null)continue}else l=s.action;typeof l=="function"?a[n+1]=l:(a.splice(n,3),n-=3),sS(a)}}}function WC(){function t(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(s){return r=s})},focusReset:"manual",scroll:"manual"})}function e(){r!==null&&(r(),r=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,r=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),r!==null&&(r(),r=null)}}}function wv(t){this._internalRoot=t}xh.prototype.render=wv.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(U(409));var a=e.current,n=Ca();HC(a,n,t,e,null,null)};xh.prototype.unmount=wv.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;HC(t.current,2,null,t,null,null),yh(),e[Vo]=null}};function xh(t){this._internalRoot=t}xh.prototype.unstable_scheduleHydration=function(t){if(t){var e=wS();t={blockedOn:null,target:t,priority:e};for(var a=0;a<Wr.length&&e!==0&&e<Wr[a].priority;a++);Wr.splice(a,0,t),a===0&&KC(t)}};var oS=lS.version;if(oS!=="19.2.6")throw Error(U(527,oS,"19.2.6"));Ee.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(U(188)):(t=Object.keys(t).join(","),Error(U(268,t)));return t=$2(e),t=t!==null?fS(t):null,t=t===null?null:t.stateNode,t};var wP={bundleType:0,version:"19.2.6",rendererPackageName:"react-dom",currentDispatcherRef:se,reconcilerVersion:"19.2.6"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(ou=__REACT_DEVTOOLS_GLOBAL_HOOK__,!ou.isDisabled&&ou.supportsFiber))try{zu=ou.inject(wP),Sa=ou}catch{}var ou;bh.createRoot=function(t,e){if(!uS(t))throw Error(U(299));var a=!1,n="",r=B_,i=U_,s=F_;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(r=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=zC(t,1,!1,null,null,a,n,null,r,i,s,WC),t[Vo]=e.current,gv(t),new wv(e)};bh.hydrateRoot=function(t,e,a){if(!uS(t))throw Error(U(299));var n=!1,r="",i=B_,s=U_,l=F_,u=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(r=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(s=a.onCaughtError),a.onRecoverableError!==void 0&&(l=a.onRecoverableError),a.formState!==void 0&&(u=a.formState)),e=zC(t,1,!0,e,a??null,n,r,u,i,s,l,WC),e.context=qC(null),a=e.current,n=Ca(),n=ky(n),r=ti(n),r.callback=null,ai(a,r,n),a=n,e.current.lanes=a,Hu(e,a),Tn(e),t[Vo]=e.current,gv(t),new xh(e)};bh.version="19.2.6"});var ZC=xn((R6,YC)=>{"use strict";function QC(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(QC)}catch(t){console.error(t)}}QC(),YC.exports=XC()});function Al(t,e){return t===0?Mt[2]:t<=e?Mt[1]:Mt[0]}function en(t){return[t.brand,t.name,t.variant].filter(Boolean).join(" \xB7 ")}function Vt(t){return t.normalize("NFKC").toLowerCase().trim().replace(/\s+/g," ")}function om(t,e,a=""){t.brand===BV&&(a+=" Spark Dispo 2.0 20000 20,000"),t.brand===UV&&(a+=" 50000 50,000");let n=Vt(en(t)+" "+t.category+" "+a);return Vt(e).split(" ").every(r=>n.includes(r))}function Pa(t){return new Intl.DateTimeFormat("en-PH",{timeZone:"Asia/Manila",month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit",hour12:!0}).format(new Date(t))}function Bi(t){let e=new Map;for(let a of t){let n=e.get(a.brand)??[];n.push(a),e.set(a.brand,n)}return Array.from(e)}function lm(t){return t.price==null?"":t.highPrice!=null&&t.highPrice!==t.price?Ot(t.price)+"\u2013"+Ot(t.highPrice):Ot(t.price)}var Hs,Mt,fn,X1,ek,BV,UV,Ot,hn=Gd(()=>{"use strict";Hs=["Devices","Disposables","Pods","Cartridges","E-liquids","Accessories"],Mt=["In stock","Low stock","Out of stock"],fn=["Cash","GCash","Maya","Unspecified"];X1={Devices:-1,Disposables:-1,Pods:-1,Cartridges:-1,"E-liquids":-1,Accessories:-1},ek=t=>t==="E-liquids"||t==="Disposables"||t==="Pods"?"Flavor":"Variant";BV="Spark Basic X 20K Puffs",UV="XFlava 50K Puffs V2 Clear";Ot=t=>"\u20B1"+t.toLocaleString("en-PH")});function Sd(t,e){let a=new Date(t+"T00:00:00Z");return a.setUTCDate(a.getUTCDate()+e),a.toISOString().slice(0,10)}function HV(t,e){let a=new Date(t+"T00:00:00Z");if(e==="Month"){let n=t.slice(0,7)+"-01";return a.setUTCMonth(a.getUTCMonth()+1,0),{start:n,end:a.toISOString().slice(0,10),label:a.toLocaleDateString("en-PH",{month:"long",year:"numeric",timeZone:"UTC"})}}if(e==="Week"){let n=Sd(t,-((a.getUTCDay()+6)%7)),r=Sd(n,6);return{start:n,end:r,label:Ui(n,!1)+" \u2013 "+Ui(r)}}return{start:t,end:t,label:Ui(t)}}function cm(t,e,a){let{start:n,end:r,label:i}=HV(e,a),s=L=>L.day>=n&&L.day<=r&&!L.voided,l=t.sales.filter(s),u=t.expenses.filter(s),c=fn.map(L=>({name:L,total:0})),f=0,m=0,p=0,g=0,A=new Map;for(let L of l){let M=L.price*L.quantity;f+=M,m+=L.quantity,L.cost===null?p+=L.quantity:g+=L.cost*L.quantity,c.find(z=>z.name===L.tender).total+=M,A.set(L.day,(A.get(L.day)??0)+M)}let k=u.reduce((L,M)=>L+M.amount,0),T=t.items.reduce((L,M)=>L+(M.unitPrice??0)*100*M.stock,0),x=t.items.reduce((L,M)=>L+(M.cost??0)*M.stock,0),y=t.items.some(L=>L.stock>0&&L.unitPrice===null),S=t.items.some(L=>L.stock>0&&L.cost===null);return{start:n,end:r,label:i,units:m,sales:l,expenses:u,revenue:f,outgoing:k,channels:c,dates:A,missing:p,cost:p?null:g,profit:p?null:f-g-k,retail:y?null:T,inventoryCost:S?null:x}}var We,Q1,tn,Ui,Fi=Gd(()=>{"use strict";hn();We=t=>new Intl.NumberFormat("en-PH",{style:"currency",currency:"PHP",minimumFractionDigits:t%100===0?0:2,maximumFractionDigits:2}).format(t/100),Q1=t=>/^\d{1,7}(?:\.\d{1,2})?$/.test(t.trim())?Math.round(Number(t)*100):null,tn=(t=Date.now())=>new Date(t+8*36e5).toISOString().slice(0,10),Ui=(t,e=!0)=>new Date(t+"T00:00:00Z").toLocaleDateString("en-PH",{timeZone:"UTC",month:"short",day:"numeric",year:e?"numeric":void 0})});var gk=xn(fm=>{"use strict";/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jV=Symbol.for("react.transitional.element"),KV=Symbol.for("react.fragment");function mk(t,e,a){var n=null;if(a!==void 0&&(n=""+a),e.key!==void 0&&(n=""+e.key),"key"in e){a={};for(var r in e)r!=="key"&&(a[r]=e[r])}else a=e;return e=a.ref,{$$typeof:jV,type:t,key:n,ref:e!==void 0?e:null,props:a}}fm.Fragment=KV;fm.jsx=mk;fm.jsxs=mk});var ia=xn((m9,yk)=>{"use strict";yk.exports=gk()});function i6(t,e){return r6(t,e||{},0,0)}function ym(t,e){if(e){for(var a=new ea(t.length),n=0;n<t.length;++n)a[n]=t.charCodeAt(n);return a}if(Pk)return Pk.encode(t);for(var r=t.length,i=new ea(t.length+(t.length>>1)),s=0,l=function(f){i[s++]=f},n=0;n<r;++n){if(s+5>i.length){var u=new ea(s+8+(r-n<<1));u.set(i),i=u}var c=t.charCodeAt(n);c<128||e?l(c):c<2048?(l(192|c>>6),l(128|c&63)):c>55295&&c<57344?(c=65536+(c&1047552)|t.charCodeAt(++n)&1023,l(240|c>>18),l(128|c>>12&63),l(128|c>>6&63),l(128|c&63)):(l(224|c>>12),l(128|c>>6&63),l(128|c&63))}return Uk(i,0,s)}function qk(t,e){e||(e={});var a={},n=[];zk(t,"",a,e);var r=0,i=0;for(var s in a){var l=a[s],u=l[0],c=l[1],f=c.level==0?0:8,m=ym(s),p=m.length,g=c.comment,A=g&&ym(g),k=A&&A.length,T=lx(c.extra);p>65535&&Im(11);var x=f?i6(u,c):u,y=x.length,S=n6();S.p(u),n.push(Fk(c,{size:u.length,crc:S.d(),c:x,f:m,m:A,u:p!=s.length||A&&g.length!=k,o:r,compression:f})),r+=30+p+T+y,i+=76+2*(p+T)+(k||0)+y}for(var L=new ea(i+22),M=r,z=i-r,b=0;b<n.length;++b){var m=n[b];Nk(L,m.o,m,m.f,m.u,m.c.length);var v=30+m.f.length+lx(m.extra);L.set(m.c,m.o+v),Nk(L,r,m,m.f,m.u,m.c.length,m.o,m.m),r+=16+v+(m.m?m.m.length:0)}return l6(L,r,n.length,z,M),L}var ea,ma,vm,ux,cx,Ak,Mk,Ok,YV,rx,Vk,H9,kk,ix,Rr,Ae,Ad,Ks,Ae,Ae,Ae,Ae,gm,Ae,ZV,JV,Bk,Uk,$V,Im,Dr,Td,nx,sx,Rk,Ed,ox,Dk,e6,dx,t6,a6,n6,r6,Fk,jt,zk,Pk,s6,o6,lx,Nk,l6,Hk=Gd(()=>{ea=Uint8Array,ma=Uint16Array,vm=Uint32Array,ux=new ea([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),cx=new ea([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ak=new ea([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Mk=function(t,e){for(var a=new ma(31),n=0;n<31;++n)a[n]=e+=1<<t[n-1];for(var r=new vm(a[30]),n=1;n<30;++n)for(var i=a[n];i<a[n+1];++i)r[i]=i-a[n]<<5|n;return[a,r]},Ok=Mk(ux,2),YV=Ok[0],rx=Ok[1];YV[28]=258,rx[258]=28;Vk=Mk(cx,0),H9=Vk[0],kk=Vk[1],ix=new ma(32768);for(Ae=0;Ae<32768;++Ae)Rr=(Ae&43690)>>>1|(Ae&21845)<<1,Rr=(Rr&52428)>>>2|(Rr&13107)<<2,Rr=(Rr&61680)>>>4|(Rr&3855)<<4,ix[Ae]=((Rr&65280)>>>8|(Rr&255)<<8)>>>1;Ad=(function(t,e,a){for(var n=t.length,r=0,i=new ma(e);r<n;++r)t[r]&&++i[t[r]-1];var s=new ma(e);for(r=0;r<e;++r)s[r]=s[r-1]+i[r-1]<<1;var l;if(a){l=new ma(1<<e);var u=15-e;for(r=0;r<n;++r)if(t[r])for(var c=r<<4|t[r],f=e-t[r],m=s[t[r]-1]++<<f,p=m|(1<<f)-1;m<=p;++m)l[ix[m]>>>u]=c}else for(l=new ma(n),r=0;r<n;++r)t[r]&&(l[r]=ix[s[t[r]-1]++]>>>15-t[r]);return l}),Ks=new ea(288);for(Ae=0;Ae<144;++Ae)Ks[Ae]=8;for(Ae=144;Ae<256;++Ae)Ks[Ae]=9;for(Ae=256;Ae<280;++Ae)Ks[Ae]=7;for(Ae=280;Ae<288;++Ae)Ks[Ae]=8;gm=new ea(32);for(Ae=0;Ae<32;++Ae)gm[Ae]=5;ZV=Ad(Ks,9,0),JV=Ad(gm,5,0),Bk=function(t){return(t+7)/8|0},Uk=function(t,e,a){(e==null||e<0)&&(e=0),(a==null||a>t.length)&&(a=t.length);var n=new(t.BYTES_PER_ELEMENT==2?ma:t.BYTES_PER_ELEMENT==4?vm:ea)(a-e);return n.set(t.subarray(e,a)),n},$V=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Im=function(t,e,a){var n=new Error(e||$V[t]);if(n.code=t,Error.captureStackTrace&&Error.captureStackTrace(n,Im),!a)throw n;return n},Dr=function(t,e,a){a<<=e&7;var n=e/8|0;t[n]|=a,t[n+1]|=a>>>8},Td=function(t,e,a){a<<=e&7;var n=e/8|0;t[n]|=a,t[n+1]|=a>>>8,t[n+2]|=a>>>16},nx=function(t,e){for(var a=[],n=0;n<t.length;++n)t[n]&&a.push({s:n,f:t[n]});var r=a.length,i=a.slice();if(!r)return[dx,0];if(r==1){var s=new ea(a[0].s+1);return s[a[0].s]=1,[s,1]}a.sort(function(M,z){return M.f-z.f}),a.push({s:-1,f:25001});var l=a[0],u=a[1],c=0,f=1,m=2;for(a[0]={s:-1,f:l.f+u.f,l,r:u};f!=r-1;)l=a[a[c].f<a[m].f?c++:m++],u=a[c!=f&&a[c].f<a[m].f?c++:m++],a[f++]={s:-1,f:l.f+u.f,l,r:u};for(var p=i[0].s,n=1;n<r;++n)i[n].s>p&&(p=i[n].s);var g=new ma(p+1),A=sx(a[f-1],g,0);if(A>e){var n=0,k=0,T=A-e,x=1<<T;for(i.sort(function(z,b){return g[b.s]-g[z.s]||z.f-b.f});n<r;++n){var y=i[n].s;if(g[y]>e)k+=x-(1<<A-g[y]),g[y]=e;else break}for(k>>>=T;k>0;){var S=i[n].s;g[S]<e?k-=1<<e-g[S]++-1:++n}for(;n>=0&&k;--n){var L=i[n].s;g[L]==e&&(--g[L],++k)}A=e}return[new ea(g),A]},sx=function(t,e,a){return t.s==-1?Math.max(sx(t.l,e,a+1),sx(t.r,e,a+1)):e[t.s]=a},Rk=function(t){for(var e=t.length;e&&!t[--e];);for(var a=new ma(++e),n=0,r=t[0],i=1,s=function(u){a[n++]=u},l=1;l<=e;++l)if(t[l]==r&&l!=e)++i;else{if(!r&&i>2){for(;i>138;i-=138)s(32754);i>2&&(s(i>10?i-11<<5|28690:i-3<<5|12305),i=0)}else if(i>3){for(s(r),--i;i>6;i-=6)s(8304);i>2&&(s(i-3<<5|8208),i=0)}for(;i--;)s(r);i=1,r=t[l]}return[a.subarray(0,n),e]},Ed=function(t,e){for(var a=0,n=0;n<e.length;++n)a+=t[n]*e[n];return a},ox=function(t,e,a){var n=a.length,r=Bk(e+2);t[r]=n&255,t[r+1]=n>>>8,t[r+2]=t[r]^255,t[r+3]=t[r+1]^255;for(var i=0;i<n;++i)t[r+i+4]=a[i];return(r+4+n)*8},Dk=function(t,e,a,n,r,i,s,l,u,c,f){Dr(e,f++,a),++r[256];for(var m=nx(r,15),p=m[0],g=m[1],A=nx(i,15),k=A[0],T=A[1],x=Rk(p),y=x[0],S=x[1],L=Rk(k),M=L[0],z=L[1],b=new ma(19),v=0;v<y.length;++v)b[y[v]&31]++;for(var v=0;v<M.length;++v)b[M[v]&31]++;for(var w=nx(b,7),C=w[0],E=w[1],R=19;R>4&&!C[Ak[R-1]];--R);var _=c+5<<3,re=Ed(r,Ks)+Ed(i,gm)+s,ae=Ed(r,p)+Ed(i,k)+s+14+3*R+Ed(b,C)+(2*b[16]+3*b[17]+7*b[18]);if(_<=re&&_<=ae)return ox(e,f,t.subarray(u,u+c));var Ne,xe,Le,we;if(Dr(e,f,1+(ae<re)),f+=2,ae<re){Ne=Ad(p,g,0),xe=p,Le=Ad(k,T,0),we=k;var ut=Ad(C,E,0);Dr(e,f,S-257),Dr(e,f+5,z-1),Dr(e,f+10,R-4),f+=14;for(var v=0;v<R;++v)Dr(e,f+3*v,C[Ak[v]]);f+=3*R;for(var Ue=[y,M],$e=0;$e<2;++$e)for(var ct=Ue[$e],v=0;v<ct.length;++v){var W=ct[v]&31;Dr(e,f,ut[W]),f+=C[W],W>15&&(Dr(e,f,ct[v]>>>5&127),f+=ct[v]>>>12)}}else Ne=ZV,xe=Ks,Le=JV,we=gm;for(var v=0;v<l;++v)if(n[v]>255){var W=n[v]>>>18&31;Td(e,f,Ne[W+257]),f+=xe[W+257],W>7&&(Dr(e,f,n[v]>>>23&31),f+=ux[W]);var ie=n[v]&31;Td(e,f,Le[ie]),f+=we[ie],ie>3&&(Td(e,f,n[v]>>>5&8191),f+=cx[ie])}else Td(e,f,Ne[n[v]]),f+=xe[n[v]];return Td(e,f,Ne[256]),f+xe[256]},e6=new vm([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),dx=new ea(0),t6=function(t,e,a,n,r,i){var s=t.length,l=new ea(n+s+5*(1+Math.ceil(s/7e3))+r),u=l.subarray(n,l.length-r),c=0;if(!e||s<8)for(var f=0;f<=s;f+=65535){var m=f+65535;m>=s&&(u[c>>3]=i),c=ox(u,c+1,t.subarray(f,m))}else{for(var p=e6[e-1],g=p>>>13,A=p&8191,k=(1<<a)-1,T=new ma(32768),x=new ma(k+1),y=Math.ceil(a/3),S=2*y,L=function(ne){return(t[ne]^t[ne+1]<<y^t[ne+2]<<S)&k},M=new vm(25e3),z=new ma(288),b=new ma(32),v=0,w=0,f=0,C=0,E=0,R=0;f<s;++f){var _=L(f),re=f&32767,ae=x[_];if(T[re]=ae,x[_]=re,E<=f){var Ne=s-f;if((v>7e3||C>24576)&&Ne>423){c=Dk(t,u,0,M,z,b,w,C,R,f-R,c),C=v=w=0,R=f;for(var xe=0;xe<286;++xe)z[xe]=0;for(var xe=0;xe<30;++xe)b[xe]=0}var Le=2,we=0,ut=A,Ue=re-ae&32767;if(Ne>2&&_==L(f-Ue))for(var $e=Math.min(g,Ne)-1,ct=Math.min(32767,f),W=Math.min(258,Ne);Ue<=ct&&--ut&&re!=ae;){if(t[f+Le]==t[f+Le-Ue]){for(var ie=0;ie<W&&t[f+ie]==t[f+ie-Ue];++ie);if(ie>Le){if(Le=ie,we=Ue,ie>$e)break;for(var Ze=Math.min(Ue,ie-2),et=0,xe=0;xe<Ze;++xe){var Ma=f-Ue+xe+32768&32767,nn=T[Ma],Kt=Ma-nn+32768&32767;Kt>et&&(et=Kt,ae=Ma)}}}re=ae,ae=T[re],Ue+=re-ae+32768&32767}if(we){M[C++]=268435456|rx[Le]<<18|kk[we];var Kn=rx[Le]&31,Oa=kk[we]&31;w+=ux[Kn]+cx[Oa],++z[257+Kn],++b[Oa],E=f+Le,++v}else M[C++]=t[f],++z[t[f]]}}c=Dk(t,u,i,M,z,b,w,C,R,f-R,c),!i&&c&7&&(c=ox(u,c+1,dx))}return Uk(l,0,n+Bk(c)+r)},a6=(function(){for(var t=new Int32Array(256),e=0;e<256;++e){for(var a=e,n=9;--n;)a=(a&1&&-306674912)^a>>>1;t[e]=a}return t})(),n6=function(){var t=-1;return{p:function(e){for(var a=t,n=0;n<e.length;++n)a=a6[a&255^e[n]]^a>>>8;t=a},d:function(){return~t}}},r6=function(t,e,a,n,r){return t6(t,e.level==null?6:e.level,e.mem==null?Math.ceil(Math.max(8,Math.min(13,Math.log(t.length)))*1.5):12+e.mem,a,n,!r)},Fk=function(t,e){var a={};for(var n in t)a[n]=t[n];for(var n in e)a[n]=e[n];return a},jt=function(t,e,a){for(;a;++e)t[e]=a,a>>>=8};zk=function(t,e,a,n){for(var r in t){var i=t[r],s=e+r,l=n;Array.isArray(i)&&(l=Fk(n,i[1]),i=i[0]),i instanceof ea?a[s]=[i,l]:(a[s+="/"]=[new ea(0),l],zk(i,s,a,n))}},Pk=typeof TextEncoder<"u"&&new TextEncoder,s6=typeof TextDecoder<"u"&&new TextDecoder,o6=0;try{s6.decode(dx,{stream:!0}),o6=1}catch{}lx=function(t){var e=0;if(t)for(var a in t){var n=t[a].length;n>65535&&Im(9),e+=n+4}return e},Nk=function(t,e,a,n,r,i,s,l){var u=n.length,c=a.extra,f=l&&l.length,m=lx(c);jt(t,e,s!=null?33639248:67324752),e+=4,s!=null&&(t[e++]=20,t[e++]=a.os),t[e]=20,e+=2,t[e++]=a.flag<<1|(i<0&&8),t[e++]=r&&8,t[e++]=a.compression&255,t[e++]=a.compression>>8;var p=new Date(a.mtime==null?Date.now():a.mtime),g=p.getFullYear()-1980;if((g<0||g>119)&&Im(10),jt(t,e,g<<25|p.getMonth()+1<<21|p.getDate()<<16|p.getHours()<<11|p.getMinutes()<<5|p.getSeconds()>>>1),e+=4,i!=-1&&(jt(t,e,a.crc),jt(t,e+4,i<0?-i-2:i),jt(t,e+8,a.size)),jt(t,e+12,u),jt(t,e+14,m),e+=16,s!=null&&(jt(t,e,f),jt(t,e+6,a.attrs),jt(t,e+10,s),e+=14),t.set(n,e),e+=u,m)for(var A in c){var k=c[A],T=k.length;jt(t,e,+A),jt(t,e+2,T),t.set(k,e+4),e+=4+T}return f&&(t.set(l,e),e+=f),e},l6=function(t,e,a,n,r){jt(t,e,101010256),jt(t,e+8,a),jt(t,e+10,a),jt(t,e+12,n),jt(t,e+16,r)}});var Wk={};k2(Wk,{downloadWorkbook:()=>c6,workbook:()=>Kk});function u6(t){let e=[t.columns,...t.rows],a=String.fromCharCode(64+t.columns.length)+e.length;return kd+'<worksheet xmlns="'+fx+'"><dimension ref="A1:'+a+'"/><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" state="frozen" activePane="bottomLeft"/></sheetView></sheetViews><cols>'+t.widths.map((n,r)=>'<col min="'+(r+1)+'" max="'+(r+1)+'" width="'+n+'" customWidth="1"/>').join("")+"</cols><sheetData>"+e.map((n,r)=>'<row r="'+(r+1)+'" ht="'+(r?20:27)+'" customHeight="1">'+n.map((i,s)=>{let l=String.fromCharCode(65+s)+(r+1),u=r===0?1:t.money.includes(s)&&typeof i=="number"?2:0,c='<c r="'+l+'" s="'+u+'"';return i==null?c+"/>":typeof i=="number"?c+"><v>"+i+"</v></c>":c+' t="inlineStr"><is><t xml:space="preserve">'+jk(i)+"</t></is></c>"}).join("")+"</row>").join("")+"</sheetData>"+(t.name==="Summary"?"":'<autoFilter ref="A1:'+a+'"/>')+"</worksheet>"}function Kk(t,e,a){let n=cm(t,e,a),r=[{name:"Summary",columns:["Dispo Bar","Value"],widths:[36,40],money:[1],rows:[["Period (Philippine time)",n.label],["Sales",qi(n.revenue)],["Cost of goods sold",qi(n.cost)??"Pending unit costs"],["Operating expenses",qi(n.outgoing)],["Net profit",qi(n.profit)??"Pending unit costs"],["Units sold",String(n.units)],["Units without a cost",String(n.missing)],...n.channels.map(u=>["Sales \xB7 "+u.name,u.total/100]),["Current retail inventory value",qi(n.retail)??"Missing prices"],["Current inventory at cost",qi(n.inventoryCost)??"Missing unit costs"],["Units on hand",String(t.items.reduce((u,c)=>u+c.stock,0))],["Exported (PHT)",Pa(t.now)],["Sales and expenses sheets","All dates, including reversed entries"],["Summary","Excludes reversed entries"],["Stock history","Latest 200 changes"]]},{name:"Sales",columns:["Business date","Product","Qty","Unit price","Sales","Unit cost","Total cost","Payment","Status","Recorded (PHT)","Note","Receipt","Reversed (PHT)"],widths:[18,60,10,16,16,16,17,20,14,30,38,56,30],money:[3,4,5,6],rows:t.sales.map(u=>[u.day,u.label,u.quantity,u.price/100,u.voided?0:u.quantity*u.price/100,qi(u.cost),u.voided?0:u.cost==null?null:u.quantity*u.cost/100,u.tender,u.voided?"Reversed":"Recorded",Pa(u.stamp),u.note,u.receipt,u.voided?Pa(u.voided):""])},{name:"Expenses",columns:["Business date","Description","Original amount","Expenses","Paid via","Status","Recorded (PHT)","Reversed (PHT)"],widths:[18,46,22,16,18,16,30,30],money:[2,3],rows:t.expenses.map(u=>[u.day,u.label,u.amount/100,u.voided?0:u.amount/100,u.tender,u.voided?"Reversed":"Recorded",Pa(u.stamp),u.voided?Pa(u.voided):""])},{name:"Inventory",columns:["Product line","Product","Variant","Stock","Unit price","Unit cost","Retail value","Inventory at cost","Status","Low limit","Visibility","Opening count"],widths:[34,32,30,12,16,16,22,23,20,13,16,20],money:[4,5,6,7],rows:t.items.map(u=>[u.brand,u.name,u.variant,u.stock,u.unitPrice,qi(u.cost),u.unitPrice==null?null:u.unitPrice*u.stock,u.cost==null?null:u.stock*u.cost/100,u.status,u.minimum,u.visible?"Visible":"Hidden",u.counted??null])},{name:"Stock history",columns:["Recorded (PHT)","Activity","Product","Change","Balance","Note"],widths:[30,22,60,16,16,48],money:[],rows:t.history.map(u=>[Pa(u.stamp),u.action,u.label,u.delta,u.action==="Cost updated"?null:u.balance,u.note])}],i={};function s(u,c){i[u]=ym(c)}let l="application/vnd.openxmlformats-officedocument.spreadsheetml.";return s("[Content_Types].xml",kd+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="'+l+'sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="'+l+'styles+xml"/>'+r.map((u,c)=>'<Override PartName="/xl/worksheets/sheet'+(c+1)+'.xml" ContentType="'+l+'worksheet+xml"/>').join("")+"</Types>"),s("_rels/.rels",Gk('<Relationship Id="rId1" Type="'+xm+'/officeDocument" Target="xl/workbook.xml"/>')),s("xl/workbook.xml",kd+'<workbook xmlns="'+fx+'" xmlns:r="'+xm+'"><sheets>'+r.map((u,c)=>'<sheet name="'+jk(u.name)+'" sheetId="'+(c+1)+'" r:id="rId'+(c+1)+'"/>').join("")+"</sheets></workbook>"),s("xl/_rels/workbook.xml.rels",Gk(r.map((u,c)=>'<Relationship Id="rId'+(c+1)+'" Type="'+xm+'/worksheet" Target="worksheets/sheet'+(c+1)+'.xml"/>').join("")+'<Relationship Id="style" Type="'+xm+'/styles" Target="styles.xml"/>')),s("xl/styles.xml",kd+'<styleSheet xmlns="'+fx+'"><numFmts count="1"><numFmt numFmtId="164" formatCode="&quot;\u20B1&quot;#,##0.00;[Red](&quot;\u20B1&quot;#,##0.00)"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF125B53"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf xfId="0" numFmtId="0" fontId="0" fillId="0" borderId="0"/><xf xfId="0" numFmtId="0" fontId="1" fillId="2" borderId="0" applyFont="1" applyFill="1"/><xf xfId="0" numFmtId="164" fontId="0" fillId="0" borderId="0" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'),r.forEach((u,c)=>s("xl/worksheets/sheet"+(c+1)+".xml",u6(u))),qk(i,{level:5})}function c6(t,e,a){let n=Kk(t,e,a),r=URL.createObjectURL(new Blob([new Uint8Array(n)],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})),i=document.createElement("a");i.href=r,i.download="Dispo-Bar-"+a+"-"+(e||tn())+".xlsx",document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),1e4)}var jk,kd,fx,xm,Gk,qi,Xk=Gd(()=>{"use strict";Hk();hn();Fi();jk=t=>t.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),kd='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',fx="http://schemas.openxmlformats.org/spreadsheetml/2006/main",xm="http://schemas.openxmlformats.org/officeDocument/2006/relationships",Gk=t=>kd+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+t+"</Relationships>",qi=t=>t==null?null:t/100});var st=ze(ya(),1),$k=ze(ZC(),1);/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var JC=()=>{};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tL=function(t){let e=[],a=0;for(let n=0;n<t.length;n++){let r=t.charCodeAt(n);r<128?e[a++]=r:r<2048?(e[a++]=r>>6|192,e[a++]=r&63|128):(r&64512)===55296&&n+1<t.length&&(t.charCodeAt(n+1)&64512)===56320?(r=65536+((r&1023)<<10)+(t.charCodeAt(++n)&1023),e[a++]=r>>18|240,e[a++]=r>>12&63|128,e[a++]=r>>6&63|128,e[a++]=r&63|128):(e[a++]=r>>12|224,e[a++]=r>>6&63|128,e[a++]=r&63|128)}return e},SP=function(t){let e=[],a=0,n=0;for(;a<t.length;){let r=t[a++];if(r<128)e[n++]=String.fromCharCode(r);else if(r>191&&r<224){let i=t[a++];e[n++]=String.fromCharCode((r&31)<<6|i&63)}else if(r>239&&r<365){let i=t[a++],s=t[a++],l=t[a++],u=((r&7)<<18|(i&63)<<12|(s&63)<<6|l&63)-65536;e[n++]=String.fromCharCode(55296+(u>>10)),e[n++]=String.fromCharCode(56320+(u&1023))}else{let i=t[a++],s=t[a++];e[n++]=String.fromCharCode((r&15)<<12|(i&63)<<6|s&63)}}return e.join("")},aL={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();let a=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let r=0;r<t.length;r+=3){let i=t[r],s=r+1<t.length,l=s?t[r+1]:0,u=r+2<t.length,c=u?t[r+2]:0,f=i>>2,m=(i&3)<<4|l>>4,p=(l&15)<<2|c>>6,g=c&63;u||(g=64,s||(p=64)),n.push(a[f],a[m],a[p],a[g])}return n.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(tL(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):SP(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();let a=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let r=0;r<t.length;){let i=a[t.charAt(r++)],l=r<t.length?a[t.charAt(r)]:0;++r;let c=r<t.length?a[t.charAt(r)]:64;++r;let m=r<t.length?a[t.charAt(r)]:64;if(++r,i==null||l==null||c==null||m==null)throw new _v;let p=i<<2|l>>4;if(n.push(p),c!==64){let g=l<<4&240|c>>2;if(n.push(g),m!==64){let A=c<<6&192|m;n.push(A)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}},_v=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},_P=function(t){let e=tL(t);return aL.encodeByteArray(e,!0)},Lv=function(t){return _P(t).replace(/\./g,"")},Sh=function(t){try{return aL.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nL(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var CP=()=>nL().__FIREBASE_DEFAULTS__,LP=()=>{if(typeof process>"u"||typeof process.env>"u")return;let t=process.env.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},TP=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=t&&Sh(t[1]);return e&&JSON.parse(e)},_h=()=>{try{return JC()||CP()||LP()||TP()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},rL=t=>_h()?.emulatorHosts?.[t];var Tv=()=>_h()?.config,Ev=t=>_h()?.[`_${t}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wh=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,a)=>{this.resolve=e,this.reject=a})}wrapCallback(e){return(a,n)=>{a?this.reject(a):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(a):e(a,n))}}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pi(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Ch(t){return(await fetch(t,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ju={};function EP(){let t={prod:[],emulator:[]};for(let e of Object.keys(Ju))Ju[e]?t.emulator.push(e):t.prod.push(e);return t}function AP(t){let e=document.getElementById(t),a=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),a=!0),{created:a,element:e}}var $C=!1;function Av(t,e){if(typeof window>"u"||typeof document>"u"||!pi(window.location.host)||Ju[t]===e||Ju[t]||$C)return;Ju[t]=e;function a(p){return`__firebase__banner__${p}`}let n="__firebase__banner",i=EP().prod.length>0;function s(){let p=document.getElementById(n);p&&p.remove()}function l(p){p.style.display="flex",p.style.background="#7faaf0",p.style.position="fixed",p.style.bottom="5px",p.style.left="5px",p.style.padding=".5em",p.style.borderRadius="5px",p.style.alignItems="center"}function u(p,g){p.setAttribute("width","24"),p.setAttribute("id",g),p.setAttribute("height","24"),p.setAttribute("viewBox","0 0 24 24"),p.setAttribute("fill","none"),p.style.marginLeft="-6px"}function c(){let p=document.createElement("span");return p.style.cursor="pointer",p.style.marginLeft="16px",p.style.fontSize="24px",p.innerHTML=" &times;",p.onclick=()=>{$C=!0,s()},p}function f(p,g){p.setAttribute("id",g),p.innerText="Learn more",p.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",p.setAttribute("target","__blank"),p.style.paddingLeft="5px",p.style.textDecoration="underline"}function m(){let p=AP(n),g=a("text"),A=document.getElementById(g)||document.createElement("span"),k=a("learnmore"),T=document.getElementById(k)||document.createElement("a"),x=a("preprendIcon"),y=document.getElementById(x)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(p.created){let S=p.element;l(S),f(T,k);let L=c();u(y,x),S.append(y,A,T,L),document.body.appendChild(S)}i?(A.innerText="Preview backend disconnected.",y.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(y.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,A.innerText="Preview backend running in this workspace."),A.setAttribute("id",g)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",m):m()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function iL(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Rt())}function kP(){let t=_h()?.forceEnvironment;if(t==="node")return!0;if(t==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function sL(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function oL(){let t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function lL(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function uL(){let t=Rt();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function cL(){return!kP()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function kv(){try{return typeof indexedDB=="object"}catch{return!1}}function dL(){return new Promise((t,e)=>{try{let a=!0,n="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(n);r.onsuccess=()=>{r.result.close(),a||self.indexedDB.deleteDatabase(n),t(!0)},r.onupgradeneeded=()=>{a=!1},r.onerror=()=>{e(r.error?.message||"")}}catch(a){e(a)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var RP="FirebaseError",Ea=class t extends Error{constructor(e,a,n){super(a),this.code=e,this.customData=n,this.name=RP,Object.setPrototypeOf(this,t.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,hr.prototype.create)}},hr=class{constructor(e,a,n){this.service=e,this.serviceName=a,this.errors=n}create(e,...a){let n=a[0]||{},r=`${this.service}/${e}`,i=this.errors[e],s=i?DP(i,n):"Error",l=`${this.serviceName}: ${s} (${r}).`;return new Ea(r,l,n)}};function DP(t,e){return t.replace(PP,(a,n)=>{let r=e[n];return r!=null?String(r):`<${n}?>`})}var PP=/\{\$([^}]+)}/g;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fL(t){for(let e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function En(t,e){if(t===e)return!0;let a=Object.keys(t),n=Object.keys(e);for(let r of a){if(!n.includes(r))return!1;let i=t[r],s=e[r];if(eL(i)&&eL(s)){if(!En(i,s))return!1}else if(i!==s)return!1}for(let r of n)if(!a.includes(r))return!1;return!0}function eL(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Go(t){let e=[];for(let[a,n]of Object.entries(t))Array.isArray(n)?n.forEach(r=>{e.push(encodeURIComponent(a)+"="+encodeURIComponent(r))}):e.push(encodeURIComponent(a)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function jo(t){let e={};return t.replace(/^\?/,"").split("&").forEach(n=>{if(n){let[r,i]=n.split("=");e[decodeURIComponent(r)]=decodeURIComponent(i)}}),e}function Ko(t){let e=t.indexOf("?");if(!e)return"";let a=t.indexOf("#",e);return t.substring(e,a>0?a:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hL(t,e){let a=new Cv(t,e);return a.subscribe.bind(a)}var Cv=class{constructor(e,a){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=a,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(a=>{a.next(e)})}error(e){this.forEachObserver(a=>{a.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,a,n){let r;if(e===void 0&&a===void 0&&n===void 0)throw new Error("Missing Observer.");NP(e,["next","error","complete"])?r=e:r={next:e,error:a,complete:n},r.next===void 0&&(r.next=Sv),r.error===void 0&&(r.error=Sv),r.complete===void 0&&(r.complete=Sv);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch{}}),this.observers.push(r),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let a=0;a<this.observers.length;a++)this.sendOne(a,e)}sendOne(e,a){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{a(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function NP(t,e){if(typeof t!="object"||t===null)return!1;for(let a of e)if(a in t&&typeof t[a]=="function")return!0;return!1}function Sv(){}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var N6=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Je(t){return t&&t._delegate?t._delegate:t}var Xa=class{constructor(e,a,n){this.name=e,this.instanceFactory=a,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ps="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rv=class{constructor(e,a){this.name=e,this.container=a,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let a=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(a)){let n=new wh;if(this.instancesDeferred.set(a,n),this.isInitialized(a)||this.shouldAutoInitialize())try{let r=this.getOrInitializeService({instanceIdentifier:a});r&&n.resolve(r)}catch{}}return this.instancesDeferred.get(a).promise}getImmediate(e){let a=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(this.isInitialized(a)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:a})}catch(r){if(n)return null;throw r}else{if(n)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(OP(e))try{this.getOrInitializeService({instanceIdentifier:ps})}catch{}for(let[a,n]of this.instancesDeferred.entries()){let r=this.normalizeInstanceIdentifier(a);try{let i=this.getOrInitializeService({instanceIdentifier:r});n.resolve(i)}catch{}}}}clearInstance(e=ps){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(a=>"INTERNAL"in a).map(a=>a.INTERNAL.delete()),...e.filter(a=>"_delete"in a).map(a=>a._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=ps){return this.instances.has(e)}getOptions(e=ps){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:a={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let r=this.getOrInitializeService({instanceIdentifier:n,options:a});for(let[i,s]of this.instancesDeferred.entries()){let l=this.normalizeInstanceIdentifier(i);n===l&&s.resolve(r)}return r}onInit(e,a){let n=this.normalizeInstanceIdentifier(a),r=this.onInitCallbacks.get(n)??new Set;r.add(e),this.onInitCallbacks.set(n,r);let i=this.instances.get(n);return i&&e(i,n),()=>{r.delete(e)}}invokeOnInitCallbacks(e,a){let n=this.onInitCallbacks.get(a);if(n)for(let r of n)try{r(e,a)}catch{}}getOrInitializeService({instanceIdentifier:e,options:a={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:MP(e),options:a}),this.instances.set(e,n),this.instancesOptions.set(e,a),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=ps){return this.component?this.component.multipleInstances?e:ps:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function MP(t){return t===ps?void 0:t}function OP(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Lh=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let a=this.getProvider(e.name);if(a.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);a.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let a=new Rv(e,this);return this.providers.set(e,a),a}getProviders(){return Array.from(this.providers.values())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var VP=[],pe;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(pe||(pe={}));var BP={debug:pe.DEBUG,verbose:pe.VERBOSE,info:pe.INFO,warn:pe.WARN,error:pe.ERROR,silent:pe.SILENT},UP=pe.INFO,FP={[pe.DEBUG]:"log",[pe.VERBOSE]:"log",[pe.INFO]:"info",[pe.WARN]:"warn",[pe.ERROR]:"error"},zP=(t,e,...a)=>{if(e<t.logLevel)return;let n=new Date().toISOString(),r=FP[e];if(r)console[r](`[${n}]  ${t.name}:`,...a);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},mi=class{constructor(e){this.name=e,this._logLevel=UP,this._logHandler=zP,this._userLogHandler=null,VP.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in pe))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?BP[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,pe.DEBUG,...e),this._logHandler(this,pe.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,pe.VERBOSE,...e),this._logHandler(this,pe.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,pe.INFO,...e),this._logHandler(this,pe.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,pe.WARN,...e),this._logHandler(this,pe.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,pe.ERROR,...e),this._logHandler(this,pe.ERROR,...e)}};var qP=(t,e)=>e.some(a=>t instanceof a),pL,mL;function HP(){return pL||(pL=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function GP(){return mL||(mL=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var gL=new WeakMap,Pv=new WeakMap,yL=new WeakMap,Dv=new WeakMap,Mv=new WeakMap;function jP(t){let e=new Promise((a,n)=>{let r=()=>{t.removeEventListener("success",i),t.removeEventListener("error",s)},i=()=>{a(An(t.result)),r()},s=()=>{n(t.error),r()};t.addEventListener("success",i),t.addEventListener("error",s)});return e.then(a=>{a instanceof IDBCursor&&gL.set(a,t)}).catch(()=>{}),Mv.set(e,t),e}function KP(t){if(Pv.has(t))return;let e=new Promise((a,n)=>{let r=()=>{t.removeEventListener("complete",i),t.removeEventListener("error",s),t.removeEventListener("abort",s)},i=()=>{a(),r()},s=()=>{n(t.error||new DOMException("AbortError","AbortError")),r()};t.addEventListener("complete",i),t.addEventListener("error",s),t.addEventListener("abort",s)});Pv.set(t,e)}var Nv={get(t,e,a){if(t instanceof IDBTransaction){if(e==="done")return Pv.get(t);if(e==="objectStoreNames")return t.objectStoreNames||yL.get(t);if(e==="store")return a.objectStoreNames[1]?void 0:a.objectStore(a.objectStoreNames[0])}return An(t[e])},set(t,e,a){return t[e]=a,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function vL(t){Nv=t(Nv)}function WP(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...a){let n=t.call(Th(this),e,...a);return yL.set(n,e.sort?e.sort():[e]),An(n)}:GP().includes(t)?function(...e){return t.apply(Th(this),e),An(gL.get(this))}:function(...e){return An(t.apply(Th(this),e))}}function XP(t){return typeof t=="function"?WP(t):(t instanceof IDBTransaction&&KP(t),qP(t,HP())?new Proxy(t,Nv):t)}function An(t){if(t instanceof IDBRequest)return jP(t);if(Dv.has(t))return Dv.get(t);let e=XP(t);return e!==t&&(Dv.set(t,e),Mv.set(e,t)),e}var Th=t=>Mv.get(t);function xL(t,e,{blocked:a,upgrade:n,blocking:r,terminated:i}={}){let s=indexedDB.open(t,e),l=An(s);return n&&s.addEventListener("upgradeneeded",u=>{n(An(s.result),u.oldVersion,u.newVersion,An(s.transaction),u)}),a&&s.addEventListener("blocked",u=>a(u.oldVersion,u.newVersion,u)),l.then(u=>{i&&u.addEventListener("close",()=>i()),r&&u.addEventListener("versionchange",c=>r(c.oldVersion,c.newVersion,c))}).catch(()=>{}),l}var QP=["get","getKey","getAll","getAllKeys","count"],YP=["put","add","delete","clear"],Ov=new Map;function IL(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Ov.get(e))return Ov.get(e);let a=e.replace(/FromIndex$/,""),n=e!==a,r=YP.includes(a);if(!(a in(n?IDBIndex:IDBObjectStore).prototype)||!(r||QP.includes(a)))return;let i=async function(s,...l){let u=this.transaction(s,r?"readwrite":"readonly"),c=u.store;return n&&(c=c.index(l.shift())),(await Promise.all([c[a](...l),r&&u.done]))[0]};return Ov.set(e,i),i}vL(t=>({...t,get:(e,a,n)=>IL(e,a)||t.get(e,a,n),has:(e,a)=>!!IL(e,a)||t.has(e,a)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bv=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(a=>{if(ZP(a)){let n=a.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(a=>a).join(" ")}};function ZP(t){return t.getComponent()?.type==="VERSION"}var Uv="@firebase/app",bL="0.14.6";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pr=new mi("@firebase/app"),JP="@firebase/app-compat",$P="@firebase/analytics-compat",eN="@firebase/analytics",tN="@firebase/app-check-compat",aN="@firebase/app-check",nN="@firebase/auth",rN="@firebase/auth-compat",iN="@firebase/database",sN="@firebase/data-connect",oN="@firebase/database-compat",lN="@firebase/functions",uN="@firebase/functions-compat",cN="@firebase/installations",dN="@firebase/installations-compat",fN="@firebase/messaging",hN="@firebase/messaging-compat",pN="@firebase/performance",mN="@firebase/performance-compat",gN="@firebase/remote-config",yN="@firebase/remote-config-compat",vN="@firebase/storage",IN="@firebase/storage-compat",xN="@firebase/firestore",bN="@firebase/ai",wN="@firebase/firestore-compat",SN="firebase",_N="12.6.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fv="[DEFAULT]",CN={[Uv]:"fire-core",[JP]:"fire-core-compat",[eN]:"fire-analytics",[$P]:"fire-analytics-compat",[aN]:"fire-app-check",[tN]:"fire-app-check-compat",[nN]:"fire-auth",[rN]:"fire-auth-compat",[iN]:"fire-rtdb",[sN]:"fire-data-connect",[oN]:"fire-rtdb-compat",[lN]:"fire-fn",[uN]:"fire-fn-compat",[cN]:"fire-iid",[dN]:"fire-iid-compat",[fN]:"fire-fcm",[hN]:"fire-fcm-compat",[pN]:"fire-perf",[mN]:"fire-perf-compat",[gN]:"fire-rc",[yN]:"fire-rc-compat",[vN]:"fire-gcs",[IN]:"fire-gcs-compat",[xN]:"fire-fst",[wN]:"fire-fst-compat",[bN]:"fire-vertex","fire-js":"fire-js",[SN]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Eh=new Map,LN=new Map,zv=new Map;function wL(t,e){try{t.container.addComponent(e)}catch(a){pr.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,a)}}function yi(t){let e=t.name;if(zv.has(e))return pr.debug(`There were multiple attempts to register component ${e}.`),!1;zv.set(e,t);for(let a of Eh.values())wL(a,t);for(let a of LN.values())wL(a,t);return!0}function ec(t,e){let a=t.container.getProvider("heartbeat").getImmediate({optional:!0});return a&&a.triggerHeartbeat(),t.container.getProvider(e)}function Aa(t){return t==null?!1:t.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var TN={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},gi=new hr("app","Firebase",TN);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qv=class{constructor(e,a,n){this._isDeleted=!1,this._options={...e},this._config={...a},this._name=a.name,this._automaticDataCollectionEnabled=a.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new Xa("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw gi.create("app-deleted",{appName:this._name})}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vi=_N;function jv(t,e={}){let a=t;typeof e!="object"&&(e={name:e});let n={name:Fv,automaticDataCollectionEnabled:!0,...e},r=n.name;if(typeof r!="string"||!r)throw gi.create("bad-app-name",{appName:String(r)});if(a||(a=Tv()),!a)throw gi.create("no-options");let i=Eh.get(r);if(i){if(En(a,i.options)&&En(n,i.config))return i;throw gi.create("duplicate-app",{appName:r})}let s=new Lh(r);for(let u of zv.values())s.addComponent(u);let l=new qv(a,n,s);return Eh.set(r,l),l}function Kv(t=Fv){let e=Eh.get(t);if(!e&&t===Fv&&Tv())return jv();if(!e)throw gi.create("no-app",{appName:t});return e}function ln(t,e,a){let n=CN[t]??t;a&&(n+=`-${a}`);let r=n.match(/\s|\//),i=e.match(/\s|\//);if(r||i){let s=[`Unable to register library "${n}" with version "${e}":`];r&&s.push(`library name "${n}" contains illegal characters (whitespace or "/")`),r&&i&&s.push("and"),i&&s.push(`version name "${e}" contains illegal characters (whitespace or "/")`),pr.warn(s.join(" "));return}yi(new Xa(`${n}-version`,()=>({library:n,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var EN="firebase-heartbeat-database",AN=1,$u="firebase-heartbeat-store",Vv=null;function LL(){return Vv||(Vv=xL(EN,AN,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore($u)}catch(a){console.warn(a)}}}}).catch(t=>{throw gi.create("idb-open",{originalErrorMessage:t.message})})),Vv}async function kN(t){try{let a=(await LL()).transaction($u),n=await a.objectStore($u).get(TL(t));return await a.done,n}catch(e){if(e instanceof Ea)pr.warn(e.message);else{let a=gi.create("idb-get",{originalErrorMessage:e?.message});pr.warn(a.message)}}}async function SL(t,e){try{let n=(await LL()).transaction($u,"readwrite");await n.objectStore($u).put(e,TL(t)),await n.done}catch(a){if(a instanceof Ea)pr.warn(a.message);else{let n=gi.create("idb-set",{originalErrorMessage:a?.message});pr.warn(n.message)}}}function TL(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var RN=1024,DN=30,Hv=class{constructor(e){this.container=e,this._heartbeatsCache=null;let a=this.container.getProvider("app").getImmediate();this._storage=new Gv(a),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){try{let a=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),n=_L();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===n||this._heartbeatsCache.heartbeats.some(r=>r.date===n))return;if(this._heartbeatsCache.heartbeats.push({date:n,agent:a}),this._heartbeatsCache.heartbeats.length>DN){let r=NN(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(r,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){pr.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=_L(),{heartbeatsToSend:a,unsentEntries:n}=PN(this._heartbeatsCache.heartbeats),r=Lv(JSON.stringify({version:2,heartbeats:a}));return this._heartbeatsCache.lastSentHeartbeatDate=e,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(e){return pr.warn(e),""}}};function _L(){return new Date().toISOString().substring(0,10)}function PN(t,e=RN){let a=[],n=t.slice();for(let r of t){let i=a.find(s=>s.agent===r.agent);if(i){if(i.dates.push(r.date),CL(a)>e){i.dates.pop();break}}else if(a.push({agent:r.agent,dates:[r.date]}),CL(a)>e){a.pop();break}n=n.slice(1)}return{heartbeatsToSend:a,unsentEntries:n}}var Gv=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return kv()?dL().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let a=await kN(this.app);return a?.heartbeats?a:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return SL(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return SL(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}else return}};function CL(t){return Lv(JSON.stringify({version:2,heartbeats:t})).length}function NN(t){if(t.length===0)return-1;let e=0,a=t[0].date;for(let n=1;n<t.length;n++)t[n].date<a&&(a=t[n].date,e=n);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function MN(t){yi(new Xa("platform-logger",e=>new Bv(e),"PRIVATE")),yi(new Xa("heartbeat",e=>new Hv(e),"PRIVATE")),ln(Uv,bL,t),ln(Uv,bL,"esm2020"),ln("fire-js","")}MN("");/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function KL(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var WL=KL,XL=new hr("auth","Firebase",KL());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mh=new mi("@firebase/auth");function ON(t,...e){Mh.logLevel<=pe.WARN&&Mh.warn(`Auth (${vi}): ${t}`,...e)}function kh(t,...e){Mh.logLevel<=pe.ERROR&&Mh.error(`Auth (${vi}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function un(t,...e){throw yI(t,...e)}function Rn(t,...e){return yI(t,...e)}function QL(t,e,a){let n={...WL(),[e]:a};return new hr("auth","Firebase",n).create(e,{appName:t.name})}function bi(t){return QL(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function yI(t,...e){if(typeof t!="string"){let a=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=t.name),t._errorFactory.create(a,...n)}return XL.create(t,...e)}function J(t,e,...a){if(!t)throw yI(e,...a)}function kn(t){let e="INTERNAL ASSERTION FAILED: "+t;throw kh(e),new Error(e)}function gr(t,e){t||kn(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jv(){return typeof self<"u"&&self.location?.href||""}function VN(){return EL()==="http:"||EL()==="https:"}function EL(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function BN(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(VN()||oL()||"connection"in navigator)?navigator.onLine:!0}function UN(){if(typeof navigator>"u")return null;let t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ms=class{constructor(e,a){this.shortDelay=e,this.longDelay=a,gr(a>e,"Short delay should be less than long delay!"),this.isMobile=iL()||lL()}get(){return BN()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vI(t,e){gr(t.emulator,"Emulator should always be set here");let{url:a}=t.emulator;return e?`${a}${e.startsWith("/")?e.slice(1):e}`:a}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Oh=class{static initialize(e,a,n){this.fetchImpl=e,a&&(this.headersImpl=a),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;kn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;kn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;kn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var FN={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zN=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],qN=new ms(3e4,6e4);function Dt(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function Xt(t,e,a,n,r={}){return YL(t,r,async()=>{let i={},s={};n&&(e==="GET"?s=n:i={body:JSON.stringify(n)});let l=Go({key:t.config.apiKey,...s}).slice(1),u=await t._getAdditionalHeaders();u["Content-Type"]="application/json",t.languageCode&&(u["X-Firebase-Locale"]=t.languageCode);let c={method:e,headers:u,...i};return sL()||(c.referrerPolicy="no-referrer"),t.emulatorConfig&&pi(t.emulatorConfig.host)&&(c.credentials="include"),Oh.fetch()(await ZL(t,t.config.apiHost,a,l),c)})}async function YL(t,e,a){t._canInitEmulator=!1;let n={...FN,...e};try{let r=new $v(t),i=await Promise.race([a(),r.promise]);r.clearNetworkTimeout();let s=await i.json();if("needConfirmation"in s)throw ac(t,"account-exists-with-different-credential",s);if(i.ok&&!("errorMessage"in s))return s;{let l=i.ok?s.errorMessage:s.error.message,[u,c]=l.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw ac(t,"credential-already-in-use",s);if(u==="EMAIL_EXISTS")throw ac(t,"email-already-in-use",s);if(u==="USER_DISABLED")throw ac(t,"user-disabled",s);let f=n[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(c)throw QL(t,f,c);un(t,f)}}catch(r){if(r instanceof Ea)throw r;un(t,"network-request-failed",{message:String(r)})}}async function bs(t,e,a,n,r={}){let i=await Xt(t,e,a,n,r);return"mfaPendingCredential"in i&&un(t,"multi-factor-auth-required",{_serverResponse:i}),i}async function ZL(t,e,a,n){let r=`${e}${a}?${n}`,i=t,s=i.config.emulator?vI(t.config,r):`${t.config.apiScheme}://${r}`;return zN.includes(a)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(s).toString():s}function HN(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var $v=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((a,n)=>{this.timer=setTimeout(()=>n(Rn(this.auth,"network-request-failed")),qN.get())})}};function ac(t,e,a){let n={appName:t.name};a.email&&(n.email=a.email),a.phoneNumber&&(n.phoneNumber=a.phoneNumber);let r=Rn(t,e,n);return r.customData._tokenResponse=a,r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function AL(t){return t!==void 0&&t.enterprise!==void 0}var Vh=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let a of this.recaptchaEnforcementState)if(a.provider&&a.provider===e)return HN(a.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function JL(t,e){return Xt(t,"GET","/v2/recaptchaConfig",Dt(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function GN(t,e){return Xt(t,"POST","/v1/accounts:delete",e)}async function Bh(t,e){return Xt(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nc(t){if(t)try{let e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $L(t,e=!1){let a=Je(t),n=await a.getIdToken(e),r=II(n);J(r&&r.exp&&r.auth_time&&r.iat,a.auth,"internal-error");let i=typeof r.firebase=="object"?r.firebase:void 0,s=i?.sign_in_provider;return{claims:r,token:n,authTime:nc(Wv(r.auth_time)),issuedAtTime:nc(Wv(r.iat)),expirationTime:nc(Wv(r.exp)),signInProvider:s||null,signInSecondFactor:i?.sign_in_second_factor||null}}function Wv(t){return Number(t)*1e3}function II(t){let[e,a,n]=t.split(".");if(e===void 0||a===void 0||n===void 0)return kh("JWT malformed, contained fewer than 3 sections"),null;try{let r=Sh(a);return r?JSON.parse(r):(kh("Failed to decode base64 JWT payload"),null)}catch(r){return kh("Caught error parsing JWT payload as JSON",r?.toString()),null}}function kL(t){let e=II(t);return J(e,"internal-error"),J(typeof e.exp<"u","internal-error"),J(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function oc(t,e,a=!1){if(a)return e;try{return await e}catch(n){throw n instanceof Ea&&jN(n)&&t.auth.currentUser===t&&await t.auth.signOut(),n}}function jN({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var eI=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){let a=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),a}else{this.errorBackoff=3e4;let n=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,n)}}schedule(e=!1){if(!this.isRunning)return;let a=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},a)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lc=class{constructor(e,a){this.createdAt=e,this.lastLoginAt=a,this._initializeTime()}_initializeTime(){this.lastSignInTime=nc(this.lastLoginAt),this.creationTime=nc(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Uh(t){let e=t.auth,a=await t.getIdToken(),n=await oc(t,Bh(e,{idToken:a}));J(n?.users.length,e,"internal-error");let r=n.users[0];t._notifyReloadListener(r);let i=r.providerUserInfo?.length?tT(r.providerUserInfo):[],s=KN(t.providerData,i),l=t.isAnonymous,u=!(t.email&&r.passwordHash)&&!s?.length,c=l?u:!1,f={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:s,metadata:new lc(r.createdAt,r.lastLoginAt),isAnonymous:c};Object.assign(t,f)}async function eT(t){let e=Je(t);await Uh(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function KN(t,e){return[...t.filter(n=>!e.some(r=>r.providerId===n.providerId)),...e]}function tT(t){return t.map(({providerId:e,...a})=>({providerId:e,uid:a.rawId||"",displayName:a.displayName||null,email:a.email||null,phoneNumber:a.phoneNumber||null,photoURL:a.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function WN(t,e){let a=await YL(t,{},async()=>{let n=Go({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:r,apiKey:i}=t.config,s=await ZL(t,r,"/v1/token",`key=${i}`),l=await t._getAdditionalHeaders();l["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:l,body:n};return t.emulatorConfig&&pi(t.emulatorConfig.host)&&(u.credentials="include"),Oh.fetch()(s,u)});return{accessToken:a.access_token,expiresIn:a.expires_in,refreshToken:a.refresh_token}}async function XN(t,e){return Xt(t,"POST","/v2/accounts:revokeToken",Dt(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rc=class t{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){J(e.idToken,"internal-error"),J(typeof e.idToken<"u","internal-error"),J(typeof e.refreshToken<"u","internal-error");let a="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):kL(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,a)}updateFromIdToken(e){J(e.length!==0,"internal-error");let a=kL(e);this.updateTokensAndExpiration(e,null,a)}async getToken(e,a=!1){return!a&&this.accessToken&&!this.isExpired?this.accessToken:(J(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,a){let{accessToken:n,refreshToken:r,expiresIn:i}=await WN(e,a);this.updateTokensAndExpiration(n,r,Number(i))}updateTokensAndExpiration(e,a,n){this.refreshToken=a||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,a){let{refreshToken:n,accessToken:r,expirationTime:i}=a,s=new t;return n&&(J(typeof n=="string","internal-error",{appName:e}),s.refreshToken=n),r&&(J(typeof r=="string","internal-error",{appName:e}),s.accessToken=r),i&&(J(typeof i=="number","internal-error",{appName:e}),s.expirationTime=i),s}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new t,this.toJSON())}_performRefresh(){return kn("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ii(t,e){J(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}var xi=class t{constructor({uid:e,auth:a,stsTokenManager:n,...r}){this.providerId="firebase",this.proactiveRefresh=new eI(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=a,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new lc(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){let a=await oc(this,this.stsTokenManager.getToken(this.auth,e));return J(a,this.auth,"internal-error"),this.accessToken!==a&&(this.accessToken=a,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),a}getIdTokenResult(e){return $L(this,e)}reload(){return eT(this)}_assign(e){this!==e&&(J(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(a=>({...a})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let a=new t({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return a.metadata._copy(this.metadata),a}_onReload(e){J(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,a=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),a&&await Uh(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Aa(this.auth.app))return Promise.reject(bi(this.auth));let e=await this.getIdToken();return await oc(this,GN(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,a){let n=a.displayName??void 0,r=a.email??void 0,i=a.phoneNumber??void 0,s=a.photoURL??void 0,l=a.tenantId??void 0,u=a._redirectEventId??void 0,c=a.createdAt??void 0,f=a.lastLoginAt??void 0,{uid:m,emailVerified:p,isAnonymous:g,providerData:A,stsTokenManager:k}=a;J(m&&k,e,"internal-error");let T=rc.fromJSON(this.name,k);J(typeof m=="string",e,"internal-error"),Ii(n,e.name),Ii(r,e.name),J(typeof p=="boolean",e,"internal-error"),J(typeof g=="boolean",e,"internal-error"),Ii(i,e.name),Ii(s,e.name),Ii(l,e.name),Ii(u,e.name),Ii(c,e.name),Ii(f,e.name);let x=new t({uid:m,auth:e,email:r,emailVerified:p,displayName:n,isAnonymous:g,photoURL:s,phoneNumber:i,tenantId:l,stsTokenManager:T,createdAt:c,lastLoginAt:f});return A&&Array.isArray(A)&&(x.providerData=A.map(y=>({...y}))),u&&(x._redirectEventId=u),x}static async _fromIdTokenResponse(e,a,n=!1){let r=new rc;r.updateFromServerResponse(a);let i=new t({uid:a.localId,auth:e,stsTokenManager:r,isAnonymous:n});return await Uh(i),i}static async _fromGetAccountInfoResponse(e,a,n){let r=a.users[0];J(r.localId!==void 0,"internal-error");let i=r.providerUserInfo!==void 0?tT(r.providerUserInfo):[],s=!(r.email&&r.passwordHash)&&!i?.length,l=new rc;l.updateFromIdToken(n);let u=new t({uid:r.localId,auth:e,stsTokenManager:l,isAnonymous:s}),c={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:i,metadata:new lc(r.createdAt,r.lastLoginAt),isAnonymous:!(r.email&&r.passwordHash)&&!i?.length};return Object.assign(u,c),u}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var RL=new Map;function mr(t){gr(t instanceof Function,"Expected a class definition");let e=RL.get(t);return e?(gr(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,RL.set(t,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fh=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,a){this.storage[e]=a}async _get(e){let a=this.storage[e];return a===void 0?null:a}async _remove(e){delete this.storage[e]}_addListener(e,a){}_removeListener(e,a){}};Fh.type="NONE";var tI=Fh;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rh(t,e,a){return`firebase:${t}:${e}:${a}`}var zh=class t{constructor(e,a,n){this.persistence=e,this.auth=a,this.userKey=n;let{config:r,name:i}=this.auth;this.fullUserKey=Rh(this.userKey,r.apiKey,i),this.fullPersistenceKey=Rh("persistence",r.apiKey,i),this.boundEventHandler=a._onStorageEvent.bind(a),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let a=await Bh(this.auth,{idToken:e}).catch(()=>{});return a?xi._fromGetAccountInfoResponse(this.auth,a,e):null}return xi._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let a=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,a)return this.setCurrentUser(a)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,a,n="authUser"){if(!a.length)return new t(mr(tI),e,n);let r=(await Promise.all(a.map(async c=>{if(await c._isAvailable())return c}))).filter(c=>c),i=r[0]||mr(tI),s=Rh(n,e.config.apiKey,e.name),l=null;for(let c of a)try{let f=await c._get(s);if(f){let m;if(typeof f=="string"){let p=await Bh(e,{idToken:f}).catch(()=>{});if(!p)break;m=await xi._fromGetAccountInfoResponse(e,p,f)}else m=xi._fromJSON(e,f);c!==i&&(l=m),i=c;break}}catch{}let u=r.filter(c=>c._shouldAllowMigration);return!i._shouldAllowMigration||!u.length?new t(i,e,n):(i=u[0],l&&await i._set(s,l.toJSON()),await Promise.all(a.map(async c=>{if(c!==i)try{await c._remove(s)}catch{}})),new t(i,e,n))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function DL(t){let e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(iT(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(aT(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(oT(e))return"Blackberry";if(lT(e))return"Webos";if(nT(e))return"Safari";if((e.includes("chrome/")||rT(e))&&!e.includes("edge/"))return"Chrome";if(sT(e))return"Android";{let a=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=t.match(a);if(n?.length===2)return n[1]}return"Other"}function aT(t=Rt()){return/firefox\//i.test(t)}function nT(t=Rt()){let e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function rT(t=Rt()){return/crios\//i.test(t)}function iT(t=Rt()){return/iemobile/i.test(t)}function sT(t=Rt()){return/android/i.test(t)}function oT(t=Rt()){return/blackberry/i.test(t)}function lT(t=Rt()){return/webos/i.test(t)}function xI(t=Rt()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function QN(t=Rt()){return xI(t)&&!!window.navigator?.standalone}function YN(){return uL()&&document.documentMode===10}function uT(t=Rt()){return xI(t)||sT(t)||lT(t)||oT(t)||/windows phone/i.test(t)||iT(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cT(t,e=[]){let a;switch(t){case"Browser":a=DL(Rt());break;case"Worker":a=`${DL(Rt())}-${t}`;break;default:a=t}let n=e.length?e.join(","):"FirebaseCore-web";return`${a}/JsCore/${vi}/${n}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var aI=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,a){let n=i=>new Promise((s,l)=>{try{let u=e(i);s(u)}catch(u){l(u)}});n.onAbort=a,this.queue.push(n);let r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let a=[];try{for(let n of this.queue)await n(e),n.onAbort&&a.push(n.onAbort)}catch(n){a.reverse();for(let r of a)try{r()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n?.message})}}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ZN(t,e={}){return Xt(t,"GET","/v2/passwordPolicy",Dt(t,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var JN=6,nI=class{constructor(e){let a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=a.minPasswordLength??JN,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let a={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,a),this.validatePasswordCharacterOptions(e,a),a.isValid&&(a.isValid=a.meetsMinPasswordLength??!0),a.isValid&&(a.isValid=a.meetsMaxPasswordLength??!0),a.isValid&&(a.isValid=a.containsLowercaseLetter??!0),a.isValid&&(a.isValid=a.containsUppercaseLetter??!0),a.isValid&&(a.isValid=a.containsNumericCharacter??!0),a.isValid&&(a.isValid=a.containsNonAlphanumericCharacter??!0),a}validatePasswordLengthOptions(e,a){let n=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;n&&(a.meetsMinPasswordLength=e.length>=n),r&&(a.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,a){this.updatePasswordCharacterOptionsStatuses(a,!1,!1,!1,!1);let n;for(let r=0;r<e.length;r++)n=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(a,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,a,n,r,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=a)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rI=class{constructor(e,a,n,r){this.app=e,this.heartbeatServiceProvider=a,this.appCheckServiceProvider=n,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new qh(this),this.idTokenSubscription=new qh(this),this.beforeStateQueue=new aI(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=XL,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,a){return a&&(this._popupRedirectResolver=mr(a)),this._initializationPromise=this.queue(async()=>{if(!this._deleted&&(this.persistenceManager=await zh.create(this,e),this._resolvePersistenceManagerAvailable?.(),!this._deleted)){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(a),this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let a=await Bh(this,{idToken:e}),n=await xi._fromGetAccountInfoResponse(this,a,e);await this.directlySetCurrentUser(n)}catch(a){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",a),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(Aa(this.app)){let i=this.app.settings.authIdToken;return i?new Promise(s=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(i).then(s,s))}):this.directlySetCurrentUser(null)}let a=await this.assertedPersistence.getCurrentUser(),n=a,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let i=this.redirectUser?._redirectEventId,s=n?._redirectEventId,l=await this.tryRedirectSignIn(e);(!i||i===s)&&l?.user&&(n=l.user,r=!0)}if(!n)return this.directlySetCurrentUser(null);if(!n._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(n)}catch(i){n=a,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(i))}return n?this.reloadAndSetCurrentUserOrClear(n):this.directlySetCurrentUser(null)}return J(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===n._redirectEventId?this.directlySetCurrentUser(n):this.reloadAndSetCurrentUserOrClear(n)}async tryRedirectSignIn(e){let a=null;try{a=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return a}async reloadAndSetCurrentUserOrClear(e){try{await Uh(e)}catch(a){if(a?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=UN()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Aa(this.app))return Promise.reject(bi(this));let a=e?Je(e):null;return a&&J(a.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(a&&a._clone(this))}async _updateCurrentUser(e,a=!1){if(!this._deleted)return e&&J(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),a||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Aa(this.app)?Promise.reject(bi(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Aa(this.app)?Promise.reject(bi(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(mr(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let a=this._getPasswordPolicyInternal();return a.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):a.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await ZN(this),a=new nI(e);this.tenantId===null?this._projectPasswordPolicy=a:this._tenantPasswordPolicies[this.tenantId]=a}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new hr("auth","Firebase",e())}onAuthStateChanged(e,a,n){return this.registerStateListener(this.authStateSubscription,e,a,n)}beforeAuthStateChanged(e,a){return this.beforeStateQueue.pushCallback(e,a)}onIdTokenChanged(e,a,n){return this.registerStateListener(this.idTokenSubscription,e,a,n)}authStateReady(){return new Promise((e,a)=>{if(this.currentUser)e();else{let n=this.onAuthStateChanged(()=>{n(),e()},a)}})}async revokeAccessToken(e){if(this.currentUser){let a=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:a};this.tenantId!=null&&(n.tenantId=this.tenantId),await XN(this,n)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,a){let n=await this.getOrInitRedirectPersistenceManager(a);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let a=e&&mr(e)||this._popupRedirectResolver;J(a,this,"argument-error"),this.redirectPersistenceManager=await zh.create(this,[mr(a._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,a,n,r){if(this._deleted)return()=>{};let i=typeof a=="function"?a:a.next.bind(a),s=!1,l=this._isInitialized?Promise.resolve():this._initializationPromise;if(J(l,this,"internal-error"),l.then(()=>{s||i(this.currentUser)}),typeof a=="function"){let u=e.addObserver(a,n,r);return()=>{s=!0,u()}}else{let u=e.addObserver(a);return()=>{s=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return J(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=cT(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let a=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();a&&(e["X-Firebase-Client"]=a);let n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){if(Aa(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&ON(`Error while retrieving App Check token: ${e.error}`),e?.token}};function wi(t){return Je(t)}var qh=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=hL(a=>this.observer=a)}get next(){return J(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sp={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function $N(t){sp=t}function dT(t){return sp.loadJS(t)}function eM(){return sp.recaptchaEnterpriseScript}function tM(){return sp.gapiScript}function fT(t){return`__${t}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var iI=class{constructor(){this.enterprise=new sI}ready(e){e()}execute(e,a){return Promise.resolve("token")}render(e,a){return""}},sI=class{ready(e){e()}execute(e,a){return Promise.resolve("token")}render(e,a){return""}};var aM="recaptcha-enterprise",ic="NO_RECAPTCHA",Hh=class{constructor(e){this.type=aM,this.auth=wi(e)}async verify(e="verify",a=!1){async function n(i){if(!a){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(s,l)=>{JL(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)l(new Error("recaptcha Enterprise site key undefined"));else{let c=new Vh(u);return i.tenantId==null?i._agentRecaptchaConfig=c:i._tenantRecaptchaConfigs[i.tenantId]=c,s(c.siteKey)}}).catch(u=>{l(u)})})}function r(i,s,l){let u=window.grecaptcha;AL(u)?u.enterprise.ready(()=>{u.enterprise.execute(i,{action:e}).then(c=>{s(c)}).catch(()=>{s(ic)})}):l(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new iI().execute("siteKey",{action:"verify"}):new Promise((i,s)=>{n(this.auth).then(l=>{if(!a&&AL(window.grecaptcha))r(l,i,s);else{if(typeof window>"u"){s(new Error("RecaptchaVerifier is only supported in browser"));return}let u=eM();u.length!==0&&(u+=l),dT(u).then(()=>{r(l,i,s)}).catch(c=>{s(c)})}}).catch(l=>{s(l)})})}};async function tc(t,e,a,n=!1,r=!1){let i=new Hh(t),s;if(r)s=ic;else try{s=await i.verify(a)}catch{s=await i.verify(a,!0)}let l={...e};if(a==="mfaSmsEnrollment"||a==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in l){let u=l.phoneEnrollmentInfo.phoneNumber,c=l.phoneEnrollmentInfo.recaptchaToken;Object.assign(l,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:c,captchaResponse:s,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in l){let u=l.phoneSignInInfo.recaptchaToken;Object.assign(l,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:s,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return l}return n?Object.assign(l,{captchaResp:s}):Object.assign(l,{captchaResponse:s}),Object.assign(l,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(l,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),l}async function sc(t,e,a,n,r){if(r==="EMAIL_PASSWORD_PROVIDER")if(t._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let i=await tc(t,e,a,a==="getOobCode");return n(t,i)}else return n(t,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${a} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let s=await tc(t,e,a,a==="getOobCode");return n(t,s)}else return Promise.reject(i)});else if(r==="PHONE_PROVIDER")if(t._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let i=await tc(t,e,a);return n(t,i).catch(async s=>{if(t._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(s.code==="auth/missing-recaptcha-token"||s.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${a} flow.`);let l=await tc(t,e,a,!1,!0);return n(t,l)}return Promise.reject(s)})}else{let i=await tc(t,e,a,!1,!0);return n(t,i)}else return Promise.reject(r+" provider is not supported.")}async function nM(t){let e=wi(t),a=await JL(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),n=new Vh(a);e.tenantId==null?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,n.isAnyProviderEnabled()&&new Hh(e).verify()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hT(t,e){let a=ec(t,"auth");if(a.isInitialized()){let r=a.getImmediate(),i=a.getOptions();if(En(i,e??{}))return r;un(r,"already-initialized")}return a.initialize({options:e})}function rM(t,e){let a=e?.persistence||[],n=(Array.isArray(a)?a:[a]).map(mr);e?.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(n,e?.popupRedirectResolver)}function pT(t,e,a){let n=wi(t);J(/^https?:\/\//.test(e),n,"invalid-emulator-scheme");let r=!!a?.disableWarnings,i=mT(e),{host:s,port:l}=iM(e),u=l===null?"":`:${l}`,c={url:`${i}//${s}${u}/`},f=Object.freeze({host:s,port:l,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:r})});if(!n._canInitEmulator){J(n.config.emulator&&n.emulatorConfig,n,"emulator-config-failed"),J(En(c,n.config.emulator)&&En(f,n.emulatorConfig),n,"emulator-config-failed");return}n.config.emulator=c,n.emulatorConfig=f,n.settings.appVerificationDisabledForTesting=!0,pi(s)?(Ch(`${i}//${s}${u}`),Av("Auth",!0)):r||sM()}function mT(t){let e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function iM(t){let e=mT(t),a=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!a)return{host:"",port:null};let n=a[2].split("@").pop()||"",r=/^(\[[^\]]+\])(:|$)/.exec(n);if(r){let i=r[1];return{host:i,port:PL(n.substr(i.length+1))}}else{let[i,s]=n.split(":");return{host:i,port:PL(s)}}}function PL(t){if(!t)return null;let e=Number(t);return isNaN(e)?null:e}function sM(){function t(){let e=document.createElement("p"),a=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",a.position="fixed",a.width="100%",a.backgroundColor="#ffffff",a.border=".1em solid #000000",a.color="#b50000",a.bottom="0px",a.left="0px",a.margin="0px",a.zIndex="10000",a.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gs=class{constructor(e,a){this.providerId=e,this.signInMethod=a}toJSON(){return kn("not implemented")}_getIdTokenResponse(e){return kn("not implemented")}_linkToIdToken(e,a){return kn("not implemented")}_getReauthenticationResolver(e){return kn("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function oM(t,e){return Xt(t,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function lM(t,e){return bs(t,"POST","/v1/accounts:signInWithPassword",Dt(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function uM(t,e){return bs(t,"POST","/v1/accounts:signInWithEmailLink",Dt(t,e))}async function cM(t,e){return bs(t,"POST","/v1/accounts:signInWithEmailLink",Dt(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uc=class t extends gs{constructor(e,a,n,r=null){super("password",n),this._email=e,this._password=a,this._tenantId=r}static _fromEmailAndPassword(e,a){return new t(e,a,"password")}static _fromEmailAndCode(e,a,n=null){return new t(e,a,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let a=typeof e=="string"?JSON.parse(e):e;if(a?.email&&a?.password){if(a.signInMethod==="password")return this._fromEmailAndPassword(a.email,a.password);if(a.signInMethod==="emailLink")return this._fromEmailAndCode(a.email,a.password,a.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let a={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return sc(e,a,"signInWithPassword",lM,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return uM(e,{email:this._email,oobCode:this._password});default:un(e,"internal-error")}}async _linkToIdToken(e,a){switch(this.signInMethod){case"password":let n={idToken:a,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return sc(e,n,"signUpPassword",oM,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return cM(e,{idToken:a,email:this._email,oobCode:this._password});default:un(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Wo(t,e){return bs(t,"POST","/v1/accounts:signInWithIdp",Dt(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dM="http://localhost",ys=class t extends gs{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let a=new t(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(a.idToken=e.idToken),e.accessToken&&(a.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(a.nonce=e.nonce),e.pendingToken&&(a.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(a.accessToken=e.oauthToken,a.secret=e.oauthTokenSecret):un("argument-error"),a}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let a=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:r,...i}=a;if(!n||!r)return null;let s=new t(n,r);return s.idToken=i.idToken||void 0,s.accessToken=i.accessToken||void 0,s.secret=i.secret,s.nonce=i.nonce,s.pendingToken=i.pendingToken||null,s}_getIdTokenResponse(e){let a=this.buildRequest();return Wo(e,a)}_linkToIdToken(e,a){let n=this.buildRequest();return n.idToken=a,Wo(e,n)}_getReauthenticationResolver(e){let a=this.buildRequest();return a.autoCreate=!1,Wo(e,a)}buildRequest(){let e={requestUri:dM,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let a={};this.idToken&&(a.id_token=this.idToken),this.accessToken&&(a.access_token=this.accessToken),this.secret&&(a.oauth_token_secret=this.secret),a.providerId=this.providerId,this.nonce&&!this.pendingToken&&(a.nonce=this.nonce),e.postBody=Go(a)}return e}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function NL(t,e){return Xt(t,"POST","/v1/accounts:sendVerificationCode",Dt(t,e))}async function fM(t,e){return bs(t,"POST","/v1/accounts:signInWithPhoneNumber",Dt(t,e))}async function hM(t,e){let a=await bs(t,"POST","/v1/accounts:signInWithPhoneNumber",Dt(t,e));if(a.temporaryProof)throw ac(t,"account-exists-with-different-credential",a);return a}var pM={USER_NOT_FOUND:"user-not-found"};async function mM(t,e){let a={...e,operation:"REAUTH"};return bs(t,"POST","/v1/accounts:signInWithPhoneNumber",Dt(t,a),pM)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cc=class t extends gs{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,a){return new t({verificationId:e,verificationCode:a})}static _fromTokenResponse(e,a){return new t({phoneNumber:e,temporaryProof:a})}_getIdTokenResponse(e){return fM(e,this._makeVerificationRequest())}_linkToIdToken(e,a){return hM(e,{idToken:a,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return mM(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:a,verificationId:n,verificationCode:r}=this.params;return e&&a?{temporaryProof:e,phoneNumber:a}:{sessionInfo:n,code:r}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:a,verificationCode:n,phoneNumber:r,temporaryProof:i}=e;return!n&&!a&&!r&&!i?null:new t({verificationId:a,verificationCode:n,phoneNumber:r,temporaryProof:i})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gM(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function yM(t){let e=jo(Ko(t)).link,a=e?jo(Ko(e)).deep_link_id:null,n=jo(Ko(t)).deep_link_id;return(n?jo(Ko(n)).link:null)||n||a||e||t}var Gh=class t{constructor(e){let a=jo(Ko(e)),n=a.apiKey??null,r=a.oobCode??null,i=gM(a.mode??null);J(n&&r&&i,"argument-error"),this.apiKey=n,this.operation=i,this.code=r,this.continueUrl=a.continueUrl??null,this.languageCode=a.lang??null,this.tenantId=a.tenantId??null}static parseLink(e){let a=yM(e);try{return new t(a)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vs=class t{constructor(){this.providerId=t.PROVIDER_ID}static credential(e,a){return uc._fromEmailAndPassword(e,a)}static credentialWithLink(e,a){let n=Gh.parseLink(a);return J(n,"argument-error"),uc._fromEmailAndCode(e,n.code,n.tenantId)}};vs.PROVIDER_ID="password";vs.EMAIL_PASSWORD_SIGN_IN_METHOD="password";vs.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jh=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Is=class extends jh{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dc=class t extends Is{constructor(){super("facebook.com")}static credential(e){return ys._fromParams({providerId:t.PROVIDER_ID,signInMethod:t.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return t.credentialFromTaggedObject(e)}static credentialFromError(e){return t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return t.credential(e.oauthAccessToken)}catch{return null}}};dc.FACEBOOK_SIGN_IN_METHOD="facebook.com";dc.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fc=class t extends Is{constructor(){super("google.com"),this.addScope("profile")}static credential(e,a){return ys._fromParams({providerId:t.PROVIDER_ID,signInMethod:t.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:a})}static credentialFromResult(e){return t.credentialFromTaggedObject(e)}static credentialFromError(e){return t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:a,oauthAccessToken:n}=e;if(!a&&!n)return null;try{return t.credential(a,n)}catch{return null}}};fc.GOOGLE_SIGN_IN_METHOD="google.com";fc.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hc=class t extends Is{constructor(){super("github.com")}static credential(e){return ys._fromParams({providerId:t.PROVIDER_ID,signInMethod:t.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return t.credentialFromTaggedObject(e)}static credentialFromError(e){return t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return t.credential(e.oauthAccessToken)}catch{return null}}};hc.GITHUB_SIGN_IN_METHOD="github.com";hc.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pc=class t extends Is{constructor(){super("twitter.com")}static credential(e,a){return ys._fromParams({providerId:t.PROVIDER_ID,signInMethod:t.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:a})}static credentialFromResult(e){return t.credentialFromTaggedObject(e)}static credentialFromError(e){return t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:a,oauthTokenSecret:n}=e;if(!a||!n)return null;try{return t.credential(a,n)}catch{return null}}};pc.TWITTER_SIGN_IN_METHOD="twitter.com";pc.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mc=class t{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,a,n,r=!1){let i=await xi._fromIdTokenResponse(e,n,r),s=ML(n);return new t({user:i,providerId:s,_tokenResponse:n,operationType:a})}static async _forOperation(e,a,n){await e._updateTokensIfNecessary(n,!0);let r=ML(n);return new t({user:e,providerId:r,_tokenResponse:n,operationType:a})}};function ML(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oI=class t extends Ea{constructor(e,a,n,r){super(a.code,a.message),this.operationType=n,this.user=r,Object.setPrototypeOf(this,t.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:a.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,a,n,r){return new t(e,a,n,r)}};function gT(t,e,a,n){return(e==="reauthenticate"?a._getReauthenticationResolver(t):a._getIdTokenResponse(t)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?oI._fromErrorAndOperation(t,i,e,n):i})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function vM(t,e,a=!1){let n=await oc(t,e._linkToIdToken(t.auth,await t.getIdToken()),a);return mc._forOperation(t,"link",n)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function IM(t,e,a=!1){let{auth:n}=t;if(Aa(n.app))return Promise.reject(bi(n));let r="reauthenticate";try{let i=await oc(t,gT(n,r,e,t),a);J(i.idToken,n,"internal-error");let s=II(i.idToken);J(s,n,"internal-error");let{sub:l}=s;return J(t.uid===l,n,"user-mismatch"),mc._forOperation(t,r,i)}catch(i){throw i?.code==="auth/user-not-found"&&un(n,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function yT(t,e,a=!1){if(Aa(t.app))return Promise.reject(bi(t));let n="signIn",r=await gT(t,n,e),i=await mc._fromIdTokenResponse(t,n,r);return a||await t._updateCurrentUser(i.user),i}async function vT(t,e){return yT(wi(t),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function xM(t){let e=wi(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}function bI(t,e,a){return Aa(t.app)?Promise.reject(bi(t)):vT(Je(t),vs.credential(e,a)).catch(async n=>{throw n.code==="auth/password-does-not-meet-requirements"&&xM(t),n})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wI(t,e){return Je(t).setPersistence(e)}function IT(t,e,a,n){return Je(t).onIdTokenChanged(e,a,n)}function xT(t,e,a){return Je(t).beforeAuthStateChanged(e,a)}function SI(t,e,a,n){return Je(t).onAuthStateChanged(e,a,n)}function _I(t){return Je(t).signOut()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function OL(t,e){return Xt(t,"POST","/v2/accounts/mfaEnrollment:start",Dt(t,e))}function bM(t,e){return Xt(t,"POST","/v2/accounts/mfaEnrollment:finalize",Dt(t,e))}function wM(t,e){return Xt(t,"POST","/v2/accounts/mfaEnrollment:start",Dt(t,e))}function SM(t,e){return Xt(t,"POST","/v2/accounts/mfaEnrollment:finalize",Dt(t,e))}var Kh="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wh=class{constructor(e,a){this.storageRetriever=e,this.type=a}_isAvailable(){try{return this.storage?(this.storage.setItem(Kh,"1"),this.storage.removeItem(Kh),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,a){return this.storage.setItem(e,JSON.stringify(a)),Promise.resolve()}_get(e){let a=this.storage.getItem(e);return Promise.resolve(a?JSON.parse(a):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _M=1e3,CM=10,Xh=class extends Wh{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,a)=>this.onStorageEvent(e,a),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=uT(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let a of Object.keys(this.listeners)){let n=this.storage.getItem(a),r=this.localCache[a];n!==r&&e(a,r,n)}}onStorageEvent(e,a=!1){if(!e.key){this.forAllChangedKeys((s,l,u)=>{this.notifyListeners(s,u)});return}let n=e.key;a?this.detachListener():this.stopPolling();let r=()=>{let s=this.storage.getItem(n);!a&&this.localCache[n]===s||this.notifyListeners(n,s)},i=this.storage.getItem(n);YN()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,CM):r()}notifyListeners(e,a){this.localCache[e]=a;let n=this.listeners[e];if(n)for(let r of Array.from(n))r(a&&JSON.parse(a))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,a,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:a,newValue:n}),!0)})},_M)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,a){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(a)}_removeListener(e,a){this.listeners[e]&&(this.listeners[e].delete(a),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,a){await super._set(e,a),this.localCache[e]=JSON.stringify(a)}async _get(e){let a=await super._get(e);return this.localCache[e]=JSON.stringify(a),a}async _remove(e){await super._remove(e),delete this.localCache[e]}};Xh.type="LOCAL";var bT=Xh;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var LM=1e3;function Xv(t){let e=t.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),a=RegExp(`${e}=([^;]+)`);return document.cookie.match(a)?.[1]??null}function Qv(t){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${t.split(":")[3]}`}var lI=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let a=new URL(`${window.location.origin}/__cookies__`);return a.searchParams.set("finalTarget",e),a}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,a){}async _get(e){if(!this._isAvailable())return null;let a=Qv(e);return window.cookieStore?(await window.cookieStore.get(a))?.value:Xv(a)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let n=Qv(e);document.cookie=`${n}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,a){if(!this._isAvailable())return;let n=Qv(e);if(window.cookieStore){let l=(c=>{let f=c.changed.find(p=>p.name===n);f&&a(f.value),c.deleted.find(p=>p.name===n)&&a(null)}),u=()=>window.cookieStore.removeEventListener("change",l);return this.listenerUnsubscribes.set(a,u),window.cookieStore.addEventListener("change",l)}let r=Xv(n),i=setInterval(()=>{let l=Xv(n);l!==r&&(a(l),r=l)},LM),s=()=>clearInterval(i);this.listenerUnsubscribes.set(a,s)}_removeListener(e,a){let n=this.listenerUnsubscribes.get(a);n&&(n(),this.listenerUnsubscribes.delete(a))}};lI.type="COOKIE";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qh=class extends Wh{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,a){}_removeListener(e,a){}};Qh.type="SESSION";var vc=Qh;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function TM(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(a){return{fulfilled:!1,reason:a}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yh=class t{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let a=this.receivers.find(r=>r.isListeningto(e));if(a)return a;let n=new t(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let a=e,{eventId:n,eventType:r,data:i}=a.data,s=this.handlersMap[r];if(!s?.size)return;a.ports[0].postMessage({status:"ack",eventId:n,eventType:r});let l=Array.from(s).map(async c=>c(a.origin,i)),u=await TM(l);a.ports[0].postMessage({status:"done",eventId:n,eventType:r,response:u})}_subscribe(e,a){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(a)}_unsubscribe(e,a){this.handlersMap[e]&&a&&this.handlersMap[e].delete(a),(!a||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Yh.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function CI(t="",e=10){let a="";for(let n=0;n<e;n++)a+=Math.floor(Math.random()*10);return t+a}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uI=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,a,n=50){let r=typeof MessageChannel<"u"?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let i,s;return new Promise((l,u)=>{let c=CI("",20);r.port1.start();let f=setTimeout(()=>{u(new Error("unsupported_event"))},n);s={messageChannel:r,onMessage(m){let p=m;if(p.data.eventId===c)switch(p.data.status){case"ack":clearTimeout(f),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),l(p.data.response);break;default:clearTimeout(f),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(s),r.port1.addEventListener("message",s.onMessage),this.target.postMessage({eventType:e,eventId:c,data:a},[r.port2])}).finally(()=>{s&&this.removeMessageHandler(s)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Dn(){return window}function EM(t){Dn().location.href=t}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wT(){return typeof Dn().WorkerGlobalScope<"u"&&typeof Dn().importScripts=="function"}async function AM(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function kM(){return navigator?.serviceWorker?.controller||null}function RM(){return wT()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ST="firebaseLocalStorageDb",DM=1,Zh="firebaseLocalStorage",_T="fbase_key",xs=class{constructor(e){this.request=e}toPromise(){return new Promise((e,a)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{a(this.request.error)})})}};function op(t,e){return t.transaction([Zh],e?"readwrite":"readonly").objectStore(Zh)}function PM(){let t=indexedDB.deleteDatabase(ST);return new xs(t).toPromise()}function cI(){let t=indexedDB.open(ST,DM);return new Promise((e,a)=>{t.addEventListener("error",()=>{a(t.error)}),t.addEventListener("upgradeneeded",()=>{let n=t.result;try{n.createObjectStore(Zh,{keyPath:_T})}catch(r){a(r)}}),t.addEventListener("success",async()=>{let n=t.result;n.objectStoreNames.contains(Zh)?e(n):(n.close(),await PM(),e(await cI()))})})}async function VL(t,e,a){let n=op(t,!0).put({[_T]:e,value:a});return new xs(n).toPromise()}async function NM(t,e){let a=op(t,!1).get(e),n=await new xs(a).toPromise();return n===void 0?null:n.value}function BL(t,e){let a=op(t,!0).delete(e);return new xs(a).toPromise()}var MM=800,OM=3,Jh=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await cI(),this.db)}async _withRetries(e){let a=0;for(;;)try{let n=await this._openDb();return await e(n)}catch(n){if(a++>OM)throw n;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return wT()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Yh._getInstance(RM()),this.receiver._subscribe("keyChanged",async(e,a)=>({keyProcessed:(await this._poll()).includes(a.key)})),this.receiver._subscribe("ping",async(e,a)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await AM(),!this.activeServiceWorker)return;this.sender=new uI(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||kM()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await cI();return await VL(e,Kh,"1"),await BL(e,Kh),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,a){return this._withPendingWrite(async()=>(await this._withRetries(n=>VL(n,e,a)),this.localCache[e]=a,this.notifyServiceWorker(e)))}async _get(e){let a=await this._withRetries(n=>NM(n,e));return this.localCache[e]=a,a}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(a=>BL(a,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(r=>{let i=op(r,!1).getAll();return new xs(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let a=[],n=new Set;if(e.length!==0)for(let{fbase_key:r,value:i}of e)n.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(i)&&(this.notifyListeners(r,i),a.push(r));for(let r of Object.keys(this.localCache))this.localCache[r]&&!n.has(r)&&(this.notifyListeners(r,null),a.push(r));return a}notifyListeners(e,a){this.localCache[e]=a;let n=this.listeners[e];if(n)for(let r of Array.from(n))r(a)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),MM)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,a){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(a)}_removeListener(e,a){this.listeners[e]&&(this.listeners[e].delete(a),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};Jh.type="LOCAL";var CT=Jh;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function UL(t,e){return Xt(t,"POST","/v2/accounts/mfaSignIn:start",Dt(t,e))}function VM(t,e){return Xt(t,"POST","/v2/accounts/mfaSignIn:finalize",Dt(t,e))}function BM(t,e){return Xt(t,"POST","/v2/accounts/mfaSignIn:finalize",Dt(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var n5=fT("rcb"),r5=new ms(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Dh="recaptcha";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function UM(t,e,a){if(!t._getRecaptchaConfig())try{await nM(t)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let n;if(typeof e=="string"?n={phoneNumber:e}:n=e,"session"in n){let r=n.session;if("phoneNumber"in n){J(r.type==="enroll",t,"internal-error");let i={idToken:r.credential,phoneEnrollmentInfo:{phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await sc(t,i,"mfaSmsEnrollment",async(c,f)=>{if(f.phoneEnrollmentInfo.captchaResponse===ic){J(a?.type===Dh,c,"argument-error");let m=await Yv(c,f,a);return OL(c,m)}return OL(c,f)},"PHONE_PROVIDER").catch(c=>Promise.reject(c))).phoneSessionInfo.sessionInfo}else{J(r.type==="signin",t,"internal-error");let i=n.multiFactorHint?.uid||n.multiFactorUid;J(i,t,"missing-multi-factor-info");let s={mfaPendingCredential:r.credential,mfaEnrollmentId:i,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await sc(t,s,"mfaSmsSignIn",async(f,m)=>{if(m.phoneSignInInfo.captchaResponse===ic){J(a?.type===Dh,f,"argument-error");let p=await Yv(f,m,a);return UL(f,p)}return UL(f,m)},"PHONE_PROVIDER").catch(f=>Promise.reject(f))).phoneResponseInfo.sessionInfo}}else{let r={phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await sc(t,r,"sendVerificationCode",async(u,c)=>{if(c.captchaResponse===ic){J(a?.type===Dh,u,"argument-error");let f=await Yv(u,c,a);return NL(u,f)}return NL(u,c)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).sessionInfo}}finally{a?._reset()}}async function Yv(t,e,a){J(a.type===Dh,t,"argument-error");let n=await a.verify();J(typeof n=="string",t,"argument-error");let r={...e};if("phoneEnrollmentInfo"in r){let i=r.phoneEnrollmentInfo.phoneNumber,s=r.phoneEnrollmentInfo.captchaResponse,l=r.phoneEnrollmentInfo.clientType,u=r.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(r,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:n,captchaResponse:s,clientType:l,recaptchaVersion:u}}),r}else if("phoneSignInInfo"in r){let i=r.phoneSignInInfo.captchaResponse,s=r.phoneSignInInfo.clientType,l=r.phoneSignInInfo.recaptchaVersion;return Object.assign(r,{phoneSignInInfo:{recaptchaToken:n,captchaResponse:i,clientType:s,recaptchaVersion:l}}),r}else return Object.assign(r,{recaptchaToken:n}),r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gc=class t{constructor(e){this.providerId=t.PROVIDER_ID,this.auth=wi(e)}verifyPhoneNumber(e,a){return UM(this.auth,e,Je(a))}static credential(e,a){return cc._fromVerification(e,a)}static credentialFromResult(e){let a=e;return t.credentialFromTaggedObject(a)}static credentialFromError(e){return t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:a,temporaryProof:n}=e;return a&&n?cc._fromTokenResponse(a,n):null}};gc.PROVIDER_ID="phone";gc.PHONE_SIGN_IN_METHOD="phone";/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function FM(t,e){return e?mr(e):(J(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yc=class extends gs{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Wo(e,this._buildIdpRequest())}_linkToIdToken(e,a){return Wo(e,this._buildIdpRequest(a))}_getReauthenticationResolver(e){return Wo(e,this._buildIdpRequest())}_buildIdpRequest(e){let a={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(a.idToken=e),a}};function zM(t){return yT(t.auth,new yc(t),t.bypassAuthState)}function qM(t){let{auth:e,user:a}=t;return J(a,e,"internal-error"),IM(a,new yc(t),t.bypassAuthState)}async function HM(t){let{auth:e,user:a}=t;return J(a,e,"internal-error"),vM(a,new yc(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $h=class{constructor(e,a,n,r,i=!1){this.auth=e,this.resolver=n,this.user=r,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(a)?a:[a]}execute(){return new Promise(async(e,a)=>{this.pendingPromise={resolve:e,reject:a};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){let{urlResponse:a,sessionId:n,postBody:r,tenantId:i,error:s,type:l}=e;if(s){this.reject(s);return}let u={auth:this.auth,requestUri:a,sessionId:n,tenantId:i||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(u))}catch(c){this.reject(c)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return zM;case"linkViaPopup":case"linkViaRedirect":return HM;case"reauthViaPopup":case"reauthViaRedirect":return qM;default:un(this.auth,"internal-error")}}resolve(e){gr(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){gr(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var GM=new ms(2e3,1e4);var dI=class t extends $h{constructor(e,a,n,r,i){super(e,a,r,i),this.provider=n,this.authWindow=null,this.pollId=null,t.currentPopupAction&&t.currentPopupAction.cancel(),t.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return J(e,this.auth,"internal-error"),e}async onExecution(){gr(this.filter.length===1,"Popup operations only handle one event");let e=CI();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(a=>{this.reject(a)}),this.resolver._isIframeWebStorageSupported(this.auth,a=>{a||this.reject(Rn(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(Rn(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,t.currentPopupAction=null}pollUserCancellation(){let e=()=>{if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Rn(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,GM.get())};e()}};dI.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jM="pendingRedirect",Ph=new Map,fI=class extends $h{constructor(e,a,n=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],a,void 0,n),this.eventId=null}async execute(){let e=Ph.get(this.auth._key());if(!e){try{let n=await KM(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(n)}catch(a){e=()=>Promise.reject(a)}Ph.set(this.auth._key(),e)}return this.bypassAuthState||Ph.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let a=await this.auth._redirectUserForId(e.eventId);if(a)return this.user=a,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function KM(t,e){let a=QM(e),n=XM(t);if(!await n._isAvailable())return!1;let r=await n._get(a)==="true";return await n._remove(a),r}function WM(t,e){Ph.set(t._key(),e)}function XM(t){return mr(t._redirectPersistence)}function QM(t){return Rh(jM,t.config.apiKey,t.name)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function YM(t,e,a=!1){if(Aa(t.app))return Promise.reject(bi(t));let n=wi(t),r=FM(n,e),s=await new fI(n,r,a).execute();return s&&!a&&(delete s.user._redirectEventId,await n._persistUserIfCurrent(s.user),await n._setRedirectUser(null,e)),s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ZM=600*1e3,hI=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let a=!1;return this.consumers.forEach(n=>{this.isEventForConsumer(e,n)&&(a=!0,this.sendToConsumer(e,n),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!JM(e)||(this.hasHandledPotentialRedirect=!0,a||(this.queuedRedirectEvent=e,a=!0)),a}sendToConsumer(e,a){if(e.error&&!LT(e)){let n=e.error.code?.split("auth/")[1]||"internal-error";a.onError(Rn(this.auth,n))}else a.onAuthEvent(e)}isEventForConsumer(e,a){let n=a.eventId===null||!!e.eventId&&e.eventId===a.eventId;return a.filter.includes(e.type)&&n}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=ZM&&this.cachedEventUids.clear(),this.cachedEventUids.has(FL(e))}saveEventToCache(e){this.cachedEventUids.add(FL(e)),this.lastProcessedEventTime=Date.now()}};function FL(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function LT({type:t,error:e}){return t==="unknown"&&e?.code==="auth/no-auth-event"}function JM(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return LT(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $M(t,e={}){return Xt(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var eO=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,tO=/^https?/;async function aO(t){if(t.config.emulator)return;let{authorizedDomains:e}=await $M(t);for(let a of e)try{if(nO(a))return}catch{}un(t,"unauthorized-domain")}function nO(t){let e=Jv(),{protocol:a,hostname:n}=new URL(e);if(t.startsWith("chrome-extension://")){let s=new URL(t);return s.hostname===""&&n===""?a==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):a==="chrome-extension:"&&s.hostname===n}if(!tO.test(a))return!1;if(eO.test(t))return n===t;let r=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+r+"|"+r+")$","i").test(n)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rO=new ms(3e4,6e4);function zL(){let t=Dn().___jsl;if(t?.H){for(let e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let a=0;a<t.CP.length;a++)t.CP[a]=null}}function iO(t){return new Promise((e,a)=>{function n(){zL(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{zL(),a(Rn(t,"network-request-failed"))},timeout:rO.get()})}if(Dn().gapi?.iframes?.Iframe)e(gapi.iframes.getContext());else if(Dn().gapi?.load)n();else{let r=fT("iframefcb");return Dn()[r]=()=>{gapi.load?n():a(Rn(t,"network-request-failed"))},dT(`${tM()}?onload=${r}`).catch(i=>a(i))}}).catch(e=>{throw Nh=null,e})}var Nh=null;function sO(t){return Nh=Nh||iO(t),Nh}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oO=new ms(5e3,15e3),lO="__/auth/iframe",uO="emulator/auth/iframe",cO={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},dO=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function fO(t){let e=t.config;J(e.authDomain,t,"auth-domain-config-required");let a=e.emulator?vI(e,uO):`https://${t.config.authDomain}/${lO}`,n={apiKey:e.apiKey,appName:t.name,v:vi},r=dO.get(t.config.apiHost);r&&(n.eid=r);let i=t._getFrameworks();return i.length&&(n.fw=i.join(",")),`${a}?${Go(n).slice(1)}`}async function hO(t){let e=await sO(t),a=Dn().gapi;return J(a,t,"internal-error"),e.open({where:document.body,url:fO(t),messageHandlersFilter:a.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:cO,dontclear:!0},n=>new Promise(async(r,i)=>{await n.restyle({setHideOnLeave:!1});let s=Rn(t,"network-request-failed"),l=Dn().setTimeout(()=>{i(s)},oO.get());function u(){Dn().clearTimeout(l),r(n)}n.ping(u).then(u,()=>{i(s)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pO={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},mO=500,gO=600,yO="_blank",vO="http://localhost",ep=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function IO(t,e,a,n=mO,r=gO){let i=Math.max((window.screen.availHeight-r)/2,0).toString(),s=Math.max((window.screen.availWidth-n)/2,0).toString(),l="",u={...pO,width:n.toString(),height:r.toString(),top:i,left:s},c=Rt().toLowerCase();a&&(l=rT(c)?yO:a),aT(c)&&(e=e||vO,u.scrollbars="yes");let f=Object.entries(u).reduce((p,[g,A])=>`${p}${g}=${A},`,"");if(QN(c)&&l!=="_self")return xO(e||"",l),new ep(null);let m=window.open(e||"",l,f);J(m,t,"popup-blocked");try{m.focus()}catch{}return new ep(m)}function xO(t,e){let a=document.createElement("a");a.href=t,a.target=e;let n=document.createEvent("MouseEvent");n.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),a.dispatchEvent(n)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bO="__/auth/handler",wO="emulator/auth/handler",SO=encodeURIComponent("fac");async function qL(t,e,a,n,r,i){J(t.config.authDomain,t,"auth-domain-config-required"),J(t.config.apiKey,t,"invalid-api-key");let s={apiKey:t.config.apiKey,appName:t.name,authType:a,redirectUrl:n,v:vi,eventId:r};if(e instanceof jh){e.setDefaultLanguage(t.languageCode),s.providerId=e.providerId||"",fL(e.getCustomParameters())||(s.customParameters=JSON.stringify(e.getCustomParameters()));for(let[f,m]of Object.entries(i||{}))s[f]=m}if(e instanceof Is){let f=e.getScopes().filter(m=>m!=="");f.length>0&&(s.scopes=f.join(","))}t.tenantId&&(s.tid=t.tenantId);let l=s;for(let f of Object.keys(l))l[f]===void 0&&delete l[f];let u=await t._getAppCheckToken(),c=u?`#${SO}=${encodeURIComponent(u)}`:"";return`${_O(t)}?${Go(l).slice(1)}${c}`}function _O({config:t}){return t.emulator?vI(t,wO):`https://${t.authDomain}/${bO}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zv="webStorageSupport",pI=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=vc,this._completeRedirectFn=YM,this._overrideRedirectResult=WM}async _openPopup(e,a,n,r){gr(this.eventManagers[e._key()]?.manager,"_initialize() not called before _openPopup()");let i=await qL(e,a,n,Jv(),r);return IO(e,i,CI())}async _openRedirect(e,a,n,r){await this._originValidation(e);let i=await qL(e,a,n,Jv(),r);return EM(i),new Promise(()=>{})}_initialize(e){let a=e._key();if(this.eventManagers[a]){let{manager:r,promise:i}=this.eventManagers[a];return r?Promise.resolve(r):(gr(i,"If manager is not set, promise should be"),i)}let n=this.initAndGetManager(e);return this.eventManagers[a]={promise:n},n.catch(()=>{delete this.eventManagers[a]}),n}async initAndGetManager(e){let a=await hO(e),n=new hI(e);return a.register("authEvent",r=>(J(r?.authEvent,e,"invalid-auth-event"),{status:n.onEvent(r.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:n},this.iframes[e._key()]=a,n}_isIframeWebStorageSupported(e,a){this.iframes[e._key()].send(Zv,{type:Zv},r=>{let i=r?.[0]?.[Zv];i!==void 0&&a(!!i),un(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let a=e._key();return this.originValidationPromises[a]||(this.originValidationPromises[a]=aO(e)),this.originValidationPromises[a]}get _shouldInitProactively(){return uT()||nT()||xI()}},TT=pI,tp=class{constructor(e){this.factorId=e}_process(e,a,n){switch(a.type){case"enroll":return this._finalizeEnroll(e,a.credential,n);case"signin":return this._finalizeSignIn(e,a.credential);default:return kn("unexpected MultiFactorSessionType")}}},mI=class t extends tp{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new t(e)}_finalizeEnroll(e,a,n){return bM(e,{idToken:a,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,a){return VM(e,{mfaPendingCredential:a,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},ap=class{constructor(){}static assertion(e){return mI._fromCredential(e)}};ap.FACTOR_ID="phone";var np=class{static assertionForEnrollment(e,a){return rp._fromSecret(e,a)}static assertionForSignIn(e,a){return rp._fromEnrollmentId(e,a)}static async generateSecret(e){let a=e;J(typeof a.user?.auth<"u","internal-error");let n=await wM(a.user.auth,{idToken:a.credential,totpEnrollmentInfo:{}});return ip._fromStartTotpMfaEnrollmentResponse(n,a.user.auth)}};np.FACTOR_ID="totp";var rp=class t extends tp{constructor(e,a,n){super("totp"),this.otp=e,this.enrollmentId=a,this.secret=n}static _fromSecret(e,a){return new t(a,void 0,e)}static _fromEnrollmentId(e,a){return new t(a,e)}async _finalizeEnroll(e,a,n){return J(typeof this.secret<"u",e,"argument-error"),SM(e,{idToken:a,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,a){J(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let n={verificationCode:this.otp};return BM(e,{mfaPendingCredential:a,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}},ip=class t{constructor(e,a,n,r,i,s,l){this.sessionInfo=s,this.auth=l,this.secretKey=e,this.hashingAlgorithm=a,this.codeLength=n,this.codeIntervalSeconds=r,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,a){return new t(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,a)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,a){let n=!1;return(Ah(e)||Ah(a))&&(n=!0),n&&(Ah(e)&&(e=this.auth.currentUser?.email||"unknownuser"),Ah(a)&&(a=this.auth.name)),`otpauth://totp/${a}:${e}?secret=${this.secretKey}&issuer=${a}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Ah(t){return typeof t>"u"||t?.length===0}var HL="@firebase/auth",GL="1.11.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gI=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let a=this.auth.onIdTokenChanged(n=>{e(n?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,a),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let a=this.internalListeners.get(e);a&&(this.internalListeners.delete(e),a(),this.updateProactiveRefresh())}assertAuthConfigured(){J(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function CO(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function LO(t){yi(new Xa("auth",(e,{options:a})=>{let n=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:s,authDomain:l}=n.options;J(s&&!s.includes(":"),"invalid-api-key",{appName:n.name});let u={apiKey:s,authDomain:l,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:cT(t)},c=new rI(n,r,i,u);return rM(c,a),c},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,a,n)=>{e.getProvider("auth-internal").initialize()})),yi(new Xa("auth-internal",e=>{let a=wi(e.getProvider("auth").getImmediate());return(n=>new gI(n))(a)},"PRIVATE").setInstantiationMode("EXPLICIT")),ln(HL,GL,CO(t)),ln(HL,GL,"esm2020")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var TO=300,EO=Ev("authIdTokenMaxAge")||TO,jL=null,AO=t=>async e=>{let a=e&&await e.getIdTokenResult(),n=a&&(new Date().getTime()-Date.parse(a.issuedAtTime))/1e3;if(n&&n>EO)return;let r=a?.token;jL!==r&&(jL=r,await fetch(t,{method:r?"POST":"DELETE",headers:r?{Authorization:`Bearer ${r}`}:{}}))};function LI(t=Kv()){let e=ec(t,"auth");if(e.isInitialized())return e.getImmediate();let a=hT(t,{popupRedirectResolver:TT,persistence:[CT,bT,vc]}),n=Ev("authTokenSyncURL");if(n&&typeof isSecureContext=="boolean"&&isSecureContext){let i=new URL(n,location.origin);if(location.origin===i.origin){let s=AO(i.toString());xT(a,s,()=>s(a.currentUser)),IT(a,l=>s(l))}}let r=rL("auth");return r&&pT(a,`http://${r}`),a}function kO(){return document.getElementsByTagName("head")?.[0]??document}$N({loadJS(t){return new Promise((e,a)=>{let n=document.createElement("script");n.setAttribute("src",t),n.onload=e,n.onerror=r=>{let i=Rn("internal-error");i.customData=r,a(i)},n.type="text/javascript",n.charset="UTF-8",kO().appendChild(n)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});LO("Browser");var ET=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},AT={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var yr,TI;(function(){var t;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(b,v){function w(){}w.prototype=v.prototype,b.F=v.prototype,b.prototype=new w,b.prototype.constructor=b,b.D=function(C,E,R){for(var _=Array(arguments.length-2),re=2;re<arguments.length;re++)_[re-2]=arguments[re];return v.prototype[E].apply(C,_)}}function a(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(n,a),n.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function r(b,v,w){w||(w=0);let C=Array(16);if(typeof v=="string")for(var E=0;E<16;++E)C[E]=v.charCodeAt(w++)|v.charCodeAt(w++)<<8|v.charCodeAt(w++)<<16|v.charCodeAt(w++)<<24;else for(E=0;E<16;++E)C[E]=v[w++]|v[w++]<<8|v[w++]<<16|v[w++]<<24;v=b.g[0],w=b.g[1],E=b.g[2];let R=b.g[3],_;_=v+(R^w&(E^R))+C[0]+3614090360&4294967295,v=w+(_<<7&4294967295|_>>>25),_=R+(E^v&(w^E))+C[1]+3905402710&4294967295,R=v+(_<<12&4294967295|_>>>20),_=E+(w^R&(v^w))+C[2]+606105819&4294967295,E=R+(_<<17&4294967295|_>>>15),_=w+(v^E&(R^v))+C[3]+3250441966&4294967295,w=E+(_<<22&4294967295|_>>>10),_=v+(R^w&(E^R))+C[4]+4118548399&4294967295,v=w+(_<<7&4294967295|_>>>25),_=R+(E^v&(w^E))+C[5]+1200080426&4294967295,R=v+(_<<12&4294967295|_>>>20),_=E+(w^R&(v^w))+C[6]+2821735955&4294967295,E=R+(_<<17&4294967295|_>>>15),_=w+(v^E&(R^v))+C[7]+4249261313&4294967295,w=E+(_<<22&4294967295|_>>>10),_=v+(R^w&(E^R))+C[8]+1770035416&4294967295,v=w+(_<<7&4294967295|_>>>25),_=R+(E^v&(w^E))+C[9]+2336552879&4294967295,R=v+(_<<12&4294967295|_>>>20),_=E+(w^R&(v^w))+C[10]+4294925233&4294967295,E=R+(_<<17&4294967295|_>>>15),_=w+(v^E&(R^v))+C[11]+2304563134&4294967295,w=E+(_<<22&4294967295|_>>>10),_=v+(R^w&(E^R))+C[12]+1804603682&4294967295,v=w+(_<<7&4294967295|_>>>25),_=R+(E^v&(w^E))+C[13]+4254626195&4294967295,R=v+(_<<12&4294967295|_>>>20),_=E+(w^R&(v^w))+C[14]+2792965006&4294967295,E=R+(_<<17&4294967295|_>>>15),_=w+(v^E&(R^v))+C[15]+1236535329&4294967295,w=E+(_<<22&4294967295|_>>>10),_=v+(E^R&(w^E))+C[1]+4129170786&4294967295,v=w+(_<<5&4294967295|_>>>27),_=R+(w^E&(v^w))+C[6]+3225465664&4294967295,R=v+(_<<9&4294967295|_>>>23),_=E+(v^w&(R^v))+C[11]+643717713&4294967295,E=R+(_<<14&4294967295|_>>>18),_=w+(R^v&(E^R))+C[0]+3921069994&4294967295,w=E+(_<<20&4294967295|_>>>12),_=v+(E^R&(w^E))+C[5]+3593408605&4294967295,v=w+(_<<5&4294967295|_>>>27),_=R+(w^E&(v^w))+C[10]+38016083&4294967295,R=v+(_<<9&4294967295|_>>>23),_=E+(v^w&(R^v))+C[15]+3634488961&4294967295,E=R+(_<<14&4294967295|_>>>18),_=w+(R^v&(E^R))+C[4]+3889429448&4294967295,w=E+(_<<20&4294967295|_>>>12),_=v+(E^R&(w^E))+C[9]+568446438&4294967295,v=w+(_<<5&4294967295|_>>>27),_=R+(w^E&(v^w))+C[14]+3275163606&4294967295,R=v+(_<<9&4294967295|_>>>23),_=E+(v^w&(R^v))+C[3]+4107603335&4294967295,E=R+(_<<14&4294967295|_>>>18),_=w+(R^v&(E^R))+C[8]+1163531501&4294967295,w=E+(_<<20&4294967295|_>>>12),_=v+(E^R&(w^E))+C[13]+2850285829&4294967295,v=w+(_<<5&4294967295|_>>>27),_=R+(w^E&(v^w))+C[2]+4243563512&4294967295,R=v+(_<<9&4294967295|_>>>23),_=E+(v^w&(R^v))+C[7]+1735328473&4294967295,E=R+(_<<14&4294967295|_>>>18),_=w+(R^v&(E^R))+C[12]+2368359562&4294967295,w=E+(_<<20&4294967295|_>>>12),_=v+(w^E^R)+C[5]+4294588738&4294967295,v=w+(_<<4&4294967295|_>>>28),_=R+(v^w^E)+C[8]+2272392833&4294967295,R=v+(_<<11&4294967295|_>>>21),_=E+(R^v^w)+C[11]+1839030562&4294967295,E=R+(_<<16&4294967295|_>>>16),_=w+(E^R^v)+C[14]+4259657740&4294967295,w=E+(_<<23&4294967295|_>>>9),_=v+(w^E^R)+C[1]+2763975236&4294967295,v=w+(_<<4&4294967295|_>>>28),_=R+(v^w^E)+C[4]+1272893353&4294967295,R=v+(_<<11&4294967295|_>>>21),_=E+(R^v^w)+C[7]+4139469664&4294967295,E=R+(_<<16&4294967295|_>>>16),_=w+(E^R^v)+C[10]+3200236656&4294967295,w=E+(_<<23&4294967295|_>>>9),_=v+(w^E^R)+C[13]+681279174&4294967295,v=w+(_<<4&4294967295|_>>>28),_=R+(v^w^E)+C[0]+3936430074&4294967295,R=v+(_<<11&4294967295|_>>>21),_=E+(R^v^w)+C[3]+3572445317&4294967295,E=R+(_<<16&4294967295|_>>>16),_=w+(E^R^v)+C[6]+76029189&4294967295,w=E+(_<<23&4294967295|_>>>9),_=v+(w^E^R)+C[9]+3654602809&4294967295,v=w+(_<<4&4294967295|_>>>28),_=R+(v^w^E)+C[12]+3873151461&4294967295,R=v+(_<<11&4294967295|_>>>21),_=E+(R^v^w)+C[15]+530742520&4294967295,E=R+(_<<16&4294967295|_>>>16),_=w+(E^R^v)+C[2]+3299628645&4294967295,w=E+(_<<23&4294967295|_>>>9),_=v+(E^(w|~R))+C[0]+4096336452&4294967295,v=w+(_<<6&4294967295|_>>>26),_=R+(w^(v|~E))+C[7]+1126891415&4294967295,R=v+(_<<10&4294967295|_>>>22),_=E+(v^(R|~w))+C[14]+2878612391&4294967295,E=R+(_<<15&4294967295|_>>>17),_=w+(R^(E|~v))+C[5]+4237533241&4294967295,w=E+(_<<21&4294967295|_>>>11),_=v+(E^(w|~R))+C[12]+1700485571&4294967295,v=w+(_<<6&4294967295|_>>>26),_=R+(w^(v|~E))+C[3]+2399980690&4294967295,R=v+(_<<10&4294967295|_>>>22),_=E+(v^(R|~w))+C[10]+4293915773&4294967295,E=R+(_<<15&4294967295|_>>>17),_=w+(R^(E|~v))+C[1]+2240044497&4294967295,w=E+(_<<21&4294967295|_>>>11),_=v+(E^(w|~R))+C[8]+1873313359&4294967295,v=w+(_<<6&4294967295|_>>>26),_=R+(w^(v|~E))+C[15]+4264355552&4294967295,R=v+(_<<10&4294967295|_>>>22),_=E+(v^(R|~w))+C[6]+2734768916&4294967295,E=R+(_<<15&4294967295|_>>>17),_=w+(R^(E|~v))+C[13]+1309151649&4294967295,w=E+(_<<21&4294967295|_>>>11),_=v+(E^(w|~R))+C[4]+4149444226&4294967295,v=w+(_<<6&4294967295|_>>>26),_=R+(w^(v|~E))+C[11]+3174756917&4294967295,R=v+(_<<10&4294967295|_>>>22),_=E+(v^(R|~w))+C[2]+718787259&4294967295,E=R+(_<<15&4294967295|_>>>17),_=w+(R^(E|~v))+C[9]+3951481745&4294967295,b.g[0]=b.g[0]+v&4294967295,b.g[1]=b.g[1]+(E+(_<<21&4294967295|_>>>11))&4294967295,b.g[2]=b.g[2]+E&4294967295,b.g[3]=b.g[3]+R&4294967295}n.prototype.v=function(b,v){v===void 0&&(v=b.length);let w=v-this.blockSize,C=this.C,E=this.h,R=0;for(;R<v;){if(E==0)for(;R<=w;)r(this,b,R),R+=this.blockSize;if(typeof b=="string"){for(;R<v;)if(C[E++]=b.charCodeAt(R++),E==this.blockSize){r(this,C),E=0;break}}else for(;R<v;)if(C[E++]=b[R++],E==this.blockSize){r(this,C),E=0;break}}this.h=E,this.o+=v},n.prototype.A=function(){var b=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);b[0]=128;for(var v=1;v<b.length-8;++v)b[v]=0;v=this.o*8;for(var w=b.length-8;w<b.length;++w)b[w]=v&255,v/=256;for(this.v(b),b=Array(16),v=0,w=0;w<4;++w)for(let C=0;C<32;C+=8)b[v++]=this.g[w]>>>C&255;return b};function i(b,v){var w=l;return Object.prototype.hasOwnProperty.call(w,b)?w[b]:w[b]=v(b)}function s(b,v){this.h=v;let w=[],C=!0;for(let E=b.length-1;E>=0;E--){let R=b[E]|0;C&&R==v||(w[E]=R,C=!1)}this.g=w}var l={};function u(b){return-128<=b&&b<128?i(b,function(v){return new s([v|0],v<0?-1:0)}):new s([b|0],b<0?-1:0)}function c(b){if(isNaN(b)||!isFinite(b))return m;if(b<0)return T(c(-b));let v=[],w=1;for(let C=0;b>=w;C++)v[C]=b/w|0,w*=4294967296;return new s(v,0)}function f(b,v){if(b.length==0)throw Error("number format error: empty string");if(v=v||10,v<2||36<v)throw Error("radix out of range: "+v);if(b.charAt(0)=="-")return T(f(b.substring(1),v));if(b.indexOf("-")>=0)throw Error('number format error: interior "-" character');let w=c(Math.pow(v,8)),C=m;for(let R=0;R<b.length;R+=8){var E=Math.min(8,b.length-R);let _=parseInt(b.substring(R,R+E),v);E<8?(E=c(Math.pow(v,E)),C=C.j(E).add(c(_))):(C=C.j(w),C=C.add(c(_)))}return C}var m=u(0),p=u(1),g=u(16777216);t=s.prototype,t.m=function(){if(k(this))return-T(this).m();let b=0,v=1;for(let w=0;w<this.g.length;w++){let C=this.i(w);b+=(C>=0?C:4294967296+C)*v,v*=4294967296}return b},t.toString=function(b){if(b=b||10,b<2||36<b)throw Error("radix out of range: "+b);if(A(this))return"0";if(k(this))return"-"+T(this).toString(b);let v=c(Math.pow(b,6));var w=this;let C="";for(;;){let E=L(w,v).g;w=x(w,E.j(v));let R=((w.g.length>0?w.g[0]:w.h)>>>0).toString(b);if(w=E,A(w))return R+C;for(;R.length<6;)R="0"+R;C=R+C}},t.i=function(b){return b<0?0:b<this.g.length?this.g[b]:this.h};function A(b){if(b.h!=0)return!1;for(let v=0;v<b.g.length;v++)if(b.g[v]!=0)return!1;return!0}function k(b){return b.h==-1}t.l=function(b){return b=x(this,b),k(b)?-1:A(b)?0:1};function T(b){let v=b.g.length,w=[];for(let C=0;C<v;C++)w[C]=~b.g[C];return new s(w,~b.h).add(p)}t.abs=function(){return k(this)?T(this):this},t.add=function(b){let v=Math.max(this.g.length,b.g.length),w=[],C=0;for(let E=0;E<=v;E++){let R=C+(this.i(E)&65535)+(b.i(E)&65535),_=(R>>>16)+(this.i(E)>>>16)+(b.i(E)>>>16);C=_>>>16,R&=65535,_&=65535,w[E]=_<<16|R}return new s(w,w[w.length-1]&-2147483648?-1:0)};function x(b,v){return b.add(T(v))}t.j=function(b){if(A(this)||A(b))return m;if(k(this))return k(b)?T(this).j(T(b)):T(T(this).j(b));if(k(b))return T(this.j(T(b)));if(this.l(g)<0&&b.l(g)<0)return c(this.m()*b.m());let v=this.g.length+b.g.length,w=[];for(var C=0;C<2*v;C++)w[C]=0;for(C=0;C<this.g.length;C++)for(let E=0;E<b.g.length;E++){let R=this.i(C)>>>16,_=this.i(C)&65535,re=b.i(E)>>>16,ae=b.i(E)&65535;w[2*C+2*E]+=_*ae,y(w,2*C+2*E),w[2*C+2*E+1]+=R*ae,y(w,2*C+2*E+1),w[2*C+2*E+1]+=_*re,y(w,2*C+2*E+1),w[2*C+2*E+2]+=R*re,y(w,2*C+2*E+2)}for(b=0;b<v;b++)w[b]=w[2*b+1]<<16|w[2*b];for(b=v;b<2*v;b++)w[b]=0;return new s(w,0)};function y(b,v){for(;(b[v]&65535)!=b[v];)b[v+1]+=b[v]>>>16,b[v]&=65535,v++}function S(b,v){this.g=b,this.h=v}function L(b,v){if(A(v))throw Error("division by zero");if(A(b))return new S(m,m);if(k(b))return v=L(T(b),v),new S(T(v.g),T(v.h));if(k(v))return v=L(b,T(v)),new S(T(v.g),v.h);if(b.g.length>30){if(k(b)||k(v))throw Error("slowDivide_ only works with positive integers.");for(var w=p,C=v;C.l(b)<=0;)w=M(w),C=M(C);var E=z(w,1),R=z(C,1);for(C=z(C,2),w=z(w,2);!A(C);){var _=R.add(C);_.l(b)<=0&&(E=E.add(w),R=_),C=z(C,1),w=z(w,1)}return v=x(b,E.j(v)),new S(E,v)}for(E=m;b.l(v)>=0;){for(w=Math.max(1,Math.floor(b.m()/v.m())),C=Math.ceil(Math.log(w)/Math.LN2),C=C<=48?1:Math.pow(2,C-48),R=c(w),_=R.j(v);k(_)||_.l(b)>0;)w-=C,R=c(w),_=R.j(v);A(R)&&(R=p),E=E.add(R),b=x(b,_)}return new S(E,b)}t.B=function(b){return L(this,b).h},t.and=function(b){let v=Math.max(this.g.length,b.g.length),w=[];for(let C=0;C<v;C++)w[C]=this.i(C)&b.i(C);return new s(w,this.h&b.h)},t.or=function(b){let v=Math.max(this.g.length,b.g.length),w=[];for(let C=0;C<v;C++)w[C]=this.i(C)|b.i(C);return new s(w,this.h|b.h)},t.xor=function(b){let v=Math.max(this.g.length,b.g.length),w=[];for(let C=0;C<v;C++)w[C]=this.i(C)^b.i(C);return new s(w,this.h^b.h)};function M(b){let v=b.g.length+1,w=[];for(let C=0;C<v;C++)w[C]=b.i(C)<<1|b.i(C-1)>>>31;return new s(w,b.h)}function z(b,v){let w=v>>5;v%=32;let C=b.g.length-w,E=[];for(let R=0;R<C;R++)E[R]=v>0?b.i(R+w)>>>v|b.i(R+w+1)<<32-v:b.i(R+w);return new s(E,b.h)}n.prototype.digest=n.prototype.A,n.prototype.reset=n.prototype.u,n.prototype.update=n.prototype.v,TI=AT.Md5=n,s.prototype.add=s.prototype.add,s.prototype.multiply=s.prototype.j,s.prototype.modulo=s.prototype.B,s.prototype.compare=s.prototype.l,s.prototype.toNumber=s.prototype.m,s.prototype.toString=s.prototype.toString,s.prototype.getBits=s.prototype.i,s.fromNumber=c,s.fromString=f,yr=AT.Integer=s}).apply(typeof ET<"u"?ET:typeof self<"u"?self:typeof window<"u"?window:{});var lp=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},vr={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var EI,RO,Xo,AI,Ic,up,kI,RI,DI;(function(){var t,e=Object.defineProperty;function a(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof lp=="object"&&lp];for(var d=0;d<o.length;++d){var h=o[d];if(h&&h.Math==Math)return h}throw Error("Cannot find global object")}var n=a(this);function r(o,d){if(d)e:{var h=n;o=o.split(".");for(var I=0;I<o.length-1;I++){var P=o[I];if(!(P in h))break e;h=h[P]}o=o[o.length-1],I=h[o],d=d(I),d!=I&&d!=null&&e(h,o,{configurable:!0,writable:!0,value:d})}}r("Symbol.dispose",function(o){return o||Symbol("Symbol.dispose")}),r("Array.prototype.values",function(o){return o||function(){return this[Symbol.iterator]()}}),r("Object.entries",function(o){return o||function(d){var h=[],I;for(I in d)Object.prototype.hasOwnProperty.call(d,I)&&h.push([I,d[I]]);return h}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},s=this||self;function l(o){var d=typeof o;return d=="object"&&o!=null||d=="function"}function u(o,d,h){return o.call.apply(o.bind,arguments)}function c(o,d,h){return c=u,c.apply(null,arguments)}function f(o,d){var h=Array.prototype.slice.call(arguments,1);return function(){var I=h.slice();return I.push.apply(I,arguments),o.apply(this,I)}}function m(o,d){function h(){}h.prototype=d.prototype,o.Z=d.prototype,o.prototype=new h,o.prototype.constructor=o,o.Ob=function(I,P,N){for(var X=Array(arguments.length-2),de=2;de<arguments.length;de++)X[de-2]=arguments[de];return d.prototype[P].apply(I,X)}}var p=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?o=>o&&AsyncContext.Snapshot.wrap(o):o=>o;function g(o){let d=o.length;if(d>0){let h=Array(d);for(let I=0;I<d;I++)h[I]=o[I];return h}return[]}function A(o,d){for(let I=1;I<arguments.length;I++){let P=arguments[I];var h=typeof P;if(h=h!="object"?h:P?Array.isArray(P)?"array":h:"null",h=="array"||h=="object"&&typeof P.length=="number"){h=o.length||0;let N=P.length||0;o.length=h+N;for(let X=0;X<N;X++)o[h+X]=P[X]}else o.push(P)}}class k{constructor(d,h){this.i=d,this.j=h,this.h=0,this.g=null}get(){let d;return this.h>0?(this.h--,d=this.g,this.g=d.next,d.next=null):d=this.i(),d}}function T(o){s.setTimeout(()=>{throw o},0)}function x(){var o=b;let d=null;return o.g&&(d=o.g,o.g=o.g.next,o.g||(o.h=null),d.next=null),d}class y{constructor(){this.h=this.g=null}add(d,h){let I=S.get();I.set(d,h),this.h?this.h.next=I:this.g=I,this.h=I}}var S=new k(()=>new L,o=>o.reset());class L{constructor(){this.next=this.g=this.h=null}set(d,h){this.h=d,this.g=h,this.next=null}reset(){this.next=this.g=this.h=null}}let M,z=!1,b=new y,v=()=>{let o=Promise.resolve(void 0);M=()=>{o.then(w)}};function w(){for(var o;o=x();){try{o.h.call(o.g)}catch(h){T(h)}var d=S;d.j(o),d.h<100&&(d.h++,o.next=d.g,d.g=o)}z=!1}function C(){this.u=this.u,this.C=this.C}C.prototype.u=!1,C.prototype.dispose=function(){this.u||(this.u=!0,this.N())},C.prototype[Symbol.dispose]=function(){this.dispose()},C.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function E(o,d){this.type=o,this.g=this.target=d,this.defaultPrevented=!1}E.prototype.h=function(){this.defaultPrevented=!0};var R=(function(){if(!s.addEventListener||!Object.defineProperty)return!1;var o=!1,d=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let h=()=>{};s.addEventListener("test",h,d),s.removeEventListener("test",h,d)}catch{}return o})();function _(o){return/^[\s\xa0]*$/.test(o)}function re(o,d){E.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o&&this.init(o,d)}m(re,E),re.prototype.init=function(o,d){let h=this.type=o.type,I=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;this.target=o.target||o.srcElement,this.g=d,d=o.relatedTarget,d||(h=="mouseover"?d=o.fromElement:h=="mouseout"&&(d=o.toElement)),this.relatedTarget=d,I?(this.clientX=I.clientX!==void 0?I.clientX:I.pageX,this.clientY=I.clientY!==void 0?I.clientY:I.pageY,this.screenX=I.screenX||0,this.screenY=I.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=o.pointerType,this.state=o.state,this.i=o,o.defaultPrevented&&re.Z.h.call(this)},re.prototype.h=function(){re.Z.h.call(this);let o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var ae="closure_listenable_"+(Math.random()*1e6|0),Ne=0;function xe(o,d,h,I,P){this.listener=o,this.proxy=null,this.src=d,this.type=h,this.capture=!!I,this.ha=P,this.key=++Ne,this.da=this.fa=!1}function Le(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function we(o,d,h){for(let I in o)d.call(h,o[I],I,o)}function ut(o,d){for(let h in o)d.call(void 0,o[h],h,o)}function Ue(o){let d={};for(let h in o)d[h]=o[h];return d}let $e="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function ct(o,d){let h,I;for(let P=1;P<arguments.length;P++){I=arguments[P];for(h in I)o[h]=I[h];for(let N=0;N<$e.length;N++)h=$e[N],Object.prototype.hasOwnProperty.call(I,h)&&(o[h]=I[h])}}function W(o){this.src=o,this.g={},this.h=0}W.prototype.add=function(o,d,h,I,P){let N=o.toString();o=this.g[N],o||(o=this.g[N]=[],this.h++);let X=Ze(o,d,I,P);return X>-1?(d=o[X],h||(d.fa=!1)):(d=new xe(d,this.src,N,!!I,P),d.fa=h,o.push(d)),d};function ie(o,d){let h=d.type;if(h in o.g){var I=o.g[h],P=Array.prototype.indexOf.call(I,d,void 0),N;(N=P>=0)&&Array.prototype.splice.call(I,P,1),N&&(Le(d),o.g[h].length==0&&(delete o.g[h],o.h--))}}function Ze(o,d,h,I){for(let P=0;P<o.length;++P){let N=o[P];if(!N.da&&N.listener==d&&N.capture==!!h&&N.ha==I)return P}return-1}var et="closure_lm_"+(Math.random()*1e6|0),Ma={};function nn(o,d,h,I,P){if(I&&I.once)return Oa(o,d,h,I,P);if(Array.isArray(d)){for(let N=0;N<d.length;N++)nn(o,d[N],h,I,P);return null}return h=mn(h),o&&o[ae]?o.J(d,h,l(I)?!!I.capture:!!I,P):Kt(o,d,h,!1,I,P)}function Kt(o,d,h,I,P,N){if(!d)throw Error("Invalid event type");let X=l(P)?!!P.capture:!!P,de=Bt(o);if(de||(o[et]=de=new W(o)),h=de.add(d,h,I,X,N),h.proxy)return h;if(I=Kn(),h.proxy=I,I.src=o,I.listener=h,o.addEventListener)R||(P=X),P===void 0&&(P=!1),o.addEventListener(d.toString(),I,P);else if(o.attachEvent)o.attachEvent(Ve(d.toString()),I);else if(o.addListener&&o.removeListener)o.addListener(I);else throw Error("addEventListener and attachEvent are unavailable.");return h}function Kn(){function o(h){return d.call(o.src,o.listener,h)}let d=he;return o}function Oa(o,d,h,I,P){if(Array.isArray(d)){for(let N=0;N<d.length;N++)Oa(o,d[N],h,I,P);return null}return h=mn(h),o&&o[ae]?o.K(d,h,l(I)?!!I.capture:!!I,P):Kt(o,d,h,!0,I,P)}function j(o,d,h,I,P){if(Array.isArray(d))for(var N=0;N<d.length;N++)j(o,d[N],h,I,P);else I=l(I)?!!I.capture:!!I,h=mn(h),o&&o[ae]?(o=o.i,N=String(d).toString(),N in o.g&&(d=o.g[N],h=Ze(d,h,I,P),h>-1&&(Le(d[h]),Array.prototype.splice.call(d,h,1),d.length==0&&(delete o.g[N],o.h--)))):o&&(o=Bt(o))&&(d=o.g[d.toString()],o=-1,d&&(o=Ze(d,h,I,P)),(h=o>-1?d[o]:null)&&ne(h))}function ne(o){if(typeof o!="number"&&o&&!o.da){var d=o.src;if(d&&d[ae])ie(d.i,o);else{var h=o.type,I=o.proxy;d.removeEventListener?d.removeEventListener(h,I,o.capture):d.detachEvent?d.detachEvent(Ve(h),I):d.addListener&&d.removeListener&&d.removeListener(I),(h=Bt(d))?(ie(h,o),h.h==0&&(h.src=null,d[et]=null)):Le(o)}}}function Ve(o){return o in Ma?Ma[o]:Ma[o]="on"+o}function he(o,d){if(o.da)o=!0;else{d=new re(d,this);let h=o.listener,I=o.ha||o.src;o.fa&&ne(o),o=h.call(I,d)}return o}function Bt(o){return o=o[et],o instanceof W?o:null}var pn="__closure_events_fn_"+(Math.random()*1e9>>>0);function mn(o){return typeof o=="function"?o:(o[pn]||(o[pn]=function(d){return o.handleEvent(d)}),o[pn])}function Lt(){C.call(this),this.i=new W(this),this.M=this,this.G=null}m(Lt,C),Lt.prototype[ae]=!0,Lt.prototype.removeEventListener=function(o,d,h,I){j(this,o,d,h,I)};function Ut(o,d){var h,I=o.G;if(I)for(h=[];I;I=I.G)h.push(I);if(o=o.M,I=d.type||d,typeof d=="string")d=new E(d,o);else if(d instanceof E)d.target=d.target||o;else{var P=d;d=new E(I,o),ct(d,P)}P=!0;let N,X;if(h)for(X=h.length-1;X>=0;X--)N=d.g=h[X],P=gn(N,I,!0,d)&&P;if(N=d.g=o,P=gn(N,I,!0,d)&&P,P=gn(N,I,!1,d)&&P,h)for(X=0;X<h.length;X++)N=d.g=h[X],P=gn(N,I,!1,d)&&P}Lt.prototype.N=function(){if(Lt.Z.N.call(this),this.i){var o=this.i;for(let d in o.g){let h=o.g[d];for(let I=0;I<h.length;I++)Le(h[I]);delete o.g[d],o.h--}}this.G=null},Lt.prototype.J=function(o,d,h,I){return this.i.add(String(o),d,!1,h,I)},Lt.prototype.K=function(o,d,h,I){return this.i.add(String(o),d,!0,h,I)};function gn(o,d,h,I){if(d=o.i.g[String(d)],!d)return!0;d=d.concat();let P=!0;for(let N=0;N<d.length;++N){let X=d[N];if(X&&!X.da&&X.capture==h){let de=X.listener,xt=X.ha||X.src;X.fa&&ie(o.i,X),P=de.call(xt,I)!==!1&&P}}return P&&!I.defaultPrevented}function O(o,d){if(typeof o!="function")if(o&&typeof o.handleEvent=="function")o=c(o.handleEvent,o);else throw Error("Invalid listener argument");return Number(d)>2147483647?-1:s.setTimeout(o,d||0)}function fe(o){o.g=O(()=>{o.g=null,o.i&&(o.i=!1,fe(o))},o.l);let d=o.h;o.h=null,o.m.apply(null,d)}class yn extends C{constructor(d,h){super(),this.m=d,this.l=h,this.h=null,this.i=!1,this.g=null}j(d){this.h=arguments,this.g?this.i=!0:fe(this)}N(){super.N(),this.g&&(s.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Ml(o){C.call(this),this.h=o,this.g={}}m(Ml,C);var mx=[];function gx(o){we(o.g,function(d,h){this.g.hasOwnProperty(h)&&ne(d)},o),o.g={}}Ml.prototype.N=function(){Ml.Z.N.call(this),gx(this)},Ml.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var bm=s.JSON.stringify,t2=s.JSON.parse,a2=class{stringify(o){return s.JSON.stringify(o,void 0)}parse(o){return s.JSON.parse(o,void 0)}};function yx(){}function vx(){}var Ol={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function wm(){E.call(this,"d")}m(wm,E);function Sm(){E.call(this,"c")}m(Sm,E);var Hi={},Ix=null;function Dd(){return Ix=Ix||new Lt}Hi.Ia="serverreachability";function xx(o){E.call(this,Hi.Ia,o)}m(xx,E);function Vl(o){let d=Dd();Ut(d,new xx(d))}Hi.STAT_EVENT="statevent";function bx(o,d){E.call(this,Hi.STAT_EVENT,o),this.stat=d}m(bx,E);function ta(o){let d=Dd();Ut(d,new bx(d,o))}Hi.Ja="timingevent";function wx(o,d){E.call(this,Hi.Ja,o),this.size=d}m(wx,E);function Bl(o,d){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return s.setTimeout(function(){o()},d)}function Ul(){this.g=!0}Ul.prototype.ua=function(){this.g=!1};function n2(o,d,h,I,P,N){o.info(function(){if(o.g)if(N){var X="",de=N.split("&");for(let Me=0;Me<de.length;Me++){var xt=de[Me].split("=");if(xt.length>1){let Tt=xt[0];xt=xt[1];let In=Tt.split("_");X=In.length>=2&&In[1]=="type"?X+(Tt+"="+xt+"&"):X+(Tt+"=redacted&")}}}else X=null;else X=N;return"XMLHTTP REQ ("+I+") [attempt "+P+"]: "+d+`
`+h+`
`+X})}function r2(o,d,h,I,P,N,X){o.info(function(){return"XMLHTTP RESP ("+I+") [ attempt "+P+"]: "+d+`
`+h+`
`+N+" "+X})}function Xs(o,d,h,I){o.info(function(){return"XMLHTTP TEXT ("+d+"): "+s2(o,h)+(I?" "+I:"")})}function i2(o,d){o.info(function(){return"TIMEOUT: "+d})}Ul.prototype.info=function(){};function s2(o,d){if(!o.g)return d;if(!d)return null;try{let N=JSON.parse(d);if(N){for(o=0;o<N.length;o++)if(Array.isArray(N[o])){var h=N[o];if(!(h.length<2)){var I=h[1];if(Array.isArray(I)&&!(I.length<1)){var P=I[0];if(P!="noop"&&P!="stop"&&P!="close")for(let X=1;X<I.length;X++)I[X]=""}}}}return bm(N)}catch{return d}}var Pd={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},Sx={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},_x;function _m(){}m(_m,yx),_m.prototype.g=function(){return new XMLHttpRequest},_x=new _m;function Fl(o){return encodeURIComponent(String(o))}function o2(o){var d=1;o=o.split(":");let h=[];for(;d>0&&o.length;)h.push(o.shift()),d--;return o.length&&h.push(o.join(":")),h}function Nr(o,d,h,I){this.j=o,this.i=d,this.l=h,this.S=I||1,this.V=new Ml(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Cx}function Cx(){this.i=null,this.g="",this.h=!1}var Lx={},Cm={};function Lm(o,d,h){o.M=1,o.A=Md(vn(d)),o.u=h,o.R=!0,Tx(o,null)}function Tx(o,d){o.F=Date.now(),Nd(o),o.B=vn(o.A);var h=o.B,I=o.S;Array.isArray(I)||(I=[String(I)]),Fx(h.i,"t",I),o.C=0,h=o.j.L,o.h=new Cx,o.g=rb(o.j,h?d:null,!o.u),o.P>0&&(o.O=new yn(c(o.Y,o,o.g),o.P)),d=o.V,h=o.g,I=o.ba;var P="readystatechange";Array.isArray(P)||(P&&(mx[0]=P.toString()),P=mx);for(let N=0;N<P.length;N++){let X=nn(h,P[N],I||d.handleEvent,!1,d.h||d);if(!X)break;d.g[X.key]=X}d=o.J?Ue(o.J):{},o.u?(o.v||(o.v="POST"),d["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.B,o.v,o.u,d)):(o.v="GET",o.g.ea(o.B,o.v,null,d)),Vl(),n2(o.i,o.v,o.B,o.l,o.S,o.u)}Nr.prototype.ba=function(o){o=o.target;let d=this.O;d&&Vr(o)==3?d.j():this.Y(o)},Nr.prototype.Y=function(o){try{if(o==this.g)e:{let de=Vr(this.g),xt=this.g.ya(),Me=this.g.ca();if(!(de<3)&&(de!=3||this.g&&(this.h.h||this.g.la()||Wx(this.g)))){this.K||de!=4||xt==7||(xt==8||Me<=0?Vl(3):Vl(2)),Tm(this);var d=this.g.ca();this.X=d;var h=l2(this);if(this.o=d==200,r2(this.i,this.v,this.B,this.l,this.S,de,d),this.o){if(this.U&&!this.L){t:{if(this.g){var I,P=this.g;if((I=P.g?P.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!_(I)){var N=I;break t}}N=null}if(o=N)Xs(this.i,this.l,o,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Em(this,o);else{this.o=!1,this.m=3,ta(12),Gi(this),zl(this);break e}}if(this.R){o=!0;let Tt;for(;!this.K&&this.C<h.length;)if(Tt=u2(this,h),Tt==Cm){de==4&&(this.m=4,ta(14),o=!1),Xs(this.i,this.l,null,"[Incomplete Response]");break}else if(Tt==Lx){this.m=4,ta(15),Xs(this.i,this.l,h,"[Invalid Chunk]"),o=!1;break}else Xs(this.i,this.l,Tt,null),Em(this,Tt);if(Ex(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),de!=4||h.length!=0||this.h.h||(this.m=1,ta(16),o=!1),this.o=this.o&&o,!o)Xs(this.i,this.l,h,"[Invalid Chunked Response]"),Gi(this),zl(this);else if(h.length>0&&!this.W){this.W=!0;var X=this.j;X.g==this&&X.aa&&!X.P&&(X.j.info("Great, no buffering proxy detected. Bytes received: "+h.length),Mm(X),X.P=!0,ta(11))}}else Xs(this.i,this.l,h,null),Em(this,h);de==4&&Gi(this),this.o&&!this.K&&(de==4?eb(this.j,this):(this.o=!1,Nd(this)))}else S2(this.g),d==400&&h.indexOf("Unknown SID")>0?(this.m=3,ta(12)):(this.m=0,ta(13)),Gi(this),zl(this)}}}catch{}};function l2(o){if(!Ex(o))return o.g.la();let d=Wx(o.g);if(d==="")return"";let h="",I=d.length,P=Vr(o.g)==4;if(!o.h.i){if(typeof TextDecoder>"u")return Gi(o),zl(o),"";o.h.i=new s.TextDecoder}for(let N=0;N<I;N++)o.h.h=!0,h+=o.h.i.decode(d[N],{stream:!(P&&N==I-1)});return d.length=0,o.h.g+=h,o.C=0,o.h.g}function Ex(o){return o.g?o.v=="GET"&&o.M!=2&&o.j.Aa:!1}function u2(o,d){var h=o.C,I=d.indexOf(`
`,h);return I==-1?Cm:(h=Number(d.substring(h,I)),isNaN(h)?Lx:(I+=1,I+h>d.length?Cm:(d=d.slice(I,I+h),o.C=I+h,d)))}Nr.prototype.cancel=function(){this.K=!0,Gi(this)};function Nd(o){o.T=Date.now()+o.H,Ax(o,o.H)}function Ax(o,d){if(o.D!=null)throw Error("WatchDog timer not null");o.D=Bl(c(o.aa,o),d)}function Tm(o){o.D&&(s.clearTimeout(o.D),o.D=null)}Nr.prototype.aa=function(){this.D=null;let o=Date.now();o-this.T>=0?(i2(this.i,this.B),this.M!=2&&(Vl(),ta(17)),Gi(this),this.m=2,zl(this)):Ax(this,this.T-o)};function zl(o){o.j.I==0||o.K||eb(o.j,o)}function Gi(o){Tm(o);var d=o.O;d&&typeof d.dispose=="function"&&d.dispose(),o.O=null,gx(o.V),o.g&&(d=o.g,o.g=null,d.abort(),d.dispose())}function Em(o,d){try{var h=o.j;if(h.I!=0&&(h.g==o||Am(h.h,o))){if(!o.L&&Am(h.h,o)&&h.I==3){try{var I=h.Ba.g.parse(d)}catch{I=null}if(Array.isArray(I)&&I.length==3){var P=I;if(P[0]==0){e:if(!h.v){if(h.g)if(h.g.F+3e3<o.F)zd(h),Ud(h);else break e;Nm(h),ta(18)}}else h.xa=P[1],0<h.xa-h.K&&P[2]<37500&&h.F&&h.A==0&&!h.C&&(h.C=Bl(c(h.Va,h),6e3));Dx(h.h)<=1&&h.ta&&(h.ta=void 0)}else Ki(h,11)}else if((o.L||h.g==o)&&zd(h),!_(d))for(P=h.Ba.g.parse(d),d=0;d<P.length;d++){let Me=P[d],Tt=Me[0];if(!(Tt<=h.K))if(h.K=Tt,Me=Me[1],h.I==2)if(Me[0]=="c"){h.M=Me[1],h.ba=Me[2];let In=Me[3];In!=null&&(h.ka=In,h.j.info("VER="+h.ka));let Wi=Me[4];Wi!=null&&(h.za=Wi,h.j.info("SVER="+h.za));let Br=Me[5];Br!=null&&typeof Br=="number"&&Br>0&&(I=1.5*Br,h.O=I,h.j.info("backChannelRequestTimeoutMs_="+I)),I=h;let Ur=o.g;if(Ur){let Hd=Ur.g?Ur.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Hd){var N=I.h;N.g||Hd.indexOf("spdy")==-1&&Hd.indexOf("quic")==-1&&Hd.indexOf("h2")==-1||(N.j=N.l,N.g=new Set,N.h&&(km(N,N.h),N.h=null))}if(I.G){let Om=Ur.g?Ur.g.getResponseHeader("X-HTTP-Session-Id"):null;Om&&(I.wa=Om,Fe(I.J,I.G,Om))}}h.I=3,h.l&&h.l.ra(),h.aa&&(h.T=Date.now()-o.F,h.j.info("Handshake RTT: "+h.T+"ms")),I=h;var X=o;if(I.na=nb(I,I.L?I.ba:null,I.W),X.L){Px(I.h,X);var de=X,xt=I.O;xt&&(de.H=xt),de.D&&(Tm(de),Nd(de)),I.g=X}else Jx(I);h.i.length>0&&Fd(h)}else Me[0]!="stop"&&Me[0]!="close"||Ki(h,7);else h.I==3&&(Me[0]=="stop"||Me[0]=="close"?Me[0]=="stop"?Ki(h,7):Pm(h):Me[0]!="noop"&&h.l&&h.l.qa(Me),h.A=0)}}Vl(4)}catch{}}var c2=class{constructor(o,d){this.g=o,this.map=d}};function kx(o){this.l=o||10,s.PerformanceNavigationTiming?(o=s.performance.getEntriesByType("navigation"),o=o.length>0&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(s.chrome&&s.chrome.loadTimes&&s.chrome.loadTimes()&&s.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function Rx(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function Dx(o){return o.h?1:o.g?o.g.size:0}function Am(o,d){return o.h?o.h==d:o.g?o.g.has(d):!1}function km(o,d){o.g?o.g.add(d):o.h=d}function Px(o,d){o.h&&o.h==d?o.h=null:o.g&&o.g.has(d)&&o.g.delete(d)}kx.prototype.cancel=function(){if(this.i=Nx(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function Nx(o){if(o.h!=null)return o.i.concat(o.h.G);if(o.g!=null&&o.g.size!==0){let d=o.i;for(let h of o.g.values())d=d.concat(h.G);return d}return g(o.i)}var Mx=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function d2(o,d){if(o){o=o.split("&");for(let h=0;h<o.length;h++){let I=o[h].indexOf("="),P,N=null;I>=0?(P=o[h].substring(0,I),N=o[h].substring(I+1)):P=o[h],d(P,N?decodeURIComponent(N.replace(/\+/g," ")):"")}}}function Mr(o){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let d;o instanceof Mr?(this.l=o.l,ql(this,o.j),this.o=o.o,this.g=o.g,Hl(this,o.u),this.h=o.h,Rm(this,zx(o.i)),this.m=o.m):o&&(d=String(o).match(Mx))?(this.l=!1,ql(this,d[1]||"",!0),this.o=Gl(d[2]||""),this.g=Gl(d[3]||"",!0),Hl(this,d[4]),this.h=Gl(d[5]||"",!0),Rm(this,d[6]||"",!0),this.m=Gl(d[7]||"")):(this.l=!1,this.i=new Kl(null,this.l))}Mr.prototype.toString=function(){let o=[];var d=this.j;d&&o.push(jl(d,Ox,!0),":");var h=this.g;return(h||d=="file")&&(o.push("//"),(d=this.o)&&o.push(jl(d,Ox,!0),"@"),o.push(Fl(h).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),h=this.u,h!=null&&o.push(":",String(h))),(h=this.h)&&(this.g&&h.charAt(0)!="/"&&o.push("/"),o.push(jl(h,h.charAt(0)=="/"?p2:h2,!0))),(h=this.i.toString())&&o.push("?",h),(h=this.m)&&o.push("#",jl(h,g2)),o.join("")},Mr.prototype.resolve=function(o){let d=vn(this),h=!!o.j;h?ql(d,o.j):h=!!o.o,h?d.o=o.o:h=!!o.g,h?d.g=o.g:h=o.u!=null;var I=o.h;if(h)Hl(d,o.u);else if(h=!!o.h){if(I.charAt(0)!="/")if(this.g&&!this.h)I="/"+I;else{var P=d.h.lastIndexOf("/");P!=-1&&(I=d.h.slice(0,P+1)+I)}if(P=I,P==".."||P==".")I="";else if(P.indexOf("./")!=-1||P.indexOf("/.")!=-1){I=P.lastIndexOf("/",0)==0,P=P.split("/");let N=[];for(let X=0;X<P.length;){let de=P[X++];de=="."?I&&X==P.length&&N.push(""):de==".."?((N.length>1||N.length==1&&N[0]!="")&&N.pop(),I&&X==P.length&&N.push("")):(N.push(de),I=!0)}I=N.join("/")}else I=P}return h?d.h=I:h=o.i.toString()!=="",h?Rm(d,zx(o.i)):h=!!o.m,h&&(d.m=o.m),d};function vn(o){return new Mr(o)}function ql(o,d,h){o.j=h?Gl(d,!0):d,o.j&&(o.j=o.j.replace(/:$/,""))}function Hl(o,d){if(d){if(d=Number(d),isNaN(d)||d<0)throw Error("Bad port number "+d);o.u=d}else o.u=null}function Rm(o,d,h){d instanceof Kl?(o.i=d,y2(o.i,o.l)):(h||(d=jl(d,m2)),o.i=new Kl(d,o.l))}function Fe(o,d,h){o.i.set(d,h)}function Md(o){return Fe(o,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),o}function Gl(o,d){return o?d?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function jl(o,d,h){return typeof o=="string"?(o=encodeURI(o).replace(d,f2),h&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function f2(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Ox=/[#\/\?@]/g,h2=/[#\?:]/g,p2=/[#\?]/g,m2=/[#\?@]/g,g2=/#/g;function Kl(o,d){this.h=this.g=null,this.i=o||null,this.j=!!d}function ji(o){o.g||(o.g=new Map,o.h=0,o.i&&d2(o.i,function(d,h){o.add(decodeURIComponent(d.replace(/\+/g," ")),h)}))}t=Kl.prototype,t.add=function(o,d){ji(this),this.i=null,o=Qs(this,o);let h=this.g.get(o);return h||this.g.set(o,h=[]),h.push(d),this.h+=1,this};function Vx(o,d){ji(o),d=Qs(o,d),o.g.has(d)&&(o.i=null,o.h-=o.g.get(d).length,o.g.delete(d))}function Bx(o,d){return ji(o),d=Qs(o,d),o.g.has(d)}t.forEach=function(o,d){ji(this),this.g.forEach(function(h,I){h.forEach(function(P){o.call(d,P,I,this)},this)},this)};function Ux(o,d){ji(o);let h=[];if(typeof d=="string")Bx(o,d)&&(h=h.concat(o.g.get(Qs(o,d))));else for(o=Array.from(o.g.values()),d=0;d<o.length;d++)h=h.concat(o[d]);return h}t.set=function(o,d){return ji(this),this.i=null,o=Qs(this,o),Bx(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[d]),this.h+=1,this},t.get=function(o,d){return o?(o=Ux(this,o),o.length>0?String(o[0]):d):d};function Fx(o,d,h){Vx(o,d),h.length>0&&(o.i=null,o.g.set(Qs(o,d),g(h)),o.h+=h.length)}t.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],d=Array.from(this.g.keys());for(let I=0;I<d.length;I++){var h=d[I];let P=Fl(h);h=Ux(this,h);for(let N=0;N<h.length;N++){let X=P;h[N]!==""&&(X+="="+Fl(h[N])),o.push(X)}}return this.i=o.join("&")};function zx(o){let d=new Kl;return d.i=o.i,o.g&&(d.g=new Map(o.g),d.h=o.h),d}function Qs(o,d){return d=String(d),o.j&&(d=d.toLowerCase()),d}function y2(o,d){d&&!o.j&&(ji(o),o.i=null,o.g.forEach(function(h,I){let P=I.toLowerCase();I!=P&&(Vx(this,I),Fx(this,P,h))},o)),o.j=d}function v2(o,d){let h=new Ul;if(s.Image){let I=new Image;I.onload=f(Or,h,"TestLoadImage: loaded",!0,d,I),I.onerror=f(Or,h,"TestLoadImage: error",!1,d,I),I.onabort=f(Or,h,"TestLoadImage: abort",!1,d,I),I.ontimeout=f(Or,h,"TestLoadImage: timeout",!1,d,I),s.setTimeout(function(){I.ontimeout&&I.ontimeout()},1e4),I.src=o}else d(!1)}function I2(o,d){let h=new Ul,I=new AbortController,P=setTimeout(()=>{I.abort(),Or(h,"TestPingServer: timeout",!1,d)},1e4);fetch(o,{signal:I.signal}).then(N=>{clearTimeout(P),N.ok?Or(h,"TestPingServer: ok",!0,d):Or(h,"TestPingServer: server error",!1,d)}).catch(()=>{clearTimeout(P),Or(h,"TestPingServer: error",!1,d)})}function Or(o,d,h,I,P){try{P&&(P.onload=null,P.onerror=null,P.onabort=null,P.ontimeout=null),I(h)}catch{}}function x2(){this.g=new a2}function Od(o){this.i=o.Sb||null,this.h=o.ab||!1}m(Od,yx),Od.prototype.g=function(){return new Vd(this.i,this.h)};function Vd(o,d){Lt.call(this),this.H=o,this.o=d,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}m(Vd,Lt),t=Vd.prototype,t.open=function(o,d){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=o,this.D=d,this.readyState=1,Xl(this)},t.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let d={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};o&&(d.body=o),(this.H||s).fetch(new Request(this.D,d)).then(this.Pa.bind(this),this.ga.bind(this))},t.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Wl(this)),this.readyState=0},t.Pa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,Xl(this)),this.g&&(this.readyState=3,Xl(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof s.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;qx(this)}else o.text().then(this.Oa.bind(this),this.ga.bind(this))};function qx(o){o.j.read().then(o.Ma.bind(o)).catch(o.ga.bind(o))}t.Ma=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var d=o.value?o.value:new Uint8Array(0);(d=this.B.decode(d,{stream:!o.done}))&&(this.response=this.responseText+=d)}o.done?Wl(this):Xl(this),this.readyState==3&&qx(this)}},t.Oa=function(o){this.g&&(this.response=this.responseText=o,Wl(this))},t.Na=function(o){this.g&&(this.response=o,Wl(this))},t.ga=function(){this.g&&Wl(this)};function Wl(o){o.readyState=4,o.l=null,o.j=null,o.B=null,Xl(o)}t.setRequestHeader=function(o,d){this.A.append(o,d)},t.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},t.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],d=this.h.entries();for(var h=d.next();!h.done;)h=h.value,o.push(h[0]+": "+h[1]),h=d.next();return o.join(`\r
`)};function Xl(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(Vd.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Hx(o){let d="";return we(o,function(h,I){d+=I,d+=":",d+=h,d+=`\r
`}),d}function Dm(o,d,h){e:{for(I in h){var I=!1;break e}I=!0}I||(h=Hx(h),typeof o=="string"?h!=null&&Fl(h):Fe(o,d,h))}function tt(o){Lt.call(this),this.headers=new Map,this.L=o||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}m(tt,Lt);var b2=/^https?$/i,w2=["POST","PUT"];t=tt.prototype,t.Fa=function(o){this.H=o},t.ea=function(o,d,h,I){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);d=d?d.toUpperCase():"GET",this.D=o,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():_x.g(),this.g.onreadystatechange=p(c(this.Ca,this));try{this.B=!0,this.g.open(d,String(o),!0),this.B=!1}catch(N){Gx(this,N);return}if(o=h||"",h=new Map(this.headers),I)if(Object.getPrototypeOf(I)===Object.prototype)for(var P in I)h.set(P,I[P]);else if(typeof I.keys=="function"&&typeof I.get=="function")for(let N of I.keys())h.set(N,I.get(N));else throw Error("Unknown input type for opt_headers: "+String(I));I=Array.from(h.keys()).find(N=>N.toLowerCase()=="content-type"),P=s.FormData&&o instanceof s.FormData,!(Array.prototype.indexOf.call(w2,d,void 0)>=0)||I||P||h.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[N,X]of h)this.g.setRequestHeader(N,X);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(o),this.v=!1}catch(N){Gx(this,N)}};function Gx(o,d){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=d,o.o=5,jx(o),Bd(o)}function jx(o){o.A||(o.A=!0,Ut(o,"complete"),Ut(o,"error"))}t.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=o||7,Ut(this,"complete"),Ut(this,"abort"),Bd(this))},t.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Bd(this,!0)),tt.Z.N.call(this)},t.Ca=function(){this.u||(this.B||this.v||this.j?Kx(this):this.Xa())},t.Xa=function(){Kx(this)};function Kx(o){if(o.h&&typeof i<"u"){if(o.v&&Vr(o)==4)setTimeout(o.Ca.bind(o),0);else if(Ut(o,"readystatechange"),Vr(o)==4){o.h=!1;try{let N=o.ca();e:switch(N){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var d=!0;break e;default:d=!1}var h;if(!(h=d)){var I;if(I=N===0){let X=String(o.D).match(Mx)[1]||null;!X&&s.self&&s.self.location&&(X=s.self.location.protocol.slice(0,-1)),I=!b2.test(X?X.toLowerCase():"")}h=I}if(h)Ut(o,"complete"),Ut(o,"success");else{o.o=6;try{var P=Vr(o)>2?o.g.statusText:""}catch{P=""}o.l=P+" ["+o.ca()+"]",jx(o)}}finally{Bd(o)}}}}function Bd(o,d){if(o.g){o.m&&(clearTimeout(o.m),o.m=null);let h=o.g;o.g=null,d||Ut(o,"ready");try{h.onreadystatechange=null}catch{}}}t.isActive=function(){return!!this.g};function Vr(o){return o.g?o.g.readyState:0}t.ca=function(){try{return Vr(this)>2?this.g.status:-1}catch{return-1}},t.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},t.La=function(o){if(this.g){var d=this.g.responseText;return o&&d.indexOf(o)==0&&(d=d.substring(o.length)),t2(d)}};function Wx(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.F){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function S2(o){let d={};o=(o.g&&Vr(o)>=2&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let I=0;I<o.length;I++){if(_(o[I]))continue;var h=o2(o[I]);let P=h[0];if(h=h[1],typeof h!="string")continue;h=h.trim();let N=d[P]||[];d[P]=N,N.push(h)}ut(d,function(I){return I.join(", ")})}t.ya=function(){return this.o},t.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Ql(o,d,h){return h&&h.internalChannelParams&&h.internalChannelParams[o]||d}function Xx(o){this.za=0,this.i=[],this.j=new Ul,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Ql("failFast",!1,o),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Ql("baseRetryDelayMs",5e3,o),this.Za=Ql("retryDelaySeedMs",1e4,o),this.Ta=Ql("forwardChannelMaxRetries",2,o),this.va=Ql("forwardChannelRequestTimeoutMs",2e4,o),this.ma=o&&o.xmlHttpFactory||void 0,this.Ua=o&&o.Rb||void 0,this.Aa=o&&o.useFetchStreams||!1,this.O=void 0,this.L=o&&o.supportsCrossDomainXhr||!1,this.M="",this.h=new kx(o&&o.concurrentRequestLimit),this.Ba=new x2,this.S=o&&o.fastHandshake||!1,this.R=o&&o.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=o&&o.Pb||!1,o&&o.ua&&this.j.ua(),o&&o.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&o&&o.detectBufferingProxy||!1,this.ia=void 0,o&&o.longPollingTimeout&&o.longPollingTimeout>0&&(this.ia=o.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}t=Xx.prototype,t.ka=8,t.I=1,t.connect=function(o,d,h,I){ta(0),this.W=o,this.H=d||{},h&&I!==void 0&&(this.H.OSID=h,this.H.OAID=I),this.F=this.X,this.J=nb(this,null,this.W),Fd(this)};function Pm(o){if(Qx(o),o.I==3){var d=o.V++,h=vn(o.J);if(Fe(h,"SID",o.M),Fe(h,"RID",d),Fe(h,"TYPE","terminate"),Yl(o,h),d=new Nr(o,o.j,d),d.M=2,d.A=Md(vn(h)),h=!1,s.navigator&&s.navigator.sendBeacon)try{h=s.navigator.sendBeacon(d.A.toString(),"")}catch{}!h&&s.Image&&(new Image().src=d.A,h=!0),h||(d.g=rb(d.j,null),d.g.ea(d.A)),d.F=Date.now(),Nd(d)}ab(o)}function Ud(o){o.g&&(Mm(o),o.g.cancel(),o.g=null)}function Qx(o){Ud(o),o.v&&(s.clearTimeout(o.v),o.v=null),zd(o),o.h.cancel(),o.m&&(typeof o.m=="number"&&s.clearTimeout(o.m),o.m=null)}function Fd(o){if(!Rx(o.h)&&!o.m){o.m=!0;var d=o.Ea;M||v(),z||(M(),z=!0),b.add(d,o),o.D=0}}function _2(o,d){return Dx(o.h)>=o.h.j-(o.m?1:0)?!1:o.m?(o.i=d.G.concat(o.i),!0):o.I==1||o.I==2||o.D>=(o.Sa?0:o.Ta)?!1:(o.m=Bl(c(o.Ea,o,d),tb(o,o.D)),o.D++,!0)}t.Ea=function(o){if(this.m)if(this.m=null,this.I==1){if(!o){this.V=Math.floor(Math.random()*1e5),o=this.V++;let P=new Nr(this,this.j,o),N=this.o;if(this.U&&(N?(N=Ue(N),ct(N,this.U)):N=this.U),this.u!==null||this.R||(P.J=N,N=null),this.S)e:{for(var d=0,h=0;h<this.i.length;h++){t:{var I=this.i[h];if("__data__"in I.map&&(I=I.map.__data__,typeof I=="string")){I=I.length;break t}I=void 0}if(I===void 0)break;if(d+=I,d>4096){d=h;break e}if(d===4096||h===this.i.length-1){d=h+1;break e}}d=1e3}else d=1e3;d=Zx(this,P,d),h=vn(this.J),Fe(h,"RID",o),Fe(h,"CVER",22),this.G&&Fe(h,"X-HTTP-Session-Id",this.G),Yl(this,h),N&&(this.R?d="headers="+Fl(Hx(N))+"&"+d:this.u&&Dm(h,this.u,N)),km(this.h,P),this.Ra&&Fe(h,"TYPE","init"),this.S?(Fe(h,"$req",d),Fe(h,"SID","null"),P.U=!0,Lm(P,h,null)):Lm(P,h,d),this.I=2}}else this.I==3&&(o?Yx(this,o):this.i.length==0||Rx(this.h)||Yx(this))};function Yx(o,d){var h;d?h=d.l:h=o.V++;let I=vn(o.J);Fe(I,"SID",o.M),Fe(I,"RID",h),Fe(I,"AID",o.K),Yl(o,I),o.u&&o.o&&Dm(I,o.u,o.o),h=new Nr(o,o.j,h,o.D+1),o.u===null&&(h.J=o.o),d&&(o.i=d.G.concat(o.i)),d=Zx(o,h,1e3),h.H=Math.round(o.va*.5)+Math.round(o.va*.5*Math.random()),km(o.h,h),Lm(h,I,d)}function Yl(o,d){o.H&&we(o.H,function(h,I){Fe(d,I,h)}),o.l&&we({},function(h,I){Fe(d,I,h)})}function Zx(o,d,h){h=Math.min(o.i.length,h);let I=o.l?c(o.l.Ka,o.l,o):null;e:{var P=o.i;let de=-1;for(;;){let xt=["count="+h];de==-1?h>0?(de=P[0].g,xt.push("ofs="+de)):de=0:xt.push("ofs="+de);let Me=!0;for(let Tt=0;Tt<h;Tt++){var N=P[Tt].g;let In=P[Tt].map;if(N-=de,N<0)de=Math.max(0,P[Tt].g-100),Me=!1;else try{N="req"+N+"_"||"";try{var X=In instanceof Map?In:Object.entries(In);for(let[Wi,Br]of X){let Ur=Br;l(Br)&&(Ur=bm(Br)),xt.push(N+Wi+"="+encodeURIComponent(Ur))}}catch(Wi){throw xt.push(N+"type="+encodeURIComponent("_badmap")),Wi}}catch{I&&I(In)}}if(Me){X=xt.join("&");break e}}X=void 0}return o=o.i.splice(0,h),d.G=o,X}function Jx(o){if(!o.g&&!o.v){o.Y=1;var d=o.Da;M||v(),z||(M(),z=!0),b.add(d,o),o.A=0}}function Nm(o){return o.g||o.v||o.A>=3?!1:(o.Y++,o.v=Bl(c(o.Da,o),tb(o,o.A)),o.A++,!0)}t.Da=function(){if(this.v=null,$x(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var o=4*this.T;this.j.info("BP detection timer enabled: "+o),this.B=Bl(c(this.Wa,this),o)}},t.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,ta(10),Ud(this),$x(this))};function Mm(o){o.B!=null&&(s.clearTimeout(o.B),o.B=null)}function $x(o){o.g=new Nr(o,o.j,"rpc",o.Y),o.u===null&&(o.g.J=o.o),o.g.P=0;var d=vn(o.na);Fe(d,"RID","rpc"),Fe(d,"SID",o.M),Fe(d,"AID",o.K),Fe(d,"CI",o.F?"0":"1"),!o.F&&o.ia&&Fe(d,"TO",o.ia),Fe(d,"TYPE","xmlhttp"),Yl(o,d),o.u&&o.o&&Dm(d,o.u,o.o),o.O&&(o.g.H=o.O);var h=o.g;o=o.ba,h.M=1,h.A=Md(vn(d)),h.u=null,h.R=!0,Tx(h,o)}t.Va=function(){this.C!=null&&(this.C=null,Ud(this),Nm(this),ta(19))};function zd(o){o.C!=null&&(s.clearTimeout(o.C),o.C=null)}function eb(o,d){var h=null;if(o.g==d){zd(o),Mm(o),o.g=null;var I=2}else if(Am(o.h,d))h=d.G,Px(o.h,d),I=1;else return;if(o.I!=0){if(d.o)if(I==1){h=d.u?d.u.length:0,d=Date.now()-d.F;var P=o.D;I=Dd(),Ut(I,new wx(I,h)),Fd(o)}else Jx(o);else if(P=d.m,P==3||P==0&&d.X>0||!(I==1&&_2(o,d)||I==2&&Nm(o)))switch(h&&h.length>0&&(d=o.h,d.i=d.i.concat(h)),P){case 1:Ki(o,5);break;case 4:Ki(o,10);break;case 3:Ki(o,6);break;default:Ki(o,2)}}}function tb(o,d){let h=o.Qa+Math.floor(Math.random()*o.Za);return o.isActive()||(h*=2),h*d}function Ki(o,d){if(o.j.info("Error code "+d),d==2){var h=c(o.bb,o),I=o.Ua;let P=!I;I=new Mr(I||"//www.google.com/images/cleardot.gif"),s.location&&s.location.protocol=="http"||ql(I,"https"),Md(I),P?v2(I.toString(),h):I2(I.toString(),h)}else ta(2);o.I=0,o.l&&o.l.pa(d),ab(o),Qx(o)}t.bb=function(o){o?(this.j.info("Successfully pinged google.com"),ta(2)):(this.j.info("Failed to ping google.com"),ta(1))};function ab(o){if(o.I=0,o.ja=[],o.l){let d=Nx(o.h);(d.length!=0||o.i.length!=0)&&(A(o.ja,d),A(o.ja,o.i),o.h.i.length=0,g(o.i),o.i.length=0),o.l.oa()}}function nb(o,d,h){var I=h instanceof Mr?vn(h):new Mr(h);if(I.g!="")d&&(I.g=d+"."+I.g),Hl(I,I.u);else{var P=s.location;I=P.protocol,d=d?d+"."+P.hostname:P.hostname,P=+P.port;let N=new Mr(null);I&&ql(N,I),d&&(N.g=d),P&&Hl(N,P),h&&(N.h=h),I=N}return h=o.G,d=o.wa,h&&d&&Fe(I,h,d),Fe(I,"VER",o.ka),Yl(o,I),I}function rb(o,d,h){if(d&&!o.L)throw Error("Can't create secondary domain capable XhrIo object.");return d=o.Aa&&!o.ma?new tt(new Od({ab:h})):new tt(o.ma),d.Fa(o.L),d}t.isActive=function(){return!!this.l&&this.l.isActive(this)};function ib(){}t=ib.prototype,t.ra=function(){},t.qa=function(){},t.pa=function(){},t.oa=function(){},t.isActive=function(){return!0},t.Ka=function(){};function qd(){}qd.prototype.g=function(o,d){return new ga(o,d)};function ga(o,d){Lt.call(this),this.g=new Xx(d),this.l=o,this.h=d&&d.messageUrlParams||null,o=d&&d.messageHeaders||null,d&&d.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=d&&d.initMessageHeaders||null,d&&d.messageContentType&&(o?o["X-WebChannel-Content-Type"]=d.messageContentType:o={"X-WebChannel-Content-Type":d.messageContentType}),d&&d.sa&&(o?o["X-WebChannel-Client-Profile"]=d.sa:o={"X-WebChannel-Client-Profile":d.sa}),this.g.U=o,(o=d&&d.Qb)&&!_(o)&&(this.g.u=o),this.A=d&&d.supportsCrossDomainXhr||!1,this.v=d&&d.sendRawJson||!1,(d=d&&d.httpSessionIdParam)&&!_(d)&&(this.g.G=d,o=this.h,o!==null&&d in o&&(o=this.h,d in o&&delete o[d])),this.j=new Ys(this)}m(ga,Lt),ga.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},ga.prototype.close=function(){Pm(this.g)},ga.prototype.o=function(o){var d=this.g;if(typeof o=="string"){var h={};h.__data__=o,o=h}else this.v&&(h={},h.__data__=bm(o),o=h);d.i.push(new c2(d.Ya++,o)),d.I==3&&Fd(d)},ga.prototype.N=function(){this.g.l=null,delete this.j,Pm(this.g),delete this.g,ga.Z.N.call(this)};function sb(o){wm.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var d=o.__sm__;if(d){e:{for(let h in d){o=h;break e}o=void 0}(this.i=o)&&(o=this.i,d=d!==null&&o in d?d[o]:void 0),this.data=d}else this.data=o}m(sb,wm);function ob(){Sm.call(this),this.status=1}m(ob,Sm);function Ys(o){this.g=o}m(Ys,ib),Ys.prototype.ra=function(){Ut(this.g,"a")},Ys.prototype.qa=function(o){Ut(this.g,new sb(o))},Ys.prototype.pa=function(o){Ut(this.g,new ob)},Ys.prototype.oa=function(){Ut(this.g,"b")},qd.prototype.createWebChannel=qd.prototype.g,ga.prototype.send=ga.prototype.o,ga.prototype.open=ga.prototype.m,ga.prototype.close=ga.prototype.close,DI=vr.createWebChannelTransport=function(){return new qd},RI=vr.getStatEventTarget=function(){return Dd()},kI=vr.Event=Hi,up=vr.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Pd.NO_ERROR=0,Pd.TIMEOUT=8,Pd.HTTP_ERROR=6,Ic=vr.ErrorCode=Pd,Sx.COMPLETE="complete",AI=vr.EventType=Sx,vx.EventType=Ol,Ol.OPEN="a",Ol.CLOSE="b",Ol.ERROR="c",Ol.MESSAGE="d",Lt.prototype.listen=Lt.prototype.J,Xo=vr.WebChannel=vx,RO=vr.FetchXmlHttpFactory=Od,tt.prototype.listenOnce=tt.prototype.K,tt.prototype.getLastError=tt.prototype.Ha,tt.prototype.getLastErrorCode=tt.prototype.ya,tt.prototype.getStatus=tt.prototype.ca,tt.prototype.getResponseJson=tt.prototype.La,tt.prototype.getResponseText=tt.prototype.la,tt.prototype.send=tt.prototype.ea,tt.prototype.setWithCredentials=tt.prototype.Fa,EI=vr.XhrIo=tt}).apply(typeof lp<"u"?lp:typeof self<"u"?self:typeof window<"u"?window:{});var kT="@firebase/firestore",RT="4.9.2";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yt=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Yt.UNAUTHENTICATED=new Yt(null),Yt.GOOGLE_CREDENTIALS=new Yt("google-credentials-uid"),Yt.FIRST_PARTY=new Yt("first-party-uid"),Yt.MOCK_USER=new Yt("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Il="12.3.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Cs=new mi("@firebase/firestore");function Qo(){return Cs.logLevel}function Z(t,...e){if(Cs.logLevel<=pe.DEBUG){let a=e.map(b1);Cs.debug(`Firestore (${Il}): ${t}`,...a)}}function xr(t,...e){if(Cs.logLevel<=pe.ERROR){let a=e.map(b1);Cs.error(`Firestore (${Il}): ${t}`,...a)}}function Tc(t,...e){if(Cs.logLevel<=pe.WARN){let a=e.map(b1);Cs.warn(`Firestore (${Il}): ${t}`,...a)}}function b1(t){if(typeof t=="string")return t;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return(function(a){return JSON.stringify(a)})(t)}catch{return t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ee(t,e,a){let n="Unexpected state";typeof e=="string"?n=e:a=e,vE(t,n,a)}function vE(t,e,a){let n=`FIRESTORE (${Il}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;if(a!==void 0)try{n+=" CONTEXT: "+JSON.stringify(a)}catch{n+=" CONTEXT: "+a}throw xr(n),new Error(n)}function _e(t,e,a,n){let r="Unexpected state";typeof a=="string"?r=a:n=a,t||vE(e,r,n)}function le(t,e){return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var F={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},Y=class extends Ea{constructor(e,a){super(e,a),this.code=e,this.message=a,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ja=class{constructor(){this.promise=new Promise(((e,a)=>{this.resolve=e,this.reject=a}))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var VI=class{constructor(e,a){this.user=a,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},BI=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,a){e.enqueueRetryable((()=>a(Yt.UNAUTHENTICATED)))}shutdown(){}};var UI=class{constructor(e){this.t=e,this.currentUser=Yt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,a){_e(this.o===void 0,42304);let n=this.i,r=u=>this.i!==n?(n=this.i,a(u)):Promise.resolve(),i=new Ja;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new Ja,e.enqueueRetryable((()=>r(this.currentUser)))};let s=()=>{let u=i;e.enqueueRetryable((async()=>{await u.promise,await r(this.currentUser)}))},l=u=>{Z("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),s())};this.t.onInit((u=>l(u))),setTimeout((()=>{if(!this.auth){let u=this.t.getImmediate({optional:!0});u?l(u):(Z("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new Ja)}}),0),s()}getToken(){let e=this.i,a=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(a).then((n=>this.i!==e?(Z("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(_e(typeof n.accessToken=="string",31837,{l:n}),new VI(n.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return _e(e===null||typeof e=="string",2055,{h:e}),new Yt(e)}},FI=class{constructor(e,a,n){this.P=e,this.T=a,this.I=n,this.type="FirstParty",this.user=Yt.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},zI=class{constructor(e,a,n){this.P=e,this.T=a,this.I=n}getToken(){return Promise.resolve(new FI(this.P,this.T,this.I))}start(e,a){e.enqueueRetryable((()=>a(Yt.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},gp=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},qI=class{constructor(e,a){this.V=a,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Aa(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,a){_e(this.o===void 0,3512);let n=i=>{i.error!=null&&Z("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);let s=i.token!==this.m;return this.m=i.token,Z("FirebaseAppCheckTokenProvider",`Received ${s?"new":"existing"} token.`),s?a(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable((()=>n(i)))};let r=i=>{Z("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((i=>r(i))),setTimeout((()=>{if(!this.appCheck){let i=this.V.getImmediate({optional:!0});i?r(i):Z("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new gp(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((a=>a?(_e(typeof a.token=="string",44558,{tokenResult:a}),this.m=a.token,new gp(a.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function DO(t){let e=typeof self<"u"&&(self.crypto||self.msCrypto),a=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(a);else for(let n=0;n<t;n++)a[n]=Math.floor(256*Math.random());return a}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ec=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",a=62*Math.floor(4.129032258064516),n="";for(;n.length<20;){let r=DO(40);for(let i=0;i<r.length;++i)n.length<20&&r[i]<a&&(n+=e.charAt(r[i]%62))}return n}};function ve(t,e){return t<e?-1:t>e?1:0}function HI(t,e){let a=Math.min(t.length,e.length);for(let n=0;n<a;n++){let r=t.charAt(n),i=e.charAt(n);if(r!==i)return PI(r)===PI(i)?ve(r,i):PI(r)?1:-1}return ve(t.length,e.length)}var PO=55296,NO=57343;function PI(t){let e=t.charCodeAt(0);return e>=PO&&e<=NO}function al(t,e,a){return t.length===e.length&&t.every(((n,r)=>a(n,e[r])))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var DT="__name__",yp=class t{constructor(e,a,n){a===void 0?a=0:a>e.length&&ee(637,{offset:a,range:e.length}),n===void 0?n=e.length-a:n>e.length-a&&ee(1746,{length:n,range:e.length-a}),this.segments=e,this.offset=a,this.len=n}get length(){return this.len}isEqual(e){return t.comparator(this,e)===0}child(e){let a=this.segments.slice(this.offset,this.limit());return e instanceof t?e.forEach((n=>{a.push(n)})):a.push(e),this.construct(a)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let a=0;a<this.length;a++)if(this.get(a)!==e.get(a))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let a=0;a<this.length;a++)if(this.get(a)!==e.get(a))return!1;return!0}forEach(e){for(let a=this.offset,n=this.limit();a<n;a++)e(this.segments[a])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,a){let n=Math.min(e.length,a.length);for(let r=0;r<n;r++){let i=t.compareSegments(e.get(r),a.get(r));if(i!==0)return i}return ve(e.length,a.length)}static compareSegments(e,a){let n=t.isNumericId(e),r=t.isNumericId(a);return n&&!r?-1:!n&&r?1:n&&r?t.extractNumericId(e).compare(t.extractNumericId(a)):HI(e,a)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return yr.fromString(e.substring(4,e.length-2))}},Ke=class t extends yp{construct(e,a,n){return new t(e,a,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let a=[];for(let n of e){if(n.indexOf("//")>=0)throw new Y(F.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);a.push(...n.split("/").filter((r=>r.length>0)))}return new t(a)}static emptyPath(){return new t([])}},MO=/^[_a-zA-Z][_a-zA-Z0-9]*$/,ka=class t extends yp{construct(e,a,n){return new t(e,a,n)}static isValidIdentifier(e){return MO.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),t.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===DT}static keyField(){return new t([DT])}static fromServerFormat(e){let a=[],n="",r=0,i=()=>{if(n.length===0)throw new Y(F.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);a.push(n),n=""},s=!1;for(;r<e.length;){let l=e[r];if(l==="\\"){if(r+1===e.length)throw new Y(F.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[r+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new Y(F.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=u,r+=2}else l==="`"?(s=!s,r++):l!=="."||s?(n+=l,r++):(i(),r++)}if(i(),s)throw new Y(F.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new t(a)}static emptyPath(){return new t([])}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var te=class t{constructor(e){this.path=e}static fromPath(e){return new t(Ke.fromString(e))}static fromName(e){return new t(Ke.fromString(e).popFirst(5))}static empty(){return new t(Ke.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Ke.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,a){return Ke.comparator(e.path,a.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new t(new Ke(e.slice()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function IE(t,e,a){if(!a)throw new Y(F.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function OO(t,e,a,n){if(e===!0&&n===!0)throw new Y(F.INVALID_ARGUMENT,`${t} and ${a} cannot be used together.`)}function PT(t){if(!te.isDocumentKey(t))throw new Y(F.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function NT(t){if(te.isDocumentKey(t))throw new Y(F.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function xE(t){return typeof t=="object"&&t!==null&&(Object.getPrototypeOf(t)===Object.prototype||Object.getPrototypeOf(t)===null)}function w1(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{let e=(function(n){return n.constructor?n.constructor.name:null})(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":ee(12329,{type:typeof t})}function Pn(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new Y(F.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let a=w1(t);throw new Y(F.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${a}`)}}return t}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yt(t,e){let a={typeString:t};return e&&(a.value=e),a}function Gc(t,e){if(!xE(t))throw new Y(F.INVALID_ARGUMENT,"JSON must be an object");let a;for(let n in e)if(e[n]){let r=e[n].typeString,i="value"in e[n]?{value:e[n].value}:void 0;if(!(n in t)){a=`JSON missing required field: '${n}'`;break}let s=t[n];if(r&&typeof s!==r){a=`JSON field '${n}' must be a ${r}.`;break}if(i!==void 0&&s!==i.value){a=`Expected '${n}' field to equal '${i.value}'`;break}}if(a)throw new Y(F.INVALID_ARGUMENT,a);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var MT=-62135596800,OT=1e6,vt=class t{static now(){return t.fromMillis(Date.now())}static fromDate(e){return t.fromMillis(e.getTime())}static fromMillis(e){let a=Math.floor(e/1e3),n=Math.floor((e-1e3*a)*OT);return new t(a,n)}constructor(e,a){if(this.seconds=e,this.nanoseconds=a,a<0)throw new Y(F.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+a);if(a>=1e9)throw new Y(F.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+a);if(e<MT)throw new Y(F.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new Y(F.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/OT}_compareTo(e){return this.seconds===e.seconds?ve(this.nanoseconds,e.nanoseconds):ve(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:t._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Gc(e,t._jsonSchema))return new t(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-MT;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};vt._jsonSchemaVersion="firestore/timestamp/1.0",vt._jsonSchema={type:yt("string",vt._jsonSchemaVersion),seconds:yt("number"),nanoseconds:yt("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oe=class t{static fromTimestamp(e){return new t(e)}static min(){return new t(new vt(0,0))}static max(){return new t(new vt(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ac=-1,GI=class{constructor(e,a,n,r){this.indexId=e,this.collectionGroup=a,this.fields=n,this.indexState=r}};GI.UNKNOWN_ID=-1;function VO(t,e){let a=t.toTimestamp().seconds,n=t.toTimestamp().nanoseconds+1,r=oe.fromTimestamp(n===1e9?new vt(a+1,0):new vt(a,n));return new Ls(r,te.empty(),e)}function BO(t){return new Ls(t.readTime,t.key,Ac)}var Ls=class t{constructor(e,a,n){this.readTime=e,this.documentKey=a,this.largestBatchId=n}static min(){return new t(oe.min(),te.empty(),Ac)}static max(){return new t(oe.max(),te.empty(),Ac)}};function UO(t,e){let a=t.readTime.compareTo(e.readTime);return a!==0?a:(a=te.comparator(t.documentKey,e.documentKey),a!==0?a:ve(t.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var FO="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",jI=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function xl(t){if(t.code!==F.FAILED_PRECONDITION||t.message!==FO)throw t;Z("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var H=class t{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((a=>{this.isDone=!0,this.result=a,this.nextCallback&&this.nextCallback(a)}),(a=>{this.isDone=!0,this.error=a,this.catchCallback&&this.catchCallback(a)}))}catch(e){return this.next(void 0,e)}next(e,a){return this.callbackAttached&&ee(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(a,this.error):this.wrapSuccess(e,this.result):new t(((n,r)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(n,r)},this.catchCallback=i=>{this.wrapFailure(a,i).next(n,r)}}))}toPromise(){return new Promise(((e,a)=>{this.next(e,a)}))}wrapUserFunction(e){try{let a=e();return a instanceof t?a:t.resolve(a)}catch(a){return t.reject(a)}}wrapSuccess(e,a){return e?this.wrapUserFunction((()=>e(a))):t.resolve(a)}wrapFailure(e,a){return e?this.wrapUserFunction((()=>e(a))):t.reject(a)}static resolve(e){return new t(((a,n)=>{a(e)}))}static reject(e){return new t(((a,n)=>{n(e)}))}static waitFor(e){return new t(((a,n)=>{let r=0,i=0,s=!1;e.forEach((l=>{++r,l.next((()=>{++i,s&&i===r&&a()}),(u=>n(u)))})),s=!0,i===r&&a()}))}static or(e){let a=t.resolve(!1);for(let n of e)a=a.next((r=>r?t.resolve(r):n()));return a}static forEach(e,a){let n=[];return e.forEach(((r,i)=>{n.push(a.call(this,r,i))})),this.waitFor(n)}static mapArray(e,a){return new t(((n,r)=>{let i=e.length,s=new Array(i),l=0;for(let u=0;u<i;u++){let c=u;a(e[c]).next((f=>{s[c]=f,++l,l===i&&n(s)}),(f=>r(f)))}}))}static doWhile(e,a){return new t(((n,r)=>{let i=()=>{e()===!0?a().next((()=>{i()}),r):n()};i()}))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zO(t){let e=t.match(/Android ([\d.]+)/i),a=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(a)}function bl(t){return t.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nl=class{constructor(e,a){this.previousValue=e,a&&(a.sequenceNumberHandler=n=>this.ae(n),this.ue=n=>a.writeSequenceNumber(n))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ue&&this.ue(e),e}};nl.ce=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var S1=-1;function jc(t){return t==null}function kc(t){return t===0&&1/t==-1/0}function qO(t){return typeof t=="number"&&Number.isInteger(t)&&!kc(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bE="";function HO(t){let e="";for(let a=0;a<t.length;a++)e.length>0&&(e=VT(e)),e=GO(t.get(a),e);return VT(e)}function GO(t,e){let a=e,n=t.length;for(let r=0;r<n;r++){let i=t.charAt(r);switch(i){case"\0":a+="";break;case bE:a+="";break;default:a+=i}}return a}function VT(t){return t+bE+""}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jO="remoteDocuments",wE="owner";var SE="mutationQueues";var _E="mutations";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var CE="documentMutations",KO="remoteDocumentsV14";var LE="remoteDocumentGlobal";var TE="targets";var EE="targetDocuments";var AE="targetGlobal",kE="collectionParents";var RE="clientMetadata";var DE="bundles";var PE="namedQueries";var WO="indexConfiguration";var XO="indexState";var QO="indexEntries";var NE="documentOverlays";var YO="globals";var ZO=[SE,_E,CE,jO,TE,wE,AE,EE,RE,LE,kE,DE,PE],TB=[...ZO,NE],JO=[SE,_E,CE,KO,TE,wE,AE,EE,RE,LE,kE,DE,PE,NE],$O=JO,e4=[...$O,WO,XO,QO];var EB=[...e4,YO];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function BT(t){let e=0;for(let a in t)Object.prototype.hasOwnProperty.call(t,a)&&e++;return e}function Ri(t,e){for(let a in t)Object.prototype.hasOwnProperty.call(t,a)&&e(a,t[a])}function ME(t){for(let e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rt=class t{constructor(e,a){this.comparator=e,this.root=a||Nn.EMPTY}insert(e,a){return new t(this.comparator,this.root.insert(e,a,this.comparator).copy(null,null,Nn.BLACK,null,null))}remove(e){return new t(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Nn.BLACK,null,null))}get(e){let a=this.root;for(;!a.isEmpty();){let n=this.comparator(e,a.key);if(n===0)return a.value;n<0?a=a.left:n>0&&(a=a.right)}return null}indexOf(e){let a=0,n=this.root;for(;!n.isEmpty();){let r=this.comparator(e,n.key);if(r===0)return a+n.left.size;r<0?n=n.left:(a+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((a,n)=>(e(a,n),!1)))}toString(){let e=[];return this.inorderTraversal(((a,n)=>(e.push(`${a}:${n}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new $o(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new $o(this.root,e,this.comparator,!1)}getReverseIterator(){return new $o(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new $o(this.root,e,this.comparator,!0)}},$o=class{constructor(e,a,n,r){this.isReverse=r,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=a?n(e.key,a):1,a&&r&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),a={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return a}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Nn=class t{constructor(e,a,n,r,i){this.key=e,this.value=a,this.color=n??t.RED,this.left=r??t.EMPTY,this.right=i??t.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,a,n,r,i){return new t(e??this.key,a??this.value,n??this.color,r??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,a,n){let r=this,i=n(e,r.key);return r=i<0?r.copy(null,null,null,r.left.insert(e,a,n),null):i===0?r.copy(null,a,null,null,null):r.copy(null,null,null,null,r.right.insert(e,a,n)),r.fixUp()}removeMin(){if(this.left.isEmpty())return t.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,a){let n,r=this;if(a(e,r.key)<0)r.left.isEmpty()||r.left.isRed()||r.left.left.isRed()||(r=r.moveRedLeft()),r=r.copy(null,null,null,r.left.remove(e,a),null);else{if(r.left.isRed()&&(r=r.rotateRight()),r.right.isEmpty()||r.right.isRed()||r.right.left.isRed()||(r=r.moveRedRight()),a(e,r.key)===0){if(r.right.isEmpty())return t.EMPTY;n=r.right.min(),r=r.copy(n.key,n.value,null,null,r.right.removeMin())}r=r.copy(null,null,null,null,r.right.remove(e,a))}return r.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,t.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,t.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),a=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,a)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ee(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ee(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw ee(27949);return e+(this.isRed()?0:1)}};Nn.EMPTY=null,Nn.RED=!0,Nn.BLACK=!1;Nn.EMPTY=new class{constructor(){this.size=0}get key(){throw ee(57766)}get value(){throw ee(16141)}get color(){throw ee(16727)}get left(){throw ee(29726)}get right(){throw ee(36894)}copy(e,a,n,r,i){return this}insert(e,a,n){return new Nn(e,a)}remove(e,a){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pt=class t{constructor(e){this.comparator=e,this.data=new rt(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((a,n)=>(e(a),!1)))}forEachInRange(e,a){let n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){let r=n.getNext();if(this.comparator(r.key,e[1])>=0)return;a(r.key)}}forEachWhile(e,a){let n;for(n=a!==void 0?this.data.getIteratorFrom(a):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){let a=this.data.getIteratorFrom(e);return a.hasNext()?a.getNext().key:null}getIterator(){return new vp(this.data.getIterator())}getIteratorFrom(e){return new vp(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let a=this;return a.size<e.size&&(a=e,e=this),e.forEach((n=>{a=a.add(n)})),a}isEqual(e){if(!(e instanceof t)||this.size!==e.size)return!1;let a=this.data.getIterator(),n=e.data.getIterator();for(;a.hasNext();){let r=a.getNext().key,i=n.getNext().key;if(this.comparator(r,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((a=>{e.push(a)})),e}toString(){let e=[];return this.forEach((a=>e.push(a))),"SortedSet("+e.toString()+")"}copy(e){let a=new t(this.comparator);return a.data=e,a}},vp=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Za=class t{constructor(e){this.fields=e,e.sort(ka.comparator)}static empty(){return new t([])}unionWith(e){let a=new Pt(ka.comparator);for(let n of this.fields)a=a.add(n);for(let n of e)a=a.add(n);return new t(a.toArray())}covers(e){for(let a of this.fields)if(a.isPrefixOf(e))return!0;return!1}isEqual(e){return al(this.fields,e.fields,((a,n)=>a.isEqual(n)))}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ip=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zt=class t{constructor(e){this.binaryString=e}static fromBase64String(e){let a=(function(r){try{return atob(r)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Ip("Invalid base64 string: "+i):i}})(e);return new t(a)}static fromUint8Array(e){let a=(function(r){let i="";for(let s=0;s<r.length;++s)i+=String.fromCharCode(r[s]);return i})(e);return new t(a)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(a){return btoa(a)})(this.binaryString)}toUint8Array(){return(function(a){let n=new Uint8Array(a.length);for(let r=0;r<a.length;r++)n[r]=a.charCodeAt(r);return n})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ve(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Zt.EMPTY_BYTE_STRING=new Zt("");var t4=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function br(t){if(_e(!!t,39018),typeof t=="string"){let e=0,a=t4.exec(t);if(_e(!!a,46558,{timestamp:t}),a[1]){let r=a[1];r=(r+"000000000").substr(0,9),e=Number(r)}let n=new Date(t);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:Ye(t.seconds),nanos:Ye(t.nanos)}}function Ye(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function wr(t){return typeof t=="string"?Zt.fromBase64String(t):Zt.fromUint8Array(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var OE="server_timestamp",VE="__type__",BE="__previous_value__",UE="__local_write_time__";function _1(t){return(t?.mapValue?.fields||{})[VE]?.stringValue===OE}function Xp(t){let e=t.mapValue.fields[BE];return _1(e)?Xp(e):e}function Rc(t){let e=br(t.mapValue.fields[UE].timestampValue);return new vt(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var KI=class{constructor(e,a,n,r,i,s,l,u,c,f){this.databaseId=e,this.appId=a,this.persistenceKey=n,this.host=r,this.ssl=i,this.forceLongPolling=s,this.autoDetectLongPolling=l,this.longPollingOptions=u,this.useFetchStreams=c,this.isUsingEmulator=f}},xp="(default)",bp=class t{constructor(e,a){this.projectId=e,this.database=a||xp}static empty(){return new t("","")}get isDefaultDatabase(){return this.database===xp}isEqual(e){return e instanceof t&&e.projectId===this.projectId&&e.database===this.database}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var C1="__type__",FE="__max__",cp={mapValue:{fields:{__type__:{stringValue:FE}}}},L1="__vector__",rl="value";function Ei(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?_1(t)?4:qE(t)?9007199254740991:zE(t)?10:11:ee(28295,{value:t})}function On(t,e){if(t===e)return!0;let a=Ei(t);if(a!==Ei(e))return!1;switch(a){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return Rc(t).isEqual(Rc(e));case 3:return(function(r,i){if(typeof r.timestampValue=="string"&&typeof i.timestampValue=="string"&&r.timestampValue.length===i.timestampValue.length)return r.timestampValue===i.timestampValue;let s=br(r.timestampValue),l=br(i.timestampValue);return s.seconds===l.seconds&&s.nanos===l.nanos})(t,e);case 5:return t.stringValue===e.stringValue;case 6:return(function(r,i){return wr(r.bytesValue).isEqual(wr(i.bytesValue))})(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return(function(r,i){return Ye(r.geoPointValue.latitude)===Ye(i.geoPointValue.latitude)&&Ye(r.geoPointValue.longitude)===Ye(i.geoPointValue.longitude)})(t,e);case 2:return(function(r,i){if("integerValue"in r&&"integerValue"in i)return Ye(r.integerValue)===Ye(i.integerValue);if("doubleValue"in r&&"doubleValue"in i){let s=Ye(r.doubleValue),l=Ye(i.doubleValue);return s===l?kc(s)===kc(l):isNaN(s)&&isNaN(l)}return!1})(t,e);case 9:return al(t.arrayValue.values||[],e.arrayValue.values||[],On);case 10:case 11:return(function(r,i){let s=r.mapValue.fields||{},l=i.mapValue.fields||{};if(BT(s)!==BT(l))return!1;for(let u in s)if(s.hasOwnProperty(u)&&(l[u]===void 0||!On(s[u],l[u])))return!1;return!0})(t,e);default:return ee(52216,{left:t})}}function Dc(t,e){return(t.values||[]).find((a=>On(a,e)))!==void 0}function il(t,e){if(t===e)return 0;let a=Ei(t),n=Ei(e);if(a!==n)return ve(a,n);switch(a){case 0:case 9007199254740991:return 0;case 1:return ve(t.booleanValue,e.booleanValue);case 2:return(function(i,s){let l=Ye(i.integerValue||i.doubleValue),u=Ye(s.integerValue||s.doubleValue);return l<u?-1:l>u?1:l===u?0:isNaN(l)?isNaN(u)?0:-1:1})(t,e);case 3:return UT(t.timestampValue,e.timestampValue);case 4:return UT(Rc(t),Rc(e));case 5:return HI(t.stringValue,e.stringValue);case 6:return(function(i,s){let l=wr(i),u=wr(s);return l.compareTo(u)})(t.bytesValue,e.bytesValue);case 7:return(function(i,s){let l=i.split("/"),u=s.split("/");for(let c=0;c<l.length&&c<u.length;c++){let f=ve(l[c],u[c]);if(f!==0)return f}return ve(l.length,u.length)})(t.referenceValue,e.referenceValue);case 8:return(function(i,s){let l=ve(Ye(i.latitude),Ye(s.latitude));return l!==0?l:ve(Ye(i.longitude),Ye(s.longitude))})(t.geoPointValue,e.geoPointValue);case 9:return FT(t.arrayValue,e.arrayValue);case 10:return(function(i,s){let l=i.fields||{},u=s.fields||{},c=l[rl]?.arrayValue,f=u[rl]?.arrayValue,m=ve(c?.values?.length||0,f?.values?.length||0);return m!==0?m:FT(c,f)})(t.mapValue,e.mapValue);case 11:return(function(i,s){if(i===cp.mapValue&&s===cp.mapValue)return 0;if(i===cp.mapValue)return 1;if(s===cp.mapValue)return-1;let l=i.fields||{},u=Object.keys(l),c=s.fields||{},f=Object.keys(c);u.sort(),f.sort();for(let m=0;m<u.length&&m<f.length;++m){let p=HI(u[m],f[m]);if(p!==0)return p;let g=il(l[u[m]],c[f[m]]);if(g!==0)return g}return ve(u.length,f.length)})(t.mapValue,e.mapValue);default:throw ee(23264,{he:a})}}function UT(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return ve(t,e);let a=br(t),n=br(e),r=ve(a.seconds,n.seconds);return r!==0?r:ve(a.nanos,n.nanos)}function FT(t,e){let a=t.values||[],n=e.values||[];for(let r=0;r<a.length&&r<n.length;++r){let i=il(a[r],n[r]);if(i)return i}return ve(a.length,n.length)}function sl(t){return WI(t)}function WI(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?(function(a){let n=br(a);return`time(${n.seconds},${n.nanos})`})(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?(function(a){return wr(a).toBase64()})(t.bytesValue):"referenceValue"in t?(function(a){return te.fromName(a).toString()})(t.referenceValue):"geoPointValue"in t?(function(a){return`geo(${a.latitude},${a.longitude})`})(t.geoPointValue):"arrayValue"in t?(function(a){let n="[",r=!0;for(let i of a.values||[])r?r=!1:n+=",",n+=WI(i);return n+"]"})(t.arrayValue):"mapValue"in t?(function(a){let n=Object.keys(a.fields||{}).sort(),r="{",i=!0;for(let s of n)i?i=!1:r+=",",r+=`${s}:${WI(a.fields[s])}`;return r+"}"})(t.mapValue):ee(61005,{value:t})}function hp(t){switch(Ei(t)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=Xp(t);return e?16+hp(e):16;case 5:return 2*t.stringValue.length;case 6:return wr(t.bytesValue).approximateByteSize();case 7:return t.referenceValue.length;case 9:return(function(n){return(n.values||[]).reduce(((r,i)=>r+hp(i)),0)})(t.arrayValue);case 10:case 11:return(function(n){let r=0;return Ri(n.fields,((i,s)=>{r+=i.length+hp(s)})),r})(t.mapValue);default:throw ee(13486,{value:t})}}function XI(t){return!!t&&"integerValue"in t}function T1(t){return!!t&&"arrayValue"in t}function zT(t){return!!t&&"nullValue"in t}function qT(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function pp(t){return!!t&&"mapValue"in t}function zE(t){return(t?.mapValue?.fields||{})[C1]?.stringValue===L1}function wc(t){if(t.geoPointValue)return{geoPointValue:{...t.geoPointValue}};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:{...t.timestampValue}};if(t.mapValue){let e={mapValue:{fields:{}}};return Ri(t.mapValue.fields,((a,n)=>e.mapValue.fields[a]=wc(n))),e}if(t.arrayValue){let e={arrayValue:{values:[]}};for(let a=0;a<(t.arrayValue.values||[]).length;++a)e.arrayValue.values[a]=wc(t.arrayValue.values[a]);return e}return{...t}}function qE(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue===FE}var kB={mapValue:{fields:{[C1]:{stringValue:L1},[rl]:{arrayValue:{}}}}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ha=class t{constructor(e){this.value=e}static empty(){return new t({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let a=this.value;for(let n=0;n<e.length-1;++n)if(a=(a.mapValue.fields||{})[e.get(n)],!pp(a))return null;return a=(a.mapValue.fields||{})[e.lastSegment()],a||null}}set(e,a){this.getFieldsMap(e.popLast())[e.lastSegment()]=wc(a)}setAll(e){let a=ka.emptyPath(),n={},r=[];e.forEach(((s,l)=>{if(!a.isImmediateParentOf(l)){let u=this.getFieldsMap(a);this.applyChanges(u,n,r),n={},r=[],a=l.popLast()}s?n[l.lastSegment()]=wc(s):r.push(l.lastSegment())}));let i=this.getFieldsMap(a);this.applyChanges(i,n,r)}delete(e){let a=this.field(e.popLast());pp(a)&&a.mapValue.fields&&delete a.mapValue.fields[e.lastSegment()]}isEqual(e){return On(this.value,e.value)}getFieldsMap(e){let a=this.value;a.mapValue.fields||(a.mapValue={fields:{}});for(let n=0;n<e.length;++n){let r=a.mapValue.fields[e.get(n)];pp(r)&&r.mapValue.fields||(r={mapValue:{fields:{}}},a.mapValue.fields[e.get(n)]=r),a=r}return a.mapValue.fields}applyChanges(e,a,n){Ri(a,((r,i)=>e[r]=i));for(let r of n)delete e[r]}clone(){return new t(wc(this.value))}};function HE(t){let e=[];return Ri(t.fields,((a,n)=>{let r=new ka([a]);if(pp(n)){let i=HE(n.mapValue).fields;if(i.length===0)e.push(r);else for(let s of i)e.push(r.child(s))}else e.push(r)})),new Za(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Da=class t{constructor(e,a,n,r,i,s,l){this.key=e,this.documentType=a,this.version=n,this.readTime=r,this.createTime=i,this.data=s,this.documentState=l}static newInvalidDocument(e){return new t(e,0,oe.min(),oe.min(),oe.min(),ha.empty(),0)}static newFoundDocument(e,a,n,r){return new t(e,1,a,oe.min(),n,r,0)}static newNoDocument(e,a){return new t(e,2,a,oe.min(),oe.min(),ha.empty(),0)}static newUnknownDocument(e,a){return new t(e,3,a,oe.min(),oe.min(),ha.empty(),2)}convertToFoundDocument(e,a){return!this.createTime.isEqual(oe.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=a,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=ha.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=ha.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=oe.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof t&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new t(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ol=class{constructor(e,a){this.position=e,this.inclusive=a}};function HT(t,e,a){let n=0;for(let r=0;r<t.position.length;r++){let i=e[r],s=t.position[r];if(i.field.isKeyField()?n=te.comparator(te.fromName(s.referenceValue),a.key):n=il(s,a.data.field(i.field)),i.dir==="desc"&&(n*=-1),n!==0)break}return n}function GT(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let a=0;a<t.position.length;a++)if(!On(t.position[a],e.position[a]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ll=class{constructor(e,a="asc"){this.field=e,this.dir=a}};function a4(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wp=class{},St=class t extends wp{constructor(e,a,n){super(),this.field=e,this.op=a,this.value=n}static create(e,a,n){return e.isKeyField()?a==="in"||a==="not-in"?this.createKeyFieldInFilter(e,a,n):new YI(e,a,n):a==="array-contains"?new $I(e,n):a==="in"?new e0(e,n):a==="not-in"?new t0(e,n):a==="array-contains-any"?new a0(e,n):new t(e,a,n)}static createKeyFieldInFilter(e,a,n){return a==="in"?new ZI(e,n):new JI(e,n)}matches(e){let a=e.data.field(this.field);return this.op==="!="?a!==null&&a.nullValue===void 0&&this.matchesComparison(il(a,this.value)):a!==null&&Ei(this.value)===Ei(a)&&this.matchesComparison(il(a,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ee(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Vn=class t extends wp{constructor(e,a){super(),this.filters=e,this.op=a,this.Pe=null}static create(e,a){return new t(e,a)}matches(e){return GE(this)?this.filters.find((a=>!a.matches(e)))===void 0:this.filters.find((a=>a.matches(e)))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce(((e,a)=>e.concat(a.getFlattenedFilters())),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}};function GE(t){return t.op==="and"}function jE(t){return n4(t)&&GE(t)}function n4(t){for(let e of t.filters)if(e instanceof Vn)return!1;return!0}function QI(t){if(t instanceof St)return t.field.canonicalString()+t.op.toString()+sl(t.value);if(jE(t))return t.filters.map((e=>QI(e))).join(",");{let e=t.filters.map((a=>QI(a))).join(",");return`${t.op}(${e})`}}function KE(t,e){return t instanceof St?(function(n,r){return r instanceof St&&n.op===r.op&&n.field.isEqual(r.field)&&On(n.value,r.value)})(t,e):t instanceof Vn?(function(n,r){return r instanceof Vn&&n.op===r.op&&n.filters.length===r.filters.length?n.filters.reduce(((i,s,l)=>i&&KE(s,r.filters[l])),!0):!1})(t,e):void ee(19439)}function WE(t){return t instanceof St?(function(a){return`${a.field.canonicalString()} ${a.op} ${sl(a.value)}`})(t):t instanceof Vn?(function(a){return a.op.toString()+" {"+a.getFilters().map(WE).join(" ,")+"}"})(t):"Filter"}var YI=class extends St{constructor(e,a,n){super(e,a,n),this.key=te.fromName(n.referenceValue)}matches(e){let a=te.comparator(e.key,this.key);return this.matchesComparison(a)}},ZI=class extends St{constructor(e,a){super(e,"in",a),this.keys=XE("in",a)}matches(e){return this.keys.some((a=>a.isEqual(e.key)))}},JI=class extends St{constructor(e,a){super(e,"not-in",a),this.keys=XE("not-in",a)}matches(e){return!this.keys.some((a=>a.isEqual(e.key)))}};function XE(t,e){return(e.arrayValue?.values||[]).map((a=>te.fromName(a.referenceValue)))}var $I=class extends St{constructor(e,a){super(e,"array-contains",a)}matches(e){let a=e.data.field(this.field);return T1(a)&&Dc(a.arrayValue,this.value)}},e0=class extends St{constructor(e,a){super(e,"in",a)}matches(e){let a=e.data.field(this.field);return a!==null&&Dc(this.value.arrayValue,a)}},t0=class extends St{constructor(e,a){super(e,"not-in",a)}matches(e){if(Dc(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let a=e.data.field(this.field);return a!==null&&a.nullValue===void 0&&!Dc(this.value.arrayValue,a)}},a0=class extends St{constructor(e,a){super(e,"array-contains-any",a)}matches(e){let a=e.data.field(this.field);return!(!T1(a)||!a.arrayValue.values)&&a.arrayValue.values.some((n=>Dc(this.value.arrayValue,n)))}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var n0=class{constructor(e,a=null,n=[],r=[],i=null,s=null,l=null){this.path=e,this.collectionGroup=a,this.orderBy=n,this.filters=r,this.limit=i,this.startAt=s,this.endAt=l,this.Te=null}};function jT(t,e=null,a=[],n=[],r=null,i=null,s=null){return new n0(t,e,a,n,r,i,s)}function E1(t){let e=le(t);if(e.Te===null){let a=e.path.canonicalString();e.collectionGroup!==null&&(a+="|cg:"+e.collectionGroup),a+="|f:",a+=e.filters.map((n=>QI(n))).join(","),a+="|ob:",a+=e.orderBy.map((n=>(function(i){return i.field.canonicalString()+i.dir})(n))).join(","),jc(e.limit)||(a+="|l:",a+=e.limit),e.startAt&&(a+="|lb:",a+=e.startAt.inclusive?"b:":"a:",a+=e.startAt.position.map((n=>sl(n))).join(",")),e.endAt&&(a+="|ub:",a+=e.endAt.inclusive?"a:":"b:",a+=e.endAt.position.map((n=>sl(n))).join(",")),e.Te=a}return e.Te}function A1(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let a=0;a<t.orderBy.length;a++)if(!a4(t.orderBy[a],e.orderBy[a]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let a=0;a<t.filters.length;a++)if(!KE(t.filters[a],e.filters[a]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!GT(t.startAt,e.startAt)&&GT(t.endAt,e.endAt)}function r0(t){return te.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ul=class{constructor(e,a=null,n=[],r=[],i=null,s="F",l=null,u=null){this.path=e,this.collectionGroup=a,this.explicitOrderBy=n,this.filters=r,this.limit=i,this.limitType=s,this.startAt=l,this.endAt=u,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}};function r4(t,e,a,n,r,i,s,l){return new ul(t,e,a,n,r,i,s,l)}function Qp(t){return new ul(t)}function KT(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function i4(t){return t.collectionGroup!==null}function Sc(t){let e=le(t);if(e.Ie===null){e.Ie=[];let a=new Set;for(let i of e.explicitOrderBy)e.Ie.push(i),a.add(i.field.canonicalString());let n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(s){let l=new Pt(ka.comparator);return s.filters.forEach((u=>{u.getFlattenedFilters().forEach((c=>{c.isInequality()&&(l=l.add(c.field))}))})),l})(e).forEach((i=>{a.has(i.canonicalString())||i.isKeyField()||e.Ie.push(new ll(i,n))})),a.has(ka.keyField().canonicalString())||e.Ie.push(new ll(ka.keyField(),n))}return e.Ie}function Mn(t){let e=le(t);return e.Ee||(e.Ee=s4(e,Sc(t))),e.Ee}function s4(t,e){if(t.limitType==="F")return jT(t.path,t.collectionGroup,e,t.filters,t.limit,t.startAt,t.endAt);{e=e.map((r=>{let i=r.dir==="desc"?"asc":"desc";return new ll(r.field,i)}));let a=t.endAt?new ol(t.endAt.position,t.endAt.inclusive):null,n=t.startAt?new ol(t.startAt.position,t.startAt.inclusive):null;return jT(t.path,t.collectionGroup,e,t.filters,t.limit,a,n)}}function i0(t,e,a){return new ul(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,a,t.startAt,t.endAt)}function Yp(t,e){return A1(Mn(t),Mn(e))&&t.limitType===e.limitType}function QE(t){return`${E1(Mn(t))}|lt:${t.limitType}`}function Yo(t){return`Query(target=${(function(a){let n=a.path.canonicalString();return a.collectionGroup!==null&&(n+=" collectionGroup="+a.collectionGroup),a.filters.length>0&&(n+=`, filters: [${a.filters.map((r=>WE(r))).join(", ")}]`),jc(a.limit)||(n+=", limit: "+a.limit),a.orderBy.length>0&&(n+=`, orderBy: [${a.orderBy.map((r=>(function(s){return`${s.field.canonicalString()} (${s.dir})`})(r))).join(", ")}]`),a.startAt&&(n+=", startAt: ",n+=a.startAt.inclusive?"b:":"a:",n+=a.startAt.position.map((r=>sl(r))).join(",")),a.endAt&&(n+=", endAt: ",n+=a.endAt.inclusive?"a:":"b:",n+=a.endAt.position.map((r=>sl(r))).join(",")),`Target(${n})`})(Mn(t))}; limitType=${t.limitType})`}function Zp(t,e){return e.isFoundDocument()&&(function(n,r){let i=r.key.path;return n.collectionGroup!==null?r.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(i):te.isDocumentKey(n.path)?n.path.isEqual(i):n.path.isImmediateParentOf(i)})(t,e)&&(function(n,r){for(let i of Sc(n))if(!i.field.isKeyField()&&r.data.field(i.field)===null)return!1;return!0})(t,e)&&(function(n,r){for(let i of n.filters)if(!i.matches(r))return!1;return!0})(t,e)&&(function(n,r){return!(n.startAt&&!(function(s,l,u){let c=HT(s,l,u);return s.inclusive?c<=0:c<0})(n.startAt,Sc(n),r)||n.endAt&&!(function(s,l,u){let c=HT(s,l,u);return s.inclusive?c>=0:c>0})(n.endAt,Sc(n),r))})(t,e)}function o4(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function YE(t){return(e,a)=>{let n=!1;for(let r of Sc(t)){let i=l4(r,e,a);if(i!==0)return i;n=n||r.field.isKeyField()}return 0}}function l4(t,e,a){let n=t.field.isKeyField()?te.comparator(e.key,a.key):(function(i,s,l){let u=s.data.field(i),c=l.data.field(i);return u!==null&&c!==null?il(u,c):ee(42886)})(t.field,e,a);switch(t.dir){case"asc":return n;case"desc":return-1*n;default:return ee(19790,{direction:t.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sr=class{constructor(e,a){this.mapKeyFn=e,this.equalsFn=a,this.inner={},this.innerSize=0}get(e){let a=this.mapKeyFn(e),n=this.inner[a];if(n!==void 0){for(let[r,i]of n)if(this.equalsFn(r,e))return i}}has(e){return this.get(e)!==void 0}set(e,a){let n=this.mapKeyFn(e),r=this.inner[n];if(r===void 0)return this.inner[n]=[[e,a]],void this.innerSize++;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return void(r[i]=[e,a]);r.push([e,a]),this.innerSize++}delete(e){let a=this.mapKeyFn(e),n=this.inner[a];if(n===void 0)return!1;for(let r=0;r<n.length;r++)if(this.equalsFn(n[r][0],e))return n.length===1?delete this.inner[a]:n.splice(r,1),this.innerSize--,!0;return!1}forEach(e){Ri(this.inner,((a,n)=>{for(let[r,i]of n)e(r,i)}))}isEmpty(){return ME(this.inner)}size(){return this.innerSize}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var u4=new rt(te.comparator);function _r(){return u4}var ZE=new rt(te.comparator);function xc(...t){let e=ZE;for(let a of t)e=e.insert(a.key,a);return e}function JE(t){let e=ZE;return t.forEach(((a,n)=>e=e.insert(a,n.overlayedDocument))),e}function ws(){return _c()}function $E(){return _c()}function _c(){return new Sr((t=>t.toString()),((t,e)=>t.isEqual(e)))}var c4=new rt(te.comparator),d4=new Pt(te.comparator);function Ie(...t){let e=d4;for(let a of t)e=e.add(a);return e}var f4=new Pt(ve);function h4(){return f4}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function k1(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:kc(e)?"-0":e}}function eA(t){return{integerValue:""+t}}function p4(t,e){return qO(e)?eA(e):k1(t,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cl=class{constructor(){this._=void 0}};function m4(t,e,a){return t instanceof Ts?(function(r,i){let s={fields:{[VE]:{stringValue:OE},[UE]:{timestampValue:{seconds:r.seconds,nanos:r.nanoseconds}}}};return i&&_1(i)&&(i=Xp(i)),i&&(s.fields[BE]=i),{mapValue:s}})(a,e):t instanceof Es?aA(t,e):t instanceof As?nA(t,e):(function(r,i){let s=tA(r,i),l=WT(s)+WT(r.Ae);return XI(s)&&XI(r.Ae)?eA(l):k1(r.serializer,l)})(t,e)}function g4(t,e,a){return t instanceof Es?aA(t,e):t instanceof As?nA(t,e):a}function tA(t,e){return t instanceof dl?(function(n){return XI(n)||(function(i){return!!i&&"doubleValue"in i})(n)})(e)?e:{integerValue:0}:null}var Ts=class extends cl{},Es=class extends cl{constructor(e){super(),this.elements=e}};function aA(t,e){let a=rA(e);for(let n of t.elements)a.some((r=>On(r,n)))||a.push(n);return{arrayValue:{values:a}}}var As=class extends cl{constructor(e){super(),this.elements=e}};function nA(t,e){let a=rA(e);for(let n of t.elements)a=a.filter((r=>!On(r,n)));return{arrayValue:{values:a}}}var dl=class extends cl{constructor(e,a){super(),this.serializer=e,this.Ae=a}};function WT(t){return Ye(t.integerValue||t.doubleValue)}function rA(t){return T1(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var s0=class{constructor(e,a){this.field=e,this.transform=a}};function y4(t,e){return t.field.isEqual(e.field)&&(function(n,r){return n instanceof Es&&r instanceof Es||n instanceof As&&r instanceof As?al(n.elements,r.elements,On):n instanceof dl&&r instanceof dl?On(n.Ae,r.Ae):n instanceof Ts&&r instanceof Ts})(t.transform,e.transform)}var o0=class{constructor(e,a){this.version=e,this.transformResults=a}},Ya=class t{constructor(e,a){this.updateTime=e,this.exists=a}static none(){return new t}static exists(e){return new t(void 0,e)}static updateTime(e){return new t(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function mp(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}var fl=class{};function iA(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new Pc(t.key,Ya.none()):new ks(t.key,t.data,Ya.none());{let a=t.data,n=ha.empty(),r=new Pt(ka.comparator);for(let i of e.fields)if(!r.has(i)){let s=a.field(i);s===null&&i.length>1&&(i=i.popLast(),s=a.field(i)),s===null?n.delete(i):n.set(i,s),r=r.add(i)}return new Bn(t.key,n,new Za(r.toArray()),Ya.none())}}function v4(t,e,a){t instanceof ks?(function(r,i,s){let l=r.value.clone(),u=QT(r.fieldTransforms,i,s.transformResults);l.setAll(u),i.convertToFoundDocument(s.version,l).setHasCommittedMutations()})(t,e,a):t instanceof Bn?(function(r,i,s){if(!mp(r.precondition,i))return void i.convertToUnknownDocument(s.version);let l=QT(r.fieldTransforms,i,s.transformResults),u=i.data;u.setAll(sA(r)),u.setAll(l),i.convertToFoundDocument(s.version,u).setHasCommittedMutations()})(t,e,a):(function(r,i,s){i.convertToNoDocument(s.version).setHasCommittedMutations()})(0,e,a)}function Cc(t,e,a,n){return t instanceof ks?(function(i,s,l,u){if(!mp(i.precondition,s))return l;let c=i.value.clone(),f=YT(i.fieldTransforms,u,s);return c.setAll(f),s.convertToFoundDocument(s.version,c).setHasLocalMutations(),null})(t,e,a,n):t instanceof Bn?(function(i,s,l,u){if(!mp(i.precondition,s))return l;let c=YT(i.fieldTransforms,u,s),f=s.data;return f.setAll(sA(i)),f.setAll(c),s.convertToFoundDocument(s.version,f).setHasLocalMutations(),l===null?null:l.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map((m=>m.field)))})(t,e,a,n):(function(i,s,l){return mp(i.precondition,s)?(s.convertToNoDocument(s.version).setHasLocalMutations(),null):l})(t,e,a)}function I4(t,e){let a=null;for(let n of t.fieldTransforms){let r=e.data.field(n.field),i=tA(n.transform,r||null);i!=null&&(a===null&&(a=ha.empty()),a.set(n.field,i))}return a||null}function XT(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!(function(n,r){return n===void 0&&r===void 0||!(!n||!r)&&al(n,r,((i,s)=>y4(i,s)))})(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}var ks=class extends fl{constructor(e,a,n,r=[]){super(),this.key=e,this.value=a,this.precondition=n,this.fieldTransforms=r,this.type=0}getFieldMask(){return null}},Bn=class extends fl{constructor(e,a,n,r,i=[]){super(),this.key=e,this.data=a,this.fieldMask=n,this.precondition=r,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function sA(t){let e=new Map;return t.fieldMask.fields.forEach((a=>{if(!a.isEmpty()){let n=t.data.field(a);e.set(a,n)}})),e}function QT(t,e,a){let n=new Map;_e(t.length===a.length,32656,{Re:a.length,Ve:t.length});for(let r=0;r<a.length;r++){let i=t[r],s=i.transform,l=e.data.field(i.field);n.set(i.field,g4(s,l,a[r]))}return n}function YT(t,e,a){let n=new Map;for(let r of t){let i=r.transform,s=a.data.field(r.field);n.set(r.field,m4(i,s,e))}return n}var Pc=class extends fl{constructor(e,a){super(),this.key=e,this.precondition=a,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},Sp=class extends fl{constructor(e,a){super(),this.key=e,this.precondition=a,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var l0=class{constructor(e,a,n,r){this.batchId=e,this.localWriteTime=a,this.baseMutations=n,this.mutations=r}applyToRemoteDocument(e,a){let n=a.mutationResults;for(let r=0;r<this.mutations.length;r++){let i=this.mutations[r];i.key.isEqual(e.key)&&v4(i,e,n[r])}}applyToLocalView(e,a){for(let n of this.baseMutations)n.key.isEqual(e.key)&&(a=Cc(n,e,a,this.localWriteTime));for(let n of this.mutations)n.key.isEqual(e.key)&&(a=Cc(n,e,a,this.localWriteTime));return a}applyToLocalDocumentSet(e,a){let n=$E();return this.mutations.forEach((r=>{let i=e.get(r.key),s=i.overlayedDocument,l=this.applyToLocalView(s,i.mutatedFields);l=a.has(r.key)?null:l;let u=iA(s,l);u!==null&&n.set(r.key,u),s.isValidDocument()||s.convertToNoDocument(oe.min())})),n}keys(){return this.mutations.reduce(((e,a)=>e.add(a.key)),Ie())}isEqual(e){return this.batchId===e.batchId&&al(this.mutations,e.mutations,((a,n)=>XT(a,n)))&&al(this.baseMutations,e.baseMutations,((a,n)=>XT(a,n)))}},u0=class t{constructor(e,a,n,r){this.batch=e,this.commitVersion=a,this.mutationResults=n,this.docVersions=r}static from(e,a,n){_e(e.mutations.length===n.length,58842,{me:e.mutations.length,fe:n.length});let r=(function(){return c4})(),i=e.mutations;for(let s=0;s<i.length;s++)r=r.insert(i[s].key,n[s].version);return new t(e,a,n,r)}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var c0=class{constructor(e,a){this.largestBatchId=e,this.mutation=a}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var d0=class{constructor(e,a){this.count=e,this.unchangedNames=a}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mt,Se;function oA(t){switch(t){case F.OK:return ee(64938);case F.CANCELLED:case F.UNKNOWN:case F.DEADLINE_EXCEEDED:case F.RESOURCE_EXHAUSTED:case F.INTERNAL:case F.UNAVAILABLE:case F.UNAUTHENTICATED:return!1;case F.INVALID_ARGUMENT:case F.NOT_FOUND:case F.ALREADY_EXISTS:case F.PERMISSION_DENIED:case F.FAILED_PRECONDITION:case F.ABORTED:case F.OUT_OF_RANGE:case F.UNIMPLEMENTED:case F.DATA_LOSS:return!0;default:return ee(15467,{code:t})}}function lA(t){if(t===void 0)return xr("GRPC error has no .code"),F.UNKNOWN;switch(t){case mt.OK:return F.OK;case mt.CANCELLED:return F.CANCELLED;case mt.UNKNOWN:return F.UNKNOWN;case mt.DEADLINE_EXCEEDED:return F.DEADLINE_EXCEEDED;case mt.RESOURCE_EXHAUSTED:return F.RESOURCE_EXHAUSTED;case mt.INTERNAL:return F.INTERNAL;case mt.UNAVAILABLE:return F.UNAVAILABLE;case mt.UNAUTHENTICATED:return F.UNAUTHENTICATED;case mt.INVALID_ARGUMENT:return F.INVALID_ARGUMENT;case mt.NOT_FOUND:return F.NOT_FOUND;case mt.ALREADY_EXISTS:return F.ALREADY_EXISTS;case mt.PERMISSION_DENIED:return F.PERMISSION_DENIED;case mt.FAILED_PRECONDITION:return F.FAILED_PRECONDITION;case mt.ABORTED:return F.ABORTED;case mt.OUT_OF_RANGE:return F.OUT_OF_RANGE;case mt.UNIMPLEMENTED:return F.UNIMPLEMENTED;case mt.DATA_LOSS:return F.DATA_LOSS;default:return ee(39323,{code:t})}}(Se=mt||(mt={}))[Se.OK=0]="OK",Se[Se.CANCELLED=1]="CANCELLED",Se[Se.UNKNOWN=2]="UNKNOWN",Se[Se.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Se[Se.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Se[Se.NOT_FOUND=5]="NOT_FOUND",Se[Se.ALREADY_EXISTS=6]="ALREADY_EXISTS",Se[Se.PERMISSION_DENIED=7]="PERMISSION_DENIED",Se[Se.UNAUTHENTICATED=16]="UNAUTHENTICATED",Se[Se.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Se[Se.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Se[Se.ABORTED=10]="ABORTED",Se[Se.OUT_OF_RANGE=11]="OUT_OF_RANGE",Se[Se.UNIMPLEMENTED=12]="UNIMPLEMENTED",Se[Se.INTERNAL=13]="INTERNAL",Se[Se.UNAVAILABLE=14]="UNAVAILABLE",Se[Se.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var x4=null;/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function b4(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var w4=new yr([4294967295,4294967295],0);function ZT(t){let e=b4().encode(t),a=new TI;return a.update(e),new Uint8Array(a.digest())}function JT(t){let e=new DataView(t.buffer),a=e.getUint32(0,!0),n=e.getUint32(4,!0),r=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new yr([a,n],0),new yr([r,i],0)]}var f0=class t{constructor(e,a,n){if(this.bitmap=e,this.padding=a,this.hashCount=n,a<0||a>=8)throw new Ss(`Invalid padding: ${a}`);if(n<0)throw new Ss(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new Ss(`Invalid hash count: ${n}`);if(e.length===0&&a!==0)throw new Ss(`Invalid padding when bitmap length is 0: ${a}`);this.ge=8*e.length-a,this.pe=yr.fromNumber(this.ge)}ye(e,a,n){let r=e.add(a.multiply(yr.fromNumber(n)));return r.compare(w4)===1&&(r=new yr([r.getBits(0),r.getBits(1)],0)),r.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;let a=ZT(e),[n,r]=JT(a);for(let i=0;i<this.hashCount;i++){let s=this.ye(n,r,i);if(!this.we(s))return!1}return!0}static create(e,a,n){let r=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),s=new t(i,r,a);return n.forEach((l=>s.insert(l))),s}insert(e){if(this.ge===0)return;let a=ZT(e),[n,r]=JT(a);for(let i=0;i<this.hashCount;i++){let s=this.ye(n,r,i);this.Se(s)}}Se(e){let a=Math.floor(e/8),n=e%8;this.bitmap[a]|=1<<n}},Ss=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _p=class t{constructor(e,a,n,r,i){this.snapshotVersion=e,this.targetChanges=a,this.targetMismatches=n,this.documentUpdates=r,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,a,n){let r=new Map;return r.set(e,Nc.createSynthesizedTargetChangeForCurrentChange(e,a,n)),new t(oe.min(),r,new rt(ve),_r(),Ie())}},Nc=class t{constructor(e,a,n,r,i){this.resumeToken=e,this.current=a,this.addedDocuments=n,this.modifiedDocuments=r,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,a,n){return new t(n,a,Ie(),Ie(),Ie())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var el=class{constructor(e,a,n,r){this.be=e,this.removedTargetIds=a,this.key=n,this.De=r}},Cp=class{constructor(e,a){this.targetId=e,this.Ce=a}},Lp=class{constructor(e,a,n=Zt.EMPTY_BYTE_STRING,r=null){this.state=e,this.targetIds=a,this.resumeToken=n,this.cause=r}},Tp=class{constructor(){this.ve=0,this.Fe=$T(),this.Me=Zt.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=Ie(),a=Ie(),n=Ie();return this.Fe.forEach(((r,i)=>{switch(i){case 0:e=e.add(r);break;case 2:a=a.add(r);break;case 1:n=n.add(r);break;default:ee(38017,{changeType:i})}})),new Nc(this.Me,this.xe,e,a,n)}qe(){this.Oe=!1,this.Fe=$T()}Qe(e,a){this.Oe=!0,this.Fe=this.Fe.insert(e,a)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,_e(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}},h0=class{constructor(e){this.Ge=e,this.ze=new Map,this.je=_r(),this.Je=dp(),this.He=dp(),this.Ye=new rt(ve)}Ze(e){for(let a of e.be)e.De&&e.De.isFoundDocument()?this.Xe(a,e.De):this.et(a,e.key,e.De);for(let a of e.removedTargetIds)this.et(a,e.key,e.De)}tt(e){this.forEachTarget(e,(a=>{let n=this.nt(a);switch(e.state){case 0:this.rt(a)&&n.Le(e.resumeToken);break;case 1:n.Ke(),n.Ne||n.qe(),n.Le(e.resumeToken);break;case 2:n.Ke(),n.Ne||this.removeTarget(a);break;case 3:this.rt(a)&&(n.We(),n.Le(e.resumeToken));break;case 4:this.rt(a)&&(this.it(a),n.Le(e.resumeToken));break;default:ee(56790,{state:e.state})}}))}forEachTarget(e,a){e.targetIds.length>0?e.targetIds.forEach(a):this.ze.forEach(((n,r)=>{this.rt(r)&&a(r)}))}st(e){let a=e.targetId,n=e.Ce.count,r=this.ot(a);if(r){let i=r.target;if(r0(i))if(n===0){let s=new te(i.path);this.et(a,s,Da.newNoDocument(s,oe.min()))}else _e(n===1,20013,{expectedCount:n});else{let s=this._t(a);if(s!==n){let l=this.ut(e),u=l?this.ct(l,e,s):1;if(u!==0){this.it(a);let c=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(a,c)}x4?.lt((function(f,m,p,g,A){let k={localCacheCount:f,existenceFilterCount:m.count,databaseId:p.database,projectId:p.projectId},T=m.unchangedNames;return T&&(k.bloomFilter={applied:A===0,hashCount:T?.hashCount??0,bitmapLength:T?.bits?.bitmap?.length??0,padding:T?.bits?.padding??0,mightContain:x=>g?.mightContain(x)??!1}),k})(s,e.Ce,this.Ge.ht(),l,u))}}}}ut(e){let a=e.Ce.unchangedNames;if(!a||!a.bits)return null;let{bits:{bitmap:n="",padding:r=0},hashCount:i=0}=a,s,l;try{s=wr(n).toUint8Array()}catch(u){if(u instanceof Ip)return Tc("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{l=new f0(s,r,i)}catch(u){return Tc(u instanceof Ss?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return l.ge===0?null:l}ct(e,a,n){return a.Ce.count===n-this.Pt(e,a.targetId)?0:2}Pt(e,a){let n=this.Ge.getRemoteKeysForTarget(a),r=0;return n.forEach((i=>{let s=this.Ge.ht(),l=`projects/${s.projectId}/databases/${s.database}/documents/${i.path.canonicalString()}`;e.mightContain(l)||(this.et(a,i,null),r++)})),r}Tt(e){let a=new Map;this.ze.forEach(((i,s)=>{let l=this.ot(s);if(l){if(i.current&&r0(l.target)){let u=new te(l.target.path);this.It(u).has(s)||this.Et(s,u)||this.et(s,u,Da.newNoDocument(u,e))}i.Be&&(a.set(s,i.ke()),i.qe())}}));let n=Ie();this.He.forEach(((i,s)=>{let l=!0;s.forEachWhile((u=>{let c=this.ot(u);return!c||c.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)})),l&&(n=n.add(i))})),this.je.forEach(((i,s)=>s.setReadTime(e)));let r=new _p(e,a,this.Ye,this.je,n);return this.je=_r(),this.Je=dp(),this.He=dp(),this.Ye=new rt(ve),r}Xe(e,a){if(!this.rt(e))return;let n=this.Et(e,a.key)?2:0;this.nt(e).Qe(a.key,n),this.je=this.je.insert(a.key,a),this.Je=this.Je.insert(a.key,this.It(a.key).add(e)),this.He=this.He.insert(a.key,this.dt(a.key).add(e))}et(e,a,n){if(!this.rt(e))return;let r=this.nt(e);this.Et(e,a)?r.Qe(a,1):r.$e(a),this.He=this.He.insert(a,this.dt(a).delete(e)),this.He=this.He.insert(a,this.dt(a).add(e)),n&&(this.je=this.je.insert(a,n))}removeTarget(e){this.ze.delete(e)}_t(e){let a=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+a.addedDocuments.size-a.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let a=this.ze.get(e);return a||(a=new Tp,this.ze.set(e,a)),a}dt(e){let a=this.He.get(e);return a||(a=new Pt(ve),this.He=this.He.insert(e,a)),a}It(e){let a=this.Je.get(e);return a||(a=new Pt(ve),this.Je=this.Je.insert(e,a)),a}rt(e){let a=this.ot(e)!==null;return a||Z("WatchChangeAggregator","Detected inactive target",e),a}ot(e){let a=this.ze.get(e);return a&&a.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new Tp),this.Ge.getRemoteKeysForTarget(e).forEach((a=>{this.et(e,a,null)}))}Et(e,a){return this.Ge.getRemoteKeysForTarget(e).has(a)}};function dp(){return new rt(te.comparator)}function $T(){return new rt(te.comparator)}var S4={asc:"ASCENDING",desc:"DESCENDING"},_4={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},C4={and:"AND",or:"OR"},p0=class{constructor(e,a){this.databaseId=e,this.useProto3Json=a}};function m0(t,e){return t.useProto3Json||jc(e)?e:{value:e}}function Ep(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function uA(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function L4(t,e){return Ep(t,e.toTimestamp())}function Ra(t){return _e(!!t,49232),oe.fromTimestamp((function(a){let n=br(a);return new vt(n.seconds,n.nanos)})(t))}function R1(t,e){return g0(t,e).canonicalString()}function g0(t,e){let a=(function(r){return new Ke(["projects",r.projectId,"databases",r.database])})(t).child("documents");return e===void 0?a:a.child(e)}function cA(t){let e=Ke.fromString(t);return _e(gA(e),10190,{key:e.toString()}),e}function Ap(t,e){return R1(t.databaseId,e.path)}function Lc(t,e){let a=cA(e);if(a.get(1)!==t.databaseId.projectId)throw new Y(F.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+a.get(1)+" vs "+t.databaseId.projectId);if(a.get(3)!==t.databaseId.database)throw new Y(F.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+a.get(3)+" vs "+t.databaseId.database);return new te(fA(a))}function dA(t,e){return R1(t.databaseId,e)}function T4(t){let e=cA(t);return e.length===4?Ke.emptyPath():fA(e)}function y0(t){return new Ke(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function fA(t){return _e(t.length>4&&t.get(4)==="documents",29091,{key:t.toString()}),t.popFirst(5)}function eE(t,e,a){return{name:Ap(t,e),fields:a.value.mapValue.fields}}function E4(t,e){return"found"in e?(function(n,r){_e(!!r.found,43571),r.found.name,r.found.updateTime;let i=Lc(n,r.found.name),s=Ra(r.found.updateTime),l=r.found.createTime?Ra(r.found.createTime):oe.min(),u=new ha({mapValue:{fields:r.found.fields}});return Da.newFoundDocument(i,s,l,u)})(t,e):"missing"in e?(function(n,r){_e(!!r.missing,3894),_e(!!r.readTime,22933);let i=Lc(n,r.missing),s=Ra(r.readTime);return Da.newNoDocument(i,s)})(t,e):ee(7234,{result:e})}function A4(t,e){let a;if("targetChange"in e){e.targetChange;let n=(function(c){return c==="NO_CHANGE"?0:c==="ADD"?1:c==="REMOVE"?2:c==="CURRENT"?3:c==="RESET"?4:ee(39313,{state:c})})(e.targetChange.targetChangeType||"NO_CHANGE"),r=e.targetChange.targetIds||[],i=(function(c,f){return c.useProto3Json?(_e(f===void 0||typeof f=="string",58123),Zt.fromBase64String(f||"")):(_e(f===void 0||f instanceof Buffer||f instanceof Uint8Array,16193),Zt.fromUint8Array(f||new Uint8Array))})(t,e.targetChange.resumeToken),s=e.targetChange.cause,l=s&&(function(c){let f=c.code===void 0?F.UNKNOWN:lA(c.code);return new Y(f,c.message||"")})(s);a=new Lp(n,r,i,l||null)}else if("documentChange"in e){e.documentChange;let n=e.documentChange;n.document,n.document.name,n.document.updateTime;let r=Lc(t,n.document.name),i=Ra(n.document.updateTime),s=n.document.createTime?Ra(n.document.createTime):oe.min(),l=new ha({mapValue:{fields:n.document.fields}}),u=Da.newFoundDocument(r,i,s,l),c=n.targetIds||[],f=n.removedTargetIds||[];a=new el(c,f,u.key,u)}else if("documentDelete"in e){e.documentDelete;let n=e.documentDelete;n.document;let r=Lc(t,n.document),i=n.readTime?Ra(n.readTime):oe.min(),s=Da.newNoDocument(r,i),l=n.removedTargetIds||[];a=new el([],l,s.key,s)}else if("documentRemove"in e){e.documentRemove;let n=e.documentRemove;n.document;let r=Lc(t,n.document),i=n.removedTargetIds||[];a=new el([],i,r,null)}else{if(!("filter"in e))return ee(11601,{Rt:e});{e.filter;let n=e.filter;n.targetId;let{count:r=0,unchangedNames:i}=n,s=new d0(r,i),l=n.targetId;a=new Cp(l,s)}}return a}function hA(t,e){let a;if(e instanceof ks)a={update:eE(t,e.key,e.value)};else if(e instanceof Pc)a={delete:Ap(t,e.key)};else if(e instanceof Bn)a={update:eE(t,e.key,e.data),updateMask:B4(e.fieldMask)};else{if(!(e instanceof Sp))return ee(16599,{Vt:e.type});a={verify:Ap(t,e.key)}}return e.fieldTransforms.length>0&&(a.updateTransforms=e.fieldTransforms.map((n=>(function(i,s){let l=s.transform;if(l instanceof Ts)return{fieldPath:s.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof Es)return{fieldPath:s.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof As)return{fieldPath:s.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof dl)return{fieldPath:s.field.canonicalString(),increment:l.Ae};throw ee(20930,{transform:s.transform})})(0,n)))),e.precondition.isNone||(a.currentDocument=(function(r,i){return i.updateTime!==void 0?{updateTime:L4(r,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:ee(27497)})(t,e.precondition)),a}function k4(t,e){return t&&t.length>0?(_e(e!==void 0,14353),t.map((a=>(function(r,i){let s=r.updateTime?Ra(r.updateTime):Ra(i);return s.isEqual(oe.min())&&(s=Ra(i)),new o0(s,r.transformResults||[])})(a,e)))):[]}function R4(t,e){return{documents:[dA(t,e.path)]}}function D4(t,e){let a={structuredQuery:{}},n=e.path,r;e.collectionGroup!==null?(r=n,a.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(r=n.popLast(),a.structuredQuery.from=[{collectionId:n.lastSegment()}]),a.parent=dA(t,r);let i=(function(c){if(c.length!==0)return mA(Vn.create(c,"and"))})(e.filters);i&&(a.structuredQuery.where=i);let s=(function(c){if(c.length!==0)return c.map((f=>(function(p){return{field:Zo(p.field),direction:M4(p.dir)}})(f)))})(e.orderBy);s&&(a.structuredQuery.orderBy=s);let l=m0(t,e.limit);return l!==null&&(a.structuredQuery.limit=l),e.startAt&&(a.structuredQuery.startAt=(function(c){return{before:c.inclusive,values:c.position}})(e.startAt)),e.endAt&&(a.structuredQuery.endAt=(function(c){return{before:!c.inclusive,values:c.position}})(e.endAt)),{ft:a,parent:r}}function P4(t){let e=T4(t.parent),a=t.structuredQuery,n=a.from?a.from.length:0,r=null;if(n>0){_e(n===1,65062);let f=a.from[0];f.allDescendants?r=f.collectionId:e=e.child(f.collectionId)}let i=[];a.where&&(i=(function(m){let p=pA(m);return p instanceof Vn&&jE(p)?p.getFilters():[p]})(a.where));let s=[];a.orderBy&&(s=(function(m){return m.map((p=>(function(A){return new ll(Jo(A.field),(function(T){switch(T){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(A.direction))})(p)))})(a.orderBy));let l=null;a.limit&&(l=(function(m){let p;return p=typeof m=="object"?m.value:m,jc(p)?null:p})(a.limit));let u=null;a.startAt&&(u=(function(m){let p=!!m.before,g=m.values||[];return new ol(g,p)})(a.startAt));let c=null;return a.endAt&&(c=(function(m){let p=!m.before,g=m.values||[];return new ol(g,p)})(a.endAt)),r4(e,r,s,i,l,"F",u,c)}function N4(t,e){let a=(function(r){switch(r){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ee(28987,{purpose:r})}})(e.purpose);return a==null?null:{"goog-listen-tags":a}}function pA(t){return t.unaryFilter!==void 0?(function(a){switch(a.unaryFilter.op){case"IS_NAN":let n=Jo(a.unaryFilter.field);return St.create(n,"==",{doubleValue:NaN});case"IS_NULL":let r=Jo(a.unaryFilter.field);return St.create(r,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=Jo(a.unaryFilter.field);return St.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let s=Jo(a.unaryFilter.field);return St.create(s,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ee(61313);default:return ee(60726)}})(t):t.fieldFilter!==void 0?(function(a){return St.create(Jo(a.fieldFilter.field),(function(r){switch(r){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ee(58110);default:return ee(50506)}})(a.fieldFilter.op),a.fieldFilter.value)})(t):t.compositeFilter!==void 0?(function(a){return Vn.create(a.compositeFilter.filters.map((n=>pA(n))),(function(r){switch(r){case"AND":return"and";case"OR":return"or";default:return ee(1026)}})(a.compositeFilter.op))})(t):ee(30097,{filter:t})}function M4(t){return S4[t]}function O4(t){return _4[t]}function V4(t){return C4[t]}function Zo(t){return{fieldPath:t.canonicalString()}}function Jo(t){return ka.fromServerFormat(t.fieldPath)}function mA(t){return t instanceof St?(function(a){if(a.op==="=="){if(qT(a.value))return{unaryFilter:{field:Zo(a.field),op:"IS_NAN"}};if(zT(a.value))return{unaryFilter:{field:Zo(a.field),op:"IS_NULL"}}}else if(a.op==="!="){if(qT(a.value))return{unaryFilter:{field:Zo(a.field),op:"IS_NOT_NAN"}};if(zT(a.value))return{unaryFilter:{field:Zo(a.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Zo(a.field),op:O4(a.op),value:a.value}}})(t):t instanceof Vn?(function(a){let n=a.getFilters().map((r=>mA(r)));return n.length===1?n[0]:{compositeFilter:{op:V4(a.op),filters:n}}})(t):ee(54877,{filter:t})}function B4(t){let e=[];return t.fields.forEach((a=>e.push(a.canonicalString()))),{fieldPaths:e}}function gA(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mc=class t{constructor(e,a,n,r,i=oe.min(),s=oe.min(),l=Zt.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=a,this.purpose=n,this.sequenceNumber=r,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=s,this.resumeToken=l,this.expectedCount=u}withSequenceNumber(e){return new t(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,a){return new t(this.target,this.targetId,this.purpose,this.sequenceNumber,a,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new t(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new t(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var v0=class{constructor(e){this.yt=e}};function U4(t){let e=P4({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?i0(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kp=class{constructor(){}Dt(e,a){this.Ct(e,a),a.vt()}Ct(e,a){if("nullValue"in e)this.Ft(a,5);else if("booleanValue"in e)this.Ft(a,10),a.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(a,15),a.Mt(Ye(e.integerValue));else if("doubleValue"in e){let n=Ye(e.doubleValue);isNaN(n)?this.Ft(a,13):(this.Ft(a,15),kc(n)?a.Mt(0):a.Mt(n))}else if("timestampValue"in e){let n=e.timestampValue;this.Ft(a,20),typeof n=="string"&&(n=br(n)),a.xt(`${n.seconds||""}`),a.Mt(n.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,a),this.Nt(a);else if("bytesValue"in e)this.Ft(a,30),a.Bt(wr(e.bytesValue)),this.Nt(a);else if("referenceValue"in e)this.Lt(e.referenceValue,a);else if("geoPointValue"in e){let n=e.geoPointValue;this.Ft(a,45),a.Mt(n.latitude||0),a.Mt(n.longitude||0)}else"mapValue"in e?qE(e)?this.Ft(a,Number.MAX_SAFE_INTEGER):zE(e)?this.kt(e.mapValue,a):(this.qt(e.mapValue,a),this.Nt(a)):"arrayValue"in e?(this.Qt(e.arrayValue,a),this.Nt(a)):ee(19022,{$t:e})}Ot(e,a){this.Ft(a,25),this.Ut(e,a)}Ut(e,a){a.xt(e)}qt(e,a){let n=e.fields||{};this.Ft(a,55);for(let r of Object.keys(n))this.Ot(r,a),this.Ct(n[r],a)}kt(e,a){let n=e.fields||{};this.Ft(a,53);let r=rl,i=n[r].arrayValue?.values?.length||0;this.Ft(a,15),a.Mt(Ye(i)),this.Ot(r,a),this.Ct(n[r],a)}Qt(e,a){let n=e.values||[];this.Ft(a,50);for(let r of n)this.Ct(r,a)}Lt(e,a){this.Ft(a,37),te.fromName(e).path.forEach((n=>{this.Ft(a,60),this.Ut(n,a)}))}Ft(e,a){e.Mt(a)}Nt(e){e.Mt(2)}};kp.Kt=new kp;/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law | agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var I0=class{constructor(){this.Cn=new x0}addToCollectionParentIndex(e,a){return this.Cn.add(a),H.resolve()}getCollectionParents(e,a){return H.resolve(this.Cn.getEntries(a))}addFieldIndex(e,a){return H.resolve()}deleteFieldIndex(e,a){return H.resolve()}deleteAllFieldIndexes(e){return H.resolve()}createTargetIndexes(e,a){return H.resolve()}getDocumentsMatchingTarget(e,a){return H.resolve(null)}getIndexType(e,a){return H.resolve(0)}getFieldIndexes(e,a){return H.resolve([])}getNextCollectionGroupToUpdate(e){return H.resolve(null)}getMinOffset(e,a){return H.resolve(Ls.min())}getMinOffsetFromCollectionGroup(e,a){return H.resolve(Ls.min())}updateCollectionGroup(e,a,n){return H.resolve()}updateIndexEntries(e,a){return H.resolve()}},x0=class{constructor(){this.index={}}add(e){let a=e.lastSegment(),n=e.popLast(),r=this.index[a]||new Pt(Ke.comparator),i=!r.has(n);return this.index[a]=r.add(n),i}has(e){let a=e.lastSegment(),n=e.popLast(),r=this.index[a];return r&&r.has(n)}getEntries(e){return(this.index[e]||new Pt(Ke.comparator)).toArray()}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var RB=new Uint8Array(0);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tE={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},yA=41943040,Qa=class t{static withCacheSize(e){return new t(e,t.DEFAULT_COLLECTION_PERCENTILE,t.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,a,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=a,this.maximumSequenceNumbersToCollect=n}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Qa.DEFAULT_COLLECTION_PERCENTILE=10,Qa.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Qa.DEFAULT=new Qa(yA,Qa.DEFAULT_COLLECTION_PERCENTILE,Qa.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Qa.DISABLED=new Qa(-1,0,0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Oc=class t{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new t(0)}static cr(){return new t(-1)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var aE="LruGarbageCollector",vA=1048576;function nE([t,e],[a,n]){let r=ve(t,a);return r===0?ve(e,n):r}var b0=class{constructor(e){this.Ir=e,this.buffer=new Pt(nE),this.Er=0}dr(){return++this.Er}Ar(e){let a=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(a);else{let n=this.buffer.last();nE(a,n)<0&&(this.buffer=this.buffer.delete(n).add(a))}}get maxValue(){return this.buffer.last()[0]}},w0=class{constructor(e,a,n){this.garbageCollector=e,this.asyncQueue=a,this.localStore=n,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){Z(aE,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(a){bl(a)?Z(aE,"Ignoring IndexedDB error during garbage collection: ",a):await xl(a)}await this.Vr(3e5)}))}},S0=class{constructor(e,a){this.mr=e,this.params=a}calculateTargetCount(e,a){return this.mr.gr(e).next((n=>Math.floor(a/100*n)))}nthSequenceNumber(e,a){if(a===0)return H.resolve(nl.ce);let n=new b0(a);return this.mr.forEachTarget(e,(r=>n.Ar(r.sequenceNumber))).next((()=>this.mr.pr(e,(r=>n.Ar(r))))).next((()=>n.maxValue))}removeTargets(e,a,n){return this.mr.removeTargets(e,a,n)}removeOrphanedDocuments(e,a){return this.mr.removeOrphanedDocuments(e,a)}collect(e,a){return this.params.cacheSizeCollectionThreshold===-1?(Z("LruGarbageCollector","Garbage collection skipped; disabled"),H.resolve(tE)):this.getCacheSize(e).next((n=>n<this.params.cacheSizeCollectionThreshold?(Z("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),tE):this.yr(e,a)))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,a){let n,r,i,s,l,u,c,f=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((m=>(m>this.params.maximumSequenceNumbersToCollect?(Z("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${m}`),r=this.params.maximumSequenceNumbersToCollect):r=m,s=Date.now(),this.nthSequenceNumber(e,r)))).next((m=>(n=m,l=Date.now(),this.removeTargets(e,n,a)))).next((m=>(i=m,u=Date.now(),this.removeOrphanedDocuments(e,n)))).next((m=>(c=Date.now(),Qo()<=pe.DEBUG&&Z("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${s-f}ms
	Determined least recently used ${r} in `+(l-s)+`ms
	Removed ${i} targets in `+(u-l)+`ms
	Removed ${m} documents in `+(c-u)+`ms
Total Duration: ${c-f}ms`),H.resolve({didRun:!0,sequenceNumbersCollected:r,targetsRemoved:i,documentsRemoved:m}))))}};function F4(t,e){return new S0(t,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _0=class{constructor(){this.changes=new Sr((e=>e.toString()),((e,a)=>e.isEqual(a))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,a){this.assertNotApplied(),this.changes.set(e,Da.newInvalidDocument(e).setReadTime(a))}getEntry(e,a){this.assertNotApplied();let n=this.changes.get(a);return n!==void 0?H.resolve(n):this.getFromCache(e,a)}getEntries(e,a){return this.getAllFromCache(e,a)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var C0=class{constructor(e,a){this.overlayedDocument=e,this.mutatedFields=a}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var L0=class{constructor(e,a,n,r){this.remoteDocumentCache=e,this.mutationQueue=a,this.documentOverlayCache=n,this.indexManager=r}getDocument(e,a){let n=null;return this.documentOverlayCache.getOverlay(e,a).next((r=>(n=r,this.remoteDocumentCache.getEntry(e,a)))).next((r=>(n!==null&&Cc(n.mutation,r,Za.empty(),vt.now()),r)))}getDocuments(e,a){return this.remoteDocumentCache.getEntries(e,a).next((n=>this.getLocalViewOfDocuments(e,n,Ie()).next((()=>n))))}getLocalViewOfDocuments(e,a,n=Ie()){let r=ws();return this.populateOverlays(e,r,a).next((()=>this.computeViews(e,a,r,n).next((i=>{let s=xc();return i.forEach(((l,u)=>{s=s.insert(l,u.overlayedDocument)})),s}))))}getOverlayedDocuments(e,a){let n=ws();return this.populateOverlays(e,n,a).next((()=>this.computeViews(e,a,n,Ie())))}populateOverlays(e,a,n){let r=[];return n.forEach((i=>{a.has(i)||r.push(i)})),this.documentOverlayCache.getOverlays(e,r).next((i=>{i.forEach(((s,l)=>{a.set(s,l)}))}))}computeViews(e,a,n,r){let i=_r(),s=_c(),l=(function(){return _c()})();return a.forEach(((u,c)=>{let f=n.get(c.key);r.has(c.key)&&(f===void 0||f.mutation instanceof Bn)?i=i.insert(c.key,c):f!==void 0?(s.set(c.key,f.mutation.getFieldMask()),Cc(f.mutation,c,f.mutation.getFieldMask(),vt.now())):s.set(c.key,Za.empty())})),this.recalculateAndSaveOverlays(e,i).next((u=>(u.forEach(((c,f)=>s.set(c,f))),a.forEach(((c,f)=>l.set(c,new C0(f,s.get(c)??null)))),l)))}recalculateAndSaveOverlays(e,a){let n=_c(),r=new rt(((s,l)=>s-l)),i=Ie();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,a).next((s=>{for(let l of s)l.keys().forEach((u=>{let c=a.get(u);if(c===null)return;let f=n.get(u)||Za.empty();f=l.applyToLocalView(c,f),n.set(u,f);let m=(r.get(l.batchId)||Ie()).add(u);r=r.insert(l.batchId,m)}))})).next((()=>{let s=[],l=r.getReverseIterator();for(;l.hasNext();){let u=l.getNext(),c=u.key,f=u.value,m=$E();f.forEach((p=>{if(!i.has(p)){let g=iA(a.get(p),n.get(p));g!==null&&m.set(p,g),i=i.add(p)}})),s.push(this.documentOverlayCache.saveOverlays(e,c,m))}return H.waitFor(s)})).next((()=>n))}recalculateAndSaveOverlaysForDocumentKeys(e,a){return this.remoteDocumentCache.getEntries(e,a).next((n=>this.recalculateAndSaveOverlays(e,n)))}getDocumentsMatchingQuery(e,a,n,r){return(function(s){return te.isDocumentKey(s.path)&&s.collectionGroup===null&&s.filters.length===0})(a)?this.getDocumentsMatchingDocumentQuery(e,a.path):i4(a)?this.getDocumentsMatchingCollectionGroupQuery(e,a,n,r):this.getDocumentsMatchingCollectionQuery(e,a,n,r)}getNextDocuments(e,a,n,r){return this.remoteDocumentCache.getAllFromCollectionGroup(e,a,n,r).next((i=>{let s=r-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,a,n.largestBatchId,r-i.size):H.resolve(ws()),l=Ac,u=i;return s.next((c=>H.forEach(c,((f,m)=>(l<m.largestBatchId&&(l=m.largestBatchId),i.get(f)?H.resolve():this.remoteDocumentCache.getEntry(e,f).next((p=>{u=u.insert(f,p)}))))).next((()=>this.populateOverlays(e,c,i))).next((()=>this.computeViews(e,u,c,Ie()))).next((f=>({batchId:l,changes:JE(f)})))))}))}getDocumentsMatchingDocumentQuery(e,a){return this.getDocument(e,new te(a)).next((n=>{let r=xc();return n.isFoundDocument()&&(r=r.insert(n.key,n)),r}))}getDocumentsMatchingCollectionGroupQuery(e,a,n,r){let i=a.collectionGroup,s=xc();return this.indexManager.getCollectionParents(e,i).next((l=>H.forEach(l,(u=>{let c=(function(m,p){return new ul(p,null,m.explicitOrderBy.slice(),m.filters.slice(),m.limit,m.limitType,m.startAt,m.endAt)})(a,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,c,n,r).next((f=>{f.forEach(((m,p)=>{s=s.insert(m,p)}))}))})).next((()=>s))))}getDocumentsMatchingCollectionQuery(e,a,n,r){let i;return this.documentOverlayCache.getOverlaysForCollection(e,a.path,n.largestBatchId).next((s=>(i=s,this.remoteDocumentCache.getDocumentsMatchingQuery(e,a,n,i,r)))).next((s=>{i.forEach(((u,c)=>{let f=c.getKey();s.get(f)===null&&(s=s.insert(f,Da.newInvalidDocument(f)))}));let l=xc();return s.forEach(((u,c)=>{let f=i.get(u);f!==void 0&&Cc(f.mutation,c,Za.empty(),vt.now()),Zp(a,c)&&(l=l.insert(u,c))})),l}))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var T0=class{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,a){return H.resolve(this.Lr.get(a))}saveBundleMetadata(e,a){return this.Lr.set(a.id,(function(r){return{id:r.id,version:r.version,createTime:Ra(r.createTime)}})(a)),H.resolve()}getNamedQuery(e,a){return H.resolve(this.kr.get(a))}saveNamedQuery(e,a){return this.kr.set(a.name,(function(r){return{name:r.name,query:U4(r.bundledQuery),readTime:Ra(r.readTime)}})(a)),H.resolve()}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var E0=class{constructor(){this.overlays=new rt(te.comparator),this.qr=new Map}getOverlay(e,a){return H.resolve(this.overlays.get(a))}getOverlays(e,a){let n=ws();return H.forEach(a,(r=>this.getOverlay(e,r).next((i=>{i!==null&&n.set(r,i)})))).next((()=>n))}saveOverlays(e,a,n){return n.forEach(((r,i)=>{this.St(e,a,i)})),H.resolve()}removeOverlaysForBatchId(e,a,n){let r=this.qr.get(n);return r!==void 0&&(r.forEach((i=>this.overlays=this.overlays.remove(i))),this.qr.delete(n)),H.resolve()}getOverlaysForCollection(e,a,n){let r=ws(),i=a.length+1,s=new te(a.child("")),l=this.overlays.getIteratorFrom(s);for(;l.hasNext();){let u=l.getNext().value,c=u.getKey();if(!a.isPrefixOf(c.path))break;c.path.length===i&&u.largestBatchId>n&&r.set(u.getKey(),u)}return H.resolve(r)}getOverlaysForCollectionGroup(e,a,n,r){let i=new rt(((c,f)=>c-f)),s=this.overlays.getIterator();for(;s.hasNext();){let c=s.getNext().value;if(c.getKey().getCollectionGroup()===a&&c.largestBatchId>n){let f=i.get(c.largestBatchId);f===null&&(f=ws(),i=i.insert(c.largestBatchId,f)),f.set(c.getKey(),c)}}let l=ws(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach(((c,f)=>l.set(c,f))),!(l.size()>=r)););return H.resolve(l)}St(e,a,n){let r=this.overlays.get(n.key);if(r!==null){let s=this.qr.get(r.largestBatchId).delete(n.key);this.qr.set(r.largestBatchId,s)}this.overlays=this.overlays.insert(n.key,new c0(a,n));let i=this.qr.get(a);i===void 0&&(i=Ie(),this.qr.set(a,i)),this.qr.set(a,i.add(n.key))}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var A0=class{constructor(){this.sessionToken=Zt.EMPTY_BYTE_STRING}getSessionToken(e){return H.resolve(this.sessionToken)}setSessionToken(e,a){return this.sessionToken=a,H.resolve()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vc=class{constructor(){this.Qr=new Pt(gt.$r),this.Ur=new Pt(gt.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,a){let n=new gt(e,a);this.Qr=this.Qr.add(n),this.Ur=this.Ur.add(n)}Wr(e,a){e.forEach((n=>this.addReference(n,a)))}removeReference(e,a){this.Gr(new gt(e,a))}zr(e,a){e.forEach((n=>this.removeReference(n,a)))}jr(e){let a=new te(new Ke([])),n=new gt(a,e),r=new gt(a,e+1),i=[];return this.Ur.forEachInRange([n,r],(s=>{this.Gr(s),i.push(s.key)})),i}Jr(){this.Qr.forEach((e=>this.Gr(e)))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){let a=new te(new Ke([])),n=new gt(a,e),r=new gt(a,e+1),i=Ie();return this.Ur.forEachInRange([n,r],(s=>{i=i.add(s.key)})),i}containsKey(e){let a=new gt(e,0),n=this.Qr.firstAfterOrEqual(a);return n!==null&&e.isEqual(n.key)}},gt=class{constructor(e,a){this.key=e,this.Yr=a}static $r(e,a){return te.comparator(e.key,a.key)||ve(e.Yr,a.Yr)}static Kr(e,a){return ve(e.Yr,a.Yr)||te.comparator(e.key,a.key)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var k0=class{constructor(e,a){this.indexManager=e,this.referenceDelegate=a,this.mutationQueue=[],this.tr=1,this.Zr=new Pt(gt.$r)}checkEmpty(e){return H.resolve(this.mutationQueue.length===0)}addMutationBatch(e,a,n,r){let i=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let s=new l0(i,a,n,r);this.mutationQueue.push(s);for(let l of r)this.Zr=this.Zr.add(new gt(l.key,i)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return H.resolve(s)}lookupMutationBatch(e,a){return H.resolve(this.Xr(a))}getNextMutationBatchAfterBatchId(e,a){let n=a+1,r=this.ei(n),i=r<0?0:r;return H.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return H.resolve(this.mutationQueue.length===0?S1:this.tr-1)}getAllMutationBatches(e){return H.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,a){let n=new gt(a,0),r=new gt(a,Number.POSITIVE_INFINITY),i=[];return this.Zr.forEachInRange([n,r],(s=>{let l=this.Xr(s.Yr);i.push(l)})),H.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,a){let n=new Pt(ve);return a.forEach((r=>{let i=new gt(r,0),s=new gt(r,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([i,s],(l=>{n=n.add(l.Yr)}))})),H.resolve(this.ti(n))}getAllMutationBatchesAffectingQuery(e,a){let n=a.path,r=n.length+1,i=n;te.isDocumentKey(i)||(i=i.child(""));let s=new gt(new te(i),0),l=new Pt(ve);return this.Zr.forEachWhile((u=>{let c=u.key.path;return!!n.isPrefixOf(c)&&(c.length===r&&(l=l.add(u.Yr)),!0)}),s),H.resolve(this.ti(l))}ti(e){let a=[];return e.forEach((n=>{let r=this.Xr(n);r!==null&&a.push(r)})),a}removeMutationBatch(e,a){_e(this.ni(a.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.Zr;return H.forEach(a.mutations,(r=>{let i=new gt(r.key,a.batchId);return n=n.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,r.key)})).next((()=>{this.Zr=n}))}ir(e){}containsKey(e,a){let n=new gt(a,0),r=this.Zr.firstAfterOrEqual(n);return H.resolve(a.isEqual(r&&r.key))}performConsistencyCheck(e){return this.mutationQueue.length,H.resolve()}ni(e,a){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){let a=this.ei(e);return a<0||a>=this.mutationQueue.length?null:this.mutationQueue[a]}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var R0=class{constructor(e){this.ri=e,this.docs=(function(){return new rt(te.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,a){let n=a.key,r=this.docs.get(n),i=r?r.size:0,s=this.ri(a);return this.docs=this.docs.insert(n,{document:a.mutableCopy(),size:s}),this.size+=s-i,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){let a=this.docs.get(e);a&&(this.docs=this.docs.remove(e),this.size-=a.size)}getEntry(e,a){let n=this.docs.get(a);return H.resolve(n?n.document.mutableCopy():Da.newInvalidDocument(a))}getEntries(e,a){let n=_r();return a.forEach((r=>{let i=this.docs.get(r);n=n.insert(r,i?i.document.mutableCopy():Da.newInvalidDocument(r))})),H.resolve(n)}getDocumentsMatchingQuery(e,a,n,r){let i=_r(),s=a.path,l=new te(s.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(l);for(;u.hasNext();){let{key:c,value:{document:f}}=u.getNext();if(!s.isPrefixOf(c.path))break;c.path.length>s.length+1||UO(BO(f),n)<=0||(r.has(f.key)||Zp(a,f))&&(i=i.insert(f.key,f.mutableCopy()))}return H.resolve(i)}getAllFromCollectionGroup(e,a,n,r){ee(9500)}ii(e,a){return H.forEach(this.docs,(n=>a(n)))}newChangeBuffer(e){return new D0(this)}getSize(e){return H.resolve(this.size)}},D0=class extends _0{constructor(e){super(),this.Nr=e}applyChanges(e){let a=[];return this.changes.forEach(((n,r)=>{r.isValidDocument()?a.push(this.Nr.addEntry(e,r)):this.Nr.removeEntry(n)})),H.waitFor(a)}getFromCache(e,a){return this.Nr.getEntry(e,a)}getAllFromCache(e,a){return this.Nr.getEntries(e,a)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var P0=class{constructor(e){this.persistence=e,this.si=new Sr((a=>E1(a)),A1),this.lastRemoteSnapshotVersion=oe.min(),this.highestTargetId=0,this.oi=0,this._i=new Vc,this.targetCount=0,this.ai=Oc.ur()}forEachTarget(e,a){return this.si.forEach(((n,r)=>a(r))),H.resolve()}getLastRemoteSnapshotVersion(e){return H.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return H.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),H.resolve(this.highestTargetId)}setTargetsMetadata(e,a,n){return n&&(this.lastRemoteSnapshotVersion=n),a>this.oi&&(this.oi=a),H.resolve()}Pr(e){this.si.set(e.target,e);let a=e.targetId;a>this.highestTargetId&&(this.ai=new Oc(a),this.highestTargetId=a),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,a){return this.Pr(a),this.targetCount+=1,H.resolve()}updateTargetData(e,a){return this.Pr(a),H.resolve()}removeTargetData(e,a){return this.si.delete(a.target),this._i.jr(a.targetId),this.targetCount-=1,H.resolve()}removeTargets(e,a,n){let r=0,i=[];return this.si.forEach(((s,l)=>{l.sequenceNumber<=a&&n.get(l.targetId)===null&&(this.si.delete(s),i.push(this.removeMatchingKeysForTargetId(e,l.targetId)),r++)})),H.waitFor(i).next((()=>r))}getTargetCount(e){return H.resolve(this.targetCount)}getTargetData(e,a){let n=this.si.get(a)||null;return H.resolve(n)}addMatchingKeys(e,a,n){return this._i.Wr(a,n),H.resolve()}removeMatchingKeys(e,a,n){this._i.zr(a,n);let r=this.persistence.referenceDelegate,i=[];return r&&a.forEach((s=>{i.push(r.markPotentiallyOrphaned(e,s))})),H.waitFor(i)}removeMatchingKeysForTargetId(e,a){return this._i.jr(a),H.resolve()}getMatchingKeysForTargetId(e,a){let n=this._i.Hr(a);return H.resolve(n)}containsKey(e,a){return H.resolve(this._i.containsKey(a))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rp=class{constructor(e,a){this.ui={},this.overlays={},this.ci=new nl(0),this.li=!1,this.li=!0,this.hi=new A0,this.referenceDelegate=e(this),this.Pi=new P0(this),this.indexManager=new I0,this.remoteDocumentCache=(function(r){return new R0(r)})((n=>this.referenceDelegate.Ti(n))),this.serializer=new v0(a),this.Ii=new T0(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let a=this.overlays[e.toKey()];return a||(a=new E0,this.overlays[e.toKey()]=a),a}getMutationQueue(e,a){let n=this.ui[e.toKey()];return n||(n=new k0(a,this.referenceDelegate),this.ui[e.toKey()]=n),n}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,a,n){Z("MemoryPersistence","Starting transaction:",e);let r=new N0(this.ci.next());return this.referenceDelegate.Ei(),n(r).next((i=>this.referenceDelegate.di(r).next((()=>i)))).toPromise().then((i=>(r.raiseOnCommittedEvent(),i)))}Ai(e,a){return H.or(Object.values(this.ui).map((n=>()=>n.containsKey(e,a))))}},N0=class extends jI{constructor(e){super(),this.currentSequenceNumber=e}},M0=class t{constructor(e){this.persistence=e,this.Ri=new Vc,this.Vi=null}static mi(e){return new t(e)}get fi(){if(this.Vi)return this.Vi;throw ee(60996)}addReference(e,a,n){return this.Ri.addReference(n,a),this.fi.delete(n.toString()),H.resolve()}removeReference(e,a,n){return this.Ri.removeReference(n,a),this.fi.add(n.toString()),H.resolve()}markPotentiallyOrphaned(e,a){return this.fi.add(a.toString()),H.resolve()}removeTarget(e,a){this.Ri.jr(a.targetId).forEach((r=>this.fi.add(r.toString())));let n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,a.targetId).next((r=>{r.forEach((i=>this.fi.add(i.toString())))})).next((()=>n.removeTargetData(e,a)))}Ei(){this.Vi=new Set}di(e){let a=this.persistence.getRemoteDocumentCache().newChangeBuffer();return H.forEach(this.fi,(n=>{let r=te.fromPath(n);return this.gi(e,r).next((i=>{i||a.removeEntry(r,oe.min())}))})).next((()=>(this.Vi=null,a.apply(e))))}updateLimboDocument(e,a){return this.gi(e,a).next((n=>{n?this.fi.delete(a.toString()):this.fi.add(a.toString())}))}Ti(e){return 0}gi(e,a){return H.or([()=>H.resolve(this.Ri.containsKey(a)),()=>this.persistence.getTargetCache().containsKey(e,a),()=>this.persistence.Ai(e,a)])}},Dp=class t{constructor(e,a){this.persistence=e,this.pi=new Sr((n=>HO(n.path)),((n,r)=>n.isEqual(r))),this.garbageCollector=F4(this,a)}static mi(e,a){return new t(e,a)}Ei(){}di(e){return H.resolve()}forEachTarget(e,a){return this.persistence.getTargetCache().forEachTarget(e,a)}gr(e){let a=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next((n=>a.next((r=>n+r))))}wr(e){let a=0;return this.pr(e,(n=>{a++})).next((()=>a))}pr(e,a){return H.forEach(this.pi,((n,r)=>this.br(e,n,r).next((i=>i?H.resolve():a(r)))))}removeTargets(e,a,n){return this.persistence.getTargetCache().removeTargets(e,a,n)}removeOrphanedDocuments(e,a){let n=0,r=this.persistence.getRemoteDocumentCache(),i=r.newChangeBuffer();return r.ii(e,(s=>this.br(e,s,a).next((l=>{l||(n++,i.removeEntry(s,oe.min()))})))).next((()=>i.apply(e))).next((()=>n))}markPotentiallyOrphaned(e,a){return this.pi.set(a,e.currentSequenceNumber),H.resolve()}removeTarget(e,a){let n=a.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,a,n){return this.pi.set(n,e.currentSequenceNumber),H.resolve()}removeReference(e,a,n){return this.pi.set(n,e.currentSequenceNumber),H.resolve()}updateLimboDocument(e,a){return this.pi.set(a,e.currentSequenceNumber),H.resolve()}Ti(e){let a=e.key.toString().length;return e.isFoundDocument()&&(a+=hp(e.data.value)),a}br(e,a,n){return H.or([()=>this.persistence.Ai(e,a),()=>this.persistence.getTargetCache().containsKey(e,a),()=>{let r=this.pi.get(a);return H.resolve(r!==void 0&&r>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var O0=class t{constructor(e,a,n,r){this.targetId=e,this.fromCache=a,this.Es=n,this.ds=r}static As(e,a){let n=Ie(),r=Ie();for(let i of a.docChanges)switch(i.type){case 0:n=n.add(i.doc.key);break;case 1:r=r.add(i.doc.key)}return new t(e,a.fromCache,n,r)}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var V0=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var B0=class{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=(function(){return cL()?8:zO(Rt())>0?6:4})()}initialize(e,a){this.ps=e,this.indexManager=a,this.Rs=!0}getDocumentsMatchingQuery(e,a,n,r){let i={result:null};return this.ys(e,a).next((s=>{i.result=s})).next((()=>{if(!i.result)return this.ws(e,a,r,n).next((s=>{i.result=s}))})).next((()=>{if(i.result)return;let s=new V0;return this.Ss(e,a,s).next((l=>{if(i.result=l,this.Vs)return this.bs(e,a,s,l.size)}))})).next((()=>i.result))}bs(e,a,n,r){return n.documentReadCount<this.fs?(Qo()<=pe.DEBUG&&Z("QueryEngine","SDK will not create cache indexes for query:",Yo(a),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),H.resolve()):(Qo()<=pe.DEBUG&&Z("QueryEngine","Query:",Yo(a),"scans",n.documentReadCount,"local documents and returns",r,"documents as results."),n.documentReadCount>this.gs*r?(Qo()<=pe.DEBUG&&Z("QueryEngine","The SDK decides to create cache indexes for query:",Yo(a),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Mn(a))):H.resolve())}ys(e,a){if(KT(a))return H.resolve(null);let n=Mn(a);return this.indexManager.getIndexType(e,n).next((r=>r===0?null:(a.limit!==null&&r===1&&(a=i0(a,null,"F"),n=Mn(a)),this.indexManager.getDocumentsMatchingTarget(e,n).next((i=>{let s=Ie(...i);return this.ps.getDocuments(e,s).next((l=>this.indexManager.getMinOffset(e,n).next((u=>{let c=this.Ds(a,l);return this.Cs(a,c,s,u.readTime)?this.ys(e,i0(a,null,"F")):this.vs(e,c,a,u)}))))})))))}ws(e,a,n,r){return KT(a)||r.isEqual(oe.min())?H.resolve(null):this.ps.getDocuments(e,n).next((i=>{let s=this.Ds(a,i);return this.Cs(a,s,n,r)?H.resolve(null):(Qo()<=pe.DEBUG&&Z("QueryEngine","Re-using previous result from %s to execute query: %s",r.toString(),Yo(a)),this.vs(e,s,a,VO(r,Ac)).next((l=>l)))}))}Ds(e,a){let n=new Pt(YE(e));return a.forEach(((r,i)=>{Zp(e,i)&&(n=n.add(i))})),n}Cs(e,a,n,r){if(e.limit===null)return!1;if(n.size!==a.size)return!0;let i=e.limitType==="F"?a.last():a.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(r)>0)}Ss(e,a,n){return Qo()<=pe.DEBUG&&Z("QueryEngine","Using full collection scan to execute query:",Yo(a)),this.ps.getDocumentsMatchingQuery(e,a,Ls.min(),n)}vs(e,a,n,r){return this.ps.getDocumentsMatchingQuery(e,n,r).next((i=>(a.forEach((s=>{i=i.insert(s.key,s)})),i)))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var D1="LocalStore",z4=3e8,U0=class{constructor(e,a,n,r){this.persistence=e,this.Fs=a,this.serializer=r,this.Ms=new rt(ve),this.xs=new Sr((i=>E1(i)),A1),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(n)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new L0(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(a=>e.collect(a,this.Ms)))}};function q4(t,e,a,n){return new U0(t,e,a,n)}async function IA(t,e){let a=le(t);return await a.persistence.runTransaction("Handle user change","readonly",(n=>{let r;return a.mutationQueue.getAllMutationBatches(n).next((i=>(r=i,a.Bs(e),a.mutationQueue.getAllMutationBatches(n)))).next((i=>{let s=[],l=[],u=Ie();for(let c of r){s.push(c.batchId);for(let f of c.mutations)u=u.add(f.key)}for(let c of i){l.push(c.batchId);for(let f of c.mutations)u=u.add(f.key)}return a.localDocuments.getDocuments(n,u).next((c=>({Ls:c,removedBatchIds:s,addedBatchIds:l})))}))}))}function H4(t,e){let a=le(t);return a.persistence.runTransaction("Acknowledge batch","readwrite-primary",(n=>{let r=e.batch.keys(),i=a.Ns.newChangeBuffer({trackRemovals:!0});return(function(l,u,c,f){let m=c.batch,p=m.keys(),g=H.resolve();return p.forEach((A=>{g=g.next((()=>f.getEntry(u,A))).next((k=>{let T=c.docVersions.get(A);_e(T!==null,48541),k.version.compareTo(T)<0&&(m.applyToRemoteDocument(k,c),k.isValidDocument()&&(k.setReadTime(c.commitVersion),f.addEntry(k)))}))})),g.next((()=>l.mutationQueue.removeMutationBatch(u,m)))})(a,n,e,i).next((()=>i.apply(n))).next((()=>a.mutationQueue.performConsistencyCheck(n))).next((()=>a.documentOverlayCache.removeOverlaysForBatchId(n,r,e.batch.batchId))).next((()=>a.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,(function(l){let u=Ie();for(let c=0;c<l.mutationResults.length;++c)l.mutationResults[c].transformResults.length>0&&(u=u.add(l.batch.mutations[c].key));return u})(e)))).next((()=>a.localDocuments.getDocuments(n,r)))}))}function xA(t){let e=le(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(a=>e.Pi.getLastRemoteSnapshotVersion(a)))}function G4(t,e){let a=le(t),n=e.snapshotVersion,r=a.Ms;return a.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{let s=a.Ns.newChangeBuffer({trackRemovals:!0});r=a.Ms;let l=[];e.targetChanges.forEach(((f,m)=>{let p=r.get(m);if(!p)return;l.push(a.Pi.removeMatchingKeys(i,f.removedDocuments,m).next((()=>a.Pi.addMatchingKeys(i,f.addedDocuments,m))));let g=p.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(m)!==null?g=g.withResumeToken(Zt.EMPTY_BYTE_STRING,oe.min()).withLastLimboFreeSnapshotVersion(oe.min()):f.resumeToken.approximateByteSize()>0&&(g=g.withResumeToken(f.resumeToken,n)),r=r.insert(m,g),(function(k,T,x){return k.resumeToken.approximateByteSize()===0||T.snapshotVersion.toMicroseconds()-k.snapshotVersion.toMicroseconds()>=z4?!0:x.addedDocuments.size+x.modifiedDocuments.size+x.removedDocuments.size>0})(p,g,f)&&l.push(a.Pi.updateTargetData(i,g))}));let u=_r(),c=Ie();if(e.documentUpdates.forEach((f=>{e.resolvedLimboDocuments.has(f)&&l.push(a.persistence.referenceDelegate.updateLimboDocument(i,f))})),l.push(j4(i,s,e.documentUpdates).next((f=>{u=f.ks,c=f.qs}))),!n.isEqual(oe.min())){let f=a.Pi.getLastRemoteSnapshotVersion(i).next((m=>a.Pi.setTargetsMetadata(i,i.currentSequenceNumber,n)));l.push(f)}return H.waitFor(l).next((()=>s.apply(i))).next((()=>a.localDocuments.getLocalViewOfDocuments(i,u,c))).next((()=>u))})).then((i=>(a.Ms=r,i)))}function j4(t,e,a){let n=Ie(),r=Ie();return a.forEach((i=>n=n.add(i))),e.getEntries(t,n).next((i=>{let s=_r();return a.forEach(((l,u)=>{let c=i.get(l);u.isFoundDocument()!==c.isFoundDocument()&&(r=r.add(l)),u.isNoDocument()&&u.version.isEqual(oe.min())?(e.removeEntry(l,u.readTime),s=s.insert(l,u)):!c.isValidDocument()||u.version.compareTo(c.version)>0||u.version.compareTo(c.version)===0&&c.hasPendingWrites?(e.addEntry(u),s=s.insert(l,u)):Z(D1,"Ignoring outdated watch update for ",l,". Current version:",c.version," Watch version:",u.version)})),{ks:s,qs:r}}))}function K4(t,e){let a=le(t);return a.persistence.runTransaction("Get next mutation batch","readonly",(n=>(e===void 0&&(e=S1),a.mutationQueue.getNextMutationBatchAfterBatchId(n,e))))}function W4(t,e){let a=le(t);return a.persistence.runTransaction("Allocate target","readwrite",(n=>{let r;return a.Pi.getTargetData(n,e).next((i=>i?(r=i,H.resolve(r)):a.Pi.allocateTargetId(n).next((s=>(r=new Mc(e,s,"TargetPurposeListen",n.currentSequenceNumber),a.Pi.addTargetData(n,r).next((()=>r)))))))})).then((n=>{let r=a.Ms.get(n.targetId);return(r===null||n.snapshotVersion.compareTo(r.snapshotVersion)>0)&&(a.Ms=a.Ms.insert(n.targetId,n),a.xs.set(e,n.targetId)),n}))}async function F0(t,e,a){let n=le(t),r=n.Ms.get(e),i=a?"readwrite":"readwrite-primary";try{a||await n.persistence.runTransaction("Release target",i,(s=>n.persistence.referenceDelegate.removeTarget(s,r)))}catch(s){if(!bl(s))throw s;Z(D1,`Failed to update sequence numbers for target ${e}: ${s}`)}n.Ms=n.Ms.remove(e),n.xs.delete(r.target)}function rE(t,e,a){let n=le(t),r=oe.min(),i=Ie();return n.persistence.runTransaction("Execute query","readwrite",(s=>(function(u,c,f){let m=le(u),p=m.xs.get(f);return p!==void 0?H.resolve(m.Ms.get(p)):m.Pi.getTargetData(c,f)})(n,s,Mn(e)).next((l=>{if(l)return r=l.lastLimboFreeSnapshotVersion,n.Pi.getMatchingKeysForTargetId(s,l.targetId).next((u=>{i=u}))})).next((()=>n.Fs.getDocumentsMatchingQuery(s,e,a?r:oe.min(),a?i:Ie()))).next((l=>(X4(n,o4(e),l),{documents:l,Qs:i})))))}function X4(t,e,a){let n=t.Os.get(e)||oe.min();a.forEach(((r,i)=>{i.readTime.compareTo(n)>0&&(n=i.readTime)})),t.Os.set(e,n)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pp=class{constructor(){this.activeTargetIds=h4()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var z0=class{constructor(){this.Mo=new Pp,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,a,n){}addLocalQueryTarget(e,a=!0){return a&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,a,n){this.xo[e]=a}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new Pp,Promise.resolve()}handleUserChange(e,a,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var q0=class{Oo(e){}shutdown(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var iE="ConnectivityMonitor",Np=class{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){Z(iE,"Network connectivity changed: AVAILABLE");for(let e of this.qo)e(0)}ko(){Z(iE,"Network connectivity changed: UNAVAILABLE");for(let e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fp=null;function H0(){return fp===null?fp=(function(){return 268435456+Math.round(2147483648*Math.random())})():fp++,"0x"+fp.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var NI="RestConnection",Q4={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},G0=class{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let a=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),r=encodeURIComponent(this.databaseId.database);this.Uo=a+"://"+e.host,this.Ko=`projects/${n}/databases/${r}`,this.Wo=this.databaseId.database===xp?`project_id=${n}`:`project_id=${n}&database_id=${r}`}Go(e,a,n,r,i){let s=H0(),l=this.zo(e,a.toUriEncodedString());Z(NI,`Sending RPC '${e}' ${s}:`,l,n);let u={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(u,r,i);let{host:c}=new URL(l),f=pi(c);return this.Jo(e,l,u,n,f).then((m=>(Z(NI,`Received RPC '${e}' ${s}: `,m),m)),(m=>{throw Tc(NI,`RPC '${e}' ${s} failed with error: `,m,"url: ",l,"request:",n),m}))}Ho(e,a,n,r,i,s){return this.Go(e,a,n,r,i)}jo(e,a,n){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Il})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),a&&a.headers.forEach(((r,i)=>e[i]=r)),n&&n.headers.forEach(((r,i)=>e[i]=r))}zo(e,a){let n=Q4[e];return`${this.Uo}/v1/${a}:${n}`}terminate(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var j0=class{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qt="WebChannelConnection",K0=class extends G0{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,a,n,r,i){let s=H0();return new Promise(((l,u)=>{let c=new EI;c.setWithCredentials(!0),c.listenOnce(AI.COMPLETE,(()=>{try{switch(c.getLastErrorCode()){case Ic.NO_ERROR:let m=c.getResponseJson();Z(Qt,`XHR for RPC '${e}' ${s} received:`,JSON.stringify(m)),l(m);break;case Ic.TIMEOUT:Z(Qt,`RPC '${e}' ${s} timed out`),u(new Y(F.DEADLINE_EXCEEDED,"Request time out"));break;case Ic.HTTP_ERROR:let p=c.getStatus();if(Z(Qt,`RPC '${e}' ${s} failed with status:`,p,"response text:",c.getResponseText()),p>0){let g=c.getResponseJson();Array.isArray(g)&&(g=g[0]);let A=g?.error;if(A&&A.status&&A.message){let k=(function(x){let y=x.toLowerCase().replace(/_/g,"-");return Object.values(F).indexOf(y)>=0?y:F.UNKNOWN})(A.status);u(new Y(k,A.message))}else u(new Y(F.UNKNOWN,"Server responded with status "+c.getStatus()))}else u(new Y(F.UNAVAILABLE,"Connection failed."));break;default:ee(9055,{l_:e,streamId:s,h_:c.getLastErrorCode(),P_:c.getLastError()})}}finally{Z(Qt,`RPC '${e}' ${s} completed.`)}}));let f=JSON.stringify(r);Z(Qt,`RPC '${e}' ${s} sending request:`,r),c.send(a,"POST",f,n,15)}))}T_(e,a,n){let r=H0(),i=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],s=DI(),l=RI(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},c=this.longPollingOptions.timeoutSeconds;c!==void 0&&(u.longPollingTimeout=Math.round(1e3*c)),this.useFetchStreams&&(u.useFetchStreams=!0),this.jo(u.initMessageHeaders,a,n),u.encodeInitMessageHeaders=!0;let f=i.join("");Z(Qt,`Creating RPC '${e}' stream ${r}: ${f}`,u);let m=s.createWebChannel(f,u);this.I_(m);let p=!1,g=!1,A=new j0({Yo:T=>{g?Z(Qt,`Not sending because RPC '${e}' stream ${r} is closed:`,T):(p||(Z(Qt,`Opening RPC '${e}' stream ${r} transport.`),m.open(),p=!0),Z(Qt,`RPC '${e}' stream ${r} sending:`,T),m.send(T))},Zo:()=>m.close()}),k=(T,x,y)=>{T.listen(x,(S=>{try{y(S)}catch(L){setTimeout((()=>{throw L}),0)}}))};return k(m,Xo.EventType.OPEN,(()=>{g||(Z(Qt,`RPC '${e}' stream ${r} transport opened.`),A.o_())})),k(m,Xo.EventType.CLOSE,(()=>{g||(g=!0,Z(Qt,`RPC '${e}' stream ${r} transport closed`),A.a_(),this.E_(m))})),k(m,Xo.EventType.ERROR,(T=>{g||(g=!0,Tc(Qt,`RPC '${e}' stream ${r} transport errored. Name:`,T.name,"Message:",T.message),A.a_(new Y(F.UNAVAILABLE,"The operation could not be completed")))})),k(m,Xo.EventType.MESSAGE,(T=>{if(!g){let x=T.data[0];_e(!!x,16349);let y=x,S=y?.error||y[0]?.error;if(S){Z(Qt,`RPC '${e}' stream ${r} received error:`,S);let L=S.status,M=(function(v){let w=mt[v];if(w!==void 0)return lA(w)})(L),z=S.message;M===void 0&&(M=F.INTERNAL,z="Unknown error status: "+L+" with message "+S.message),g=!0,A.a_(new Y(M,z)),m.close()}else Z(Qt,`RPC '${e}' stream ${r} received:`,x),A.u_(x)}})),k(l,kI.STAT_EVENT,(T=>{T.stat===up.PROXY?Z(Qt,`RPC '${e}' stream ${r} detected buffering proxy`):T.stat===up.NOPROXY&&Z(Qt,`RPC '${e}' stream ${r} detected no buffering proxy`)})),setTimeout((()=>{A.__()}),0),A}terminate(){this.c_.forEach((e=>e.close())),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter((a=>a===e))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function MI(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jp(t){return new p0(t,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bc=class{constructor(e,a,n=1e3,r=1.5,i=6e4){this.Mi=e,this.timerId=a,this.d_=n,this.A_=r,this.R_=i,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();let a=Math.floor(this.V_+this.y_()),n=Math.max(0,Date.now()-this.f_),r=Math.max(0,a-n);r>0&&Z("ExponentialBackoff",`Backing off for ${r} ms (base delay: ${this.V_} ms, delay with jitter: ${a} ms, last attempt: ${n} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,r,(()=>(this.f_=Date.now(),e()))),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sE="PersistentStream",Mp=class{constructor(e,a,n,r,i,s,l,u){this.Mi=e,this.S_=n,this.b_=r,this.connection=i,this.authCredentialsProvider=s,this.appCheckCredentialsProvider=l,this.listener=u,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new Bc(e,a)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,(()=>this.k_())))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,a){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():a&&a.code===F.RESOURCE_EXHAUSTED?(xr(a.toString()),xr("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):a&&a.code===F.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(a)}K_(){}auth(){this.state=1;let e=this.W_(this.D_),a=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([n,r])=>{this.D_===a&&this.G_(n,r)}),(n=>{e((()=>{let r=new Y(F.UNKNOWN,"Fetching auth token failed: "+n.message);return this.z_(r)}))}))}G_(e,a){let n=this.W_(this.D_);this.stream=this.j_(e,a),this.stream.Xo((()=>{n((()=>this.listener.Xo()))})),this.stream.t_((()=>{n((()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,(()=>(this.O_()&&(this.state=3),Promise.resolve()))),this.listener.t_())))})),this.stream.r_((r=>{n((()=>this.z_(r)))})),this.stream.onMessage((r=>{n((()=>++this.F_==1?this.J_(r):this.onNext(r)))}))}N_(){this.state=5,this.M_.p_((async()=>{this.state=0,this.start()}))}z_(e){return Z(sE,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return a=>{this.Mi.enqueueAndForget((()=>this.D_===e?a():(Z(sE,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},W0=class extends Mp{constructor(e,a,n,r,i,s){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",a,n,r,s),this.serializer=i}j_(e,a){return this.connection.T_("Listen",e,a)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();let a=A4(this.serializer,e),n=(function(i){if(!("targetChange"in i))return oe.min();let s=i.targetChange;return s.targetIds&&s.targetIds.length?oe.min():s.readTime?Ra(s.readTime):oe.min()})(e);return this.listener.H_(a,n)}Y_(e){let a={};a.database=y0(this.serializer),a.addTarget=(function(i,s){let l,u=s.target;if(l=r0(u)?{documents:R4(i,u)}:{query:D4(i,u).ft},l.targetId=s.targetId,s.resumeToken.approximateByteSize()>0){l.resumeToken=uA(i,s.resumeToken);let c=m0(i,s.expectedCount);c!==null&&(l.expectedCount=c)}else if(s.snapshotVersion.compareTo(oe.min())>0){l.readTime=Ep(i,s.snapshotVersion.toTimestamp());let c=m0(i,s.expectedCount);c!==null&&(l.expectedCount=c)}return l})(this.serializer,e);let n=N4(this.serializer,e);n&&(a.labels=n),this.q_(a)}Z_(e){let a={};a.database=y0(this.serializer),a.removeTarget=e,this.q_(a)}},X0=class extends Mp{constructor(e,a,n,r,i,s){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",a,n,r,s),this.serializer=i}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,a){return this.connection.T_("Write",e,a)}J_(e){return _e(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,_e(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){_e(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();let a=k4(e.writeResults,e.commitTime),n=Ra(e.commitTime);return this.listener.na(n,a)}ra(){let e={};e.database=y0(this.serializer),this.q_(e)}ea(e){let a={streamToken:this.lastStreamToken,writes:e.map((n=>hA(this.serializer,n)))};this.q_(a)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Q0=class{},Y0=class extends Q0{constructor(e,a,n,r){super(),this.authCredentials=e,this.appCheckCredentials=a,this.connection=n,this.serializer=r,this.ia=!1}sa(){if(this.ia)throw new Y(F.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,a,n,r){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,s])=>this.connection.Go(e,g0(a,n),r,i,s))).catch((i=>{throw i.name==="FirebaseError"?(i.code===F.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new Y(F.UNKNOWN,i.toString())}))}Ho(e,a,n,r,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([s,l])=>this.connection.Ho(e,g0(a,n),r,s,l,i))).catch((s=>{throw s.name==="FirebaseError"?(s.code===F.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new Y(F.UNKNOWN,s.toString())}))}terminate(){this.ia=!0,this.connection.terminate()}},Z0=class{constructor(e,a){this.asyncQueue=e,this.onlineStateHandler=a,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve()))))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){let a=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(xr(a),this.aa=!1):Z("OnlineStateTracker",a)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rs="RemoteStore",J0=class{constructor(e,a,n,r,i){this.localStore=e,this.datastore=a,this.asyncQueue=n,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=i,this.Aa.Oo((s=>{n.enqueueAndForget((async()=>{Ds(this)&&(Z(Rs,"Restarting streams for network reachability change."),await(async function(u){let c=le(u);c.Ea.add(4),await Kc(c),c.Ra.set("Unknown"),c.Ea.delete(4),await $p(c)})(this))}))})),this.Ra=new Z0(n,r)}};async function $p(t){if(Ds(t))for(let e of t.da)await e(!0)}async function Kc(t){for(let e of t.da)await e(!1)}function bA(t,e){let a=le(t);a.Ia.has(e.targetId)||(a.Ia.set(e.targetId,e),O1(a)?M1(a):wl(a).O_()&&N1(a,e))}function P1(t,e){let a=le(t),n=wl(a);a.Ia.delete(e),n.O_()&&wA(a,e),a.Ia.size===0&&(n.O_()?n.L_():Ds(a)&&a.Ra.set("Unknown"))}function N1(t,e){if(t.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(oe.min())>0){let a=t.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(a)}wl(t).Y_(e)}function wA(t,e){t.Va.Ue(e),wl(t).Z_(e)}function M1(t){t.Va=new h0({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),At:e=>t.Ia.get(e)||null,ht:()=>t.datastore.serializer.databaseId}),wl(t).start(),t.Ra.ua()}function O1(t){return Ds(t)&&!wl(t).x_()&&t.Ia.size>0}function Ds(t){return le(t).Ea.size===0}function SA(t){t.Va=void 0}async function Y4(t){t.Ra.set("Online")}async function Z4(t){t.Ia.forEach(((e,a)=>{N1(t,e)}))}async function J4(t,e){SA(t),O1(t)?(t.Ra.ha(e),M1(t)):t.Ra.set("Unknown")}async function $4(t,e,a){if(t.Ra.set("Online"),e instanceof Lp&&e.state===2&&e.cause)try{await(async function(r,i){let s=i.cause;for(let l of i.targetIds)r.Ia.has(l)&&(await r.remoteSyncer.rejectListen(l,s),r.Ia.delete(l),r.Va.removeTarget(l))})(t,e)}catch(n){Z(Rs,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await Op(t,n)}else if(e instanceof el?t.Va.Ze(e):e instanceof Cp?t.Va.st(e):t.Va.tt(e),!a.isEqual(oe.min()))try{let n=await xA(t.localStore);a.compareTo(n)>=0&&await(function(i,s){let l=i.Va.Tt(s);return l.targetChanges.forEach(((u,c)=>{if(u.resumeToken.approximateByteSize()>0){let f=i.Ia.get(c);f&&i.Ia.set(c,f.withResumeToken(u.resumeToken,s))}})),l.targetMismatches.forEach(((u,c)=>{let f=i.Ia.get(u);if(!f)return;i.Ia.set(u,f.withResumeToken(Zt.EMPTY_BYTE_STRING,f.snapshotVersion)),wA(i,u);let m=new Mc(f.target,u,c,f.sequenceNumber);N1(i,m)})),i.remoteSyncer.applyRemoteEvent(l)})(t,a)}catch(n){Z(Rs,"Failed to raise snapshot:",n),await Op(t,n)}}async function Op(t,e,a){if(!bl(e))throw e;t.Ea.add(1),await Kc(t),t.Ra.set("Offline"),a||(a=()=>xA(t.localStore)),t.asyncQueue.enqueueRetryable((async()=>{Z(Rs,"Retrying IndexedDB access"),await a(),t.Ea.delete(1),await $p(t)}))}function _A(t,e){return e().catch((a=>Op(t,a,e)))}async function em(t){let e=le(t),a=Ai(e),n=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:S1;for(;e3(e);)try{let r=await K4(e.localStore,n);if(r===null){e.Ta.length===0&&a.L_();break}n=r.batchId,t3(e,r)}catch(r){await Op(e,r)}CA(e)&&LA(e)}function e3(t){return Ds(t)&&t.Ta.length<10}function t3(t,e){t.Ta.push(e);let a=Ai(t);a.O_()&&a.X_&&a.ea(e.mutations)}function CA(t){return Ds(t)&&!Ai(t).x_()&&t.Ta.length>0}function LA(t){Ai(t).start()}async function a3(t){Ai(t).ra()}async function n3(t){let e=Ai(t);for(let a of t.Ta)e.ea(a.mutations)}async function r3(t,e,a){let n=t.Ta.shift(),r=u0.from(n,e,a);await _A(t,(()=>t.remoteSyncer.applySuccessfulWrite(r))),await em(t)}async function i3(t,e){e&&Ai(t).X_&&await(async function(n,r){if((function(s){return oA(s)&&s!==F.ABORTED})(r.code)){let i=n.Ta.shift();Ai(n).B_(),await _A(n,(()=>n.remoteSyncer.rejectFailedWrite(i.batchId,r))),await em(n)}})(t,e),CA(t)&&LA(t)}async function oE(t,e){let a=le(t);a.asyncQueue.verifyOperationInProgress(),Z(Rs,"RemoteStore received new credentials");let n=Ds(a);a.Ea.add(3),await Kc(a),n&&a.Ra.set("Unknown"),await a.remoteSyncer.handleCredentialChange(e),a.Ea.delete(3),await $p(a)}async function s3(t,e){let a=le(t);e?(a.Ea.delete(2),await $p(a)):e||(a.Ea.add(2),await Kc(a),a.Ra.set("Unknown"))}function wl(t){return t.ma||(t.ma=(function(a,n,r){let i=le(a);return i.sa(),new W0(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(t.datastore,t.asyncQueue,{Xo:Y4.bind(null,t),t_:Z4.bind(null,t),r_:J4.bind(null,t),H_:$4.bind(null,t)}),t.da.push((async e=>{e?(t.ma.B_(),O1(t)?M1(t):t.Ra.set("Unknown")):(await t.ma.stop(),SA(t))}))),t.ma}function Ai(t){return t.fa||(t.fa=(function(a,n,r){let i=le(a);return i.sa(),new X0(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(t.datastore,t.asyncQueue,{Xo:()=>Promise.resolve(),t_:a3.bind(null,t),r_:i3.bind(null,t),ta:n3.bind(null,t),na:r3.bind(null,t)}),t.da.push((async e=>{e?(t.fa.B_(),await em(t)):(await t.fa.stop(),t.Ta.length>0&&(Z(Rs,`Stopping write stream with ${t.Ta.length} pending writes`),t.Ta=[]))}))),t.fa}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $0=class t{constructor(e,a,n,r,i){this.asyncQueue=e,this.timerId=a,this.targetTimeMs=n,this.op=r,this.removalCallback=i,this.deferred=new Ja,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((s=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,a,n,r,i){let s=Date.now()+n,l=new t(e,a,s,r,i);return l.start(n),l}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new Y(F.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function V1(t,e){if(xr("AsyncQueue",`${e}: ${t}`),bl(t))return new Y(F.UNAVAILABLE,`${e}: ${t}`);throw t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vp=class t{static emptySet(e){return new t(e.comparator)}constructor(e){this.comparator=e?(a,n)=>e(a,n)||te.comparator(a.key,n.key):(a,n)=>te.comparator(a.key,n.key),this.keyedMap=xc(),this.sortedSet=new rt(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let a=this.keyedMap.get(e);return a?this.sortedSet.indexOf(a):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((a,n)=>(e(a),!1)))}add(e){let a=this.delete(e.key);return a.copy(a.keyedMap.insert(e.key,e),a.sortedSet.insert(e,null))}delete(e){let a=this.get(e);return a?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(a)):this}isEqual(e){if(!(e instanceof t)||this.size!==e.size)return!1;let a=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;a.hasNext();){let r=a.getNext().key,i=n.getNext().key;if(!r.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach((a=>{e.push(a.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,a){let n=new t;return n.comparator=this.comparator,n.keyedMap=e,n.sortedSet=a,n}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bp=class{constructor(){this.ga=new rt(te.comparator)}track(e){let a=e.doc.key,n=this.ga.get(a);n?e.type!==0&&n.type===3?this.ga=this.ga.insert(a,e):e.type===3&&n.type!==1?this.ga=this.ga.insert(a,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.ga=this.ga.insert(a,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.ga=this.ga.insert(a,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.ga=this.ga.remove(a):e.type===1&&n.type===2?this.ga=this.ga.insert(a,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.ga=this.ga.insert(a,{type:2,doc:e.doc}):ee(63341,{Rt:e,pa:n}):this.ga=this.ga.insert(a,e)}ya(){let e=[];return this.ga.inorderTraversal(((a,n)=>{e.push(n)})),e}},hl=class t{constructor(e,a,n,r,i,s,l,u,c){this.query=e,this.docs=a,this.oldDocs=n,this.docChanges=r,this.mutatedKeys=i,this.fromCache=s,this.syncStateChanged=l,this.excludesMetadataChanges=u,this.hasCachedResults=c}static fromInitialDocuments(e,a,n,r,i){let s=[];return a.forEach((l=>{s.push({type:0,doc:l})})),new t(e,a,Vp.emptySet(a),s,n,r,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Yp(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let a=this.docChanges,n=e.docChanges;if(a.length!==n.length)return!1;for(let r=0;r<a.length;r++)if(a[r].type!==n[r].type||!a[r].doc.isEqual(n[r].doc))return!1;return!0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var e1=class{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some((e=>e.Da()))}},t1=class{constructor(){this.queries=lE(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(a,n){let r=le(a),i=r.queries;r.queries=lE(),i.forEach(((s,l)=>{for(let u of l.Sa)u.onError(n)}))})(this,new Y(F.ABORTED,"Firestore shutting down"))}};function lE(){return new Sr((t=>QE(t)),Yp)}async function B1(t,e){let a=le(t),n=3,r=e.query,i=a.queries.get(r);i?!i.ba()&&e.Da()&&(n=2):(i=new e1,n=e.Da()?0:1);try{switch(n){case 0:i.wa=await a.onListen(r,!0);break;case 1:i.wa=await a.onListen(r,!1);break;case 2:await a.onFirstRemoteStoreListen(r)}}catch(s){let l=V1(s,`Initialization of query '${Yo(e.query)}' failed`);return void e.onError(l)}a.queries.set(r,i),i.Sa.push(e),e.va(a.onlineState),i.wa&&e.Fa(i.wa)&&F1(a)}async function U1(t,e){let a=le(t),n=e.query,r=3,i=a.queries.get(n);if(i){let s=i.Sa.indexOf(e);s>=0&&(i.Sa.splice(s,1),i.Sa.length===0?r=e.Da()?0:1:!i.ba()&&e.Da()&&(r=2))}switch(r){case 0:return a.queries.delete(n),a.onUnlisten(n,!0);case 1:return a.queries.delete(n),a.onUnlisten(n,!1);case 2:return a.onLastRemoteStoreUnlisten(n);default:return}}function o3(t,e){let a=le(t),n=!1;for(let r of e){let i=r.query,s=a.queries.get(i);if(s){for(let l of s.Sa)l.Fa(r)&&(n=!0);s.wa=r}}n&&F1(a)}function l3(t,e,a){let n=le(t),r=n.queries.get(e);if(r)for(let i of r.Sa)i.onError(a);n.queries.delete(e)}function F1(t){t.Ca.forEach((e=>{e.next()}))}var a1,uE;(uE=a1||(a1={})).Ma="default",uE.Cache="cache";var Uc=class{constructor(e,a,n){this.query=e,this.xa=a,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=n||{}}Fa(e){if(!this.options.includeMetadataChanges){let n=[];for(let r of e.docChanges)r.type!==3&&n.push(r);e=new hl(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let a=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),a=!0):this.La(e,this.onlineState)&&(this.ka(e),a=!0),this.Na=e,a}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let a=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),a=!0),a}La(e,a){if(!e.fromCache||!this.Da())return!0;let n=a!=="Offline";return(!this.options.qa||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||a==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;let a=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!a)&&this.options.includeMetadataChanges===!0}ka(e){e=hl.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==a1.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Up=class{constructor(e){this.key=e}},Fp=class{constructor(e){this.key=e}},n1=class{constructor(e,a){this.query=e,this.Ya=a,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=Ie(),this.mutatedKeys=Ie(),this.eu=YE(e),this.tu=new Vp(this.eu)}get nu(){return this.Ya}ru(e,a){let n=a?a.iu:new Bp,r=a?a.tu:this.tu,i=a?a.mutatedKeys:this.mutatedKeys,s=r,l=!1,u=this.query.limitType==="F"&&r.size===this.query.limit?r.last():null,c=this.query.limitType==="L"&&r.size===this.query.limit?r.first():null;if(e.inorderTraversal(((f,m)=>{let p=r.get(f),g=Zp(this.query,m)?m:null,A=!!p&&this.mutatedKeys.has(p.key),k=!!g&&(g.hasLocalMutations||this.mutatedKeys.has(g.key)&&g.hasCommittedMutations),T=!1;p&&g?p.data.isEqual(g.data)?A!==k&&(n.track({type:3,doc:g}),T=!0):this.su(p,g)||(n.track({type:2,doc:g}),T=!0,(u&&this.eu(g,u)>0||c&&this.eu(g,c)<0)&&(l=!0)):!p&&g?(n.track({type:0,doc:g}),T=!0):p&&!g&&(n.track({type:1,doc:p}),T=!0,(u||c)&&(l=!0)),T&&(g?(s=s.add(g),i=k?i.add(f):i.delete(f)):(s=s.delete(f),i=i.delete(f)))})),this.query.limit!==null)for(;s.size>this.query.limit;){let f=this.query.limitType==="F"?s.last():s.first();s=s.delete(f.key),i=i.delete(f.key),n.track({type:1,doc:f})}return{tu:s,iu:n,Cs:l,mutatedKeys:i}}su(e,a){return e.hasLocalMutations&&a.hasCommittedMutations&&!a.hasLocalMutations}applyChanges(e,a,n,r){let i=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;let s=e.iu.ya();s.sort(((f,m)=>(function(g,A){let k=T=>{switch(T){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ee(20277,{Rt:T})}};return k(g)-k(A)})(f.type,m.type)||this.eu(f.doc,m.doc))),this.ou(n),r=r??!1;let l=a&&!r?this._u():[],u=this.Xa.size===0&&this.current&&!r?1:0,c=u!==this.Za;return this.Za=u,s.length!==0||c?{snapshot:new hl(this.query,e.tu,i,s,e.mutatedKeys,u===0,c,!1,!!n&&n.resumeToken.approximateByteSize()>0),au:l}:{au:l}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new Bp,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach((a=>this.Ya=this.Ya.add(a))),e.modifiedDocuments.forEach((a=>{})),e.removedDocuments.forEach((a=>this.Ya=this.Ya.delete(a))),this.current=e.current)}_u(){if(!this.current)return[];let e=this.Xa;this.Xa=Ie(),this.tu.forEach((n=>{this.uu(n.key)&&(this.Xa=this.Xa.add(n.key))}));let a=[];return e.forEach((n=>{this.Xa.has(n)||a.push(new Fp(n))})),this.Xa.forEach((n=>{e.has(n)||a.push(new Up(n))})),a}cu(e){this.Ya=e.Qs,this.Xa=Ie();let a=this.ru(e.documents);return this.applyChanges(a,!0)}lu(){return hl.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}},z1="SyncEngine",r1=class{constructor(e,a,n){this.query=e,this.targetId=a,this.view=n}},i1=class{constructor(e){this.key=e,this.hu=!1}},s1=class{constructor(e,a,n,r,i,s){this.localStore=e,this.remoteStore=a,this.eventManager=n,this.sharedClientState=r,this.currentUser=i,this.maxConcurrentLimboResolutions=s,this.Pu={},this.Tu=new Sr((l=>QE(l)),Yp),this.Iu=new Map,this.Eu=new Set,this.du=new rt(te.comparator),this.Au=new Map,this.Ru=new Vc,this.Vu={},this.mu=new Map,this.fu=Oc.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}};async function u3(t,e,a=!0){let n=DA(t),r,i=n.Tu.get(e);return i?(n.sharedClientState.addLocalQueryTarget(i.targetId),r=i.view.lu()):r=await TA(n,e,a,!0),r}async function c3(t,e){let a=DA(t);await TA(a,e,!0,!1)}async function TA(t,e,a,n){let r=await W4(t.localStore,Mn(e)),i=r.targetId,s=t.sharedClientState.addLocalQueryTarget(i,a),l;return n&&(l=await d3(t,e,i,s==="current",r.resumeToken)),t.isPrimaryClient&&a&&bA(t.remoteStore,r),l}async function d3(t,e,a,n,r){t.pu=(m,p,g)=>(async function(k,T,x,y){let S=T.view.ru(x);S.Cs&&(S=await rE(k.localStore,T.query,!1).then((({documents:b})=>T.view.ru(b,S))));let L=y&&y.targetChanges.get(T.targetId),M=y&&y.targetMismatches.get(T.targetId)!=null,z=T.view.applyChanges(S,k.isPrimaryClient,L,M);return dE(k,T.targetId,z.au),z.snapshot})(t,m,p,g);let i=await rE(t.localStore,e,!0),s=new n1(e,i.Qs),l=s.ru(i.documents),u=Nc.createSynthesizedTargetChangeForCurrentChange(a,n&&t.onlineState!=="Offline",r),c=s.applyChanges(l,t.isPrimaryClient,u);dE(t,a,c.au);let f=new r1(e,a,s);return t.Tu.set(e,f),t.Iu.has(a)?t.Iu.get(a).push(e):t.Iu.set(a,[e]),c.snapshot}async function f3(t,e,a){let n=le(t),r=n.Tu.get(e),i=n.Iu.get(r.targetId);if(i.length>1)return n.Iu.set(r.targetId,i.filter((s=>!Yp(s,e)))),void n.Tu.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(r.targetId),n.sharedClientState.isActiveQueryTarget(r.targetId)||await F0(n.localStore,r.targetId,!1).then((()=>{n.sharedClientState.clearQueryState(r.targetId),a&&P1(n.remoteStore,r.targetId),o1(n,r.targetId)})).catch(xl)):(o1(n,r.targetId),await F0(n.localStore,r.targetId,!0))}async function h3(t,e){let a=le(t),n=a.Tu.get(e),r=a.Iu.get(n.targetId);a.isPrimaryClient&&r.length===1&&(a.sharedClientState.removeLocalQueryTarget(n.targetId),P1(a.remoteStore,n.targetId))}async function p3(t,e,a){let n=b3(t);try{let r=await(function(s,l){let u=le(s),c=vt.now(),f=l.reduce(((g,A)=>g.add(A.key)),Ie()),m,p;return u.persistence.runTransaction("Locally write mutations","readwrite",(g=>{let A=_r(),k=Ie();return u.Ns.getEntries(g,f).next((T=>{A=T,A.forEach(((x,y)=>{y.isValidDocument()||(k=k.add(x))}))})).next((()=>u.localDocuments.getOverlayedDocuments(g,A))).next((T=>{m=T;let x=[];for(let y of l){let S=I4(y,m.get(y.key).overlayedDocument);S!=null&&x.push(new Bn(y.key,S,HE(S.value.mapValue),Ya.exists(!0)))}return u.mutationQueue.addMutationBatch(g,c,x,l)})).next((T=>{p=T;let x=T.applyToLocalDocumentSet(m,k);return u.documentOverlayCache.saveOverlays(g,T.batchId,x)}))})).then((()=>({batchId:p.batchId,changes:JE(m)})))})(n.localStore,e);n.sharedClientState.addPendingMutation(r.batchId),(function(s,l,u){let c=s.Vu[s.currentUser.toKey()];c||(c=new rt(ve)),c=c.insert(l,u),s.Vu[s.currentUser.toKey()]=c})(n,r.batchId,a),await Wc(n,r.changes),await em(n.remoteStore)}catch(r){let i=V1(r,"Failed to persist write");a.reject(i)}}async function EA(t,e){let a=le(t);try{let n=await G4(a.localStore,e);e.targetChanges.forEach(((r,i)=>{let s=a.Au.get(i);s&&(_e(r.addedDocuments.size+r.modifiedDocuments.size+r.removedDocuments.size<=1,22616),r.addedDocuments.size>0?s.hu=!0:r.modifiedDocuments.size>0?_e(s.hu,14607):r.removedDocuments.size>0&&(_e(s.hu,42227),s.hu=!1))})),await Wc(a,n,e)}catch(n){await xl(n)}}function cE(t,e,a){let n=le(t);if(n.isPrimaryClient&&a===0||!n.isPrimaryClient&&a===1){let r=[];n.Tu.forEach(((i,s)=>{let l=s.view.va(e);l.snapshot&&r.push(l.snapshot)})),(function(s,l){let u=le(s);u.onlineState=l;let c=!1;u.queries.forEach(((f,m)=>{for(let p of m.Sa)p.va(l)&&(c=!0)})),c&&F1(u)})(n.eventManager,e),r.length&&n.Pu.H_(r),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function m3(t,e,a){let n=le(t);n.sharedClientState.updateQueryState(e,"rejected",a);let r=n.Au.get(e),i=r&&r.key;if(i){let s=new rt(te.comparator);s=s.insert(i,Da.newNoDocument(i,oe.min()));let l=Ie().add(i),u=new _p(oe.min(),new Map,new rt(ve),s,l);await EA(n,u),n.du=n.du.remove(i),n.Au.delete(e),q1(n)}else await F0(n.localStore,e,!1).then((()=>o1(n,e,a))).catch(xl)}async function g3(t,e){let a=le(t),n=e.batch.batchId;try{let r=await H4(a.localStore,e);kA(a,n,null),AA(a,n),a.sharedClientState.updateMutationState(n,"acknowledged"),await Wc(a,r)}catch(r){await xl(r)}}async function y3(t,e,a){let n=le(t);try{let r=await(function(s,l){let u=le(s);return u.persistence.runTransaction("Reject batch","readwrite-primary",(c=>{let f;return u.mutationQueue.lookupMutationBatch(c,l).next((m=>(_e(m!==null,37113),f=m.keys(),u.mutationQueue.removeMutationBatch(c,m)))).next((()=>u.mutationQueue.performConsistencyCheck(c))).next((()=>u.documentOverlayCache.removeOverlaysForBatchId(c,f,l))).next((()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(c,f))).next((()=>u.localDocuments.getDocuments(c,f)))}))})(n.localStore,e);kA(n,e,a),AA(n,e),n.sharedClientState.updateMutationState(e,"rejected",a),await Wc(n,r)}catch(r){await xl(r)}}function AA(t,e){(t.mu.get(e)||[]).forEach((a=>{a.resolve()})),t.mu.delete(e)}function kA(t,e,a){let n=le(t),r=n.Vu[n.currentUser.toKey()];if(r){let i=r.get(e);i&&(a?i.reject(a):i.resolve(),r=r.remove(e)),n.Vu[n.currentUser.toKey()]=r}}function o1(t,e,a=null){t.sharedClientState.removeLocalQueryTarget(e);for(let n of t.Iu.get(e))t.Tu.delete(n),a&&t.Pu.yu(n,a);t.Iu.delete(e),t.isPrimaryClient&&t.Ru.jr(e).forEach((n=>{t.Ru.containsKey(n)||RA(t,n)}))}function RA(t,e){t.Eu.delete(e.path.canonicalString());let a=t.du.get(e);a!==null&&(P1(t.remoteStore,a),t.du=t.du.remove(e),t.Au.delete(a),q1(t))}function dE(t,e,a){for(let n of a)n instanceof Up?(t.Ru.addReference(n.key,e),v3(t,n)):n instanceof Fp?(Z(z1,"Document no longer in limbo: "+n.key),t.Ru.removeReference(n.key,e),t.Ru.containsKey(n.key)||RA(t,n.key)):ee(19791,{wu:n})}function v3(t,e){let a=e.key,n=a.path.canonicalString();t.du.get(a)||t.Eu.has(n)||(Z(z1,"New document in limbo: "+a),t.Eu.add(n),q1(t))}function q1(t){for(;t.Eu.size>0&&t.du.size<t.maxConcurrentLimboResolutions;){let e=t.Eu.values().next().value;t.Eu.delete(e);let a=new te(Ke.fromString(e)),n=t.fu.next();t.Au.set(n,new i1(a)),t.du=t.du.insert(a,n),bA(t.remoteStore,new Mc(Mn(Qp(a.path)),n,"TargetPurposeLimboResolution",nl.ce))}}async function Wc(t,e,a){let n=le(t),r=[],i=[],s=[];n.Tu.isEmpty()||(n.Tu.forEach(((l,u)=>{s.push(n.pu(u,e,a).then((c=>{if((c||a)&&n.isPrimaryClient){let f=c?!c.fromCache:a?.targetChanges.get(u.targetId)?.current;n.sharedClientState.updateQueryState(u.targetId,f?"current":"not-current")}if(c){r.push(c);let f=O0.As(u.targetId,c);i.push(f)}})))})),await Promise.all(s),n.Pu.H_(r),await(async function(u,c){let f=le(u);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",(m=>H.forEach(c,(p=>H.forEach(p.Es,(g=>f.persistence.referenceDelegate.addReference(m,p.targetId,g))).next((()=>H.forEach(p.ds,(g=>f.persistence.referenceDelegate.removeReference(m,p.targetId,g)))))))))}catch(m){if(!bl(m))throw m;Z(D1,"Failed to update sequence numbers: "+m)}for(let m of c){let p=m.targetId;if(!m.fromCache){let g=f.Ms.get(p),A=g.snapshotVersion,k=g.withLastLimboFreeSnapshotVersion(A);f.Ms=f.Ms.insert(p,k)}}})(n.localStore,i))}async function I3(t,e){let a=le(t);if(!a.currentUser.isEqual(e)){Z(z1,"User change. New user:",e.toKey());let n=await IA(a.localStore,e);a.currentUser=e,(function(i,s){i.mu.forEach((l=>{l.forEach((u=>{u.reject(new Y(F.CANCELLED,s))}))})),i.mu.clear()})(a,"'waitForPendingWrites' promise is rejected due to a user change."),a.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await Wc(a,n.Ls)}}function x3(t,e){let a=le(t),n=a.Au.get(e);if(n&&n.hu)return Ie().add(n.key);{let r=Ie(),i=a.Iu.get(e);if(!i)return r;for(let s of i){let l=a.Tu.get(s);r=r.unionWith(l.view.nu)}return r}}function DA(t){let e=le(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=EA.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=x3.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=m3.bind(null,e),e.Pu.H_=o3.bind(null,e.eventManager),e.Pu.yu=l3.bind(null,e.eventManager),e}function b3(t){let e=le(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=g3.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=y3.bind(null,e),e}var pl=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Jp(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,a){return null}Mu(e,a){return null}vu(e){return q4(this.persistence,new B0,e.initialUser,this.serializer)}Cu(e){return new Rp(M0.mi,this.serializer)}Du(e){return new z0}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};pl.provider={build:()=>new pl};var l1=class extends pl{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,a){_e(this.persistence.referenceDelegate instanceof Dp,46915);let n=this.persistence.referenceDelegate.garbageCollector;return new w0(n,e.asyncQueue,a)}Cu(e){let a=this.cacheSizeBytes!==void 0?Qa.withCacheSize(this.cacheSizeBytes):Qa.DEFAULT;return new Rp((n=>Dp.mi(n,a)),this.serializer)}};var Fc=class{async initialize(e,a){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(a),this.remoteStore=this.createRemoteStore(a),this.eventManager=this.createEventManager(a),this.syncEngine=this.createSyncEngine(a,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>cE(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=I3.bind(null,this.syncEngine),await s3(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new t1})()}createDatastore(e){let a=Jp(e.databaseInfo.databaseId),n=(function(i){return new K0(i)})(e.databaseInfo);return(function(i,s,l,u){return new Y0(i,s,l,u)})(e.authCredentials,e.appCheckCredentials,n,a)}createRemoteStore(e){return(function(n,r,i,s,l){return new J0(n,r,i,s,l)})(this.localStore,this.datastore,e.asyncQueue,(a=>cE(this.syncEngine,a,0)),(function(){return Np.v()?new Np:new q0})())}createSyncEngine(e,a){return(function(r,i,s,l,u,c,f){let m=new s1(r,i,s,l,u,c);return f&&(m.gu=!0),m})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,a)}async terminate(){await(async function(a){let n=le(a);Z(Rs,"RemoteStore shutting down."),n.Ea.add(5),await Kc(n),n.Aa.shutdown(),n.Ra.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};Fc.provider={build:()=>new Fc};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zc=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):xr("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,a){setTimeout((()=>{this.muted||e(a)}),0)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var u1=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new Y(F.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let a=await(async function(r,i){let s=le(r),l={documents:i.map((m=>Ap(s.serializer,m)))},u=await s.Ho("BatchGetDocuments",s.serializer.databaseId,Ke.emptyPath(),l,i.length),c=new Map;u.forEach((m=>{let p=E4(s.serializer,m);c.set(p.key.toString(),p)}));let f=[];return i.forEach((m=>{let p=c.get(m.toString());_e(!!p,55234,{key:m}),f.push(p)})),f})(this.datastore,e);return a.forEach((n=>this.recordVersion(n))),a}set(e,a){this.write(a.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,a){try{this.write(a.toMutation(e,this.preconditionForUpdate(e)))}catch(n){this.lastTransactionError=n}this.writtenDocs.add(e.toString())}delete(e){this.write(new Pc(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach((a=>{e.delete(a.key.toString())})),e.forEach(((a,n)=>{let r=te.fromPath(n);this.mutations.push(new Sp(r,this.precondition(r)))})),await(async function(n,r){let i=le(n),s={writes:r.map((l=>hA(i.serializer,l)))};await i.Go("Commit",i.serializer.databaseId,Ke.emptyPath(),s)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let a;if(e.isFoundDocument())a=e.version;else{if(!e.isNoDocument())throw ee(50498,{Gu:e.constructor.name});a=oe.min()}let n=this.readVersions.get(e.key.toString());if(n){if(!a.isEqual(n))throw new Y(F.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),a)}precondition(e){let a=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&a?a.isEqual(oe.min())?Ya.exists(!1):Ya.updateTime(a):Ya.none()}preconditionForUpdate(e){let a=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&a){if(a.isEqual(oe.min()))throw new Y(F.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return Ya.updateTime(a)}return Ya.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var c1=class{constructor(e,a,n,r,i){this.asyncQueue=e,this.datastore=a,this.options=n,this.updateFunction=r,this.deferred=i,this.zu=n.maxAttempts,this.M_=new Bc(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_((async()=>{let e=new u1(this.datastore),a=this.Hu(e);a&&a.then((n=>{this.asyncQueue.enqueueAndForget((()=>e.commit().then((()=>{this.deferred.resolve(n)})).catch((r=>{this.Yu(r)}))))})).catch((n=>{this.Yu(n)}))}))}Hu(e){try{let a=this.updateFunction(e);return!jc(a)&&a.catch&&a.then?a:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(a){return this.deferred.reject(a),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget((()=>(this.Ju(),Promise.resolve())))):this.deferred.reject(e)}Zu(e){if(e?.name==="FirebaseError"){let a=e.code;return a==="aborted"||a==="failed-precondition"||a==="already-exists"||!oA(a)}return!1}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ki="FirestoreClient",d1=class{constructor(e,a,n,r,i){this.authCredentials=e,this.appCheckCredentials=a,this.asyncQueue=n,this.databaseInfo=r,this.user=Yt.UNAUTHENTICATED,this.clientId=Ec.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(n,(async s=>{Z(ki,"Received user=",s.uid),await this.authCredentialListener(s),this.user=s})),this.appCheckCredentials.start(n,(s=>(Z(ki,"Received new app check token=",s),this.appCheckCredentialListener(s,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new Ja;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(a){let n=V1(a,"Failed to shutdown persistence");e.reject(n)}})),e.promise}};async function OI(t,e){t.asyncQueue.verifyOperationInProgress(),Z(ki,"Initializing OfflineComponentProvider");let a=t.configuration;await e.initialize(a);let n=a.initialUser;t.setCredentialChangeListener((async r=>{n.isEqual(r)||(await IA(e.localStore,r),n=r)})),e.persistence.setDatabaseDeletedListener((()=>t.terminate())),t._offlineComponents=e}async function fE(t,e){t.asyncQueue.verifyOperationInProgress();let a=await w3(t);Z(ki,"Initializing OnlineComponentProvider"),await e.initialize(a,t.configuration),t.setCredentialChangeListener((n=>oE(e.remoteStore,n))),t.setAppCheckTokenChangeListener(((n,r)=>oE(e.remoteStore,r))),t._onlineComponents=e}async function w3(t){if(!t._offlineComponents)if(t._uninitializedComponentsProvider){Z(ki,"Using user provided OfflineComponentProvider");try{await OI(t,t._uninitializedComponentsProvider._offline)}catch(e){let a=e;if(!(function(r){return r.name==="FirebaseError"?r.code===F.FAILED_PRECONDITION||r.code===F.UNIMPLEMENTED:!(typeof DOMException<"u"&&r instanceof DOMException)||r.code===22||r.code===20||r.code===11})(a))throw a;Tc("Error using user provided cache. Falling back to memory cache: "+a),await OI(t,new pl)}}else Z(ki,"Using default OfflineComponentProvider"),await OI(t,new l1(void 0));return t._offlineComponents}async function H1(t){return t._onlineComponents||(t._uninitializedComponentsProvider?(Z(ki,"Using user provided OnlineComponentProvider"),await fE(t,t._uninitializedComponentsProvider._online)):(Z(ki,"Using default OnlineComponentProvider"),await fE(t,new Fc))),t._onlineComponents}function S3(t){return H1(t).then((e=>e.syncEngine))}function _3(t){return H1(t).then((e=>e.datastore))}async function zp(t){let e=await H1(t),a=e.eventManager;return a.onListen=u3.bind(null,e.syncEngine),a.onUnlisten=f3.bind(null,e.syncEngine),a.onFirstRemoteStoreListen=c3.bind(null,e.syncEngine),a.onLastRemoteStoreUnlisten=h3.bind(null,e.syncEngine),a}function C3(t,e,a={}){let n=new Ja;return t.asyncQueue.enqueueAndForget((async()=>(function(i,s,l,u,c){let f=new zc({next:p=>{f.Nu(),s.enqueueAndForget((()=>U1(i,m)));let g=p.docs.has(l);!g&&p.fromCache?c.reject(new Y(F.UNAVAILABLE,"Failed to get document because the client is offline.")):g&&p.fromCache&&u&&u.source==="server"?c.reject(new Y(F.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):c.resolve(p)},error:p=>c.reject(p)}),m=new Uc(Qp(l.path),f,{includeMetadataChanges:!0,qa:!0});return B1(i,m)})(await zp(t),t.asyncQueue,e,a,n))),n.promise}function L3(t,e,a={}){let n=new Ja;return t.asyncQueue.enqueueAndForget((async()=>(function(i,s,l,u,c){let f=new zc({next:p=>{f.Nu(),s.enqueueAndForget((()=>U1(i,m))),p.fromCache&&u.source==="server"?c.reject(new Y(F.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):c.resolve(p)},error:p=>c.reject(p)}),m=new Uc(l,f,{includeMetadataChanges:!0,qa:!0});return B1(i,m)})(await zp(t),t.asyncQueue,e,a,n))),n.promise}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function PA(t){let e={};return t.timeoutSeconds!==void 0&&(e.timeoutSeconds=t.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hE=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var T3="firestore.googleapis.com",pE=!0,qp=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new Y(F.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=T3,this.ssl=pE}else this.host=e.host,this.ssl=e.ssl??pE;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=yA;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<vA)throw new Y(F.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}OO("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=PA(e.experimentalLongPollingOptions??{}),(function(n){if(n.timeoutSeconds!==void 0){if(isNaN(n.timeoutSeconds))throw new Y(F.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (must not be NaN)`);if(n.timeoutSeconds<5)throw new Y(F.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (minimum allowed value is 5)`);if(n.timeoutSeconds>30)throw new Y(F.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(n,r){return n.timeoutSeconds===r.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},qc=class{constructor(e,a,n,r){this._authCredentials=e,this._appCheckCredentials=a,this._databaseId=n,this._app=r,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new qp({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new Y(F.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new Y(F.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new qp(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(n){if(!n)return new BI;switch(n.type){case"firstParty":return new zI(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new Y(F.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(a){let n=hE.get(a);n&&(Z("ComponentProvider","Removing Datastore"),hE.delete(a),n.terminate())})(this),Promise.resolve()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hc=class t{constructor(e,a,n){this.converter=a,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new t(this.firestore,e,this._query)}},Nt=class t{constructor(e,a,n){this.converter=a,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new _i(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new t(this.firestore,e,this._key)}toJSON(){return{type:t._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,a,n){if(Gc(a,t._jsonSchema))return new t(e,n||null,new te(Ke.fromString(a.referencePath)))}};Nt._jsonSchemaVersion="firestore/documentReference/1.0",Nt._jsonSchema={type:yt("string",Nt._jsonSchemaVersion),referencePath:yt("string")};var _i=class t extends Hc{constructor(e,a,n){super(e,a,Qp(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Nt(this.firestore,null,new te(e))}withConverter(e){return new t(this.firestore,e,this._path)}};function tm(t,e,...a){if(t=Je(t),IE("collection","path",e),t instanceof qc){let n=Ke.fromString(e,...a);return NT(n),new _i(t,null,n)}{if(!(t instanceof Nt||t instanceof _i))throw new Y(F.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=t._path.child(Ke.fromString(e,...a));return NT(n),new _i(t.firestore,null,n)}}function Un(t,e,...a){if(t=Je(t),arguments.length===1&&(e=Ec.newId()),IE("doc","path",e),t instanceof qc){let n=Ke.fromString(e,...a);return PT(n),new Nt(t,null,new te(n))}{if(!(t instanceof Nt||t instanceof _i))throw new Y(F.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=t._path.child(Ke.fromString(e,...a));return PT(n),new Nt(t.firestore,t instanceof _i?t.converter:null,new te(n))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mE="AsyncQueue",Hp=class{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new Bc(this,"async_queue_retry"),this._c=()=>{let n=MI();n&&Z(mE,"Visibility state changed to "+n.visibilityState),this.M_.w_()},this.ac=e;let a=MI();a&&typeof a.addEventListener=="function"&&a.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;let a=MI();a&&typeof a.removeEventListener=="function"&&a.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise((()=>{}));let a=new Ja;return this.cc((()=>this.ec&&this.sc?Promise.resolve():(e().then(a.resolve,a.reject),a.promise))).then((()=>a.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Xu.push(e),this.lc())))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!bl(e))throw e;Z(mE,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_((()=>this.lc()))}}cc(e){let a=this.ac.then((()=>(this.rc=!0,e().catch((n=>{throw this.nc=n,this.rc=!1,xr("INTERNAL UNHANDLED ERROR: ",gE(n)),n})).then((n=>(this.rc=!1,n))))));return this.ac=a,a}enqueueAfterDelay(e,a,n){this.uc(),this.oc.indexOf(e)>-1&&(a=0);let r=$0.createAndSchedule(this,e,a,n,(i=>this.hc(i)));return this.tc.push(r),r}uc(){this.nc&&ee(47125,{Pc:gE(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(let a of this.tc)if(a.timerId===e)return!0;return!1}Ec(e){return this.Tc().then((()=>{this.tc.sort(((a,n)=>a.targetTimeMs-n.targetTimeMs));for(let a of this.tc)if(a.skipDelay(),e!=="all"&&a.timerId===e)break;return this.Tc()}))}dc(e){this.oc.push(e)}hc(e){let a=this.tc.indexOf(e);this.tc.splice(a,1)}};function gE(t){let e=t.message||"";return t.stack&&(e=t.stack.includes(t.message)?t.stack:t.message+`
`+t.stack),e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yE(t){return(function(a,n){if(typeof a!="object"||a===null)return!1;let r=a;for(let i of n)if(i in r&&typeof r[i]=="function")return!0;return!1})(t,["next","error","complete"])}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Cr=class extends qc{constructor(e,a,n,r){super(e,a,n,r),this.type="firestore",this._queue=new Hp,this._persistenceKey=r?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Hp(e),this._firestoreClient=void 0,await e}}};function NA(t,e,a){a||(a=xp);let n=ec(t,"firestore");if(n.isInitialized(a)){let r=n.getImmediate({identifier:a}),i=n.getOptions(a);if(En(i,e))return r;throw new Y(F.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new Y(F.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<vA)throw new Y(F.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&pi(e.host)&&Ch(e.host),n.initialize({options:e,instanceIdentifier:a})}function Xc(t){if(t._terminated)throw new Y(F.FAILED_PRECONDITION,"The client has already been terminated.");return t._firestoreClient||E3(t),t._firestoreClient}function E3(t){let e=t._freezeSettings(),a=(function(r,i,s,l){return new KI(r,i,s,l.host,l.ssl,l.experimentalForceLongPolling,l.experimentalAutoDetectLongPolling,PA(l.experimentalLongPollingOptions),l.useFetchStreams,l.isUsingEmulator)})(t._databaseId,t._app?.options.appId||"",t._persistenceKey,e);t._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(t._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),t._firestoreClient=new d1(t._authCredentials,t._appCheckCredentials,t._queue,a,t._componentsProvider&&(function(r){let i=r?._online.build();return{_offline:r?._offline.build(i),_online:i}})(t._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ir=class t{constructor(e){this._byteString=e}static fromBase64String(e){try{return new t(Zt.fromBase64String(e))}catch(a){throw new Y(F.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+a)}}static fromUint8Array(e){return new t(Zt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:t._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Gc(e,t._jsonSchema))return t.fromBase64String(e.bytes)}};Ir._jsonSchemaVersion="firestore/bytes/1.0",Ir._jsonSchema={type:yt("string",Ir._jsonSchemaVersion),bytes:yt("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ml=class{constructor(...e){for(let a=0;a<e.length;++a)if(e[a].length===0)throw new Y(F.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new ka(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gl=class{constructor(e){this._methodName=e}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ci=class t{constructor(e,a){if(!isFinite(e)||e<-90||e>90)throw new Y(F.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(a)||a<-180||a>180)throw new Y(F.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+a);this._lat=e,this._long=a}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return ve(this._lat,e._lat)||ve(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:t._jsonSchemaVersion}}static fromJSON(e){if(Gc(e,t._jsonSchema))return new t(e.latitude,e.longitude)}};Ci._jsonSchemaVersion="firestore/geoPoint/1.0",Ci._jsonSchema={type:yt("string",Ci._jsonSchemaVersion),latitude:yt("number"),longitude:yt("number")};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Li=class t{constructor(e){this._values=(e||[]).map((a=>a))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(n,r){if(n.length!==r.length)return!1;for(let i=0;i<n.length;++i)if(n[i]!==r[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:t._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Gc(e,t._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((a=>typeof a=="number")))return new t(e.vectorValues);throw new Y(F.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Li._jsonSchemaVersion="firestore/vectorValue/1.0",Li._jsonSchema={type:yt("string",Li._jsonSchemaVersion),vectorValues:yt("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var A3=/^__.*__$/,f1=class{constructor(e,a,n){this.data=e,this.fieldMask=a,this.fieldTransforms=n}toMutation(e,a){return this.fieldMask!==null?new Bn(e,this.data,this.fieldMask,a,this.fieldTransforms):new ks(e,this.data,a,this.fieldTransforms)}},Gp=class{constructor(e,a,n){this.data=e,this.fieldMask=a,this.fieldTransforms=n}toMutation(e,a){return new Bn(e,this.data,this.fieldMask,a,this.fieldTransforms)}};function MA(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ee(40011,{Ac:t})}}var h1=class t{constructor(e,a,n,r,i,s){this.settings=e,this.databaseId=a,this.serializer=n,this.ignoreUndefinedProperties=r,i===void 0&&this.Rc(),this.fieldTransforms=i||[],this.fieldMask=s||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new t({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){let a=this.path?.child(e),n=this.Vc({path:a,fc:!1});return n.gc(e),n}yc(e){let a=this.path?.child(e),n=this.Vc({path:a,fc:!1});return n.Rc(),n}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return Kp(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find((a=>e.isPrefixOf(a)))!==void 0||this.fieldTransforms.find((a=>e.isPrefixOf(a.field)))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(MA(this.Ac)&&A3.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}},p1=class{constructor(e,a,n){this.databaseId=e,this.ignoreUndefinedProperties=a,this.serializer=n||Jp(e)}Cc(e,a,n,r=!1){return new h1({Ac:e,methodName:a,Dc:n,path:ka.emptyPath(),fc:!1,bc:r},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function OA(t){let e=t._freezeSettings(),a=Jp(t._databaseId);return new p1(t._databaseId,!!e.ignoreUndefinedProperties,a)}function VA(t,e,a,n,r,i={}){let s=t.Cc(i.merge||i.mergeFields?2:0,e,a,r);G1("Data must be an object, but it was:",s,n);let l=BA(n,s),u,c;if(i.merge)u=new Za(s.fieldMask),c=s.fieldTransforms;else if(i.mergeFields){let f=[];for(let m of i.mergeFields){let p=g1(e,m,a);if(!s.contains(p))throw new Y(F.INVALID_ARGUMENT,`Field '${p}' is specified in your field mask but missing from your input data.`);FA(f,p)||f.push(p)}u=new Za(f),c=s.fieldTransforms.filter((m=>u.covers(m.field)))}else u=null,c=s.fieldTransforms;return new f1(new ha(l),u,c)}var jp=class t extends gl{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof t}};var m1=class t extends gl{_toFieldTransform(e){return new s0(e.path,new Ts)}isEqual(e){return e instanceof t}};function k3(t,e,a,n){let r=t.Cc(1,e,a);G1("Data must be an object, but it was:",r,n);let i=[],s=ha.empty();Ri(n,((u,c)=>{let f=j1(e,u,a);c=Je(c);let m=r.yc(f);if(c instanceof jp)i.push(f);else{let p=am(c,m);p!=null&&(i.push(f),s.set(f,p))}}));let l=new Za(i);return new Gp(s,l,r.fieldTransforms)}function R3(t,e,a,n,r,i){let s=t.Cc(1,e,a),l=[g1(e,n,a)],u=[r];if(i.length%2!=0)throw new Y(F.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let p=0;p<i.length;p+=2)l.push(g1(e,i[p])),u.push(i[p+1]);let c=[],f=ha.empty();for(let p=l.length-1;p>=0;--p)if(!FA(c,l[p])){let g=l[p],A=u[p];A=Je(A);let k=s.yc(g);if(A instanceof jp)c.push(g);else{let T=am(A,k);T!=null&&(c.push(g),f.set(g,T))}}let m=new Za(c);return new Gp(f,m,s.fieldTransforms)}function am(t,e){if(UA(t=Je(t)))return G1("Unsupported field value:",e,t),BA(t,e);if(t instanceof gl)return(function(n,r){if(!MA(r.Ac))throw r.Sc(`${n._methodName}() can only be used with update() and set()`);if(!r.path)throw r.Sc(`${n._methodName}() is not currently supported inside arrays`);let i=n._toFieldTransform(r);i&&r.fieldTransforms.push(i)})(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return(function(n,r){let i=[],s=0;for(let l of n){let u=am(l,r.wc(s));u==null&&(u={nullValue:"NULL_VALUE"}),i.push(u),s++}return{arrayValue:{values:i}}})(t,e)}return(function(n,r){if((n=Je(n))===null)return{nullValue:"NULL_VALUE"};if(typeof n=="number")return p4(r.serializer,n);if(typeof n=="boolean")return{booleanValue:n};if(typeof n=="string")return{stringValue:n};if(n instanceof Date){let i=vt.fromDate(n);return{timestampValue:Ep(r.serializer,i)}}if(n instanceof vt){let i=new vt(n.seconds,1e3*Math.floor(n.nanoseconds/1e3));return{timestampValue:Ep(r.serializer,i)}}if(n instanceof Ci)return{geoPointValue:{latitude:n.latitude,longitude:n.longitude}};if(n instanceof Ir)return{bytesValue:uA(r.serializer,n._byteString)};if(n instanceof Nt){let i=r.databaseId,s=n.firestore._databaseId;if(!s.isEqual(i))throw r.Sc(`Document reference is for database ${s.projectId}/${s.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:R1(n.firestore._databaseId||r.databaseId,n._key.path)}}if(n instanceof Li)return(function(s,l){return{mapValue:{fields:{[C1]:{stringValue:L1},[rl]:{arrayValue:{values:s.toArray().map((c=>{if(typeof c!="number")throw l.Sc("VectorValues must only contain numeric values.");return k1(l.serializer,c)}))}}}}}})(n,r);throw r.Sc(`Unsupported field value: ${w1(n)}`)})(t,e)}function BA(t,e){let a={};return ME(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Ri(t,((n,r)=>{let i=am(r,e.mc(n));i!=null&&(a[n]=i)})),{mapValue:{fields:a}}}function UA(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof vt||t instanceof Ci||t instanceof Ir||t instanceof Nt||t instanceof gl||t instanceof Li)}function G1(t,e,a){if(!UA(a)||!xE(a)){let n=w1(a);throw n==="an object"?e.Sc(t+" a custom object"):e.Sc(t+" "+n)}}function g1(t,e,a){if((e=Je(e))instanceof ml)return e._internalPath;if(typeof e=="string")return j1(t,e);throw Kp("Field path arguments must be of type string or ",t,!1,void 0,a)}var D3=new RegExp("[~\\*/\\[\\]]");function j1(t,e,a){if(e.search(D3)>=0)throw Kp(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,a);try{return new ml(...e.split("."))._internalPath}catch{throw Kp(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,a)}}function Kp(t,e,a,n,r){let i=n&&!n.isEmpty(),s=r!==void 0,l=`Function ${e}() called with invalid data`;a&&(l+=" (via `toFirestore()`)"),l+=". ";let u="";return(i||s)&&(u+=" (found",i&&(u+=` in field ${n}`),s&&(u+=` in document ${r}`),u+=")"),new Y(F.INVALID_ARGUMENT,l+t+u)}function FA(t,e){return t.some((a=>a.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yl=class{constructor(e,a,n,r,i){this._firestore=e,this._userDataWriter=a,this._key=n,this._document=r,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new Nt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new y1(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let a=this._document.data.field(zA("DocumentSnapshot.get",e));if(a!==null)return this._userDataWriter.convertValue(a)}}},y1=class extends yl{data(){return super.data()}};function zA(t,e){return typeof e=="string"?j1(t,e):e instanceof ml?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function P3(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new Y(F.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var Wp=class{convertValue(e,a="none"){switch(Ei(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Ye(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,a);case 5:return e.stringValue;case 6:return this.convertBytes(wr(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,a);case 11:return this.convertObject(e.mapValue,a);case 10:return this.convertVectorValue(e.mapValue);default:throw ee(62114,{value:e})}}convertObject(e,a){return this.convertObjectMap(e.fields,a)}convertObjectMap(e,a="none"){let n={};return Ri(e,((r,i)=>{n[r]=this.convertValue(i,a)})),n}convertVectorValue(e){let a=e.fields?.[rl].arrayValue?.values?.map((n=>Ye(n.doubleValue)));return new Li(a)}convertGeoPoint(e){return new Ci(Ye(e.latitude),Ye(e.longitude))}convertArray(e,a){return(e.values||[]).map((n=>this.convertValue(n,a)))}convertServerTimestamp(e,a){switch(a){case"previous":let n=Xp(e);return n==null?null:this.convertValue(n,a);case"estimate":return this.convertTimestamp(Rc(e));default:return null}}convertTimestamp(e){let a=br(e);return new vt(a.seconds,a.nanos)}convertDocumentKey(e,a){let n=Ke.fromString(e);_e(gA(n),9688,{name:e});let r=new bp(n.get(1),n.get(3)),i=new te(n.popFirst(5));return r.isEqual(a)||xr(`Document ${i} contains a document reference within a different database (${r.projectId}/${r.database}) which is not supported. It will be treated as a reference in the current database (${a.projectId}/${a.database}) instead.`),i}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qA(t,e,a){let n;return n=t?a&&(a.merge||a.mergeFields)?t.toFirestore(e,a):t.toFirestore(e):e,n}var v1=class extends Wp{constructor(e){super(),this.firestore=e}convertBytes(e){return new Ir(e)}convertReference(e){let a=this.convertDocumentKey(e,this.firestore._databaseId);return new Nt(this.firestore,null,a)}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Si=class{constructor(e,a){this.hasPendingWrites=e,this.fromCache=a}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Ti=class t extends yl{constructor(e,a,n,r,i,s){super(e,a,n,r,s),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let a=new tl(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(a,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,a={}){if(this._document){let n=this._document.data.field(zA("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,a.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new Y(F.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,a={};return a.type=t._jsonSchemaVersion,a.bundle="",a.bundleSource="DocumentSnapshot",a.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?a:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),a.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),a)}};Ti._jsonSchemaVersion="firestore/documentSnapshot/1.0",Ti._jsonSchema={type:yt("string",Ti._jsonSchemaVersion),bundleSource:yt("string","DocumentSnapshot"),bundleName:yt("string"),bundle:yt("string")};var tl=class extends Ti{data(e={}){return super.data(e)}},_s=class t{constructor(e,a,n,r){this._firestore=e,this._userDataWriter=a,this._snapshot=r,this.metadata=new Si(r.hasPendingWrites,r.fromCache),this.query=n}get docs(){let e=[];return this.forEach((a=>e.push(a))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,a){this._snapshot.docs.forEach((n=>{e.call(a,new tl(this._firestore,this._userDataWriter,n.key,n,new Si(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let a=!!e.includeMetadataChanges;if(a&&this._snapshot.excludesMetadataChanges)throw new Y(F.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===a||(this._cachedChanges=(function(r,i){if(r._snapshot.oldDocs.isEmpty()){let s=0;return r._snapshot.docChanges.map((l=>{let u=new tl(r._firestore,r._userDataWriter,l.doc.key,l.doc,new Si(r._snapshot.mutatedKeys.has(l.doc.key),r._snapshot.fromCache),r.query.converter);return l.doc,{type:"added",doc:u,oldIndex:-1,newIndex:s++}}))}{let s=r._snapshot.oldDocs;return r._snapshot.docChanges.filter((l=>i||l.type!==3)).map((l=>{let u=new tl(r._firestore,r._userDataWriter,l.doc.key,l.doc,new Si(r._snapshot.mutatedKeys.has(l.doc.key),r._snapshot.fromCache),r.query.converter),c=-1,f=-1;return l.type!==0&&(c=s.indexOf(l.doc.key),s=s.delete(l.doc.key)),l.type!==1&&(s=s.add(l.doc),f=s.indexOf(l.doc.key)),{type:N3(l.type),doc:u,oldIndex:c,newIndex:f}}))}})(this,a),this._cachedChangesIncludeMetadataChanges=a),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new Y(F.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=t._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Ec.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let a=[],n=[],r=[];return this.docs.forEach((i=>{i._document!==null&&(a.push(i._document),n.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),r.push(i.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function N3(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ee(61501,{type:t})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */_s._jsonSchemaVersion="firestore/querySnapshot/1.0",_s._jsonSchema={type:yt("string",_s._jsonSchemaVersion),bundleSource:yt("string","QuerySnapshot"),bundleName:yt("string"),bundle:yt("string")};var vl=class extends Wp{constructor(e){super(),this.firestore=e}convertBytes(e){return new Ir(e)}convertReference(e){let a=this.convertDocumentKey(e,this.firestore._databaseId);return new Nt(this.firestore,null,a)}};function Qc(t){t=Pn(t,Nt);let e=Pn(t.firestore,Cr);return C3(Xc(e),t._key,{source:"server"}).then((a=>jA(e,t,a)))}function HA(t){t=Pn(t,Hc);let e=Pn(t.firestore,Cr),a=Xc(e),n=new vl(e);return L3(a,t._query,{source:"server"}).then((r=>new _s(e,n,t,r)))}function GA(t,e,a){t=Pn(t,Nt);let n=Pn(t.firestore,Cr),r=qA(t.converter,e,a);return M3(n,[VA(OA(n),"setDoc",t._key,r,t.converter!==null,a).toMutation(t._key,Ya.none())])}function Sl(t,...e){t=Je(t);let a={includeMetadataChanges:!1,source:"default"},n=0;typeof e[n]!="object"||yE(e[n])||(a=e[n++]);let r={includeMetadataChanges:a.includeMetadataChanges,source:a.source};if(yE(e[n])){let u=e[n];e[n]=u.next?.bind(u),e[n+1]=u.error?.bind(u),e[n+2]=u.complete?.bind(u)}let i,s,l;if(t instanceof Nt)s=Pn(t.firestore,Cr),l=Qp(t._key.path),i={next:u=>{e[n]&&e[n](jA(s,t,u))},error:e[n+1],complete:e[n+2]};else{let u=Pn(t,Hc);s=Pn(u.firestore,Cr),l=u._query;let c=new vl(s);i={next:f=>{e[n]&&e[n](new _s(s,c,u,f))},error:e[n+1],complete:e[n+2]},P3(t._query)}return(function(c,f,m,p){let g=new zc(p),A=new Uc(f,g,m);return c.asyncQueue.enqueueAndForget((async()=>B1(await zp(c),A))),()=>{g.Nu(),c.asyncQueue.enqueueAndForget((async()=>U1(await zp(c),A)))}})(Xc(s),l,r,i)}function M3(t,e){return(function(n,r){let i=new Ja;return n.asyncQueue.enqueueAndForget((async()=>p3(await S3(n),r,i))),i.promise})(Xc(t),e)}function jA(t,e,a){let n=a.docs.get(e._key),r=new vl(t);return new Ti(t,r,e._key,n,new Si(a.hasPendingWrites,a.fromCache),e.converter)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var O3={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bc(t,e){if((t=Je(t)).firestore!==e)throw new Y(F.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var I1=class{constructor(e,a){this._firestore=e,this._transaction=a,this._dataReader=OA(e)}get(e){let a=bc(e,this._firestore),n=new v1(this._firestore);return this._transaction.lookup([a._key]).then((r=>{if(!r||r.length!==1)return ee(24041);let i=r[0];if(i.isFoundDocument())return new yl(this._firestore,n,i.key,i,a.converter);if(i.isNoDocument())return new yl(this._firestore,n,a._key,null,a.converter);throw ee(18433,{doc:i})}))}set(e,a,n){let r=bc(e,this._firestore),i=qA(r.converter,a,n),s=VA(this._dataReader,"Transaction.set",r._key,i,r.converter!==null,n);return this._transaction.set(r._key,s),this}update(e,a,n,...r){let i=bc(e,this._firestore),s;return s=typeof(a=Je(a))=="string"||a instanceof ml?R3(this._dataReader,"Transaction.update",i._key,a,n,r):k3(this._dataReader,"Transaction.update",i._key,a),this._transaction.update(i._key,s),this}delete(e){let a=bc(e,this._firestore);return this._transaction.delete(a._key),this}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var x1=class extends I1{constructor(e,a){super(e,a),this._firestore=e}get(e){let a=bc(e,this._firestore),n=new vl(this._firestore);return super.get(e).then((r=>new Ti(this._firestore,n,a._key,r._document,new Si(!1,!1),a.converter)))}};function K1(t,e,a){t=Pn(t,Cr);let n={...O3,...a};return(function(i){if(i.maxAttempts<1)throw new Y(F.INVALID_ARGUMENT,"Max attempts must be at least 1")})(n),(function(i,s,l){let u=new Ja;return i.asyncQueue.enqueueAndForget((async()=>{let c=await _3(i);new c1(i.asyncQueue,c,l,s,u).ju()})),u.promise})(Xc(t),(r=>e(new x1(t,r))),n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function KA(){return new m1("serverTimestamp")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */(function(e,a=!0){(function(r){Il=r})(vi),yi(new Xa("firestore",((n,{instanceIdentifier:r,options:i})=>{let s=n.getProvider("app").getImmediate(),l=new Cr(new UI(n.getProvider("auth-internal")),new qI(s,n.getProvider("app-check-internal")),(function(c,f){if(!Object.prototype.hasOwnProperty.apply(c.options,["projectId"]))throw new Y(F.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new bp(c.options.projectId,f)})(s,r),s);return i={useFetchStreams:a,...i},l._setSettings(i),l}),"PUBLIC").setMultipleInstances(!0)),ln(kT,RT,e),ln(kT,RT,"esm2020")})();var im=ze(ya(),1);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var nm=(...t)=>t.filter((e,a,n)=>!!e&&e.trim()!==""&&n.indexOf(e)===a).join(" ").trim();/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var WA=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var XA=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,a,n)=>n?n.toUpperCase():a.toLowerCase());/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var W1=t=>{let e=XA(t);return e.charAt(0).toUpperCase()+e.slice(1)};var Yc=ze(ya(),1);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var rm={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var QA=t=>{for(let e in t)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1};var _l=ze(ya(),1);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var V3=(0,_l.createContext)({});var YA=()=>(0,_l.useContext)(V3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ZA=(0,Yc.forwardRef)(({color:t,size:e,strokeWidth:a,absoluteStrokeWidth:n,className:r="",children:i,iconNode:s,...l},u)=>{let{size:c=24,strokeWidth:f=2,absoluteStrokeWidth:m=!1,color:p="currentColor",className:g=""}=YA()??{},A=n??m?Number(a??f)*24/Number(e??c):a??f;return(0,Yc.createElement)("svg",{ref:u,...rm,width:e??c??rm.width,height:e??c??rm.height,stroke:t??p,strokeWidth:A,className:nm("lucide",g,r),...!i&&!QA(l)&&{"aria-hidden":"true"},...l},[...s.map(([k,T])=>(0,Yc.createElement)(k,T)),...Array.isArray(i)?i:[i]])});/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var q=(t,e)=>{let a=(0,im.forwardRef)(({className:n,...r},i)=>(0,im.createElement)(ZA,{ref:i,iconNode:e,className:nm(`lucide-${WA(W1(t))}`,`lucide-${t}`,n),...r}));return a.displayName=W1(t),a};/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var B3=[["path",{d:"m7 7 10 10",key:"1fmybs"}],["path",{d:"M17 7v10H7",key:"6fjiku"}]],Zc=q("arrow-down-right",B3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var U3=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Jc=q("arrow-right",U3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var F3=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],$c=q("arrow-up-right",F3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var z3=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M6 12h.01M18 12h.01",key:"113zkx"}]],ed=q("banknote",z3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var q3=[["path",{d:"M10 10v4",key:"1mb2ec"}],["path",{d:"M14 10v4",key:"1nt88p"}],["path",{d:"M22 14v-4",key:"14q9d5"}],["path",{d:"M6 10v4",key:"1n77qd"}],["rect",{x:"2",y:"6",width:"16",height:"12",rx:"2",key:"13zb55"}]],td=q("battery-full",q3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var H3=[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",key:"1fyvmf"}]],ad=q("book-open",H3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var G3=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",key:"lc1i9w"}],["path",{d:"m7 16.5-4.74-2.85",key:"1o9zyk"}],["path",{d:"m7 16.5 5-3",key:"va8pkn"}],["path",{d:"M7 16.5v5.17",key:"jnp8gn"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",key:"8zsnat"}],["path",{d:"m17 16.5-5-3",key:"8arw3v"}],["path",{d:"m17 16.5 4.74-2.85",key:"8rfmw"}],["path",{d:"M17 16.5v5.17",key:"k6z78m"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",key:"1xygjf"}],["path",{d:"M12 8 7.26 5.15",key:"1vbdud"}],["path",{d:"m12 8 4.74-2.85",key:"3rx089"}],["path",{d:"M12 13.5V8",key:"1io7kd"}]],Lr=q("boxes",G3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var j3=[["path",{d:"M8 2v3",key:"1ioesn"}],["path",{d:"M16 2v3",key:"otl347"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M8 13h.01",key:"1sbv64"}],["path",{d:"M12 13h.01",key:"y0uutt"}],["path",{d:"M16 13h.01",key:"wip0gl"}],["path",{d:"M8 17h.01",key:"p3bg7i"}],["path",{d:"M12 17h.01",key:"p32p05"}],["path",{d:"M16 17h.01",key:"ql8jdd"}]],nd=q("calendar-days",j3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var K3=[["path",{d:"M12 16v5",key:"zza2cw"}],["path",{d:"M16 14.639V21",key:"1s85h0"}],["path",{d:"M20 10.656V21",key:"q45596"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15",key:"1fw8x9"}],["path",{d:"M4 18.463V21",key:"1otddq"}],["path",{d:"M8 14.656V21",key:"1t2idw"}]],rd=q("chart-no-axes-combined",K3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var W3=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],$a=q("check",W3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var X3=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Tr=q("chevron-down",X3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Q3=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],id=q("chevron-left",Q3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Y3=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],sd=q("chevron-right",Y3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Z3=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],od=q("chevron-up",Z3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var J3=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Di=q("circle-check",J3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $3=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"m9 14 2 2 4-4",key:"df797q"}]],Cl=q("clipboard-check",$3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var eV=[["path",{d:"M13.744 17.736a6 6 0 1 1-7.48-7.48",key:"bq4yh3"}],["path",{d:"M15 6h1v4",key:"11y1tn"}],["path",{d:"m6.134 14.768.866-.5 2 3.464",key:"17snzx"}],["circle",{cx:"16",cy:"8",r:"6",key:"14bfc9"}]],Ll=q("coins",eV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var tV=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5v14a9 3 0 0 0 18 0V5",key:"aqi0yr"}]],ld=q("cylinder",tV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var aV=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],ud=q("download",aV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var nV=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],Ps=q("eye-off",nV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var rV=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],cd=q("eye",rV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var iV=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]],dd=q("file-spreadsheet",iV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var sV=[["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"M3 12h18",key:"1i2n21"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}]],Pi=q("grid-2x2",sV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var oV=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],cn=q("heart",oV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var lV=[["path",{d:"M16 5h6",key:"1vod17"}],["path",{d:"M19 2v6",key:"4bpg5p"}],["path",{d:"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5",key:"1ue2ih"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}]],Tl=q("image-plus",lV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var uV=[["path",{d:"m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16",key:"9kzy35"}],["path",{d:"M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2",key:"1t0f0t"}],["circle",{cx:"13",cy:"7",r:"1",fill:"currentColor",key:"1obus6"}],["rect",{x:"8",y:"2",width:"14",height:"14",rx:"2",key:"1gvhby"}]],fd=q("images",uV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var cV=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]],hd=q("layout-grid",cV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var dV=[["circle",{cx:"12",cy:"16",r:"1",key:"1au0dj"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2",key:"6s8ecr"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3",key:"1pqi11"}]],pd=q("lock-keyhole",dV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var fV=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],Ns=q("log-out",fV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var hV=[["path",{d:"M5 12h14",key:"1ays0h"}]],Ms=q("minus",hV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var pV=[["path",{d:"M12 22v-9",key:"x3hkom"}],["path",{d:"M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z",key:"2ntwy6"}],["path",{d:"M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13",key:"1pmm1c"}],["path",{d:"M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z",key:"12ttoo"}]],Os=q("package-open",pV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var mV=[["path",{d:"M12 22V12",key:"d0xqtd"}],["path",{d:"m16.5 14.5 5 5",key:"ozpm51"}],["path",{d:"m16.5 19.5 5-5",key:"syf6b9"}],["path",{d:"M21 10.5V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l.13-.074",key:"isw6gs"}],["path",{d:"M3.29 7 12 12l8.71-5",key:"19ckod"}],["path",{d:"m7.5 4.27 8.997 5.148",key:"9yrvtv"}]],Vs=q("package-x",mV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var gV=[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]],Bs=q("package",gV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var yV=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]],Ni=q("pencil",yV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var vV=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],dn=q("plus",vV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var IV=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478",key:"1fwjs5"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134",key:"ehdyv1"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134",key:"1q22gi"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478",key:"r2q7qm"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],md=q("radio",IV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var xV=[["path",{d:"M13 16H8",key:"wsln4y"}],["path",{d:"M14 8H8",key:"1l3xfs"}],["path",{d:"M16 12H8",key:"1fr5h0"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z",key:"ycz6yz"}]],Us=q("receipt-text",xV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var bV=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],Mi=q("rotate-ccw-clock",bV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var wV=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Fs=q("rotate-ccw",wV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var SV=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]],gd=q("rotate-cw",SV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var _V=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M21 9H3",key:"1338ky"}],["path",{d:"M21 15H3",key:"9uk58r"}]],Oi=q("rows-3",_V);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var CV=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Vi=q("search",CV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var LV=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],yd=q("shield-check",LV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var TV=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],zs=q("sliders-horizontal",TV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var EV=[["path",{d:"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5",key:"slp6dd"}],["path",{d:"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244",key:"o0xfot"}],["path",{d:"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05",key:"wn3emo"}]],El=q("store",EV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var AV=[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]],vd=q("tag",AV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var kV=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],Id=q("trash-2",kV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var RV=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Fn=q("triangle-alert",RV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var DV=[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]],xd=q("upload",DV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var PV=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]],bd=q("wallet",PV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var NV=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],zn=q("x",NV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var MV=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]],wd=q("zoom-in",MV);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var OV="firebase",VV="12.6.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ln(OV,VV,"app");var qn,qs;function JA(){return typeof firebaseConfig<"u"&&!!firebaseConfig?.projectId&&!!firebaseConfig.apiKey&&!!firebaseConfig.appId&&!firebaseConfig.projectId.startsWith("YOUR_")}async function $A(){let t=jv(firebaseConfig);qn=NA(t,{ignoreUndefinedProperties:!0}),qs=LI(t),await wI(qs,vc)}function sm(){return _I(qs)}function Hn(t){let e=t?.code;return e==="permission-denied"?"Access denied. Check the account role and the Firestore rules for this project.":e==="unavailable"||e==="auth/network-request-failed"?"Connection lost. Reconnect to the internet and try again.":e==="resource-exhausted"?"Firebase quota reached. Check Usage in the Firebase console.":e==="auth/operation-not-allowed"?"Enable Email/Password sign-in in Firebase Authentication.":e==="auth/invalid-api-key"||e==="auth/configuration-not-found"?"Check your Firebase web configuration and Authentication settings.":e==="auth/too-many-requests"?"Too many attempts. Wait a moment before trying again.":e?.startsWith("auth/")?"Sign-in failed. Check the email and password for your invited account.":"Unable to load the store. Check your connection and Firebase setup."}hn();hn();var _t="Black / XBlack / Smug Pod Formula",tk=["Black Pod Formula","XBlack Pod Formula","Smug Pod Formula"],FV=new Set(tk.flatMap(t=>[Vt(t),Vt(t).replace(" pod formula","")]).concat(["x black","x black pod formula","black / xblack / smug",Vt(_t)]));function Gn(t,e){return e==="Pods"&&FV.has(Vt(t).replace(/^x-black\b/,"xblack"))}function um(t){return Gn(t.brand,t.category)?_t:t.brand}function Gs(t){let e=[...new Set(t.map(r=>r.unitPrice))],a=e.length===1?e[0]:null,n=a!=null?Ot(a):e.length>1?"Mixed prices":"No price set";return{common:a,label:n}}var zV=[["Blueberry","Blue Freeze"],["Yakult","Bacteria Monster"],["Matcha","Green Tokyo"],["Strawberry","Very Baguio","Strawberry Ice"],["Kool Aid","Rainbow Punch","Kool-Aid"],["Mango"],["Melon Ice Cream"],["Sea Salt Lemon"],["Pineapple Strawberry"],["Grapes","Trouble Purple","Grapes Ice"],["Watermelon","Red Pulp"],["Mixed Berries","Very More"],["Strawberry Banana","Very Money"],["Black Currant","Blackcurrant"],["Mint","Frest Menthol","Fresh Menthol"],["Banana"],["Bubblegum","Bubble Gum"],["Honey Peach"],["Lychee"]],qV=new Map(zV.flatMap(t=>t.map(e=>[Vt(e),t])));function kl(t){if(!Gn(t.brand,t.category))return null;let e=Vt(t.variant),a=Vt(t.name),n=qV.get(e||a);return n||[t.variant||t.name]}function Rl(t){let e=kl(t);return e?"menthol-"+encodeURIComponent(Vt(e[0])):null}function ak(t){return Gn(t.brand,t.category)?tk.join(" ")+" X-Black X Black Mentholated "+(kl(t)??[]).join(" "):""}function nk(t){let e=kl(t);return e?(Vt(t.brand).startsWith("black")?"XBlack X-Black X Black":"")+" Mentholated "+e.join(" "):""}function rk(t){let e=new Map;for(let a of t){if(a.pending)continue;let n=Rl(a)??a.id,r=e.get(n)??[];r.push(a),e.set(n,r)}return Array.from(e,([a,n])=>{let r=n[0],i=kl(r),{stock:s,minimum:l,...u}=r;if(!i)return u;let c=n.reduce((k,T)=>k+T.stock,0),f=Array.from(new Set(n.flatMap(k=>[k.name,k.variant]).filter(k=>k&&Vt(k)!==Vt(i[0])))),m=n.filter(k=>k.stock>0),p=(m.length?m:n).flatMap(k=>k.price!=null?[k.price]:[]),g=Math.max(...n.map(k=>k.minimum)),A=n.find(k=>k.linePhoto)?.linePhoto??"";return{...u,id:a,category:"Pods",brand:_t,name:i[0],variant:f.join(" \xB7 "),price:p.length?Math.min(...p):void 0,highPrice:p.length?Math.max(...p):void 0,linePhoto:A,photo:n.find(k=>k.photo&&k.stock>0)?.photo??n.find(k=>k.photo)?.photo??"",updated:Math.max(...n.map(k=>k.updated)),pending:n.some(k=>k.pending),sources:n.map(k=>k.id),status:Al(c,g)}})}Fi();var Er=class extends Error{},ik=()=>crypto.randomUUID();function Ce(t,e="Review the fields before saving."){if(!t)throw new Er(e)}function pa(t,e=0,a=999999){return Ce(Number.isSafeInteger(t)&&t>=e&&t<=a),t}function js(t,e=0){return pa(t,e,99999999)}function Jt(t,e=160,a=0){return Ce(typeof t=="string"&&t.trim().length>=a&&t.trim().length<=e),t.trim()}function dm(t){Ce(/^\d{4}-\d{2}-\d{2}$/.test(t)&&t>="2000-01-01"&&t<=tn()&&Number.isFinite(Date.parse(t))&&new Date(t).toISOString().slice(0,10)===t,"Check the sale date in Philippine time.")}function Dl(t){return typeof t=="string"&&/^[A-Za-z0-9:._-]{1,220}$/.test(t)&&!t.startsWith(".")}function ok(t){Ce(typeof t=="string"&&/^data:image\/(webp|jpeg);base64,[a-zA-Z0-9+/]+=*$/.test(t)&&t.length<=85e4,"Choose a smaller WebP or JPEG photo.")}var Y1=t=>JSON.parse(JSON.stringify(t)),Pl=t=>({stock:Un(t,"dispoPrivate","stock"),catalog:Un(t,"dispoCatalog","current"),event:e=>Un(t,"dispoEvents",e),photo:e=>Un(t,"dispoPhotos",e),receipt:e=>Un(t,"dispoReceipts",e)}),lk=t=>Vt(um(t)),Z1=(t,e)=>e.lines.find(a=>a.brand===lk(t))?.photo||"";function GV(t){let e=rk(t.rows.filter(n=>n.visible&&!n.pending).map(n=>{let{id:r,name:i,brand:s,variant:l,art:u,category:c,stock:f,minimum:m,updated:p,photo:g}=n;return{id:r,name:i,brand:s,variant:l,art:u,category:c,stock:f,minimum:m,updated:p,photo:g,linePhoto:Z1(n,t),price:n.unitPrice??void 0,status:Al(f,m),pending:!1}})),a=[...new Set(e.flatMap(n=>[n.photo,n.linePhoto]).filter(Boolean))];return Y1({items:e,photoKeys:a})}function uk(t,e,a){for(let i of a.rows)i.status=Al(i.stock,i.minimum),i.price=i.unitPrice??void 0;let n=Pl(e),r=GV(a);for(let i of[a,r])Ce(new TextEncoder().encode(JSON.stringify(i)).length<78e4,"Inventory has reached its size limit. Contact the site owner.");t.set(n.stock,Y1(a)),t.set(n.catalog,r)}function J1(t){Ce(t?.format==="dispo-bar-10"&&Array.isArray(t.stock?.rows)&&Array.isArray(t.photos)&&Array.isArray(t.events)&&Array.isArray(t.stock.lines),"Select a Dispo Bar private backup."),Ce(t.stock.rows.length>0&&t.events.length+t.photos.length<440,"Invalid backup size.");let e=new Set,a=new Set,n=new Set;for(let r of t.photos)Ce(Dl(r.id)&&!a.has(r.id)),a.add(r.id),ok(r.data);for(let r of t.stock.rows)Ce(Dl(r.id)&&!e.has(r.id)&&Hs.includes(r.category)&&typeof r.visible=="boolean"&&typeof r.pending=="boolean"&&(!r.photo||a.has(r.photo))),e.add(r.id),Jt(r.brand,70,1),Jt(r.name,80,1),Jt(r.variant,100),Jt(r.version,150,1),pa(r.stock),pa(r.minimum),r.cost!==null&&js(r.cost),r.unitPrice!==null&&pa(r.unitPrice);for(let r of t.stock.lines)Jt(r.brand,150,1),Ce(a.has(r.photo));for(let r of t.events){if(Ce(Dl(r.id)&&!n.has(r.id)&&(r.sale||r.expense||r.move)),n.add(r.id),r.sale){let i=r.sale;Ce(i.id===r.id&&e.has(i.product)&&Dl(i.receipt)&&fn.includes(i.tender)),js(i.price,1),pa(i.quantity,1),dm(i.day)}r.expense&&(Ce(r.expense.id===r.id),js(r.expense.amount,1),dm(r.expense.day))}return t}async function ck(t,e){J1(e);let a=Pl(t);await K1(t,async n=>{Ce(!(await n.get(a.stock)).exists(),"This project already has inventory. Import stopped to protect current data."),uk(n,t,e.stock);for(let r of e.photos)n.set(a.photo(r.id),{data:r.data});for(let r of e.events)n.set(a.event(r.id),r);for(let r of new Set(e.events.flatMap(i=>i.sale?[i.sale.receipt]:[])))n.set(a.receipt(r),{ids:e.events.filter(i=>i.sale?.receipt===r).map(i=>i.id)})})}async function dk(t,e,a){await GA(Un(t,"dispoAge",e),{adult:a,at:KA()})}function sk(t){return[t.brand,t.name,t.variant,t.category].map(Vt).join(`
`)}async function fk(t,e){let a=e,n=Pl(t),r=Date.now(),i=ik(),s="This entry changed. Check the latest stock before retrying.",l=a.kind==="costs"&&a.fillMissing?(await HA(tm(t,"dispoEvents"))).docs.filter(u=>{let c=u.data().sale;return c&&!c.voided&&c.cost===null&&a.targets.some(f=>c.product===f.id)}):[];return Ce(l.length<=400,"Set costs for fewer products at a time."),K1(t,async u=>{let c=(await u.get(n.stock)).data();Ce(c,"Import the private backup first.");let f=c.rows;function m(T,x){let y=f.find(S=>S.id===T);return Ce(y&&(!x||y.version===x),s),y}let p=T=>{T.updated=r,T.version=i},g=T=>u.set(n.event(T.id),Y1(T)),A=(T,x,y,S="",L=i)=>({id:L,product:T.id,label:en(T),action:x,delta:y,balance:T.stock,note:S,stamp:r});function k(T,x){return x&&(ok(x),u.set(n.photo(i),{data:x})),T&&u.delete(n.photo(T)),x?i:""}switch(a.kind){case"sale":{dm(a.day),Ce(fn.includes(a.tender)&&Dl(a.receipt)),Jt(a.note),Ce(a.lines.length>0&&a.lines.length<=40&&new Set(a.lines.map(y=>y.id)).size===a.lines.length,"Check each item and quantity.");let T=await u.get(n.receipt(a.receipt));if(T.exists()){let y=T.data().ids,S=await Promise.all(y.map(M=>u.get(n.event(M)))),L=y.length===a.lines.length&&a.lines.every(M=>S.some(z=>{let b=z.data()?.sale;return b&&!b.voided&&b.product===M.id&&b.quantity===M.quantity&&b.price===M.price&&b.tender===a.tender&&b.day===a.day&&b.note===a.note.trim()}));Ce(L,"This receipt was already used or reversed. Check Reports.");return}let x=[];for(let y of a.lines){let S=m(y.id,Jt(y.version,150,1));pa(y.quantity,1),js(y.price,1),Ce(!S.pending&&S.stock>=y.quantity,"Not enough stock. Check the latest count.");let L=a.receipt+":"+y.id;x.push(L),S.stock-=y.quantity,p(S);let M=A(S,"Sale",-y.quantity,Jt(a.note),L);g({id:L,move:M,sale:{id:L,receipt:a.receipt,product:S.id,label:M.label,quantity:y.quantity,price:y.price,cost:S.cost,day:a.day,tender:a.tender,note:M.note,stamp:r,revision:i,voided:null}})}u.set(n.receipt(a.receipt),{ids:x});break}case"expense":{dm(a.day),js(a.amount,1),Jt(a.label,160,1),Ce(fn.includes(a.tender)&&Dl(a.id));let T=await u.get(n.event(a.id));if(T.exists()){let x=T.data().expense;Ce(x&&!x.voided&&x.amount===a.amount&&x.label===a.label&&x.day===a.day&&x.tender===a.tender,s);return}g({id:a.id,expense:{id:a.id,label:a.label,amount:a.amount,tender:a.tender,day:a.day,stamp:r,voided:null}});return}case"voidExpense":{let T=(await u.get(n.event(a.id))).data();Ce(T?.expense&&!T.expense.voided,s),T.expense.voided=r,g(T);return}case"undo":case"saleInfo":{let T=(await u.get(n.event(a.id))).data(),x=T?.sale;if(Ce(x&&!x.voided&&x.revision===a.revision,s),x.revision=i,a.kind==="saleInfo"){a.cost!==null&&js(a.cost),Ce(fn.includes(a.tender)),x.cost=a.cost,x.tender=a.tender,g(T);return}let y=m(x.product);y.stock=pa(y.stock+x.quantity),p(y),x.voided=r,g(T),g({id:i,move:A(y,"Sale reversed",x.quantity,"Returned to stock")});break}case"costs":case"podPrice":{let T=a.kind==="podPrice",x=T?a.previous:a.targets;Ce(x.length>0&&new Set(x.map(M=>M.id)).size===x.length,s);let y=x.map(M=>m(M.id,Jt(M.version,150,1))),S=_t,L="";if(T){Ce(y.length===f.filter(M=>Gn(M.brand,M.category)).length&&y.every(M=>Gn(M.brand,M.category)),s),pa(a.unitPrice,1),L=Gs(y).label+" to "+Ot(a.unitPrice)+" each \xB7 "+y.length+" entries";for(let M of y)M.unitPrice=a.unitPrice,p(M)}else{js(a.cost);let M=await Promise.all(l.map(z=>u.get(z.ref)));for(let z of M){let b=z.data();b?.sale&&b.sale.cost===null&&!b.sale.voided&&y.some(v=>v.id===b.sale.product)&&(b.sale.cost=a.cost,b.sale.revision=i,g(b))}S=y.length===1?en(y[0]):y.length+" inventory entries",L=We(a.cost)+" per unit"+(a.fillMissing?" \xB7 Included uncosted sales":"");for(let z of y)z.cost=a.cost,z.version=i}g({id:i,move:{id:i,product:T?"pod-group":"unit-costs",label:S,action:T?"Group price":"Cost updated",balance:y.reduce((M,z)=>M+z.stock,0),delta:0,note:L,stamp:r}});break}case"line":{let T=Vt(a.brand);Ce(f.some(S=>lk(S)===T),s);let x=c.lines.find(S=>S.brand===T)?.photo||"";Ce(x===a.previous,s);let y=k(x,a.photo);c.lines=c.lines.filter(S=>S.brand!==T),y&&c.lines.push({brand:T,photo:y});break}case"move":case"count":{let T=m(a.id,Jt(a.version,150,1)),x=T.stock;a.kind==="count"?(T.stock=pa(a.quantity),T.pending=!1):(Ce(a.direction==="in"||a.direction==="out"),pa(a.quantity,1),T.stock=pa(x+(a.direction==="in"?1:-1)*a.quantity)),p(T),g({id:i,move:A(T,a.kind==="count"?"Stock count":"Stock "+a.direction,T.stock-x,Jt(a.note))});break}case"edit":case"add":{let T=a.kind==="edit"?m(a.id,Jt(a.version,150,1)):null;Ce(Hs.includes(a.category)&&typeof a.visible=="boolean"),pa(a.minimum);let x=Jt(a.brand,36,1),y=Jt(a.name,60,1),S=Jt(a.variant,55),L=a.category,M=Gn(x,L),z=M&&a.kind==="add"&&a.unitPrice==null?Gs(f.filter(E=>Gn(E.brand,E.category))).common??300:a.unitPrice;z!==null&&pa(z,M?1:0),M&&Ce(z!==null,"Enter a group price.");let b=T?.id??ik(),v=a.kind==="add"?pa(a.stock):T.stock,w={...T,id:b,brand:x,name:y,category:L,variant:S,art:a.art,stock:v,unitPrice:z,visible:a.visible,updated:r,status:Al(v,a.minimum),minimum:a.minimum,version:i,pending:T?.pending??!1,cost:T?.cost??null,photo:T?.photo||"",linePhoto:""};Ce(!f.some(E=>E.id!==b&&sk(E)===sk(w)),"This product already exists. Adjust its stock instead."),a.photo!==null&&(w.photo=k(w.photo,a.photo));let C=T&&T.unitPrice!==w.unitPrice?"Price changed from "+(T.unitPrice==null?"unset":Ot(T.unitPrice))+" to "+(w.unitPrice==null?"unset":Ot(w.unitPrice)):"";T?Object.assign(T,w):f.unshift(w),g({id:i,move:A(w,T?"Edited":"Opening stock",T?0:v,C)});break}default:throw new Er("Unknown operation.")}uk(u,t,c)})}async function hk(t,e){let a=Pl(t),n=await Qc(a.receipt(e.receipt));return n.exists()?(await Promise.all(n.data().ids.map(i=>Qc(a.event(i))))).map(i=>i.data()?.sale):[]}function pk(t,e,a,n,r){let i=Pl(t),s=new Map,l=!1,u=0,c=!1,f=!e,m,p,g=[],A=!1,k=!1;async function T(){if(l||!c||!f)return;let S=++u,L=e?m?.rows:p;if(!L){a(null);return}let M=b=>e?Z1(b,m):b.linePhoto,z=new Set(L.flatMap(b=>[b.photo,M(b)]).filter(Boolean));try{if(await Promise.all([...z].map(async w=>{if(s.has(w))return;let C=await Qc(i.photo(w));C.exists()&&s.set(w,C.data().data)})),l||u!==S)return;for(let w of s.keys())z.has(w)||s.delete(w);let b=L.map(w=>({...w,photo:s.get(w.photo)||"",linePhoto:s.get(M(w))||"",linePhotoKey:M(w)}));if(!e){a({sample:!1,items:b});return}let v=(w,C)=>C.stamp-w.stamp;a({items:b,sample:!1,now:Date.now(),history:g.flatMap(w=>w.move?[w.move]:[]).sort(v).slice(0,200),sales:g.flatMap(w=>w.sale?[w.sale]:[]).sort(v),expenses:g.flatMap(w=>w.expense?[w.expense]:[]).sort(v)})}catch(b){!l&&u===S&&n(b)}}let x=Sl(e?i.stock:i.catalog,{includeMetadataChanges:!0},S=>{A=S.metadata.fromCache,r(A||k),!(S.metadata.hasPendingWrites||A)&&(c=!0,e?m=S.data():p=S.data()?.items,T())},n),y=e?Sl(tm(t,"dispoEvents"),{includeMetadataChanges:!0},S=>{k=S.metadata.fromCache,r(A||k),!(S.metadata.hasPendingWrites||k)&&(f=!0,g=S.docs.map(L=>L.data()),T())},n):null;return()=>{l=!0,s.clear(),x(),y?.()}}var Ar=ze(ya(),1);var $=ze(ia(),1);function _d(){return(0,$.jsxs)("a",{className:"brand",href:"./","aria-label":"Dispo Bar catalog",children:[(0,$.jsx)("span",{className:"monogram","aria-hidden":"true"}),(0,$.jsxs)("span",{children:["Dispo ",(0,$.jsx)("span",{children:"Bar"})]})]})}function hm({active:t,guide:e,saved:a=0,navigate:n}){let[r,i]=(0,Ar.useState)(!1);function s(l,u){!n||l.ctrlKey||l.metaKey||l.shiftKey||(l.preventDefault(),n(u))}return(0,$.jsxs)("header",{className:"top",children:[(0,$.jsxs)("div",{className:"wrap bar",children:[(0,$.jsx)(_d,{}),(0,$.jsxs)("nav",{"aria-label":"Main",children:[(0,$.jsxs)("a",{href:"./",className:t==="shop"?"current":"",onClick:l=>s(l,!1),children:[(0,$.jsx)(hd,{size:18}),"Catalog"]}),(0,$.jsxs)("a",{href:"./#saved",className:t==="saved"?"current":"",onClick:l=>s(l,!0),children:[(0,$.jsx)(cn,{size:18}),"Saved",a>0&&(0,$.jsx)("b",{children:a})]}),e&&(0,$.jsxs)("button",{className:"guideLink",onClick:e,"aria-haspopup":"dialog",children:[(0,$.jsx)(ad,{size:18}),"How to buy"]})]}),(0,$.jsxs)("div",{className:"barRight",children:[(0,$.jsx)("button",{className:"icon signOut",onClick:()=>{sm()},title:"Sign out","aria-label":"Sign out",children:(0,$.jsx)(Ns,{size:18})}),(0,$.jsx)("button",{"aria-label":"18 and over. View health notice",className:"age",onClick:()=>i(!0),children:"18+"})]})]}),r&&(0,$.jsx)(Na,{title:"Adults only",onClose:()=>i(!1),children:(0,$.jsxs)("div",{className:"noticeText",children:[(0,$.jsx)(yd,{size:32}),(0,$.jsx)("h2",{children:"For ages 18 and over"}),(0,$.jsx)("p",{children:Cd}),(0,$.jsx)("p",{children:"Stock information only. This site does not take orders or payments."}),(0,$.jsx)("button",{className:"button primary",onClick:()=>i(!1),children:"Close"})]})})]})}var Cd="Government Warning: This product is harmful and contains nicotine which is a highly addictive substance. This is for use only by adults and is not recommended for use by nonsmokers.",$1="The sale or distribution of Vaporized Nicotine and Non-Nicotine Products to or by persons below eighteen (18) years of age is illegal. These products are harmful and contain nicotine which is a highly addictive substance. It is not recommended for use by nonsmokers.";function vk(){return(0,$.jsxs)("footer",{className:"wrap",children:[(0,$.jsx)("span",{className:"age",children:"18+"}),(0,$.jsx)("p",{children:$1})]})}function Na({title:t,onClose:e,children:a,wide:n=!1,busy:r=!1}){let i=(0,Ar.useRef)(null);return(0,Ar.useEffect)(()=>{let s=i.current,l=document.body.style.overflow;return s.showModal(),document.body.style.overflow="hidden",()=>{s.close(),document.body.style.overflow=l}},[]),(0,$.jsx)("dialog",{className:n?"wide":"",ref:i,"aria-label":t,onCancel:s=>{s.preventDefault(),r||e()},onClick:s=>{s.target===i.current&&!r&&e()},children:(0,$.jsxs)("div",{className:"inner",children:[(0,$.jsx)("button",{type:"button","aria-label":"Close",className:"icon close",disabled:r,onClick:e,children:(0,$.jsx)(zn,{size:21})}),a]})})}function zi({art:t,photo:e,small:a=!1}){let[n,r]=(0,Ar.useState)("");return(0,$.jsx)("div",{className:"art "+(a?"small":""),children:e&&n!==e?(0,$.jsx)("img",{alt:"",src:e,onError:()=>r(e)}):t<0?(0,$.jsx)(Bs,{strokeWidth:1.15,className:"artPlaceholder"}):(0,$.jsx)("span",{className:"thumb",style:{backgroundPosition:t%4*100/3+"% "+(t>=4?100:0)+"%"}})})}function Ld({value:t}){return(0,$.jsxs)("span",{className:"status "+(t==="In stock"?"green":t==="Low stock"?"amber":"red"),children:[(0,$.jsx)("i",{}),t]})}function pm({q:t,set:e,placeholder:a,hero:n=!1}){let r=(0,Ar.useRef)(null);return(0,Ar.useEffect)(()=>{function i(s){s.key==="/"&&!s.metaKey&&!s.ctrlKey&&!s.altKey&&!document.querySelector("dialog[open]")&&!(s.target instanceof HTMLInputElement||s.target instanceof HTMLTextAreaElement||s.target instanceof HTMLSelectElement)&&(s.preventDefault(),r.current?.focus())}return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},[]),(0,$.jsxs)("div",{className:"search "+(n?"heroSearch":""),children:[(0,$.jsx)(Vi,{size:n?22:19}),(0,$.jsx)("input",{type:"search",value:t,autoComplete:"off",ref:r,"aria-label":a,placeholder:a,onChange:i=>e(i.target.value)}),t?(0,$.jsx)("button",{className:"icon",onClick:()=>{e(""),r.current?.focus()},"aria-label":"Clear search",children:(0,$.jsx)(zn,{size:18})}):n?(0,$.jsx)("kbd",{children:"/"}):null]})}function $t({children:t,...e}){return(0,$.jsxs)("div",{className:"select",children:[(0,$.jsx)("select",{...e,children:t}),(0,$.jsx)(Tr,{size:17})]})}function kr({title:t,info:e,action:a,run:n,saved:r=!1}){return(0,$.jsxs)("div",{className:"empty",children:[r?(0,$.jsx)(cn,{}):(0,$.jsx)(Vi,{}),(0,$.jsx)("h2",{children:t}),(0,$.jsx)("p",{children:e}),(0,$.jsx)("button",{className:"button",onClick:n,children:a})]})}var Ct=ze(ya(),1);hn();var it=ze(ya(),1);hn();function tx(t,e){let a=e.filter(n=>n.receipt===t.receipt);return a.length?a.length===t.lines.length&&t.lines.every(n=>a.some(r=>r.voided==null&&r.product===n.id&&r.quantity===n.quantity&&r.price===n.price&&r.day===t.day&&r.tender===t.tender&&r.note===t.note.trim()))?"saved":"conflict":"missing"}async function Ik(t,e){let a=t?.kind==="sale"?t:null;try{return navigator.onLine?(await fk(qn,t),{ok:!0}):{ok:!1,error:"You are offline. Reconnect before saving."}}catch(n){if(n instanceof Er)return{ok:!1,error:n.message};if(a){e("Checking receipt\u2026");try{let r=tx(a,await hk(qn,a));if(r==="saved")return{ok:!0};if(r==="conflict")return{ok:!1,error:"This receipt was already used. Review Sales before retrying."}}catch{}}return{ok:!1,error:Hn(n)+(a?" Retry this receipt only.":""),reconnect:n.code==="permission-denied"}}}var ex=t=>"db:sale:v1:"+t;function mm(t,e){try{return e?sessionStorage.setItem(ex(t),JSON.stringify({at:Date.now(),sale:e})):sessionStorage.removeItem(ex(t)),!0}catch{return!1}}function xk(t){try{let{at:e,sale:a}=JSON.parse(sessionStorage.getItem(ex(t))||"{}");if(Number.isFinite(e)&&Math.abs(Date.now()-e)<864e5&&a?.kind==="sale"&&typeof a.receipt=="string"&&/^[a-f0-9-]{36}$/i.test(a.receipt)&&typeof a.note=="string"&&typeof a.day=="string"&&fn.includes(a.tender)&&Array.isArray(a.lines)&&a.lines.length>0&&a.lines.length<=40&&a.lines.every(n=>typeof n.id=="string"&&Number.isInteger(n.quantity)&&Number.isInteger(n.price)))return a}catch{}return mm(t,null),null}hn();var B=ze(ia(),1);function Nl({done:t}){let[e,a]=(0,it.useState)(!1),[n,r]=(0,it.useState)(""),[i,s]=(0,it.useState)(""),[l,u]=(0,it.useState)(!1),c=(0,it.useRef)(!1);async function f(m,p){if(!c.current){c.current=!0,a(!0),r(""),u(!1),s("Saving\u2026");try{let g=await Ik(m,s);g.ok?t(p):(r(g.error),u(!!g.reconnect))}catch{r("Connection interrupted. Check Reports or Inventory before retrying.")}finally{a(!1),c.current=!1}}}return{save:f,busy:e,error:n,fail:r,phase:i,reconnect:l}}async function bk(t){if(!t.type.startsWith("image/")||t.size>2e7)throw Error("Choose an image smaller than 20 MB.");let e=URL.createObjectURL(t);try{let a=new Image;a.src=e,await a.decode();let n=Math.min(1,1200/Math.max(a.naturalWidth,a.naturalHeight)),r=document.createElement("canvas");r.width=Math.max(1,Math.round(a.naturalWidth*n)),r.height=Math.max(1,Math.round(a.naturalHeight*n)),r.getContext("2d").drawImage(a,0,0,r.width,r.height);let i=r.toDataURL("image/webp",.88);if(i.startsWith("data:image/webp;")||(i=r.toDataURL("image/jpeg",.85)),i.length>85e4&&(i=r.toDataURL("image/jpeg",.68)),i.length>85e4)throw Error();return i}catch{throw Error("Unable to read this photo. Try a smaller JPG, PNG, or WebP.")}finally{URL.revokeObjectURL(e)}}function wk(t){let{items:e,close:a}=t,{save:n,busy:r,error:i}=Nl(t),{common:s,label:l}=Gs(e),[u,c]=(0,it.useState)(s==null?"":String(s)),f=Number(u),m=Number.isInteger(f)&&f>=1&&f<=999999,p=e.filter(A=>A.unitPrice!==f).length;function g(A){if(A.preventDefault(),!m||!p||r)return;let k=e.map(({id:T,version:x})=>({id:T,version:x}));n({kind:"podPrice",previous:k,unitPrice:f},"Group price updated \xB7 "+Ot(f)+" each")}return(0,B.jsx)(Na,{title:"Edit group price",onClose:a,busy:r,children:(0,B.jsxs)("form",{className:"form",onSubmit:g,children:[(0,B.jsx)("h2",{children:"Edit group price"}),(0,B.jsxs)("div",{className:"priceSummary",children:[(0,B.jsx)("strong",{children:_t}),(0,B.jsxs)("span",{children:["Current price ",(0,B.jsxs)("b",{children:[l,s!==null?" each":""]})]})]}),(0,B.jsxs)("div",{children:[(0,B.jsx)("label",{htmlFor:"podPrice",children:"New price per unit (\u20B1)"}),(0,B.jsxs)("div",{className:"quantity",children:[(0,B.jsxs)("button",{type:"button",className:"button",disabled:r||!m||f<=10,"aria-label":"Lower price by 10 pesos",onClick:()=>c(String(f-10)),children:[(0,B.jsx)(Ms,{size:16}),"10"]}),(0,B.jsx)("input",{type:"number",id:"podPrice",inputMode:"numeric",min:1,step:1,max:999999,required:!0,disabled:r,value:u,placeholder:"Enter price",onFocus:A=>A.currentTarget.select(),onChange:A=>c(A.target.value)}),(0,B.jsxs)("button",{type:"button",className:"button",disabled:r||!m||f>999989,"aria-label":"Raise price by 10 pesos",onClick:()=>c(String(f+10)),children:[(0,B.jsx)(dn,{size:16}),"10"]})]})]}),(0,B.jsxs)("p",{className:"smallNote","aria-live":"polite",children:[m&&p>0?"Set all "+e.length+" entries to "+Ot(f)+" each.":"One price applies to all "+e.length+" entries."," Stock counts and previous sales stay the same."]}),u!==""&&!m&&(0,B.jsx)("p",{className:"error",role:"alert",children:"Enter a whole amount from \u20B11 to \u20B1999,999."}),i&&(0,B.jsx)("div",{role:"alert",className:"error",children:i}),(0,B.jsxs)("div",{className:"actions",children:[(0,B.jsx)("button",{type:"button",className:"button",disabled:r,onClick:a,children:"Cancel"}),(0,B.jsxs)("button",{className:"button primary",type:"submit",disabled:r||!m||!p,children:[(0,B.jsx)($a,{size:17}),r?"Saving\u2026":"Save price"]})]})]})})}function Sk(t){let{item:e,close:a,sample:n}=t,{save:r,busy:i,error:s,fail:l}=Nl(t),[u,c]=(0,it.useState)(e?.category??"Devices"),[f,m]=(0,it.useState)(e?.brand??""),p=Gn(f,u),[g,A]=(0,it.useState)(null),k=e?e.unitPrice:p?t.podPrice??300:null,[T,x]=(0,it.useState)(e?.art??X1[u]),[y,S]=(0,it.useState)(null),[L,M]=(0,it.useState)(e?.visible??!0),[z,b]=(0,it.useState)(!1),v=(0,it.useRef)(null),w=e?"Edit product":"Add product",C=y??e?.photo;async function E(_){if(_){l(""),b(!0);try{S(await bk(_))}catch(re){l(re.message)}finally{b(!1),v.current&&(v.current.value="")}}}function R(_){_.preventDefault();let re=new FormData(_.currentTarget),ae=String(re.get("brand")).trim(),Ne=String(re.get("name")).trim(),xe=String(re.get("variant")).trim();if(!ae||!Ne){l("Enter a brand and product name.");return}let Le=e?{kind:"edit",id:e.id,version:e.version}:{kind:"add",stock:Number(re.get("stock"))},we=re.get("price");r({...Le,unitPrice:we===""?null:Number(we),brand:ae,name:Ne,category:u,variant:xe,minimum:Number(re.get("minimum")),visible:L,art:T,photo:y},e?"Product updated":"Product added")}return(0,B.jsx)(Na,{title:w,wide:!0,onClose:a,busy:i,children:(0,B.jsxs)("form",{className:"form",onSubmit:R,children:[(0,B.jsx)("h2",{children:w}),n&&(0,B.jsx)("p",{className:"smallNote",children:e?"Editing a sample. Changes stay separate from real products.":"Your first product replaces the sample catalog."}),(0,B.jsxs)("div",{className:"imageField",children:[(0,B.jsx)(zi,{small:!0,art:T,photo:C}),(0,B.jsxs)("div",{children:[(0,B.jsx)("input",{type:"file",accept:"image/png,image/jpeg,image/webp,image/heic,image/heif",hidden:!0,ref:v,onChange:_=>E(_.target.files?.[0])}),(0,B.jsxs)("button",{type:"button",className:"button",disabled:z||i,onClick:()=>v.current?.click(),children:[(0,B.jsx)(Tl,{size:18}),z?"Reading photo\u2026":C?"Change photo":"Upload photo"]}),C?(0,B.jsxs)("button",{type:"button",className:"link remove",disabled:z||i,onClick:()=>S(""),children:[(0,B.jsx)(zn,{size:16}),"Remove"]}):(0,B.jsx)("div",{className:"help",children:"Optional. A line photo can cover all flavors."})]})]}),(0,B.jsxs)("div",{className:"pair",children:[(0,B.jsxs)("label",{children:["Brand",(0,B.jsx)("input",{name:"brand",required:!0,value:f,onChange:_=>m(_.target.value),placeholder:"Brand name",maxLength:36})]}),(0,B.jsxs)("label",{children:["Product name",(0,B.jsx)("input",{name:"name",required:!0,defaultValue:e?.name,placeholder:"Model or name",maxLength:60})]})]}),(0,B.jsxs)("div",{className:"pair",children:[(0,B.jsxs)("label",{children:["Category",(0,B.jsx)($t,{value:u,onChange:_=>{let re=_.target.value;c(re),x(X1[re])},children:Hs.map(_=>(0,B.jsx)("option",{children:_},_))})]}),(0,B.jsxs)("label",{children:["Flavor or variant",(0,B.jsx)("input",{name:"variant",defaultValue:e?.variant,placeholder:"Optional",maxLength:55})]})]}),(0,B.jsxs)("div",{className:"pair",children:[(0,B.jsxs)("label",{children:[e?"Current stock":"Starting stock",(0,B.jsx)("input",{type:"number",name:"stock",min:"0",max:"999999",required:!0,defaultValue:e?.stock??0,inputMode:"numeric",disabled:!!e})]}),(0,B.jsxs)("label",{children:["Low-stock limit",(0,B.jsx)("input",{type:"number",name:"minimum",min:"0",max:"999999",required:!0,defaultValue:e?.minimum??3,inputMode:"numeric"})]})]}),(0,B.jsx)("div",{className:"help",children:"Low stock appears at or below this limit. Zero always shows as out of stock."}),(0,B.jsxs)("label",{children:["Catalog price per unit (\u20B1)",(0,B.jsx)("input",{type:"number",name:"price",min:p?1:0,max:"999999",required:p,inputMode:"numeric",value:g??k??"",onChange:_=>A(_.target.value),placeholder:p?"Enter price":"Optional"})]}),p&&(0,B.jsx)("p",{className:"help",children:"This price applies to one entry. Use Edit group price to change all three labels together."}),(0,B.jsxs)("button",{type:"button",className:"switchWrap vis",role:"switch","aria-checked":L,onClick:()=>M(!L),children:[L?(0,B.jsx)(cd,{size:18}):(0,B.jsx)(Ps,{size:18}),"Visible in catalog",(0,B.jsx)("span",{className:"switch"})]}),s&&(0,B.jsx)("div",{role:"alert",className:"error",children:s}),(0,B.jsxs)("div",{className:"actions",children:[(0,B.jsx)("button",{type:"button",className:"button",disabled:i,onClick:a,children:"Cancel"}),(0,B.jsxs)("button",{type:"submit",className:"button primary",disabled:i||z,children:[(0,B.jsx)($a,{size:17}),i?"Saving\u2026":e?"Save changes":"Add product"]})]})]})})}function _k(t){let{item:e,close:a,sample:n}=t,{save:r,busy:i,error:s}=Nl(t),[l,u]=(0,it.useState)(e.pending?"count":"in"),c=l==="count",[f,m]=(0,it.useState)(e.pending?"":"1");function p(x){u(x),m(x==="count"?"":"1")}let g=Number(f),A=c?g:e.stock+(l==="in"?g:-g),k=f!==""&&g>=(c?0:1)&&Number.isInteger(g)&&A>=0&&A<=999999;function T(x){if(x.preventDefault(),!k)return;let y=new FormData(x.currentTarget).get("note");r({kind:c?"count":"move",direction:l,quantity:g,note:y,id:e.id,version:e.version},e.name+" \xB7 "+A.toLocaleString()+" in stock")}return(0,B.jsx)(Na,{title:"Adjust stock",onClose:a,busy:i,children:(0,B.jsxs)("form",{className:"form",onSubmit:T,children:[(0,B.jsx)("h2",{children:"Adjust stock"}),(0,B.jsxs)("div",{className:"summary",children:[(0,B.jsx)(zi,{art:e.art,photo:e.photo||e.linePhoto,small:!0}),(0,B.jsxs)("div",{children:[en(e),n&&(0,B.jsx)("div",{className:"help",children:"Sample product"})]})]}),(0,B.jsxs)("div",{className:"seg",children:[(0,B.jsxs)("button",{type:"button","aria-pressed":l==="in",onClick:()=>p("in"),children:[(0,B.jsx)(dn,{size:16}),"Stock in"]}),(0,B.jsxs)("button",{type:"button","aria-pressed":l==="out",onClick:()=>p("out"),children:[(0,B.jsx)(Ms,{size:16}),"Stock out"]}),(0,B.jsx)("button",{type:"button","aria-pressed":c,onClick:()=>p("count"),children:"Count"})]}),c&&(0,B.jsxs)("div",{className:"countNote",children:[e.counted!=null&&(0,B.jsxs)("div",{children:["Dec 20 count ",(0,B.jsx)("b",{children:e.counted})," \xB7 Current stock ",(0,B.jsx)("b",{children:e.stock})]}),(0,B.jsx)("p",{children:"Enter what you physically counted, including zero. This replaces the on-hand quantity and marks it checked."})]}),l==="out"&&(0,B.jsx)("p",{className:"smallNote",children:"Stock out only adjusts the count. Use Record sale for purchases so the payment appears in Reports."}),!c&&e.pending&&(0,B.jsx)("p",{className:"smallNote",children:"This adjustment will keep the item in draft until you confirm a count."}),(0,B.jsxs)("div",{children:[(0,B.jsx)("label",{htmlFor:"qty",children:c?"Actual stock":"Quantity"}),(0,B.jsxs)("div",{className:"quantity",children:[(0,B.jsx)("button",{className:"button",type:"button","aria-label":"Decrease quantity",disabled:g<=(c?0:1),onClick:()=>m(String(Math.max(c?0:1,g-1))),children:(0,B.jsx)(Ms,{size:18})}),(0,B.jsx)("input",{id:"qty",type:"number",required:!0,value:f,inputMode:"numeric",placeholder:c?"Enter count":"1",min:c?0:1,max:999999,onChange:x=>m(x.target.value),onFocus:x=>x.currentTarget.select()}),(0,B.jsx)("button",{className:"button",type:"button","aria-label":"Increase quantity",disabled:g>=999999,onClick:()=>m(String(g+1)),children:(0,B.jsx)(dn,{size:18})})]})]}),(0,B.jsxs)("label",{children:["Note ",(0,B.jsx)("input",{name:"note",maxLength:160,placeholder:"Optional reason or reference"})]}),(0,B.jsxs)("div",{className:"balance","aria-live":"polite",children:[(0,B.jsxs)("span",{children:["On hand ",(0,B.jsx)("b",{children:e.stock.toLocaleString()})]}),(0,B.jsxs)("span",{children:["New stock ",(0,B.jsx)("b",{children:k?A.toLocaleString():"\u2014"})]})]}),f!==""&&!k&&(0,B.jsx)("div",{className:"error",role:"alert",children:A<0?"Stock out cannot exceed "+e.stock+" units.":"Enter a whole quantity that keeps stock between 0 and 999,999."}),s&&(0,B.jsx)("div",{role:"alert",className:"error",children:s}),(0,B.jsxs)("div",{className:"actions",children:[(0,B.jsx)("button",{type:"button",className:"button",disabled:i,onClick:a,children:"Cancel"}),(0,B.jsxs)("button",{className:"button primary",disabled:i||!k,type:"submit",children:[(0,B.jsx)($a,{size:17}),i?"Saving\u2026":c?"Confirm count":"Save stock "+l]})]})]})})}function Ck(t){let e=Bi(t.items.map(y=>({...y,brand:um(y)}))),[a,n]=(0,it.useState)(e[0][0]),r=e.find(y=>y[0]===a)[1],i=r[0].linePhoto,[s,l]=(0,it.useState)(null),[u,c]=(0,it.useState)(!1),{save:f,busy:m,error:p,fail:g}=Nl(t),A=s??i,k=(0,it.useRef)(null);async function T(y){if(y){c(!0),g("");try{l(await bk(y))}catch(S){g(S.message)}finally{c(!1),k.current&&(k.current.value="")}}}function x(y){if(y.preventDefault(),s===null||u)return;let S=r[0].linePhotoKey??"";f({kind:"line",brand:a,photo:s,previous:S},s?"Line photo updated":"Line photo removed")}return(0,B.jsx)(Na,{title:"Line photo",busy:m,onClose:t.close,children:(0,B.jsxs)("form",{className:"form",onSubmit:x,children:[(0,B.jsx)("h2",{children:"Line photo"}),(0,B.jsxs)("label",{children:["Product line",(0,B.jsx)($t,{value:a,disabled:m||u,onChange:y=>{n(y.target.value),l(null),g("")},children:e.map(([y,S])=>(0,B.jsxs)("option",{value:y,children:[y," (",S.length,")"]},y))})]}),(0,B.jsxs)("p",{className:"smallNote",children:[a===_t?"This photo covers Black, XBlack and Smug.":"Use one group photo for this line."," Individual product photos stay in place."]}),(0,B.jsx)("input",{type:"file",ref:k,accept:"image/*",hidden:!0,onChange:y=>T(y.target.files?.[0])}),A&&(0,B.jsx)("img",{src:A,alt:a+" line preview",className:"previewPhoto"}),(0,B.jsxs)("button",{type:"button",className:"button",disabled:m||u,onClick:()=>k.current?.click(),children:[(0,B.jsx)(Tl,{size:18}),u?"Reading\u2026":A?"Change photo":"Choose photo"]}),A&&(0,B.jsx)("button",{type:"button",className:"link",disabled:m||u,onClick:()=>l(i?"":null),children:"Remove photo"}),s===""&&(0,B.jsx)("p",{className:"smallNote",children:"Save to remove the shared photo for this product line."}),p&&(0,B.jsx)("div",{role:"alert",className:"error",children:p}),(0,B.jsxs)("div",{className:"actions",children:[(0,B.jsx)("button",{type:"button",className:"button",disabled:m,onClick:t.close,children:"Cancel"}),(0,B.jsxs)("button",{className:"button primary",disabled:m||u||s===null,children:[(0,B.jsx)($a,{size:16}),m?"Saving\u2026":s===""?"Remove":"Save photo"]})]})]})})}var an=ze(ya(),1);hn();Fi();var K=ze(ia(),1),WV={sale:"Record sale",expense:"Add expense",costs:"Set unit costs",undo:"Undo sale",saleInfo:"Sale details",voidExpense:"Undo expense"};function ax(){return{brand:"",id:"",qty:"1",amount:""}}function Lk(t){let{close:e,panel:a}=t,[n]=(0,an.useState)(t.data),r=a.kind==="sale"?t.data:n,[i]=(0,an.useState)(()=>a.kind==="sale"?t.pending:null),[s]=(0,an.useState)(()=>i?.receipt??crypto.randomUUID()),l=tn(r.now),[u,c]=(0,an.useState)(i?.day??l),{save:f,busy:m,error:p,fail:g,phase:A,reconnect:k}=Nl({...t,done:j=>t.done(j,u)}),T="sale"in a?a.sale:null,x="expense"in a?a.expense:null,[y,S]=(0,an.useState)(i?.tender??T?.tender??"Unspecified"),[L,M]=(0,an.useState)(()=>i?i.lines.map(j=>({brand:r.items.find(ne=>ne.id===j.id)?.brand??"",id:j.id,qty:String(j.quantity),amount:String(j.price/100)})):[ax()]),[z,b]=(0,an.useState)(i?.note??""),[v,w]=(0,an.useState)(""),[C,E]=(0,an.useState)(""),[R,_]=(0,an.useState)(T?.cost!=null?String(T.cost/100):""),[re,ae]=(0,an.useState)(!1),Ne=WV[a.kind],xe=a.kind==="sale",Le=a.kind==="costs",we=a.kind==="saleInfo",ut=a.kind==="expense",Ue=a.kind==="undo"||a.kind==="voidExpense",$e=r.items.filter(j=>!j.pending&&(j.stock>0||L.some(ne=>ne.id===j.id))),ct=Bi(xe?$e:r.items),W=r.items.filter(j=>j.brand===v&&(!C||j.id===C)),ie=r.sales.filter(j=>!j.voided&&j.cost===null&&W.some(ne=>ne.id===j.product)),Ze=Q1(R),et=L.map(j=>{let ne=$e.find(Bt=>Bt.id===j.id),Ve=Number(j.qty),he=Q1(j.amount);return{id:j.id,version:ne?.version,price:he,quantity:Ve,valid:ne&&Ve>0&&Number.isInteger(Ve)&&Ve<=ne.stock&&he!=null&&he>=1}}),Ma=et.reduce((j,ne)=>j+(ne.valid?ne.quantity*ne.price:0),0),nn=xe?et.every(j=>j.valid):ut?z.trim()&&Ze!=null&&Ze>0:Le?W.length&&Ze!=null:we?!R||Ze!=null:!0;function Kt(j,ne){g(""),M(Ve=>Ve.map((he,Bt)=>Bt===j?{...he,...ne}:he))}function Kn(j){if(j.preventDefault(),!(!nn||m))switch(a.kind){case"sale":{let ne={kind:"sale",receipt:s,lines:et.map(Ve=>({id:Ve.id,version:Ve.version,quantity:Ve.quantity,price:Ve.price})),day:u,tender:y,note:z.trim()};return t.remember(ne),void f(ne,"Sale recorded \xB7 "+We(Ma))}case"expense":return void f({kind:"expense",day:u,id:s,amount:Ze,tender:y,label:z},"Expense recorded \xB7 "+We(Ze));case"costs":return void f({kind:"costs",targets:W.map(ne=>({id:ne.id,version:ne.version})),cost:Ze,fillMissing:re},"Unit cost saved for "+W.length+" entries");case"saleInfo":return void f({kind:"saleInfo",id:a.sale.id,revision:a.sale.revision,tender:y,cost:Ze},"Sale details updated");case"undo":return void f({kind:"undo",id:a.sale.id,revision:a.sale.revision},"Sale reversed \xB7 "+a.sale.quantity+" returned to stock");case"voidExpense":return void f({kind:"voidExpense",id:a.expense.id},"Expense reversed")}}let Oa=ct.map(([j])=>(0,K.jsx)("option",{value:j,children:j},j));return(0,K.jsx)(Na,{title:Ne,onClose:e,busy:m,wide:xe,children:(0,K.jsxs)("form",{className:"form ledgerForm",onSubmit:Kn,"aria-busy":m,children:[(0,K.jsx)("h2",{children:Ne}),xe&&(0,K.jsxs)(K.Fragment,{children:[i&&(0,K.jsx)("div",{className:"guideNote",children:"Draft restored. Review the latest stock and payment before retrying. This keeps the same receipt."}),L.map((j,ne)=>{let Ve=$e.find(he=>he.id===j.id);return(0,K.jsxs)("fieldset",{className:"sellLine",disabled:m,children:[L.length>1&&(0,K.jsxs)("div",{className:"split",children:[(0,K.jsxs)("b",{children:["Item ",ne+1]}),(0,K.jsxs)("button",{className:"link remove",type:"button","aria-label":"Remove item "+(ne+1),onClick:()=>M(L.filter((he,Bt)=>Bt!==ne)),children:[(0,K.jsx)(Id,{size:16}),"Remove"]})]}),(0,K.jsxs)("label",{children:["Product line",(0,K.jsxs)($t,{required:!0,value:j.brand,onChange:he=>Kt(ne,{...ax(),brand:he.target.value}),children:[(0,K.jsx)("option",{value:"",children:"Choose a brand or model"}),Oa]})]}),(0,K.jsxs)("label",{children:["Product or flavor",(0,K.jsxs)($t,{value:j.id,disabled:!j.brand,required:!0,onChange:he=>{let Bt=$e.find(pn=>pn.id===he.target.value);Kt(ne,{id:he.target.value,amount:Bt?.unitPrice?.toString()??"",qty:"1"})},children:[(0,K.jsx)("option",{value:"",children:"Select an item"}),$e.filter(he=>he.brand===j.brand).map(he=>(0,K.jsxs)("option",{value:he.id,disabled:L.some((Bt,pn)=>pn!==ne&&Bt.id===he.id),children:[[he.name,he.variant].filter(Boolean).join(" \xB7 ")," (",he.stock,")"]},he.id))]})]}),(0,K.jsxs)("div",{className:"pair",children:[(0,K.jsxs)("label",{children:["Quantity",(0,K.jsx)("input",{type:"number",required:!0,min:"1",max:Ve?.stock??999999,step:"1",inputMode:"numeric",value:j.qty,onFocus:he=>he.target.select(),onChange:he=>Kt(ne,{qty:he.target.value})})]}),(0,K.jsxs)("label",{children:["Price each (\u20B1)",(0,K.jsx)("input",{type:"number",required:!0,step:".01",min:".01",max:"999999.99",inputMode:"decimal",placeholder:"0.00",value:j.amount,onFocus:he=>he.target.select(),onChange:he=>Kt(ne,{amount:he.target.value})})]})]}),Ve&&(0,K.jsxs)("div",{className:"sellHint",children:[Number(j.qty)>Ve.stock?(0,K.jsxs)("span",{className:"negative",children:["Only ",Ve.stock," in stock"]}):(0,K.jsxs)("span",{children:[Ve.stock," on hand \xB7 ",Math.max(0,Ve.stock-Number(j.qty))," left"]}),(0,K.jsx)("b",{children:et[ne].valid?We(et[ne].quantity*et[ne].price):"\u2014"})]})]},ne)}),(0,K.jsxs)("button",{type:"button",className:"link addLine",disabled:m||L.length>=Math.min(40,$e.length)||!et.every(j=>j.valid),onClick:()=>M([...L,ax()]),children:[(0,K.jsx)(dn,{size:17}),"Add another item"]})]}),T&&(0,K.jsxs)("div",{className:"priceSummary",children:[(0,K.jsx)("strong",{children:T.label}),(0,K.jsxs)("span",{children:[Ui(T.day)," \xB7 ",T.quantity," \xD7 ",We(T.price),(0,K.jsx)("b",{children:We(T.quantity*T.price)})]})]}),x&&(0,K.jsxs)("div",{className:"priceSummary",children:[(0,K.jsx)("strong",{children:x.label}),(0,K.jsxs)("span",{children:[Ui(x.day),(0,K.jsx)("b",{children:We(x.amount)})]})]}),Ue&&(0,K.jsxs)("p",{className:"smallNote",children:[T?"Return "+T.quantity+" unit"+(T.quantity===1?"":"s")+" to this item and remove this line from sales totals? Other items on this receipt will stay recorded.":"Exclude this expense from the report?"," The original entry stays in the activity log."]}),Le&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)("label",{children:["Product line",(0,K.jsxs)($t,{value:v,onChange:j=>{w(j.target.value),E(""),_(""),ae(!1)},required:!0,children:[(0,K.jsx)("option",{value:"",children:"Choose a brand or model"}),Oa]})]}),(0,K.jsxs)("label",{children:["Apply to",(0,K.jsxs)($t,{disabled:!v,value:C,onChange:j=>{E(j.target.value);let ne=r.items.find(Ve=>Ve.id===j.target.value);_(ne?.cost!=null?String(ne.cost/100):""),ae(!1)},children:[(0,K.jsxs)("option",{value:"",children:["All entries in this line (",r.items.filter(j=>j.brand===v).length,")"]}),r.items.filter(j=>j.brand===v).map(j=>(0,K.jsxs)("option",{value:j.id,children:[j.name," \xB7 ",j.cost==null?"No cost":We(j.cost)]},j.id))]})]})]}),ut&&(0,K.jsxs)("label",{children:["Expense description",(0,K.jsx)("input",{required:!0,value:z,onChange:j=>b(j.target.value),maxLength:160,placeholder:"Rent, utilities, delivery\u2026"})]}),(Le||ut||we)&&(0,K.jsxs)("label",{children:[ut?"Amount (\u20B1)":we?"Unit cost for this sale (\u20B1)":"Purchase cost per unit (\u20B1)",(0,K.jsx)("input",{type:"number",min:ut?".01":"0",max:"999999.99",step:".01",required:!we,value:R,onChange:j=>_(j.target.value),inputMode:"decimal",placeholder:we?"Unknown":"0.00"})]}),Le&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)("p",{className:"smallNote",children:[W.length?"Update "+W.length+" inventory entries. ":"","This sets the cost for future sales. Saved costs on previous sales stay unchanged."]}),ie.length>0&&(0,K.jsxs)("label",{className:"fillCosts",children:[(0,K.jsx)("input",{type:"checkbox",checked:re,onChange:j=>ae(j.target.checked)}),"Also fill ",ie.length," past sale ",ie.length===1?"line":"lines"," with missing costs"]})]}),ut&&(0,K.jsx)("p",{className:"smallNote",children:"Enter operating expenses only. Inventory cost is already deducted when calculating profit on sold units."}),(xe||ut||we)&&(0,K.jsxs)("div",{className:we?"":"pair",children:[(0,K.jsxs)("label",{children:["Payment method",(0,K.jsx)($t,{disabled:m,value:y,onChange:j=>S(j.target.value),children:fn.map(j=>(0,K.jsx)("option",{children:j},j))})]}),!we&&(0,K.jsxs)("label",{children:["Date (PHT)",(0,K.jsx)("input",{type:"date",disabled:m,value:u,onChange:j=>c(j.target.value),required:!0,min:"2000-01-01",max:l})]})]}),xe&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)("label",{children:["Note",(0,K.jsx)("input",{disabled:m,value:z,onChange:j=>b(j.target.value),maxLength:160,placeholder:"Optional reference"})]}),(0,K.jsxs)("div",{className:"sellTotal","aria-live":"polite",children:[(0,K.jsx)("span",{children:"Total sale"}),(0,K.jsx)("strong",{children:We(Ma)})]})]}),p&&(0,K.jsxs)("div",{className:"error",role:"alert",children:[p,xe&&t.canRestore&&(0,K.jsx)("span",{className:"receiptHelp",children:"Draft kept in this tab for 24 hours."}),k&&(0,K.jsx)("a",{className:"link reconnectAdmin",href:"./admin.html",children:"Reopen Admin"})]}),(0,K.jsxs)("div",{className:"actions",children:[(0,K.jsx)("button",{type:"button",className:"button",onClick:e,disabled:m,children:xe&&t.pending?"Close":"Cancel"}),(0,K.jsxs)("button",{type:"submit",className:"button "+(Ue?"reverseButton":"primary"),disabled:!nn||m,"aria-live":"polite",children:[Ue?(0,K.jsx)(Fs,{size:16}):(0,K.jsx)($a,{size:16}),m?A:xe&&t.pending?"Retry sale":we?"Save details":Le?"Save costs":Ne]})]})]})})}Fi();var Tk=ze(ya(),1);hn();Fi();var G=ze(ia(),1),XV=["Day","Week","Month"];function QV({sales:t,expenses:e,open:a,mode:n,set:r}){let[i,s]=(0,Tk.useState)(10),l=n==="Sales"?t:e;return(0,G.jsxs)("section",{className:"reportPanel activity",children:[(0,G.jsxs)("div",{className:"split logHeader",children:[(0,G.jsx)("h2",{children:"Transactions"}),(0,G.jsx)("div",{className:"seg",children:["Sales","Expenses"].map(u=>(0,G.jsx)("button",{"aria-pressed":u===n,onClick:()=>{r(u),s(10)},children:u},u))})]}),!l.length&&(0,G.jsx)(kr,{title:"No "+n.toLowerCase()+" for this period",info:"Recorded entries appear here.",action:n==="Sales"?"Record sale":"Add expense",run:()=>a({kind:n==="Sales"?"sale":"expense"})}),l.slice(0,i).map(u=>{let c="quantity"in u;return(0,G.jsxs)("article",{className:"logItem"+(u.voided?" reversed":""),children:[(0,G.jsx)("div",{className:"txIcon "+(c?"":"debit"),children:c?(0,G.jsx)($c,{size:19}):(0,G.jsx)(Zc,{size:19})}),(0,G.jsxs)("div",{className:"txText",children:[(0,G.jsx)("strong",{children:u.label}),(0,G.jsxs)("span",{children:[Ui(u.day,!1)," \xB7 ",u.tender,c?" \xB7 "+u.quantity+" \xD7 "+We(u.price):""]}),c&&u.note&&(0,G.jsx)("span",{children:u.note}),u.voided?(0,G.jsxs)("small",{children:["Reversed \xB7 ",Pa(u.voided)]}):c?(0,G.jsx)("small",{className:u.cost==null?"costUnknown":"",children:u.cost==null?"Unit cost missing":"Unit cost "+We(u.cost)}):null]}),(0,G.jsx)("b",{className:"txAmount",children:c?We(u.price*u.quantity):"\u2212"+We(u.amount)}),!u.voided&&(0,G.jsxs)("div",{className:"txActions",children:[c&&(0,G.jsxs)("button",{className:"link",title:"Edit payment or unit cost","aria-label":"Edit details for "+u.label,onClick:()=>a({kind:"saleInfo",sale:u}),children:[(0,G.jsx)(Ni,{size:15}),"Details"]}),(0,G.jsxs)("button",{className:"link","aria-label":"Undo "+u.label,onClick:()=>a(c?{kind:"undo",sale:u}:{kind:"voidExpense",expense:u}),children:[(0,G.jsx)(Fs,{size:15}),"Undo"]})]})]},u.id)}),l.length>i&&(0,G.jsx)("button",{className:"link",onClick:()=>s(i+20),children:"Show more"})]})}function Ek({data:t,day:e,period:a,pick:n,open:r,stock:i,activity:s,onActivity:l}){let u=tn(t.now),c=cm(t,e,a),f=S=>S.day>=c.start&&S.day<=c.end,m=t.sales.filter(f).sort((S,L)=>L.day.localeCompare(S.day)||L.stamp-S.stamp),p=t.expenses.filter(f).sort((S,L)=>L.day.localeCompare(S.day)||L.stamp-S.stamp),g=t.items.reduce((S,L)=>S+L.stock,0),A=t.items.filter(S=>S.status===Mt[1]),k=t.items.filter(S=>S.status===Mt[2]),T=S=>S===null?"Pending":We(S),x=[["Sales",c.revenue],["Cost of goods sold",c.cost],["Expenses",c.outgoing],["Net profit",c.profit]],y=e===u;return(0,G.jsxs)("div",{className:"reports",children:[(0,G.jsxs)("div",{className:"periodBar",children:[(0,G.jsx)("div",{className:"seg","aria-label":"Report period",children:XV.map(S=>(0,G.jsx)("button",{"aria-pressed":S===a,onClick:()=>n(e,S),children:S},S))}),(0,G.jsxs)("div",{className:"dates",children:[(0,G.jsx)("button",{type:"button",className:"icon","aria-label":"Previous period",onClick:()=>n(Sd(c.start,-1),a),children:(0,G.jsx)(id,{size:18})}),(0,G.jsxs)("label",{className:"datePicker",children:[(0,G.jsx)(nd,{size:16}),c.label,(0,G.jsx)("input",{type:"date","aria-label":"Report date",max:u,min:"2000-01-01",value:e,onClick:S=>{try{S.currentTarget.showPicker()}catch{}},onChange:S=>{let L=S.target.value;L&&L<=u&&L>="2000-01-01"&&n(L,a)}})]}),(0,G.jsx)("button",{type:"button",className:"icon","aria-label":"Next period",disabled:c.end>=u,onClick:()=>n(Sd(c.end,1),a),children:(0,G.jsx)(sd,{size:18})}),!y&&(0,G.jsx)("button",{className:"link",onClick:()=>n(u,a),children:"Today"})]})]}),(0,G.jsxs)("div",{className:"summaryGrid",children:[(0,G.jsxs)("div",{className:"salesHero",children:[(0,G.jsxs)("span",{children:[(0,G.jsx)(Us,{size:19}),a==="Day"&&y?"Sales today":a==="Week"&&y?"Sales this week":a==="Month"&&y?"Sales this month":"Total sales"]}),(0,G.jsx)("strong",{children:We(c.revenue)}),(0,G.jsxs)("small",{children:[c.units.toLocaleString()," ",c.units===1?"unit":"units"," sold \xB7 ",c.sales.length," sale ",c.sales.length===1?"entry":"entries"]})]}),(0,G.jsxs)("div",{children:[(0,G.jsxs)("span",{children:[(0,G.jsx)(bd,{size:18}),"Expenses"]}),(0,G.jsx)("strong",{children:We(c.outgoing)}),(0,G.jsx)("button",{className:"link",onClick:()=>r({kind:"expense"}),children:"Add expense"})]}),(0,G.jsxs)("div",{children:[(0,G.jsxs)("span",{children:[(0,G.jsx)(Ll,{size:18}),"Net profit"]}),(0,G.jsx)("strong",{className:c.profit==null?"costUnknown":c.profit<0?"negative":"",children:T(c.profit)}),c.missing?(0,G.jsxs)("button",{className:"link",onClick:()=>r({kind:"costs"}),children:["Set costs \xB7 ",c.missing," ",c.missing===1?"unit":"units"]}):(0,G.jsx)("small",{children:"After costs and expenses"})]})]}),(0,G.jsxs)("div",{className:"reportColumns",children:[(0,G.jsxs)("section",{className:"reportPanel",children:[(0,G.jsxs)("h2",{children:[(0,G.jsx)(ed,{size:19}),"Payment breakdown"]}),(0,G.jsx)("div",{className:"tenderList",children:c.channels.map(({name:S,total:L})=>(0,G.jsxs)("div",{children:[(0,G.jsxs)("div",{className:"split",children:[(0,G.jsx)("span",{children:S}),(0,G.jsx)("b",{children:We(L)})]}),(0,G.jsx)("div",{className:"track",children:(0,G.jsx)("i",{style:{width:(c.revenue?100*L/c.revenue:0)+"%"}})})]},S))}),c.channels[3].total>0&&(0,G.jsx)("p",{className:"smallNote",children:"Choose Details on a sale below to set its payment method."})]}),(0,G.jsxs)("section",{className:"reportPanel",children:[(0,G.jsxs)("h2",{children:[(0,G.jsx)(Ll,{size:19}),"Profit summary"]}),(0,G.jsx)("div",{className:"costLines",children:x.map(([S,L])=>(0,G.jsxs)("div",{className:"split",children:[(0,G.jsx)("span",{children:S}),(0,G.jsx)("b",{children:T(L)})]},S))}),c.missing>0&&(0,G.jsxs)("p",{className:"smallNote",children:["Enter the purchase cost for ",c.missing," ",c.missing===1?"sold unit":"sold units"," to calculate net profit."]})]}),(0,G.jsxs)("section",{className:"reportPanel currentStock",children:[(0,G.jsxs)("h2",{children:[(0,G.jsx)(Lr,{size:19}),"Inventory now"]}),(0,G.jsxs)("div",{className:"retail",children:[(0,G.jsx)("b",{children:T(c.retail)}),(0,G.jsxs)("span",{children:["Retail value \xB7 ",g.toLocaleString("en-PH")," units"]})]}),(0,G.jsxs)("div",{className:"split",children:[(0,G.jsx)("span",{children:"At cost"}),(0,G.jsx)("b",{children:T(c.inventoryCost)})]}),(0,G.jsxs)("div",{className:"stockLinks",children:[(0,G.jsxs)("button",{onClick:()=>i(1),children:[(0,G.jsx)(Fn,{size:15}),A.length," low"]}),(0,G.jsxs)("button",{onClick:()=>i(2),children:[(0,G.jsx)(Vs,{size:16}),k.length," out"]})]}),(0,G.jsxs)("button",{className:"link",onClick:()=>r({kind:"costs"}),children:[(0,G.jsx)(vd,{size:15}),"Set unit costs"]})]})]}),(0,G.jsx)(QV,{mode:s,set:l,sales:m,expenses:p,open:r},c.start+a),(0,G.jsx)("p",{className:"smallNote timeNote",children:"Philippine time \xB7 Weeks start on Monday. The previous sales sheet is kept separately under Inventory."})]})}Fi();var V=ze(ia(),1);function d6(t){let a=[["Brand","Product","Category","Variant","Unit price PHP","Current stock","Dec 20 physical count","Count status","Low stock limit","Working status","Visibility setting","Source name","Original unit price","Qty in hand","Qty sold","Inventory value","Sales value","Available per list","Balance value"],...t.items.map(i=>[i.brand,i.name,i.category,i.variant,i.unitPrice??"",i.stock,i.counted??"",i.pending?(i.source?.actual??0)<0?"For checking":"Pending":"Confirmed",i.minimum,i.status,i.visible?"Visible":"Hidden",i.source?.product??"",i.source?.price??"",i.source?.start??"",i.source?.sold??"",i.source?(i.source.start??0)*i.source.price:"",i.source?i.source.sold*i.source.price:"",i.source?.actual??"",i.source?i.source.actual*i.source.price:""])].map(i=>i.map(s=>typeof s=="number"?String(s):'"'+String(s).replace(/^[=+@\-\t\r]/,"'$&").replace(/"/g,'""')+'"').join(",")).join(`\r
`),n=URL.createObjectURL(new Blob(["\uFEFF"+a],{type:"text/csv;charset=utf-8"})),r=document.createElement("a");r.download="Dispo-Bar-"+(t.sample?"sample-":"")+new Date().toISOString().slice(0,10)+".csv",r.href=n,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),4e3)}function Qk({initial:t,account:e}){let a=t,[n,r]=(0,Ct.useState)(-1),[i,s]=(0,Ct.useState)(""),[l,u]=(0,Ct.useState)(""),[c,f]=(0,Ct.useState)("Reports"),m=c==="History",[p,g]=(0,Ct.useState)(null),[A,k]=(0,Ct.useState)(""),[T,x]=(0,Ct.useState)("Day"),[y,S]=(0,Ct.useState)(""),L=y||tn(a.now),[M,z]=(0,Ct.useState)("Sales"),[b,v]=(0,Ct.useState)(!1);async function w(){v(!0);try{let{downloadWorkbook:O}=await Promise.resolve().then(()=>(Xk(),Wk));O(a,L,T)}catch{re("Export failed. Please try again.")}finally{v(!1)}}function C(O){f(O),mn(),window.scrollTo(0,0)}let[E,R]=(0,Ct.useState)(null),[_,re]=(0,Ct.useState)("");(0,Ct.useEffect)(()=>{if(!_)return;let O=setTimeout(()=>re(""),3500);return()=>clearTimeout(O)},[_]);let[ae,Ne]=(0,Ct.useState)(null),[xe,Le]=(0,Ct.useState)(!1);function we(O){Le(mm(e,O)),Ne(O)}(0,Ct.useEffect)(()=>{let O=xk(e);Ne(O),Le(!!O)},[e]),(0,Ct.useEffect)(()=>{if(!ae||p?.kind==="sale")return;let O=tx(ae,a.sales);O!=="missing"&&(mm(e,null),Ne(null),O==="saved"?(x("Day"),S(ae.day),z("Sales"),f("Reports"),re("Sale already recorded \xB7 "+We(ae.lines.reduce((fe,yn)=>fe+yn.quantity*yn.price,0)))):re("Receipt already used. Check Sales for details."))},[e,ae,a.sales,p]);let ut=a.items.reduce((O,fe)=>O+fe.stock,0),Ue=O=>O.pending&&(O.source?.actual??0)<0,$e=a.items.filter(Ue),ct=a.items.filter(O=>O.pending),W=a.items.flatMap(O=>O.source?[O.source]:[]),ie=W.reduce((O,fe)=>O+(fe.start??0)*fe.price,0),Ze=W.reduce((O,fe)=>O+fe.sold*fe.price,0),et=W.reduce((O,fe)=>O+fe.actual,0),Ma=W.reduce((O,fe)=>O+fe.sold,0),nn=a.items.filter(O=>O.counted!==void 0),Kt=new Map,Kn=0;for(let O of a.items){let fe=Rl(O);if(!fe)continue;let yn=Kt.get(fe)??{units:0,count:0};yn.units+=O.stock,yn.count++,Kn+=O.stock,Kt.set(fe,yn)}let Oa=a.items.filter(O=>Rl(O)!==null),j=Gs(Oa),ne=a.items.filter(O=>(!l||(l===_t?!!Rl(O):O.brand===l))&&om(O,i,nk(O))&&(n===3?Ue(O):n===4?O.pending:n<0||O.status===Mt[n])),Ve=Bi(a.items);function he(O){C("Inventory"),r(c==="Inventory"&&n===O?-1:O)}let Bt=a.history.filter(O=>(!A||O.action===A)&&(O.label+" "+O.note+" "+O.action).toLowerCase().includes(i.trim().toLowerCase()));function pn(){R(null)}function mn(){s(""),k(""),r(-1),u("")}function Lt(O,fe){p?.kind==="sale"&&we(null),(p?.kind==="sale"||p?.kind==="expense")&&(C("Reports"),x("Day"),S(fe&&fe!==tn(a.now)?fe:""),z(p.kind==="sale"?"Sales":"Expenses")),g(null),E?.mode==="item"&&!E.item?mn():(n===3&&$e.length<=1||n===4&&ct.length<=1)&&r(-1),pn(),re(O)}let Ut=[{label:"Stock entries",amount:a.items.length,icon:Bs,filter:-1},{label:ct.length?"Working units":"Units in stock",amount:ut,icon:Lr,filter:-1},{label:"Low stock",amount:a.items.filter(O=>O.status===Mt[1]).length,icon:Fn,filter:1},{label:"Out of stock",amount:a.items.filter(O=>O.status===Mt[2]).length,icon:Vs,filter:2}],gn={close:pn,done:Lt,sample:a.sample};return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(hm,{active:"admin"}),(0,V.jsxs)("main",{className:"wrap dashboard",children:[(0,V.jsxs)("div",{className:"bizHeader",children:[(0,V.jsxs)("div",{children:[(0,V.jsx)("div",{className:"eyebrow",children:"Admin dashboard"}),(0,V.jsx)("h1",{children:c==="Reports"?"Sales & profit":c==="History"?"Stock history":"Inventory"})]}),(0,V.jsxs)("div",{className:"bizActions",children:[(0,V.jsxs)("button",{type:"button",className:"button",onClick:w,disabled:b,"aria-label":"Export Excel workbook",children:[(0,V.jsx)(dd,{size:18}),b?"Preparing\u2026":"Excel"]}),(0,V.jsxs)("button",{type:"button",className:"button primary",onClick:()=>g({kind:"sale"}),children:[(0,V.jsx)(Us,{size:18}),ae?"Resume sale":"Record sale"]})]})]}),ae&&(0,V.jsxs)("div",{className:"pendingSale",role:"status",children:[(0,V.jsxs)("div",{children:[(0,V.jsxs)("b",{children:["Unconfirmed sale \xB7 ",We(ae.lines.reduce((O,fe)=>O+fe.quantity*fe.price,0))]}),(0,V.jsxs)("span",{children:[ae.day," \xB7 ",ae.tender,". Resume to check and retry this receipt."]})]}),(0,V.jsx)("button",{className:"link",type:"button",onClick:()=>we(null),children:"Discard draft"})]}),(0,V.jsx)("nav",{className:"bizTabs","aria-label":"Admin sections",children:["Reports","Inventory","History"].map((O,fe)=>{let yn=[rd,Os,Mi][fe];return(0,V.jsxs)("button",{type:"button","aria-pressed":c===O,onClick:()=>C(O),children:[(0,V.jsx)(yn,{size:17}),O]},O)})}),c==="Reports"?(0,V.jsx)(Ek,{activity:M,onActivity:z,data:a,period:T,day:L,open:g,stock:he,pick:(O,fe)=>{x(fe),S(O===tn(a.now)?"":O)}}):(0,V.jsxs)(V.Fragment,{children:[!m&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)("div",{className:"dashActions invControls",children:[(0,V.jsxs)("button",{className:"button",type:"button",onClick:()=>d6(a),"aria-label":"Export CSV",children:[(0,V.jsx)(ud,{size:18}),(0,V.jsx)("span",{children:"CSV"})]}),Ve.length>0&&(0,V.jsxs)("button",{className:"button lineBtn",onClick:()=>R({mode:"line"}),children:[(0,V.jsx)(fd,{size:17}),"Line photo"]}),(0,V.jsx)("button",{className:"button",type:"button",onClick:()=>g({kind:"costs"}),children:"Unit costs"}),(0,V.jsxs)("button",{className:"button primary",onClick:()=>R({mode:"item"}),children:[(0,V.jsx)(dn,{size:17}),"Add product"]})]}),W.length>0&&(0,V.jsxs)("section",{className:"reviewBox",children:[ct.length>0&&(0,V.jsxs)("div",{className:"reviewTop",children:[(0,V.jsx)(Cl,{size:24}),(0,V.jsxs)("div",{children:[(0,V.jsx)("h2",{children:"Stock check"}),(0,V.jsxs)("p",{children:[ct.length," pending \xB7 Only admins can preview draft items."]})]}),(0,V.jsxs)("div",{className:"reviewButtons",children:[(0,V.jsxs)("button",{className:"button","aria-pressed":n===4,onClick:()=>he(4),children:["Pending (",ct.length,")"]}),$e.length>0&&(0,V.jsxs)("button",{className:"button flag","aria-pressed":n===3,onClick:()=>he(3),children:["For checking (",$e.length,")"]})]})]}),nn.length>0&&(0,V.jsxs)("div",{className:"countHeadline",children:[(0,V.jsx)(Cl,{size:22}),(0,V.jsxs)("div",{children:[(0,V.jsx)("strong",{children:"Stock count \xB7 Dec 20, 2026"}),(0,V.jsxs)("span",{children:[nn.length," entries \xB7 ",nn.reduce((O,fe)=>O+(fe.counted??0),0).toLocaleString("en-PH")," units at count"]})]}),(0,V.jsxs)("button",{type:"button",className:"button comboFilter","aria-pressed":l===_t,onClick:()=>{mn(),f("Inventory"),u(l===_t?"":_t)},children:["Mentholated pods \xB7 ",Kn," units"]})]}),Oa.length>0&&(0,V.jsxs)("div",{className:"priceRow",children:[(0,V.jsxs)("div",{children:[(0,V.jsx)("strong",{children:_t}),(0,V.jsxs)("div",{children:[(0,V.jsx)("b",{children:j.label}),j.common!==null?" each \xB7 ":" \xB7 ",Kt.size," flavors"]})]}),(0,V.jsxs)("button",{className:"button",type:"button",onClick:()=>R({mode:"price",items:Oa}),children:[(0,V.jsx)(Ni,{size:16}),"Edit group price"]})]}),(0,V.jsxs)("details",{className:"sourceInfo",children:[(0,V.jsxs)("summary",{children:["Previous sales sheet \xB7 ",W.length," entries ",(0,V.jsx)(Tr,{size:17})]}),(0,V.jsxs)("div",{className:"sourceNums",children:[(0,V.jsxs)("div",{children:["Inventory value",(0,V.jsx)("b",{children:Ot(ie)})]}),(0,V.jsxs)("div",{children:["Sales value",(0,V.jsx)("b",{children:Ot(Ze)})]}),(0,V.jsxs)("div",{children:["Balance value",(0,V.jsx)("b",{children:Ot(ie-Ze)})]}),(0,V.jsxs)("div",{children:["Qty sold",(0,V.jsx)("b",{children:Ma.toLocaleString()})]})]}),(0,V.jsxs)("p",{children:["The previous balance was ",et.toLocaleString()," units, including negative entries. These figures are kept for reference. The new stock count does not change the sales record."]})]})]}),(0,V.jsx)("div",{className:"stats",children:Ut.map(O=>(0,V.jsxs)("button",{onClick:()=>he(O.filter),className:!m&&O.filter>=0&&n===O.filter?"on":"",children:[(0,V.jsxs)("span",{children:[(0,V.jsx)(O.icon,{size:19}),O.label]}),(0,V.jsx)("b",{children:O.amount.toLocaleString("en-PH")})]},O.label))})]}),(0,V.jsxs)("div",{className:"tableTools",children:[m&&(0,V.jsxs)($t,{"aria-label":"Filter stock history",value:A,onChange:O=>k(O.target.value),children:[(0,V.jsx)("option",{value:"",children:"All changes"}),Array.from(new Set(a.history.map(O=>O.action))).map(O=>(0,V.jsx)("option",{children:O},O))]}),!m&&(0,V.jsxs)($t,{"aria-label":"Product line",value:l,onChange:O=>u(O.target.value),children:[(0,V.jsx)("option",{value:"",children:"All product lines"}),Kt.size>0&&(0,V.jsx)("option",{value:_t,children:_t}),Ve.map(([O,fe])=>(0,V.jsxs)("option",{value:O,children:[O," (",fe.length,")"]},O))]}),(0,V.jsx)(pm,{placeholder:m?"Search history":"Search inventory",q:i,set:s})]}),(n>=0||i||l||A)&&(0,V.jsxs)("div",{className:"results",children:[(n<0?"":(n===3?"For checking":n===4?"Pending":Mt[n])+" \xB7 ")+(m?Bt.length:ne.length)," results",(0,V.jsx)("button",{className:"link",onClick:mn,children:"Clear all"})]}),m?(0,V.jsxs)("section",{className:"history",children:[(0,V.jsx)("p",{className:"smallNote",children:"Latest 200 changes \xB7 Philippine time"}),Bt.map(O=>(0,V.jsxs)("article",{children:[(0,V.jsxs)("div",{children:[(0,V.jsx)("strong",{children:O.label}),(0,V.jsxs)("span",{children:[O.action," \xB7 ",Pa(O.stamp)]}),O.note&&(0,V.jsx)("p",{children:O.note})]}),O.action==="Group price"||O.action==="Cost updated"?null:(0,V.jsxs)("div",{children:[(0,V.jsxs)("b",{className:O.delta<0?"negative":O.delta>0?"positive":"",children:[O.delta>0?"+":"",O.delta||"\u2014"]}),(0,V.jsxs)("span",{children:["Balance ",O.balance]})]})]},O.id)),!Bt.length&&(0,V.jsx)(kr,{title:i?"No matches":"No changes yet",info:i?"Try a different search.":"Stock updates and product edits appear here.",action:i?"Clear search":"View products",run:()=>{i||C("Inventory"),mn()}})]}):(0,V.jsxs)("section",{className:"table","aria-label":"Inventory",children:[(0,V.jsxs)("div",{className:"tableRow tHead",children:[(0,V.jsx)("span",{children:"Product"}),(0,V.jsx)("span",{children:"Unit price"}),(0,V.jsx)("span",{children:"On hand"}),(0,V.jsx)("span",{children:"Status"}),(0,V.jsx)("span",{children:"Actions"})]}),ne.map(O=>{let fe=Kt.get(Rl(O)??"");return(0,V.jsxs)("article",{className:"tableRow tData",children:[(0,V.jsxs)("div",{className:"productCell",children:[(O.photo||O.linePhoto)&&(0,V.jsx)(zi,{small:!0,art:O.art,photo:O.photo||O.linePhoto}),(0,V.jsxs)("div",{children:[(0,V.jsxs)("strong",{children:[O.brand," ",O.name]}),(0,V.jsxs)("span",{children:[O.variant||O.category,(0,V.jsx)("span",{className:"miniPrice",children:O.unitPrice!==null&&" \xB7 "+Ot(O.unitPrice)}),!O.visible&&(0,V.jsxs)("em",{children:[(0,V.jsx)(Ps,{size:14}),"Hidden"]})]}),O.cost!=null&&(0,V.jsxs)("span",{children:["Unit cost \xB7 \u20B1",(O.cost/100).toLocaleString("en-PH")]}),fe&&fe.count>1&&(0,V.jsxs)("span",{className:"comboText",children:[kl(O)?.[0]," \xB7 ",fe.units," across labels"]}),Ue(O)?(0,V.jsxs)("span",{className:"issue",children:["For checking \xB7 List balance ",O.source?.actual]}):O.pending?(0,V.jsx)("span",{className:"checkState",children:"Pending count"}):null]})]}),(0,V.jsx)("div",{className:"typeCell",children:O.unitPrice!==null?Ot(O.unitPrice):"\u2014"}),(0,V.jsxs)("div",{className:"countCell",children:[O.stock.toLocaleString("en-PH"),(0,V.jsx)("span",{children:" units"})]}),(0,V.jsx)("div",{className:"statusCell",children:(0,V.jsx)(Ld,{value:O.status})}),(0,V.jsxs)("div",{className:"actionCell",children:[(0,V.jsxs)("button",{className:"button",onClick:()=>R({mode:"move",item:O}),"aria-label":"Adjust stock for "+en(O),children:[(0,V.jsx)(zs,{size:16}),"Adjust",(0,V.jsx)("span",{children:" stock"})]}),(0,V.jsx)("button",{"aria-label":"Edit "+en(O),className:"button",onClick:()=>R({mode:"item",item:O}),children:(0,V.jsx)(Ni,{size:16})})]})]},O.id)}),!ne.length&&(0,V.jsx)(kr,{title:"No matches",info:"Try another name or stock status.",action:"Clear filters",run:mn})]})]})]}),p&&(0,V.jsx)(Lk,{...gn,data:a,panel:p,pending:ae,remember:we,canRestore:xe,close:()=>g(null)}),E?.mode==="price"&&(0,V.jsx)(wk,{...gn,items:E.items}),E?.mode==="line"&&(0,V.jsx)(Ck,{...gn,items:a.items}),E?.mode==="move"&&(0,V.jsx)(_k,{item:E.item,...gn}),E?.mode==="item"&&(0,V.jsx)(Sk,{item:E.item,podPrice:j.common,...gn}),_&&(0,V.jsxs)("div",{className:"toast",role:"status",children:[(0,V.jsx)(Di,{size:18}),_]})]})}var It=ze(ya(),1);hn();var D=ze(ia(),1);function Yk({denied:t=!1,choose:e}){let[a,n]=(0,It.useState)(t),[r,i]=(0,It.useState)(!1),[s,l]=(0,It.useState)(!1);async function u(c){if(!(r||a)){l(!1),i(!0),c||n(!0);try{await e(c)}catch{c&&l(!0)}finally{i(!1)}}}return(0,D.jsx)("main",{className:"gate ageGate",children:(0,D.jsxs)("section",{children:[(0,D.jsxs)("div",{className:"ageBrand",children:[(0,D.jsx)(_d,{}),(0,D.jsx)("span",{className:"age",children:"18+"})]}),(0,D.jsx)("h1",{children:a?"Adults only":"Are you 18 or older?"}),a?(0,D.jsx)("p",{role:"status",children:"This catalog is unavailable to anyone under 18. You can close this tab."}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("p",{children:"This catalog is for adults aged 18 and over."}),(0,D.jsx)("button",{type:"button",className:"button primary",onClick:()=>u(!0),disabled:r,children:r?"Please wait\u2026":"Yes, I\u2019m 18 or older"}),(0,D.jsx)("button",{type:"button",className:"button",onClick:()=>u(!1),disabled:r,children:"I\u2019m under 18"}),s&&(0,D.jsx)("div",{className:"error",role:"alert",children:"Please check your connection and allow cookies, then try again."})]}),(0,D.jsx)("div",{className:"ageLegal",children:$1})]})})}function f6({close:t,saved:e,view:a}){return(0,D.jsx)(Na,{title:"How to buy",onClose:t,children:(0,D.jsxs)("div",{className:"form customerGuide",children:[(0,D.jsxs)("div",{children:[(0,D.jsx)("div",{className:"eyebrow",children:"Dispo Bar \xB7 18+"}),(0,D.jsx)("h2",{children:"How to buy"})]}),(0,D.jsxs)("ol",{children:[(0,D.jsxs)("li",{children:[(0,D.jsx)(Vi,{}),(0,D.jsxs)("div",{children:[(0,D.jsx)("strong",{children:"1. Check availability"}),(0,D.jsx)("p",{children:"Search by brand or flavor. Tap an item to see the price per unit and stock status."})]})]}),(0,D.jsxs)("li",{children:[(0,D.jsx)(cn,{}),(0,D.jsxs)("div",{children:[(0,D.jsx)("strong",{children:"2. Save your choices"}),(0,D.jsx)("p",{children:"Tap the heart beside each item. Your Saved list stays on this device. It doesn\u2019t reserve stock."})]})]}),(0,D.jsxs)("li",{children:[(0,D.jsx)(El,{}),(0,D.jsxs)("div",{children:[(0,D.jsx)("strong",{children:"3. Confirm in person"}),(0,D.jsx)("p",{children:"Show your list to staff. Confirm availability, quantity and the final price before paying at the counter."})]})]})]}),(0,D.jsx)("div",{className:"guideNote",children:"For adults only. This site does not take orders or payments."}),(0,D.jsx)("button",{type:"button",className:"button primary",onClick:()=>a(e>0),children:e?"View saved items ("+e+")":"Browse catalog"})]})})}var Ws=["Default order","Name A\u2013Z","Recently updated","Availability"],hx={brand:"",status:"",order:Ws[0]};function h6({brands:t,initial:e,apply:a,close:n}){let[r,i]=(0,It.useState)(e);return(0,D.jsx)(Na,{title:"Filters",onClose:n,children:(0,D.jsxs)("div",{className:"form",children:[(0,D.jsx)("h2",{children:"Filters"}),(0,D.jsxs)("label",{children:["Brand",(0,D.jsxs)($t,{value:r.brand,onChange:s=>i({...r,brand:s.target.value}),children:[(0,D.jsx)("option",{value:"",children:"All brands"}),t.map(s=>(0,D.jsx)("option",{children:s},s))]})]}),(0,D.jsxs)("label",{children:["Availability",(0,D.jsxs)($t,{value:r.status,onChange:s=>i({...r,status:s.target.value}),children:[(0,D.jsx)("option",{value:"",children:"Any status"}),Mt.map(s=>(0,D.jsx)("option",{children:s},s))]})]}),(0,D.jsxs)("label",{children:["Sort by",(0,D.jsx)($t,{value:r.order,onChange:s=>i({...r,order:s.target.value}),children:Ws.map(s=>(0,D.jsx)("option",{children:s},s))})]}),(0,D.jsxs)("div",{className:"actions",children:[(0,D.jsx)("button",{className:"button",onClick:()=>a(hx),children:"Reset"}),(0,D.jsxs)("button",{className:"button primary",onClick:()=>a(r),children:[(0,D.jsx)($a,{size:18}),"Apply filters"]})]})]})})}function p6({p:t,saved:e,close:a,toggle:n}){let r=t.brand===_t;return(0,D.jsx)(Na,{title:t.name,onClose:a,children:(0,D.jsxs)("div",{className:"detail",children:[(t.photo||t.linePhoto)&&(0,D.jsxs)("div",{className:"detailImage",children:[(0,D.jsx)(zi,{art:-1,photo:t.photo||t.linePhoto}),!t.photo&&t.linePhoto&&(0,D.jsx)("small",{children:"Product line photo"})]}),(0,D.jsxs)("div",{className:"detailBody",children:[(0,D.jsxs)("div",{className:"split",children:[(0,D.jsx)("div",{className:"label",children:t.brand}),(0,D.jsx)(Ld,{value:t.status})]}),(0,D.jsx)("h2",{children:t.name}),r&&(0,D.jsx)("p",{className:"podNotice",children:"Black, XBlack and Smug Pod Formula share one listing per mentholated flavor. Packaging may vary."}),(0,D.jsxs)("dl",{children:[t.price!=null&&(0,D.jsxs)("div",{children:[(0,D.jsx)("dt",{children:"Price per unit"}),(0,D.jsx)("dd",{className:"catalogPrice",children:lm(t)})]}),(0,D.jsxs)("div",{children:[(0,D.jsx)("dt",{children:"Category"}),(0,D.jsx)("dd",{children:t.category})]}),t.variant&&(0,D.jsxs)("div",{children:[(0,D.jsx)("dt",{children:r?"Also labeled":ek(t.category)}),(0,D.jsx)("dd",{children:t.variant})]}),t.pending?(0,D.jsxs)("div",{children:[(0,D.jsx)("dt",{children:"Inventory"}),(0,D.jsx)("dd",{children:"Pending stock check"})]}):(0,D.jsxs)("div",{children:[(0,D.jsx)("dt",{children:"Updated (PHT)"}),(0,D.jsx)("dd",{children:Pa(t.updated)})]})]}),(0,D.jsx)("p",{className:"detailWarning",children:Cd}),(0,D.jsxs)("button",{className:"button saveFull "+(e?"selected":""),"aria-pressed":e,onClick:n,children:[(0,D.jsx)(cn,{size:20,fill:e?"currentColor":"none"}),e?"Saved":"Save product"]})]})]})})}function Zk({item:t,showBrand:e=!1,open:a,saved:n,toggle:r}){let i=n.includes(t.id),s=t.photo||(e?t.linePhoto:"");return(0,D.jsxs)("article",{className:"flavorRow",children:[(0,D.jsxs)("button",{className:"openFlavor",onClick:()=>a(t.id),"aria-label":"View "+en(t)+(t.price!=null?", "+lm(t):"")+", "+t.status,children:[s&&(0,D.jsx)(zi,{small:!0,art:-1,photo:s}),(0,D.jsxs)("div",{className:"flavorName",children:[e&&(0,D.jsx)("small",{children:t.brand}),(0,D.jsx)("strong",{children:t.name}),t.variant&&(0,D.jsx)("span",{children:t.variant})]}),(0,D.jsxs)("div",{className:"priceStatus",children:[t.price!=null&&(0,D.jsx)("b",{className:"catalogPrice",children:lm(t)}),(0,D.jsx)(Ld,{value:t.status})]})]}),(0,D.jsx)("button",{className:"icon rowSave","aria-label":(i?"Unsave ":"Save ")+en(t),"aria-pressed":i,onClick:()=>r(t.id),children:(0,D.jsx)(cn,{size:18,fill:i?"currentColor":"none"})})]})}function m6({list:t,brand:e,expand:a,...n}){let[r,i]=(0,It.useState)(!1),[s,l]=(0,It.useState)(!1),{linePhoto:u,category:c}=t[0],f=e===_t,m=c==="Cartridges"?ld:c==="Accessories"?td:c==="Pods"?Lr:Os,p=a||r,g=t.length>1;return(0,D.jsxs)("section",{className:"lineCard","aria-label":e,children:[s&&u&&(0,D.jsx)(Na,{wide:!0,title:e+" line photo",onClose:()=>l(!1),children:(0,D.jsxs)("div",{className:"form",children:[(0,D.jsx)("h2",{children:e}),(0,D.jsx)("img",{src:u,alt:e+" product line",className:"lineZoom"}),(0,D.jsxs)("p",{className:"smallNote",children:["Check the catalog for current prices and availability. ",Cd]})]})}),(0,D.jsxs)("div",{className:"lineTop",children:[u&&(0,D.jsxs)("button",{type:"button",className:"photoThumb",onClick:()=>l(!0),"aria-label":"View "+e+" photo",children:[(0,D.jsx)("img",{src:u,alt:e+" product line",loading:"lazy"}),(0,D.jsx)(wd,{size:19})]}),(0,D.jsxs)("div",{className:"lineInfo",children:[(0,D.jsxs)("span",{className:"lineMeta",children:[(0,D.jsx)(m,{size:16}),f?"Mentholated pods":c]}),(0,D.jsx)("h2",{children:e}),(0,D.jsxs)("span",{className:"lineCount",children:[t.length," ",f?g?"flavors":"flavor":g?"items":"item"]})]})]}),f&&(0,D.jsx)("p",{className:"podCaption",children:"Matching flavors share one listing. Packaging may vary."}),(0,D.jsx)("div",{className:"flavors",children:(p?t:t.slice(0,4)).map(A=>(0,D.jsx)(Zk,{item:A,...n},A.id))}),t.length>4&&!a&&(0,D.jsxs)("button",{className:"moreLine",onClick:()=>i(!r),"aria-expanded":r,children:[r?"Show fewer":"Show all "+t.length,r?(0,D.jsx)(od,{size:16}):(0,D.jsx)(Tr,{size:16})]})]})}function Jk({initial:t,account:e}){let a="dispo-bar-saved-v1:"+e,n=t,[r,i]=(0,It.useState)([]),[s,l]=(0,It.useState)(!1),[u,c]=(0,It.useState)(""),[f,m]=(0,It.useState)(""),[p,g]=(0,It.useState)(hx),[A,k]=(0,It.useState)(!1),[T,x]=(0,It.useState)(!1),[y,S]=(0,It.useState)(!1),[L,M]=(0,It.useState)(""),[z,b]=(0,It.useState)(!1),v=n.items,w=v.find(W=>W.id===L),C=Array.from(new Set(v.map(W=>W.brand))).sort(),E=Hs.filter(W=>v.some(ie=>ie.category===W)),R=v.filter(W=>r.includes(W.id)||W.sources?.some(ie=>r.includes(ie))),_=R.map(W=>W.id),ae=(s?R:v).filter(W=>(!f||W.category===f)&&(!A||W.status!==Mt[2])&&(!p.brand||W.brand===p.brand)&&(!p.status||W.status===p.status)&&om(W,u,ak(W)));p.order===Ws[1]&&ae.sort((W,ie)=>W.name.localeCompare(ie.name)),p.order===Ws[2]&&ae.sort((W,ie)=>ie.updated-W.updated),p.order===Ws[3]&&ae.sort((W,ie)=>Mt.indexOf(W.status)-Mt.indexOf(ie.status));let Ne=Bi(ae);p.order===Ws[0]&&Ne.sort((W,ie)=>+(W[1].length===1)-+(ie[1].length===1));let[xe,Le]=(0,It.useState)(!1),we=+!!p.brand+ +!!p.status+ +(p.order!==Ws[0]);function ut(){g(hx),c(""),m(""),k(!1)}function Ue(W){Le(!1),l(W),ut(),M(""),window.history.pushState(null,"",W?"./#saved":"./"),window.scrollTo(0,0)}(0,It.useEffect)(()=>{function W(){try{let Ze=JSON.parse(localStorage.getItem(a)??"[]");Array.isArray(Ze)&&i(Ze.filter(et=>typeof et=="string"))}catch{b(!0)}}function ie(){l(location.hash==="#saved"),Le(location.hash==="#guide"),ut(),M("")}return W(),ie(),window.addEventListener("storage",W),window.addEventListener("popstate",ie),window.addEventListener("hashchange",ie),()=>{window.removeEventListener("storage",W),window.removeEventListener("popstate",ie),window.removeEventListener("hashchange",ie)}},[]);function $e(W){let ie=new Set([W,...v.find(et=>et.id===W)?.sources??[]]),Ze=_.includes(W)?r.filter(et=>!ie.has(et)):[...r,W];i(Ze);try{localStorage.setItem(a,JSON.stringify(Ze))}catch{b(!0)}}let ct={saved:_,toggle:$e,open:M};return(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(hm,{active:s?"saved":"shop",guide:()=>Le(!0),saved:R.length,navigate:Ue}),(0,D.jsxs)("main",{children:[(0,D.jsx)("div",{className:"hero",children:(0,D.jsxs)("div",{className:"wrap heroInside",children:[(0,D.jsx)("div",{className:"eyebrow",children:s?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(cn,{size:16}),"Saved on this device"]}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(md,{size:17}),"Stock availability"]})}),(0,D.jsxs)("h1",{children:[s?"Saved products":"Stock finder",(0,D.jsx)("span",{children:"."})]}),(0,D.jsx)(pm,{q:u,set:c,placeholder:"Search by brand, product, or flavor",hero:!0})]})}),(0,D.jsxs)("section",{className:"wrap listing","aria-label":"Product availability",children:[z&&(0,D.jsx)("div",{className:"stale",children:"Saved products are available only until you close this tab."}),(0,D.jsxs)("div",{className:"catalogWarning",children:[(0,D.jsx)("strong",{children:"18+"}),(0,D.jsx)("span",{children:Cd})]}),s&&R.length>0&&(0,D.jsxs)("div",{className:"savedHint",children:[(0,D.jsx)(El,{size:19}),(0,D.jsx)("span",{children:"Show this list to staff to check availability. Saving items does not reserve them."})]}),(0,D.jsxs)("div",{className:"controls",children:[(0,D.jsx)("div",{className:"categories","aria-label":"Product categories",children:["",...E].map(W=>(0,D.jsx)("button",{"aria-pressed":f===W,onClick:ie=>{m(W),window.innerWidth<760&&ie.currentTarget.scrollIntoView({block:"nearest",inline:"center"})},children:W||"All products"},W))}),(0,D.jsxs)("div",{className:"tools",children:[(0,D.jsxs)("button",{className:"switchWrap",role:"switch","aria-checked":A,onClick:()=>{k(!A),!A&&p.status===Mt[2]&&g({...p,status:""})},children:[(0,D.jsx)("span",{className:"switch"}),(0,D.jsx)("span",{children:"In stock only"})]}),(0,D.jsxs)("button",{className:"button filters "+(we?"applied":""),onClick:()=>x(!0),children:[(0,D.jsx)(zs,{size:17}),"Filters ",we||""]}),(0,D.jsxs)("div",{className:"view",children:[(0,D.jsx)("button",{"aria-pressed":!y,"aria-label":"Grid view",onClick:()=>S(!1),children:(0,D.jsx)(Pi,{size:18})}),(0,D.jsx)("button",{"aria-pressed":y,"aria-label":"List view",onClick:()=>S(!0),children:(0,D.jsx)(Oi,{size:18})})]})]})]}),(u||f||A||we>0)&&(0,D.jsxs)("div",{className:"results",children:[(0,D.jsxs)("span",{role:"status",children:[ae.length," ",ae.length===1?"product":"products",p.brand&&" \xB7 "+p.brand,p.status&&" \xB7 "+p.status]}),(0,D.jsxs)("button",{className:"link",onClick:ut,children:[(0,D.jsx)(zn,{size:15}),"Clear all"]})]}),ae.length>0&&(y?(0,D.jsx)("div",{className:"flatList",children:ae.map(W=>(0,D.jsx)(Zk,{item:W,showBrand:!0,...ct},W.id))}):(0,D.jsx)("div",{className:"lineGrid",children:Ne.map(([W,ie])=>(0,D.jsx)(m6,{brand:W,list:ie,expand:!!(u||s||p.brand||Ne.length===1),...ct},W))})),!ae.length&&(s&&!R.length?(0,D.jsx)(kr,{saved:!0,title:"No saved products",info:"Tap the heart on a product to save it on this device.",action:"View catalog",run:()=>Ue(!1)}):v.length?(0,D.jsx)(kr,{title:"No matches",info:"Try a different brand, product, or flavor.",action:"Clear filters",run:ut}):(0,D.jsx)(kr,{title:"No products listed",info:"There are no visible products in this catalog yet.",action:"Refresh",run:()=>location.reload()}))]})]}),(0,D.jsx)(vk,{}),xe&&(0,D.jsx)(f6,{close:()=>{Le(!1),location.hash==="#guide"&&window.history.replaceState(null,"","./")},saved:R.length,view:Ue}),T&&(0,D.jsx)(h6,{initial:p,brands:C,apply:W=>{g(W),W.status===Mt[2]&&k(!1),x(!1)},close:()=>x(!1)}),w&&(0,D.jsx)(p6,{p:w,saved:_.includes(w.id),toggle:()=>$e(w.id),close:()=>M("")})]})}Fi();var Q=ze(ia(),1),Pr=document.body.dataset.view==="admin";function jn({title:t,children:e,logout:a=!1}){return(0,Q.jsx)("main",{className:"gate ageGate",children:(0,Q.jsxs)("section",{className:"accessBox",children:[(0,Q.jsxs)("div",{className:"ageBrand",children:[(0,Q.jsx)(_d,{}),(0,Q.jsx)("span",{className:"age",children:"18+"})]}),(0,Q.jsx)("h1",{children:t}),e,a&&(0,Q.jsxs)("button",{type:"button",className:"link exit",onClick:()=>{sm()},children:[(0,Q.jsx)(Ns,{size:17}),"Sign out"]})]})})}function Rd({message:t}){return(0,Q.jsxs)(jn,{title:"Unable to connect",logout:!!qs?.currentUser,children:[(0,Q.jsx)("p",{role:"alert",children:t}),(0,Q.jsxs)("button",{className:"button primary",onClick:()=>location.reload(),children:[(0,Q.jsx)(gd,{size:17}),"Try again"]})]})}function g6(){let[t,e]=(0,st.useState)(!1),[a,n]=(0,st.useState)("");async function r(i){if(i.preventDefault(),t)return;let s=new FormData(i.currentTarget);e(!0),n("");try{await bI(qs,String(s.get("email")).trim(),String(s.get("password")))}catch(l){n(Hn(l))}finally{e(!1)}}return(0,Q.jsxs)(jn,{title:Pr?"Admin sign in":"Private catalog",children:[(0,Q.jsx)("p",{children:Pr?"Use the account authorized to manage stock.":"Sign in with your invited account. For adults only."}),(0,Q.jsxs)("form",{className:"form account",onSubmit:r,children:[(0,Q.jsxs)("label",{children:["Email",(0,Q.jsx)("input",{name:"email",type:"email",autoComplete:"username",required:!0,placeholder:"Email address"})]}),(0,Q.jsxs)("label",{children:["Password",(0,Q.jsx)("input",{name:"password",type:"password",autoComplete:"current-password",required:!0,placeholder:"Password"})]}),a&&(0,Q.jsx)("div",{className:"error",role:"alert",children:a}),(0,Q.jsxs)("button",{type:"submit",className:"button primary",disabled:t,children:[(0,Q.jsx)(pd,{size:17}),t?"Signing in\u2026":"Sign in",(0,Q.jsx)(Jc,{size:17})]})]})]})}function y6(){let[t,e]=(0,st.useState)(null),[a,n]=(0,st.useState)(""),[r,i]=(0,st.useState)(!1);async function s(c){if(c){e(null),n(""),i(!0);try{if(c.size>75e5)throw Error();e(J1(JSON.parse(await c.text())))}catch(f){n(f instanceof Er?f.message:"Choose the private Dispo Bar JSON backup.")}finally{i(!1)}}}async function l(){if(!(r||!t)){i(!0),n("");try{await ck(qn,t)}catch(c){n(c instanceof Er?c.message:Hn(c))}finally{i(!1)}}}let u=t?.events.flatMap(c=>c.sale&&!c.sale.voided?[c.sale]:[])||[];return(0,Q.jsxs)(jn,{title:"Set up inventory",logout:!0,children:[(0,Q.jsx)("p",{children:"Import your private backup once. Review the counts before saving."}),(0,Q.jsxs)("label",{className:"button chooseFile",children:[(0,Q.jsx)(xd,{size:18}),"Choose backup",(0,Q.jsx)("input",{hidden:!0,disabled:r,type:"file",accept:".json,application/json",onChange:c=>{s(c.target.files?.[0])}})]}),t&&(0,Q.jsxs)("div",{className:"summaryBox",children:[(0,Q.jsxs)("b",{children:[t.stock.rows.length," stock entries \xB7 ",t.stock.rows.reduce((c,f)=>c+f.stock,0).toLocaleString("en-PH")," units"]}),(0,Q.jsxs)("span",{children:[u.length," sales entries \xB7 ",We(u.reduce((c,f)=>c+f.quantity*f.price,0))]}),(0,Q.jsxs)("span",{children:[t.photos.length," photos \xB7 ",t.events.filter(c=>!!c.expense).length," expenses"]}),(0,Q.jsxs)("span",{children:["Snapshot taken ",new Date(t.snapshot).toLocaleString("en-PH",{timeZone:"Asia/Manila"})," PHT"]})]}),a&&(0,Q.jsx)("div",{role:"alert",className:"error",children:a}),t&&(0,Q.jsx)("button",{type:"button",className:"button primary",onClick:()=>{l()},disabled:r,children:r?"Importing\u2026":"Import inventory"})]})}function e2({uid:t}){let[e,a]=(0,st.useState)(Date.now);(0,st.useEffect)(()=>{if(!Pr)return;let c=window.setInterval(()=>a(Date.now()),3e4);return()=>clearInterval(c)},[]);let[n,r]=(0,st.useState)(),[i,s]=(0,st.useState)(""),[l,u]=(0,st.useState)(!1);return(0,st.useEffect)(()=>pk(qn,Pr,r,c=>s(Hn(c)),u),[]),i?(0,Q.jsx)(Rd,{message:i}):n===void 0?(0,Q.jsxs)(jn,{title:l?"Connecting\u2026":"Opening store\u2026",logout:!0,children:[(0,Q.jsx)("p",{children:"Checking the latest records."}),l&&(0,Q.jsx)("button",{className:"button",onClick:()=>location.reload(),children:"Reconnect"})]}):n===null?Pr?(0,Q.jsx)(y6,{}):(0,Q.jsx)(jn,{title:"Catalog unavailable",logout:!0,children:(0,Q.jsx)("p",{children:"The store has not loaded its inventory yet."})}):(0,Q.jsxs)(Q.Fragment,{children:[l&&(0,Q.jsx)("div",{role:"alert",className:"offlineNotice",children:"Reconnecting. Stock may be out of date."}),Pr?(0,Q.jsx)(Qk,{initial:{...n,now:Math.max(n.now,e)},account:t}):(0,Q.jsx)(Jk,{initial:n,account:t})]})}function v6({uid:t}){let[e,a]=(0,st.useState)(),[n,r]=(0,st.useState)("");return(0,st.useEffect)(()=>{let i,s=Sl(Un(qn,"dispoAge",t),{includeMetadataChanges:!0},l=>{if(l.metadata.fromCache||l.metadata.hasPendingWrites)return;window.clearTimeout(i);let u=l.data(),c=(u?.at?.toMillis()??0)+864e5-Date.now();if(c<=0){a(null);return}a(u?.adult===!0),i=window.setTimeout(()=>a(null),c+10)},l=>r(Hn(l)));return()=>{s(),window.clearTimeout(i)}},[t]),n?(0,Q.jsx)(Rd,{message:n}):e===void 0?(0,Q.jsx)(jn,{title:"Opening catalog\u2026",logout:!0,children:(0,Q.jsx)("p",{children:"Checking access."})}):e===!0?(0,Q.jsx)(e2,{uid:t}):(0,Q.jsx)(Yk,{denied:e===!1,choose:i=>dk(qn,t,i)})}function I6({user:t}){let[e,a]=(0,st.useState)(),[n,r]=(0,st.useState)("");return(0,st.useEffect)(()=>Sl(Un(qn,"dispoAccess",t.uid),{includeMetadataChanges:!0},i=>{i.metadata.fromCache||a(i.data()?.role||"none")},i=>r(Hn(i))),[t.uid]),n?(0,Q.jsx)(Rd,{message:n}):e?e!=="admin"&&(Pr||e!=="viewer")?(0,Q.jsxs)(jn,{title:"Access required",logout:!0,children:[(0,Q.jsx)("p",{children:"This account has no access to this page. Contact the store owner."}),e==="viewer"&&(0,Q.jsx)("a",{className:"button",href:"./",children:"View catalog"})]}):Pr?(0,Q.jsx)(e2,{uid:t.uid}):(0,Q.jsx)(v6,{uid:t.uid}):(0,Q.jsx)(jn,{title:"Checking access\u2026",logout:!0,children:(0,Q.jsx)("p",{children:"Connecting to the store."})})}function x6(){let[t,e]=(0,st.useState)(),[a,n]=(0,st.useState)("");return(0,st.useEffect)(()=>SI(qs,e,r=>n(Hn(r))),[]),a?(0,Q.jsx)(Rd,{message:a}):t===void 0?(0,Q.jsx)(jn,{title:"Connecting\u2026",children:(0,Q.jsx)("p",{children:"Checking your session."})}):t?(0,Q.jsx)(I6,{user:t},t.uid):(0,Q.jsx)(g6,{})}var px=(0,$k.createRoot)(document.getElementById("app"));JA()?$A().then(()=>px.render((0,Q.jsx)(x6,{}))).catch(t=>px.render((0,Q.jsx)(Rd,{message:Hn(t)}))):px.render((0,Q.jsxs)(jn,{title:"Firebase setup required",children:[(0,Q.jsx)("p",{children:"The store is not connected yet."}),Pr&&(0,Q.jsx)("p",{children:"Paste the Web app settings into firebase-config.js, then refresh this page."})]}));})();
