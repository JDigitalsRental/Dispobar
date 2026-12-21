"use strict";(()=>{var p2=Object.create;var Nm=Object.defineProperty;var m2=Object.getOwnPropertyDescriptor;var g2=Object.getOwnPropertyNames;var y2=Object.getPrototypeOf,v2=Object.prototype.hasOwnProperty;var Xd=(t,e)=>()=>(t&&(e=t(t=0)),e);var Sn=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports),I2=(t,e)=>{for(var a in e)Nm(t,a,{get:e[a],enumerable:!0})},x2=(t,e,a,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of g2(e))!v2.call(t,r)&&r!==a&&Nm(t,r,{get:()=>e[r],enumerable:!(n=m2(e,r))||n.enumerable});return t};var Te=(t,e,a)=>(a=t!=null?p2(y2(t)):{},x2(e||!t||!t.__esModule?Nm(a,"default",{value:t,enumerable:!0}):a,t));var wb=Sn(ce=>{"use strict";/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vm=Symbol.for("react.transitional.element"),b2=Symbol.for("react.portal"),w2=Symbol.for("react.fragment"),S2=Symbol.for("react.strict_mode"),_2=Symbol.for("react.profiler"),C2=Symbol.for("react.consumer"),L2=Symbol.for("react.context"),T2=Symbol.for("react.forward_ref"),E2=Symbol.for("react.suspense"),A2=Symbol.for("react.memo"),gb=Symbol.for("react.lazy"),k2=Symbol.for("react.activity"),fb=Symbol.iterator;function R2(t){return t===null||typeof t!="object"?null:(t=fb&&t[fb]||t["@@iterator"],typeof t=="function"?t:null)}var yb={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},vb=Object.assign,Ib={};function is(t,e,a){this.props=t,this.context=e,this.refs=Ib,this.updater=a||yb}is.prototype.isReactComponent={};is.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};is.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function xb(){}xb.prototype=is.prototype;function Bm(t,e,a){this.props=t,this.context=e,this.refs=Ib,this.updater=a||yb}var Um=Bm.prototype=new xb;Um.constructor=Bm;vb(Um,is.prototype);Um.isPureReactComponent=!0;var hb=Array.isArray;function Om(){}var He={H:null,A:null,T:null,S:null},bb=Object.prototype.hasOwnProperty;function Fm(t,e,a){var n=a.ref;return{$$typeof:Vm,type:t,key:e,ref:n!==void 0?n:null,props:a}}function D2(t,e){return Fm(t.type,e,t.props)}function zm(t){return typeof t=="object"&&t!==null&&t.$$typeof===Vm}function P2(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var pb=/\/+/g;function Mm(t,e){return typeof t=="object"&&t!==null&&t.key!=null?P2(""+t.key):e.toString(36)}function N2(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(Om,Om):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function rs(t,e,a,n,r){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(i){case"bigint":case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Vm:case b2:o=!0;break;case gb:return o=t._init,rs(o(t._payload),e,a,n,r)}}if(o)return r=r(t),o=n===""?"."+Mm(t,0):n,hb(r)?(a="",o!=null&&(a=o.replace(pb,"$&/")+"/"),rs(r,e,a,"",function(c){return c})):r!=null&&(zm(r)&&(r=D2(r,a+(r.key==null||t&&t.key===r.key?"":(""+r.key).replace(pb,"$&/")+"/")+o)),e.push(r)),1;o=0;var l=n===""?".":n+":";if(hb(t))for(var u=0;u<t.length;u++)n=t[u],i=l+Mm(n,u),o+=rs(n,e,a,i,r);else if(u=R2(t),typeof u=="function")for(t=u.call(t),u=0;!(n=t.next()).done;)n=n.value,i=l+Mm(n,u++),o+=rs(n,e,a,i,r);else if(i==="object"){if(typeof t.then=="function")return rs(N2(t),e,a,n,r);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return o}function Yd(t,e,a){if(t==null)return t;var n=[],r=0;return rs(t,n,"","",function(i){return e.call(a,i,r++)}),n}function M2(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(a){(t._status===0||t._status===-1)&&(t._status=1,t._result=a)},function(a){(t._status===0||t._status===-1)&&(t._status=2,t._result=a)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var mb=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},O2={map:Yd,forEach:function(t,e,a){Yd(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return Yd(t,function(){e++}),e},toArray:function(t){return Yd(t,function(e){return e})||[]},only:function(t){if(!zm(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ce.Activity=k2;ce.Children=O2;ce.Component=is;ce.Fragment=w2;ce.Profiler=_2;ce.PureComponent=Bm;ce.StrictMode=S2;ce.Suspense=E2;ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=He;ce.__COMPILER_RUNTIME={__proto__:null,c:function(t){return He.H.useMemoCache(t)}};ce.cache=function(t){return function(){return t.apply(null,arguments)}};ce.cacheSignal=function(){return null};ce.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var n=vb({},t.props),r=t.key;if(e!=null)for(i in e.key!==void 0&&(r=""+e.key),e)!bb.call(e,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&e.ref===void 0||(n[i]=e[i]);var i=arguments.length-2;if(i===1)n.children=a;else if(1<i){for(var o=Array(i),l=0;l<i;l++)o[l]=arguments[l+2];n.children=o}return Fm(t.type,r,n)};ce.createContext=function(t){return t={$$typeof:L2,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:C2,_context:t},t};ce.createElement=function(t,e,a){var n,r={},i=null;if(e!=null)for(n in e.key!==void 0&&(i=""+e.key),e)bb.call(e,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(r[n]=e[n]);var o=arguments.length-2;if(o===1)r.children=a;else if(1<o){for(var l=Array(o),u=0;u<o;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(n in o=t.defaultProps,o)r[n]===void 0&&(r[n]=o[n]);return Fm(t,i,r)};ce.createRef=function(){return{current:null}};ce.forwardRef=function(t){return{$$typeof:T2,render:t}};ce.isValidElement=zm;ce.lazy=function(t){return{$$typeof:gb,_payload:{_status:-1,_result:t},_init:M2}};ce.memo=function(t,e){return{$$typeof:A2,type:t,compare:e===void 0?null:e}};ce.startTransition=function(t){var e=He.T,a={};He.T=a;try{var n=t(),r=He.S;r!==null&&r(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(Om,mb)}catch(i){mb(i)}finally{e!==null&&a.types!==null&&(e.types=a.types),He.T=e}};ce.unstable_useCacheRefresh=function(){return He.H.useCacheRefresh()};ce.use=function(t){return He.H.use(t)};ce.useActionState=function(t,e,a){return He.H.useActionState(t,e,a)};ce.useCallback=function(t,e){return He.H.useCallback(t,e)};ce.useContext=function(t){return He.H.useContext(t)};ce.useDebugValue=function(){};ce.useDeferredValue=function(t,e){return He.H.useDeferredValue(t,e)};ce.useEffect=function(t,e){return He.H.useEffect(t,e)};ce.useEffectEvent=function(t){return He.H.useEffectEvent(t)};ce.useId=function(){return He.H.useId()};ce.useImperativeHandle=function(t,e,a){return He.H.useImperativeHandle(t,e,a)};ce.useInsertionEffect=function(t,e){return He.H.useInsertionEffect(t,e)};ce.useLayoutEffect=function(t,e){return He.H.useLayoutEffect(t,e)};ce.useMemo=function(t,e){return He.H.useMemo(t,e)};ce.useOptimistic=function(t,e){return He.H.useOptimistic(t,e)};ce.useReducer=function(t,e,a){return He.H.useReducer(t,e,a)};ce.useRef=function(t){return He.H.useRef(t)};ce.useState=function(t){return He.H.useState(t)};ce.useSyncExternalStore=function(t,e,a){return He.H.useSyncExternalStore(t,e,a)};ce.useTransition=function(){return He.H.useTransition()};ce.version="19.2.6"});var ra=Sn((GV,Sb)=>{"use strict";Sb.exports=wb()});var Pb=Sn(Xe=>{"use strict";/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function jm(t,e){var a=t.length;t.push(e);e:for(;0<a;){var n=a-1>>>1,r=t[n];if(0<Zd(r,e))t[n]=e,t[a]=r,a=n;else break e}}function _n(t){return t.length===0?null:t[0]}function $d(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;e:for(var n=0,r=t.length,i=r>>>1;n<i;){var o=2*(n+1)-1,l=t[o],u=o+1,c=t[u];if(0>Zd(l,a))u<r&&0>Zd(c,l)?(t[n]=c,t[u]=a,n=u):(t[n]=l,t[o]=a,n=o);else if(u<r&&0>Zd(c,a))t[n]=c,t[u]=a,n=u;else break e}}return e}function Zd(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}Xe.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(_b=performance,Xe.unstable_now=function(){return _b.now()}):(qm=Date,Cb=qm.now(),Xe.unstable_now=function(){return qm.now()-Cb});var _b,qm,Cb,Kn=[],zr=[],V2=1,Ha=null,Xt=3,Km=!1,lu=!1,uu=!1,Wm=!1,Eb=typeof setTimeout=="function"?setTimeout:null,Ab=typeof clearTimeout=="function"?clearTimeout:null,Lb=typeof setImmediate<"u"?setImmediate:null;function Jd(t){for(var e=_n(zr);e!==null;){if(e.callback===null)$d(zr);else if(e.startTime<=t)$d(zr),e.sortIndex=e.expirationTime,jm(Kn,e);else break;e=_n(zr)}}function Qm(t){if(uu=!1,Jd(t),!lu)if(_n(Kn)!==null)lu=!0,ss||(ss=!0,os());else{var e=_n(zr);e!==null&&Xm(Qm,e.startTime-t)}}var ss=!1,cu=-1,kb=5,Rb=-1;function Db(){return Wm?!0:!(Xe.unstable_now()-Rb<kb)}function Hm(){if(Wm=!1,ss){var t=Xe.unstable_now();Rb=t;var e=!0;try{e:{lu=!1,uu&&(uu=!1,Ab(cu),cu=-1),Km=!0;var a=Xt;try{t:{for(Jd(t),Ha=_n(Kn);Ha!==null&&!(Ha.expirationTime>t&&Db());){var n=Ha.callback;if(typeof n=="function"){Ha.callback=null,Xt=Ha.priorityLevel;var r=n(Ha.expirationTime<=t);if(t=Xe.unstable_now(),typeof r=="function"){Ha.callback=r,Jd(t),e=!0;break t}Ha===_n(Kn)&&$d(Kn),Jd(t)}else $d(Kn);Ha=_n(Kn)}if(Ha!==null)e=!0;else{var i=_n(zr);i!==null&&Xm(Qm,i.startTime-t),e=!1}}break e}finally{Ha=null,Xt=a,Km=!1}e=void 0}}finally{e?os():ss=!1}}}var os;typeof Lb=="function"?os=function(){Lb(Hm)}:typeof MessageChannel<"u"?(Gm=new MessageChannel,Tb=Gm.port2,Gm.port1.onmessage=Hm,os=function(){Tb.postMessage(null)}):os=function(){Eb(Hm,0)};var Gm,Tb;function Xm(t,e){cu=Eb(function(){t(Xe.unstable_now())},e)}Xe.unstable_IdlePriority=5;Xe.unstable_ImmediatePriority=1;Xe.unstable_LowPriority=4;Xe.unstable_NormalPriority=3;Xe.unstable_Profiling=null;Xe.unstable_UserBlockingPriority=2;Xe.unstable_cancelCallback=function(t){t.callback=null};Xe.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):kb=0<t?Math.floor(1e3/t):5};Xe.unstable_getCurrentPriorityLevel=function(){return Xt};Xe.unstable_next=function(t){switch(Xt){case 1:case 2:case 3:var e=3;break;default:e=Xt}var a=Xt;Xt=e;try{return t()}finally{Xt=a}};Xe.unstable_requestPaint=function(){Wm=!0};Xe.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=Xt;Xt=t;try{return e()}finally{Xt=a}};Xe.unstable_scheduleCallback=function(t,e,a){var n=Xe.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,t){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=a+r,t={id:V2++,callback:e,priorityLevel:t,startTime:a,expirationTime:r,sortIndex:-1},a>n?(t.sortIndex=a,jm(zr,t),_n(Kn)===null&&t===_n(zr)&&(uu?(Ab(cu),cu=-1):uu=!0,Xm(Qm,a-n))):(t.sortIndex=r,jm(Kn,t),lu||Km||(lu=!0,ss||(ss=!0,os()))),t};Xe.unstable_shouldYield=Db;Xe.unstable_wrapCallback=function(t){var e=Xt;return function(){var a=Xt;Xt=e;try{return t.apply(this,arguments)}finally{Xt=a}}}});var Mb=Sn((KV,Nb)=>{"use strict";Nb.exports=Pb()});var Vb=Sn(oa=>{"use strict";/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var B2=ra();function Ob(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function qr(){}var ia={d:{f:qr,r:function(){throw Error(Ob(522))},D:qr,C:qr,L:qr,m:qr,X:qr,S:qr,M:qr},p:0,findDOMNode:null},U2=Symbol.for("react.portal");function F2(t,e,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:U2,key:n==null?null:""+n,children:t,containerInfo:e,implementation:a}}var du=B2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function ef(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}oa.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ia;oa.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(Ob(299));return F2(t,e,null,a)};oa.flushSync=function(t){var e=du.T,a=ia.p;try{if(du.T=null,ia.p=2,t)return t()}finally{du.T=e,ia.p=a,ia.d.f()}};oa.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,ia.d.C(t,e))};oa.prefetchDNS=function(t){typeof t=="string"&&ia.d.D(t)};oa.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,n=ef(a,e.crossOrigin),r=typeof e.integrity=="string"?e.integrity:void 0,i=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?ia.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:n,integrity:r,fetchPriority:i}):a==="script"&&ia.d.X(t,{crossOrigin:n,integrity:r,fetchPriority:i,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};oa.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=ef(e.as,e.crossOrigin);ia.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&ia.d.M(t)};oa.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,n=ef(a,e.crossOrigin);ia.d.L(t,a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};oa.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=ef(e.as,e.crossOrigin);ia.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else ia.d.m(t)};oa.requestFormReset=function(t){ia.d.r(t)};oa.unstable_batchedUpdates=function(t,e){return t(e)};oa.useFormState=function(t,e,a){return du.H.useFormState(t,e,a)};oa.useFormStatus=function(){return du.H.useHostTransitionStatus()};oa.version="19.2.6"});var Fb=Sn((QV,Ub)=>{"use strict";function Bb(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Bb)}catch(t){console.error(t)}}Bb(),Ub.exports=Vb()});var JC=Sn(Lh=>{"use strict";/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var St=Mb(),fS=ra(),z2=Fb();function U(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function hS(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Zu(t){var e=t,a=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(a=e.return),t=e.return;while(t)}return e.tag===3?a:null}function pS(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function mS(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function zb(t){if(Zu(t)!==t)throw Error(U(188))}function q2(t){var e=t.alternate;if(!e){if(e=Zu(t),e===null)throw Error(U(188));return e!==t?null:t}for(var a=t,n=e;;){var r=a.return;if(r===null)break;var i=r.alternate;if(i===null){if(n=r.return,n!==null){a=n;continue}break}if(r.child===i.child){for(i=r.child;i;){if(i===a)return zb(r),t;if(i===n)return zb(r),e;i=i.sibling}throw Error(U(188))}if(a.return!==n.return)a=r,n=i;else{for(var o=!1,l=r.child;l;){if(l===a){o=!0,a=r,n=i;break}if(l===n){o=!0,n=r,a=i;break}l=l.sibling}if(!o){for(l=i.child;l;){if(l===a){o=!0,a=i,n=r;break}if(l===n){o=!0,n=i,a=r;break}l=l.sibling}if(!o)throw Error(U(189))}}if(a.alternate!==n)throw Error(U(190))}if(a.tag!==3)throw Error(U(188));return a.stateNode.current===a?t:e}function gS(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=gS(t),e!==null)return e;t=t.sibling}return null}var Ke=Object.assign,H2=Symbol.for("react.element"),tf=Symbol.for("react.transitional.element"),Iu=Symbol.for("react.portal"),hs=Symbol.for("react.fragment"),yS=Symbol.for("react.strict_mode"),Ag=Symbol.for("react.profiler"),vS=Symbol.for("react.consumer"),er=Symbol.for("react.context"),_y=Symbol.for("react.forward_ref"),kg=Symbol.for("react.suspense"),Rg=Symbol.for("react.suspense_list"),Cy=Symbol.for("react.memo"),Hr=Symbol.for("react.lazy"),Dg=Symbol.for("react.activity"),G2=Symbol.for("react.memo_cache_sentinel"),qb=Symbol.iterator;function fu(t){return t===null||typeof t!="object"?null:(t=qb&&t[qb]||t["@@iterator"],typeof t=="function"?t:null)}var j2=Symbol.for("react.client.reference");function Pg(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===j2?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case hs:return"Fragment";case Ag:return"Profiler";case yS:return"StrictMode";case kg:return"Suspense";case Rg:return"SuspenseList";case Dg:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case Iu:return"Portal";case er:return t.displayName||"Context";case vS:return(t._context.displayName||"Context")+".Consumer";case _y:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Cy:return e=t.displayName||null,e!==null?e:Pg(t.type)||"Memo";case Hr:e=t._payload,t=t._init;try{return Pg(t(e))}catch{}}return null}var xu=Array.isArray,se=fS.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ae=z2.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,eo={pending:!1,data:null,method:null,action:null},Ng=[],ps=-1;function An(t){return{current:t}}function Nt(t){0>ps||(t.current=Ng[ps],Ng[ps]=null,ps--)}function Fe(t,e){ps++,Ng[ps]=t.current,t.current=e}var En=An(null),Vu=An(null),ei=An(null),Mf=An(null);function Of(t,e){switch(Fe(ei,e),Fe(Vu,t),Fe(En,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?Xw(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Xw(e),t=BC(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Nt(En),Fe(En,t)}function Ds(){Nt(En),Nt(Vu),Nt(ei)}function Mg(t){t.memoizedState!==null&&Fe(Mf,t);var e=En.current,a=BC(e,t.type);e!==a&&(Fe(Vu,t),Fe(En,a))}function Vf(t){Vu.current===t&&(Nt(En),Nt(Vu)),Mf.current===t&&(Nt(Mf),Qu._currentValue=eo)}var Ym,Hb;function Yi(t){if(Ym===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);Ym=e&&e[1]||"",Hb=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ym+t+Hb}var Zm=!1;function Jm(t,e){if(!t||Zm)return"";Zm=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(y){var m=y}Reflect.construct(t,[],p)}else{try{p.call()}catch(y){m=y}t.call(p.prototype)}}else{try{throw Error()}catch(y){m=y}(p=t())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(y){if(y&&m&&typeof y.stack=="string")return[y.stack,m.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=n.DetermineComponentFrameRoot(),o=i[0],l=i[1];if(o&&l){var u=o.split(`
`),c=l.split(`
`);for(r=n=0;n<u.length&&!u[n].includes("DetermineComponentFrameRoot");)n++;for(;r<c.length&&!c[r].includes("DetermineComponentFrameRoot");)r++;if(n===u.length||r===c.length)for(n=u.length-1,r=c.length-1;1<=n&&0<=r&&u[n]!==c[r];)r--;for(;1<=n&&0<=r;n--,r--)if(u[n]!==c[r]){if(n!==1||r!==1)do if(n--,r--,0>r||u[n]!==c[r]){var f=`
`+u[n].replace(" at new "," at ");return t.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",t.displayName)),f}while(1<=n&&0<=r);break}}}finally{Zm=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Yi(a):""}function K2(t,e){switch(t.tag){case 26:case 27:case 5:return Yi(t.type);case 16:return Yi("Lazy");case 13:return t.child!==e&&e!==null?Yi("Suspense Fallback"):Yi("Suspense");case 19:return Yi("SuspenseList");case 0:case 15:return Jm(t.type,!1);case 11:return Jm(t.type.render,!1);case 1:return Jm(t.type,!0);case 31:return Yi("Activity");default:return""}}function Gb(t){try{var e="",a=null;do e+=K2(t,a),a=t,t=t.return;while(t);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Og=Object.prototype.hasOwnProperty,Ly=St.unstable_scheduleCallback,$m=St.unstable_cancelCallback,W2=St.unstable_shouldYield,Q2=St.unstable_requestPaint,Ta=St.unstable_now,X2=St.unstable_getCurrentPriorityLevel,IS=St.unstable_ImmediatePriority,xS=St.unstable_UserBlockingPriority,Bf=St.unstable_NormalPriority,Y2=St.unstable_LowPriority,bS=St.unstable_IdlePriority,Z2=St.log,J2=St.unstable_setDisableYieldValue,Ju=null,Ea=null;function Xr(t){if(typeof Z2=="function"&&J2(t),Ea&&typeof Ea.setStrictMode=="function")try{Ea.setStrictMode(Ju,t)}catch{}}var Aa=Math.clz32?Math.clz32:tR,$2=Math.log,eR=Math.LN2;function tR(t){return t>>>=0,t===0?32:31-($2(t)/eR|0)|0}var af=256,nf=262144,rf=4194304;function Zi(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ch(t,e,a){var n=t.pendingLanes;if(n===0)return 0;var r=0,i=t.suspendedLanes,o=t.pingedLanes;t=t.warmLanes;var l=n&134217727;return l!==0?(n=l&~i,n!==0?r=Zi(n):(o&=l,o!==0?r=Zi(o):a||(a=l&~t,a!==0&&(r=Zi(a))))):(l=n&~i,l!==0?r=Zi(l):o!==0?r=Zi(o):a||(a=n&~t,a!==0&&(r=Zi(a)))),r===0?0:e!==0&&e!==r&&(e&i)===0&&(i=r&-r,a=e&-e,i>=a||i===32&&(a&4194048)!==0)?e:r}function $u(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function aR(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function wS(){var t=rf;return rf<<=1,(rf&62914560)===0&&(rf=4194304),t}function eg(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function ec(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function nR(t,e,a,n,r,i){var o=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var l=t.entanglements,u=t.expirationTimes,c=t.hiddenUpdates;for(a=o&~a;0<a;){var f=31-Aa(a),p=1<<f;l[f]=0,u[f]=-1;var m=c[f];if(m!==null)for(c[f]=null,f=0;f<m.length;f++){var y=m[f];y!==null&&(y.lane&=-536870913)}a&=~p}n!==0&&SS(t,n,0),i!==0&&r===0&&t.tag!==0&&(t.suspendedLanes|=i&~(o&~e))}function SS(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var n=31-Aa(e);t.entangledLanes|=e,t.entanglements[n]=t.entanglements[n]|1073741824|a&261930}function _S(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var n=31-Aa(a),r=1<<n;r&e|t[n]&e&&(t[n]|=e),a&=~r}}function CS(t,e){var a=e&-e;return a=(a&42)!==0?1:Ty(a),(a&(t.suspendedLanes|e))!==0?0:a}function Ty(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Ey(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function LS(){var t=Ae.p;return t!==0?t:(t=window.event,t===void 0?32:XC(t.type))}function jb(t,e){var a=Ae.p;try{return Ae.p=t,e()}finally{Ae.p=a}}var hi=Math.random().toString(36).slice(2),Ht="__reactFiber$"+hi,ma="__reactProps$"+hi,Hs="__reactContainer$"+hi,Vg="__reactEvents$"+hi,rR="__reactListeners$"+hi,iR="__reactHandles$"+hi,Kb="__reactResources$"+hi,tc="__reactMarker$"+hi;function Ay(t){delete t[Ht],delete t[ma],delete t[Vg],delete t[rR],delete t[iR]}function ms(t){var e=t[Ht];if(e)return e;for(var a=t.parentNode;a;){if(e=a[Hs]||a[Ht]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=eS(t);t!==null;){if(a=t[Ht])return a;t=eS(t)}return e}t=a,a=t.parentNode}return null}function Gs(t){if(t=t[Ht]||t[Hs]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function bu(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(U(33))}function Cs(t){var e=t[Kb];return e||(e=t[Kb]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Pt(t){t[tc]=!0}var TS=new Set,ES={};function co(t,e){Ps(t,e),Ps(t+"Capture",e)}function Ps(t,e){for(ES[t]=e,t=0;t<e.length;t++)TS.add(e[t])}var oR=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Wb={},Qb={};function sR(t){return Og.call(Qb,t)?!0:Og.call(Wb,t)?!1:oR.test(t)?Qb[t]=!0:(Wb[t]=!0,!1)}function xf(t,e,a){if(sR(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+a)}}function of(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+a)}}function Wn(t,e,a,n){if(n===null)t.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,""+n)}}function ja(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function AS(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function lR(t,e,a){var n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,i=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){a=""+o,i.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(o){a=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Bg(t){if(!t._valueTracker){var e=AS(t)?"checked":"value";t._valueTracker=lR(t,e,""+t[e])}}function kS(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),n="";return t&&(n=AS(t)?t.checked?"true":"false":t.value),t=n,t!==a?(e.setValue(t),!0):!1}function Uf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var uR=/[\n"\\]/g;function Qa(t){return t.replace(uR,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Ug(t,e,a,n,r,i,o,l){t.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.type=o:t.removeAttribute("type"),e!=null?o==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+ja(e)):t.value!==""+ja(e)&&(t.value=""+ja(e)):o!=="submit"&&o!=="reset"||t.removeAttribute("value"),e!=null?Fg(t,o,ja(e)):a!=null?Fg(t,o,ja(a)):n!=null&&t.removeAttribute("value"),r==null&&i!=null&&(t.defaultChecked=!!i),r!=null&&(t.checked=r&&typeof r!="function"&&typeof r!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?t.name=""+ja(l):t.removeAttribute("name")}function RS(t,e,a,n,r,i,o,l){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(t.type=i),e!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||e!=null)){Bg(t);return}a=a!=null?""+ja(a):"",e=e!=null?""+ja(e):a,l||e===t.value||(t.value=e),t.defaultValue=e}n=n??r,n=typeof n!="function"&&typeof n!="symbol"&&!!n,t.checked=l?t.checked:!!n,t.defaultChecked=!!n,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(t.name=o),Bg(t)}function Fg(t,e,a){e==="number"&&Uf(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function Ls(t,e,a,n){if(t=t.options,e){e={};for(var r=0;r<a.length;r++)e["$"+a[r]]=!0;for(a=0;a<t.length;a++)r=e.hasOwnProperty("$"+t[a].value),t[a].selected!==r&&(t[a].selected=r),r&&n&&(t[a].defaultSelected=!0)}else{for(a=""+ja(a),e=null,r=0;r<t.length;r++){if(t[r].value===a){t[r].selected=!0,n&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function DS(t,e,a){if(e!=null&&(e=""+ja(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+ja(a):""}function PS(t,e,a,n){if(e==null){if(n!=null){if(a!=null)throw Error(U(92));if(xu(n)){if(1<n.length)throw Error(U(93));n=n[0]}a=n}a==null&&(a=""),e=a}a=ja(e),t.defaultValue=a,n=t.textContent,n===a&&n!==""&&n!==null&&(t.value=n),Bg(t)}function Ns(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var cR=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Xb(t,e,a){var n=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":n?t.setProperty(e,a):typeof a!="number"||a===0||cR.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function NS(t,e,a){if(e!=null&&typeof e!="object")throw Error(U(62));if(t=t.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="");for(var r in e)n=e[r],e.hasOwnProperty(r)&&a[r]!==n&&Xb(t,r,n)}else for(var i in e)e.hasOwnProperty(i)&&Xb(t,i,e[i])}function ky(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var dR=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),fR=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function bf(t){return fR.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function tr(){}var zg=null;function Ry(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var gs=null,Ts=null;function Yb(t){var e=Gs(t);if(e&&(t=e.stateNode)){var a=t[ma]||null;e:switch(t=e.stateNode,e.type){case"input":if(Ug(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Qa(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var n=a[e];if(n!==t&&n.form===t.form){var r=n[ma]||null;if(!r)throw Error(U(90));Ug(n,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(e=0;e<a.length;e++)n=a[e],n.form===t.form&&kS(n)}break e;case"textarea":DS(t,a.value,a.defaultValue);break e;case"select":e=a.value,e!=null&&Ls(t,!!a.multiple,e,!1)}}}var tg=!1;function MS(t,e,a){if(tg)return t(e,a);tg=!0;try{var n=t(e);return n}finally{if(tg=!1,(gs!==null||Ts!==null)&&(wh(),gs&&(e=gs,t=Ts,Ts=gs=null,Yb(e),t)))for(e=0;e<t.length;e++)Yb(t[e])}}function Bu(t,e){var a=t.stateNode;if(a===null)return null;var n=a[ma]||null;if(n===null)return null;a=n[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(t=t.type,n=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!n;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(U(231,e,typeof a));return a}var or=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),qg=!1;if(or)try{ls={},Object.defineProperty(ls,"passive",{get:function(){qg=!0}}),window.addEventListener("test",ls,ls),window.removeEventListener("test",ls,ls)}catch{qg=!1}var ls,Yr=null,Dy=null,wf=null;function OS(){if(wf)return wf;var t,e=Dy,a=e.length,n,r="value"in Yr?Yr.value:Yr.textContent,i=r.length;for(t=0;t<a&&e[t]===r[t];t++);var o=a-t;for(n=1;n<=o&&e[a-n]===r[i-n];n++);return wf=r.slice(t,1<n?1-n:void 0)}function Sf(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function sf(){return!0}function Zb(){return!1}function ga(t){function e(a,n,r,i,o){this._reactName=a,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var l in t)t.hasOwnProperty(l)&&(a=t[l],this[l]=a?a(i):i[l]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?sf:Zb,this.isPropagationStopped=Zb,this}return Ke(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=sf)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=sf)},persist:function(){},isPersistent:sf}),e}var fo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},dh=ga(fo),ac=Ke({},fo,{view:0,detail:0}),hR=ga(ac),ag,ng,hu,fh=Ke({},ac,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Py,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==hu&&(hu&&t.type==="mousemove"?(ag=t.screenX-hu.screenX,ng=t.screenY-hu.screenY):ng=ag=0,hu=t),ag)},movementY:function(t){return"movementY"in t?t.movementY:ng}}),Jb=ga(fh),pR=Ke({},fh,{dataTransfer:0}),mR=ga(pR),gR=Ke({},ac,{relatedTarget:0}),rg=ga(gR),yR=Ke({},fo,{animationName:0,elapsedTime:0,pseudoElement:0}),vR=ga(yR),IR=Ke({},fo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),xR=ga(IR),bR=Ke({},fo,{data:0}),$b=ga(bR),wR={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},SR={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_R={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function CR(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=_R[t])?!!e[t]:!1}function Py(){return CR}var LR=Ke({},ac,{key:function(t){if(t.key){var e=wR[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Sf(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?SR[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Py,charCode:function(t){return t.type==="keypress"?Sf(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Sf(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),TR=ga(LR),ER=Ke({},fh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ew=ga(ER),AR=Ke({},ac,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Py}),kR=ga(AR),RR=Ke({},fo,{propertyName:0,elapsedTime:0,pseudoElement:0}),DR=ga(RR),PR=Ke({},fh,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),NR=ga(PR),MR=Ke({},fo,{newState:0,oldState:0}),OR=ga(MR),VR=[9,13,27,32],Ny=or&&"CompositionEvent"in window,_u=null;or&&"documentMode"in document&&(_u=document.documentMode);var BR=or&&"TextEvent"in window&&!_u,VS=or&&(!Ny||_u&&8<_u&&11>=_u),tw=" ",aw=!1;function BS(t,e){switch(t){case"keyup":return VR.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function US(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ys=!1;function UR(t,e){switch(t){case"compositionend":return US(e);case"keypress":return e.which!==32?null:(aw=!0,tw);case"textInput":return t=e.data,t===tw&&aw?null:t;default:return null}}function FR(t,e){if(ys)return t==="compositionend"||!Ny&&BS(t,e)?(t=OS(),wf=Dy=Yr=null,ys=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return VS&&e.locale!=="ko"?null:e.data;default:return null}}var zR={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function nw(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!zR[t.type]:e==="textarea"}function FS(t,e,a,n){gs?Ts?Ts.push(n):Ts=[n]:gs=n,e=nh(e,"onChange"),0<e.length&&(a=new dh("onChange","change",null,a,n),t.push({event:a,listeners:e}))}var Cu=null,Uu=null;function qR(t){MC(t,0)}function hh(t){var e=bu(t);if(kS(e))return t}function rw(t,e){if(t==="change")return e}var zS=!1;or&&(or?(uf="oninput"in document,uf||(ig=document.createElement("div"),ig.setAttribute("oninput","return;"),uf=typeof ig.oninput=="function"),lf=uf):lf=!1,zS=lf&&(!document.documentMode||9<document.documentMode));var lf,uf,ig;function iw(){Cu&&(Cu.detachEvent("onpropertychange",qS),Uu=Cu=null)}function qS(t){if(t.propertyName==="value"&&hh(Uu)){var e=[];FS(e,Uu,t,Ry(t)),MS(qR,e)}}function HR(t,e,a){t==="focusin"?(iw(),Cu=e,Uu=a,Cu.attachEvent("onpropertychange",qS)):t==="focusout"&&iw()}function GR(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return hh(Uu)}function jR(t,e){if(t==="click")return hh(e)}function KR(t,e){if(t==="input"||t==="change")return hh(e)}function WR(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Ra=typeof Object.is=="function"?Object.is:WR;function Fu(t,e){if(Ra(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),n=Object.keys(e);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var r=a[n];if(!Og.call(e,r)||!Ra(t[r],e[r]))return!1}return!0}function ow(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function sw(t,e){var a=ow(t);t=0;for(var n;a;){if(a.nodeType===3){if(n=t+a.textContent.length,t<=e&&n>=e)return{node:a,offset:e-t};t=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=ow(a)}}function HS(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?HS(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function GS(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Uf(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=Uf(t.document)}return e}function My(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var QR=or&&"documentMode"in document&&11>=document.documentMode,vs=null,Hg=null,Lu=null,Gg=!1;function lw(t,e,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Gg||vs==null||vs!==Uf(n)||(n=vs,"selectionStart"in n&&My(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Lu&&Fu(Lu,n)||(Lu=n,n=nh(Hg,"onSelect"),0<n.length&&(e=new dh("onSelect","select",null,e,a),t.push({event:e,listeners:n}),e.target=vs)))}function Xi(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var Is={animationend:Xi("Animation","AnimationEnd"),animationiteration:Xi("Animation","AnimationIteration"),animationstart:Xi("Animation","AnimationStart"),transitionrun:Xi("Transition","TransitionRun"),transitionstart:Xi("Transition","TransitionStart"),transitioncancel:Xi("Transition","TransitionCancel"),transitionend:Xi("Transition","TransitionEnd")},og={},jS={};or&&(jS=document.createElement("div").style,"AnimationEvent"in window||(delete Is.animationend.animation,delete Is.animationiteration.animation,delete Is.animationstart.animation),"TransitionEvent"in window||delete Is.transitionend.transition);function ho(t){if(og[t])return og[t];if(!Is[t])return t;var e=Is[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in jS)return og[t]=e[a];return t}var KS=ho("animationend"),WS=ho("animationiteration"),QS=ho("animationstart"),XR=ho("transitionrun"),YR=ho("transitionstart"),ZR=ho("transitioncancel"),XS=ho("transitionend"),YS=new Map,jg="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");jg.push("scrollEnd");function fn(t,e){YS.set(t,e),co(e,[t])}var Ff=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ga=[],xs=0,Oy=0;function ph(){for(var t=xs,e=Oy=xs=0;e<t;){var a=Ga[e];Ga[e++]=null;var n=Ga[e];Ga[e++]=null;var r=Ga[e];Ga[e++]=null;var i=Ga[e];if(Ga[e++]=null,n!==null&&r!==null){var o=n.pending;o===null?r.next=r:(r.next=o.next,o.next=r),n.pending=r}i!==0&&ZS(a,r,i)}}function mh(t,e,a,n){Ga[xs++]=t,Ga[xs++]=e,Ga[xs++]=a,Ga[xs++]=n,Oy|=n,t.lanes|=n,t=t.alternate,t!==null&&(t.lanes|=n)}function Vy(t,e,a,n){return mh(t,e,a,n),zf(t)}function po(t,e){return mh(t,null,null,e),zf(t)}function ZS(t,e,a){t.lanes|=a;var n=t.alternate;n!==null&&(n.lanes|=a);for(var r=!1,i=t.return;i!==null;)i.childLanes|=a,n=i.alternate,n!==null&&(n.childLanes|=a),i.tag===22&&(t=i.stateNode,t===null||t._visibility&1||(r=!0)),t=i,i=i.return;return t.tag===3?(i=t.stateNode,r&&e!==null&&(r=31-Aa(a),t=i.hiddenUpdates,n=t[r],n===null?t[r]=[e]:n.push(e),e.lane=a|536870912),i):null}function zf(t){if(50<Mu)throw Mu=0,fy=null,Error(U(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var bs={};function JR(t,e,a,n){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ca(t,e,a,n){return new JR(t,e,a,n)}function By(t){return t=t.prototype,!(!t||!t.isReactComponent)}function nr(t,e){var a=t.alternate;return a===null?(a=Ca(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function JS(t,e){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function _f(t,e,a,n,r,i){var o=0;if(n=t,typeof t=="function")By(t)&&(o=1);else if(typeof t=="string")o=tP(t,a,En.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case Dg:return t=Ca(31,a,e,r),t.elementType=Dg,t.lanes=i,t;case hs:return to(a.children,r,i,e);case yS:o=8,r|=24;break;case Ag:return t=Ca(12,a,e,r|2),t.elementType=Ag,t.lanes=i,t;case kg:return t=Ca(13,a,e,r),t.elementType=kg,t.lanes=i,t;case Rg:return t=Ca(19,a,e,r),t.elementType=Rg,t.lanes=i,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case er:o=10;break e;case vS:o=9;break e;case _y:o=11;break e;case Cy:o=14;break e;case Hr:o=16,n=null;break e}o=29,a=Error(U(130,t===null?"null":typeof t,"")),n=null}return e=Ca(o,a,e,r),e.elementType=t,e.type=n,e.lanes=i,e}function to(t,e,a,n){return t=Ca(7,t,n,e),t.lanes=a,t}function sg(t,e,a){return t=Ca(6,t,null,e),t.lanes=a,t}function $S(t){var e=Ca(18,null,null,0);return e.stateNode=t,e}function lg(t,e,a){return e=Ca(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var uw=new WeakMap;function Xa(t,e){if(typeof t=="object"&&t!==null){var a=uw.get(t);return a!==void 0?a:(e={value:t,source:e,stack:Gb(e)},uw.set(t,e),e)}return{value:t,source:e,stack:Gb(e)}}var ws=[],Ss=0,qf=null,zu=0,Ka=[],Wa=0,ui=null,Cn=1,Ln="";function Jn(t,e){ws[Ss++]=zu,ws[Ss++]=qf,qf=t,zu=e}function e_(t,e,a){Ka[Wa++]=Cn,Ka[Wa++]=Ln,Ka[Wa++]=ui,ui=t;var n=Cn;t=Ln;var r=32-Aa(n)-1;n&=~(1<<r),a+=1;var i=32-Aa(e)+r;if(30<i){var o=r-r%5;i=(n&(1<<o)-1).toString(32),n>>=o,r-=o,Cn=1<<32-Aa(e)+r|a<<r|n,Ln=i+t}else Cn=1<<i|a<<r|n,Ln=t}function Uy(t){t.return!==null&&(Jn(t,1),e_(t,1,0))}function Fy(t){for(;t===qf;)qf=ws[--Ss],ws[Ss]=null,zu=ws[--Ss],ws[Ss]=null;for(;t===ui;)ui=Ka[--Wa],Ka[Wa]=null,Ln=Ka[--Wa],Ka[Wa]=null,Cn=Ka[--Wa],Ka[Wa]=null}function t_(t,e){Ka[Wa++]=Cn,Ka[Wa++]=Ln,Ka[Wa++]=ui,Cn=e.id,Ln=e.overflow,ui=t}var Gt=null,je=null,we=!1,ti=null,Ya=!1,Kg=Error(U(519));function ci(t){var e=Error(U(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw qu(Xa(e,t)),Kg}function cw(t){var e=t.stateNode,a=t.type,n=t.memoizedProps;switch(e[Ht]=t,e[ma]=n,a){case"dialog":ge("cancel",e),ge("close",e);break;case"iframe":case"object":case"embed":ge("load",e);break;case"video":case"audio":for(a=0;a<Ku.length;a++)ge(Ku[a],e);break;case"source":ge("error",e);break;case"img":case"image":case"link":ge("error",e),ge("load",e);break;case"details":ge("toggle",e);break;case"input":ge("invalid",e),RS(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":ge("invalid",e);break;case"textarea":ge("invalid",e),PS(e,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||n.suppressHydrationWarning===!0||VC(e.textContent,a)?(n.popover!=null&&(ge("beforetoggle",e),ge("toggle",e)),n.onScroll!=null&&ge("scroll",e),n.onScrollEnd!=null&&ge("scrollend",e),n.onClick!=null&&(e.onclick=tr),e=!0):e=!1,e||ci(t,!0)}function dw(t){for(Gt=t.return;Gt;)switch(Gt.tag){case 5:case 31:case 13:Ya=!1;return;case 27:case 3:Ya=!0;return;default:Gt=Gt.return}}function us(t){if(t!==Gt)return!1;if(!we)return dw(t),we=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||yy(t.type,t.memoizedProps)),a=!a),a&&je&&ci(t),dw(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(U(317));je=$w(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(U(317));je=$w(t)}else e===27?(e=je,pi(t.type)?(t=by,by=null,je=t):je=e):je=Gt?Ja(t.stateNode.nextSibling):null;return!0}function io(){je=Gt=null,we=!1}function ug(){var t=ti;return t!==null&&(ha===null?ha=t:ha.push.apply(ha,t),ti=null),t}function qu(t){ti===null?ti=[t]:ti.push(t)}var Wg=An(null),mo=null,ar=null;function jr(t,e,a){Fe(Wg,e._currentValue),e._currentValue=a}function rr(t){t._currentValue=Wg.current,Nt(Wg)}function Qg(t,e,a){for(;t!==null;){var n=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),t===a)break;t=t.return}}function Xg(t,e,a,n){var r=t.child;for(r!==null&&(r.return=t);r!==null;){var i=r.dependencies;if(i!==null){var o=r.child;i=i.firstContext;e:for(;i!==null;){var l=i;i=r;for(var u=0;u<e.length;u++)if(l.context===e[u]){i.lanes|=a,l=i.alternate,l!==null&&(l.lanes|=a),Qg(i.return,a,t),n||(o=null);break e}i=l.next}}else if(r.tag===18){if(o=r.return,o===null)throw Error(U(341));o.lanes|=a,i=o.alternate,i!==null&&(i.lanes|=a),Qg(o,a,t),o=null}else o=r.child;if(o!==null)o.return=r;else for(o=r;o!==null;){if(o===t){o=null;break}if(r=o.sibling,r!==null){r.return=o.return,o=r;break}o=o.return}r=o}}function js(t,e,a,n){t=null;for(var r=e,i=!1;r!==null;){if(!i){if((r.flags&524288)!==0)i=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var o=r.alternate;if(o===null)throw Error(U(387));if(o=o.memoizedProps,o!==null){var l=r.type;Ra(r.pendingProps.value,o.value)||(t!==null?t.push(l):t=[l])}}else if(r===Mf.current){if(o=r.alternate,o===null)throw Error(U(387));o.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(t!==null?t.push(Qu):t=[Qu])}r=r.return}t!==null&&Xg(e,t,a,n),e.flags|=262144}function Hf(t){for(t=t.firstContext;t!==null;){if(!Ra(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function oo(t){mo=t,ar=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function jt(t){return a_(mo,t)}function cf(t,e){return mo===null&&oo(t),a_(t,e)}function a_(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},ar===null){if(t===null)throw Error(U(308));ar=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else ar=ar.next=e;return a}var $R=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,n){t.push(n)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},eD=St.unstable_scheduleCallback,tD=St.unstable_NormalPriority,pt={$$typeof:er,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function zy(){return{controller:new $R,data:new Map,refCount:0}}function nc(t){t.refCount--,t.refCount===0&&eD(tD,function(){t.controller.abort()})}var Tu=null,Yg=0,Ms=0,Es=null;function aD(t,e){if(Tu===null){var a=Tu=[];Yg=0,Ms=fv(),Es={status:"pending",value:void 0,then:function(n){a.push(n)}}}return Yg++,e.then(fw,fw),e}function fw(){if(--Yg===0&&Tu!==null){Es!==null&&(Es.status="fulfilled");var t=Tu;Tu=null,Ms=0,Es=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function nD(t,e){var a=[],n={status:"pending",value:null,reason:null,then:function(r){a.push(r)}};return t.then(function(){n.status="fulfilled",n.value=e;for(var r=0;r<a.length;r++)(0,a[r])(e)},function(r){for(n.status="rejected",n.reason=r,r=0;r<a.length;r++)(0,a[r])(void 0)}),n}var hw=se.S;se.S=function(t,e){gC=Ta(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&aD(t,e),hw!==null&&hw(t,e)};var ao=An(null);function qy(){var t=ao.current;return t!==null?t:Be.pooledCache}function Cf(t,e){e===null?Fe(ao,ao.current):Fe(ao,e.pool)}function n_(){var t=qy();return t===null?null:{parent:pt._currentValue,pool:t}}var Ks=Error(U(460)),Hy=Error(U(474)),gh=Error(U(542)),Gf={then:function(){}};function pw(t){return t=t.status,t==="fulfilled"||t==="rejected"}function r_(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(tr,tr),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,gw(t),t;default:if(typeof e.status=="string")e.then(tr,tr);else{if(t=Be,t!==null&&100<t.shellSuspendCounter)throw Error(U(482));t=e,t.status="pending",t.then(function(n){if(e.status==="pending"){var r=e;r.status="fulfilled",r.value=n}},function(n){if(e.status==="pending"){var r=e;r.status="rejected",r.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,gw(t),t}throw no=e,Ks}}function Ji(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(no=a,Ks):a}}var no=null;function mw(){if(no===null)throw Error(U(459));var t=no;return no=null,t}function gw(t){if(t===Ks||t===gh)throw Error(U(483))}var As=null,Hu=0;function df(t){var e=Hu;return Hu+=1,As===null&&(As=[]),r_(As,t,e)}function pu(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function ff(t,e){throw e.$$typeof===H2?Error(U(525)):(t=Object.prototype.toString.call(e),Error(U(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function i_(t){function e(I,g){if(t){var S=I.deletions;S===null?(I.deletions=[g],I.flags|=16):S.push(g)}}function a(I,g){if(!t)return null;for(;g!==null;)e(I,g),g=g.sibling;return null}function n(I){for(var g=new Map;I!==null;)I.key!==null?g.set(I.key,I):g.set(I.index,I),I=I.sibling;return g}function r(I,g){return I=nr(I,g),I.index=0,I.sibling=null,I}function i(I,g,S){return I.index=S,t?(S=I.alternate,S!==null?(S=S.index,S<g?(I.flags|=67108866,g):S):(I.flags|=67108866,g)):(I.flags|=1048576,g)}function o(I){return t&&I.alternate===null&&(I.flags|=67108866),I}function l(I,g,S,k){return g===null||g.tag!==6?(g=sg(S,I.mode,k),g.return=I,g):(g=r(g,S),g.return=I,g)}function u(I,g,S,k){var V=S.type;return V===hs?f(I,g,S.props.children,k,S.key):g!==null&&(g.elementType===V||typeof V=="object"&&V!==null&&V.$$typeof===Hr&&Ji(V)===g.type)?(g=r(g,S.props),pu(g,S),g.return=I,g):(g=_f(S.type,S.key,S.props,null,I.mode,k),pu(g,S),g.return=I,g)}function c(I,g,S,k){return g===null||g.tag!==4||g.stateNode.containerInfo!==S.containerInfo||g.stateNode.implementation!==S.implementation?(g=lg(S,I.mode,k),g.return=I,g):(g=r(g,S.children||[]),g.return=I,g)}function f(I,g,S,k,V){return g===null||g.tag!==7?(g=to(S,I.mode,k,V),g.return=I,g):(g=r(g,S),g.return=I,g)}function p(I,g,S){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=sg(""+g,I.mode,S),g.return=I,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case tf:return S=_f(g.type,g.key,g.props,null,I.mode,S),pu(S,g),S.return=I,S;case Iu:return g=lg(g,I.mode,S),g.return=I,g;case Hr:return g=Ji(g),p(I,g,S)}if(xu(g)||fu(g))return g=to(g,I.mode,S,null),g.return=I,g;if(typeof g.then=="function")return p(I,df(g),S);if(g.$$typeof===er)return p(I,cf(I,g),S);ff(I,g)}return null}function m(I,g,S,k){var V=g!==null?g.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return V!==null?null:l(I,g,""+S,k);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case tf:return S.key===V?u(I,g,S,k):null;case Iu:return S.key===V?c(I,g,S,k):null;case Hr:return S=Ji(S),m(I,g,S,k)}if(xu(S)||fu(S))return V!==null?null:f(I,g,S,k,null);if(typeof S.then=="function")return m(I,g,df(S),k);if(S.$$typeof===er)return m(I,g,cf(I,S),k);ff(I,S)}return null}function y(I,g,S,k,V){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return I=I.get(S)||null,l(g,I,""+k,V);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case tf:return I=I.get(k.key===null?S:k.key)||null,u(g,I,k,V);case Iu:return I=I.get(k.key===null?S:k.key)||null,c(g,I,k,V);case Hr:return k=Ji(k),y(I,g,S,k,V)}if(xu(k)||fu(k))return I=I.get(S)||null,f(g,I,k,V,null);if(typeof k.then=="function")return y(I,g,S,df(k),V);if(k.$$typeof===er)return y(I,g,S,cf(g,k),V);ff(g,k)}return null}function E(I,g,S,k){for(var V=null,q=null,b=g,v=g=0,w=null;b!==null&&v<S.length;v++){b.index>v?(w=b,b=null):w=b.sibling;var C=m(I,b,S[v],k);if(C===null){b===null&&(b=w);break}t&&b&&C.alternate===null&&e(I,b),g=i(C,g,v),q===null?V=C:q.sibling=C,q=C,b=w}if(v===S.length)return a(I,b),we&&Jn(I,v),V;if(b===null){for(;v<S.length;v++)b=p(I,S[v],k),b!==null&&(g=i(b,g,v),q===null?V=b:q.sibling=b,q=b);return we&&Jn(I,v),V}for(b=n(b);v<S.length;v++)w=y(b,I,v,S[v],k),w!==null&&(t&&w.alternate!==null&&b.delete(w.key===null?v:w.key),g=i(w,g,v),q===null?V=w:q.sibling=w,q=w);return t&&b.forEach(function(L){return e(I,L)}),we&&Jn(I,v),V}function A(I,g,S,k){if(S==null)throw Error(U(151));for(var V=null,q=null,b=g,v=g=0,w=null,C=S.next();b!==null&&!C.done;v++,C=S.next()){b.index>v?(w=b,b=null):w=b.sibling;var L=m(I,b,C.value,k);if(L===null){b===null&&(b=w);break}t&&b&&L.alternate===null&&e(I,b),g=i(L,g,v),q===null?V=L:q.sibling=L,q=L,b=w}if(C.done)return a(I,b),we&&Jn(I,v),V;if(b===null){for(;!C.done;v++,C=S.next())C=p(I,C.value,k),C!==null&&(g=i(C,g,v),q===null?V=C:q.sibling=C,q=C);return we&&Jn(I,v),V}for(b=n(b);!C.done;v++,C=S.next())C=y(b,I,v,C.value,k),C!==null&&(t&&C.alternate!==null&&b.delete(C.key===null?v:C.key),g=i(C,g,v),q===null?V=C:q.sibling=C,q=C);return t&&b.forEach(function(R){return e(I,R)}),we&&Jn(I,v),V}function T(I,g,S,k){if(typeof S=="object"&&S!==null&&S.type===hs&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case tf:e:{for(var V=S.key;g!==null;){if(g.key===V){if(V=S.type,V===hs){if(g.tag===7){a(I,g.sibling),k=r(g,S.props.children),k.return=I,I=k;break e}}else if(g.elementType===V||typeof V=="object"&&V!==null&&V.$$typeof===Hr&&Ji(V)===g.type){a(I,g.sibling),k=r(g,S.props),pu(k,S),k.return=I,I=k;break e}a(I,g);break}else e(I,g);g=g.sibling}S.type===hs?(k=to(S.props.children,I.mode,k,S.key),k.return=I,I=k):(k=_f(S.type,S.key,S.props,null,I.mode,k),pu(k,S),k.return=I,I=k)}return o(I);case Iu:e:{for(V=S.key;g!==null;){if(g.key===V)if(g.tag===4&&g.stateNode.containerInfo===S.containerInfo&&g.stateNode.implementation===S.implementation){a(I,g.sibling),k=r(g,S.children||[]),k.return=I,I=k;break e}else{a(I,g);break}else e(I,g);g=g.sibling}k=lg(S,I.mode,k),k.return=I,I=k}return o(I);case Hr:return S=Ji(S),T(I,g,S,k)}if(xu(S))return E(I,g,S,k);if(fu(S)){if(V=fu(S),typeof V!="function")throw Error(U(150));return S=V.call(S),A(I,g,S,k)}if(typeof S.then=="function")return T(I,g,df(S),k);if(S.$$typeof===er)return T(I,g,cf(I,S),k);ff(I,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,g!==null&&g.tag===6?(a(I,g.sibling),k=r(g,S),k.return=I,I=k):(a(I,g),k=sg(S,I.mode,k),k.return=I,I=k),o(I)):a(I,g)}return function(I,g,S,k){try{Hu=0;var V=T(I,g,S,k);return As=null,V}catch(b){if(b===Ks||b===gh)throw b;var q=Ca(29,b,null,I.mode);return q.lanes=k,q.return=I,q}}}var so=i_(!0),o_=i_(!1),Gr=!1;function Gy(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Zg(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ai(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ni(t,e,a){var n=t.updateQueue;if(n===null)return null;if(n=n.shared,(Ee&2)!==0){var r=n.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),n.pending=e,e=zf(t),ZS(t,null,a),e}return mh(t,n,e,a),zf(t)}function Eu(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,_S(t,a)}}function cg(t,e){var a=t.updateQueue,n=t.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var r=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var o={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?r=i=o:i=i.next=o,a=a.next}while(a!==null);i===null?r=i=e:i=i.next=e}else r=i=e;a={baseState:n.baseState,firstBaseUpdate:r,lastBaseUpdate:i,shared:n.shared,callbacks:n.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var Jg=!1;function Au(){if(Jg){var t=Es;if(t!==null)throw t}}function ku(t,e,a,n){Jg=!1;var r=t.updateQueue;Gr=!1;var i=r.firstBaseUpdate,o=r.lastBaseUpdate,l=r.shared.pending;if(l!==null){r.shared.pending=null;var u=l,c=u.next;u.next=null,o===null?i=c:o.next=c,o=u;var f=t.alternate;f!==null&&(f=f.updateQueue,l=f.lastBaseUpdate,l!==o&&(l===null?f.firstBaseUpdate=c:l.next=c,f.lastBaseUpdate=u))}if(i!==null){var p=r.baseState;o=0,f=c=u=null,l=i;do{var m=l.lane&-536870913,y=m!==l.lane;if(y?(ve&m)===m:(n&m)===m){m!==0&&m===Ms&&(Jg=!0),f!==null&&(f=f.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var E=t,A=l;m=e;var T=a;switch(A.tag){case 1:if(E=A.payload,typeof E=="function"){p=E.call(T,p,m);break e}p=E;break e;case 3:E.flags=E.flags&-65537|128;case 0:if(E=A.payload,m=typeof E=="function"?E.call(T,p,m):E,m==null)break e;p=Ke({},p,m);break e;case 2:Gr=!0}}m=l.callback,m!==null&&(t.flags|=64,y&&(t.flags|=8192),y=r.callbacks,y===null?r.callbacks=[m]:y.push(m))}else y={lane:m,tag:l.tag,payload:l.payload,callback:l.callback,next:null},f===null?(c=f=y,u=p):f=f.next=y,o|=m;if(l=l.next,l===null){if(l=r.shared.pending,l===null)break;y=l,l=y.next,y.next=null,r.lastBaseUpdate=y,r.shared.pending=null}}while(!0);f===null&&(u=p),r.baseState=u,r.firstBaseUpdate=c,r.lastBaseUpdate=f,i===null&&(r.shared.lanes=0),fi|=o,t.lanes=o,t.memoizedState=p}}function s_(t,e){if(typeof t!="function")throw Error(U(191,t));t.call(e)}function l_(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)s_(a[t],e)}var Os=An(null),jf=An(0);function yw(t,e){t=cr,Fe(jf,t),Fe(Os,e),cr=t|e.baseLanes}function $g(){Fe(jf,cr),Fe(Os,Os.current)}function jy(){cr=jf.current,Nt(Os),Nt(jf)}var Da=An(null),Za=null;function Kr(t){var e=t.alternate;Fe(ot,ot.current&1),Fe(Da,t),Za===null&&(e===null||Os.current!==null||e.memoizedState!==null)&&(Za=t)}function ey(t){Fe(ot,ot.current),Fe(Da,t),Za===null&&(Za=t)}function u_(t){t.tag===22?(Fe(ot,ot.current),Fe(Da,t),Za===null&&(Za=t)):Wr(t)}function Wr(){Fe(ot,ot.current),Fe(Da,Da.current)}function _a(t){Nt(Da),Za===t&&(Za=null),Nt(ot)}var ot=An(0);function Kf(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Iy(a)||xy(a)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var sr=0,de=null,Me=null,ft=null,Wf=!1,ks=!1,lo=!1,Qf=0,Gu=0,Rs=null,rD=0;function tt(){throw Error(U(321))}function Ky(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!Ra(t[a],e[a]))return!1;return!0}function Wy(t,e,a,n,r,i){return sr=i,de=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,se.H=t===null||t.memoizedState===null?F_:rv,lo=!1,i=a(n,r),lo=!1,ks&&(i=d_(e,a,n,r)),c_(t),i}function c_(t){se.H=ju;var e=Me!==null&&Me.next!==null;if(sr=0,ft=Me=de=null,Wf=!1,Gu=0,Rs=null,e)throw Error(U(300));t===null||mt||(t=t.dependencies,t!==null&&Hf(t)&&(mt=!0))}function d_(t,e,a,n){de=t;var r=0;do{if(ks&&(Rs=null),Gu=0,ks=!1,25<=r)throw Error(U(301));if(r+=1,ft=Me=null,t.updateQueue!=null){var i=t.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}se.H=z_,i=e(a,n)}while(ks);return i}function iD(){var t=se.H,e=t.useState()[0];return e=typeof e.then=="function"?rc(e):e,t=t.useState()[0],(Me!==null?Me.memoizedState:null)!==t&&(de.flags|=1024),e}function Qy(){var t=Qf!==0;return Qf=0,t}function Xy(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function Yy(t){if(Wf){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Wf=!1}sr=0,ft=Me=de=null,ks=!1,Gu=Qf=0,Rs=null}function sa(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ft===null?de.memoizedState=ft=t:ft=ft.next=t,ft}function st(){if(Me===null){var t=de.alternate;t=t!==null?t.memoizedState:null}else t=Me.next;var e=ft===null?de.memoizedState:ft.next;if(e!==null)ft=e,Me=t;else{if(t===null)throw de.alternate===null?Error(U(467)):Error(U(310));Me=t,t={memoizedState:Me.memoizedState,baseState:Me.baseState,baseQueue:Me.baseQueue,queue:Me.queue,next:null},ft===null?de.memoizedState=ft=t:ft=ft.next=t}return ft}function yh(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function rc(t){var e=Gu;return Gu+=1,Rs===null&&(Rs=[]),t=r_(Rs,t,e),e=de,(ft===null?e.memoizedState:ft.next)===null&&(e=e.alternate,se.H=e===null||e.memoizedState===null?F_:rv),t}function vh(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return rc(t);if(t.$$typeof===er)return jt(t)}throw Error(U(438,String(t)))}function Zy(t){var e=null,a=de.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var n=de.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(r){return r.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=yh(),de.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),n=0;n<t;n++)a[n]=G2;return e.index++,a}function lr(t,e){return typeof e=="function"?e(t):e}function Lf(t){var e=st();return Jy(e,Me,t)}function Jy(t,e,a){var n=t.queue;if(n===null)throw Error(U(311));n.lastRenderedReducer=a;var r=t.baseQueue,i=n.pending;if(i!==null){if(r!==null){var o=r.next;r.next=i.next,i.next=o}e.baseQueue=r=i,n.pending=null}if(i=t.baseState,r===null)t.memoizedState=i;else{e=r.next;var l=o=null,u=null,c=e,f=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(ve&p)===p:(sr&p)===p){var m=c.revertLane;if(m===0)u!==null&&(u=u.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===Ms&&(f=!0);else if((sr&m)===m){c=c.next,m===Ms&&(f=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},u===null?(l=u=p,o=i):u=u.next=p,de.lanes|=m,fi|=m;p=c.action,lo&&a(i,p),i=c.hasEagerState?c.eagerState:a(i,p)}else m={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},u===null?(l=u=m,o=i):u=u.next=m,de.lanes|=p,fi|=p;c=c.next}while(c!==null&&c!==e);if(u===null?o=i:u.next=l,!Ra(i,t.memoizedState)&&(mt=!0,f&&(a=Es,a!==null)))throw a;t.memoizedState=i,t.baseState=o,t.baseQueue=u,n.lastRenderedState=i}return r===null&&(n.lanes=0),[t.memoizedState,n.dispatch]}function dg(t){var e=st(),a=e.queue;if(a===null)throw Error(U(311));a.lastRenderedReducer=t;var n=a.dispatch,r=a.pending,i=e.memoizedState;if(r!==null){a.pending=null;var o=r=r.next;do i=t(i,o.action),o=o.next;while(o!==r);Ra(i,e.memoizedState)||(mt=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),a.lastRenderedState=i}return[i,n]}function f_(t,e,a){var n=de,r=st(),i=we;if(i){if(a===void 0)throw Error(U(407));a=a()}else a=e();var o=!Ra((Me||r).memoizedState,a);if(o&&(r.memoizedState=a,mt=!0),r=r.queue,$y(m_.bind(null,n,r,t),[t]),r.getSnapshot!==e||o||ft!==null&&ft.memoizedState.tag&1){if(n.flags|=2048,Vs(9,{destroy:void 0},p_.bind(null,n,r,a,e),null),Be===null)throw Error(U(349));i||(sr&127)!==0||h_(n,e,a)}return a}function h_(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=de.updateQueue,e===null?(e=yh(),de.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function p_(t,e,a,n){e.value=a,e.getSnapshot=n,g_(e)&&y_(t)}function m_(t,e,a){return a(function(){g_(e)&&y_(t)})}function g_(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!Ra(t,a)}catch{return!0}}function y_(t){var e=po(t,2);e!==null&&pa(e,t,2)}function ty(t){var e=sa();if(typeof t=="function"){var a=t;if(t=a(),lo){Xr(!0);try{a()}finally{Xr(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:lr,lastRenderedState:t},e}function v_(t,e,a,n){return t.baseState=a,Jy(t,Me,typeof n=="function"?n:lr)}function oD(t,e,a,n,r){if(xh(t))throw Error(U(485));if(t=e.action,t!==null){var i={payload:r,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){i.listeners.push(o)}};se.T!==null?a(!0):i.isTransition=!1,n(i),a=e.pending,a===null?(i.next=e.pending=i,I_(e,i)):(i.next=a.next,e.pending=a.next=i)}}function I_(t,e){var a=e.action,n=e.payload,r=t.state;if(e.isTransition){var i=se.T,o={};se.T=o;try{var l=a(r,n),u=se.S;u!==null&&u(o,l),vw(t,e,l)}catch(c){ay(t,e,c)}finally{i!==null&&o.types!==null&&(i.types=o.types),se.T=i}}else try{i=a(r,n),vw(t,e,i)}catch(c){ay(t,e,c)}}function vw(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){Iw(t,e,n)},function(n){return ay(t,e,n)}):Iw(t,e,a)}function Iw(t,e,a){e.status="fulfilled",e.value=a,x_(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,I_(t,a)))}function ay(t,e,a){var n=t.pending;if(t.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=a,x_(e),e=e.next;while(e!==n)}t.action=null}function x_(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function b_(t,e){return e}function xw(t,e){if(we){var a=Be.formState;if(a!==null){e:{var n=de;if(we){if(je){t:{for(var r=je,i=Ya;r.nodeType!==8;){if(!i){r=null;break t}if(r=Ja(r.nextSibling),r===null){r=null;break t}}i=r.data,r=i==="F!"||i==="F"?r:null}if(r){je=Ja(r.nextSibling),n=r.data==="F!";break e}}ci(n)}n=!1}n&&(e=a[0])}}return a=sa(),a.memoizedState=a.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:b_,lastRenderedState:e},a.queue=n,a=V_.bind(null,de,n),n.dispatch=a,n=ty(!1),i=nv.bind(null,de,!1,n.queue),n=sa(),r={state:e,dispatch:null,action:t,pending:null},n.queue=r,a=oD.bind(null,de,r,i,a),r.dispatch=a,n.memoizedState=t,[e,a,!1]}function bw(t){var e=st();return w_(e,Me,t)}function w_(t,e,a){if(e=Jy(t,e,b_)[0],t=Lf(lr)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=rc(e)}catch(o){throw o===Ks?gh:o}else n=e;e=st();var r=e.queue,i=r.dispatch;return a!==e.memoizedState&&(de.flags|=2048,Vs(9,{destroy:void 0},sD.bind(null,r,a),null)),[n,i,t]}function sD(t,e){t.action=e}function ww(t){var e=st(),a=Me;if(a!==null)return w_(e,a,t);st(),e=e.memoizedState,a=st();var n=a.queue.dispatch;return a.memoizedState=t,[e,n,!1]}function Vs(t,e,a,n){return t={tag:t,create:a,deps:n,inst:e,next:null},e=de.updateQueue,e===null&&(e=yh(),de.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(n=a.next,a.next=t,t.next=n,e.lastEffect=t),t}function S_(){return st().memoizedState}function Tf(t,e,a,n){var r=sa();de.flags|=t,r.memoizedState=Vs(1|e,{destroy:void 0},a,n===void 0?null:n)}function Ih(t,e,a,n){var r=st();n=n===void 0?null:n;var i=r.memoizedState.inst;Me!==null&&n!==null&&Ky(n,Me.memoizedState.deps)?r.memoizedState=Vs(e,i,a,n):(de.flags|=t,r.memoizedState=Vs(1|e,i,a,n))}function Sw(t,e){Tf(8390656,8,t,e)}function $y(t,e){Ih(2048,8,t,e)}function lD(t){de.flags|=4;var e=de.updateQueue;if(e===null)e=yh(),de.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function __(t){var e=st().memoizedState;return lD({ref:e,nextImpl:t}),function(){if((Ee&2)!==0)throw Error(U(440));return e.impl.apply(void 0,arguments)}}function C_(t,e){return Ih(4,2,t,e)}function L_(t,e){return Ih(4,4,t,e)}function T_(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function E_(t,e,a){a=a!=null?a.concat([t]):null,Ih(4,4,T_.bind(null,e,t),a)}function ev(){}function A_(t,e){var a=st();e=e===void 0?null:e;var n=a.memoizedState;return e!==null&&Ky(e,n[1])?n[0]:(a.memoizedState=[t,e],t)}function k_(t,e){var a=st();e=e===void 0?null:e;var n=a.memoizedState;if(e!==null&&Ky(e,n[1]))return n[0];if(n=t(),lo){Xr(!0);try{t()}finally{Xr(!1)}}return a.memoizedState=[n,e],n}function tv(t,e,a){return a===void 0||(sr&1073741824)!==0&&(ve&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=vC(),de.lanes|=t,fi|=t,a)}function R_(t,e,a,n){return Ra(a,e)?a:Os.current!==null?(t=tv(t,a,n),Ra(t,e)||(mt=!0),t):(sr&42)===0||(sr&1073741824)!==0&&(ve&261930)===0?(mt=!0,t.memoizedState=a):(t=vC(),de.lanes|=t,fi|=t,e)}function D_(t,e,a,n,r){var i=Ae.p;Ae.p=i!==0&&8>i?i:8;var o=se.T,l={};se.T=l,nv(t,!1,e,a);try{var u=r(),c=se.S;if(c!==null&&c(l,u),u!==null&&typeof u=="object"&&typeof u.then=="function"){var f=nD(u,n);Ru(t,e,f,ka(t))}else Ru(t,e,n,ka(t))}catch(p){Ru(t,e,{then:function(){},status:"rejected",reason:p},ka())}finally{Ae.p=i,o!==null&&l.types!==null&&(o.types=l.types),se.T=o}}function uD(){}function ny(t,e,a,n){if(t.tag!==5)throw Error(U(476));var r=P_(t).queue;D_(t,r,e,eo,a===null?uD:function(){return N_(t),a(n)})}function P_(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:eo,baseState:eo,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:lr,lastRenderedState:eo},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:lr,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function N_(t){var e=P_(t);e.next===null&&(e=t.alternate.memoizedState),Ru(t,e.next.queue,{},ka())}function av(){return jt(Qu)}function M_(){return st().memoizedState}function O_(){return st().memoizedState}function cD(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=ka();t=ai(a);var n=ni(e,t,a);n!==null&&(pa(n,e,a),Eu(n,e,a)),e={cache:zy()},t.payload=e;return}e=e.return}}function dD(t,e,a){var n=ka();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},xh(t)?B_(e,a):(a=Vy(t,e,a,n),a!==null&&(pa(a,t,n),U_(a,e,n)))}function V_(t,e,a){var n=ka();Ru(t,e,a,n)}function Ru(t,e,a,n){var r={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(xh(t))B_(e,r);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var o=e.lastRenderedState,l=i(o,a);if(r.hasEagerState=!0,r.eagerState=l,Ra(l,o))return mh(t,e,r,0),Be===null&&ph(),!1}catch{}if(a=Vy(t,e,r,n),a!==null)return pa(a,t,n),U_(a,e,n),!0}return!1}function nv(t,e,a,n){if(n={lane:2,revertLane:fv(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},xh(t)){if(e)throw Error(U(479))}else e=Vy(t,a,n,2),e!==null&&pa(e,t,2)}function xh(t){var e=t.alternate;return t===de||e!==null&&e===de}function B_(t,e){ks=Wf=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function U_(t,e,a){if((a&4194048)!==0){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,_S(t,a)}}var ju={readContext:jt,use:vh,useCallback:tt,useContext:tt,useEffect:tt,useImperativeHandle:tt,useLayoutEffect:tt,useInsertionEffect:tt,useMemo:tt,useReducer:tt,useRef:tt,useState:tt,useDebugValue:tt,useDeferredValue:tt,useTransition:tt,useSyncExternalStore:tt,useId:tt,useHostTransitionStatus:tt,useFormState:tt,useActionState:tt,useOptimistic:tt,useMemoCache:tt,useCacheRefresh:tt};ju.useEffectEvent=tt;var F_={readContext:jt,use:vh,useCallback:function(t,e){return sa().memoizedState=[t,e===void 0?null:e],t},useContext:jt,useEffect:Sw,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,Tf(4194308,4,T_.bind(null,e,t),a)},useLayoutEffect:function(t,e){return Tf(4194308,4,t,e)},useInsertionEffect:function(t,e){Tf(4,2,t,e)},useMemo:function(t,e){var a=sa();e=e===void 0?null:e;var n=t();if(lo){Xr(!0);try{t()}finally{Xr(!1)}}return a.memoizedState=[n,e],n},useReducer:function(t,e,a){var n=sa();if(a!==void 0){var r=a(e);if(lo){Xr(!0);try{a(e)}finally{Xr(!1)}}}else r=e;return n.memoizedState=n.baseState=r,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:r},n.queue=t,t=t.dispatch=dD.bind(null,de,t),[n.memoizedState,t]},useRef:function(t){var e=sa();return t={current:t},e.memoizedState=t},useState:function(t){t=ty(t);var e=t.queue,a=V_.bind(null,de,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:ev,useDeferredValue:function(t,e){var a=sa();return tv(a,t,e)},useTransition:function(){var t=ty(!1);return t=D_.bind(null,de,t.queue,!0,!1),sa().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var n=de,r=sa();if(we){if(a===void 0)throw Error(U(407));a=a()}else{if(a=e(),Be===null)throw Error(U(349));(ve&127)!==0||h_(n,e,a)}r.memoizedState=a;var i={value:a,getSnapshot:e};return r.queue=i,Sw(m_.bind(null,n,i,t),[t]),n.flags|=2048,Vs(9,{destroy:void 0},p_.bind(null,n,i,a,e),null),a},useId:function(){var t=sa(),e=Be.identifierPrefix;if(we){var a=Ln,n=Cn;a=(n&~(1<<32-Aa(n)-1)).toString(32)+a,e="_"+e+"R_"+a,a=Qf++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=rD++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:av,useFormState:xw,useActionState:xw,useOptimistic:function(t){var e=sa();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=nv.bind(null,de,!0,a),a.dispatch=e,[t,e]},useMemoCache:Zy,useCacheRefresh:function(){return sa().memoizedState=cD.bind(null,de)},useEffectEvent:function(t){var e=sa(),a={impl:t};return e.memoizedState=a,function(){if((Ee&2)!==0)throw Error(U(440));return a.impl.apply(void 0,arguments)}}},rv={readContext:jt,use:vh,useCallback:A_,useContext:jt,useEffect:$y,useImperativeHandle:E_,useInsertionEffect:C_,useLayoutEffect:L_,useMemo:k_,useReducer:Lf,useRef:S_,useState:function(){return Lf(lr)},useDebugValue:ev,useDeferredValue:function(t,e){var a=st();return R_(a,Me.memoizedState,t,e)},useTransition:function(){var t=Lf(lr)[0],e=st().memoizedState;return[typeof t=="boolean"?t:rc(t),e]},useSyncExternalStore:f_,useId:M_,useHostTransitionStatus:av,useFormState:bw,useActionState:bw,useOptimistic:function(t,e){var a=st();return v_(a,Me,t,e)},useMemoCache:Zy,useCacheRefresh:O_};rv.useEffectEvent=__;var z_={readContext:jt,use:vh,useCallback:A_,useContext:jt,useEffect:$y,useImperativeHandle:E_,useInsertionEffect:C_,useLayoutEffect:L_,useMemo:k_,useReducer:dg,useRef:S_,useState:function(){return dg(lr)},useDebugValue:ev,useDeferredValue:function(t,e){var a=st();return Me===null?tv(a,t,e):R_(a,Me.memoizedState,t,e)},useTransition:function(){var t=dg(lr)[0],e=st().memoizedState;return[typeof t=="boolean"?t:rc(t),e]},useSyncExternalStore:f_,useId:M_,useHostTransitionStatus:av,useFormState:ww,useActionState:ww,useOptimistic:function(t,e){var a=st();return Me!==null?v_(a,Me,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Zy,useCacheRefresh:O_};z_.useEffectEvent=__;function fg(t,e,a,n){e=t.memoizedState,a=a(n,e),a=a==null?e:Ke({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var ry={enqueueSetState:function(t,e,a){t=t._reactInternals;var n=ka(),r=ai(n);r.payload=e,a!=null&&(r.callback=a),e=ni(t,r,n),e!==null&&(pa(e,t,n),Eu(e,t,n))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var n=ka(),r=ai(n);r.tag=1,r.payload=e,a!=null&&(r.callback=a),e=ni(t,r,n),e!==null&&(pa(e,t,n),Eu(e,t,n))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=ka(),n=ai(a);n.tag=2,e!=null&&(n.callback=e),e=ni(t,n,a),e!==null&&(pa(e,t,a),Eu(e,t,a))}};function _w(t,e,a,n,r,i,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(n,i,o):e.prototype&&e.prototype.isPureReactComponent?!Fu(a,n)||!Fu(r,i):!0}function Cw(t,e,a,n){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,n),e.state!==t&&ry.enqueueReplaceState(e,e.state,null)}function uo(t,e){var a=e;if("ref"in e){a={};for(var n in e)n!=="ref"&&(a[n]=e[n])}if(t=t.defaultProps){a===e&&(a=Ke({},a));for(var r in t)a[r]===void 0&&(a[r]=t[r])}return a}function q_(t){Ff(t)}function H_(t){console.error(t)}function G_(t){Ff(t)}function Xf(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function Lw(t,e,a){try{var n=t.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function iy(t,e,a){return a=ai(a),a.tag=3,a.payload={element:null},a.callback=function(){Xf(t,e)},a}function j_(t){return t=ai(t),t.tag=3,t}function K_(t,e,a,n){var r=a.type.getDerivedStateFromError;if(typeof r=="function"){var i=n.value;t.payload=function(){return r(i)},t.callback=function(){Lw(e,a,n)}}var o=a.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(t.callback=function(){Lw(e,a,n),typeof r!="function"&&(ri===null?ri=new Set([this]):ri.add(this));var l=n.stack;this.componentDidCatch(n.value,{componentStack:l!==null?l:""})})}function fD(t,e,a,n,r){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=a.alternate,e!==null&&js(e,a,r,!0),a=Da.current,a!==null){switch(a.tag){case 31:case 13:return Za===null?eh():a.alternate===null&&at===0&&(at=3),a.flags&=-257,a.flags|=65536,a.lanes=r,n===Gf?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([n]):e.add(n),Sg(t,n,r)),!1;case 22:return a.flags|=65536,n===Gf?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([n]):a.add(n)),Sg(t,n,r)),!1}throw Error(U(435,a.tag))}return Sg(t,n,r),eh(),!1}if(we)return e=Da.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=r,n!==Kg&&(t=Error(U(422),{cause:n}),qu(Xa(t,a)))):(n!==Kg&&(e=Error(U(423),{cause:n}),qu(Xa(e,a))),t=t.current.alternate,t.flags|=65536,r&=-r,t.lanes|=r,n=Xa(n,a),r=iy(t.stateNode,n,r),cg(t,r),at!==4&&(at=2)),!1;var i=Error(U(520),{cause:n});if(i=Xa(i,a),Nu===null?Nu=[i]:Nu.push(i),at!==4&&(at=2),e===null)return!0;n=Xa(n,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=r&-r,a.lanes|=t,t=iy(a.stateNode,n,t),cg(a,t),!1;case 1:if(e=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(ri===null||!ri.has(i))))return a.flags|=65536,r&=-r,a.lanes|=r,r=j_(r),K_(r,t,a,n),cg(a,r),!1}a=a.return}while(a!==null);return!1}var iv=Error(U(461)),mt=!1;function qt(t,e,a,n){e.child=t===null?o_(e,null,a,n):so(e,t.child,a,n)}function Tw(t,e,a,n,r){a=a.render;var i=e.ref;if("ref"in n){var o={};for(var l in n)l!=="ref"&&(o[l]=n[l])}else o=n;return oo(e),n=Wy(t,e,a,o,i,r),l=Qy(),t!==null&&!mt?(Xy(t,e,r),ur(t,e,r)):(we&&l&&Uy(e),e.flags|=1,qt(t,e,n,r),e.child)}function Ew(t,e,a,n,r){if(t===null){var i=a.type;return typeof i=="function"&&!By(i)&&i.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=i,W_(t,e,i,n,r)):(t=_f(a.type,null,n,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!ov(t,r)){var o=i.memoizedProps;if(a=a.compare,a=a!==null?a:Fu,a(o,n)&&t.ref===e.ref)return ur(t,e,r)}return e.flags|=1,t=nr(i,n),t.ref=e.ref,t.return=e,e.child=t}function W_(t,e,a,n,r){if(t!==null){var i=t.memoizedProps;if(Fu(i,n)&&t.ref===e.ref)if(mt=!1,e.pendingProps=n=i,ov(t,r))(t.flags&131072)!==0&&(mt=!0);else return e.lanes=t.lanes,ur(t,e,r)}return oy(t,e,a,n,r)}function Q_(t,e,a,n){var r=n.children,i=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(i=i!==null?i.baseLanes|a:a,t!==null){for(n=e.child=t.child,r=0;n!==null;)r=r|n.lanes|n.childLanes,n=n.sibling;n=r&~i}else n=0,e.child=null;return Aw(t,e,i,a,n)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Cf(e,i!==null?i.cachePool:null),i!==null?yw(e,i):$g(),u_(e);else return n=e.lanes=536870912,Aw(t,e,i!==null?i.baseLanes|a:a,a,n)}else i!==null?(Cf(e,i.cachePool),yw(e,i),Wr(e),e.memoizedState=null):(t!==null&&Cf(e,null),$g(),Wr(e));return qt(t,e,r,a),e.child}function wu(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Aw(t,e,a,n,r){var i=qy();return i=i===null?null:{parent:pt._currentValue,pool:i},e.memoizedState={baseLanes:a,cachePool:i},t!==null&&Cf(e,null),$g(),u_(e),t!==null&&js(t,e,n,!0),e.childLanes=r,null}function Ef(t,e){return e=Yf({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function kw(t,e,a){return so(e,t.child,null,a),t=Ef(e,e.pendingProps),t.flags|=2,_a(e),e.memoizedState=null,t}function hD(t,e,a){var n=e.pendingProps,r=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(we){if(n.mode==="hidden")return t=Ef(e,n),e.lanes=536870912,wu(null,t);if(ey(e),(t=je)?(t=FC(t,Ya),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ui!==null?{id:Cn,overflow:Ln}:null,retryLane:536870912,hydrationErrors:null},a=$S(t),a.return=e,e.child=a,Gt=e,je=null)):t=null,t===null)throw ci(e);return e.lanes=536870912,null}return Ef(e,n)}var i=t.memoizedState;if(i!==null){var o=i.dehydrated;if(ey(e),r)if(e.flags&256)e.flags&=-257,e=kw(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(U(558));else if(mt||js(t,e,a,!1),r=(a&t.childLanes)!==0,mt||r){if(n=Be,n!==null&&(o=CS(n,a),o!==0&&o!==i.retryLane))throw i.retryLane=o,po(t,o),pa(n,t,o),iv;eh(),e=kw(t,e,a)}else t=i.treeContext,je=Ja(o.nextSibling),Gt=e,we=!0,ti=null,Ya=!1,t!==null&&t_(e,t),e=Ef(e,n),e.flags|=4096;return e}return t=nr(t.child,{mode:n.mode,children:n.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Af(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(U(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function oy(t,e,a,n,r){return oo(e),a=Wy(t,e,a,n,void 0,r),n=Qy(),t!==null&&!mt?(Xy(t,e,r),ur(t,e,r)):(we&&n&&Uy(e),e.flags|=1,qt(t,e,a,r),e.child)}function Rw(t,e,a,n,r,i){return oo(e),e.updateQueue=null,a=d_(e,n,a,r),c_(t),n=Qy(),t!==null&&!mt?(Xy(t,e,i),ur(t,e,i)):(we&&n&&Uy(e),e.flags|=1,qt(t,e,a,i),e.child)}function Dw(t,e,a,n,r){if(oo(e),e.stateNode===null){var i=bs,o=a.contextType;typeof o=="object"&&o!==null&&(i=jt(o)),i=new a(n,i),e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=ry,e.stateNode=i,i._reactInternals=e,i=e.stateNode,i.props=n,i.state=e.memoizedState,i.refs={},Gy(e),o=a.contextType,i.context=typeof o=="object"&&o!==null?jt(o):bs,i.state=e.memoizedState,o=a.getDerivedStateFromProps,typeof o=="function"&&(fg(e,a,o,n),i.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(o=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),o!==i.state&&ry.enqueueReplaceState(i,i.state,null),ku(e,n,i,r),Au(),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(t===null){i=e.stateNode;var l=e.memoizedProps,u=uo(a,l);i.props=u;var c=i.context,f=a.contextType;o=bs,typeof f=="object"&&f!==null&&(o=jt(f));var p=a.getDerivedStateFromProps;f=typeof p=="function"||typeof i.getSnapshotBeforeUpdate=="function",l=e.pendingProps!==l,f||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l||c!==o)&&Cw(e,i,n,o),Gr=!1;var m=e.memoizedState;i.state=m,ku(e,n,i,r),Au(),c=e.memoizedState,l||m!==c||Gr?(typeof p=="function"&&(fg(e,a,p,n),c=e.memoizedState),(u=Gr||_w(e,a,u,n,m,c,o))?(f||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(e.flags|=4194308)):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=c),i.props=n,i.state=c,i.context=o,n=u):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{i=e.stateNode,Zg(t,e),o=e.memoizedProps,f=uo(a,o),i.props=f,p=e.pendingProps,m=i.context,c=a.contextType,u=bs,typeof c=="object"&&c!==null&&(u=jt(c)),l=a.getDerivedStateFromProps,(c=typeof l=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o!==p||m!==u)&&Cw(e,i,n,u),Gr=!1,m=e.memoizedState,i.state=m,ku(e,n,i,r),Au();var y=e.memoizedState;o!==p||m!==y||Gr||t!==null&&t.dependencies!==null&&Hf(t.dependencies)?(typeof l=="function"&&(fg(e,a,l,n),y=e.memoizedState),(f=Gr||_w(e,a,f,n,m,y,u)||t!==null&&t.dependencies!==null&&Hf(t.dependencies))?(c||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(n,y,u),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(n,y,u)),typeof i.componentDidUpdate=="function"&&(e.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof i.componentDidUpdate!="function"||o===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=y),i.props=n,i.state=y,i.context=u,n=f):(typeof i.componentDidUpdate!="function"||o===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),n=!1)}return i=n,Af(t,e),n=(e.flags&128)!==0,i||n?(i=e.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:i.render(),e.flags|=1,t!==null&&n?(e.child=so(e,t.child,null,r),e.child=so(e,null,a,r)):qt(t,e,a,r),e.memoizedState=i.state,t=e.child):t=ur(t,e,r),t}function Pw(t,e,a,n){return io(),e.flags|=256,qt(t,e,a,n),e.child}var hg={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function pg(t){return{baseLanes:t,cachePool:n_()}}function mg(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=La),t}function X_(t,e,a){var n=e.pendingProps,r=!1,i=(e.flags&128)!==0,o;if((o=i)||(o=t!==null&&t.memoizedState===null?!1:(ot.current&2)!==0),o&&(r=!0,e.flags&=-129),o=(e.flags&32)!==0,e.flags&=-33,t===null){if(we){if(r?Kr(e):Wr(e),(t=je)?(t=FC(t,Ya),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ui!==null?{id:Cn,overflow:Ln}:null,retryLane:536870912,hydrationErrors:null},a=$S(t),a.return=e,e.child=a,Gt=e,je=null)):t=null,t===null)throw ci(e);return xy(t)?e.lanes=32:e.lanes=536870912,null}var l=n.children;return n=n.fallback,r?(Wr(e),r=e.mode,l=Yf({mode:"hidden",children:l},r),n=to(n,r,a,null),l.return=e,n.return=e,l.sibling=n,e.child=l,n=e.child,n.memoizedState=pg(a),n.childLanes=mg(t,o,a),e.memoizedState=hg,wu(null,n)):(Kr(e),sy(e,l))}var u=t.memoizedState;if(u!==null&&(l=u.dehydrated,l!==null)){if(i)e.flags&256?(Kr(e),e.flags&=-257,e=gg(t,e,a)):e.memoizedState!==null?(Wr(e),e.child=t.child,e.flags|=128,e=null):(Wr(e),l=n.fallback,r=e.mode,n=Yf({mode:"visible",children:n.children},r),l=to(l,r,a,null),l.flags|=2,n.return=e,l.return=e,n.sibling=l,e.child=n,so(e,t.child,null,a),n=e.child,n.memoizedState=pg(a),n.childLanes=mg(t,o,a),e.memoizedState=hg,e=wu(null,n));else if(Kr(e),xy(l)){if(o=l.nextSibling&&l.nextSibling.dataset,o)var c=o.dgst;o=c,n=Error(U(419)),n.stack="",n.digest=o,qu({value:n,source:null,stack:null}),e=gg(t,e,a)}else if(mt||js(t,e,a,!1),o=(a&t.childLanes)!==0,mt||o){if(o=Be,o!==null&&(n=CS(o,a),n!==0&&n!==u.retryLane))throw u.retryLane=n,po(t,n),pa(o,t,n),iv;Iy(l)||eh(),e=gg(t,e,a)}else Iy(l)?(e.flags|=192,e.child=t.child,e=null):(t=u.treeContext,je=Ja(l.nextSibling),Gt=e,we=!0,ti=null,Ya=!1,t!==null&&t_(e,t),e=sy(e,n.children),e.flags|=4096);return e}return r?(Wr(e),l=n.fallback,r=e.mode,u=t.child,c=u.sibling,n=nr(u,{mode:"hidden",children:n.children}),n.subtreeFlags=u.subtreeFlags&65011712,c!==null?l=nr(c,l):(l=to(l,r,a,null),l.flags|=2),l.return=e,n.return=e,n.sibling=l,e.child=n,wu(null,n),n=e.child,l=t.child.memoizedState,l===null?l=pg(a):(r=l.cachePool,r!==null?(u=pt._currentValue,r=r.parent!==u?{parent:u,pool:u}:r):r=n_(),l={baseLanes:l.baseLanes|a,cachePool:r}),n.memoizedState=l,n.childLanes=mg(t,o,a),e.memoizedState=hg,wu(t.child,n)):(Kr(e),a=t.child,t=a.sibling,a=nr(a,{mode:"visible",children:n.children}),a.return=e,a.sibling=null,t!==null&&(o=e.deletions,o===null?(e.deletions=[t],e.flags|=16):o.push(t)),e.child=a,e.memoizedState=null,a)}function sy(t,e){return e=Yf({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Yf(t,e){return t=Ca(22,t,null,e),t.lanes=0,t}function gg(t,e,a){return so(e,t.child,null,a),t=sy(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Nw(t,e,a){t.lanes|=e;var n=t.alternate;n!==null&&(n.lanes|=e),Qg(t.return,e,a)}function yg(t,e,a,n,r,i){var o=t.memoizedState;o===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:r,treeForkCount:i}:(o.isBackwards=e,o.rendering=null,o.renderingStartTime=0,o.last=n,o.tail=a,o.tailMode=r,o.treeForkCount=i)}function Y_(t,e,a){var n=e.pendingProps,r=n.revealOrder,i=n.tail;n=n.children;var o=ot.current,l=(o&2)!==0;if(l?(o=o&1|2,e.flags|=128):o&=1,Fe(ot,o),qt(t,e,n,a),n=we?zu:0,!l&&t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Nw(t,a,e);else if(t.tag===19)Nw(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(r){case"forwards":for(a=e.child,r=null;a!==null;)t=a.alternate,t!==null&&Kf(t)===null&&(r=a),a=a.sibling;a=r,a===null?(r=e.child,e.child=null):(r=a.sibling,a.sibling=null),yg(e,!1,r,a,i,n);break;case"backwards":case"unstable_legacy-backwards":for(a=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Kf(t)===null){e.child=r;break}t=r.sibling,r.sibling=a,a=r,r=t}yg(e,!0,a,null,i,n);break;case"together":yg(e,!1,null,null,void 0,n);break;default:e.memoizedState=null}return e.child}function ur(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),fi|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(js(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(U(153));if(e.child!==null){for(t=e.child,a=nr(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=nr(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function ov(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Hf(t)))}function pD(t,e,a){switch(e.tag){case 3:Of(e,e.stateNode.containerInfo),jr(e,pt,t.memoizedState.cache),io();break;case 27:case 5:Mg(e);break;case 4:Of(e,e.stateNode.containerInfo);break;case 10:jr(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,ey(e),null;break;case 13:var n=e.memoizedState;if(n!==null)return n.dehydrated!==null?(Kr(e),e.flags|=128,null):(a&e.child.childLanes)!==0?X_(t,e,a):(Kr(e),t=ur(t,e,a),t!==null?t.sibling:null);Kr(e);break;case 19:var r=(t.flags&128)!==0;if(n=(a&e.childLanes)!==0,n||(js(t,e,a,!1),n=(a&e.childLanes)!==0),r){if(n)return Y_(t,e,a);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Fe(ot,ot.current),n)break;return null;case 22:return e.lanes=0,Q_(t,e,a,e.pendingProps);case 24:jr(e,pt,t.memoizedState.cache)}return ur(t,e,a)}function Z_(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)mt=!0;else{if(!ov(t,a)&&(e.flags&128)===0)return mt=!1,pD(t,e,a);mt=(t.flags&131072)!==0}else mt=!1,we&&(e.flags&1048576)!==0&&e_(e,zu,e.index);switch(e.lanes=0,e.tag){case 16:e:{var n=e.pendingProps;if(t=Ji(e.elementType),e.type=t,typeof t=="function")By(t)?(n=uo(t,n),e.tag=1,e=Dw(null,e,t,n,a)):(e.tag=0,e=oy(null,e,t,n,a));else{if(t!=null){var r=t.$$typeof;if(r===_y){e.tag=11,e=Tw(null,e,t,n,a);break e}else if(r===Cy){e.tag=14,e=Ew(null,e,t,n,a);break e}}throw e=Pg(t)||t,Error(U(306,e,""))}}return e;case 0:return oy(t,e,e.type,e.pendingProps,a);case 1:return n=e.type,r=uo(n,e.pendingProps),Dw(t,e,n,r,a);case 3:e:{if(Of(e,e.stateNode.containerInfo),t===null)throw Error(U(387));n=e.pendingProps;var i=e.memoizedState;r=i.element,Zg(t,e),ku(e,n,null,a);var o=e.memoizedState;if(n=o.cache,jr(e,pt,n),n!==i.cache&&Xg(e,[pt],a,!0),Au(),n=o.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:o.cache},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){e=Pw(t,e,n,a);break e}else if(n!==r){r=Xa(Error(U(424)),e),qu(r),e=Pw(t,e,n,a);break e}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,je=Ja(t.firstChild),Gt=e,we=!0,ti=null,Ya=!0,a=o_(e,null,n,a),e.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(io(),n===r){e=ur(t,e,a);break e}qt(t,e,n,a)}e=e.child}return e;case 26:return Af(t,e),t===null?(a=aS(e.type,null,e.pendingProps,null))?e.memoizedState=a:we||(a=e.type,t=e.pendingProps,n=rh(ei.current).createElement(a),n[Ht]=e,n[ma]=t,Kt(n,a,t),Pt(n),e.stateNode=n):e.memoizedState=aS(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Mg(e),t===null&&we&&(n=e.stateNode=zC(e.type,e.pendingProps,ei.current),Gt=e,Ya=!0,r=je,pi(e.type)?(by=r,je=Ja(n.firstChild)):je=r),qt(t,e,e.pendingProps.children,a),Af(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&we&&((r=n=je)&&(n=qD(n,e.type,e.pendingProps,Ya),n!==null?(e.stateNode=n,Gt=e,je=Ja(n.firstChild),Ya=!1,r=!0):r=!1),r||ci(e)),Mg(e),r=e.type,i=e.pendingProps,o=t!==null?t.memoizedProps:null,n=i.children,yy(r,i)?n=null:o!==null&&yy(r,o)&&(e.flags|=32),e.memoizedState!==null&&(r=Wy(t,e,iD,null,null,a),Qu._currentValue=r),Af(t,e),qt(t,e,n,a),e.child;case 6:return t===null&&we&&((t=a=je)&&(a=HD(a,e.pendingProps,Ya),a!==null?(e.stateNode=a,Gt=e,je=null,t=!0):t=!1),t||ci(e)),null;case 13:return X_(t,e,a);case 4:return Of(e,e.stateNode.containerInfo),n=e.pendingProps,t===null?e.child=so(e,null,n,a):qt(t,e,n,a),e.child;case 11:return Tw(t,e,e.type,e.pendingProps,a);case 7:return qt(t,e,e.pendingProps,a),e.child;case 8:return qt(t,e,e.pendingProps.children,a),e.child;case 12:return qt(t,e,e.pendingProps.children,a),e.child;case 10:return n=e.pendingProps,jr(e,e.type,n.value),qt(t,e,n.children,a),e.child;case 9:return r=e.type._context,n=e.pendingProps.children,oo(e),r=jt(r),n=n(r),e.flags|=1,qt(t,e,n,a),e.child;case 14:return Ew(t,e,e.type,e.pendingProps,a);case 15:return W_(t,e,e.type,e.pendingProps,a);case 19:return Y_(t,e,a);case 31:return hD(t,e,a);case 22:return Q_(t,e,a,e.pendingProps);case 24:return oo(e),n=jt(pt),t===null?(r=qy(),r===null&&(r=Be,i=zy(),r.pooledCache=i,i.refCount++,i!==null&&(r.pooledCacheLanes|=a),r=i),e.memoizedState={parent:n,cache:r},Gy(e),jr(e,pt,r)):((t.lanes&a)!==0&&(Zg(t,e),ku(e,null,null,a),Au()),r=t.memoizedState,i=e.memoizedState,r.parent!==n?(r={parent:n,cache:n},e.memoizedState=r,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=r),jr(e,pt,n)):(n=i.cache,jr(e,pt,n),n!==r.cache&&Xg(e,[pt],a,!0))),qt(t,e,e.pendingProps.children,a),e.child;case 29:throw e.pendingProps}throw Error(U(156,e.tag))}function Qn(t){t.flags|=4}function vg(t,e,a,n,r){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(r&335544128)===r)if(t.stateNode.complete)t.flags|=8192;else if(bC())t.flags|=8192;else throw no=Gf,Hy}else t.flags&=-16777217}function Mw(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!GC(e))if(bC())t.flags|=8192;else throw no=Gf,Hy}function hf(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?wS():536870912,t.lanes|=e,Bs|=e)}function mu(t,e){if(!we)switch(t.tailMode){case"hidden":e=t.tail;for(var a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:n.sibling=null}}function Ge(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,n=0;if(e)for(var r=t.child;r!==null;)a|=r.lanes|r.childLanes,n|=r.subtreeFlags&65011712,n|=r.flags&65011712,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)a|=r.lanes|r.childLanes,n|=r.subtreeFlags,n|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=n,t.childLanes=a,e}function mD(t,e,a){var n=e.pendingProps;switch(Fy(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ge(e),null;case 1:return Ge(e),null;case 3:return a=e.stateNode,n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),rr(pt),Ds(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(us(e)?Qn(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,ug())),Ge(e),null;case 26:var r=e.type,i=e.memoizedState;return t===null?(Qn(e),i!==null?(Ge(e),Mw(e,i)):(Ge(e),vg(e,r,null,n,a))):i?i!==t.memoizedState?(Qn(e),Ge(e),Mw(e,i)):(Ge(e),e.flags&=-16777217):(t=t.memoizedProps,t!==n&&Qn(e),Ge(e),vg(e,r,t,n,a)),null;case 27:if(Vf(e),a=ei.current,r=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&Qn(e);else{if(!n){if(e.stateNode===null)throw Error(U(166));return Ge(e),null}t=En.current,us(e)?cw(e,t):(t=zC(r,n,a),e.stateNode=t,Qn(e))}return Ge(e),null;case 5:if(Vf(e),r=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&Qn(e);else{if(!n){if(e.stateNode===null)throw Error(U(166));return Ge(e),null}if(i=En.current,us(e))cw(e,i);else{var o=rh(ei.current);switch(i){case 1:i=o.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:i=o.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":i=o.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":i=o.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":i=o.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof n.is=="string"?o.createElement("select",{is:n.is}):o.createElement("select"),n.multiple?i.multiple=!0:n.size&&(i.size=n.size);break;default:i=typeof n.is=="string"?o.createElement(r,{is:n.is}):o.createElement(r)}}i[Ht]=e,i[ma]=n;e:for(o=e.child;o!==null;){if(o.tag===5||o.tag===6)i.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===e)break e;for(;o.sibling===null;){if(o.return===null||o.return===e)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}e.stateNode=i;e:switch(Kt(i,r,n),r){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&Qn(e)}}return Ge(e),vg(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==n&&Qn(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(U(166));if(t=ei.current,us(e)){if(t=e.stateNode,a=e.memoizedProps,n=null,r=Gt,r!==null)switch(r.tag){case 27:case 5:n=r.memoizedProps}t[Ht]=e,t=!!(t.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||VC(t.nodeValue,a)),t||ci(e,!0)}else t=rh(t).createTextNode(n),t[Ht]=e,e.stateNode=t}return Ge(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(n=us(e),a!==null){if(t===null){if(!n)throw Error(U(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(U(557));t[Ht]=e}else io(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ge(e),t=!1}else a=ug(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(_a(e),e):(_a(e),null);if((e.flags&128)!==0)throw Error(U(558))}return Ge(e),null;case 13:if(n=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(r=us(e),n!==null&&n.dehydrated!==null){if(t===null){if(!r)throw Error(U(318));if(r=e.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(U(317));r[Ht]=e}else io(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ge(e),r=!1}else r=ug(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=r),r=!0;if(!r)return e.flags&256?(_a(e),e):(_a(e),null)}return _a(e),(e.flags&128)!==0?(e.lanes=a,e):(a=n!==null,t=t!==null&&t.memoizedState!==null,a&&(n=e.child,r=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(r=n.alternate.memoizedState.cachePool.pool),i=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(i=n.memoizedState.cachePool.pool),i!==r&&(n.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),hf(e,e.updateQueue),Ge(e),null);case 4:return Ds(),t===null&&hv(e.stateNode.containerInfo),Ge(e),null;case 10:return rr(e.type),Ge(e),null;case 19:if(Nt(ot),n=e.memoizedState,n===null)return Ge(e),null;if(r=(e.flags&128)!==0,i=n.rendering,i===null)if(r)mu(n,!1);else{if(at!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(i=Kf(t),i!==null){for(e.flags|=128,mu(n,!1),t=i.updateQueue,e.updateQueue=t,hf(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)JS(a,t),a=a.sibling;return Fe(ot,ot.current&1|2),we&&Jn(e,n.treeForkCount),e.child}t=t.sibling}n.tail!==null&&Ta()>Jf&&(e.flags|=128,r=!0,mu(n,!1),e.lanes=4194304)}else{if(!r)if(t=Kf(i),t!==null){if(e.flags|=128,r=!0,t=t.updateQueue,e.updateQueue=t,hf(e,t),mu(n,!0),n.tail===null&&n.tailMode==="hidden"&&!i.alternate&&!we)return Ge(e),null}else 2*Ta()-n.renderingStartTime>Jf&&a!==536870912&&(e.flags|=128,r=!0,mu(n,!1),e.lanes=4194304);n.isBackwards?(i.sibling=e.child,e.child=i):(t=n.last,t!==null?t.sibling=i:e.child=i,n.last=i)}return n.tail!==null?(t=n.tail,n.rendering=t,n.tail=t.sibling,n.renderingStartTime=Ta(),t.sibling=null,a=ot.current,Fe(ot,r?a&1|2:a&1),we&&Jn(e,n.treeForkCount),t):(Ge(e),null);case 22:case 23:return _a(e),jy(),n=e.memoizedState!==null,t!==null?t.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(a&536870912)!==0&&(e.flags&128)===0&&(Ge(e),e.subtreeFlags&6&&(e.flags|=8192)):Ge(e),a=e.updateQueue,a!==null&&hf(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==a&&(e.flags|=2048),t!==null&&Nt(ao),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),rr(pt),Ge(e),null;case 25:return null;case 30:return null}throw Error(U(156,e.tag))}function gD(t,e){switch(Fy(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return rr(pt),Ds(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Vf(e),null;case 31:if(e.memoizedState!==null){if(_a(e),e.alternate===null)throw Error(U(340));io()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(_a(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(U(340));io()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Nt(ot),null;case 4:return Ds(),null;case 10:return rr(e.type),null;case 22:case 23:return _a(e),jy(),t!==null&&Nt(ao),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return rr(pt),null;case 25:return null;default:return null}}function J_(t,e){switch(Fy(e),e.tag){case 3:rr(pt),Ds();break;case 26:case 27:case 5:Vf(e);break;case 4:Ds();break;case 31:e.memoizedState!==null&&_a(e);break;case 13:_a(e);break;case 19:Nt(ot);break;case 10:rr(e.type);break;case 22:case 23:_a(e),jy(),t!==null&&Nt(ao);break;case 24:rr(pt)}}function ic(t,e){try{var a=e.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var r=n.next;a=r;do{if((a.tag&t)===t){n=void 0;var i=a.create,o=a.inst;n=i(),o.destroy=n}a=a.next}while(a!==r)}}catch(l){Pe(e,e.return,l)}}function di(t,e,a){try{var n=e.updateQueue,r=n!==null?n.lastEffect:null;if(r!==null){var i=r.next;n=i;do{if((n.tag&t)===t){var o=n.inst,l=o.destroy;if(l!==void 0){o.destroy=void 0,r=e;var u=a,c=l;try{c()}catch(f){Pe(r,u,f)}}}n=n.next}while(n!==i)}}catch(f){Pe(e,e.return,f)}}function $_(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{l_(e,a)}catch(n){Pe(t,t.return,n)}}}function eC(t,e,a){a.props=uo(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(n){Pe(t,e,n)}}function Du(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var n=t.stateNode;break;case 30:n=t.stateNode;break;default:n=t.stateNode}typeof a=="function"?t.refCleanup=a(n):a.current=n}}catch(r){Pe(t,e,r)}}function Tn(t,e){var a=t.ref,n=t.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(r){Pe(t,e,r)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(r){Pe(t,e,r)}else a.current=null}function tC(t){var e=t.type,a=t.memoizedProps,n=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(r){Pe(t,t.return,r)}}function Ig(t,e,a){try{var n=t.stateNode;OD(n,t.type,a,e),n[ma]=e}catch(r){Pe(t,t.return,r)}}function aC(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&pi(t.type)||t.tag===4}function xg(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||aC(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&pi(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ly(t,e,a){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(t),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=tr));else if(n!==4&&(n===27&&pi(t.type)&&(a=t.stateNode,e=null),t=t.child,t!==null))for(ly(t,e,a),t=t.sibling;t!==null;)ly(t,e,a),t=t.sibling}function Zf(t,e,a){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?a.insertBefore(t,e):a.appendChild(t);else if(n!==4&&(n===27&&pi(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Zf(t,e,a),t=t.sibling;t!==null;)Zf(t,e,a),t=t.sibling}function nC(t){var e=t.stateNode,a=t.memoizedProps;try{for(var n=t.type,r=e.attributes;r.length;)e.removeAttributeNode(r[0]);Kt(e,n,a),e[Ht]=t,e[ma]=a}catch(i){Pe(t,t.return,i)}}var $n=!1,ht=!1,bg=!1,Ow=typeof WeakSet=="function"?WeakSet:Set,Dt=null;function yD(t,e){if(t=t.containerInfo,my=lh,t=GS(t),My(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var r=n.anchorOffset,i=n.focusNode;n=n.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break e}var o=0,l=-1,u=-1,c=0,f=0,p=t,m=null;t:for(;;){for(var y;p!==a||r!==0&&p.nodeType!==3||(l=o+r),p!==i||n!==0&&p.nodeType!==3||(u=o+n),p.nodeType===3&&(o+=p.nodeValue.length),(y=p.firstChild)!==null;)m=p,p=y;for(;;){if(p===t)break t;if(m===a&&++c===r&&(l=o),m===i&&++f===n&&(u=o),(y=p.nextSibling)!==null)break;p=m,m=p.parentNode}p=y}a=l===-1||u===-1?null:{start:l,end:u}}else a=null}a=a||{start:0,end:0}}else a=null;for(gy={focusedElem:t,selectionRange:a},lh=!1,Dt=e;Dt!==null;)if(e=Dt,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Dt=t;else for(;Dt!==null;){switch(e=Dt,i=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)r=t[a],r.ref.impl=r.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&i!==null){t=void 0,a=e,r=i.memoizedProps,i=i.memoizedState,n=a.stateNode;try{var E=uo(a.type,r);t=n.getSnapshotBeforeUpdate(E,i),n.__reactInternalSnapshotBeforeUpdate=t}catch(A){Pe(a,a.return,A)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,a=t.nodeType,a===9)vy(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":vy(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(U(163))}if(t=e.sibling,t!==null){t.return=e.return,Dt=t;break}Dt=e.return}}function rC(t,e,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Yn(t,a),n&4&&ic(5,a);break;case 1:if(Yn(t,a),n&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(o){Pe(a,a.return,o)}else{var r=uo(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(r,e,t.__reactInternalSnapshotBeforeUpdate)}catch(o){Pe(a,a.return,o)}}n&64&&$_(a),n&512&&Du(a,a.return);break;case 3:if(Yn(t,a),n&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{l_(t,e)}catch(o){Pe(a,a.return,o)}}break;case 27:e===null&&n&4&&nC(a);case 26:case 5:Yn(t,a),e===null&&n&4&&tC(a),n&512&&Du(a,a.return);break;case 12:Yn(t,a);break;case 31:Yn(t,a),n&4&&sC(t,a);break;case 13:Yn(t,a),n&4&&lC(t,a),n&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=LD.bind(null,a),GD(t,a))));break;case 22:if(n=a.memoizedState!==null||$n,!n){e=e!==null&&e.memoizedState!==null||ht,r=$n;var i=ht;$n=n,(ht=e)&&!i?Zn(t,a,(a.subtreeFlags&8772)!==0):Yn(t,a),$n=r,ht=i}break;case 30:break;default:Yn(t,a)}}function iC(t){var e=t.alternate;e!==null&&(t.alternate=null,iC(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Ay(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Ye=null,fa=!1;function Xn(t,e,a){for(a=a.child;a!==null;)oC(t,e,a),a=a.sibling}function oC(t,e,a){if(Ea&&typeof Ea.onCommitFiberUnmount=="function")try{Ea.onCommitFiberUnmount(Ju,a)}catch{}switch(a.tag){case 26:ht||Tn(a,e),Xn(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ht||Tn(a,e);var n=Ye,r=fa;pi(a.type)&&(Ye=a.stateNode,fa=!1),Xn(t,e,a),Ou(a.stateNode),Ye=n,fa=r;break;case 5:ht||Tn(a,e);case 6:if(n=Ye,r=fa,Ye=null,Xn(t,e,a),Ye=n,fa=r,Ye!==null)if(fa)try{(Ye.nodeType===9?Ye.body:Ye.nodeName==="HTML"?Ye.ownerDocument.body:Ye).removeChild(a.stateNode)}catch(i){Pe(a,e,i)}else try{Ye.removeChild(a.stateNode)}catch(i){Pe(a,e,i)}break;case 18:Ye!==null&&(fa?(t=Ye,Zw(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),qs(t)):Zw(Ye,a.stateNode));break;case 4:n=Ye,r=fa,Ye=a.stateNode.containerInfo,fa=!0,Xn(t,e,a),Ye=n,fa=r;break;case 0:case 11:case 14:case 15:di(2,a,e),ht||di(4,a,e),Xn(t,e,a);break;case 1:ht||(Tn(a,e),n=a.stateNode,typeof n.componentWillUnmount=="function"&&eC(a,e,n)),Xn(t,e,a);break;case 21:Xn(t,e,a);break;case 22:ht=(n=ht)||a.memoizedState!==null,Xn(t,e,a),ht=n;break;default:Xn(t,e,a)}}function sC(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{qs(t)}catch(a){Pe(e,e.return,a)}}}function lC(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{qs(t)}catch(a){Pe(e,e.return,a)}}function vD(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Ow),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Ow),e;default:throw Error(U(435,t.tag))}}function pf(t,e){var a=vD(t);e.forEach(function(n){if(!a.has(n)){a.add(n);var r=TD.bind(null,t,n);n.then(r,r)}})}function ca(t,e){var a=e.deletions;if(a!==null)for(var n=0;n<a.length;n++){var r=a[n],i=t,o=e,l=o;e:for(;l!==null;){switch(l.tag){case 27:if(pi(l.type)){Ye=l.stateNode,fa=!1;break e}break;case 5:Ye=l.stateNode,fa=!1;break e;case 3:case 4:Ye=l.stateNode.containerInfo,fa=!0;break e}l=l.return}if(Ye===null)throw Error(U(160));oC(i,o,r),Ye=null,fa=!1,i=r.alternate,i!==null&&(i.return=null),r.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)uC(e,t),e=e.sibling}var dn=null;function uC(t,e){var a=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:ca(e,t),da(t),n&4&&(di(3,t,t.return),ic(3,t),di(5,t,t.return));break;case 1:ca(e,t),da(t),n&512&&(ht||a===null||Tn(a,a.return)),n&64&&$n&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var r=dn;if(ca(e,t),da(t),n&512&&(ht||a===null||Tn(a,a.return)),n&4){var i=a!==null?a.memoizedState:null;if(n=t.memoizedState,a===null)if(n===null)if(t.stateNode===null){e:{n=t.type,a=t.memoizedProps,r=r.ownerDocument||r;t:switch(n){case"title":i=r.getElementsByTagName("title")[0],(!i||i[tc]||i[Ht]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=r.createElement(n),r.head.insertBefore(i,r.querySelector("head > title"))),Kt(i,n,a),i[Ht]=t,Pt(i),n=i;break e;case"link":var o=rS("link","href",r).get(n+(a.href||""));if(o){for(var l=0;l<o.length;l++)if(i=o[l],i.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&i.getAttribute("rel")===(a.rel==null?null:a.rel)&&i.getAttribute("title")===(a.title==null?null:a.title)&&i.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){o.splice(l,1);break t}}i=r.createElement(n),Kt(i,n,a),r.head.appendChild(i);break;case"meta":if(o=rS("meta","content",r).get(n+(a.content||""))){for(l=0;l<o.length;l++)if(i=o[l],i.getAttribute("content")===(a.content==null?null:""+a.content)&&i.getAttribute("name")===(a.name==null?null:a.name)&&i.getAttribute("property")===(a.property==null?null:a.property)&&i.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&i.getAttribute("charset")===(a.charSet==null?null:a.charSet)){o.splice(l,1);break t}}i=r.createElement(n),Kt(i,n,a),r.head.appendChild(i);break;default:throw Error(U(468,n))}i[Ht]=t,Pt(i),n=i}t.stateNode=n}else iS(r,t.type,t.stateNode);else t.stateNode=nS(r,n,t.memoizedProps);else i!==n?(i===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):i.count--,n===null?iS(r,t.type,t.stateNode):nS(r,n,t.memoizedProps)):n===null&&t.stateNode!==null&&Ig(t,t.memoizedProps,a.memoizedProps)}break;case 27:ca(e,t),da(t),n&512&&(ht||a===null||Tn(a,a.return)),a!==null&&n&4&&Ig(t,t.memoizedProps,a.memoizedProps);break;case 5:if(ca(e,t),da(t),n&512&&(ht||a===null||Tn(a,a.return)),t.flags&32){r=t.stateNode;try{Ns(r,"")}catch(E){Pe(t,t.return,E)}}n&4&&t.stateNode!=null&&(r=t.memoizedProps,Ig(t,r,a!==null?a.memoizedProps:r)),n&1024&&(bg=!0);break;case 6:if(ca(e,t),da(t),n&4){if(t.stateNode===null)throw Error(U(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n}catch(E){Pe(t,t.return,E)}}break;case 3:if(Df=null,r=dn,dn=ih(e.containerInfo),ca(e,t),dn=r,da(t),n&4&&a!==null&&a.memoizedState.isDehydrated)try{qs(e.containerInfo)}catch(E){Pe(t,t.return,E)}bg&&(bg=!1,cC(t));break;case 4:n=dn,dn=ih(t.stateNode.containerInfo),ca(e,t),da(t),dn=n;break;case 12:ca(e,t),da(t);break;case 31:ca(e,t),da(t),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,pf(t,n)));break;case 13:ca(e,t),da(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(bh=Ta()),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,pf(t,n)));break;case 22:r=t.memoizedState!==null;var u=a!==null&&a.memoizedState!==null,c=$n,f=ht;if($n=c||r,ht=f||u,ca(e,t),ht=f,$n=c,da(t),n&8192)e:for(e=t.stateNode,e._visibility=r?e._visibility&-2:e._visibility|1,r&&(a===null||u||$n||ht||$i(t)),a=null,e=t;;){if(e.tag===5||e.tag===26){if(a===null){u=a=e;try{if(i=u.stateNode,r)o=i.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none";else{l=u.stateNode;var p=u.memoizedProps.style,m=p!=null&&p.hasOwnProperty("display")?p.display:null;l.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(E){Pe(u,u.return,E)}}}else if(e.tag===6){if(a===null){u=e;try{u.stateNode.nodeValue=r?"":u.memoizedProps}catch(E){Pe(u,u.return,E)}}}else if(e.tag===18){if(a===null){u=e;try{var y=u.stateNode;r?Jw(y,!0):Jw(u.stateNode,!1)}catch(E){Pe(u,u.return,E)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;a===e&&(a=null),e=e.return}a===e&&(a=null),e.sibling.return=e.return,e=e.sibling}n&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,pf(t,a))));break;case 19:ca(e,t),da(t),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,pf(t,n)));break;case 30:break;case 21:break;default:ca(e,t),da(t)}}function da(t){var e=t.flags;if(e&2){try{for(var a,n=t.return;n!==null;){if(aC(n)){a=n;break}n=n.return}if(a==null)throw Error(U(160));switch(a.tag){case 27:var r=a.stateNode,i=xg(t);Zf(t,i,r);break;case 5:var o=a.stateNode;a.flags&32&&(Ns(o,""),a.flags&=-33);var l=xg(t);Zf(t,l,o);break;case 3:case 4:var u=a.stateNode.containerInfo,c=xg(t);ly(t,c,u);break;default:throw Error(U(161))}}catch(f){Pe(t,t.return,f)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function cC(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;cC(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function Yn(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)rC(t,e.alternate,e),e=e.sibling}function $i(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:di(4,e,e.return),$i(e);break;case 1:Tn(e,e.return);var a=e.stateNode;typeof a.componentWillUnmount=="function"&&eC(e,e.return,a),$i(e);break;case 27:Ou(e.stateNode);case 26:case 5:Tn(e,e.return),$i(e);break;case 22:e.memoizedState===null&&$i(e);break;case 30:$i(e);break;default:$i(e)}t=t.sibling}}function Zn(t,e,a){for(a=a&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var n=e.alternate,r=t,i=e,o=i.flags;switch(i.tag){case 0:case 11:case 15:Zn(r,i,a),ic(4,i);break;case 1:if(Zn(r,i,a),n=i,r=n.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(c){Pe(n,n.return,c)}if(n=i,r=n.updateQueue,r!==null){var l=n.stateNode;try{var u=r.shared.hiddenCallbacks;if(u!==null)for(r.shared.hiddenCallbacks=null,r=0;r<u.length;r++)s_(u[r],l)}catch(c){Pe(n,n.return,c)}}a&&o&64&&$_(i),Du(i,i.return);break;case 27:nC(i);case 26:case 5:Zn(r,i,a),a&&n===null&&o&4&&tC(i),Du(i,i.return);break;case 12:Zn(r,i,a);break;case 31:Zn(r,i,a),a&&o&4&&sC(r,i);break;case 13:Zn(r,i,a),a&&o&4&&lC(r,i);break;case 22:i.memoizedState===null&&Zn(r,i,a),Du(i,i.return);break;case 30:break;default:Zn(r,i,a)}e=e.sibling}}function sv(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&nc(a))}function lv(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&nc(t))}function cn(t,e,a,n){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)dC(t,e,a,n),e=e.sibling}function dC(t,e,a,n){var r=e.flags;switch(e.tag){case 0:case 11:case 15:cn(t,e,a,n),r&2048&&ic(9,e);break;case 1:cn(t,e,a,n);break;case 3:cn(t,e,a,n),r&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&nc(t)));break;case 12:if(r&2048){cn(t,e,a,n),t=e.stateNode;try{var i=e.memoizedProps,o=i.id,l=i.onPostCommit;typeof l=="function"&&l(o,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(u){Pe(e,e.return,u)}}else cn(t,e,a,n);break;case 31:cn(t,e,a,n);break;case 13:cn(t,e,a,n);break;case 23:break;case 22:i=e.stateNode,o=e.alternate,e.memoizedState!==null?i._visibility&2?cn(t,e,a,n):Pu(t,e):i._visibility&2?cn(t,e,a,n):(i._visibility|=2,ds(t,e,a,n,(e.subtreeFlags&10256)!==0||!1)),r&2048&&sv(o,e);break;case 24:cn(t,e,a,n),r&2048&&lv(e.alternate,e);break;default:cn(t,e,a,n)}}function ds(t,e,a,n,r){for(r=r&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var i=t,o=e,l=a,u=n,c=o.flags;switch(o.tag){case 0:case 11:case 15:ds(i,o,l,u,r),ic(8,o);break;case 23:break;case 22:var f=o.stateNode;o.memoizedState!==null?f._visibility&2?ds(i,o,l,u,r):Pu(i,o):(f._visibility|=2,ds(i,o,l,u,r)),r&&c&2048&&sv(o.alternate,o);break;case 24:ds(i,o,l,u,r),r&&c&2048&&lv(o.alternate,o);break;default:ds(i,o,l,u,r)}e=e.sibling}}function Pu(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,n=e,r=n.flags;switch(n.tag){case 22:Pu(a,n),r&2048&&sv(n.alternate,n);break;case 24:Pu(a,n),r&2048&&lv(n.alternate,n);break;default:Pu(a,n)}e=e.sibling}}var Su=8192;function cs(t,e,a){if(t.subtreeFlags&Su)for(t=t.child;t!==null;)fC(t,e,a),t=t.sibling}function fC(t,e,a){switch(t.tag){case 26:cs(t,e,a),t.flags&Su&&t.memoizedState!==null&&aP(a,dn,t.memoizedState,t.memoizedProps);break;case 5:cs(t,e,a);break;case 3:case 4:var n=dn;dn=ih(t.stateNode.containerInfo),cs(t,e,a),dn=n;break;case 22:t.memoizedState===null&&(n=t.alternate,n!==null&&n.memoizedState!==null?(n=Su,Su=16777216,cs(t,e,a),Su=n):cs(t,e,a));break;default:cs(t,e,a)}}function hC(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function gu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];Dt=n,mC(n,t)}hC(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)pC(t),t=t.sibling}function pC(t){switch(t.tag){case 0:case 11:case 15:gu(t),t.flags&2048&&di(9,t,t.return);break;case 3:gu(t);break;case 12:gu(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,kf(t)):gu(t);break;default:gu(t)}}function kf(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];Dt=n,mC(n,t)}hC(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:di(8,e,e.return),kf(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,kf(e));break;default:kf(e)}t=t.sibling}}function mC(t,e){for(;Dt!==null;){var a=Dt;switch(a.tag){case 0:case 11:case 15:di(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:nc(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,Dt=n;else e:for(a=t;Dt!==null;){n=Dt;var r=n.sibling,i=n.return;if(iC(n),n===a){Dt=null;break e}if(r!==null){r.return=i,Dt=r;break e}Dt=i}}}var ID={getCacheForType:function(t){var e=jt(pt),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return jt(pt).controller.signal}},xD=typeof WeakMap=="function"?WeakMap:Map,Ee=0,Be=null,ye=null,ve=0,De=0,Sa=null,Zr=!1,Ws=!1,uv=!1,cr=0,at=0,fi=0,ro=0,cv=0,La=0,Bs=0,Nu=null,ha=null,uy=!1,bh=0,gC=0,Jf=1/0,$f=null,ri=null,wt=0,ii=null,Us=null,ir=0,cy=0,dy=null,yC=null,Mu=0,fy=null;function ka(){return(Ee&2)!==0&&ve!==0?ve&-ve:se.T!==null?fv():LS()}function vC(){if(La===0)if((ve&536870912)===0||we){var t=nf;nf<<=1,(nf&3932160)===0&&(nf=262144),La=t}else La=536870912;return t=Da.current,t!==null&&(t.flags|=32),La}function pa(t,e,a){(t===Be&&(De===2||De===9)||t.cancelPendingCommit!==null)&&(Fs(t,0),Jr(t,ve,La,!1)),ec(t,a),((Ee&2)===0||t!==Be)&&(t===Be&&((Ee&2)===0&&(ro|=a),at===4&&Jr(t,ve,La,!1)),kn(t))}function IC(t,e,a){if((Ee&6)!==0)throw Error(U(327));var n=!a&&(e&127)===0&&(e&t.expiredLanes)===0||$u(t,e),r=n?SD(t,e):wg(t,e,!0),i=n;do{if(r===0){Ws&&!n&&Jr(t,e,0,!1);break}else{if(a=t.current.alternate,i&&!bD(a)){r=wg(t,e,!1),i=!1;continue}if(r===2){if(i=e,t.errorRecoveryDisabledLanes&i)var o=0;else o=t.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){e=o;e:{var l=t;r=Nu;var u=l.current.memoizedState.isDehydrated;if(u&&(Fs(l,o).flags|=256),o=wg(l,o,!1),o!==2){if(uv&&!u){l.errorRecoveryDisabledLanes|=i,ro|=i,r=4;break e}i=ha,ha=r,i!==null&&(ha===null?ha=i:ha.push.apply(ha,i))}r=o}if(i=!1,r!==2)continue}}if(r===1){Fs(t,0),Jr(t,e,0,!0);break}e:{switch(n=t,i=r,i){case 0:case 1:throw Error(U(345));case 4:if((e&4194048)!==e)break;case 6:Jr(n,e,La,!Zr);break e;case 2:ha=null;break;case 3:case 5:break;default:throw Error(U(329))}if((e&62914560)===e&&(r=bh+300-Ta(),10<r)){if(Jr(n,e,La,!Zr),ch(n,0,!0)!==0)break e;ir=e,n.timeoutHandle=UC(Vw.bind(null,n,a,ha,$f,uy,e,La,ro,Bs,Zr,i,"Throttled",-0,0),r);break e}Vw(n,a,ha,$f,uy,e,La,ro,Bs,Zr,i,null,-0,0)}}break}while(!0);kn(t)}function Vw(t,e,a,n,r,i,o,l,u,c,f,p,m,y){if(t.timeoutHandle=-1,p=e.subtreeFlags,p&8192||(p&16785408)===16785408){p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:tr},fC(e,i,p);var E=(i&62914560)===i?bh-Ta():(i&4194048)===i?gC-Ta():0;if(E=nP(p,E),E!==null){ir=i,t.cancelPendingCommit=E(Uw.bind(null,t,e,i,a,n,r,o,l,u,f,p,null,m,y)),Jr(t,i,o,!c);return}}Uw(t,e,i,a,n,r,o,l,u)}function bD(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var r=a[n],i=r.getSnapshot;r=r.value;try{if(!Ra(i(),r))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Jr(t,e,a,n){e&=~cv,e&=~ro,t.suspendedLanes|=e,t.pingedLanes&=~e,n&&(t.warmLanes|=e),n=t.expirationTimes;for(var r=e;0<r;){var i=31-Aa(r),o=1<<i;n[i]=-1,r&=~o}a!==0&&SS(t,a,e)}function wh(){return(Ee&6)===0?(oc(0,!1),!1):!0}function dv(){if(ye!==null){if(De===0)var t=ye.return;else t=ye,ar=mo=null,Yy(t),As=null,Hu=0,t=ye;for(;t!==null;)J_(t.alternate,t),t=t.return;ye=null}}function Fs(t,e){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,UD(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ir=0,dv(),Be=t,ye=a=nr(t.current,null),ve=e,De=0,Sa=null,Zr=!1,Ws=$u(t,e),uv=!1,Bs=La=cv=ro=fi=at=0,ha=Nu=null,uy=!1,(e&8)!==0&&(e|=e&32);var n=t.entangledLanes;if(n!==0)for(t=t.entanglements,n&=e;0<n;){var r=31-Aa(n),i=1<<r;e|=t[r],n&=~i}return cr=e,ph(),a}function xC(t,e){de=null,se.H=ju,e===Ks||e===gh?(e=mw(),De=3):e===Hy?(e=mw(),De=4):De=e===iv?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Sa=e,ye===null&&(at=1,Xf(t,Xa(e,t.current)))}function bC(){var t=Da.current;return t===null?!0:(ve&4194048)===ve?Za===null:(ve&62914560)===ve||(ve&536870912)!==0?t===Za:!1}function wC(){var t=se.H;return se.H=ju,t===null?ju:t}function SC(){var t=se.A;return se.A=ID,t}function eh(){at=4,Zr||(ve&4194048)!==ve&&Da.current!==null||(Ws=!0),(fi&134217727)===0&&(ro&134217727)===0||Be===null||Jr(Be,ve,La,!1)}function wg(t,e,a){var n=Ee;Ee|=2;var r=wC(),i=SC();(Be!==t||ve!==e)&&($f=null,Fs(t,e)),e=!1;var o=at;e:do try{if(De!==0&&ye!==null){var l=ye,u=Sa;switch(De){case 8:dv(),o=6;break e;case 3:case 2:case 9:case 6:Da.current===null&&(e=!0);var c=De;if(De=0,Sa=null,_s(t,l,u,c),a&&Ws){o=0;break e}break;default:c=De,De=0,Sa=null,_s(t,l,u,c)}}wD(),o=at;break}catch(f){xC(t,f)}while(!0);return e&&t.shellSuspendCounter++,ar=mo=null,Ee=n,se.H=r,se.A=i,ye===null&&(Be=null,ve=0,ph()),o}function wD(){for(;ye!==null;)_C(ye)}function SD(t,e){var a=Ee;Ee|=2;var n=wC(),r=SC();Be!==t||ve!==e?($f=null,Jf=Ta()+500,Fs(t,e)):Ws=$u(t,e);e:do try{if(De!==0&&ye!==null){e=ye;var i=Sa;t:switch(De){case 1:De=0,Sa=null,_s(t,e,i,1);break;case 2:case 9:if(pw(i)){De=0,Sa=null,Bw(e);break}e=function(){De!==2&&De!==9||Be!==t||(De=7),kn(t)},i.then(e,e);break e;case 3:De=7;break e;case 4:De=5;break e;case 7:pw(i)?(De=0,Sa=null,Bw(e)):(De=0,Sa=null,_s(t,e,i,7));break;case 5:var o=null;switch(ye.tag){case 26:o=ye.memoizedState;case 5:case 27:var l=ye;if(o?GC(o):l.stateNode.complete){De=0,Sa=null;var u=l.sibling;if(u!==null)ye=u;else{var c=l.return;c!==null?(ye=c,Sh(c)):ye=null}break t}}De=0,Sa=null,_s(t,e,i,5);break;case 6:De=0,Sa=null,_s(t,e,i,6);break;case 8:dv(),at=6;break e;default:throw Error(U(462))}}_D();break}catch(f){xC(t,f)}while(!0);return ar=mo=null,se.H=n,se.A=r,Ee=a,ye!==null?0:(Be=null,ve=0,ph(),at)}function _D(){for(;ye!==null&&!W2();)_C(ye)}function _C(t){var e=Z_(t.alternate,t,cr);t.memoizedProps=t.pendingProps,e===null?Sh(t):ye=e}function Bw(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=Rw(a,e,e.pendingProps,e.type,void 0,ve);break;case 11:e=Rw(a,e,e.pendingProps,e.type.render,e.ref,ve);break;case 5:Yy(e);default:J_(a,e),e=ye=JS(e,cr),e=Z_(a,e,cr)}t.memoizedProps=t.pendingProps,e===null?Sh(t):ye=e}function _s(t,e,a,n){ar=mo=null,Yy(e),As=null,Hu=0;var r=e.return;try{if(fD(t,r,e,a,ve)){at=1,Xf(t,Xa(a,t.current)),ye=null;return}}catch(i){if(r!==null)throw ye=r,i;at=1,Xf(t,Xa(a,t.current)),ye=null;return}e.flags&32768?(we||n===1?t=!0:Ws||(ve&536870912)!==0?t=!1:(Zr=t=!0,(n===2||n===9||n===3||n===6)&&(n=Da.current,n!==null&&n.tag===13&&(n.flags|=16384))),CC(e,t)):Sh(e)}function Sh(t){var e=t;do{if((e.flags&32768)!==0){CC(e,Zr);return}t=e.return;var a=mD(e.alternate,e,cr);if(a!==null){ye=a;return}if(e=e.sibling,e!==null){ye=e;return}ye=e=t}while(e!==null);at===0&&(at=5)}function CC(t,e){do{var a=gD(t.alternate,t);if(a!==null){a.flags&=32767,ye=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){ye=t;return}ye=t=a}while(t!==null);at=6,ye=null}function Uw(t,e,a,n,r,i,o,l,u){t.cancelPendingCommit=null;do _h();while(wt!==0);if((Ee&6)!==0)throw Error(U(327));if(e!==null){if(e===t.current)throw Error(U(177));if(i=e.lanes|e.childLanes,i|=Oy,nR(t,a,i,o,l,u),t===Be&&(ye=Be=null,ve=0),Us=e,ii=t,ir=a,cy=i,dy=r,yC=n,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,ED(Bf,function(){return kC(),null})):(t.callbackNode=null,t.callbackPriority=0),n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=se.T,se.T=null,r=Ae.p,Ae.p=2,o=Ee,Ee|=4;try{yD(t,e,a)}finally{Ee=o,Ae.p=r,se.T=n}}wt=1,LC(),TC(),EC()}}function LC(){if(wt===1){wt=0;var t=ii,e=Us,a=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||a){a=se.T,se.T=null;var n=Ae.p;Ae.p=2;var r=Ee;Ee|=4;try{uC(e,t);var i=gy,o=GS(t.containerInfo),l=i.focusedElem,u=i.selectionRange;if(o!==l&&l&&l.ownerDocument&&HS(l.ownerDocument.documentElement,l)){if(u!==null&&My(l)){var c=u.start,f=u.end;if(f===void 0&&(f=c),"selectionStart"in l)l.selectionStart=c,l.selectionEnd=Math.min(f,l.value.length);else{var p=l.ownerDocument||document,m=p&&p.defaultView||window;if(m.getSelection){var y=m.getSelection(),E=l.textContent.length,A=Math.min(u.start,E),T=u.end===void 0?A:Math.min(u.end,E);!y.extend&&A>T&&(o=T,T=A,A=o);var I=sw(l,A),g=sw(l,T);if(I&&g&&(y.rangeCount!==1||y.anchorNode!==I.node||y.anchorOffset!==I.offset||y.focusNode!==g.node||y.focusOffset!==g.offset)){var S=p.createRange();S.setStart(I.node,I.offset),y.removeAllRanges(),A>T?(y.addRange(S),y.extend(g.node,g.offset)):(S.setEnd(g.node,g.offset),y.addRange(S))}}}}for(p=[],y=l;y=y.parentNode;)y.nodeType===1&&p.push({element:y,left:y.scrollLeft,top:y.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<p.length;l++){var k=p[l];k.element.scrollLeft=k.left,k.element.scrollTop=k.top}}lh=!!my,gy=my=null}finally{Ee=r,Ae.p=n,se.T=a}}t.current=e,wt=2}}function TC(){if(wt===2){wt=0;var t=ii,e=Us,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=se.T,se.T=null;var n=Ae.p;Ae.p=2;var r=Ee;Ee|=4;try{rC(t,e.alternate,e)}finally{Ee=r,Ae.p=n,se.T=a}}wt=3}}function EC(){if(wt===4||wt===3){wt=0,Q2();var t=ii,e=Us,a=ir,n=yC;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?wt=5:(wt=0,Us=ii=null,AC(t,t.pendingLanes));var r=t.pendingLanes;if(r===0&&(ri=null),Ey(a),e=e.stateNode,Ea&&typeof Ea.onCommitFiberRoot=="function")try{Ea.onCommitFiberRoot(Ju,e,void 0,(e.current.flags&128)===128)}catch{}if(n!==null){e=se.T,r=Ae.p,Ae.p=2,se.T=null;try{for(var i=t.onRecoverableError,o=0;o<n.length;o++){var l=n[o];i(l.value,{componentStack:l.stack})}}finally{se.T=e,Ae.p=r}}(ir&3)!==0&&_h(),kn(t),r=t.pendingLanes,(a&261930)!==0&&(r&42)!==0?t===fy?Mu++:(Mu=0,fy=t):Mu=0,oc(0,!1)}}function AC(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,nc(e)))}function _h(){return LC(),TC(),EC(),kC()}function kC(){if(wt!==5)return!1;var t=ii,e=cy;cy=0;var a=Ey(ir),n=se.T,r=Ae.p;try{Ae.p=32>a?32:a,se.T=null,a=dy,dy=null;var i=ii,o=ir;if(wt=0,Us=ii=null,ir=0,(Ee&6)!==0)throw Error(U(331));var l=Ee;if(Ee|=4,pC(i.current),dC(i,i.current,o,a),Ee=l,oc(0,!1),Ea&&typeof Ea.onPostCommitFiberRoot=="function")try{Ea.onPostCommitFiberRoot(Ju,i)}catch{}return!0}finally{Ae.p=r,se.T=n,AC(t,e)}}function Fw(t,e,a){e=Xa(a,e),e=iy(t.stateNode,e,2),t=ni(t,e,2),t!==null&&(ec(t,2),kn(t))}function Pe(t,e,a){if(t.tag===3)Fw(t,t,a);else for(;e!==null;){if(e.tag===3){Fw(e,t,a);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(ri===null||!ri.has(n))){t=Xa(a,t),a=j_(2),n=ni(e,a,2),n!==null&&(K_(a,n,e,t),ec(n,2),kn(n));break}}e=e.return}}function Sg(t,e,a){var n=t.pingCache;if(n===null){n=t.pingCache=new xD;var r=new Set;n.set(e,r)}else r=n.get(e),r===void 0&&(r=new Set,n.set(e,r));r.has(a)||(uv=!0,r.add(a),t=CD.bind(null,t,e,a),e.then(t,t))}function CD(t,e,a){var n=t.pingCache;n!==null&&n.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Be===t&&(ve&a)===a&&(at===4||at===3&&(ve&62914560)===ve&&300>Ta()-bh?(Ee&2)===0&&Fs(t,0):cv|=a,Bs===ve&&(Bs=0)),kn(t)}function RC(t,e){e===0&&(e=wS()),t=po(t,e),t!==null&&(ec(t,e),kn(t))}function LD(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),RC(t,a)}function TD(t,e){var a=0;switch(t.tag){case 31:case 13:var n=t.stateNode,r=t.memoizedState;r!==null&&(a=r.retryLane);break;case 19:n=t.stateNode;break;case 22:n=t.stateNode._retryCache;break;default:throw Error(U(314))}n!==null&&n.delete(e),RC(t,a)}function ED(t,e){return Ly(t,e)}var th=null,fs=null,hy=!1,ah=!1,_g=!1,$r=0;function kn(t){t!==fs&&t.next===null&&(fs===null?th=fs=t:fs=fs.next=t),ah=!0,hy||(hy=!0,kD())}function oc(t,e){if(!_g&&ah){_g=!0;do for(var a=!1,n=th;n!==null;){if(!e)if(t!==0){var r=n.pendingLanes;if(r===0)var i=0;else{var o=n.suspendedLanes,l=n.pingedLanes;i=(1<<31-Aa(42|t)+1)-1,i&=r&~(o&~l),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,zw(n,i))}else i=ve,i=ch(n,n===Be?i:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(i&3)===0||$u(n,i)||(a=!0,zw(n,i));n=n.next}while(a);_g=!1}}function AD(){DC()}function DC(){ah=hy=!1;var t=0;$r!==0&&BD()&&(t=$r);for(var e=Ta(),a=null,n=th;n!==null;){var r=n.next,i=PC(n,e);i===0?(n.next=null,a===null?th=r:a.next=r,r===null&&(fs=a)):(a=n,(t!==0||(i&3)!==0)&&(ah=!0)),n=r}wt!==0&&wt!==5||oc(t,!1),$r!==0&&($r=0)}function PC(t,e){for(var a=t.suspendedLanes,n=t.pingedLanes,r=t.expirationTimes,i=t.pendingLanes&-62914561;0<i;){var o=31-Aa(i),l=1<<o,u=r[o];u===-1?((l&a)===0||(l&n)!==0)&&(r[o]=aR(l,e)):u<=e&&(t.expiredLanes|=l),i&=~l}if(e=Be,a=ve,a=ch(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n=t.callbackNode,a===0||t===e&&(De===2||De===9)||t.cancelPendingCommit!==null)return n!==null&&n!==null&&$m(n),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||$u(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(n!==null&&$m(n),Ey(a)){case 2:case 8:a=xS;break;case 32:a=Bf;break;case 268435456:a=bS;break;default:a=Bf}return n=NC.bind(null,t),a=Ly(a,n),t.callbackPriority=e,t.callbackNode=a,e}return n!==null&&n!==null&&$m(n),t.callbackPriority=2,t.callbackNode=null,2}function NC(t,e){if(wt!==0&&wt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(_h()&&t.callbackNode!==a)return null;var n=ve;return n=ch(t,t===Be?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n===0?null:(IC(t,n,e),PC(t,Ta()),t.callbackNode!=null&&t.callbackNode===a?NC.bind(null,t):null)}function zw(t,e){if(_h())return null;IC(t,e,!0)}function kD(){FD(function(){(Ee&6)!==0?Ly(IS,AD):DC()})}function fv(){if($r===0){var t=Ms;t===0&&(t=af,af<<=1,(af&261888)===0&&(af=256)),$r=t}return $r}function qw(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:bf(""+t)}function Hw(t,e){var a=e.ownerDocument.createElement("input");return a.name=e.name,a.value=e.value,t.id&&a.setAttribute("form",t.id),e.parentNode.insertBefore(a,e),t=new FormData(t),a.parentNode.removeChild(a),t}function RD(t,e,a,n,r){if(e==="submit"&&a&&a.stateNode===r){var i=qw((r[ma]||null).action),o=n.submitter;o&&(e=(e=o[ma]||null)?qw(e.formAction):o.getAttribute("formAction"),e!==null&&(i=e,o=null));var l=new dh("action","action",null,n,r);t.push({event:l,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if($r!==0){var u=o?Hw(r,o):new FormData(r);ny(a,{pending:!0,data:u,method:r.method,action:i},null,u)}}else typeof i=="function"&&(l.preventDefault(),u=o?Hw(r,o):new FormData(r),ny(a,{pending:!0,data:u,method:r.method,action:i},i,u))},currentTarget:r}]})}}for(mf=0;mf<jg.length;mf++)gf=jg[mf],Gw=gf.toLowerCase(),jw=gf[0].toUpperCase()+gf.slice(1),fn(Gw,"on"+jw);var gf,Gw,jw,mf;fn(KS,"onAnimationEnd");fn(WS,"onAnimationIteration");fn(QS,"onAnimationStart");fn("dblclick","onDoubleClick");fn("focusin","onFocus");fn("focusout","onBlur");fn(XR,"onTransitionRun");fn(YR,"onTransitionStart");fn(ZR,"onTransitionCancel");fn(XS,"onTransitionEnd");Ps("onMouseEnter",["mouseout","mouseover"]);Ps("onMouseLeave",["mouseout","mouseover"]);Ps("onPointerEnter",["pointerout","pointerover"]);Ps("onPointerLeave",["pointerout","pointerover"]);co("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));co("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));co("onBeforeInput",["compositionend","keypress","textInput","paste"]);co("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));co("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));co("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ku="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),DD=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ku));function MC(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var n=t[a],r=n.event;n=n.listeners;e:{var i=void 0;if(e)for(var o=n.length-1;0<=o;o--){var l=n[o],u=l.instance,c=l.currentTarget;if(l=l.listener,u!==i&&r.isPropagationStopped())break e;i=l,r.currentTarget=c;try{i(r)}catch(f){Ff(f)}r.currentTarget=null,i=u}else for(o=0;o<n.length;o++){if(l=n[o],u=l.instance,c=l.currentTarget,l=l.listener,u!==i&&r.isPropagationStopped())break e;i=l,r.currentTarget=c;try{i(r)}catch(f){Ff(f)}r.currentTarget=null,i=u}}}}function ge(t,e){var a=e[Vg];a===void 0&&(a=e[Vg]=new Set);var n=t+"__bubble";a.has(n)||(OC(e,t,2,!1),a.add(n))}function Cg(t,e,a){var n=0;e&&(n|=4),OC(a,t,n,e)}var yf="_reactListening"+Math.random().toString(36).slice(2);function hv(t){if(!t[yf]){t[yf]=!0,TS.forEach(function(a){a!=="selectionchange"&&(DD.has(a)||Cg(a,!1,t),Cg(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[yf]||(e[yf]=!0,Cg("selectionchange",!1,e))}}function OC(t,e,a,n){switch(XC(e)){case 2:var r=oP;break;case 8:r=sP;break;default:r=yv}a=r.bind(null,e,a,t),r=void 0,!qg||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),n?r!==void 0?t.addEventListener(e,a,{capture:!0,passive:r}):t.addEventListener(e,a,!0):r!==void 0?t.addEventListener(e,a,{passive:r}):t.addEventListener(e,a,!1)}function Lg(t,e,a,n,r){var i=n;if((e&1)===0&&(e&2)===0&&n!==null)e:for(;;){if(n===null)return;var o=n.tag;if(o===3||o===4){var l=n.stateNode.containerInfo;if(l===r)break;if(o===4)for(o=n.return;o!==null;){var u=o.tag;if((u===3||u===4)&&o.stateNode.containerInfo===r)return;o=o.return}for(;l!==null;){if(o=ms(l),o===null)return;if(u=o.tag,u===5||u===6||u===26||u===27){n=i=o;continue e}l=l.parentNode}}n=n.return}MS(function(){var c=i,f=Ry(a),p=[];e:{var m=YS.get(t);if(m!==void 0){var y=dh,E=t;switch(t){case"keypress":if(Sf(a)===0)break e;case"keydown":case"keyup":y=TR;break;case"focusin":E="focus",y=rg;break;case"focusout":E="blur",y=rg;break;case"beforeblur":case"afterblur":y=rg;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=Jb;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=mR;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=kR;break;case KS:case WS:case QS:y=vR;break;case XS:y=DR;break;case"scroll":case"scrollend":y=hR;break;case"wheel":y=NR;break;case"copy":case"cut":case"paste":y=xR;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=ew;break;case"toggle":case"beforetoggle":y=OR}var A=(e&4)!==0,T=!A&&(t==="scroll"||t==="scrollend"),I=A?m!==null?m+"Capture":null:m;A=[];for(var g=c,S;g!==null;){var k=g;if(S=k.stateNode,k=k.tag,k!==5&&k!==26&&k!==27||S===null||I===null||(k=Bu(g,I),k!=null&&A.push(Wu(g,k,S))),T)break;g=g.return}0<A.length&&(m=new y(m,E,null,a,f),p.push({event:m,listeners:A}))}}if((e&7)===0){e:{if(m=t==="mouseover"||t==="pointerover",y=t==="mouseout"||t==="pointerout",m&&a!==zg&&(E=a.relatedTarget||a.fromElement)&&(ms(E)||E[Hs]))break e;if((y||m)&&(m=f.window===f?f:(m=f.ownerDocument)?m.defaultView||m.parentWindow:window,y?(E=a.relatedTarget||a.toElement,y=c,E=E?ms(E):null,E!==null&&(T=Zu(E),A=E.tag,E!==T||A!==5&&A!==27&&A!==6)&&(E=null)):(y=null,E=c),y!==E)){if(A=Jb,k="onMouseLeave",I="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(A=ew,k="onPointerLeave",I="onPointerEnter",g="pointer"),T=y==null?m:bu(y),S=E==null?m:bu(E),m=new A(k,g+"leave",y,a,f),m.target=T,m.relatedTarget=S,k=null,ms(f)===c&&(A=new A(I,g+"enter",E,a,f),A.target=S,A.relatedTarget=T,k=A),T=k,y&&E)t:{for(A=PD,I=y,g=E,S=0,k=I;k;k=A(k))S++;k=0;for(var V=g;V;V=A(V))k++;for(;0<S-k;)I=A(I),S--;for(;0<k-S;)g=A(g),k--;for(;S--;){if(I===g||g!==null&&I===g.alternate){A=I;break t}I=A(I),g=A(g)}A=null}else A=null;y!==null&&Kw(p,m,y,A,!1),E!==null&&T!==null&&Kw(p,T,E,A,!0)}}e:{if(m=c?bu(c):window,y=m.nodeName&&m.nodeName.toLowerCase(),y==="select"||y==="input"&&m.type==="file")var q=rw;else if(nw(m))if(zS)q=KR;else{q=GR;var b=HR}else y=m.nodeName,!y||y.toLowerCase()!=="input"||m.type!=="checkbox"&&m.type!=="radio"?c&&ky(c.elementType)&&(q=rw):q=jR;if(q&&(q=q(t,c))){FS(p,q,a,f);break e}b&&b(t,m,c),t==="focusout"&&c&&m.type==="number"&&c.memoizedProps.value!=null&&Fg(m,"number",m.value)}switch(b=c?bu(c):window,t){case"focusin":(nw(b)||b.contentEditable==="true")&&(vs=b,Hg=c,Lu=null);break;case"focusout":Lu=Hg=vs=null;break;case"mousedown":Gg=!0;break;case"contextmenu":case"mouseup":case"dragend":Gg=!1,lw(p,a,f);break;case"selectionchange":if(QR)break;case"keydown":case"keyup":lw(p,a,f)}var v;if(Ny)e:{switch(t){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else ys?BS(t,a)&&(w="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(w="onCompositionStart");w&&(VS&&a.locale!=="ko"&&(ys||w!=="onCompositionStart"?w==="onCompositionEnd"&&ys&&(v=OS()):(Yr=f,Dy="value"in Yr?Yr.value:Yr.textContent,ys=!0)),b=nh(c,w),0<b.length&&(w=new $b(w,t,null,a,f),p.push({event:w,listeners:b}),v?w.data=v:(v=US(a),v!==null&&(w.data=v)))),(v=BR?UR(t,a):FR(t,a))&&(w=nh(c,"onBeforeInput"),0<w.length&&(b=new $b("onBeforeInput","beforeinput",null,a,f),p.push({event:b,listeners:w}),b.data=v)),RD(p,t,c,a,f)}MC(p,e)})}function Wu(t,e,a){return{instance:t,listener:e,currentTarget:a}}function nh(t,e){for(var a=e+"Capture",n=[];t!==null;){var r=t,i=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||i===null||(r=Bu(t,a),r!=null&&n.unshift(Wu(t,r,i)),r=Bu(t,e),r!=null&&n.push(Wu(t,r,i))),t.tag===3)return n;t=t.return}return[]}function PD(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Kw(t,e,a,n,r){for(var i=e._reactName,o=[];a!==null&&a!==n;){var l=a,u=l.alternate,c=l.stateNode;if(l=l.tag,u!==null&&u===n)break;l!==5&&l!==26&&l!==27||c===null||(u=c,r?(c=Bu(a,i),c!=null&&o.unshift(Wu(a,c,u))):r||(c=Bu(a,i),c!=null&&o.push(Wu(a,c,u)))),a=a.return}o.length!==0&&t.push({event:e,listeners:o})}var ND=/\r\n?/g,MD=/\u0000|\uFFFD/g;function Ww(t){return(typeof t=="string"?t:""+t).replace(ND,`
`).replace(MD,"")}function VC(t,e){return e=Ww(e),Ww(t)===e}function Ne(t,e,a,n,r,i){switch(a){case"children":typeof n=="string"?e==="body"||e==="textarea"&&n===""||Ns(t,n):(typeof n=="number"||typeof n=="bigint")&&e!=="body"&&Ns(t,""+n);break;case"className":of(t,"class",n);break;case"tabIndex":of(t,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":of(t,a,n);break;case"style":NS(t,n,i);break;case"data":if(e!=="object"){of(t,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=bf(""+n),t.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(e!=="input"&&Ne(t,e,"name",r.name,r,null),Ne(t,e,"formEncType",r.formEncType,r,null),Ne(t,e,"formMethod",r.formMethod,r,null),Ne(t,e,"formTarget",r.formTarget,r,null)):(Ne(t,e,"encType",r.encType,r,null),Ne(t,e,"method",r.method,r,null),Ne(t,e,"target",r.target,r,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=bf(""+n),t.setAttribute(a,n);break;case"onClick":n!=null&&(t.onclick=tr);break;case"onScroll":n!=null&&ge("scroll",t);break;case"onScrollEnd":n!=null&&ge("scrollend",t);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(U(61));if(a=n.__html,a!=null){if(r.children!=null)throw Error(U(60));t.innerHTML=a}}break;case"multiple":t.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":t.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){t.removeAttribute("xlink:href");break}a=bf(""+n),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""+n):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":n===!0?t.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?t.setAttribute(a,n):t.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?t.removeAttribute(a):t.setAttribute(a,n);break;case"popover":ge("beforetoggle",t),ge("toggle",t),xf(t,"popover",n);break;case"xlinkActuate":Wn(t,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Wn(t,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Wn(t,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Wn(t,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Wn(t,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Wn(t,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Wn(t,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Wn(t,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Wn(t,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":xf(t,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=dR.get(a)||a,xf(t,a,n))}}function py(t,e,a,n,r,i){switch(a){case"style":NS(t,n,i);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(U(61));if(a=n.__html,a!=null){if(r.children!=null)throw Error(U(60));t.innerHTML=a}}break;case"children":typeof n=="string"?Ns(t,n):(typeof n=="number"||typeof n=="bigint")&&Ns(t,""+n);break;case"onScroll":n!=null&&ge("scroll",t);break;case"onScrollEnd":n!=null&&ge("scrollend",t);break;case"onClick":n!=null&&(t.onclick=tr);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ES.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(r=a.endsWith("Capture"),e=a.slice(2,r?a.length-7:void 0),i=t[ma]||null,i=i!=null?i[a]:null,typeof i=="function"&&t.removeEventListener(e,i,r),typeof n=="function")){typeof i!="function"&&i!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(e,n,r);break e}a in t?t[a]=n:n===!0?t.setAttribute(a,""):xf(t,a,n)}}}function Kt(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ge("error",t),ge("load",t);var n=!1,r=!1,i;for(i in a)if(a.hasOwnProperty(i)){var o=a[i];if(o!=null)switch(i){case"src":n=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(U(137,e));default:Ne(t,e,i,o,a,null)}}r&&Ne(t,e,"srcSet",a.srcSet,a,null),n&&Ne(t,e,"src",a.src,a,null);return;case"input":ge("invalid",t);var l=i=o=r=null,u=null,c=null;for(n in a)if(a.hasOwnProperty(n)){var f=a[n];if(f!=null)switch(n){case"name":r=f;break;case"type":o=f;break;case"checked":u=f;break;case"defaultChecked":c=f;break;case"value":i=f;break;case"defaultValue":l=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(U(137,e));break;default:Ne(t,e,n,f,a,null)}}RS(t,i,l,u,c,o,r,!1);return;case"select":ge("invalid",t),n=o=i=null;for(r in a)if(a.hasOwnProperty(r)&&(l=a[r],l!=null))switch(r){case"value":i=l;break;case"defaultValue":o=l;break;case"multiple":n=l;default:Ne(t,e,r,l,a,null)}e=i,a=o,t.multiple=!!n,e!=null?Ls(t,!!n,e,!1):a!=null&&Ls(t,!!n,a,!0);return;case"textarea":ge("invalid",t),i=r=n=null;for(o in a)if(a.hasOwnProperty(o)&&(l=a[o],l!=null))switch(o){case"value":n=l;break;case"defaultValue":r=l;break;case"children":i=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(U(91));break;default:Ne(t,e,o,l,a,null)}PS(t,n,r,i);return;case"option":for(u in a)a.hasOwnProperty(u)&&(n=a[u],n!=null)&&(u==="selected"?t.selected=n&&typeof n!="function"&&typeof n!="symbol":Ne(t,e,u,n,a,null));return;case"dialog":ge("beforetoggle",t),ge("toggle",t),ge("cancel",t),ge("close",t);break;case"iframe":case"object":ge("load",t);break;case"video":case"audio":for(n=0;n<Ku.length;n++)ge(Ku[n],t);break;case"image":ge("error",t),ge("load",t);break;case"details":ge("toggle",t);break;case"embed":case"source":case"link":ge("error",t),ge("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in a)if(a.hasOwnProperty(c)&&(n=a[c],n!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(U(137,e));default:Ne(t,e,c,n,a,null)}return;default:if(ky(e)){for(f in a)a.hasOwnProperty(f)&&(n=a[f],n!==void 0&&py(t,e,f,n,a,void 0));return}}for(l in a)a.hasOwnProperty(l)&&(n=a[l],n!=null&&Ne(t,e,l,n,a,null))}function OD(t,e,a,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,i=null,o=null,l=null,u=null,c=null,f=null;for(y in a){var p=a[y];if(a.hasOwnProperty(y)&&p!=null)switch(y){case"checked":break;case"value":break;case"defaultValue":u=p;default:n.hasOwnProperty(y)||Ne(t,e,y,null,n,p)}}for(var m in n){var y=n[m];if(p=a[m],n.hasOwnProperty(m)&&(y!=null||p!=null))switch(m){case"type":i=y;break;case"name":r=y;break;case"checked":c=y;break;case"defaultChecked":f=y;break;case"value":o=y;break;case"defaultValue":l=y;break;case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(U(137,e));break;default:y!==p&&Ne(t,e,m,y,n,p)}}Ug(t,o,l,u,c,f,i,r);return;case"select":y=o=l=m=null;for(i in a)if(u=a[i],a.hasOwnProperty(i)&&u!=null)switch(i){case"value":break;case"multiple":y=u;default:n.hasOwnProperty(i)||Ne(t,e,i,null,n,u)}for(r in n)if(i=n[r],u=a[r],n.hasOwnProperty(r)&&(i!=null||u!=null))switch(r){case"value":m=i;break;case"defaultValue":l=i;break;case"multiple":o=i;default:i!==u&&Ne(t,e,r,i,n,u)}e=l,a=o,n=y,m!=null?Ls(t,!!a,m,!1):!!n!=!!a&&(e!=null?Ls(t,!!a,e,!0):Ls(t,!!a,a?[]:"",!1));return;case"textarea":y=m=null;for(l in a)if(r=a[l],a.hasOwnProperty(l)&&r!=null&&!n.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:Ne(t,e,l,null,n,r)}for(o in n)if(r=n[o],i=a[o],n.hasOwnProperty(o)&&(r!=null||i!=null))switch(o){case"value":m=r;break;case"defaultValue":y=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(U(91));break;default:r!==i&&Ne(t,e,o,r,n,i)}DS(t,m,y);return;case"option":for(var E in a)m=a[E],a.hasOwnProperty(E)&&m!=null&&!n.hasOwnProperty(E)&&(E==="selected"?t.selected=!1:Ne(t,e,E,null,n,m));for(u in n)m=n[u],y=a[u],n.hasOwnProperty(u)&&m!==y&&(m!=null||y!=null)&&(u==="selected"?t.selected=m&&typeof m!="function"&&typeof m!="symbol":Ne(t,e,u,m,n,y));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var A in a)m=a[A],a.hasOwnProperty(A)&&m!=null&&!n.hasOwnProperty(A)&&Ne(t,e,A,null,n,m);for(c in n)if(m=n[c],y=a[c],n.hasOwnProperty(c)&&m!==y&&(m!=null||y!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(U(137,e));break;default:Ne(t,e,c,m,n,y)}return;default:if(ky(e)){for(var T in a)m=a[T],a.hasOwnProperty(T)&&m!==void 0&&!n.hasOwnProperty(T)&&py(t,e,T,void 0,n,m);for(f in n)m=n[f],y=a[f],!n.hasOwnProperty(f)||m===y||m===void 0&&y===void 0||py(t,e,f,m,n,y);return}}for(var I in a)m=a[I],a.hasOwnProperty(I)&&m!=null&&!n.hasOwnProperty(I)&&Ne(t,e,I,null,n,m);for(p in n)m=n[p],y=a[p],!n.hasOwnProperty(p)||m===y||m==null&&y==null||Ne(t,e,p,m,n,y)}function Qw(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function VD(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var r=a[n],i=r.transferSize,o=r.initiatorType,l=r.duration;if(i&&l&&Qw(o)){for(o=0,l=r.responseEnd,n+=1;n<a.length;n++){var u=a[n],c=u.startTime;if(c>l)break;var f=u.transferSize,p=u.initiatorType;f&&Qw(p)&&(u=u.responseEnd,o+=f*(u<l?1:(l-c)/(u-c)))}if(--n,e+=8*(i+o)/(r.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var my=null,gy=null;function rh(t){return t.nodeType===9?t:t.ownerDocument}function Xw(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function BC(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function yy(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Tg=null;function BD(){var t=window.event;return t&&t.type==="popstate"?t===Tg?!1:(Tg=t,!0):(Tg=null,!1)}var UC=typeof setTimeout=="function"?setTimeout:void 0,UD=typeof clearTimeout=="function"?clearTimeout:void 0,Yw=typeof Promise=="function"?Promise:void 0,FD=typeof queueMicrotask=="function"?queueMicrotask:typeof Yw<"u"?function(t){return Yw.resolve(null).then(t).catch(zD)}:UC;function zD(t){setTimeout(function(){throw t})}function pi(t){return t==="head"}function Zw(t,e){var a=e,n=0;do{var r=a.nextSibling;if(t.removeChild(a),r&&r.nodeType===8)if(a=r.data,a==="/$"||a==="/&"){if(n===0){t.removeChild(r),qs(e);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")Ou(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Ou(a);for(var i=a.firstChild;i;){var o=i.nextSibling,l=i.nodeName;i[tc]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=o}}else a==="body"&&Ou(t.ownerDocument.body);a=r}while(a);qs(e)}function Jw(t,e){var a=t;t=0;do{var n=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=n}while(a)}function vy(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":vy(a),Ay(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function qD(t,e,a,n){for(;t.nodeType===1;){var r=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(n){if(!t[tc])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(i=t.getAttribute("rel"),i==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(i!==r.rel||t.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||t.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||t.getAttribute("title")!==(r.title==null?null:r.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(i=t.getAttribute("src"),(i!==(r.src==null?null:r.src)||t.getAttribute("type")!==(r.type==null?null:r.type)||t.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&i&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var i=r.name==null?null:""+r.name;if(r.type==="hidden"&&t.getAttribute("name")===i)return t}else return t;if(t=Ja(t.nextSibling),t===null)break}return null}function HD(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ja(t.nextSibling),t===null))return null;return t}function FC(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Ja(t.nextSibling),t===null))return null;return t}function Iy(t){return t.data==="$?"||t.data==="$~"}function xy(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function GD(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var n=function(){e(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),t._reactRetry=n}}function Ja(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var by=null;function $w(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return Ja(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function eS(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function zC(t,e,a){switch(e=rh(a),t){case"html":if(t=e.documentElement,!t)throw Error(U(452));return t;case"head":if(t=e.head,!t)throw Error(U(453));return t;case"body":if(t=e.body,!t)throw Error(U(454));return t;default:throw Error(U(451))}}function Ou(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Ay(t)}var $a=new Map,tS=new Set;function ih(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var dr=Ae.d;Ae.d={f:jD,r:KD,D:WD,C:QD,L:XD,m:YD,X:JD,S:ZD,M:$D};function jD(){var t=dr.f(),e=wh();return t||e}function KD(t){var e=Gs(t);e!==null&&e.tag===5&&e.type==="form"?N_(e):dr.r(t)}var Qs=typeof document>"u"?null:document;function qC(t,e,a){var n=Qs;if(n&&typeof e=="string"&&e){var r=Qa(e);r='link[rel="'+t+'"][href="'+r+'"]',typeof a=="string"&&(r+='[crossorigin="'+a+'"]'),tS.has(r)||(tS.add(r),t={rel:t,crossOrigin:a,href:e},n.querySelector(r)===null&&(e=n.createElement("link"),Kt(e,"link",t),Pt(e),n.head.appendChild(e)))}}function WD(t){dr.D(t),qC("dns-prefetch",t,null)}function QD(t,e){dr.C(t,e),qC("preconnect",t,e)}function XD(t,e,a){dr.L(t,e,a);var n=Qs;if(n&&t&&e){var r='link[rel="preload"][as="'+Qa(e)+'"]';e==="image"&&a&&a.imageSrcSet?(r+='[imagesrcset="'+Qa(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(r+='[imagesizes="'+Qa(a.imageSizes)+'"]')):r+='[href="'+Qa(t)+'"]';var i=r;switch(e){case"style":i=zs(t);break;case"script":i=Xs(t)}$a.has(i)||(t=Ke({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),$a.set(i,t),n.querySelector(r)!==null||e==="style"&&n.querySelector(sc(i))||e==="script"&&n.querySelector(lc(i))||(e=n.createElement("link"),Kt(e,"link",t),Pt(e),n.head.appendChild(e)))}}function YD(t,e){dr.m(t,e);var a=Qs;if(a&&t){var n=e&&typeof e.as=="string"?e.as:"script",r='link[rel="modulepreload"][as="'+Qa(n)+'"][href="'+Qa(t)+'"]',i=r;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Xs(t)}if(!$a.has(i)&&(t=Ke({rel:"modulepreload",href:t},e),$a.set(i,t),a.querySelector(r)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(lc(i)))return}n=a.createElement("link"),Kt(n,"link",t),Pt(n),a.head.appendChild(n)}}}function ZD(t,e,a){dr.S(t,e,a);var n=Qs;if(n&&t){var r=Cs(n).hoistableStyles,i=zs(t);e=e||"default";var o=r.get(i);if(!o){var l={loading:0,preload:null};if(o=n.querySelector(sc(i)))l.loading=5;else{t=Ke({rel:"stylesheet",href:t,"data-precedence":e},a),(a=$a.get(i))&&pv(t,a);var u=o=n.createElement("link");Pt(u),Kt(u,"link",t),u._p=new Promise(function(c,f){u.onload=c,u.onerror=f}),u.addEventListener("load",function(){l.loading|=1}),u.addEventListener("error",function(){l.loading|=2}),l.loading|=4,Rf(o,e,n)}o={type:"stylesheet",instance:o,count:1,state:l},r.set(i,o)}}}function JD(t,e){dr.X(t,e);var a=Qs;if(a&&t){var n=Cs(a).hoistableScripts,r=Xs(t),i=n.get(r);i||(i=a.querySelector(lc(r)),i||(t=Ke({src:t,async:!0},e),(e=$a.get(r))&&mv(t,e),i=a.createElement("script"),Pt(i),Kt(i,"link",t),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(r,i))}}function $D(t,e){dr.M(t,e);var a=Qs;if(a&&t){var n=Cs(a).hoistableScripts,r=Xs(t),i=n.get(r);i||(i=a.querySelector(lc(r)),i||(t=Ke({src:t,async:!0,type:"module"},e),(e=$a.get(r))&&mv(t,e),i=a.createElement("script"),Pt(i),Kt(i,"link",t),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(r,i))}}function aS(t,e,a,n){var r=(r=ei.current)?ih(r):null;if(!r)throw Error(U(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(e=zs(a.href),a=Cs(r).hoistableStyles,n=a.get(e),n||(n={type:"style",instance:null,count:0,state:null},a.set(e,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=zs(a.href);var i=Cs(r).hoistableStyles,o=i.get(t);if(o||(r=r.ownerDocument||r,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(t,o),(i=r.querySelector(sc(t)))&&!i._p&&(o.instance=i,o.state.loading=5),$a.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},$a.set(t,a),i||eP(r,t,a,o.state))),e&&n===null)throw Error(U(528,""));return o}if(e&&n!==null)throw Error(U(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=Xs(a),a=Cs(r).hoistableScripts,n=a.get(e),n||(n={type:"script",instance:null,count:0,state:null},a.set(e,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(U(444,t))}}function zs(t){return'href="'+Qa(t)+'"'}function sc(t){return'link[rel="stylesheet"]['+t+"]"}function HC(t){return Ke({},t,{"data-precedence":t.precedence,precedence:null})}function eP(t,e,a,n){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?n.loading=1:(e=t.createElement("link"),n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2}),Kt(e,"link",a),Pt(e),t.head.appendChild(e))}function Xs(t){return'[src="'+Qa(t)+'"]'}function lc(t){return"script[async]"+t}function nS(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var n=t.querySelector('style[data-href~="'+Qa(a.href)+'"]');if(n)return e.instance=n,Pt(n),n;var r=Ke({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(t.ownerDocument||t).createElement("style"),Pt(n),Kt(n,"style",r),Rf(n,a.precedence,t),e.instance=n;case"stylesheet":r=zs(a.href);var i=t.querySelector(sc(r));if(i)return e.state.loading|=4,e.instance=i,Pt(i),i;n=HC(a),(r=$a.get(r))&&pv(n,r),i=(t.ownerDocument||t).createElement("link"),Pt(i);var o=i;return o._p=new Promise(function(l,u){o.onload=l,o.onerror=u}),Kt(i,"link",n),e.state.loading|=4,Rf(i,a.precedence,t),e.instance=i;case"script":return i=Xs(a.src),(r=t.querySelector(lc(i)))?(e.instance=r,Pt(r),r):(n=a,(r=$a.get(i))&&(n=Ke({},a),mv(n,r)),t=t.ownerDocument||t,r=t.createElement("script"),Pt(r),Kt(r,"link",n),t.head.appendChild(r),e.instance=r);case"void":return null;default:throw Error(U(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,Rf(n,a.precedence,t));return e.instance}function Rf(t,e,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=n.length?n[n.length-1]:null,i=r,o=0;o<n.length;o++){var l=n[o];if(l.dataset.precedence===e)i=l;else if(i!==r)break}i?i.parentNode.insertBefore(t,i.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function pv(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function mv(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Df=null;function rS(t,e,a){if(Df===null){var n=new Map,r=Df=new Map;r.set(a,n)}else r=Df,n=r.get(a),n||(n=new Map,r.set(a,n));if(n.has(t))return n;for(n.set(t,null),a=a.getElementsByTagName(t),r=0;r<a.length;r++){var i=a[r];if(!(i[tc]||i[Ht]||t==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var o=i.getAttribute(e)||"";o=t+o;var l=n.get(o);l?l.push(i):n.set(o,[i])}}return n}function iS(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function tP(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function GC(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function aP(t,e,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var r=zs(n.href),i=e.querySelector(sc(r));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=oh.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=i,Pt(i);return}i=e.ownerDocument||e,n=HC(n),(r=$a.get(r))&&pv(n,r),i=i.createElement("link"),Pt(i);var o=i;o._p=new Promise(function(l,u){o.onload=l,o.onerror=u}),Kt(i,"link",n),a.instance=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=oh.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var Eg=0;function nP(t,e){return t.stylesheets&&t.count===0&&Pf(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var n=setTimeout(function(){if(t.stylesheets&&Pf(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},6e4+e);0<t.imgBytes&&Eg===0&&(Eg=62500*VD());var r=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Pf(t,t.stylesheets),t.unsuspend)){var i=t.unsuspend;t.unsuspend=null,i()}},(t.imgBytes>Eg?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(n),clearTimeout(r)}}:null}function oh(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Pf(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var sh=null;function Pf(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,sh=new Map,e.forEach(rP,t),sh=null,oh.call(t))}function rP(t,e){if(!(e.state.loading&4)){var a=sh.get(t);if(a)var n=a.get(null);else{a=new Map,sh.set(t,a);for(var r=t.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<r.length;i++){var o=r[i];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(a.set(o.dataset.precedence,o),n=o)}n&&a.set(null,n)}r=e.instance,o=r.getAttribute("data-precedence"),i=a.get(o)||n,i===n&&a.set(null,r),a.set(o,r),this.count++,n=oh.bind(this),r.addEventListener("load",n),r.addEventListener("error",n),i?i.parentNode.insertBefore(r,i.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(r,t.firstChild)),e.state.loading|=4}}var Qu={$$typeof:er,Provider:null,Consumer:null,_currentValue:eo,_currentValue2:eo,_threadCount:0};function iP(t,e,a,n,r,i,o,l,u){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=eg(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=eg(0),this.hiddenUpdates=eg(null),this.identifierPrefix=n,this.onUncaughtError=r,this.onCaughtError=i,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=u,this.incompleteTransitions=new Map}function jC(t,e,a,n,r,i,o,l,u,c,f,p){return t=new iP(t,e,a,o,u,c,f,p,l),e=1,i===!0&&(e|=24),i=Ca(3,null,null,e),t.current=i,i.stateNode=t,e=zy(),e.refCount++,t.pooledCache=e,e.refCount++,i.memoizedState={element:n,isDehydrated:a,cache:e},Gy(i),t}function KC(t){return t?(t=bs,t):bs}function WC(t,e,a,n,r,i){r=KC(r),n.context===null?n.context=r:n.pendingContext=r,n=ai(e),n.payload={element:a},i=i===void 0?null:i,i!==null&&(n.callback=i),a=ni(t,n,e),a!==null&&(pa(a,t,e),Eu(a,t,e))}function oS(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function gv(t,e){oS(t,e),(t=t.alternate)&&oS(t,e)}function QC(t){if(t.tag===13||t.tag===31){var e=po(t,67108864);e!==null&&pa(e,t,67108864),gv(t,67108864)}}function sS(t){if(t.tag===13||t.tag===31){var e=ka();e=Ty(e);var a=po(t,e);a!==null&&pa(a,t,e),gv(t,e)}}var lh=!0;function oP(t,e,a,n){var r=se.T;se.T=null;var i=Ae.p;try{Ae.p=2,yv(t,e,a,n)}finally{Ae.p=i,se.T=r}}function sP(t,e,a,n){var r=se.T;se.T=null;var i=Ae.p;try{Ae.p=8,yv(t,e,a,n)}finally{Ae.p=i,se.T=r}}function yv(t,e,a,n){if(lh){var r=wy(n);if(r===null)Lg(t,e,n,uh,a),lS(t,n);else if(uP(r,t,e,a,n))n.stopPropagation();else if(lS(t,n),e&4&&-1<lP.indexOf(t)){for(;r!==null;){var i=Gs(r);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var o=Zi(i.pendingLanes);if(o!==0){var l=i;for(l.pendingLanes|=2,l.entangledLanes|=2;o;){var u=1<<31-Aa(o);l.entanglements[1]|=u,o&=~u}kn(i),(Ee&6)===0&&(Jf=Ta()+500,oc(0,!1))}}break;case 31:case 13:l=po(i,2),l!==null&&pa(l,i,2),wh(),gv(i,2)}if(i=wy(n),i===null&&Lg(t,e,n,uh,a),i===r)break;r=i}r!==null&&n.stopPropagation()}else Lg(t,e,n,null,a)}}function wy(t){return t=Ry(t),vv(t)}var uh=null;function vv(t){if(uh=null,t=ms(t),t!==null){var e=Zu(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=pS(e),t!==null)return t;t=null}else if(a===31){if(t=mS(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return uh=t,null}function XC(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(X2()){case IS:return 2;case xS:return 8;case Bf:case Y2:return 32;case bS:return 268435456;default:return 32}default:return 32}}var Sy=!1,oi=null,si=null,li=null,Xu=new Map,Yu=new Map,Qr=[],lP="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function lS(t,e){switch(t){case"focusin":case"focusout":oi=null;break;case"dragenter":case"dragleave":si=null;break;case"mouseover":case"mouseout":li=null;break;case"pointerover":case"pointerout":Xu.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Yu.delete(e.pointerId)}}function yu(t,e,a,n,r,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:a,eventSystemFlags:n,nativeEvent:i,targetContainers:[r]},e!==null&&(e=Gs(e),e!==null&&QC(e)),t):(t.eventSystemFlags|=n,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function uP(t,e,a,n,r){switch(e){case"focusin":return oi=yu(oi,t,e,a,n,r),!0;case"dragenter":return si=yu(si,t,e,a,n,r),!0;case"mouseover":return li=yu(li,t,e,a,n,r),!0;case"pointerover":var i=r.pointerId;return Xu.set(i,yu(Xu.get(i)||null,t,e,a,n,r)),!0;case"gotpointercapture":return i=r.pointerId,Yu.set(i,yu(Yu.get(i)||null,t,e,a,n,r)),!0}return!1}function YC(t){var e=ms(t.target);if(e!==null){var a=Zu(e);if(a!==null){if(e=a.tag,e===13){if(e=pS(a),e!==null){t.blockedOn=e,jb(t.priority,function(){sS(a)});return}}else if(e===31){if(e=mS(a),e!==null){t.blockedOn=e,jb(t.priority,function(){sS(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Nf(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=wy(t.nativeEvent);if(a===null){a=t.nativeEvent;var n=new a.constructor(a.type,a);zg=n,a.target.dispatchEvent(n),zg=null}else return e=Gs(a),e!==null&&QC(e),t.blockedOn=a,!1;e.shift()}return!0}function uS(t,e,a){Nf(t)&&a.delete(e)}function cP(){Sy=!1,oi!==null&&Nf(oi)&&(oi=null),si!==null&&Nf(si)&&(si=null),li!==null&&Nf(li)&&(li=null),Xu.forEach(uS),Yu.forEach(uS)}function vf(t,e){t.blockedOn===e&&(t.blockedOn=null,Sy||(Sy=!0,St.unstable_scheduleCallback(St.unstable_NormalPriority,cP)))}var If=null;function cS(t){If!==t&&(If=t,St.unstable_scheduleCallback(St.unstable_NormalPriority,function(){If===t&&(If=null);for(var e=0;e<t.length;e+=3){var a=t[e],n=t[e+1],r=t[e+2];if(typeof n!="function"){if(vv(n||a)===null)continue;break}var i=Gs(a);i!==null&&(t.splice(e,3),e-=3,ny(i,{pending:!0,data:r,method:a.method,action:n},n,r))}}))}function qs(t){function e(u){return vf(u,t)}oi!==null&&vf(oi,t),si!==null&&vf(si,t),li!==null&&vf(li,t),Xu.forEach(e),Yu.forEach(e);for(var a=0;a<Qr.length;a++){var n=Qr[a];n.blockedOn===t&&(n.blockedOn=null)}for(;0<Qr.length&&(a=Qr[0],a.blockedOn===null);)YC(a),a.blockedOn===null&&Qr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var r=a[n],i=a[n+1],o=r[ma]||null;if(typeof i=="function")o||cS(a);else if(o){var l=null;if(i&&i.hasAttribute("formAction")){if(r=i,o=i[ma]||null)l=o.formAction;else if(vv(r)!==null)continue}else l=o.action;typeof l=="function"?a[n+1]=l:(a.splice(n,3),n-=3),cS(a)}}}function ZC(){function t(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(o){return r=o})},focusReset:"manual",scroll:"manual"})}function e(){r!==null&&(r(),r=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,r=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),r!==null&&(r(),r=null)}}}function Iv(t){this._internalRoot=t}Ch.prototype.render=Iv.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(U(409));var a=e.current,n=ka();WC(a,n,t,e,null,null)};Ch.prototype.unmount=Iv.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;WC(t.current,2,null,t,null,null),wh(),e[Hs]=null}};function Ch(t){this._internalRoot=t}Ch.prototype.unstable_scheduleHydration=function(t){if(t){var e=LS();t={blockedOn:null,target:t,priority:e};for(var a=0;a<Qr.length&&e!==0&&e<Qr[a].priority;a++);Qr.splice(a,0,t),a===0&&YC(t)}};var dS=fS.version;if(dS!=="19.2.6")throw Error(U(527,dS,"19.2.6"));Ae.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(U(188)):(t=Object.keys(t).join(","),Error(U(268,t)));return t=q2(e),t=t!==null?gS(t):null,t=t===null?null:t.stateNode,t};var dP={bundleType:0,version:"19.2.6",rendererPackageName:"react-dom",currentDispatcherRef:se,reconcilerVersion:"19.2.6"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(vu=__REACT_DEVTOOLS_GLOBAL_HOOK__,!vu.isDisabled&&vu.supportsFiber))try{Ju=vu.inject(dP),Ea=vu}catch{}var vu;Lh.createRoot=function(t,e){if(!hS(t))throw Error(U(299));var a=!1,n="",r=q_,i=H_,o=G_;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(r=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&(o=e.onRecoverableError)),e=jC(t,1,!1,null,null,a,n,null,r,i,o,ZC),t[Hs]=e.current,hv(t),new Iv(e)};Lh.hydrateRoot=function(t,e,a){if(!hS(t))throw Error(U(299));var n=!1,r="",i=q_,o=H_,l=G_,u=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(r=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(o=a.onCaughtError),a.onRecoverableError!==void 0&&(l=a.onRecoverableError),a.formState!==void 0&&(u=a.formState)),e=jC(t,1,!0,e,a??null,n,r,u,i,o,l,ZC),e.context=KC(null),a=e.current,n=ka(),n=Ty(n),r=ai(n),r.callback=null,ni(a,r,n),a=n,e.current.lanes=a,ec(e,a),kn(e),t[Hs]=e.current,hv(t),new Ch(e)};Lh.version="19.2.6"});var tL=Sn((YV,eL)=>{"use strict";function $C(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE($C)}catch(t){console.error(t)}}$C(),eL.exports=JC()});function Ul(t,e){return t===0?lt[2]:t<=e?lt[1]:lt[0]}function ea(t){return[t.brand,t.name,t.variant].filter(Boolean).join(" \xB7 ")}function Bt(t){return t.normalize("NFKC").toLowerCase().trim().replace(/\s+/g," ")}function im(t,e,a=""){t.brand===$3&&(a+=" Spark Dispo 2.0 20000 20,000"),t.brand===eV&&(a+=" 50000 50,000");let n=Bt(ea(t)+" "+t.category+" "+a);return Bt(e).split(" ").every(r=>n.includes(r))}function Ua(t){return new Intl.DateTimeFormat("en-PH",{timeZone:"Asia/Manila",month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit",hour12:!0}).format(new Date(t))}function qn(t){let e=new Map;for(let a of t){let n=e.get(a.brand)??[];n.push(a),e.set(a.brand,n)}return Array.from(e)}function gn(t){return t.price==null?"":t.highPrice!=null&&t.highPrice!==t.price?Vt(t.price)+"\u2013"+Vt(t.highPrice):Vt(t.price)}var Xo,lt,mn,F1,UA,$3,eV,Vt,Fa=Xd(()=>{"use strict";Xo=["Devices","Disposables","Pods","Cartridges","E-liquids","Accessories"],lt=["In stock","Low stock","Out of stock"],mn=["Cash","GCash","Maya","Unspecified"];F1={Devices:-1,Disposables:-1,Pods:-1,Cartridges:-1,"E-liquids":-1,Accessories:-1},UA=t=>t==="E-liquids"||t==="Disposables"||t==="Pods"?"Flavor":"Variant";$3="Spark Basic X 20K Puffs",eV="XFlava 50K Puffs V2 Clear";Vt=t=>"\u20B1"+t.toLocaleString("en-PH")});function kd(t,e){let a=new Date(t+"T00:00:00Z");return a.setUTCDate(a.getUTCDate()+e),a.toISOString().slice(0,10)}function rV(t,e){let a=new Date(t+"T00:00:00Z");if(e==="Month"){let n=t.slice(0,7)+"-01";return a.setUTCMonth(a.getUTCMonth()+1,0),{start:n,end:a.toISOString().slice(0,10),label:a.toLocaleDateString("en-PH",{month:"long",year:"numeric",timeZone:"UTC"})}}if(e==="Week"){let n=kd(t,-((a.getUTCDay()+6)%7)),r=kd(n,6);return{start:n,end:r,label:Ui(n,!1)+" \u2013 "+Ui(r)}}return{start:t,end:t,label:Ui(t)}}function sm(t,e,a){let{start:n,end:r,label:i}=rV(e,a),o=g=>g.day>=n&&g.day<=r&&!g.voided,l=t.sales.filter(o),u=t.expenses.filter(o),c=mn.map(g=>({name:g,total:0})),f=0,p=0,m=new Map,y=new Map;for(let g of l){let S=g.price*g.quantity;f+=S,p+=g.quantity;let k=m.get(g.product)??{id:g.product,label:g.label,quantity:0,total:0,stamp:g.stamp};k.quantity+=g.quantity,k.total+=S,g.stamp>k.stamp&&(k.label=g.label,k.stamp=g.stamp),m.set(g.product,k),c.find(V=>V.name===g.tender).total+=S,y.set(g.day,(y.get(g.day)??0)+S)}let E=u.reduce((g,S)=>g+S.amount,0),A=t.items.reduce((g,S)=>g+(S.unitPrice??0)*100*S.stock,0),T=t.items.some(g=>g.stock>0&&g.unitPrice===null),I=[...m.values()].sort((g,S)=>S.quantity-g.quantity||S.total-g.total||g.label.localeCompare(S.label));return{start:n,end:r,label:i,units:p,sales:l,expenses:u,revenue:f,outgoing:E,channels:c,dates:y,ranked:I,retail:T?null:A}}var Qe,z1,sn,Ui,Fi=Xd(()=>{"use strict";Fa();Qe=t=>new Intl.NumberFormat("en-PH",{style:"currency",currency:"PHP",minimumFractionDigits:t%100===0?0:2,maximumFractionDigits:2}).format(t/100),z1=t=>/^\d{1,7}(?:\.\d{1,2})?$/.test(t.trim())?Math.round(Number(t)*100):null,sn=(t=Date.now())=>new Date(t+8*36e5).toISOString().slice(0,10),Ui=(t,e=!0)=>new Date(t+"T00:00:00Z").toLocaleDateString("en-PH",{timeZone:"UTC",month:"short",day:"numeric",year:e?"numeric":void 0})});var ek=Sn(um=>{"use strict";/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var oV=Symbol.for("react.transitional.element"),sV=Symbol.for("react.fragment");function $A(t,e,a){var n=null;if(a!==void 0&&(n=""+a),e.key!==void 0&&(n=""+e.key),"key"in e){a={};for(var r in e)r!=="key"&&(a[r]=e[r])}else a=e;return e=a.ref,{$$typeof:oV,type:t,key:n,ref:e!==void 0?e:null,props:a}}um.Fragment=sV;um.jsx=$A;um.jsxs=$A});var Tt=Sn((r9,tk)=>{"use strict";tk.exports=ek()});function xV(t,e){return IV(t,e||{},0,0)}function pm(t,e){if(e){for(var a=new aa(t.length),n=0;n<t.length;++n)a[n]=t.charCodeAt(n);return a}if(yk)return yk.encode(t);for(var r=t.length,i=new aa(t.length+(t.length>>1)),o=0,l=function(f){i[o++]=f},n=0;n<r;++n){if(o+5>i.length){var u=new aa(o+8+(r-n<<1));u.set(i),i=u}var c=t.charCodeAt(n);c<128||e?l(c):c<2048?(l(192|c>>6),l(128|c&63)):c>55295&&c<57344?(c=65536+(c&1047552)|t.charCodeAt(++n)&1023,l(240|c>>18),l(128|c>>12&63),l(128|c>>6&63),l(128|c&63)):(l(224|c>>12),l(128|c>>6&63),l(128|c&63))}return Sk(i,0,o)}function Lk(t,e){e||(e={});var a={},n=[];Ck(t,"",a,e);var r=0,i=0;for(var o in a){var l=a[o],u=l[0],c=l[1],f=c.level==0?0:8,p=pm(o),m=p.length,y=c.comment,E=y&&pm(y),A=E&&E.length,T=tx(c.extra);m>65535&&gm(11);var I=f?xV(u,c):u,g=I.length,S=vV();S.p(u),n.push(_k(c,{size:u.length,crc:S.d(),c:I,f:p,m:E,u:m!=o.length||E&&y.length!=A,o:r,compression:f})),r+=30+m+T+g,i+=76+2*(m+T)+(A||0)+g}for(var k=new aa(i+22),V=r,q=i-r,b=0;b<n.length;++b){var p=n[b];vk(k,p.o,p,p.f,p.u,p.c.length);var v=30+p.f.length+tx(p.extra);k.set(p.c,p.o+v),vk(k,r,p,p.f,p.u,p.c.length,p.o,p.m),r+=16+v+(p.m?p.m.length:0)}return SV(k,r,n.length,q,V),k}var aa,ba,mm,ax,nx,hk,Ik,xk,dV,Z1,bk,D9,pk,J1,Rr,ke,Nd,$o,ke,ke,ke,ke,hm,ke,fV,hV,wk,Sk,pV,gm,Dr,Dd,Y1,$1,mk,Pd,ex,gk,mV,rx,gV,yV,vV,IV,_k,Wt,Ck,yk,bV,wV,tx,vk,SV,Tk=Xd(()=>{aa=Uint8Array,ba=Uint16Array,mm=Uint32Array,ax=new aa([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),nx=new aa([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),hk=new aa([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ik=function(t,e){for(var a=new ba(31),n=0;n<31;++n)a[n]=e+=1<<t[n-1];for(var r=new mm(a[30]),n=1;n<30;++n)for(var i=a[n];i<a[n+1];++i)r[i]=i-a[n]<<5|n;return[a,r]},xk=Ik(ax,2),dV=xk[0],Z1=xk[1];dV[28]=258,Z1[258]=28;bk=Ik(nx,0),D9=bk[0],pk=bk[1],J1=new ba(32768);for(ke=0;ke<32768;++ke)Rr=(ke&43690)>>>1|(ke&21845)<<1,Rr=(Rr&52428)>>>2|(Rr&13107)<<2,Rr=(Rr&61680)>>>4|(Rr&3855)<<4,J1[ke]=((Rr&65280)>>>8|(Rr&255)<<8)>>>1;Nd=(function(t,e,a){for(var n=t.length,r=0,i=new ba(e);r<n;++r)t[r]&&++i[t[r]-1];var o=new ba(e);for(r=0;r<e;++r)o[r]=o[r-1]+i[r-1]<<1;var l;if(a){l=new ba(1<<e);var u=15-e;for(r=0;r<n;++r)if(t[r])for(var c=r<<4|t[r],f=e-t[r],p=o[t[r]-1]++<<f,m=p|(1<<f)-1;p<=m;++p)l[J1[p]>>>u]=c}else for(l=new ba(n),r=0;r<n;++r)t[r]&&(l[r]=J1[o[t[r]-1]++]>>>15-t[r]);return l}),$o=new aa(288);for(ke=0;ke<144;++ke)$o[ke]=8;for(ke=144;ke<256;++ke)$o[ke]=9;for(ke=256;ke<280;++ke)$o[ke]=7;for(ke=280;ke<288;++ke)$o[ke]=8;hm=new aa(32);for(ke=0;ke<32;++ke)hm[ke]=5;fV=Nd($o,9,0),hV=Nd(hm,5,0),wk=function(t){return(t+7)/8|0},Sk=function(t,e,a){(e==null||e<0)&&(e=0),(a==null||a>t.length)&&(a=t.length);var n=new(t.BYTES_PER_ELEMENT==2?ba:t.BYTES_PER_ELEMENT==4?mm:aa)(a-e);return n.set(t.subarray(e,a)),n},pV=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],gm=function(t,e,a){var n=new Error(e||pV[t]);if(n.code=t,Error.captureStackTrace&&Error.captureStackTrace(n,gm),!a)throw n;return n},Dr=function(t,e,a){a<<=e&7;var n=e/8|0;t[n]|=a,t[n+1]|=a>>>8},Dd=function(t,e,a){a<<=e&7;var n=e/8|0;t[n]|=a,t[n+1]|=a>>>8,t[n+2]|=a>>>16},Y1=function(t,e){for(var a=[],n=0;n<t.length;++n)t[n]&&a.push({s:n,f:t[n]});var r=a.length,i=a.slice();if(!r)return[rx,0];if(r==1){var o=new aa(a[0].s+1);return o[a[0].s]=1,[o,1]}a.sort(function(V,q){return V.f-q.f}),a.push({s:-1,f:25001});var l=a[0],u=a[1],c=0,f=1,p=2;for(a[0]={s:-1,f:l.f+u.f,l,r:u};f!=r-1;)l=a[a[c].f<a[p].f?c++:p++],u=a[c!=f&&a[c].f<a[p].f?c++:p++],a[f++]={s:-1,f:l.f+u.f,l,r:u};for(var m=i[0].s,n=1;n<r;++n)i[n].s>m&&(m=i[n].s);var y=new ba(m+1),E=$1(a[f-1],y,0);if(E>e){var n=0,A=0,T=E-e,I=1<<T;for(i.sort(function(q,b){return y[b.s]-y[q.s]||q.f-b.f});n<r;++n){var g=i[n].s;if(y[g]>e)A+=I-(1<<E-y[g]),y[g]=e;else break}for(A>>>=T;A>0;){var S=i[n].s;y[S]<e?A-=1<<e-y[S]++-1:++n}for(;n>=0&&A;--n){var k=i[n].s;y[k]==e&&(--y[k],++A)}E=e}return[new aa(y),E]},$1=function(t,e,a){return t.s==-1?Math.max($1(t.l,e,a+1),$1(t.r,e,a+1)):e[t.s]=a},mk=function(t){for(var e=t.length;e&&!t[--e];);for(var a=new ba(++e),n=0,r=t[0],i=1,o=function(u){a[n++]=u},l=1;l<=e;++l)if(t[l]==r&&l!=e)++i;else{if(!r&&i>2){for(;i>138;i-=138)o(32754);i>2&&(o(i>10?i-11<<5|28690:i-3<<5|12305),i=0)}else if(i>3){for(o(r),--i;i>6;i-=6)o(8304);i>2&&(o(i-3<<5|8208),i=0)}for(;i--;)o(r);i=1,r=t[l]}return[a.subarray(0,n),e]},Pd=function(t,e){for(var a=0,n=0;n<e.length;++n)a+=t[n]*e[n];return a},ex=function(t,e,a){var n=a.length,r=wk(e+2);t[r]=n&255,t[r+1]=n>>>8,t[r+2]=t[r]^255,t[r+3]=t[r+1]^255;for(var i=0;i<n;++i)t[r+i+4]=a[i];return(r+4+n)*8},gk=function(t,e,a,n,r,i,o,l,u,c,f){Dr(e,f++,a),++r[256];for(var p=Y1(r,15),m=p[0],y=p[1],E=Y1(i,15),A=E[0],T=E[1],I=mk(m),g=I[0],S=I[1],k=mk(A),V=k[0],q=k[1],b=new ba(19),v=0;v<g.length;++v)b[g[v]&31]++;for(var v=0;v<V.length;++v)b[V[v]&31]++;for(var w=Y1(b,7),C=w[0],L=w[1],R=19;R>4&&!C[hk[R-1]];--R);var _=c+5<<3,ie=Pd(r,$o)+Pd(i,hm)+o,ne=Pd(r,m)+Pd(i,A)+o+14+3*R+Pd(b,C)+(2*b[16]+3*b[17]+7*b[18]);if(_<=ie&&_<=ne)return ex(e,f,t.subarray(u,u+c));var Oe,be,Le,Re;if(Dr(e,f,1+(ne<ie)),f+=2,ne<ie){Oe=Nd(m,y,0),be=m,Le=Nd(A,T,0),Re=A;var ct=Nd(C,L,0);Dr(e,f,S-257),Dr(e,f+5,q-1),Dr(e,f+10,R-4),f+=14;for(var v=0;v<R;++v)Dr(e,f+3*v,C[hk[v]]);f+=3*R;for(var ze=[g,V],Je=0;Je<2;++Je)for(var dt=ze[Je],v=0;v<dt.length;++v){var Q=dt[v]&31;Dr(e,f,ct[Q]),f+=C[Q],Q>15&&(Dr(e,f,dt[v]>>>5&127),f+=dt[v]>>>12)}}else Oe=fV,be=$o,Le=hV,Re=hm;for(var v=0;v<l;++v)if(n[v]>255){var Q=n[v]>>>18&31;Dd(e,f,Oe[Q+257]),f+=be[Q+257],Q>7&&(Dr(e,f,n[v]>>>23&31),f+=ax[Q]);var oe=n[v]&31;Dd(e,f,Le[oe]),f+=Re[oe],oe>3&&(Dd(e,f,n[v]>>>5&8191),f+=nx[oe])}else Dd(e,f,Oe[n[v]]),f+=be[n[v]];return Dd(e,f,Oe[256]),f+be[256]},mV=new mm([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),rx=new aa(0),gV=function(t,e,a,n,r,i){var o=t.length,l=new aa(n+o+5*(1+Math.ceil(o/7e3))+r),u=l.subarray(n,l.length-r),c=0;if(!e||o<8)for(var f=0;f<=o;f+=65535){var p=f+65535;p>=o&&(u[c>>3]=i),c=ex(u,c+1,t.subarray(f,p))}else{for(var m=mV[e-1],y=m>>>13,E=m&8191,A=(1<<a)-1,T=new ba(32768),I=new ba(A+1),g=Math.ceil(a/3),S=2*g,k=function(re){return(t[re]^t[re+1]<<g^t[re+2]<<S)&A},V=new mm(25e3),q=new ba(288),b=new ba(32),v=0,w=0,f=0,C=0,L=0,R=0;f<o;++f){var _=k(f),ie=f&32767,ne=I[_];if(T[ie]=ne,I[_]=ie,L<=f){var Oe=o-f;if((v>7e3||C>24576)&&Oe>423){c=gk(t,u,0,V,q,b,w,C,R,f-R,c),C=v=w=0,R=f;for(var be=0;be<286;++be)q[be]=0;for(var be=0;be<30;++be)b[be]=0}var Le=2,Re=0,ct=E,ze=ie-ne&32767;if(Oe>2&&_==k(f-ze))for(var Je=Math.min(y,Oe)-1,dt=Math.min(32767,f),Q=Math.min(258,Oe);ze<=dt&&--ct&&ie!=ne;){if(t[f+Le]==t[f+Le-ze]){for(var oe=0;oe<Q&&t[f+oe]==t[f+oe-ze];++oe);if(oe>Le){if(Le=oe,Re=ze,oe>Je)break;for(var it=Math.min(ze,oe-2),$e=0,be=0;be<it;++be){var za=f-ze+be+32768&32767,un=T[za],Qt=za-un+32768&32767;Qt>$e&&($e=Qt,ne=za)}}}ie=ne,ne=T[ie],ze+=ie-ne+32768&32767}if(Re){V[C++]=268435456|Z1[Le]<<18|pk[Re];var jn=Z1[Le]&31,qa=pk[Re]&31;w+=ax[jn]+nx[qa],++q[257+jn],++b[qa],L=f+Le,++v}else V[C++]=t[f],++q[t[f]]}}c=gk(t,u,i,V,q,b,w,C,R,f-R,c),!i&&c&7&&(c=ex(u,c+1,rx))}return Sk(l,0,n+wk(c)+r)},yV=(function(){for(var t=new Int32Array(256),e=0;e<256;++e){for(var a=e,n=9;--n;)a=(a&1&&-306674912)^a>>>1;t[e]=a}return t})(),vV=function(){var t=-1;return{p:function(e){for(var a=t,n=0;n<e.length;++n)a=yV[a&255^e[n]]^a>>>8;t=a},d:function(){return~t}}},IV=function(t,e,a,n,r){return gV(t,e.level==null?6:e.level,e.mem==null?Math.ceil(Math.max(8,Math.min(13,Math.log(t.length)))*1.5):12+e.mem,a,n,!r)},_k=function(t,e){var a={};for(var n in t)a[n]=t[n];for(var n in e)a[n]=e[n];return a},Wt=function(t,e,a){for(;a;++e)t[e]=a,a>>>=8};Ck=function(t,e,a,n){for(var r in t){var i=t[r],o=e+r,l=n;Array.isArray(i)&&(l=_k(n,i[1]),i=i[0]),i instanceof aa?a[o]=[i,l]:(a[o+="/"]=[new aa(0),l],Ck(i,o,a,n))}},yk=typeof TextEncoder<"u"&&new TextEncoder,bV=typeof TextDecoder<"u"&&new TextDecoder,wV=0;try{bV.decode(rx,{stream:!0}),wV=1}catch{}tx=function(t){var e=0;if(t)for(var a in t){var n=t[a].length;n>65535&&gm(9),e+=n+4}return e},vk=function(t,e,a,n,r,i,o,l){var u=n.length,c=a.extra,f=l&&l.length,p=tx(c);Wt(t,e,o!=null?33639248:67324752),e+=4,o!=null&&(t[e++]=20,t[e++]=a.os),t[e]=20,e+=2,t[e++]=a.flag<<1|(i<0&&8),t[e++]=r&&8,t[e++]=a.compression&255,t[e++]=a.compression>>8;var m=new Date(a.mtime==null?Date.now():a.mtime),y=m.getFullYear()-1980;if((y<0||y>119)&&gm(10),Wt(t,e,y<<25|m.getMonth()+1<<21|m.getDate()<<16|m.getHours()<<11|m.getMinutes()<<5|m.getSeconds()>>>1),e+=4,i!=-1&&(Wt(t,e,a.crc),Wt(t,e+4,i<0?-i-2:i),Wt(t,e+8,a.size)),Wt(t,e+12,u),Wt(t,e+14,p),e+=16,o!=null&&(Wt(t,e,f),Wt(t,e+6,a.attrs),Wt(t,e+10,o),e+=14),t.set(n,e),e+=u,p)for(var E in c){var A=c[E],T=A.length;Wt(t,e,+E),Wt(t,e+2,T),t.set(A,e+4),e+=4+T}return f&&(t.set(l,e),e+=f),e},SV=function(t,e,a,n,r){Wt(t,e,101010256),Wt(t,e+8,a),Wt(t,e+10,a),Wt(t,e+12,n),Wt(t,e+16,r)}});var Rk={};I2(Rk,{downloadWorkbook:()=>CV,workbook:()=>kk});function _V(t){let e=[t.columns,...t.rows],a=String.fromCharCode(64+t.columns.length)+e.length;return Md+'<worksheet xmlns="'+ox+'"><dimension ref="A1:'+a+'"/><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" state="frozen" activePane="bottomLeft"/></sheetView></sheetViews><cols>'+t.widths.map((n,r)=>'<col min="'+(r+1)+'" max="'+(r+1)+'" width="'+n+'" customWidth="1"/>').join("")+"</cols><sheetData>"+e.map((n,r)=>'<row r="'+(r+1)+'" ht="'+(r?20:27)+'" customHeight="1">'+n.map((i,o)=>{let l=String.fromCharCode(65+o)+(r+1),u=r===0?1:t.money.includes(o)&&typeof i=="number"?2:0,c='<c r="'+l+'" s="'+u+'"';return i==null?c+"/>":typeof i=="number"?c+"><v>"+i+"</v></c>":c+' t="inlineStr"><is><t xml:space="preserve">'+Ak(i)+"</t></is></c>"}).join("")+"</row>").join("")+"</sheetData>"+(t.name==="Summary"?"":'<autoFilter ref="A1:'+a+'"/>')+"</worksheet>"}function kk(t,e,a){let n=sm(t,e,a),r=[{name:"Summary",columns:["Dispo Bar","Value"],widths:[36,40],money:[1],rows:[["Period (Philippine time)",n.label],["Sales",ix(n.revenue)],["Operating expenses",ix(n.outgoing)],["Units sold",String(n.units)],["Sale entries",String(n.sales.length)],["Products sold",String(n.ranked.length)],...n.channels.map(u=>["Sales \xB7 "+u.name,u.total/100]),["Current retail inventory value",ix(n.retail)??"Missing prices"],["Units on hand",String(t.items.reduce((u,c)=>u+c.stock,0))],["Exported (PHT)",Ua(t.now)],["Sales and expenses sheets","All dates, including reversed entries"],["Summary","Excludes reversed entries"],["Stock history","Latest 200 changes"]]},{name:"Sales",columns:["Business date","Product","Qty","Unit price","Sales","Payment","Status","Recorded (PHT)","Note","Receipt","Reversed (PHT)"],widths:[18,60,10,16,16,20,14,30,38,56,30],money:[3,4],rows:t.sales.map(u=>[u.day,u.label,u.quantity,u.price/100,u.voided?0:u.quantity*u.price/100,u.tender,u.voided?"Reversed":"Recorded",Ua(u.stamp),u.note,u.receipt,u.voided?Ua(u.voided):""])},{name:"Expenses",columns:["Business date","Description","Original amount","Expenses","Paid via","Status","Recorded (PHT)","Reversed (PHT)"],widths:[18,46,22,16,18,16,30,30],money:[2,3],rows:t.expenses.map(u=>[u.day,u.label,u.amount/100,u.voided?0:u.amount/100,u.tender,u.voided?"Reversed":"Recorded",Ua(u.stamp),u.voided?Ua(u.voided):""])},{name:"Inventory",columns:["Product line","Product","Variant","Stock","Unit price","Retail value","Status","Low limit","Visibility","Opening count"],widths:[34,32,30,12,16,22,20,13,16,20],money:[4,5],rows:t.items.map(u=>[u.brand,u.name,u.variant,u.stock,u.unitPrice,u.unitPrice==null?null:u.unitPrice*u.stock,u.status,u.minimum,u.visible?"Visible":"Hidden",u.counted??null])},{name:"Stock history",columns:["Recorded (PHT)","Activity","Product","Change","Balance","Note"],widths:[30,22,60,16,16,48],money:[],rows:t.history.map(u=>[Ua(u.stamp),u.action,u.label,u.delta,u.action==="Cost updated"?null:u.balance,u.note])}],i={};function o(u,c){i[u]=pm(c)}let l="application/vnd.openxmlformats-officedocument.spreadsheetml.";return o("[Content_Types].xml",Md+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="'+l+'sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="'+l+'styles+xml"/>'+r.map((u,c)=>'<Override PartName="/xl/worksheets/sheet'+(c+1)+'.xml" ContentType="'+l+'worksheet+xml"/>').join("")+"</Types>"),o("_rels/.rels",Ek('<Relationship Id="rId1" Type="'+ym+'/officeDocument" Target="xl/workbook.xml"/>')),o("xl/workbook.xml",Md+'<workbook xmlns="'+ox+'" xmlns:r="'+ym+'"><sheets>'+r.map((u,c)=>'<sheet name="'+Ak(u.name)+'" sheetId="'+(c+1)+'" r:id="rId'+(c+1)+'"/>').join("")+"</sheets></workbook>"),o("xl/_rels/workbook.xml.rels",Ek(r.map((u,c)=>'<Relationship Id="rId'+(c+1)+'" Type="'+ym+'/worksheet" Target="worksheets/sheet'+(c+1)+'.xml"/>').join("")+'<Relationship Id="style" Type="'+ym+'/styles" Target="styles.xml"/>')),o("xl/styles.xml",Md+'<styleSheet xmlns="'+ox+'"><numFmts count="1"><numFmt numFmtId="164" formatCode="&quot;\u20B1&quot;#,##0.00;[Red](&quot;\u20B1&quot;#,##0.00)"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF125B53"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf xfId="0" numFmtId="0" fontId="0" fillId="0" borderId="0"/><xf xfId="0" numFmtId="0" fontId="1" fillId="2" borderId="0" applyFont="1" applyFill="1"/><xf xfId="0" numFmtId="164" fontId="0" fillId="0" borderId="0" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'),r.forEach((u,c)=>o("xl/worksheets/sheet"+(c+1)+".xml",_V(u))),Lk(i,{level:5})}function CV(t,e,a){let n=kk(t,e,a),r=URL.createObjectURL(new Blob([new Uint8Array(n)],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})),i=document.createElement("a");i.href=r,i.download="Dispo-Bar-"+a+"-"+(e||sn())+".xlsx",document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),1e4)}var Ak,Md,ox,ym,Ek,ix,Dk=Xd(()=>{"use strict";Tk();Fa();Fi();Ak=t=>t.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Md='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',ox="http://schemas.openxmlformats.org/spreadsheetml/2006/main",ym="http://schemas.openxmlformats.org/officeDocument/2006/relationships",Ek=t=>Md+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+t+"</Relationships>",ix=t=>t==null?null:t/100});var At=Te(ra(),1),qk=Te(tL(),1);/**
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
 */var aL=()=>{};/**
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
 */var rL=function(t){let e=[],a=0;for(let n=0;n<t.length;n++){let r=t.charCodeAt(n);r<128?e[a++]=r:r<2048?(e[a++]=r>>6|192,e[a++]=r&63|128):(r&64512)===55296&&n+1<t.length&&(t.charCodeAt(n+1)&64512)===56320?(r=65536+((r&1023)<<10)+(t.charCodeAt(++n)&1023),e[a++]=r>>18|240,e[a++]=r>>12&63|128,e[a++]=r>>6&63|128,e[a++]=r&63|128):(e[a++]=r>>12|224,e[a++]=r>>6&63|128,e[a++]=r&63|128)}return e},fP=function(t){let e=[],a=0,n=0;for(;a<t.length;){let r=t[a++];if(r<128)e[n++]=String.fromCharCode(r);else if(r>191&&r<224){let i=t[a++];e[n++]=String.fromCharCode((r&31)<<6|i&63)}else if(r>239&&r<365){let i=t[a++],o=t[a++],l=t[a++],u=((r&7)<<18|(i&63)<<12|(o&63)<<6|l&63)-65536;e[n++]=String.fromCharCode(55296+(u>>10)),e[n++]=String.fromCharCode(56320+(u&1023))}else{let i=t[a++],o=t[a++];e[n++]=String.fromCharCode((r&15)<<12|(i&63)<<6|o&63)}}return e.join("")},iL={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();let a=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let r=0;r<t.length;r+=3){let i=t[r],o=r+1<t.length,l=o?t[r+1]:0,u=r+2<t.length,c=u?t[r+2]:0,f=i>>2,p=(i&3)<<4|l>>4,m=(l&15)<<2|c>>6,y=c&63;u||(y=64,o||(m=64)),n.push(a[f],a[p],a[m],a[y])}return n.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(rL(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):fP(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();let a=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let r=0;r<t.length;){let i=a[t.charAt(r++)],l=r<t.length?a[t.charAt(r)]:0;++r;let c=r<t.length?a[t.charAt(r)]:64;++r;let p=r<t.length?a[t.charAt(r)]:64;if(++r,i==null||l==null||c==null||p==null)throw new bv;let m=i<<2|l>>4;if(n.push(m),c!==64){let y=l<<4&240|c>>2;if(n.push(y),p!==64){let E=c<<6&192|p;n.push(E)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}},bv=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},hP=function(t){let e=rL(t);return iL.encodeByteArray(e,!0)},Sv=function(t){return hP(t).replace(/\./g,"")},Eh=function(t){try{return iL.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function oL(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */var pP=()=>oL().__FIREBASE_DEFAULTS__,mP=()=>{if(typeof process>"u"||typeof process.env>"u")return;let t=process.env.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},gP=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=t&&Eh(t[1]);return e&&JSON.parse(e)},_v=()=>{try{return aL()||pP()||mP()||gP()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}};var sL=()=>_v()?.config,lL=t=>_v()?.[`_${t}`];/**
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
 */var Th=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,a)=>{this.resolve=e,this.reject=a})}wrapCallback(e){return(a,n)=>{a?this.reject(a):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(a):e(a,n))}}};/**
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
 */function Ys(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Cv(t){return(await fetch(t,{credentials:"include"})).ok}/**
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
 */function Yt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function uL(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Yt())}function yP(){let t=_v()?.forceEnvironment;if(t==="node")return!0;if(t==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function cL(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function dL(){let t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function fL(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function hL(){let t=Yt();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function pL(){return!yP()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Lv(){try{return typeof indexedDB=="object"}catch{return!1}}function mL(){return new Promise((t,e)=>{try{let a=!0,n="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(n);r.onsuccess=()=>{r.result.close(),a||self.indexedDB.deleteDatabase(n),t(!0)},r.onupgradeneeded=()=>{a=!1},r.onerror=()=>{e(r.error?.message||"")}}catch(a){e(a)}})}/**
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
 */var vP="FirebaseError",Pa=class t extends Error{constructor(e,a,n){super(a),this.code=e,this.customData=n,this.name=vP,Object.setPrototypeOf(this,t.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,fr.prototype.create)}},fr=class{constructor(e,a,n){this.service=e,this.serviceName=a,this.errors=n}create(e,...a){let n=a[0]||{},r=`${this.service}/${e}`,i=this.errors[e],o=i?IP(i,n):"Error",l=`${this.serviceName}: ${o} (${r}).`;return new Pa(r,l,n)}};function IP(t,e){return t.replace(xP,(a,n)=>{let r=e[n];return r!=null?String(r):`<${n}?>`})}var xP=/\{\$([^}]+)}/g;/**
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
 */function mi(t,e){if(t===e)return!0;let a=Object.keys(t),n=Object.keys(e);for(let r of a){if(!n.includes(r))return!1;let i=t[r],o=e[r];if(nL(i)&&nL(o)){if(!mi(i,o))return!1}else if(i!==o)return!1}for(let r of n)if(!a.includes(r))return!1;return!0}function nL(t){return t!==null&&typeof t=="object"}/**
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
 */function Ah(t){let e=[];for(let[a,n]of Object.entries(t))Array.isArray(n)?n.forEach(r=>{e.push(encodeURIComponent(a)+"="+encodeURIComponent(r))}):e.push(encodeURIComponent(a)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function Zs(t){let e={};return t.replace(/^\?/,"").split("&").forEach(n=>{if(n){let[r,i]=n.split("=");e[decodeURIComponent(r)]=decodeURIComponent(i)}}),e}function Js(t){let e=t.indexOf("?");if(!e)return"";let a=t.indexOf("#",e);return t.substring(e,a>0?a:void 0)}/**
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
 */function gL(t,e){let a=new wv(t,e);return a.subscribe.bind(a)}var wv=class{constructor(e,a){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=a,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(a=>{a.next(e)})}error(e){this.forEachObserver(a=>{a.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,a,n){let r;if(e===void 0&&a===void 0&&n===void 0)throw new Error("Missing Observer.");bP(e,["next","error","complete"])?r=e:r={next:e,error:a,complete:n},r.next===void 0&&(r.next=xv),r.error===void 0&&(r.error=xv),r.complete===void 0&&(r.complete=xv);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch{}}),this.observers.push(r),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let a=0;a<this.observers.length;a++)this.sendOne(a,e)}sendOne(e,a){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{a(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function bP(t,e){if(typeof t!="object"||t===null)return!1;for(let a of e)if(a in t&&typeof t[a]=="function")return!0;return!1}function xv(){}/**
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
 */var $V=14400*1e3;/**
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
 */function gt(t){return t&&t._delegate?t._delegate:t}var en=class{constructor(e,a,n){this.name=e,this.instanceFactory=a,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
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
 */var go="[DEFAULT]";/**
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
 */var Tv=class{constructor(e,a){this.name=e,this.container=a,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let a=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(a)){let n=new Th;if(this.instancesDeferred.set(a,n),this.isInitialized(a)||this.shouldAutoInitialize())try{let r=this.getOrInitializeService({instanceIdentifier:a});r&&n.resolve(r)}catch{}}return this.instancesDeferred.get(a).promise}getImmediate(e){let a=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(this.isInitialized(a)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:a})}catch(r){if(n)return null;throw r}else{if(n)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(SP(e))try{this.getOrInitializeService({instanceIdentifier:go})}catch{}for(let[a,n]of this.instancesDeferred.entries()){let r=this.normalizeInstanceIdentifier(a);try{let i=this.getOrInitializeService({instanceIdentifier:r});n.resolve(i)}catch{}}}}clearInstance(e=go){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(a=>"INTERNAL"in a).map(a=>a.INTERNAL.delete()),...e.filter(a=>"_delete"in a).map(a=>a._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=go){return this.instances.has(e)}getOptions(e=go){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:a={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let r=this.getOrInitializeService({instanceIdentifier:n,options:a});for(let[i,o]of this.instancesDeferred.entries()){let l=this.normalizeInstanceIdentifier(i);n===l&&o.resolve(r)}return r}onInit(e,a){let n=this.normalizeInstanceIdentifier(a),r=this.onInitCallbacks.get(n)??new Set;r.add(e),this.onInitCallbacks.set(n,r);let i=this.instances.get(n);return i&&e(i,n),()=>{r.delete(e)}}invokeOnInitCallbacks(e,a){let n=this.onInitCallbacks.get(a);if(n)for(let r of n)try{r(e,a)}catch{}}getOrInitializeService({instanceIdentifier:e,options:a={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:wP(e),options:a}),this.instances.set(e,n),this.instancesOptions.set(e,a),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=go){return this.component?this.component.multipleInstances?e:go:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function wP(t){return t===go?void 0:t}function SP(t){return t.instantiationMode==="EAGER"}/**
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
 */var kh=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let a=this.getProvider(e.name);if(a.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);a.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let a=new Tv(e,this);return this.providers.set(e,a),a}getProviders(){return Array.from(this.providers.values())}};/**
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
 */var _P=[],me;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(me||(me={}));var CP={debug:me.DEBUG,verbose:me.VERBOSE,info:me.INFO,warn:me.WARN,error:me.ERROR,silent:me.SILENT},LP=me.INFO,TP={[me.DEBUG]:"log",[me.VERBOSE]:"log",[me.INFO]:"info",[me.WARN]:"warn",[me.ERROR]:"error"},EP=(t,e,...a)=>{if(e<t.logLevel)return;let n=new Date().toISOString(),r=TP[e];if(r)console[r](`[${n}]  ${t.name}:`,...a);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},gi=class{constructor(e){this.name=e,this._logLevel=LP,this._logHandler=EP,this._userLogHandler=null,_P.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in me))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?CP[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,me.DEBUG,...e),this._logHandler(this,me.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,me.VERBOSE,...e),this._logHandler(this,me.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,me.INFO,...e),this._logHandler(this,me.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,me.WARN,...e),this._logHandler(this,me.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,me.ERROR,...e),this._logHandler(this,me.ERROR,...e)}};var AP=(t,e)=>e.some(a=>t instanceof a),yL,vL;function kP(){return yL||(yL=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function RP(){return vL||(vL=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var IL=new WeakMap,Av=new WeakMap,xL=new WeakMap,Ev=new WeakMap,Rv=new WeakMap;function DP(t){let e=new Promise((a,n)=>{let r=()=>{t.removeEventListener("success",i),t.removeEventListener("error",o)},i=()=>{a(Rn(t.result)),r()},o=()=>{n(t.error),r()};t.addEventListener("success",i),t.addEventListener("error",o)});return e.then(a=>{a instanceof IDBCursor&&IL.set(a,t)}).catch(()=>{}),Rv.set(e,t),e}function PP(t){if(Av.has(t))return;let e=new Promise((a,n)=>{let r=()=>{t.removeEventListener("complete",i),t.removeEventListener("error",o),t.removeEventListener("abort",o)},i=()=>{a(),r()},o=()=>{n(t.error||new DOMException("AbortError","AbortError")),r()};t.addEventListener("complete",i),t.addEventListener("error",o),t.addEventListener("abort",o)});Av.set(t,e)}var kv={get(t,e,a){if(t instanceof IDBTransaction){if(e==="done")return Av.get(t);if(e==="objectStoreNames")return t.objectStoreNames||xL.get(t);if(e==="store")return a.objectStoreNames[1]?void 0:a.objectStore(a.objectStoreNames[0])}return Rn(t[e])},set(t,e,a){return t[e]=a,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function bL(t){kv=t(kv)}function NP(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...a){let n=t.call(Rh(this),e,...a);return xL.set(n,e.sort?e.sort():[e]),Rn(n)}:RP().includes(t)?function(...e){return t.apply(Rh(this),e),Rn(IL.get(this))}:function(...e){return Rn(t.apply(Rh(this),e))}}function MP(t){return typeof t=="function"?NP(t):(t instanceof IDBTransaction&&PP(t),AP(t,kP())?new Proxy(t,kv):t)}function Rn(t){if(t instanceof IDBRequest)return DP(t);if(Ev.has(t))return Ev.get(t);let e=MP(t);return e!==t&&(Ev.set(t,e),Rv.set(e,t)),e}var Rh=t=>Rv.get(t);function SL(t,e,{blocked:a,upgrade:n,blocking:r,terminated:i}={}){let o=indexedDB.open(t,e),l=Rn(o);return n&&o.addEventListener("upgradeneeded",u=>{n(Rn(o.result),u.oldVersion,u.newVersion,Rn(o.transaction),u)}),a&&o.addEventListener("blocked",u=>a(u.oldVersion,u.newVersion,u)),l.then(u=>{i&&u.addEventListener("close",()=>i()),r&&u.addEventListener("versionchange",c=>r(c.oldVersion,c.newVersion,c))}).catch(()=>{}),l}var OP=["get","getKey","getAll","getAllKeys","count"],VP=["put","add","delete","clear"],Dv=new Map;function wL(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Dv.get(e))return Dv.get(e);let a=e.replace(/FromIndex$/,""),n=e!==a,r=VP.includes(a);if(!(a in(n?IDBIndex:IDBObjectStore).prototype)||!(r||OP.includes(a)))return;let i=async function(o,...l){let u=this.transaction(o,r?"readwrite":"readonly"),c=u.store;return n&&(c=c.index(l.shift())),(await Promise.all([c[a](...l),r&&u.done]))[0]};return Dv.set(e,i),i}bL(t=>({...t,get:(e,a,n)=>wL(e,a)||t.get(e,a,n),has:(e,a)=>!!wL(e,a)||t.has(e,a)}));/**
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
 */var Nv=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(a=>{if(BP(a)){let n=a.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(a=>a).join(" ")}};function BP(t){return t.getComponent()?.type==="VERSION"}var Mv="@firebase/app",_L="0.14.6";/**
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
 */var hr=new gi("@firebase/app"),UP="@firebase/app-compat",FP="@firebase/analytics-compat",zP="@firebase/analytics",qP="@firebase/app-check-compat",HP="@firebase/app-check",GP="@firebase/auth",jP="@firebase/auth-compat",KP="@firebase/database",WP="@firebase/data-connect",QP="@firebase/database-compat",XP="@firebase/functions",YP="@firebase/functions-compat",ZP="@firebase/installations",JP="@firebase/installations-compat",$P="@firebase/messaging",eN="@firebase/messaging-compat",tN="@firebase/performance",aN="@firebase/performance-compat",nN="@firebase/remote-config",rN="@firebase/remote-config-compat",iN="@firebase/storage",oN="@firebase/storage-compat",sN="@firebase/firestore",lN="@firebase/ai",uN="@firebase/firestore-compat",cN="firebase",dN="12.6.0";/**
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
 */var fN="[DEFAULT]",hN={[Mv]:"fire-core",[UP]:"fire-core-compat",[zP]:"fire-analytics",[FP]:"fire-analytics-compat",[HP]:"fire-app-check",[qP]:"fire-app-check-compat",[GP]:"fire-auth",[jP]:"fire-auth-compat",[KP]:"fire-rtdb",[WP]:"fire-data-connect",[QP]:"fire-rtdb-compat",[XP]:"fire-fn",[YP]:"fire-fn-compat",[ZP]:"fire-iid",[JP]:"fire-iid-compat",[$P]:"fire-fcm",[eN]:"fire-fcm-compat",[tN]:"fire-perf",[aN]:"fire-perf-compat",[nN]:"fire-rc",[rN]:"fire-rc-compat",[iN]:"fire-gcs",[oN]:"fire-gcs-compat",[sN]:"fire-fst",[uN]:"fire-fst-compat",[lN]:"fire-vertex","fire-js":"fire-js",[cN]:"fire-js-all"};/**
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
 */var Ov=new Map,pN=new Map,Vv=new Map;function CL(t,e){try{t.container.addComponent(e)}catch(a){hr.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,a)}}function yi(t){let e=t.name;if(Vv.has(e))return hr.debug(`There were multiple attempts to register component ${e}.`),!1;Vv.set(e,t);for(let a of Ov.values())CL(a,t);for(let a of pN.values())CL(a,t);return!0}function Dh(t,e){let a=t.container.getProvider("heartbeat").getImmediate({optional:!0});return a&&a.triggerHeartbeat(),t.container.getProvider(e)}function Na(t){return t==null?!1:t.settings!==void 0}/**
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
 */var mN={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},yo=new fr("app","Firebase",mN);/**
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
 */var Bv=class{constructor(e,a,n){this._isDeleted=!1,this._options={...e},this._config={...a},this._name=a.name,this._automaticDataCollectionEnabled=a.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new en("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw yo.create("app-deleted",{appName:this._name})}};/**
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
 */var $s=dN;function zv(t,e={}){let a=t;typeof e!="object"&&(e={name:e});let n={name:fN,automaticDataCollectionEnabled:!0,...e},r=n.name;if(typeof r!="string"||!r)throw yo.create("bad-app-name",{appName:String(r)});if(a||(a=sL()),!a)throw yo.create("no-options");let i=Ov.get(r);if(i){if(mi(a,i.options)&&mi(n,i.config))return i;throw yo.create("duplicate-app",{appName:r})}let o=new kh(r);for(let u of Vv.values())o.addComponent(u);let l=new Bv(a,n,o);return Ov.set(r,l),l}function hn(t,e,a){let n=hN[t]??t;a&&(n+=`-${a}`);let r=n.match(/\s|\//),i=e.match(/\s|\//);if(r||i){let o=[`Unable to register library "${n}" with version "${e}":`];r&&o.push(`library name "${n}" contains illegal characters (whitespace or "/")`),r&&i&&o.push("and"),i&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),hr.warn(o.join(" "));return}yi(new en(`${n}-version`,()=>({library:n,version:e}),"VERSION"))}/**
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
 */var gN="firebase-heartbeat-database",yN=1,uc="firebase-heartbeat-store",Pv=null;function AL(){return Pv||(Pv=SL(gN,yN,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(uc)}catch(a){console.warn(a)}}}}).catch(t=>{throw yo.create("idb-open",{originalErrorMessage:t.message})})),Pv}async function vN(t){try{let a=(await AL()).transaction(uc),n=await a.objectStore(uc).get(kL(t));return await a.done,n}catch(e){if(e instanceof Pa)hr.warn(e.message);else{let a=yo.create("idb-get",{originalErrorMessage:e?.message});hr.warn(a.message)}}}async function LL(t,e){try{let n=(await AL()).transaction(uc,"readwrite");await n.objectStore(uc).put(e,kL(t)),await n.done}catch(a){if(a instanceof Pa)hr.warn(a.message);else{let n=yo.create("idb-set",{originalErrorMessage:a?.message});hr.warn(n.message)}}}function kL(t){return`${t.name}!${t.options.appId}`}/**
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
 */var IN=1024,xN=30,Uv=class{constructor(e){this.container=e,this._heartbeatsCache=null;let a=this.container.getProvider("app").getImmediate();this._storage=new Fv(a),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){try{let a=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),n=TL();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===n||this._heartbeatsCache.heartbeats.some(r=>r.date===n))return;if(this._heartbeatsCache.heartbeats.push({date:n,agent:a}),this._heartbeatsCache.heartbeats.length>xN){let r=wN(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(r,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){hr.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=TL(),{heartbeatsToSend:a,unsentEntries:n}=bN(this._heartbeatsCache.heartbeats),r=Sv(JSON.stringify({version:2,heartbeats:a}));return this._heartbeatsCache.lastSentHeartbeatDate=e,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(e){return hr.warn(e),""}}};function TL(){return new Date().toISOString().substring(0,10)}function bN(t,e=IN){let a=[],n=t.slice();for(let r of t){let i=a.find(o=>o.agent===r.agent);if(i){if(i.dates.push(r.date),EL(a)>e){i.dates.pop();break}}else if(a.push({agent:r.agent,dates:[r.date]}),EL(a)>e){a.pop();break}n=n.slice(1)}return{heartbeatsToSend:a,unsentEntries:n}}var Fv=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Lv()?mL().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let a=await vN(this.app);return a?.heartbeats?a:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return LL(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return LL(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}else return}};function EL(t){return Sv(JSON.stringify({version:2,heartbeats:t})).length}function wN(t){if(t.length===0)return-1;let e=0,a=t[0].date;for(let n=1;n<t.length;n++)t[n].date<a&&(a=t[n].date,e=n);return e}/**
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
 */function SN(t){yi(new en("platform-logger",e=>new Nv(e),"PRIVATE")),yi(new en("heartbeat",e=>new Uv(e),"PRIVATE")),hn(Mv,_L,t),hn(Mv,_L,"esm2020"),hn("fire-js","")}SN("");/**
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
 */function jL(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var KL=jL,WL=new fr("auth","Firebase",jL());/**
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
 */var Oh=new gi("@firebase/auth");function LN(t,...e){Oh.logLevel<=me.WARN&&Oh.warn(`Auth (${$s}): ${t}`,...e)}function Nh(t,...e){Oh.logLevel<=me.ERROR&&Oh.error(`Auth (${$s}): ${t}`,...e)}/**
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
 */function pr(t,...e){throw uI(t,...e)}function el(t,...e){return uI(t,...e)}function QL(t,e,a){let n={...KL(),[e]:a};return new fr("auth","Firebase",n).create(e,{appName:t.name})}function xi(t){return QL(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function uI(t,...e){if(typeof t!="string"){let a=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=t.name),t._errorFactory.create(a,...n)}return WL.create(t,...e)}function ae(t,e,...a){if(!t)throw uI(e,...a)}function Dn(t){let e="INTERNAL ASSERTION FAILED: "+t;throw Nh(e),new Error(e)}function Io(t,e){t||Dn(e)}/**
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
 */function TN(){return RL()==="http:"||RL()==="https:"}function RL(){return typeof self<"u"&&self.location?.protocol||null}/**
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
 */function EN(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(TN()||dL()||"connection"in navigator)?navigator.onLine:!0}function AN(){if(typeof navigator>"u")return null;let t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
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
 */var xo=class{constructor(e,a){this.shortDelay=e,this.longDelay=a,Io(a>e,"Short delay should be less than long delay!"),this.isMobile=uL()||fL()}get(){return EN()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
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
 */function kN(t,e){Io(t.emulator,"Emulator should always be set here");let{url:a}=t.emulator;return e?`${a}${e.startsWith("/")?e.slice(1):e}`:a}/**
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
 */var Vh=class{static initialize(e,a,n){this.fetchImpl=e,a&&(this.headersImpl=a),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Dn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Dn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Dn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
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
 */var RN={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */var DN=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],PN=new xo(3e4,6e4);function _t(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function la(t,e,a,n,r={}){return XL(t,r,async()=>{let i={},o={};n&&(e==="GET"?o=n:i={body:JSON.stringify(n)});let l=Ah({key:t.config.apiKey,...o}).slice(1),u=await t._getAdditionalHeaders();u["Content-Type"]="application/json",t.languageCode&&(u["X-Firebase-Locale"]=t.languageCode);let c={method:e,headers:u,...i};return cL()||(c.referrerPolicy="no-referrer"),t.emulatorConfig&&Ys(t.emulatorConfig.host)&&(c.credentials="include"),Vh.fetch()(await YL(t,t.config.apiHost,a,l),c)})}async function XL(t,e,a){t._canInitEmulator=!1;let n={...RN,...e};try{let r=new Wv(t),i=await Promise.race([a(),r.promise]);r.clearNetworkTimeout();let o=await i.json();if("needConfirmation"in o)throw dc(t,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{let l=i.ok?o.errorMessage:o.error.message,[u,c]=l.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw dc(t,"credential-already-in-use",o);if(u==="EMAIL_EXISTS")throw dc(t,"email-already-in-use",o);if(u==="USER_DISABLED")throw dc(t,"user-disabled",o);let f=n[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(c)throw QL(t,f,c);pr(t,f)}}catch(r){if(r instanceof Pa)throw r;pr(t,"network-request-failed",{message:String(r)})}}async function bi(t,e,a,n,r={}){let i=await la(t,e,a,n,r);return"mfaPendingCredential"in i&&pr(t,"multi-factor-auth-required",{_serverResponse:i}),i}async function YL(t,e,a,n){let r=`${e}${a}?${n}`,i=t,o=i.config.emulator?kN(t.config,r):`${t.config.apiScheme}://${r}`;return DN.includes(a)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function NN(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Wv=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((a,n)=>{this.timer=setTimeout(()=>n(el(this.auth,"network-request-failed")),PN.get())})}};function dc(t,e,a){let n={appName:t.name};a.email&&(n.email=a.email),a.phoneNumber&&(n.phoneNumber=a.phoneNumber);let r=el(t,e,n);return r.customData._tokenResponse=a,r}/**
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
 */function DL(t){return t!==void 0&&t.enterprise!==void 0}var Bh=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let a of this.recaptchaEnforcementState)if(a.provider&&a.provider===e)return NN(a.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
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
 */async function ZL(t,e){return la(t,"GET","/v2/recaptchaConfig",_t(t,e))}/**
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
 */async function MN(t,e){return la(t,"POST","/v1/accounts:delete",e)}async function Uh(t,e){return la(t,"POST","/v1/accounts:lookup",e)}/**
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
 */function fc(t){if(t)try{let e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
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
 */async function JL(t,e=!1){let a=gt(t),n=await a.getIdToken(e),r=cI(n);ae(r&&r.exp&&r.auth_time&&r.iat,a.auth,"internal-error");let i=typeof r.firebase=="object"?r.firebase:void 0,o=i?.sign_in_provider;return{claims:r,token:n,authTime:fc(qv(r.auth_time)),issuedAtTime:fc(qv(r.iat)),expirationTime:fc(qv(r.exp)),signInProvider:o||null,signInSecondFactor:i?.sign_in_second_factor||null}}function qv(t){return Number(t)*1e3}function cI(t){let[e,a,n]=t.split(".");if(e===void 0||a===void 0||n===void 0)return Nh("JWT malformed, contained fewer than 3 sections"),null;try{let r=Eh(a);return r?JSON.parse(r):(Nh("Failed to decode base64 JWT payload"),null)}catch(r){return Nh("Caught error parsing JWT payload as JSON",r?.toString()),null}}function PL(t){let e=cI(t);return ae(e,"internal-error"),ae(typeof e.exp<"u","internal-error"),ae(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function gc(t,e,a=!1){if(a)return e;try{return await e}catch(n){throw n instanceof Pa&&ON(n)&&t.auth.currentUser===t&&await t.auth.signOut(),n}}function ON({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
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
 */var Qv=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){let a=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),a}else{this.errorBackoff=3e4;let n=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,n)}}schedule(e=!1){if(!this.isRunning)return;let a=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},a)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};/**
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
 */var yc=class{constructor(e,a){this.createdAt=e,this.lastLoginAt=a,this._initializeTime()}_initializeTime(){this.lastSignInTime=fc(this.lastLoginAt),this.creationTime=fc(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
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
 */async function Fh(t){let e=t.auth,a=await t.getIdToken(),n=await gc(t,Uh(e,{idToken:a}));ae(n?.users.length,e,"internal-error");let r=n.users[0];t._notifyReloadListener(r);let i=r.providerUserInfo?.length?eT(r.providerUserInfo):[],o=VN(t.providerData,i),l=t.isAnonymous,u=!(t.email&&r.passwordHash)&&!o?.length,c=l?u:!1,f={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:o,metadata:new yc(r.createdAt,r.lastLoginAt),isAnonymous:c};Object.assign(t,f)}async function $L(t){let e=gt(t);await Fh(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function VN(t,e){return[...t.filter(n=>!e.some(r=>r.providerId===n.providerId)),...e]}function eT(t){return t.map(({providerId:e,...a})=>({providerId:e,uid:a.rawId||"",displayName:a.displayName||null,email:a.email||null,phoneNumber:a.phoneNumber||null,photoURL:a.photoUrl||null}))}/**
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
 */async function BN(t,e){let a=await XL(t,{},async()=>{let n=Ah({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:r,apiKey:i}=t.config,o=await YL(t,r,"/v1/token",`key=${i}`),l=await t._getAdditionalHeaders();l["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:l,body:n};return t.emulatorConfig&&Ys(t.emulatorConfig.host)&&(u.credentials="include"),Vh.fetch()(o,u)});return{accessToken:a.access_token,expiresIn:a.expires_in,refreshToken:a.refresh_token}}async function UN(t,e){return la(t,"POST","/v2/accounts:revokeToken",_t(t,e))}/**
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
 */var hc=class t{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){ae(e.idToken,"internal-error"),ae(typeof e.idToken<"u","internal-error"),ae(typeof e.refreshToken<"u","internal-error");let a="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):PL(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,a)}updateFromIdToken(e){ae(e.length!==0,"internal-error");let a=PL(e);this.updateTokensAndExpiration(e,null,a)}async getToken(e,a=!1){return!a&&this.accessToken&&!this.isExpired?this.accessToken:(ae(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,a){let{accessToken:n,refreshToken:r,expiresIn:i}=await BN(e,a);this.updateTokensAndExpiration(n,r,Number(i))}updateTokensAndExpiration(e,a,n){this.refreshToken=a||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,a){let{refreshToken:n,accessToken:r,expirationTime:i}=a,o=new t;return n&&(ae(typeof n=="string","internal-error",{appName:e}),o.refreshToken=n),r&&(ae(typeof r=="string","internal-error",{appName:e}),o.accessToken=r),i&&(ae(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new t,this.toJSON())}_performRefresh(){return Dn("not implemented")}};/**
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
 */function vi(t,e){ae(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}var Ii=class t{constructor({uid:e,auth:a,stsTokenManager:n,...r}){this.providerId="firebase",this.proactiveRefresh=new Qv(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=a,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new yc(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){let a=await gc(this,this.stsTokenManager.getToken(this.auth,e));return ae(a,this.auth,"internal-error"),this.accessToken!==a&&(this.accessToken=a,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),a}getIdTokenResult(e){return JL(this,e)}reload(){return $L(this)}_assign(e){this!==e&&(ae(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(a=>({...a})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let a=new t({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return a.metadata._copy(this.metadata),a}_onReload(e){ae(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,a=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),a&&await Fh(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Na(this.auth.app))return Promise.reject(xi(this.auth));let e=await this.getIdToken();return await gc(this,MN(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,a){let n=a.displayName??void 0,r=a.email??void 0,i=a.phoneNumber??void 0,o=a.photoURL??void 0,l=a.tenantId??void 0,u=a._redirectEventId??void 0,c=a.createdAt??void 0,f=a.lastLoginAt??void 0,{uid:p,emailVerified:m,isAnonymous:y,providerData:E,stsTokenManager:A}=a;ae(p&&A,e,"internal-error");let T=hc.fromJSON(this.name,A);ae(typeof p=="string",e,"internal-error"),vi(n,e.name),vi(r,e.name),ae(typeof m=="boolean",e,"internal-error"),ae(typeof y=="boolean",e,"internal-error"),vi(i,e.name),vi(o,e.name),vi(l,e.name),vi(u,e.name),vi(c,e.name),vi(f,e.name);let I=new t({uid:p,auth:e,email:r,emailVerified:m,displayName:n,isAnonymous:y,photoURL:o,phoneNumber:i,tenantId:l,stsTokenManager:T,createdAt:c,lastLoginAt:f});return E&&Array.isArray(E)&&(I.providerData=E.map(g=>({...g}))),u&&(I._redirectEventId=u),I}static async _fromIdTokenResponse(e,a,n=!1){let r=new hc;r.updateFromServerResponse(a);let i=new t({uid:a.localId,auth:e,stsTokenManager:r,isAnonymous:n});return await Fh(i),i}static async _fromGetAccountInfoResponse(e,a,n){let r=a.users[0];ae(r.localId!==void 0,"internal-error");let i=r.providerUserInfo!==void 0?eT(r.providerUserInfo):[],o=!(r.email&&r.passwordHash)&&!i?.length,l=new hc;l.updateFromIdToken(n);let u=new t({uid:r.localId,auth:e,stsTokenManager:l,isAnonymous:o}),c={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:i,metadata:new yc(r.createdAt,r.lastLoginAt),isAnonymous:!(r.email&&r.passwordHash)&&!i?.length};return Object.assign(u,c),u}};/**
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
 */var NL=new Map;function vo(t){Io(t instanceof Function,"Expected a class definition");let e=NL.get(t);return e?(Io(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,NL.set(t,e),e)}/**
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
 */var zh=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,a){this.storage[e]=a}async _get(e){let a=this.storage[e];return a===void 0?null:a}async _remove(e){delete this.storage[e]}_addListener(e,a){}_removeListener(e,a){}};zh.type="NONE";var al=zh;/**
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
 */function Hv(t,e,a){return`firebase:${t}:${e}:${a}`}var qh=class t{constructor(e,a,n){this.persistence=e,this.auth=a,this.userKey=n;let{config:r,name:i}=this.auth;this.fullUserKey=Hv(this.userKey,r.apiKey,i),this.fullPersistenceKey=Hv("persistence",r.apiKey,i),this.boundEventHandler=a._onStorageEvent.bind(a),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let a=await Uh(this.auth,{idToken:e}).catch(()=>{});return a?Ii._fromGetAccountInfoResponse(this.auth,a,e):null}return Ii._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let a=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,a)return this.setCurrentUser(a)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,a,n="authUser"){if(!a.length)return new t(vo(al),e,n);let r=(await Promise.all(a.map(async c=>{if(await c._isAvailable())return c}))).filter(c=>c),i=r[0]||vo(al),o=Hv(n,e.config.apiKey,e.name),l=null;for(let c of a)try{let f=await c._get(o);if(f){let p;if(typeof f=="string"){let m=await Uh(e,{idToken:f}).catch(()=>{});if(!m)break;p=await Ii._fromGetAccountInfoResponse(e,m,f)}else p=Ii._fromJSON(e,f);c!==i&&(l=p),i=c;break}}catch{}let u=r.filter(c=>c._shouldAllowMigration);return!i._shouldAllowMigration||!u.length?new t(i,e,n):(i=u[0],l&&await i._set(o,l.toJSON()),await Promise.all(a.map(async c=>{if(c!==i)try{await c._remove(o)}catch{}})),new t(i,e,n))}};/**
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
 */function ML(t){let e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(tT(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(FN(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(nT(e))return"Blackberry";if(rT(e))return"Webos";if(zN(e))return"Safari";if((e.includes("chrome/")||qN(e))&&!e.includes("edge/"))return"Chrome";if(aT(e))return"Android";{let a=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=t.match(a);if(n?.length===2)return n[1]}return"Other"}function FN(t=Yt()){return/firefox\//i.test(t)}function zN(t=Yt()){let e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function qN(t=Yt()){return/crios\//i.test(t)}function tT(t=Yt()){return/iemobile/i.test(t)}function aT(t=Yt()){return/android/i.test(t)}function nT(t=Yt()){return/blackberry/i.test(t)}function rT(t=Yt()){return/webos/i.test(t)}function HN(t=Yt()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function GN(){return hL()&&document.documentMode===10}function jN(t=Yt()){return HN(t)||aT(t)||rT(t)||nT(t)||/windows phone/i.test(t)||tT(t)}/**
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
 */function iT(t,e=[]){let a;switch(t){case"Browser":a=ML(Yt());break;case"Worker":a=`${ML(Yt())}-${t}`;break;default:a=t}let n=e.length?e.join(","):"FirebaseCore-web";return`${a}/JsCore/${$s}/${n}`}/**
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
 */var Xv=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,a){let n=i=>new Promise((o,l)=>{try{let u=e(i);o(u)}catch(u){l(u)}});n.onAbort=a,this.queue.push(n);let r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let a=[];try{for(let n of this.queue)await n(e),n.onAbort&&a.push(n.onAbort)}catch(n){a.reverse();for(let r of a)try{r()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n?.message})}}};/**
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
 */async function KN(t,e={}){return la(t,"GET","/v2/passwordPolicy",_t(t,e))}/**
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
 */var WN=6,Yv=class{constructor(e){let a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=a.minPasswordLength??WN,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let a={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,a),this.validatePasswordCharacterOptions(e,a),a.isValid&&(a.isValid=a.meetsMinPasswordLength??!0),a.isValid&&(a.isValid=a.meetsMaxPasswordLength??!0),a.isValid&&(a.isValid=a.containsLowercaseLetter??!0),a.isValid&&(a.isValid=a.containsUppercaseLetter??!0),a.isValid&&(a.isValid=a.containsNumericCharacter??!0),a.isValid&&(a.isValid=a.containsNonAlphanumericCharacter??!0),a}validatePasswordLengthOptions(e,a){let n=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;n&&(a.meetsMinPasswordLength=e.length>=n),r&&(a.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,a){this.updatePasswordCharacterOptionsStatuses(a,!1,!1,!1,!1);let n;for(let r=0;r<e.length;r++)n=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(a,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,a,n,r,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=a)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};/**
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
 */var Zv=class{constructor(e,a,n,r){this.app=e,this.heartbeatServiceProvider=a,this.appCheckServiceProvider=n,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Hh(this),this.idTokenSubscription=new Hh(this),this.beforeStateQueue=new Xv(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=WL,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,a){return a&&(this._popupRedirectResolver=vo(a)),this._initializationPromise=this.queue(async()=>{if(!this._deleted&&(this.persistenceManager=await qh.create(this,e),this._resolvePersistenceManagerAvailable?.(),!this._deleted)){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(a),this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let a=await Uh(this,{idToken:e}),n=await Ii._fromGetAccountInfoResponse(this,a,e);await this.directlySetCurrentUser(n)}catch(a){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",a),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(Na(this.app)){let i=this.app.settings.authIdToken;return i?new Promise(o=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(i).then(o,o))}):this.directlySetCurrentUser(null)}let a=await this.assertedPersistence.getCurrentUser(),n=a,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let i=this.redirectUser?._redirectEventId,o=n?._redirectEventId,l=await this.tryRedirectSignIn(e);(!i||i===o)&&l?.user&&(n=l.user,r=!0)}if(!n)return this.directlySetCurrentUser(null);if(!n._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(n)}catch(i){n=a,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(i))}return n?this.reloadAndSetCurrentUserOrClear(n):this.directlySetCurrentUser(null)}return ae(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===n._redirectEventId?this.directlySetCurrentUser(n):this.reloadAndSetCurrentUserOrClear(n)}async tryRedirectSignIn(e){let a=null;try{a=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return a}async reloadAndSetCurrentUserOrClear(e){try{await Fh(e)}catch(a){if(a?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=AN()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Na(this.app))return Promise.reject(xi(this));let a=e?gt(e):null;return a&&ae(a.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(a&&a._clone(this))}async _updateCurrentUser(e,a=!1){if(!this._deleted)return e&&ae(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),a||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Na(this.app)?Promise.reject(xi(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Na(this.app)?Promise.reject(xi(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(vo(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let a=this._getPasswordPolicyInternal();return a.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):a.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await KN(this),a=new Yv(e);this.tenantId===null?this._projectPasswordPolicy=a:this._tenantPasswordPolicies[this.tenantId]=a}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new fr("auth","Firebase",e())}onAuthStateChanged(e,a,n){return this.registerStateListener(this.authStateSubscription,e,a,n)}beforeAuthStateChanged(e,a){return this.beforeStateQueue.pushCallback(e,a)}onIdTokenChanged(e,a,n){return this.registerStateListener(this.idTokenSubscription,e,a,n)}authStateReady(){return new Promise((e,a)=>{if(this.currentUser)e();else{let n=this.onAuthStateChanged(()=>{n(),e()},a)}})}async revokeAccessToken(e){if(this.currentUser){let a=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:a};this.tenantId!=null&&(n.tenantId=this.tenantId),await UN(this,n)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,a){let n=await this.getOrInitRedirectPersistenceManager(a);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let a=e&&vo(e)||this._popupRedirectResolver;ae(a,this,"argument-error"),this.redirectPersistenceManager=await qh.create(this,[vo(a._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,a,n,r){if(this._deleted)return()=>{};let i=typeof a=="function"?a:a.next.bind(a),o=!1,l=this._isInitialized?Promise.resolve():this._initializationPromise;if(ae(l,this,"internal-error"),l.then(()=>{o||i(this.currentUser)}),typeof a=="function"){let u=e.addObserver(a,n,r);return()=>{o=!0,u()}}else{let u=e.addObserver(a);return()=>{o=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ae(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=iT(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let a=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();a&&(e["X-Firebase-Client"]=a);let n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){if(Na(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&LN(`Error while retrieving App Check token: ${e.error}`),e?.token}};function Lo(t){return gt(t)}var Hh=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=gL(a=>this.observer=a)}get next(){return ae(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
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
 */var dI={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function QN(t){dI=t}function XN(t){return dI.loadJS(t)}function YN(){return dI.recaptchaEnterpriseScript}function ZN(t){return`__${t}${Math.floor(Math.random()*1e6)}`}/**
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
 */var Jv=class{constructor(){this.enterprise=new $v}ready(e){e()}execute(e,a){return Promise.resolve("token")}render(e,a){return""}},$v=class{ready(e){e()}execute(e,a){return Promise.resolve("token")}render(e,a){return""}};var JN="recaptcha-enterprise",pc="NO_RECAPTCHA",Gh=class{constructor(e){this.type=JN,this.auth=Lo(e)}async verify(e="verify",a=!1){async function n(i){if(!a){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,l)=>{ZL(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)l(new Error("recaptcha Enterprise site key undefined"));else{let c=new Bh(u);return i.tenantId==null?i._agentRecaptchaConfig=c:i._tenantRecaptchaConfigs[i.tenantId]=c,o(c.siteKey)}}).catch(u=>{l(u)})})}function r(i,o,l){let u=window.grecaptcha;DL(u)?u.enterprise.ready(()=>{u.enterprise.execute(i,{action:e}).then(c=>{o(c)}).catch(()=>{o(pc)})}):l(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Jv().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{n(this.auth).then(l=>{if(!a&&DL(window.grecaptcha))r(l,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let u=YN();u.length!==0&&(u+=l),XN(u).then(()=>{r(l,i,o)}).catch(c=>{o(c)})}}).catch(l=>{o(l)})})}};async function cc(t,e,a,n=!1,r=!1){let i=new Gh(t),o;if(r)o=pc;else try{o=await i.verify(a)}catch{o=await i.verify(a,!0)}let l={...e};if(a==="mfaSmsEnrollment"||a==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in l){let u=l.phoneEnrollmentInfo.phoneNumber,c=l.phoneEnrollmentInfo.recaptchaToken;Object.assign(l,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:c,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in l){let u=l.phoneSignInInfo.recaptchaToken;Object.assign(l,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return l}return n?Object.assign(l,{captchaResp:o}):Object.assign(l,{captchaResponse:o}),Object.assign(l,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(l,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),l}async function mc(t,e,a,n,r){if(r==="EMAIL_PASSWORD_PROVIDER")if(t._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let i=await cc(t,e,a,a==="getOobCode");return n(t,i)}else return n(t,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${a} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let o=await cc(t,e,a,a==="getOobCode");return n(t,o)}else return Promise.reject(i)});else if(r==="PHONE_PROVIDER")if(t._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let i=await cc(t,e,a);return n(t,i).catch(async o=>{if(t._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(o.code==="auth/missing-recaptcha-token"||o.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${a} flow.`);let l=await cc(t,e,a,!1,!0);return n(t,l)}return Promise.reject(o)})}else{let i=await cc(t,e,a,!1,!0);return n(t,i)}else return Promise.reject(r+" provider is not supported.")}async function $N(t){let e=Lo(t),a=await ZL(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),n=new Bh(a);e.tenantId==null?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,n.isAnyProviderEnabled()&&new Gh(e).verify()}/**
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
 */function fI(t,e){let a=Dh(t,"auth");if(a.isInitialized()){let r=a.getImmediate(),i=a.getOptions();if(mi(i,e??{}))return r;pr(r,"already-initialized")}return a.initialize({options:e})}function eM(t,e){let a=e?.persistence||[],n=(Array.isArray(a)?a:[a]).map(vo);e?.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(n,e?.popupRedirectResolver)}/**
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
 */var bo=class{constructor(e,a){this.providerId=e,this.signInMethod=a}toJSON(){return Dn("not implemented")}_getIdTokenResponse(e){return Dn("not implemented")}_linkToIdToken(e,a){return Dn("not implemented")}_getReauthenticationResolver(e){return Dn("not implemented")}};/**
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
 */async function tM(t,e){return la(t,"POST","/v1/accounts:signUp",e)}/**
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
 */async function aM(t,e){return bi(t,"POST","/v1/accounts:signInWithPassword",_t(t,e))}/**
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
 */async function nM(t,e){return bi(t,"POST","/v1/accounts:signInWithEmailLink",_t(t,e))}async function rM(t,e){return bi(t,"POST","/v1/accounts:signInWithEmailLink",_t(t,e))}/**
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
 */var vc=class t extends bo{constructor(e,a,n,r=null){super("password",n),this._email=e,this._password=a,this._tenantId=r}static _fromEmailAndPassword(e,a){return new t(e,a,"password")}static _fromEmailAndCode(e,a,n=null){return new t(e,a,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let a=typeof e=="string"?JSON.parse(e):e;if(a?.email&&a?.password){if(a.signInMethod==="password")return this._fromEmailAndPassword(a.email,a.password);if(a.signInMethod==="emailLink")return this._fromEmailAndCode(a.email,a.password,a.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let a={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return mc(e,a,"signInWithPassword",aM,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return nM(e,{email:this._email,oobCode:this._password});default:pr(e,"internal-error")}}async _linkToIdToken(e,a){switch(this.signInMethod){case"password":let n={idToken:a,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return mc(e,n,"signUpPassword",tM,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return rM(e,{idToken:a,email:this._email,oobCode:this._password});default:pr(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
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
 */async function tl(t,e){return bi(t,"POST","/v1/accounts:signInWithIdp",_t(t,e))}/**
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
 */var iM="http://localhost",wo=class t extends bo{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let a=new t(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(a.idToken=e.idToken),e.accessToken&&(a.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(a.nonce=e.nonce),e.pendingToken&&(a.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(a.accessToken=e.oauthToken,a.secret=e.oauthTokenSecret):pr("argument-error"),a}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let a=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:r,...i}=a;if(!n||!r)return null;let o=new t(n,r);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){let a=this.buildRequest();return tl(e,a)}_linkToIdToken(e,a){let n=this.buildRequest();return n.idToken=a,tl(e,n)}_getReauthenticationResolver(e){let a=this.buildRequest();return a.autoCreate=!1,tl(e,a)}buildRequest(){let e={requestUri:iM,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let a={};this.idToken&&(a.id_token=this.idToken),this.accessToken&&(a.access_token=this.accessToken),this.secret&&(a.oauth_token_secret=this.secret),a.providerId=this.providerId,this.nonce&&!this.pendingToken&&(a.nonce=this.nonce),e.postBody=Ah(a)}return e}};/**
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
 */async function OL(t,e){return la(t,"POST","/v1/accounts:sendVerificationCode",_t(t,e))}async function oM(t,e){return bi(t,"POST","/v1/accounts:signInWithPhoneNumber",_t(t,e))}async function sM(t,e){let a=await bi(t,"POST","/v1/accounts:signInWithPhoneNumber",_t(t,e));if(a.temporaryProof)throw dc(t,"account-exists-with-different-credential",a);return a}var lM={USER_NOT_FOUND:"user-not-found"};async function uM(t,e){let a={...e,operation:"REAUTH"};return bi(t,"POST","/v1/accounts:signInWithPhoneNumber",_t(t,a),lM)}/**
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
 */var Ic=class t extends bo{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,a){return new t({verificationId:e,verificationCode:a})}static _fromTokenResponse(e,a){return new t({phoneNumber:e,temporaryProof:a})}_getIdTokenResponse(e){return oM(e,this._makeVerificationRequest())}_linkToIdToken(e,a){return sM(e,{idToken:a,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return uM(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:a,verificationId:n,verificationCode:r}=this.params;return e&&a?{temporaryProof:e,phoneNumber:a}:{sessionInfo:n,code:r}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:a,verificationCode:n,phoneNumber:r,temporaryProof:i}=e;return!n&&!a&&!r&&!i?null:new t({verificationId:a,verificationCode:n,phoneNumber:r,temporaryProof:i})}};/**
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
 */function cM(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function dM(t){let e=Zs(Js(t)).link,a=e?Zs(Js(e)).deep_link_id:null,n=Zs(Js(t)).deep_link_id;return(n?Zs(Js(n)).link:null)||n||a||e||t}var jh=class t{constructor(e){let a=Zs(Js(e)),n=a.apiKey??null,r=a.oobCode??null,i=cM(a.mode??null);ae(n&&r&&i,"argument-error"),this.apiKey=n,this.operation=i,this.code=r,this.continueUrl=a.continueUrl??null,this.languageCode=a.lang??null,this.tenantId=a.tenantId??null}static parseLink(e){let a=dM(e);try{return new t(a)}catch{return null}}};/**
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
 */var So=class t{constructor(){this.providerId=t.PROVIDER_ID}static credential(e,a){return vc._fromEmailAndPassword(e,a)}static credentialWithLink(e,a){let n=jh.parseLink(a);return ae(n,"argument-error"),vc._fromEmailAndCode(e,n.code,n.tenantId)}};So.PROVIDER_ID="password";So.EMAIL_PASSWORD_SIGN_IN_METHOD="password";So.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */var eI=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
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
 */var nl=class extends eI{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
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
 */var xc=class t extends nl{constructor(){super("facebook.com")}static credential(e){return wo._fromParams({providerId:t.PROVIDER_ID,signInMethod:t.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return t.credentialFromTaggedObject(e)}static credentialFromError(e){return t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return t.credential(e.oauthAccessToken)}catch{return null}}};xc.FACEBOOK_SIGN_IN_METHOD="facebook.com";xc.PROVIDER_ID="facebook.com";/**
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
 */var bc=class t extends nl{constructor(){super("google.com"),this.addScope("profile")}static credential(e,a){return wo._fromParams({providerId:t.PROVIDER_ID,signInMethod:t.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:a})}static credentialFromResult(e){return t.credentialFromTaggedObject(e)}static credentialFromError(e){return t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:a,oauthAccessToken:n}=e;if(!a&&!n)return null;try{return t.credential(a,n)}catch{return null}}};bc.GOOGLE_SIGN_IN_METHOD="google.com";bc.PROVIDER_ID="google.com";/**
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
 */var wc=class t extends nl{constructor(){super("github.com")}static credential(e){return wo._fromParams({providerId:t.PROVIDER_ID,signInMethod:t.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return t.credentialFromTaggedObject(e)}static credentialFromError(e){return t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return t.credential(e.oauthAccessToken)}catch{return null}}};wc.GITHUB_SIGN_IN_METHOD="github.com";wc.PROVIDER_ID="github.com";/**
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
 */var Sc=class t extends nl{constructor(){super("twitter.com")}static credential(e,a){return wo._fromParams({providerId:t.PROVIDER_ID,signInMethod:t.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:a})}static credentialFromResult(e){return t.credentialFromTaggedObject(e)}static credentialFromError(e){return t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:a,oauthTokenSecret:n}=e;if(!a||!n)return null;try{return t.credential(a,n)}catch{return null}}};Sc.TWITTER_SIGN_IN_METHOD="twitter.com";Sc.PROVIDER_ID="twitter.com";/**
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
 */async function fM(t,e){return bi(t,"POST","/v1/accounts:signUp",_t(t,e))}/**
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
 */var _o=class t{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,a,n,r=!1){let i=await Ii._fromIdTokenResponse(e,n,r),o=VL(n);return new t({user:i,providerId:o,_tokenResponse:n,operationType:a})}static async _forOperation(e,a,n){await e._updateTokensIfNecessary(n,!0);let r=VL(n);return new t({user:e,providerId:r,_tokenResponse:n,operationType:a})}};function VL(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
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
 */async function hI(t){if(Na(t.app))return Promise.reject(xi(t));let e=Lo(t);if(await e._initializationPromise,e.currentUser?.isAnonymous)return new _o({user:e.currentUser,providerId:null,operationType:"signIn"});let a=await fM(e,{returnSecureToken:!0}),n=await _o._fromIdTokenResponse(e,"signIn",a,!0);return await e._updateCurrentUser(n.user),n}/**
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
 */var tI=class t extends Pa{constructor(e,a,n,r){super(a.code,a.message),this.operationType=n,this.user=r,Object.setPrototypeOf(this,t.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:a.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,a,n,r){return new t(e,a,n,r)}};function oT(t,e,a,n){return(e==="reauthenticate"?a._getReauthenticationResolver(t):a._getIdTokenResponse(t)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?tI._fromErrorAndOperation(t,i,e,n):i})}/**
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
 */async function hM(t,e,a=!1){let n=await gc(t,e._linkToIdToken(t.auth,await t.getIdToken()),a);return _o._forOperation(t,"link",n)}/**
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
 */async function pM(t,e,a=!1){let{auth:n}=t;if(Na(n.app))return Promise.reject(xi(n));let r="reauthenticate";try{let i=await gc(t,oT(n,r,e,t),a);ae(i.idToken,n,"internal-error");let o=cI(i.idToken);ae(o,n,"internal-error");let{sub:l}=o;return ae(t.uid===l,n,"user-mismatch"),_o._forOperation(t,r,i)}catch(i){throw i?.code==="auth/user-not-found"&&pr(n,"user-mismatch"),i}}/**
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
 */async function sT(t,e,a=!1){if(Na(t.app))return Promise.reject(xi(t));let n="signIn",r=await oT(t,n,e),i=await _o._fromIdTokenResponse(t,n,r);return a||await t._updateCurrentUser(i.user),i}async function lT(t,e){return sT(Lo(t),e)}/**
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
 */async function mM(t){let e=Lo(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}function pI(t,e,a){return Na(t.app)?Promise.reject(xi(t)):lT(gt(t),So.credential(e,a)).catch(async n=>{throw n.code==="auth/password-does-not-meet-requirements"&&mM(t),n})}/**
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
 */function mI(t,e,a,n){return gt(t).onAuthStateChanged(e,a,n)}function gI(t){return gt(t).signOut()}/**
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
 */function BL(t,e){return la(t,"POST","/v2/accounts/mfaEnrollment:start",_t(t,e))}function gM(t,e){return la(t,"POST","/v2/accounts/mfaEnrollment:finalize",_t(t,e))}function yM(t,e){return la(t,"POST","/v2/accounts/mfaEnrollment:start",_t(t,e))}function vM(t,e){return la(t,"POST","/v2/accounts/mfaEnrollment:finalize",_t(t,e))}var Kh="__sak";/**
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
 */var IM=1e3,xM=10,Qh=class extends Wh{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,a)=>this.onStorageEvent(e,a),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=jN(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let a of Object.keys(this.listeners)){let n=this.storage.getItem(a),r=this.localCache[a];n!==r&&e(a,r,n)}}onStorageEvent(e,a=!1){if(!e.key){this.forAllChangedKeys((o,l,u)=>{this.notifyListeners(o,u)});return}let n=e.key;a?this.detachListener():this.stopPolling();let r=()=>{let o=this.storage.getItem(n);!a&&this.localCache[n]===o||this.notifyListeners(n,o)},i=this.storage.getItem(n);GN()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,xM):r()}notifyListeners(e,a){this.localCache[e]=a;let n=this.listeners[e];if(n)for(let r of Array.from(n))r(a&&JSON.parse(a))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,a,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:a,newValue:n}),!0)})},IM)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,a){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(a)}_removeListener(e,a){this.listeners[e]&&(this.listeners[e].delete(a),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,a){await super._set(e,a),this.localCache[e]=JSON.stringify(a)}async _get(e){let a=await super._get(e);return this.localCache[e]=JSON.stringify(a),a}async _remove(e){await super._remove(e),delete this.localCache[e]}};Qh.type="LOCAL";var yI=Qh;/**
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
 */var bM=1e3;function Gv(t){let e=t.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),a=RegExp(`${e}=([^;]+)`);return document.cookie.match(a)?.[1]??null}function jv(t){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${t.split(":")[3]}`}var aI=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let a=new URL(`${window.location.origin}/__cookies__`);return a.searchParams.set("finalTarget",e),a}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,a){}async _get(e){if(!this._isAvailable())return null;let a=jv(e);return window.cookieStore?(await window.cookieStore.get(a))?.value:Gv(a)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let n=jv(e);document.cookie=`${n}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,a){if(!this._isAvailable())return;let n=jv(e);if(window.cookieStore){let l=(c=>{let f=c.changed.find(m=>m.name===n);f&&a(f.value),c.deleted.find(m=>m.name===n)&&a(null)}),u=()=>window.cookieStore.removeEventListener("change",l);return this.listenerUnsubscribes.set(a,u),window.cookieStore.addEventListener("change",l)}let r=Gv(n),i=setInterval(()=>{let l=Gv(n);l!==r&&(a(l),r=l)},bM),o=()=>clearInterval(i);this.listenerUnsubscribes.set(a,o)}_removeListener(e,a){let n=this.listenerUnsubscribes.get(a);n&&(n(),this.listenerUnsubscribes.delete(a))}};aI.type="COOKIE";/**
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
 */var Xh=class extends Wh{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,a){}_removeListener(e,a){}};Xh.type="SESSION";var rp=Xh;/**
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
 */function wM(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(a){return{fulfilled:!1,reason:a}}}))}/**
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
 */var Yh=class t{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let a=this.receivers.find(r=>r.isListeningto(e));if(a)return a;let n=new t(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let a=e,{eventId:n,eventType:r,data:i}=a.data,o=this.handlersMap[r];if(!o?.size)return;a.ports[0].postMessage({status:"ack",eventId:n,eventType:r});let l=Array.from(o).map(async c=>c(a.origin,i)),u=await wM(l);a.ports[0].postMessage({status:"done",eventId:n,eventType:r,response:u})}_subscribe(e,a){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(a)}_unsubscribe(e,a){this.handlersMap[e]&&a&&this.handlersMap[e].delete(a),(!a||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Yh.receivers=[];/**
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
 */function uT(t="",e=10){let a="";for(let n=0;n<e;n++)a+=Math.floor(Math.random()*10);return t+a}/**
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
 */var nI=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,a,n=50){let r=typeof MessageChannel<"u"?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let i,o;return new Promise((l,u)=>{let c=uT("",20);r.port1.start();let f=setTimeout(()=>{u(new Error("unsupported_event"))},n);o={messageChannel:r,onMessage(p){let m=p;if(m.data.eventId===c)switch(m.data.status){case"ack":clearTimeout(f),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),l(m.data.response);break;default:clearTimeout(f),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(o),r.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:c,data:a},[r.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}};/**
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
 */function UL(){return window}/**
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
 */function cT(){return typeof UL().WorkerGlobalScope<"u"&&typeof UL().importScripts=="function"}async function SM(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function _M(){return navigator?.serviceWorker?.controller||null}function CM(){return cT()?self:null}/**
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
 */var dT="firebaseLocalStorageDb",LM=1,Zh="firebaseLocalStorage",fT="fbase_key",Co=class{constructor(e){this.request=e}toPromise(){return new Promise((e,a)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{a(this.request.error)})})}};function ip(t,e){return t.transaction([Zh],e?"readwrite":"readonly").objectStore(Zh)}function TM(){let t=indexedDB.deleteDatabase(dT);return new Co(t).toPromise()}function rI(){let t=indexedDB.open(dT,LM);return new Promise((e,a)=>{t.addEventListener("error",()=>{a(t.error)}),t.addEventListener("upgradeneeded",()=>{let n=t.result;try{n.createObjectStore(Zh,{keyPath:fT})}catch(r){a(r)}}),t.addEventListener("success",async()=>{let n=t.result;n.objectStoreNames.contains(Zh)?e(n):(n.close(),await TM(),e(await rI()))})})}async function FL(t,e,a){let n=ip(t,!0).put({[fT]:e,value:a});return new Co(n).toPromise()}async function EM(t,e){let a=ip(t,!1).get(e),n=await new Co(a).toPromise();return n===void 0?null:n.value}function zL(t,e){let a=ip(t,!0).delete(e);return new Co(a).toPromise()}var AM=800,kM=3,Jh=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await rI(),this.db)}async _withRetries(e){let a=0;for(;;)try{let n=await this._openDb();return await e(n)}catch(n){if(a++>kM)throw n;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return cT()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Yh._getInstance(CM()),this.receiver._subscribe("keyChanged",async(e,a)=>({keyProcessed:(await this._poll()).includes(a.key)})),this.receiver._subscribe("ping",async(e,a)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await SM(),!this.activeServiceWorker)return;this.sender=new nI(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||_M()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await rI();return await FL(e,Kh,"1"),await zL(e,Kh),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,a){return this._withPendingWrite(async()=>(await this._withRetries(n=>FL(n,e,a)),this.localCache[e]=a,this.notifyServiceWorker(e)))}async _get(e){let a=await this._withRetries(n=>EM(n,e));return this.localCache[e]=a,a}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(a=>zL(a,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(r=>{let i=ip(r,!1).getAll();return new Co(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let a=[],n=new Set;if(e.length!==0)for(let{fbase_key:r,value:i}of e)n.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(i)&&(this.notifyListeners(r,i),a.push(r));for(let r of Object.keys(this.localCache))this.localCache[r]&&!n.has(r)&&(this.notifyListeners(r,null),a.push(r));return a}notifyListeners(e,a){this.localCache[e]=a;let n=this.listeners[e];if(n)for(let r of Array.from(n))r(a)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),AM)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,a){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(a)}_removeListener(e,a){this.listeners[e]&&(this.listeners[e].delete(a),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};Jh.type="LOCAL";var vI=Jh;/**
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
 */function qL(t,e){return la(t,"POST","/v2/accounts/mfaSignIn:start",_t(t,e))}function RM(t,e){return la(t,"POST","/v2/accounts/mfaSignIn:finalize",_t(t,e))}function DM(t,e){return la(t,"POST","/v2/accounts/mfaSignIn:finalize",_t(t,e))}/**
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
 */var _5=ZN("rcb"),C5=new xo(3e4,6e4);/**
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
 */var Mh="recaptcha";/**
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
 */async function PM(t,e,a){if(!t._getRecaptchaConfig())try{await $N(t)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let n;if(typeof e=="string"?n={phoneNumber:e}:n=e,"session"in n){let r=n.session;if("phoneNumber"in n){ae(r.type==="enroll",t,"internal-error");let i={idToken:r.credential,phoneEnrollmentInfo:{phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await mc(t,i,"mfaSmsEnrollment",async(c,f)=>{if(f.phoneEnrollmentInfo.captchaResponse===pc){ae(a?.type===Mh,c,"argument-error");let p=await Kv(c,f,a);return BL(c,p)}return BL(c,f)},"PHONE_PROVIDER").catch(c=>Promise.reject(c))).phoneSessionInfo.sessionInfo}else{ae(r.type==="signin",t,"internal-error");let i=n.multiFactorHint?.uid||n.multiFactorUid;ae(i,t,"missing-multi-factor-info");let o={mfaPendingCredential:r.credential,mfaEnrollmentId:i,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await mc(t,o,"mfaSmsSignIn",async(f,p)=>{if(p.phoneSignInInfo.captchaResponse===pc){ae(a?.type===Mh,f,"argument-error");let m=await Kv(f,p,a);return qL(f,m)}return qL(f,p)},"PHONE_PROVIDER").catch(f=>Promise.reject(f))).phoneResponseInfo.sessionInfo}}else{let r={phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await mc(t,r,"sendVerificationCode",async(u,c)=>{if(c.captchaResponse===pc){ae(a?.type===Mh,u,"argument-error");let f=await Kv(u,c,a);return OL(u,f)}return OL(u,c)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).sessionInfo}}finally{a?._reset()}}async function Kv(t,e,a){ae(a.type===Mh,t,"argument-error");let n=await a.verify();ae(typeof n=="string",t,"argument-error");let r={...e};if("phoneEnrollmentInfo"in r){let i=r.phoneEnrollmentInfo.phoneNumber,o=r.phoneEnrollmentInfo.captchaResponse,l=r.phoneEnrollmentInfo.clientType,u=r.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(r,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:n,captchaResponse:o,clientType:l,recaptchaVersion:u}}),r}else if("phoneSignInInfo"in r){let i=r.phoneSignInInfo.captchaResponse,o=r.phoneSignInInfo.clientType,l=r.phoneSignInInfo.recaptchaVersion;return Object.assign(r,{phoneSignInInfo:{recaptchaToken:n,captchaResponse:i,clientType:o,recaptchaVersion:l}}),r}else return Object.assign(r,{recaptchaToken:n}),r}/**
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
 */var _c=class t{constructor(e){this.providerId=t.PROVIDER_ID,this.auth=Lo(e)}verifyPhoneNumber(e,a){return PM(this.auth,e,gt(a))}static credential(e,a){return Ic._fromVerification(e,a)}static credentialFromResult(e){let a=e;return t.credentialFromTaggedObject(a)}static credentialFromError(e){return t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:a,temporaryProof:n}=e;return a&&n?Ic._fromTokenResponse(a,n):null}};_c.PROVIDER_ID="phone";_c.PHONE_SIGN_IN_METHOD="phone";/**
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
 */var Cc=class extends bo{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return tl(e,this._buildIdpRequest())}_linkToIdToken(e,a){return tl(e,this._buildIdpRequest(a))}_getReauthenticationResolver(e){return tl(e,this._buildIdpRequest())}_buildIdpRequest(e){let a={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(a.idToken=e),a}};function NM(t){return sT(t.auth,new Cc(t),t.bypassAuthState)}function MM(t){let{auth:e,user:a}=t;return ae(a,e,"internal-error"),pM(a,new Cc(t),t.bypassAuthState)}async function OM(t){let{auth:e,user:a}=t;return ae(a,e,"internal-error"),hM(a,new Cc(t),t.bypassAuthState)}/**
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
 */var iI=class{constructor(e,a,n,r,i=!1){this.auth=e,this.resolver=n,this.user=r,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(a)?a:[a]}execute(){return new Promise(async(e,a)=>{this.pendingPromise={resolve:e,reject:a};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){let{urlResponse:a,sessionId:n,postBody:r,tenantId:i,error:o,type:l}=e;if(o){this.reject(o);return}let u={auth:this.auth,requestUri:a,sessionId:n,tenantId:i||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(u))}catch(c){this.reject(c)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return NM;case"linkViaPopup":case"linkViaRedirect":return OM;case"reauthViaPopup":case"reauthViaRedirect":return MM;default:pr(this.auth,"internal-error")}}resolve(e){Io(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Io(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};/**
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
 */var VM=new xo(2e3,1e4);var oI=class t extends iI{constructor(e,a,n,r,i){super(e,a,r,i),this.provider=n,this.authWindow=null,this.pollId=null,t.currentPopupAction&&t.currentPopupAction.cancel(),t.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return ae(e,this.auth,"internal-error"),e}async onExecution(){Io(this.filter.length===1,"Popup operations only handle one event");let e=uT();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(a=>{this.reject(a)}),this.resolver._isIframeWebStorageSupported(this.auth,a=>{a||this.reject(el(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(el(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,t.currentPopupAction=null}pollUserCancellation(){let e=()=>{if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(el(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,VM.get())};e()}};oI.currentPopupAction=null;/**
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
 */var L5=600*1e3;/**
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
 */var T5=new xo(3e4,6e4);/**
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
 */var E5=new xo(5e3,15e3);/**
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
 */var A5=encodeURIComponent("fac");/**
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
 */var $h=class{constructor(e){this.factorId=e}_process(e,a,n){switch(a.type){case"enroll":return this._finalizeEnroll(e,a.credential,n);case"signin":return this._finalizeSignIn(e,a.credential);default:return Dn("unexpected MultiFactorSessionType")}}},sI=class t extends $h{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new t(e)}_finalizeEnroll(e,a,n){return gM(e,{idToken:a,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,a){return RM(e,{mfaPendingCredential:a,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},ep=class{constructor(){}static assertion(e){return sI._fromCredential(e)}};ep.FACTOR_ID="phone";var tp=class{static assertionForEnrollment(e,a){return ap._fromSecret(e,a)}static assertionForSignIn(e,a){return ap._fromEnrollmentId(e,a)}static async generateSecret(e){let a=e;ae(typeof a.user?.auth<"u","internal-error");let n=await yM(a.user.auth,{idToken:a.credential,totpEnrollmentInfo:{}});return np._fromStartTotpMfaEnrollmentResponse(n,a.user.auth)}};tp.FACTOR_ID="totp";var ap=class t extends $h{constructor(e,a,n){super("totp"),this.otp=e,this.enrollmentId=a,this.secret=n}static _fromSecret(e,a){return new t(a,void 0,e)}static _fromEnrollmentId(e,a){return new t(a,e)}async _finalizeEnroll(e,a,n){return ae(typeof this.secret<"u",e,"argument-error"),vM(e,{idToken:a,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,a){ae(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let n={verificationCode:this.otp};return DM(e,{mfaPendingCredential:a,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}},np=class t{constructor(e,a,n,r,i,o,l){this.sessionInfo=o,this.auth=l,this.secretKey=e,this.hashingAlgorithm=a,this.codeLength=n,this.codeIntervalSeconds=r,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,a){return new t(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,a)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,a){let n=!1;return(Ph(e)||Ph(a))&&(n=!0),n&&(Ph(e)&&(e=this.auth.currentUser?.email||"unknownuser"),Ph(a)&&(a=this.auth.name)),`otpauth://totp/${a}:${e}?secret=${this.secretKey}&issuer=${a}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Ph(t){return typeof t>"u"||t?.length===0}var HL="@firebase/auth",GL="1.11.1";/**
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
 */var lI=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let a=this.auth.onIdTokenChanged(n=>{e(n?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,a),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let a=this.internalListeners.get(e);a&&(this.internalListeners.delete(e),a(),this.updateProactiveRefresh())}assertAuthConfigured(){ae(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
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
 */function BM(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function UM(t){yi(new en("auth",(e,{options:a})=>{let n=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:l}=n.options;ae(o&&!o.includes(":"),"invalid-api-key",{appName:n.name});let u={apiKey:o,authDomain:l,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:iT(t)},c=new Zv(n,r,i,u);return eM(c,a),c},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,a,n)=>{e.getProvider("auth-internal").initialize()})),yi(new en("auth-internal",e=>{let a=Lo(e.getProvider("auth").getImmediate());return(n=>new lI(n))(a)},"PRIVATE").setInstantiationMode("EXPLICIT")),hn(HL,GL,BM(t)),hn(HL,GL,"esm2020")}/**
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
 */var FM=300,k5=lL("authIdTokenMaxAge")||FM;function zM(){return document.getElementsByTagName("head")?.[0]??document}QN({loadJS(t){return new Promise((e,a)=>{let n=document.createElement("script");n.setAttribute("src",t),n.onload=e,n.onerror=r=>{let i=el("internal-error");i.customData=r,a(i)},n.type="text/javascript",n.charset="UTF-8",zM().appendChild(n)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});UM("Browser");var hT=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},pT={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var mr,II;(function(){var t;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(b,v){function w(){}w.prototype=v.prototype,b.F=v.prototype,b.prototype=new w,b.prototype.constructor=b,b.D=function(C,L,R){for(var _=Array(arguments.length-2),ie=2;ie<arguments.length;ie++)_[ie-2]=arguments[ie];return v.prototype[L].apply(C,_)}}function a(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(n,a),n.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function r(b,v,w){w||(w=0);let C=Array(16);if(typeof v=="string")for(var L=0;L<16;++L)C[L]=v.charCodeAt(w++)|v.charCodeAt(w++)<<8|v.charCodeAt(w++)<<16|v.charCodeAt(w++)<<24;else for(L=0;L<16;++L)C[L]=v[w++]|v[w++]<<8|v[w++]<<16|v[w++]<<24;v=b.g[0],w=b.g[1],L=b.g[2];let R=b.g[3],_;_=v+(R^w&(L^R))+C[0]+3614090360&4294967295,v=w+(_<<7&4294967295|_>>>25),_=R+(L^v&(w^L))+C[1]+3905402710&4294967295,R=v+(_<<12&4294967295|_>>>20),_=L+(w^R&(v^w))+C[2]+606105819&4294967295,L=R+(_<<17&4294967295|_>>>15),_=w+(v^L&(R^v))+C[3]+3250441966&4294967295,w=L+(_<<22&4294967295|_>>>10),_=v+(R^w&(L^R))+C[4]+4118548399&4294967295,v=w+(_<<7&4294967295|_>>>25),_=R+(L^v&(w^L))+C[5]+1200080426&4294967295,R=v+(_<<12&4294967295|_>>>20),_=L+(w^R&(v^w))+C[6]+2821735955&4294967295,L=R+(_<<17&4294967295|_>>>15),_=w+(v^L&(R^v))+C[7]+4249261313&4294967295,w=L+(_<<22&4294967295|_>>>10),_=v+(R^w&(L^R))+C[8]+1770035416&4294967295,v=w+(_<<7&4294967295|_>>>25),_=R+(L^v&(w^L))+C[9]+2336552879&4294967295,R=v+(_<<12&4294967295|_>>>20),_=L+(w^R&(v^w))+C[10]+4294925233&4294967295,L=R+(_<<17&4294967295|_>>>15),_=w+(v^L&(R^v))+C[11]+2304563134&4294967295,w=L+(_<<22&4294967295|_>>>10),_=v+(R^w&(L^R))+C[12]+1804603682&4294967295,v=w+(_<<7&4294967295|_>>>25),_=R+(L^v&(w^L))+C[13]+4254626195&4294967295,R=v+(_<<12&4294967295|_>>>20),_=L+(w^R&(v^w))+C[14]+2792965006&4294967295,L=R+(_<<17&4294967295|_>>>15),_=w+(v^L&(R^v))+C[15]+1236535329&4294967295,w=L+(_<<22&4294967295|_>>>10),_=v+(L^R&(w^L))+C[1]+4129170786&4294967295,v=w+(_<<5&4294967295|_>>>27),_=R+(w^L&(v^w))+C[6]+3225465664&4294967295,R=v+(_<<9&4294967295|_>>>23),_=L+(v^w&(R^v))+C[11]+643717713&4294967295,L=R+(_<<14&4294967295|_>>>18),_=w+(R^v&(L^R))+C[0]+3921069994&4294967295,w=L+(_<<20&4294967295|_>>>12),_=v+(L^R&(w^L))+C[5]+3593408605&4294967295,v=w+(_<<5&4294967295|_>>>27),_=R+(w^L&(v^w))+C[10]+38016083&4294967295,R=v+(_<<9&4294967295|_>>>23),_=L+(v^w&(R^v))+C[15]+3634488961&4294967295,L=R+(_<<14&4294967295|_>>>18),_=w+(R^v&(L^R))+C[4]+3889429448&4294967295,w=L+(_<<20&4294967295|_>>>12),_=v+(L^R&(w^L))+C[9]+568446438&4294967295,v=w+(_<<5&4294967295|_>>>27),_=R+(w^L&(v^w))+C[14]+3275163606&4294967295,R=v+(_<<9&4294967295|_>>>23),_=L+(v^w&(R^v))+C[3]+4107603335&4294967295,L=R+(_<<14&4294967295|_>>>18),_=w+(R^v&(L^R))+C[8]+1163531501&4294967295,w=L+(_<<20&4294967295|_>>>12),_=v+(L^R&(w^L))+C[13]+2850285829&4294967295,v=w+(_<<5&4294967295|_>>>27),_=R+(w^L&(v^w))+C[2]+4243563512&4294967295,R=v+(_<<9&4294967295|_>>>23),_=L+(v^w&(R^v))+C[7]+1735328473&4294967295,L=R+(_<<14&4294967295|_>>>18),_=w+(R^v&(L^R))+C[12]+2368359562&4294967295,w=L+(_<<20&4294967295|_>>>12),_=v+(w^L^R)+C[5]+4294588738&4294967295,v=w+(_<<4&4294967295|_>>>28),_=R+(v^w^L)+C[8]+2272392833&4294967295,R=v+(_<<11&4294967295|_>>>21),_=L+(R^v^w)+C[11]+1839030562&4294967295,L=R+(_<<16&4294967295|_>>>16),_=w+(L^R^v)+C[14]+4259657740&4294967295,w=L+(_<<23&4294967295|_>>>9),_=v+(w^L^R)+C[1]+2763975236&4294967295,v=w+(_<<4&4294967295|_>>>28),_=R+(v^w^L)+C[4]+1272893353&4294967295,R=v+(_<<11&4294967295|_>>>21),_=L+(R^v^w)+C[7]+4139469664&4294967295,L=R+(_<<16&4294967295|_>>>16),_=w+(L^R^v)+C[10]+3200236656&4294967295,w=L+(_<<23&4294967295|_>>>9),_=v+(w^L^R)+C[13]+681279174&4294967295,v=w+(_<<4&4294967295|_>>>28),_=R+(v^w^L)+C[0]+3936430074&4294967295,R=v+(_<<11&4294967295|_>>>21),_=L+(R^v^w)+C[3]+3572445317&4294967295,L=R+(_<<16&4294967295|_>>>16),_=w+(L^R^v)+C[6]+76029189&4294967295,w=L+(_<<23&4294967295|_>>>9),_=v+(w^L^R)+C[9]+3654602809&4294967295,v=w+(_<<4&4294967295|_>>>28),_=R+(v^w^L)+C[12]+3873151461&4294967295,R=v+(_<<11&4294967295|_>>>21),_=L+(R^v^w)+C[15]+530742520&4294967295,L=R+(_<<16&4294967295|_>>>16),_=w+(L^R^v)+C[2]+3299628645&4294967295,w=L+(_<<23&4294967295|_>>>9),_=v+(L^(w|~R))+C[0]+4096336452&4294967295,v=w+(_<<6&4294967295|_>>>26),_=R+(w^(v|~L))+C[7]+1126891415&4294967295,R=v+(_<<10&4294967295|_>>>22),_=L+(v^(R|~w))+C[14]+2878612391&4294967295,L=R+(_<<15&4294967295|_>>>17),_=w+(R^(L|~v))+C[5]+4237533241&4294967295,w=L+(_<<21&4294967295|_>>>11),_=v+(L^(w|~R))+C[12]+1700485571&4294967295,v=w+(_<<6&4294967295|_>>>26),_=R+(w^(v|~L))+C[3]+2399980690&4294967295,R=v+(_<<10&4294967295|_>>>22),_=L+(v^(R|~w))+C[10]+4293915773&4294967295,L=R+(_<<15&4294967295|_>>>17),_=w+(R^(L|~v))+C[1]+2240044497&4294967295,w=L+(_<<21&4294967295|_>>>11),_=v+(L^(w|~R))+C[8]+1873313359&4294967295,v=w+(_<<6&4294967295|_>>>26),_=R+(w^(v|~L))+C[15]+4264355552&4294967295,R=v+(_<<10&4294967295|_>>>22),_=L+(v^(R|~w))+C[6]+2734768916&4294967295,L=R+(_<<15&4294967295|_>>>17),_=w+(R^(L|~v))+C[13]+1309151649&4294967295,w=L+(_<<21&4294967295|_>>>11),_=v+(L^(w|~R))+C[4]+4149444226&4294967295,v=w+(_<<6&4294967295|_>>>26),_=R+(w^(v|~L))+C[11]+3174756917&4294967295,R=v+(_<<10&4294967295|_>>>22),_=L+(v^(R|~w))+C[2]+718787259&4294967295,L=R+(_<<15&4294967295|_>>>17),_=w+(R^(L|~v))+C[9]+3951481745&4294967295,b.g[0]=b.g[0]+v&4294967295,b.g[1]=b.g[1]+(L+(_<<21&4294967295|_>>>11))&4294967295,b.g[2]=b.g[2]+L&4294967295,b.g[3]=b.g[3]+R&4294967295}n.prototype.v=function(b,v){v===void 0&&(v=b.length);let w=v-this.blockSize,C=this.C,L=this.h,R=0;for(;R<v;){if(L==0)for(;R<=w;)r(this,b,R),R+=this.blockSize;if(typeof b=="string"){for(;R<v;)if(C[L++]=b.charCodeAt(R++),L==this.blockSize){r(this,C),L=0;break}}else for(;R<v;)if(C[L++]=b[R++],L==this.blockSize){r(this,C),L=0;break}}this.h=L,this.o+=v},n.prototype.A=function(){var b=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);b[0]=128;for(var v=1;v<b.length-8;++v)b[v]=0;v=this.o*8;for(var w=b.length-8;w<b.length;++w)b[w]=v&255,v/=256;for(this.v(b),b=Array(16),v=0,w=0;w<4;++w)for(let C=0;C<32;C+=8)b[v++]=this.g[w]>>>C&255;return b};function i(b,v){var w=l;return Object.prototype.hasOwnProperty.call(w,b)?w[b]:w[b]=v(b)}function o(b,v){this.h=v;let w=[],C=!0;for(let L=b.length-1;L>=0;L--){let R=b[L]|0;C&&R==v||(w[L]=R,C=!1)}this.g=w}var l={};function u(b){return-128<=b&&b<128?i(b,function(v){return new o([v|0],v<0?-1:0)}):new o([b|0],b<0?-1:0)}function c(b){if(isNaN(b)||!isFinite(b))return p;if(b<0)return T(c(-b));let v=[],w=1;for(let C=0;b>=w;C++)v[C]=b/w|0,w*=4294967296;return new o(v,0)}function f(b,v){if(b.length==0)throw Error("number format error: empty string");if(v=v||10,v<2||36<v)throw Error("radix out of range: "+v);if(b.charAt(0)=="-")return T(f(b.substring(1),v));if(b.indexOf("-")>=0)throw Error('number format error: interior "-" character');let w=c(Math.pow(v,8)),C=p;for(let R=0;R<b.length;R+=8){var L=Math.min(8,b.length-R);let _=parseInt(b.substring(R,R+L),v);L<8?(L=c(Math.pow(v,L)),C=C.j(L).add(c(_))):(C=C.j(w),C=C.add(c(_)))}return C}var p=u(0),m=u(1),y=u(16777216);t=o.prototype,t.m=function(){if(A(this))return-T(this).m();let b=0,v=1;for(let w=0;w<this.g.length;w++){let C=this.i(w);b+=(C>=0?C:4294967296+C)*v,v*=4294967296}return b},t.toString=function(b){if(b=b||10,b<2||36<b)throw Error("radix out of range: "+b);if(E(this))return"0";if(A(this))return"-"+T(this).toString(b);let v=c(Math.pow(b,6));var w=this;let C="";for(;;){let L=k(w,v).g;w=I(w,L.j(v));let R=((w.g.length>0?w.g[0]:w.h)>>>0).toString(b);if(w=L,E(w))return R+C;for(;R.length<6;)R="0"+R;C=R+C}},t.i=function(b){return b<0?0:b<this.g.length?this.g[b]:this.h};function E(b){if(b.h!=0)return!1;for(let v=0;v<b.g.length;v++)if(b.g[v]!=0)return!1;return!0}function A(b){return b.h==-1}t.l=function(b){return b=I(this,b),A(b)?-1:E(b)?0:1};function T(b){let v=b.g.length,w=[];for(let C=0;C<v;C++)w[C]=~b.g[C];return new o(w,~b.h).add(m)}t.abs=function(){return A(this)?T(this):this},t.add=function(b){let v=Math.max(this.g.length,b.g.length),w=[],C=0;for(let L=0;L<=v;L++){let R=C+(this.i(L)&65535)+(b.i(L)&65535),_=(R>>>16)+(this.i(L)>>>16)+(b.i(L)>>>16);C=_>>>16,R&=65535,_&=65535,w[L]=_<<16|R}return new o(w,w[w.length-1]&-2147483648?-1:0)};function I(b,v){return b.add(T(v))}t.j=function(b){if(E(this)||E(b))return p;if(A(this))return A(b)?T(this).j(T(b)):T(T(this).j(b));if(A(b))return T(this.j(T(b)));if(this.l(y)<0&&b.l(y)<0)return c(this.m()*b.m());let v=this.g.length+b.g.length,w=[];for(var C=0;C<2*v;C++)w[C]=0;for(C=0;C<this.g.length;C++)for(let L=0;L<b.g.length;L++){let R=this.i(C)>>>16,_=this.i(C)&65535,ie=b.i(L)>>>16,ne=b.i(L)&65535;w[2*C+2*L]+=_*ne,g(w,2*C+2*L),w[2*C+2*L+1]+=R*ne,g(w,2*C+2*L+1),w[2*C+2*L+1]+=_*ie,g(w,2*C+2*L+1),w[2*C+2*L+2]+=R*ie,g(w,2*C+2*L+2)}for(b=0;b<v;b++)w[b]=w[2*b+1]<<16|w[2*b];for(b=v;b<2*v;b++)w[b]=0;return new o(w,0)};function g(b,v){for(;(b[v]&65535)!=b[v];)b[v+1]+=b[v]>>>16,b[v]&=65535,v++}function S(b,v){this.g=b,this.h=v}function k(b,v){if(E(v))throw Error("division by zero");if(E(b))return new S(p,p);if(A(b))return v=k(T(b),v),new S(T(v.g),T(v.h));if(A(v))return v=k(b,T(v)),new S(T(v.g),v.h);if(b.g.length>30){if(A(b)||A(v))throw Error("slowDivide_ only works with positive integers.");for(var w=m,C=v;C.l(b)<=0;)w=V(w),C=V(C);var L=q(w,1),R=q(C,1);for(C=q(C,2),w=q(w,2);!E(C);){var _=R.add(C);_.l(b)<=0&&(L=L.add(w),R=_),C=q(C,1),w=q(w,1)}return v=I(b,L.j(v)),new S(L,v)}for(L=p;b.l(v)>=0;){for(w=Math.max(1,Math.floor(b.m()/v.m())),C=Math.ceil(Math.log(w)/Math.LN2),C=C<=48?1:Math.pow(2,C-48),R=c(w),_=R.j(v);A(_)||_.l(b)>0;)w-=C,R=c(w),_=R.j(v);E(R)&&(R=m),L=L.add(R),b=I(b,_)}return new S(L,b)}t.B=function(b){return k(this,b).h},t.and=function(b){let v=Math.max(this.g.length,b.g.length),w=[];for(let C=0;C<v;C++)w[C]=this.i(C)&b.i(C);return new o(w,this.h&b.h)},t.or=function(b){let v=Math.max(this.g.length,b.g.length),w=[];for(let C=0;C<v;C++)w[C]=this.i(C)|b.i(C);return new o(w,this.h|b.h)},t.xor=function(b){let v=Math.max(this.g.length,b.g.length),w=[];for(let C=0;C<v;C++)w[C]=this.i(C)^b.i(C);return new o(w,this.h^b.h)};function V(b){let v=b.g.length+1,w=[];for(let C=0;C<v;C++)w[C]=b.i(C)<<1|b.i(C-1)>>>31;return new o(w,b.h)}function q(b,v){let w=v>>5;v%=32;let C=b.g.length-w,L=[];for(let R=0;R<C;R++)L[R]=v>0?b.i(R+w)>>>v|b.i(R+w+1)<<32-v:b.i(R+w);return new o(L,b.h)}n.prototype.digest=n.prototype.A,n.prototype.reset=n.prototype.u,n.prototype.update=n.prototype.v,II=pT.Md5=n,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=c,o.fromString=f,mr=pT.Integer=o}).apply(typeof hT<"u"?hT:typeof self<"u"?self:typeof window<"u"?window:{});var op=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},gr={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var xI,qM,rl,bI,Lc,sp,wI,SI,_I;(function(){var t,e=Object.defineProperty;function a(s){s=[typeof globalThis=="object"&&globalThis,s,typeof window=="object"&&window,typeof self=="object"&&self,typeof op=="object"&&op];for(var d=0;d<s.length;++d){var h=s[d];if(h&&h.Math==Math)return h}throw Error("Cannot find global object")}var n=a(this);function r(s,d){if(d)e:{var h=n;s=s.split(".");for(var x=0;x<s.length-1;x++){var P=s[x];if(!(P in h))break e;h=h[P]}s=s[s.length-1],x=h[s],d=d(x),d!=x&&d!=null&&e(h,s,{configurable:!0,writable:!0,value:d})}}r("Symbol.dispose",function(s){return s||Symbol("Symbol.dispose")}),r("Array.prototype.values",function(s){return s||function(){return this[Symbol.iterator]()}}),r("Object.entries",function(s){return s||function(d){var h=[],x;for(x in d)Object.prototype.hasOwnProperty.call(d,x)&&h.push([x,d[x]]);return h}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},o=this||self;function l(s){var d=typeof s;return d=="object"&&s!=null||d=="function"}function u(s,d,h){return s.call.apply(s.bind,arguments)}function c(s,d,h){return c=u,c.apply(null,arguments)}function f(s,d){var h=Array.prototype.slice.call(arguments,1);return function(){var x=h.slice();return x.push.apply(x,arguments),s.apply(this,x)}}function p(s,d){function h(){}h.prototype=d.prototype,s.Z=d.prototype,s.prototype=new h,s.prototype.constructor=s,s.Ob=function(x,P,N){for(var X=Array(arguments.length-2),fe=2;fe<arguments.length;fe++)X[fe-2]=arguments[fe];return d.prototype[P].apply(x,X)}}var m=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?s=>s&&AsyncContext.Snapshot.wrap(s):s=>s;function y(s){let d=s.length;if(d>0){let h=Array(d);for(let x=0;x<d;x++)h[x]=s[x];return h}return[]}function E(s,d){for(let x=1;x<arguments.length;x++){let P=arguments[x];var h=typeof P;if(h=h!="object"?h:P?Array.isArray(P)?"array":h:"null",h=="array"||h=="object"&&typeof P.length=="number"){h=s.length||0;let N=P.length||0;s.length=h+N;for(let X=0;X<N;X++)s[h+X]=P[X]}else s.push(P)}}class A{constructor(d,h){this.i=d,this.j=h,this.h=0,this.g=null}get(){let d;return this.h>0?(this.h--,d=this.g,this.g=d.next,d.next=null):d=this.i(),d}}function T(s){o.setTimeout(()=>{throw s},0)}function I(){var s=b;let d=null;return s.g&&(d=s.g,s.g=s.g.next,s.g||(s.h=null),d.next=null),d}class g{constructor(){this.h=this.g=null}add(d,h){let x=S.get();x.set(d,h),this.h?this.h.next=x:this.g=x,this.h=x}}var S=new A(()=>new k,s=>s.reset());class k{constructor(){this.next=this.g=this.h=null}set(d,h){this.h=d,this.g=h,this.next=null}reset(){this.next=this.g=this.h=null}}let V,q=!1,b=new g,v=()=>{let s=Promise.resolve(void 0);V=()=>{s.then(w)}};function w(){for(var s;s=I();){try{s.h.call(s.g)}catch(h){T(h)}var d=S;d.j(s),d.h<100&&(d.h++,s.next=d.g,d.g=s)}q=!1}function C(){this.u=this.u,this.C=this.C}C.prototype.u=!1,C.prototype.dispose=function(){this.u||(this.u=!0,this.N())},C.prototype[Symbol.dispose]=function(){this.dispose()},C.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function L(s,d){this.type=s,this.g=this.target=d,this.defaultPrevented=!1}L.prototype.h=function(){this.defaultPrevented=!0};var R=(function(){if(!o.addEventListener||!Object.defineProperty)return!1;var s=!1,d=Object.defineProperty({},"passive",{get:function(){s=!0}});try{let h=()=>{};o.addEventListener("test",h,d),o.removeEventListener("test",h,d)}catch{}return s})();function _(s){return/^[\s\xa0]*$/.test(s)}function ie(s,d){L.call(this,s?s.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,s&&this.init(s,d)}p(ie,L),ie.prototype.init=function(s,d){let h=this.type=s.type,x=s.changedTouches&&s.changedTouches.length?s.changedTouches[0]:null;this.target=s.target||s.srcElement,this.g=d,d=s.relatedTarget,d||(h=="mouseover"?d=s.fromElement:h=="mouseout"&&(d=s.toElement)),this.relatedTarget=d,x?(this.clientX=x.clientX!==void 0?x.clientX:x.pageX,this.clientY=x.clientY!==void 0?x.clientY:x.pageY,this.screenX=x.screenX||0,this.screenY=x.screenY||0):(this.clientX=s.clientX!==void 0?s.clientX:s.pageX,this.clientY=s.clientY!==void 0?s.clientY:s.pageY,this.screenX=s.screenX||0,this.screenY=s.screenY||0),this.button=s.button,this.key=s.key||"",this.ctrlKey=s.ctrlKey,this.altKey=s.altKey,this.shiftKey=s.shiftKey,this.metaKey=s.metaKey,this.pointerId=s.pointerId||0,this.pointerType=s.pointerType,this.state=s.state,this.i=s,s.defaultPrevented&&ie.Z.h.call(this)},ie.prototype.h=function(){ie.Z.h.call(this);let s=this.i;s.preventDefault?s.preventDefault():s.returnValue=!1};var ne="closure_listenable_"+(Math.random()*1e6|0),Oe=0;function be(s,d,h,x,P){this.listener=s,this.proxy=null,this.src=d,this.type=h,this.capture=!!x,this.ha=P,this.key=++Oe,this.da=this.fa=!1}function Le(s){s.da=!0,s.listener=null,s.proxy=null,s.src=null,s.ha=null}function Re(s,d,h){for(let x in s)d.call(h,s[x],x,s)}function ct(s,d){for(let h in s)d.call(void 0,s[h],h,s)}function ze(s){let d={};for(let h in s)d[h]=s[h];return d}let Je="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function dt(s,d){let h,x;for(let P=1;P<arguments.length;P++){x=arguments[P];for(h in x)s[h]=x[h];for(let N=0;N<Je.length;N++)h=Je[N],Object.prototype.hasOwnProperty.call(x,h)&&(s[h]=x[h])}}function Q(s){this.src=s,this.g={},this.h=0}Q.prototype.add=function(s,d,h,x,P){let N=s.toString();s=this.g[N],s||(s=this.g[N]=[],this.h++);let X=it(s,d,x,P);return X>-1?(d=s[X],h||(d.fa=!1)):(d=new be(d,this.src,N,!!x,P),d.fa=h,s.push(d)),d};function oe(s,d){let h=d.type;if(h in s.g){var x=s.g[h],P=Array.prototype.indexOf.call(x,d,void 0),N;(N=P>=0)&&Array.prototype.splice.call(x,P,1),N&&(Le(d),s.g[h].length==0&&(delete s.g[h],s.h--))}}function it(s,d,h,x){for(let P=0;P<s.length;++P){let N=s[P];if(!N.da&&N.listener==d&&N.capture==!!h&&N.ha==x)return P}return-1}var $e="closure_lm_"+(Math.random()*1e6|0),za={};function un(s,d,h,x,P){if(x&&x.once)return qa(s,d,h,x,P);if(Array.isArray(d)){for(let N=0;N<d.length;N++)un(s,d[N],h,x,P);return null}return h=vn(h),s&&s[ne]?s.J(d,h,l(x)?!!x.capture:!!x,P):Qt(s,d,h,!1,x,P)}function Qt(s,d,h,x,P,N){if(!d)throw Error("Invalid event type");let X=l(P)?!!P.capture:!!P,fe=Ft(s);if(fe||(s[$e]=fe=new Q(s)),h=fe.add(d,h,x,X,N),h.proxy)return h;if(x=jn(),h.proxy=x,x.src=s,x.listener=h,s.addEventListener)R||(P=X),P===void 0&&(P=!1),s.addEventListener(d.toString(),x,P);else if(s.attachEvent)s.attachEvent(Ue(d.toString()),x);else if(s.addListener&&s.removeListener)s.addListener(x);else throw Error("addEventListener and attachEvent are unavailable.");return h}function jn(){function s(h){return d.call(s.src,s.listener,h)}let d=pe;return s}function qa(s,d,h,x,P){if(Array.isArray(d)){for(let N=0;N<d.length;N++)qa(s,d[N],h,x,P);return null}return h=vn(h),s&&s[ne]?s.K(d,h,l(x)?!!x.capture:!!x,P):Qt(s,d,h,!0,x,P)}function j(s,d,h,x,P){if(Array.isArray(d))for(var N=0;N<d.length;N++)j(s,d[N],h,x,P);else x=l(x)?!!x.capture:!!x,h=vn(h),s&&s[ne]?(s=s.i,N=String(d).toString(),N in s.g&&(d=s.g[N],h=it(d,h,x,P),h>-1&&(Le(d[h]),Array.prototype.splice.call(d,h,1),d.length==0&&(delete s.g[N],s.h--)))):s&&(s=Ft(s))&&(d=s.g[d.toString()],s=-1,d&&(s=it(d,h,x,P)),(h=s>-1?d[s]:null)&&re(h))}function re(s){if(typeof s!="number"&&s&&!s.da){var d=s.src;if(d&&d[ne])oe(d.i,s);else{var h=s.type,x=s.proxy;d.removeEventListener?d.removeEventListener(h,x,s.capture):d.detachEvent?d.detachEvent(Ue(h),x):d.addListener&&d.removeListener&&d.removeListener(x),(h=Ft(d))?(oe(h,s),h.h==0&&(h.src=null,d[$e]=null)):Le(s)}}}function Ue(s){return s in za?za[s]:za[s]="on"+s}function pe(s,d){if(s.da)s=!0;else{d=new ie(d,this);let h=s.listener,x=s.ha||s.src;s.fa&&re(s),s=h.call(x,d)}return s}function Ft(s){return s=s[$e],s instanceof Q?s:null}var yn="__closure_events_fn_"+(Math.random()*1e9>>>0);function vn(s){return typeof s=="function"?s:(s[yn]||(s[yn]=function(d){return s.handleEvent(d)}),s[yn])}function kt(){C.call(this),this.i=new Q(this),this.M=this,this.G=null}p(kt,C),kt.prototype[ne]=!0,kt.prototype.removeEventListener=function(s,d,h,x){j(this,s,d,h,x)};function zt(s,d){var h,x=s.G;if(x)for(h=[];x;x=x.G)h.push(x);if(s=s.M,x=d.type||d,typeof d=="string")d=new L(d,s);else if(d instanceof L)d.target=d.target||s;else{var P=d;d=new L(x,s),dt(d,P)}P=!0;let N,X;if(h)for(X=h.length-1;X>=0;X--)N=d.g=h[X],P=In(N,x,!0,d)&&P;if(N=d.g=s,P=In(N,x,!0,d)&&P,P=In(N,x,!1,d)&&P,h)for(X=0;X<h.length;X++)N=d.g=h[X],P=In(N,x,!1,d)&&P}kt.prototype.N=function(){if(kt.Z.N.call(this),this.i){var s=this.i;for(let d in s.g){let h=s.g[d];for(let x=0;x<h.length;x++)Le(h[x]);delete s.g[d],s.h--}}this.G=null},kt.prototype.J=function(s,d,h,x){return this.i.add(String(s),d,!1,h,x)},kt.prototype.K=function(s,d,h,x){return this.i.add(String(s),d,!0,h,x)};function In(s,d,h,x){if(d=s.i.g[String(d)],!d)return!0;d=d.concat();let P=!0;for(let N=0;N<d.length;++N){let X=d[N];if(X&&!X.da&&X.capture==h){let fe=X.listener,bt=X.ha||X.src;X.fa&&oe(s.i,X),P=fe.call(bt,x)!==!1&&P}}return P&&!x.defaultPrevented}function M(s,d){if(typeof s!="function")if(s&&typeof s.handleEvent=="function")s=c(s.handleEvent,s);else throw Error("Invalid listener argument");return Number(d)>2147483647?-1:o.setTimeout(s,d||0)}function he(s){s.g=M(()=>{s.g=null,s.i&&(s.i=!1,he(s))},s.l);let d=s.h;s.h=null,s.m.apply(null,d)}class xn extends C{constructor(d,h){super(),this.m=d,this.l=h,this.h=null,this.i=!1,this.g=null}j(d){this.h=arguments,this.g?this.i=!0:he(this)}N(){super.N(),this.g&&(o.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Kl(s){C.call(this),this.h=s,this.g={}}p(Kl,C);var Ix=[];function xx(s){Re(s.g,function(d,h){this.g.hasOwnProperty(h)&&re(d)},s),s.g={}}Kl.prototype.N=function(){Kl.Z.N.call(this),xx(this)},Kl.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var vm=o.JSON.stringify,Gk=o.JSON.parse,jk=class{stringify(s){return o.JSON.stringify(s,void 0)}parse(s){return o.JSON.parse(s,void 0)}};function bx(){}function wx(){}var Wl={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function Im(){L.call(this,"d")}p(Im,L);function xm(){L.call(this,"c")}p(xm,L);var Gi={},Sx=null;function Vd(){return Sx=Sx||new kt}Gi.Ia="serverreachability";function _x(s){L.call(this,Gi.Ia,s)}p(_x,L);function Ql(s){let d=Vd();zt(d,new _x(d))}Gi.STAT_EVENT="statevent";function Cx(s,d){L.call(this,Gi.STAT_EVENT,s),this.stat=d}p(Cx,L);function na(s){let d=Vd();zt(d,new Cx(d,s))}Gi.Ja="timingevent";function Lx(s,d){L.call(this,Gi.Ja,s),this.size=d}p(Lx,L);function Xl(s,d){if(typeof s!="function")throw Error("Fn must not be null and must be a function");return o.setTimeout(function(){s()},d)}function Yl(){this.g=!0}Yl.prototype.ua=function(){this.g=!1};function Kk(s,d,h,x,P,N){s.info(function(){if(s.g)if(N){var X="",fe=N.split("&");for(let Ve=0;Ve<fe.length;Ve++){var bt=fe[Ve].split("=");if(bt.length>1){let Rt=bt[0];bt=bt[1];let wn=Rt.split("_");X=wn.length>=2&&wn[1]=="type"?X+(Rt+"="+bt+"&"):X+(Rt+"=redacted&")}}}else X=null;else X=N;return"XMLHTTP REQ ("+x+") [attempt "+P+"]: "+d+`
`+h+`
`+X})}function Wk(s,d,h,x,P,N,X){s.info(function(){return"XMLHTTP RESP ("+x+") [ attempt "+P+"]: "+d+`
`+h+`
`+N+" "+X})}function ts(s,d,h,x){s.info(function(){return"XMLHTTP TEXT ("+d+"): "+Xk(s,h)+(x?" "+x:"")})}function Qk(s,d){s.info(function(){return"TIMEOUT: "+d})}Yl.prototype.info=function(){};function Xk(s,d){if(!s.g)return d;if(!d)return null;try{let N=JSON.parse(d);if(N){for(s=0;s<N.length;s++)if(Array.isArray(N[s])){var h=N[s];if(!(h.length<2)){var x=h[1];if(Array.isArray(x)&&!(x.length<1)){var P=x[0];if(P!="noop"&&P!="stop"&&P!="close")for(let X=1;X<x.length;X++)x[X]=""}}}}return vm(N)}catch{return d}}var Bd={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},Tx={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Ex;function bm(){}p(bm,bx),bm.prototype.g=function(){return new XMLHttpRequest},Ex=new bm;function Zl(s){return encodeURIComponent(String(s))}function Yk(s){var d=1;s=s.split(":");let h=[];for(;d>0&&s.length;)h.push(s.shift()),d--;return s.length&&h.push(s.join(":")),h}function Mr(s,d,h,x){this.j=s,this.i=d,this.l=h,this.S=x||1,this.V=new Kl(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Ax}function Ax(){this.i=null,this.g="",this.h=!1}var kx={},wm={};function Sm(s,d,h){s.M=1,s.A=Fd(bn(d)),s.u=h,s.R=!0,Rx(s,null)}function Rx(s,d){s.F=Date.now(),Ud(s),s.B=bn(s.A);var h=s.B,x=s.S;Array.isArray(x)||(x=[String(x)]),Gx(h.i,"t",x),s.C=0,h=s.j.L,s.h=new Ax,s.g=lb(s.j,h?d:null,!s.u),s.P>0&&(s.O=new xn(c(s.Y,s,s.g),s.P)),d=s.V,h=s.g,x=s.ba;var P="readystatechange";Array.isArray(P)||(P&&(Ix[0]=P.toString()),P=Ix);for(let N=0;N<P.length;N++){let X=un(h,P[N],x||d.handleEvent,!1,d.h||d);if(!X)break;d.g[X.key]=X}d=s.J?ze(s.J):{},s.u?(s.v||(s.v="POST"),d["Content-Type"]="application/x-www-form-urlencoded",s.g.ea(s.B,s.v,s.u,d)):(s.v="GET",s.g.ea(s.B,s.v,null,d)),Ql(),Kk(s.i,s.v,s.B,s.l,s.S,s.u)}Mr.prototype.ba=function(s){s=s.target;let d=this.O;d&&Br(s)==3?d.j():this.Y(s)},Mr.prototype.Y=function(s){try{if(s==this.g)e:{let fe=Br(this.g),bt=this.g.ya(),Ve=this.g.ca();if(!(fe<3)&&(fe!=3||this.g&&(this.h.h||this.g.la()||Zx(this.g)))){this.K||fe!=4||bt==7||(bt==8||Ve<=0?Ql(3):Ql(2)),_m(this);var d=this.g.ca();this.X=d;var h=Zk(this);if(this.o=d==200,Wk(this.i,this.v,this.B,this.l,this.S,fe,d),this.o){if(this.U&&!this.L){t:{if(this.g){var x,P=this.g;if((x=P.g?P.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!_(x)){var N=x;break t}}N=null}if(s=N)ts(this.i,this.l,s,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Cm(this,s);else{this.o=!1,this.m=3,na(12),ji(this),Jl(this);break e}}if(this.R){s=!0;let Rt;for(;!this.K&&this.C<h.length;)if(Rt=Jk(this,h),Rt==wm){fe==4&&(this.m=4,na(14),s=!1),ts(this.i,this.l,null,"[Incomplete Response]");break}else if(Rt==kx){this.m=4,na(15),ts(this.i,this.l,h,"[Invalid Chunk]"),s=!1;break}else ts(this.i,this.l,Rt,null),Cm(this,Rt);if(Dx(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),fe!=4||h.length!=0||this.h.h||(this.m=1,na(16),s=!1),this.o=this.o&&s,!s)ts(this.i,this.l,h,"[Invalid Chunked Response]"),ji(this),Jl(this);else if(h.length>0&&!this.W){this.W=!0;var X=this.j;X.g==this&&X.aa&&!X.P&&(X.j.info("Great, no buffering proxy detected. Bytes received: "+h.length),Dm(X),X.P=!0,na(11))}}else ts(this.i,this.l,h,null),Cm(this,h);fe==4&&ji(this),this.o&&!this.K&&(fe==4?rb(this.j,this):(this.o=!1,Ud(this)))}else f2(this.g),d==400&&h.indexOf("Unknown SID")>0?(this.m=3,na(12)):(this.m=0,na(13)),ji(this),Jl(this)}}}catch{}};function Zk(s){if(!Dx(s))return s.g.la();let d=Zx(s.g);if(d==="")return"";let h="",x=d.length,P=Br(s.g)==4;if(!s.h.i){if(typeof TextDecoder>"u")return ji(s),Jl(s),"";s.h.i=new o.TextDecoder}for(let N=0;N<x;N++)s.h.h=!0,h+=s.h.i.decode(d[N],{stream:!(P&&N==x-1)});return d.length=0,s.h.g+=h,s.C=0,s.h.g}function Dx(s){return s.g?s.v=="GET"&&s.M!=2&&s.j.Aa:!1}function Jk(s,d){var h=s.C,x=d.indexOf(`
`,h);return x==-1?wm:(h=Number(d.substring(h,x)),isNaN(h)?kx:(x+=1,x+h>d.length?wm:(d=d.slice(x,x+h),s.C=x+h,d)))}Mr.prototype.cancel=function(){this.K=!0,ji(this)};function Ud(s){s.T=Date.now()+s.H,Px(s,s.H)}function Px(s,d){if(s.D!=null)throw Error("WatchDog timer not null");s.D=Xl(c(s.aa,s),d)}function _m(s){s.D&&(o.clearTimeout(s.D),s.D=null)}Mr.prototype.aa=function(){this.D=null;let s=Date.now();s-this.T>=0?(Qk(this.i,this.B),this.M!=2&&(Ql(),na(17)),ji(this),this.m=2,Jl(this)):Px(this,this.T-s)};function Jl(s){s.j.I==0||s.K||rb(s.j,s)}function ji(s){_m(s);var d=s.O;d&&typeof d.dispose=="function"&&d.dispose(),s.O=null,xx(s.V),s.g&&(d=s.g,s.g=null,d.abort(),d.dispose())}function Cm(s,d){try{var h=s.j;if(h.I!=0&&(h.g==s||Lm(h.h,s))){if(!s.L&&Lm(h.h,s)&&h.I==3){try{var x=h.Ba.g.parse(d)}catch{x=null}if(Array.isArray(x)&&x.length==3){var P=x;if(P[0]==0){e:if(!h.v){if(h.g)if(h.g.F+3e3<s.F)Kd(h),Gd(h);else break e;Rm(h),na(18)}}else h.xa=P[1],0<h.xa-h.K&&P[2]<37500&&h.F&&h.A==0&&!h.C&&(h.C=Xl(c(h.Va,h),6e3));Ox(h.h)<=1&&h.ta&&(h.ta=void 0)}else Wi(h,11)}else if((s.L||h.g==s)&&Kd(h),!_(d))for(P=h.Ba.g.parse(d),d=0;d<P.length;d++){let Ve=P[d],Rt=Ve[0];if(!(Rt<=h.K))if(h.K=Rt,Ve=Ve[1],h.I==2)if(Ve[0]=="c"){h.M=Ve[1],h.ba=Ve[2];let wn=Ve[3];wn!=null&&(h.ka=wn,h.j.info("VER="+h.ka));let Qi=Ve[4];Qi!=null&&(h.za=Qi,h.j.info("SVER="+h.za));let Ur=Ve[5];Ur!=null&&typeof Ur=="number"&&Ur>0&&(x=1.5*Ur,h.O=x,h.j.info("backChannelRequestTimeoutMs_="+x)),x=h;let Fr=s.g;if(Fr){let Qd=Fr.g?Fr.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Qd){var N=x.h;N.g||Qd.indexOf("spdy")==-1&&Qd.indexOf("quic")==-1&&Qd.indexOf("h2")==-1||(N.j=N.l,N.g=new Set,N.h&&(Tm(N,N.h),N.h=null))}if(x.G){let Pm=Fr.g?Fr.g.getResponseHeader("X-HTTP-Session-Id"):null;Pm&&(x.wa=Pm,qe(x.J,x.G,Pm))}}h.I=3,h.l&&h.l.ra(),h.aa&&(h.T=Date.now()-s.F,h.j.info("Handshake RTT: "+h.T+"ms")),x=h;var X=s;if(x.na=sb(x,x.L?x.ba:null,x.W),X.L){Vx(x.h,X);var fe=X,bt=x.O;bt&&(fe.H=bt),fe.D&&(_m(fe),Ud(fe)),x.g=X}else ab(x);h.i.length>0&&jd(h)}else Ve[0]!="stop"&&Ve[0]!="close"||Wi(h,7);else h.I==3&&(Ve[0]=="stop"||Ve[0]=="close"?Ve[0]=="stop"?Wi(h,7):km(h):Ve[0]!="noop"&&h.l&&h.l.qa(Ve),h.A=0)}}Ql(4)}catch{}}var $k=class{constructor(s,d){this.g=s,this.map=d}};function Nx(s){this.l=s||10,o.PerformanceNavigationTiming?(s=o.performance.getEntriesByType("navigation"),s=s.length>0&&(s[0].nextHopProtocol=="hq"||s[0].nextHopProtocol=="h2")):s=!!(o.chrome&&o.chrome.loadTimes&&o.chrome.loadTimes()&&o.chrome.loadTimes().wasFetchedViaSpdy),this.j=s?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function Mx(s){return s.h?!0:s.g?s.g.size>=s.j:!1}function Ox(s){return s.h?1:s.g?s.g.size:0}function Lm(s,d){return s.h?s.h==d:s.g?s.g.has(d):!1}function Tm(s,d){s.g?s.g.add(d):s.h=d}function Vx(s,d){s.h&&s.h==d?s.h=null:s.g&&s.g.has(d)&&s.g.delete(d)}Nx.prototype.cancel=function(){if(this.i=Bx(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let s of this.g.values())s.cancel();this.g.clear()}};function Bx(s){if(s.h!=null)return s.i.concat(s.h.G);if(s.g!=null&&s.g.size!==0){let d=s.i;for(let h of s.g.values())d=d.concat(h.G);return d}return y(s.i)}var Ux=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function e2(s,d){if(s){s=s.split("&");for(let h=0;h<s.length;h++){let x=s[h].indexOf("="),P,N=null;x>=0?(P=s[h].substring(0,x),N=s[h].substring(x+1)):P=s[h],d(P,N?decodeURIComponent(N.replace(/\+/g," ")):"")}}}function Or(s){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let d;s instanceof Or?(this.l=s.l,$l(this,s.j),this.o=s.o,this.g=s.g,eu(this,s.u),this.h=s.h,Em(this,jx(s.i)),this.m=s.m):s&&(d=String(s).match(Ux))?(this.l=!1,$l(this,d[1]||"",!0),this.o=tu(d[2]||""),this.g=tu(d[3]||"",!0),eu(this,d[4]),this.h=tu(d[5]||"",!0),Em(this,d[6]||"",!0),this.m=tu(d[7]||"")):(this.l=!1,this.i=new nu(null,this.l))}Or.prototype.toString=function(){let s=[];var d=this.j;d&&s.push(au(d,Fx,!0),":");var h=this.g;return(h||d=="file")&&(s.push("//"),(d=this.o)&&s.push(au(d,Fx,!0),"@"),s.push(Zl(h).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),h=this.u,h!=null&&s.push(":",String(h))),(h=this.h)&&(this.g&&h.charAt(0)!="/"&&s.push("/"),s.push(au(h,h.charAt(0)=="/"?n2:a2,!0))),(h=this.i.toString())&&s.push("?",h),(h=this.m)&&s.push("#",au(h,i2)),s.join("")},Or.prototype.resolve=function(s){let d=bn(this),h=!!s.j;h?$l(d,s.j):h=!!s.o,h?d.o=s.o:h=!!s.g,h?d.g=s.g:h=s.u!=null;var x=s.h;if(h)eu(d,s.u);else if(h=!!s.h){if(x.charAt(0)!="/")if(this.g&&!this.h)x="/"+x;else{var P=d.h.lastIndexOf("/");P!=-1&&(x=d.h.slice(0,P+1)+x)}if(P=x,P==".."||P==".")x="";else if(P.indexOf("./")!=-1||P.indexOf("/.")!=-1){x=P.lastIndexOf("/",0)==0,P=P.split("/");let N=[];for(let X=0;X<P.length;){let fe=P[X++];fe=="."?x&&X==P.length&&N.push(""):fe==".."?((N.length>1||N.length==1&&N[0]!="")&&N.pop(),x&&X==P.length&&N.push("")):(N.push(fe),x=!0)}x=N.join("/")}else x=P}return h?d.h=x:h=s.i.toString()!=="",h?Em(d,jx(s.i)):h=!!s.m,h&&(d.m=s.m),d};function bn(s){return new Or(s)}function $l(s,d,h){s.j=h?tu(d,!0):d,s.j&&(s.j=s.j.replace(/:$/,""))}function eu(s,d){if(d){if(d=Number(d),isNaN(d)||d<0)throw Error("Bad port number "+d);s.u=d}else s.u=null}function Em(s,d,h){d instanceof nu?(s.i=d,o2(s.i,s.l)):(h||(d=au(d,r2)),s.i=new nu(d,s.l))}function qe(s,d,h){s.i.set(d,h)}function Fd(s){return qe(s,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),s}function tu(s,d){return s?d?decodeURI(s.replace(/%25/g,"%2525")):decodeURIComponent(s):""}function au(s,d,h){return typeof s=="string"?(s=encodeURI(s).replace(d,t2),h&&(s=s.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),s):null}function t2(s){return s=s.charCodeAt(0),"%"+(s>>4&15).toString(16)+(s&15).toString(16)}var Fx=/[#\/\?@]/g,a2=/[#\?:]/g,n2=/[#\?]/g,r2=/[#\?@]/g,i2=/#/g;function nu(s,d){this.h=this.g=null,this.i=s||null,this.j=!!d}function Ki(s){s.g||(s.g=new Map,s.h=0,s.i&&e2(s.i,function(d,h){s.add(decodeURIComponent(d.replace(/\+/g," ")),h)}))}t=nu.prototype,t.add=function(s,d){Ki(this),this.i=null,s=as(this,s);let h=this.g.get(s);return h||this.g.set(s,h=[]),h.push(d),this.h+=1,this};function zx(s,d){Ki(s),d=as(s,d),s.g.has(d)&&(s.i=null,s.h-=s.g.get(d).length,s.g.delete(d))}function qx(s,d){return Ki(s),d=as(s,d),s.g.has(d)}t.forEach=function(s,d){Ki(this),this.g.forEach(function(h,x){h.forEach(function(P){s.call(d,P,x,this)},this)},this)};function Hx(s,d){Ki(s);let h=[];if(typeof d=="string")qx(s,d)&&(h=h.concat(s.g.get(as(s,d))));else for(s=Array.from(s.g.values()),d=0;d<s.length;d++)h=h.concat(s[d]);return h}t.set=function(s,d){return Ki(this),this.i=null,s=as(this,s),qx(this,s)&&(this.h-=this.g.get(s).length),this.g.set(s,[d]),this.h+=1,this},t.get=function(s,d){return s?(s=Hx(this,s),s.length>0?String(s[0]):d):d};function Gx(s,d,h){zx(s,d),h.length>0&&(s.i=null,s.g.set(as(s,d),y(h)),s.h+=h.length)}t.toString=function(){if(this.i)return this.i;if(!this.g)return"";let s=[],d=Array.from(this.g.keys());for(let x=0;x<d.length;x++){var h=d[x];let P=Zl(h);h=Hx(this,h);for(let N=0;N<h.length;N++){let X=P;h[N]!==""&&(X+="="+Zl(h[N])),s.push(X)}}return this.i=s.join("&")};function jx(s){let d=new nu;return d.i=s.i,s.g&&(d.g=new Map(s.g),d.h=s.h),d}function as(s,d){return d=String(d),s.j&&(d=d.toLowerCase()),d}function o2(s,d){d&&!s.j&&(Ki(s),s.i=null,s.g.forEach(function(h,x){let P=x.toLowerCase();x!=P&&(zx(this,x),Gx(this,P,h))},s)),s.j=d}function s2(s,d){let h=new Yl;if(o.Image){let x=new Image;x.onload=f(Vr,h,"TestLoadImage: loaded",!0,d,x),x.onerror=f(Vr,h,"TestLoadImage: error",!1,d,x),x.onabort=f(Vr,h,"TestLoadImage: abort",!1,d,x),x.ontimeout=f(Vr,h,"TestLoadImage: timeout",!1,d,x),o.setTimeout(function(){x.ontimeout&&x.ontimeout()},1e4),x.src=s}else d(!1)}function l2(s,d){let h=new Yl,x=new AbortController,P=setTimeout(()=>{x.abort(),Vr(h,"TestPingServer: timeout",!1,d)},1e4);fetch(s,{signal:x.signal}).then(N=>{clearTimeout(P),N.ok?Vr(h,"TestPingServer: ok",!0,d):Vr(h,"TestPingServer: server error",!1,d)}).catch(()=>{clearTimeout(P),Vr(h,"TestPingServer: error",!1,d)})}function Vr(s,d,h,x,P){try{P&&(P.onload=null,P.onerror=null,P.onabort=null,P.ontimeout=null),x(h)}catch{}}function u2(){this.g=new jk}function zd(s){this.i=s.Sb||null,this.h=s.ab||!1}p(zd,bx),zd.prototype.g=function(){return new qd(this.i,this.h)};function qd(s,d){kt.call(this),this.H=s,this.o=d,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}p(qd,kt),t=qd.prototype,t.open=function(s,d){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=s,this.D=d,this.readyState=1,iu(this)},t.send=function(s){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let d={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};s&&(d.body=s),(this.H||o).fetch(new Request(this.D,d)).then(this.Pa.bind(this),this.ga.bind(this))},t.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,ru(this)),this.readyState=0},t.Pa=function(s){if(this.g&&(this.l=s,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=s.headers,this.readyState=2,iu(this)),this.g&&(this.readyState=3,iu(this),this.g)))if(this.responseType==="arraybuffer")s.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof o.ReadableStream<"u"&&"body"in s){if(this.j=s.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;Kx(this)}else s.text().then(this.Oa.bind(this),this.ga.bind(this))};function Kx(s){s.j.read().then(s.Ma.bind(s)).catch(s.ga.bind(s))}t.Ma=function(s){if(this.g){if(this.o&&s.value)this.response.push(s.value);else if(!this.o){var d=s.value?s.value:new Uint8Array(0);(d=this.B.decode(d,{stream:!s.done}))&&(this.response=this.responseText+=d)}s.done?ru(this):iu(this),this.readyState==3&&Kx(this)}},t.Oa=function(s){this.g&&(this.response=this.responseText=s,ru(this))},t.Na=function(s){this.g&&(this.response=s,ru(this))},t.ga=function(){this.g&&ru(this)};function ru(s){s.readyState=4,s.l=null,s.j=null,s.B=null,iu(s)}t.setRequestHeader=function(s,d){this.A.append(s,d)},t.getResponseHeader=function(s){return this.h&&this.h.get(s.toLowerCase())||""},t.getAllResponseHeaders=function(){if(!this.h)return"";let s=[],d=this.h.entries();for(var h=d.next();!h.done;)h=h.value,s.push(h[0]+": "+h[1]),h=d.next();return s.join(`\r
`)};function iu(s){s.onreadystatechange&&s.onreadystatechange.call(s)}Object.defineProperty(qd.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(s){this.m=s?"include":"same-origin"}});function Wx(s){let d="";return Re(s,function(h,x){d+=x,d+=":",d+=h,d+=`\r
`}),d}function Am(s,d,h){e:{for(x in h){var x=!1;break e}x=!0}x||(h=Wx(h),typeof s=="string"?h!=null&&Zl(h):qe(s,d,h))}function et(s){kt.call(this),this.headers=new Map,this.L=s||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}p(et,kt);var c2=/^https?$/i,d2=["POST","PUT"];t=et.prototype,t.Fa=function(s){this.H=s},t.ea=function(s,d,h,x){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+s);d=d?d.toUpperCase():"GET",this.D=s,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Ex.g(),this.g.onreadystatechange=m(c(this.Ca,this));try{this.B=!0,this.g.open(d,String(s),!0),this.B=!1}catch(N){Qx(this,N);return}if(s=h||"",h=new Map(this.headers),x)if(Object.getPrototypeOf(x)===Object.prototype)for(var P in x)h.set(P,x[P]);else if(typeof x.keys=="function"&&typeof x.get=="function")for(let N of x.keys())h.set(N,x.get(N));else throw Error("Unknown input type for opt_headers: "+String(x));x=Array.from(h.keys()).find(N=>N.toLowerCase()=="content-type"),P=o.FormData&&s instanceof o.FormData,!(Array.prototype.indexOf.call(d2,d,void 0)>=0)||x||P||h.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[N,X]of h)this.g.setRequestHeader(N,X);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(s),this.v=!1}catch(N){Qx(this,N)}};function Qx(s,d){s.h=!1,s.g&&(s.j=!0,s.g.abort(),s.j=!1),s.l=d,s.o=5,Xx(s),Hd(s)}function Xx(s){s.A||(s.A=!0,zt(s,"complete"),zt(s,"error"))}t.abort=function(s){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=s||7,zt(this,"complete"),zt(this,"abort"),Hd(this))},t.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Hd(this,!0)),et.Z.N.call(this)},t.Ca=function(){this.u||(this.B||this.v||this.j?Yx(this):this.Xa())},t.Xa=function(){Yx(this)};function Yx(s){if(s.h&&typeof i<"u"){if(s.v&&Br(s)==4)setTimeout(s.Ca.bind(s),0);else if(zt(s,"readystatechange"),Br(s)==4){s.h=!1;try{let N=s.ca();e:switch(N){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var d=!0;break e;default:d=!1}var h;if(!(h=d)){var x;if(x=N===0){let X=String(s.D).match(Ux)[1]||null;!X&&o.self&&o.self.location&&(X=o.self.location.protocol.slice(0,-1)),x=!c2.test(X?X.toLowerCase():"")}h=x}if(h)zt(s,"complete"),zt(s,"success");else{s.o=6;try{var P=Br(s)>2?s.g.statusText:""}catch{P=""}s.l=P+" ["+s.ca()+"]",Xx(s)}}finally{Hd(s)}}}}function Hd(s,d){if(s.g){s.m&&(clearTimeout(s.m),s.m=null);let h=s.g;s.g=null,d||zt(s,"ready");try{h.onreadystatechange=null}catch{}}}t.isActive=function(){return!!this.g};function Br(s){return s.g?s.g.readyState:0}t.ca=function(){try{return Br(this)>2?this.g.status:-1}catch{return-1}},t.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},t.La=function(s){if(this.g){var d=this.g.responseText;return s&&d.indexOf(s)==0&&(d=d.substring(s.length)),Gk(d)}};function Zx(s){try{if(!s.g)return null;if("response"in s.g)return s.g.response;switch(s.F){case"":case"text":return s.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in s.g)return s.g.mozResponseArrayBuffer}return null}catch{return null}}function f2(s){let d={};s=(s.g&&Br(s)>=2&&s.g.getAllResponseHeaders()||"").split(`\r
`);for(let x=0;x<s.length;x++){if(_(s[x]))continue;var h=Yk(s[x]);let P=h[0];if(h=h[1],typeof h!="string")continue;h=h.trim();let N=d[P]||[];d[P]=N,N.push(h)}ct(d,function(x){return x.join(", ")})}t.ya=function(){return this.o},t.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function ou(s,d,h){return h&&h.internalChannelParams&&h.internalChannelParams[s]||d}function Jx(s){this.za=0,this.i=[],this.j=new Yl,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=ou("failFast",!1,s),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=ou("baseRetryDelayMs",5e3,s),this.Za=ou("retryDelaySeedMs",1e4,s),this.Ta=ou("forwardChannelMaxRetries",2,s),this.va=ou("forwardChannelRequestTimeoutMs",2e4,s),this.ma=s&&s.xmlHttpFactory||void 0,this.Ua=s&&s.Rb||void 0,this.Aa=s&&s.useFetchStreams||!1,this.O=void 0,this.L=s&&s.supportsCrossDomainXhr||!1,this.M="",this.h=new Nx(s&&s.concurrentRequestLimit),this.Ba=new u2,this.S=s&&s.fastHandshake||!1,this.R=s&&s.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=s&&s.Pb||!1,s&&s.ua&&this.j.ua(),s&&s.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&s&&s.detectBufferingProxy||!1,this.ia=void 0,s&&s.longPollingTimeout&&s.longPollingTimeout>0&&(this.ia=s.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}t=Jx.prototype,t.ka=8,t.I=1,t.connect=function(s,d,h,x){na(0),this.W=s,this.H=d||{},h&&x!==void 0&&(this.H.OSID=h,this.H.OAID=x),this.F=this.X,this.J=sb(this,null,this.W),jd(this)};function km(s){if($x(s),s.I==3){var d=s.V++,h=bn(s.J);if(qe(h,"SID",s.M),qe(h,"RID",d),qe(h,"TYPE","terminate"),su(s,h),d=new Mr(s,s.j,d),d.M=2,d.A=Fd(bn(h)),h=!1,o.navigator&&o.navigator.sendBeacon)try{h=o.navigator.sendBeacon(d.A.toString(),"")}catch{}!h&&o.Image&&(new Image().src=d.A,h=!0),h||(d.g=lb(d.j,null),d.g.ea(d.A)),d.F=Date.now(),Ud(d)}ob(s)}function Gd(s){s.g&&(Dm(s),s.g.cancel(),s.g=null)}function $x(s){Gd(s),s.v&&(o.clearTimeout(s.v),s.v=null),Kd(s),s.h.cancel(),s.m&&(typeof s.m=="number"&&o.clearTimeout(s.m),s.m=null)}function jd(s){if(!Mx(s.h)&&!s.m){s.m=!0;var d=s.Ea;V||v(),q||(V(),q=!0),b.add(d,s),s.D=0}}function h2(s,d){return Ox(s.h)>=s.h.j-(s.m?1:0)?!1:s.m?(s.i=d.G.concat(s.i),!0):s.I==1||s.I==2||s.D>=(s.Sa?0:s.Ta)?!1:(s.m=Xl(c(s.Ea,s,d),ib(s,s.D)),s.D++,!0)}t.Ea=function(s){if(this.m)if(this.m=null,this.I==1){if(!s){this.V=Math.floor(Math.random()*1e5),s=this.V++;let P=new Mr(this,this.j,s),N=this.o;if(this.U&&(N?(N=ze(N),dt(N,this.U)):N=this.U),this.u!==null||this.R||(P.J=N,N=null),this.S)e:{for(var d=0,h=0;h<this.i.length;h++){t:{var x=this.i[h];if("__data__"in x.map&&(x=x.map.__data__,typeof x=="string")){x=x.length;break t}x=void 0}if(x===void 0)break;if(d+=x,d>4096){d=h;break e}if(d===4096||h===this.i.length-1){d=h+1;break e}}d=1e3}else d=1e3;d=tb(this,P,d),h=bn(this.J),qe(h,"RID",s),qe(h,"CVER",22),this.G&&qe(h,"X-HTTP-Session-Id",this.G),su(this,h),N&&(this.R?d="headers="+Zl(Wx(N))+"&"+d:this.u&&Am(h,this.u,N)),Tm(this.h,P),this.Ra&&qe(h,"TYPE","init"),this.S?(qe(h,"$req",d),qe(h,"SID","null"),P.U=!0,Sm(P,h,null)):Sm(P,h,d),this.I=2}}else this.I==3&&(s?eb(this,s):this.i.length==0||Mx(this.h)||eb(this))};function eb(s,d){var h;d?h=d.l:h=s.V++;let x=bn(s.J);qe(x,"SID",s.M),qe(x,"RID",h),qe(x,"AID",s.K),su(s,x),s.u&&s.o&&Am(x,s.u,s.o),h=new Mr(s,s.j,h,s.D+1),s.u===null&&(h.J=s.o),d&&(s.i=d.G.concat(s.i)),d=tb(s,h,1e3),h.H=Math.round(s.va*.5)+Math.round(s.va*.5*Math.random()),Tm(s.h,h),Sm(h,x,d)}function su(s,d){s.H&&Re(s.H,function(h,x){qe(d,x,h)}),s.l&&Re({},function(h,x){qe(d,x,h)})}function tb(s,d,h){h=Math.min(s.i.length,h);let x=s.l?c(s.l.Ka,s.l,s):null;e:{var P=s.i;let fe=-1;for(;;){let bt=["count="+h];fe==-1?h>0?(fe=P[0].g,bt.push("ofs="+fe)):fe=0:bt.push("ofs="+fe);let Ve=!0;for(let Rt=0;Rt<h;Rt++){var N=P[Rt].g;let wn=P[Rt].map;if(N-=fe,N<0)fe=Math.max(0,P[Rt].g-100),Ve=!1;else try{N="req"+N+"_"||"";try{var X=wn instanceof Map?wn:Object.entries(wn);for(let[Qi,Ur]of X){let Fr=Ur;l(Ur)&&(Fr=vm(Ur)),bt.push(N+Qi+"="+encodeURIComponent(Fr))}}catch(Qi){throw bt.push(N+"type="+encodeURIComponent("_badmap")),Qi}}catch{x&&x(wn)}}if(Ve){X=bt.join("&");break e}}X=void 0}return s=s.i.splice(0,h),d.G=s,X}function ab(s){if(!s.g&&!s.v){s.Y=1;var d=s.Da;V||v(),q||(V(),q=!0),b.add(d,s),s.A=0}}function Rm(s){return s.g||s.v||s.A>=3?!1:(s.Y++,s.v=Xl(c(s.Da,s),ib(s,s.A)),s.A++,!0)}t.Da=function(){if(this.v=null,nb(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var s=4*this.T;this.j.info("BP detection timer enabled: "+s),this.B=Xl(c(this.Wa,this),s)}},t.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,na(10),Gd(this),nb(this))};function Dm(s){s.B!=null&&(o.clearTimeout(s.B),s.B=null)}function nb(s){s.g=new Mr(s,s.j,"rpc",s.Y),s.u===null&&(s.g.J=s.o),s.g.P=0;var d=bn(s.na);qe(d,"RID","rpc"),qe(d,"SID",s.M),qe(d,"AID",s.K),qe(d,"CI",s.F?"0":"1"),!s.F&&s.ia&&qe(d,"TO",s.ia),qe(d,"TYPE","xmlhttp"),su(s,d),s.u&&s.o&&Am(d,s.u,s.o),s.O&&(s.g.H=s.O);var h=s.g;s=s.ba,h.M=1,h.A=Fd(bn(d)),h.u=null,h.R=!0,Rx(h,s)}t.Va=function(){this.C!=null&&(this.C=null,Gd(this),Rm(this),na(19))};function Kd(s){s.C!=null&&(o.clearTimeout(s.C),s.C=null)}function rb(s,d){var h=null;if(s.g==d){Kd(s),Dm(s),s.g=null;var x=2}else if(Lm(s.h,d))h=d.G,Vx(s.h,d),x=1;else return;if(s.I!=0){if(d.o)if(x==1){h=d.u?d.u.length:0,d=Date.now()-d.F;var P=s.D;x=Vd(),zt(x,new Lx(x,h)),jd(s)}else ab(s);else if(P=d.m,P==3||P==0&&d.X>0||!(x==1&&h2(s,d)||x==2&&Rm(s)))switch(h&&h.length>0&&(d=s.h,d.i=d.i.concat(h)),P){case 1:Wi(s,5);break;case 4:Wi(s,10);break;case 3:Wi(s,6);break;default:Wi(s,2)}}}function ib(s,d){let h=s.Qa+Math.floor(Math.random()*s.Za);return s.isActive()||(h*=2),h*d}function Wi(s,d){if(s.j.info("Error code "+d),d==2){var h=c(s.bb,s),x=s.Ua;let P=!x;x=new Or(x||"//www.google.com/images/cleardot.gif"),o.location&&o.location.protocol=="http"||$l(x,"https"),Fd(x),P?s2(x.toString(),h):l2(x.toString(),h)}else na(2);s.I=0,s.l&&s.l.pa(d),ob(s),$x(s)}t.bb=function(s){s?(this.j.info("Successfully pinged google.com"),na(2)):(this.j.info("Failed to ping google.com"),na(1))};function ob(s){if(s.I=0,s.ja=[],s.l){let d=Bx(s.h);(d.length!=0||s.i.length!=0)&&(E(s.ja,d),E(s.ja,s.i),s.h.i.length=0,y(s.i),s.i.length=0),s.l.oa()}}function sb(s,d,h){var x=h instanceof Or?bn(h):new Or(h);if(x.g!="")d&&(x.g=d+"."+x.g),eu(x,x.u);else{var P=o.location;x=P.protocol,d=d?d+"."+P.hostname:P.hostname,P=+P.port;let N=new Or(null);x&&$l(N,x),d&&(N.g=d),P&&eu(N,P),h&&(N.h=h),x=N}return h=s.G,d=s.wa,h&&d&&qe(x,h,d),qe(x,"VER",s.ka),su(s,x),x}function lb(s,d,h){if(d&&!s.L)throw Error("Can't create secondary domain capable XhrIo object.");return d=s.Aa&&!s.ma?new et(new zd({ab:h})):new et(s.ma),d.Fa(s.L),d}t.isActive=function(){return!!this.l&&this.l.isActive(this)};function ub(){}t=ub.prototype,t.ra=function(){},t.qa=function(){},t.pa=function(){},t.oa=function(){},t.isActive=function(){return!0},t.Ka=function(){};function Wd(){}Wd.prototype.g=function(s,d){return new wa(s,d)};function wa(s,d){kt.call(this),this.g=new Jx(d),this.l=s,this.h=d&&d.messageUrlParams||null,s=d&&d.messageHeaders||null,d&&d.clientProtocolHeaderRequired&&(s?s["X-Client-Protocol"]="webchannel":s={"X-Client-Protocol":"webchannel"}),this.g.o=s,s=d&&d.initMessageHeaders||null,d&&d.messageContentType&&(s?s["X-WebChannel-Content-Type"]=d.messageContentType:s={"X-WebChannel-Content-Type":d.messageContentType}),d&&d.sa&&(s?s["X-WebChannel-Client-Profile"]=d.sa:s={"X-WebChannel-Client-Profile":d.sa}),this.g.U=s,(s=d&&d.Qb)&&!_(s)&&(this.g.u=s),this.A=d&&d.supportsCrossDomainXhr||!1,this.v=d&&d.sendRawJson||!1,(d=d&&d.httpSessionIdParam)&&!_(d)&&(this.g.G=d,s=this.h,s!==null&&d in s&&(s=this.h,d in s&&delete s[d])),this.j=new ns(this)}p(wa,kt),wa.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},wa.prototype.close=function(){km(this.g)},wa.prototype.o=function(s){var d=this.g;if(typeof s=="string"){var h={};h.__data__=s,s=h}else this.v&&(h={},h.__data__=vm(s),s=h);d.i.push(new $k(d.Ya++,s)),d.I==3&&jd(d)},wa.prototype.N=function(){this.g.l=null,delete this.j,km(this.g),delete this.g,wa.Z.N.call(this)};function cb(s){Im.call(this),s.__headers__&&(this.headers=s.__headers__,this.statusCode=s.__status__,delete s.__headers__,delete s.__status__);var d=s.__sm__;if(d){e:{for(let h in d){s=h;break e}s=void 0}(this.i=s)&&(s=this.i,d=d!==null&&s in d?d[s]:void 0),this.data=d}else this.data=s}p(cb,Im);function db(){xm.call(this),this.status=1}p(db,xm);function ns(s){this.g=s}p(ns,ub),ns.prototype.ra=function(){zt(this.g,"a")},ns.prototype.qa=function(s){zt(this.g,new cb(s))},ns.prototype.pa=function(s){zt(this.g,new db)},ns.prototype.oa=function(){zt(this.g,"b")},Wd.prototype.createWebChannel=Wd.prototype.g,wa.prototype.send=wa.prototype.o,wa.prototype.open=wa.prototype.m,wa.prototype.close=wa.prototype.close,_I=gr.createWebChannelTransport=function(){return new Wd},SI=gr.getStatEventTarget=function(){return Vd()},wI=gr.Event=Gi,sp=gr.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Bd.NO_ERROR=0,Bd.TIMEOUT=8,Bd.HTTP_ERROR=6,Lc=gr.ErrorCode=Bd,Tx.COMPLETE="complete",bI=gr.EventType=Tx,wx.EventType=Wl,Wl.OPEN="a",Wl.CLOSE="b",Wl.ERROR="c",Wl.MESSAGE="d",kt.prototype.listen=kt.prototype.J,rl=gr.WebChannel=wx,qM=gr.FetchXmlHttpFactory=zd,et.prototype.listenOnce=et.prototype.K,et.prototype.getLastError=et.prototype.Ha,et.prototype.getLastErrorCode=et.prototype.ya,et.prototype.getStatus=et.prototype.ca,et.prototype.getResponseJson=et.prototype.La,et.prototype.getResponseText=et.prototype.la,et.prototype.send=et.prototype.ea,et.prototype.setWithCredentials=et.prototype.Fa,xI=gr.XhrIo=et}).apply(typeof op<"u"?op:typeof self<"u"?self:typeof window<"u"?window:{});var mT="@firebase/firestore",gT="4.9.2";/**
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
 */var Jt=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Jt.UNAUTHENTICATED=new Jt(null),Jt.GOOGLE_CREDENTIALS=new Jt("google-credentials-uid"),Jt.FIRST_PARTY=new Jt("first-party-uid"),Jt.MOCK_USER=new Jt("mock-user");/**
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
 */var Al="12.3.0";/**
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
 */var ko=new gi("@firebase/firestore");function il(){return ko.logLevel}function J(t,...e){if(ko.logLevel<=me.DEBUG){let a=e.map(h1);ko.debug(`Firestore (${Al}): ${t}`,...a)}}function vr(t,...e){if(ko.logLevel<=me.ERROR){let a=e.map(h1);ko.error(`Firestore (${Al}): ${t}`,...a)}}function Nc(t,...e){if(ko.logLevel<=me.WARN){let a=e.map(h1);ko.warn(`Firestore (${Al}): ${t}`,...a)}}function h1(t){if(typeof t=="string")return t;try{/**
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
 */function ee(t,e,a){let n="Unexpected state";typeof e=="string"?n=e:a=e,nE(t,n,a)}function nE(t,e,a){let n=`FIRESTORE (${Al}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;if(a!==void 0)try{n+=" CONTEXT: "+JSON.stringify(a)}catch{n+=" CONTEXT: "+a}throw vr(n),new Error(n)}function _e(t,e,a,n){let r="Unexpected state";typeof a=="string"?r=a:n=a,t||nE(e,r,n)}function ue(t,e){return t}/**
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
 */var F={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},Y=class extends Pa{constructor(e,a){super(e,a),this.code=e,this.message=a,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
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
 */var rn=class{constructor(){this.promise=new Promise(((e,a)=>{this.resolve=e,this.reject=a}))}};/**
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
 */var AI=class{constructor(e,a){this.user=a,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},kI=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,a){e.enqueueRetryable((()=>a(Jt.UNAUTHENTICATED)))}shutdown(){}};var RI=class{constructor(e){this.t=e,this.currentUser=Jt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,a){_e(this.o===void 0,42304);let n=this.i,r=u=>this.i!==n?(n=this.i,a(u)):Promise.resolve(),i=new rn;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new rn,e.enqueueRetryable((()=>r(this.currentUser)))};let o=()=>{let u=i;e.enqueueRetryable((async()=>{await u.promise,await r(this.currentUser)}))},l=u=>{J("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit((u=>l(u))),setTimeout((()=>{if(!this.auth){let u=this.t.getImmediate({optional:!0});u?l(u):(J("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new rn)}}),0),o()}getToken(){let e=this.i,a=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(a).then((n=>this.i!==e?(J("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(_e(typeof n.accessToken=="string",31837,{l:n}),new AI(n.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return _e(e===null||typeof e=="string",2055,{h:e}),new Jt(e)}},DI=class{constructor(e,a,n){this.P=e,this.T=a,this.I=n,this.type="FirstParty",this.user=Jt.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},PI=class{constructor(e,a,n){this.P=e,this.T=a,this.I=n}getToken(){return Promise.resolve(new DI(this.P,this.T,this.I))}start(e,a){e.enqueueRetryable((()=>a(Jt.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},pp=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},NI=class{constructor(e,a){this.V=a,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Na(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,a){_e(this.o===void 0,3512);let n=i=>{i.error!=null&&J("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);let o=i.token!==this.m;return this.m=i.token,J("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?a(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable((()=>n(i)))};let r=i=>{J("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((i=>r(i))),setTimeout((()=>{if(!this.appCheck){let i=this.V.getImmediate({optional:!0});i?r(i):J("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new pp(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((a=>a?(_e(typeof a.token=="string",44558,{tokenResult:a}),this.m=a.token,new pp(a.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};/**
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
 */function HM(t){let e=typeof self<"u"&&(self.crypto||self.msCrypto),a=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(a);else for(let n=0;n<t;n++)a[n]=Math.floor(256*Math.random());return a}/**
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
 */var Mc=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",a=62*Math.floor(4.129032258064516),n="";for(;n.length<20;){let r=HM(40);for(let i=0;i<r.length;++i)n.length<20&&r[i]<a&&(n+=e.charAt(r[i]%62))}return n}};function Ie(t,e){return t<e?-1:t>e?1:0}function MI(t,e){let a=Math.min(t.length,e.length);for(let n=0;n<a;n++){let r=t.charAt(n),i=e.charAt(n);if(r!==i)return CI(r)===CI(i)?Ie(r,i):CI(r)?1:-1}return Ie(t.length,e.length)}var GM=55296,jM=57343;function CI(t){let e=t.charCodeAt(0);return e>=GM&&e<=jM}function fl(t,e,a){return t.length===e.length&&t.every(((n,r)=>a(n,e[r])))}/**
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
 */var yT="__name__",mp=class t{constructor(e,a,n){a===void 0?a=0:a>e.length&&ee(637,{offset:a,range:e.length}),n===void 0?n=e.length-a:n>e.length-a&&ee(1746,{length:n,range:e.length-a}),this.segments=e,this.offset=a,this.len=n}get length(){return this.len}isEqual(e){return t.comparator(this,e)===0}child(e){let a=this.segments.slice(this.offset,this.limit());return e instanceof t?e.forEach((n=>{a.push(n)})):a.push(e),this.construct(a)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let a=0;a<this.length;a++)if(this.get(a)!==e.get(a))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let a=0;a<this.length;a++)if(this.get(a)!==e.get(a))return!1;return!0}forEach(e){for(let a=this.offset,n=this.limit();a<n;a++)e(this.segments[a])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,a){let n=Math.min(e.length,a.length);for(let r=0;r<n;r++){let i=t.compareSegments(e.get(r),a.get(r));if(i!==0)return i}return Ie(e.length,a.length)}static compareSegments(e,a){let n=t.isNumericId(e),r=t.isNumericId(a);return n&&!r?-1:!n&&r?1:n&&r?t.extractNumericId(e).compare(t.extractNumericId(a)):MI(e,a)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return mr.fromString(e.substring(4,e.length-2))}},We=class t extends mp{construct(e,a,n){return new t(e,a,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let a=[];for(let n of e){if(n.indexOf("//")>=0)throw new Y(F.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);a.push(...n.split("/").filter((r=>r.length>0)))}return new t(a)}static emptyPath(){return new t([])}},KM=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Ma=class t extends mp{construct(e,a,n){return new t(e,a,n)}static isValidIdentifier(e){return KM.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),t.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===yT}static keyField(){return new t([yT])}static fromServerFormat(e){let a=[],n="",r=0,i=()=>{if(n.length===0)throw new Y(F.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);a.push(n),n=""},o=!1;for(;r<e.length;){let l=e[r];if(l==="\\"){if(r+1===e.length)throw new Y(F.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[r+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new Y(F.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=u,r+=2}else l==="`"?(o=!o,r++):l!=="."||o?(n+=l,r++):(i(),r++)}if(i(),o)throw new Y(F.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new t(a)}static emptyPath(){return new t([])}};/**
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
 */var te=class t{constructor(e){this.path=e}static fromPath(e){return new t(We.fromString(e))}static fromName(e){return new t(We.fromString(e).popFirst(5))}static empty(){return new t(We.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&We.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,a){return We.comparator(e.path,a.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new t(new We(e.slice()))}};/**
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
 */function rE(t,e,a){if(!a)throw new Y(F.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function WM(t,e,a,n){if(e===!0&&n===!0)throw new Y(F.INVALID_ARGUMENT,`${t} and ${a} cannot be used together.`)}function vT(t){if(!te.isDocumentKey(t))throw new Y(F.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function IT(t){if(te.isDocumentKey(t))throw new Y(F.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function iE(t){return typeof t=="object"&&t!==null&&(Object.getPrototypeOf(t)===Object.prototype||Object.getPrototypeOf(t)===null)}function p1(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{let e=(function(n){return n.constructor?n.constructor.name:null})(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":ee(12329,{type:typeof t})}function Pn(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new Y(F.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let a=p1(t);throw new Y(F.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${a}`)}}return t}/**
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
 */function It(t,e){let a={typeString:t};return e&&(a.value=e),a}function Zc(t,e){if(!iE(t))throw new Y(F.INVALID_ARGUMENT,"JSON must be an object");let a;for(let n in e)if(e[n]){let r=e[n].typeString,i="value"in e[n]?{value:e[n].value}:void 0;if(!(n in t)){a=`JSON missing required field: '${n}'`;break}let o=t[n];if(r&&typeof o!==r){a=`JSON field '${n}' must be a ${r}.`;break}if(i!==void 0&&o!==i.value){a=`Expected '${n}' field to equal '${i.value}'`;break}}if(a)throw new Y(F.INVALID_ARGUMENT,a);return!0}/**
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
 */var xT=-62135596800,bT=1e6,xt=class t{static now(){return t.fromMillis(Date.now())}static fromDate(e){return t.fromMillis(e.getTime())}static fromMillis(e){let a=Math.floor(e/1e3),n=Math.floor((e-1e3*a)*bT);return new t(a,n)}constructor(e,a){if(this.seconds=e,this.nanoseconds=a,a<0)throw new Y(F.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+a);if(a>=1e9)throw new Y(F.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+a);if(e<xT)throw new Y(F.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new Y(F.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/bT}_compareTo(e){return this.seconds===e.seconds?Ie(this.nanoseconds,e.nanoseconds):Ie(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:t._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Zc(e,t._jsonSchema))return new t(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-xT;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};xt._jsonSchemaVersion="firestore/timestamp/1.0",xt._jsonSchema={type:It("string",xt._jsonSchemaVersion),seconds:It("number"),nanoseconds:It("number")};/**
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
 */var le=class t{static fromTimestamp(e){return new t(e)}static min(){return new t(new xt(0,0))}static max(){return new t(new xt(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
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
 */var Oc=-1,OI=class{constructor(e,a,n,r){this.indexId=e,this.collectionGroup=a,this.fields=n,this.indexState=r}};OI.UNKNOWN_ID=-1;function QM(t,e){let a=t.toTimestamp().seconds,n=t.toTimestamp().nanoseconds+1,r=le.fromTimestamp(n===1e9?new xt(a+1,0):new xt(a,n));return new Ro(r,te.empty(),e)}function XM(t){return new Ro(t.readTime,t.key,Oc)}var Ro=class t{constructor(e,a,n){this.readTime=e,this.documentKey=a,this.largestBatchId=n}static min(){return new t(le.min(),te.empty(),Oc)}static max(){return new t(le.max(),te.empty(),Oc)}};function YM(t,e){let a=t.readTime.compareTo(e.readTime);return a!==0?a:(a=te.comparator(t.documentKey,e.documentKey),a!==0?a:Ie(t.largestBatchId,e.largestBatchId))}/**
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
 */var ZM="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",VI=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};/**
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
 */async function kl(t){if(t.code!==F.FAILED_PRECONDITION||t.message!==ZM)throw t;J("LocalStore","Unexpectedly lost primary lease")}/**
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
 */var H=class t{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((a=>{this.isDone=!0,this.result=a,this.nextCallback&&this.nextCallback(a)}),(a=>{this.isDone=!0,this.error=a,this.catchCallback&&this.catchCallback(a)}))}catch(e){return this.next(void 0,e)}next(e,a){return this.callbackAttached&&ee(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(a,this.error):this.wrapSuccess(e,this.result):new t(((n,r)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(n,r)},this.catchCallback=i=>{this.wrapFailure(a,i).next(n,r)}}))}toPromise(){return new Promise(((e,a)=>{this.next(e,a)}))}wrapUserFunction(e){try{let a=e();return a instanceof t?a:t.resolve(a)}catch(a){return t.reject(a)}}wrapSuccess(e,a){return e?this.wrapUserFunction((()=>e(a))):t.resolve(a)}wrapFailure(e,a){return e?this.wrapUserFunction((()=>e(a))):t.reject(a)}static resolve(e){return new t(((a,n)=>{a(e)}))}static reject(e){return new t(((a,n)=>{n(e)}))}static waitFor(e){return new t(((a,n)=>{let r=0,i=0,o=!1;e.forEach((l=>{++r,l.next((()=>{++i,o&&i===r&&a()}),(u=>n(u)))})),o=!0,i===r&&a()}))}static or(e){let a=t.resolve(!1);for(let n of e)a=a.next((r=>r?t.resolve(r):n()));return a}static forEach(e,a){let n=[];return e.forEach(((r,i)=>{n.push(a.call(this,r,i))})),this.waitFor(n)}static mapArray(e,a){return new t(((n,r)=>{let i=e.length,o=new Array(i),l=0;for(let u=0;u<i;u++){let c=u;a(e[c]).next((f=>{o[c]=f,++l,l===i&&n(o)}),(f=>r(f)))}}))}static doWhile(e,a){return new t(((n,r)=>{let i=()=>{e()===!0?a().next((()=>{i()}),r):n()};i()}))}};/**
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
 */function JM(t){let e=t.match(/Android ([\d.]+)/i),a=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(a)}function Rl(t){return t.name==="IndexedDbTransactionError"}/**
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
 */var hl=class{constructor(e,a){this.previousValue=e,a&&(a.sequenceNumberHandler=n=>this.ae(n),this.ue=n=>a.writeSequenceNumber(n))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ue&&this.ue(e),e}};hl.ce=-1;/**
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
 */var m1=-1;function Jc(t){return t==null}function Vc(t){return t===0&&1/t==-1/0}function $M(t){return typeof t=="number"&&Number.isInteger(t)&&!Vc(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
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
 */var oE="";function eO(t){let e="";for(let a=0;a<t.length;a++)e.length>0&&(e=wT(e)),e=tO(t.get(a),e);return wT(e)}function tO(t,e){let a=e,n=t.length;for(let r=0;r<n;r++){let i=t.charAt(r);switch(i){case"\0":a+="";break;case oE:a+="";break;default:a+=i}}return a}function wT(t){return t+oE+""}/**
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
 */var aO="remoteDocuments",sE="owner";var lE="mutationQueues";var uE="mutations";/**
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
 */var cE="documentMutations",nO="remoteDocumentsV14";var dE="remoteDocumentGlobal";var fE="targets";var hE="targetDocuments";var pE="targetGlobal",mE="collectionParents";var gE="clientMetadata";var yE="bundles";var vE="namedQueries";var rO="indexConfiguration";var iO="indexState";var oO="indexEntries";var IE="documentOverlays";var sO="globals";var lO=[lE,uE,cE,aO,fE,sE,pE,hE,gE,dE,mE,yE,vE],rB=[...lO,IE],uO=[lE,uE,cE,nO,fE,sE,pE,hE,gE,dE,mE,yE,vE,IE],cO=uO,dO=[...cO,rO,iO,oO];var iB=[...dO,sO];/**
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
 */function ST(t){let e=0;for(let a in t)Object.prototype.hasOwnProperty.call(t,a)&&e++;return e}function ki(t,e){for(let a in t)Object.prototype.hasOwnProperty.call(t,a)&&e(a,t[a])}function xE(t){for(let e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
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
 */var nt=class t{constructor(e,a){this.comparator=e,this.root=a||Nn.EMPTY}insert(e,a){return new t(this.comparator,this.root.insert(e,a,this.comparator).copy(null,null,Nn.BLACK,null,null))}remove(e){return new t(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Nn.BLACK,null,null))}get(e){let a=this.root;for(;!a.isEmpty();){let n=this.comparator(e,a.key);if(n===0)return a.value;n<0?a=a.left:n>0&&(a=a.right)}return null}indexOf(e){let a=0,n=this.root;for(;!n.isEmpty();){let r=this.comparator(e,n.key);if(r===0)return a+n.left.size;r<0?n=n.left:(a+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((a,n)=>(e(a,n),!1)))}toString(){let e=[];return this.inorderTraversal(((a,n)=>(e.push(`${a}:${n}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new ul(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new ul(this.root,e,this.comparator,!1)}getReverseIterator(){return new ul(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new ul(this.root,e,this.comparator,!0)}},ul=class{constructor(e,a,n,r){this.isReverse=r,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=a?n(e.key,a):1,a&&r&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),a={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return a}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Nn=class t{constructor(e,a,n,r,i){this.key=e,this.value=a,this.color=n??t.RED,this.left=r??t.EMPTY,this.right=i??t.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,a,n,r,i){return new t(e??this.key,a??this.value,n??this.color,r??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,a,n){let r=this,i=n(e,r.key);return r=i<0?r.copy(null,null,null,r.left.insert(e,a,n),null):i===0?r.copy(null,a,null,null,null):r.copy(null,null,null,null,r.right.insert(e,a,n)),r.fixUp()}removeMin(){if(this.left.isEmpty())return t.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,a){let n,r=this;if(a(e,r.key)<0)r.left.isEmpty()||r.left.isRed()||r.left.left.isRed()||(r=r.moveRedLeft()),r=r.copy(null,null,null,r.left.remove(e,a),null);else{if(r.left.isRed()&&(r=r.rotateRight()),r.right.isEmpty()||r.right.isRed()||r.right.left.isRed()||(r=r.moveRedRight()),a(e,r.key)===0){if(r.right.isEmpty())return t.EMPTY;n=r.right.min(),r=r.copy(n.key,n.value,null,null,r.right.removeMin())}r=r.copy(null,null,null,null,r.right.remove(e,a))}return r.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,t.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,t.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),a=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,a)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ee(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ee(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw ee(27949);return e+(this.isRed()?0:1)}};Nn.EMPTY=null,Nn.RED=!0,Nn.BLACK=!1;Nn.EMPTY=new class{constructor(){this.size=0}get key(){throw ee(57766)}get value(){throw ee(16141)}get color(){throw ee(16727)}get left(){throw ee(29726)}get right(){throw ee(36894)}copy(e,a,n,r,i){return this}insert(e,a,n){return new Nn(e,a)}remove(e,a){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */var Mt=class t{constructor(e){this.comparator=e,this.data=new nt(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((a,n)=>(e(a),!1)))}forEachInRange(e,a){let n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){let r=n.getNext();if(this.comparator(r.key,e[1])>=0)return;a(r.key)}}forEachWhile(e,a){let n;for(n=a!==void 0?this.data.getIteratorFrom(a):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){let a=this.data.getIteratorFrom(e);return a.hasNext()?a.getNext().key:null}getIterator(){return new gp(this.data.getIterator())}getIteratorFrom(e){return new gp(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let a=this;return a.size<e.size&&(a=e,e=this),e.forEach((n=>{a=a.add(n)})),a}isEqual(e){if(!(e instanceof t)||this.size!==e.size)return!1;let a=this.data.getIterator(),n=e.data.getIterator();for(;a.hasNext();){let r=a.getNext().key,i=n.getNext().key;if(this.comparator(r,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((a=>{e.push(a)})),e}toString(){let e=[];return this.forEach((a=>e.push(a))),"SortedSet("+e.toString()+")"}copy(e){let a=new t(this.comparator);return a.data=e,a}},gp=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};/**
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
 */var nn=class t{constructor(e){this.fields=e,e.sort(Ma.comparator)}static empty(){return new t([])}unionWith(e){let a=new Mt(Ma.comparator);for(let n of this.fields)a=a.add(n);for(let n of e)a=a.add(n);return new t(a.toArray())}covers(e){for(let a of this.fields)if(a.isPrefixOf(e))return!0;return!1}isEqual(e){return fl(this.fields,e.fields,((a,n)=>a.isEqual(n)))}};/**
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
 */var yp=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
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
 */var $t=class t{constructor(e){this.binaryString=e}static fromBase64String(e){let a=(function(r){try{return atob(r)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new yp("Invalid base64 string: "+i):i}})(e);return new t(a)}static fromUint8Array(e){let a=(function(r){let i="";for(let o=0;o<r.length;++o)i+=String.fromCharCode(r[o]);return i})(e);return new t(a)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(a){return btoa(a)})(this.binaryString)}toUint8Array(){return(function(a){let n=new Uint8Array(a.length);for(let r=0;r<a.length;r++)n[r]=a.charCodeAt(r);return n})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Ie(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};$t.EMPTY_BYTE_STRING=new $t("");var fO=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Ir(t){if(_e(!!t,39018),typeof t=="string"){let e=0,a=fO.exec(t);if(_e(!!a,46558,{timestamp:t}),a[1]){let r=a[1];r=(r+"000000000").substr(0,9),e=Number(r)}let n=new Date(t);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:Ze(t.seconds),nanos:Ze(t.nanos)}}function Ze(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function xr(t){return typeof t=="string"?$t.fromBase64String(t):$t.fromUint8Array(t)}/**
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
 */var bE="server_timestamp",wE="__type__",SE="__previous_value__",_E="__local_write_time__";function g1(t){return(t?.mapValue?.fields||{})[wE]?.stringValue===bE}function Kp(t){let e=t.mapValue.fields[SE];return g1(e)?Kp(e):e}function Bc(t){let e=Ir(t.mapValue.fields[_E].timestampValue);return new xt(e.seconds,e.nanos)}/**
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
 */var BI=class{constructor(e,a,n,r,i,o,l,u,c,f){this.databaseId=e,this.appId=a,this.persistenceKey=n,this.host=r,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=l,this.longPollingOptions=u,this.useFetchStreams=c,this.isUsingEmulator=f}},vp="(default)",Ip=class t{constructor(e,a){this.projectId=e,this.database=a||vp}static empty(){return new t("","")}get isDefaultDatabase(){return this.database===vp}isEqual(e){return e instanceof t&&e.projectId===this.projectId&&e.database===this.database}};/**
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
 */var y1="__type__",CE="__max__",lp={mapValue:{fields:{__type__:{stringValue:CE}}}},v1="__vector__",pl="value";function Ti(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?g1(t)?4:TE(t)?9007199254740991:LE(t)?10:11:ee(28295,{value:t})}function On(t,e){if(t===e)return!0;let a=Ti(t);if(a!==Ti(e))return!1;switch(a){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return Bc(t).isEqual(Bc(e));case 3:return(function(r,i){if(typeof r.timestampValue=="string"&&typeof i.timestampValue=="string"&&r.timestampValue.length===i.timestampValue.length)return r.timestampValue===i.timestampValue;let o=Ir(r.timestampValue),l=Ir(i.timestampValue);return o.seconds===l.seconds&&o.nanos===l.nanos})(t,e);case 5:return t.stringValue===e.stringValue;case 6:return(function(r,i){return xr(r.bytesValue).isEqual(xr(i.bytesValue))})(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return(function(r,i){return Ze(r.geoPointValue.latitude)===Ze(i.geoPointValue.latitude)&&Ze(r.geoPointValue.longitude)===Ze(i.geoPointValue.longitude)})(t,e);case 2:return(function(r,i){if("integerValue"in r&&"integerValue"in i)return Ze(r.integerValue)===Ze(i.integerValue);if("doubleValue"in r&&"doubleValue"in i){let o=Ze(r.doubleValue),l=Ze(i.doubleValue);return o===l?Vc(o)===Vc(l):isNaN(o)&&isNaN(l)}return!1})(t,e);case 9:return fl(t.arrayValue.values||[],e.arrayValue.values||[],On);case 10:case 11:return(function(r,i){let o=r.mapValue.fields||{},l=i.mapValue.fields||{};if(ST(o)!==ST(l))return!1;for(let u in o)if(o.hasOwnProperty(u)&&(l[u]===void 0||!On(o[u],l[u])))return!1;return!0})(t,e);default:return ee(52216,{left:t})}}function Uc(t,e){return(t.values||[]).find((a=>On(a,e)))!==void 0}function ml(t,e){if(t===e)return 0;let a=Ti(t),n=Ti(e);if(a!==n)return Ie(a,n);switch(a){case 0:case 9007199254740991:return 0;case 1:return Ie(t.booleanValue,e.booleanValue);case 2:return(function(i,o){let l=Ze(i.integerValue||i.doubleValue),u=Ze(o.integerValue||o.doubleValue);return l<u?-1:l>u?1:l===u?0:isNaN(l)?isNaN(u)?0:-1:1})(t,e);case 3:return _T(t.timestampValue,e.timestampValue);case 4:return _T(Bc(t),Bc(e));case 5:return MI(t.stringValue,e.stringValue);case 6:return(function(i,o){let l=xr(i),u=xr(o);return l.compareTo(u)})(t.bytesValue,e.bytesValue);case 7:return(function(i,o){let l=i.split("/"),u=o.split("/");for(let c=0;c<l.length&&c<u.length;c++){let f=Ie(l[c],u[c]);if(f!==0)return f}return Ie(l.length,u.length)})(t.referenceValue,e.referenceValue);case 8:return(function(i,o){let l=Ie(Ze(i.latitude),Ze(o.latitude));return l!==0?l:Ie(Ze(i.longitude),Ze(o.longitude))})(t.geoPointValue,e.geoPointValue);case 9:return CT(t.arrayValue,e.arrayValue);case 10:return(function(i,o){let l=i.fields||{},u=o.fields||{},c=l[pl]?.arrayValue,f=u[pl]?.arrayValue,p=Ie(c?.values?.length||0,f?.values?.length||0);return p!==0?p:CT(c,f)})(t.mapValue,e.mapValue);case 11:return(function(i,o){if(i===lp.mapValue&&o===lp.mapValue)return 0;if(i===lp.mapValue)return 1;if(o===lp.mapValue)return-1;let l=i.fields||{},u=Object.keys(l),c=o.fields||{},f=Object.keys(c);u.sort(),f.sort();for(let p=0;p<u.length&&p<f.length;++p){let m=MI(u[p],f[p]);if(m!==0)return m;let y=ml(l[u[p]],c[f[p]]);if(y!==0)return y}return Ie(u.length,f.length)})(t.mapValue,e.mapValue);default:throw ee(23264,{he:a})}}function _T(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return Ie(t,e);let a=Ir(t),n=Ir(e),r=Ie(a.seconds,n.seconds);return r!==0?r:Ie(a.nanos,n.nanos)}function CT(t,e){let a=t.values||[],n=e.values||[];for(let r=0;r<a.length&&r<n.length;++r){let i=ml(a[r],n[r]);if(i)return i}return Ie(a.length,n.length)}function gl(t){return UI(t)}function UI(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?(function(a){let n=Ir(a);return`time(${n.seconds},${n.nanos})`})(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?(function(a){return xr(a).toBase64()})(t.bytesValue):"referenceValue"in t?(function(a){return te.fromName(a).toString()})(t.referenceValue):"geoPointValue"in t?(function(a){return`geo(${a.latitude},${a.longitude})`})(t.geoPointValue):"arrayValue"in t?(function(a){let n="[",r=!0;for(let i of a.values||[])r?r=!1:n+=",",n+=UI(i);return n+"]"})(t.arrayValue):"mapValue"in t?(function(a){let n=Object.keys(a.fields||{}).sort(),r="{",i=!0;for(let o of n)i?i=!1:r+=",",r+=`${o}:${UI(a.fields[o])}`;return r+"}"})(t.mapValue):ee(61005,{value:t})}function dp(t){switch(Ti(t)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=Kp(t);return e?16+dp(e):16;case 5:return 2*t.stringValue.length;case 6:return xr(t.bytesValue).approximateByteSize();case 7:return t.referenceValue.length;case 9:return(function(n){return(n.values||[]).reduce(((r,i)=>r+dp(i)),0)})(t.arrayValue);case 10:case 11:return(function(n){let r=0;return ki(n.fields,((i,o)=>{r+=i.length+dp(o)})),r})(t.mapValue);default:throw ee(13486,{value:t})}}function FI(t){return!!t&&"integerValue"in t}function I1(t){return!!t&&"arrayValue"in t}function LT(t){return!!t&&"nullValue"in t}function TT(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function fp(t){return!!t&&"mapValue"in t}function LE(t){return(t?.mapValue?.fields||{})[y1]?.stringValue===v1}function Ac(t){if(t.geoPointValue)return{geoPointValue:{...t.geoPointValue}};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:{...t.timestampValue}};if(t.mapValue){let e={mapValue:{fields:{}}};return ki(t.mapValue.fields,((a,n)=>e.mapValue.fields[a]=Ac(n))),e}if(t.arrayValue){let e={arrayValue:{values:[]}};for(let a=0;a<(t.arrayValue.values||[]).length;++a)e.arrayValue.values[a]=Ac(t.arrayValue.values[a]);return e}return{...t}}function TE(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue===CE}var sB={mapValue:{fields:{[y1]:{stringValue:v1},[pl]:{arrayValue:{}}}}};/**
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
 */var ya=class t{constructor(e){this.value=e}static empty(){return new t({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let a=this.value;for(let n=0;n<e.length-1;++n)if(a=(a.mapValue.fields||{})[e.get(n)],!fp(a))return null;return a=(a.mapValue.fields||{})[e.lastSegment()],a||null}}set(e,a){this.getFieldsMap(e.popLast())[e.lastSegment()]=Ac(a)}setAll(e){let a=Ma.emptyPath(),n={},r=[];e.forEach(((o,l)=>{if(!a.isImmediateParentOf(l)){let u=this.getFieldsMap(a);this.applyChanges(u,n,r),n={},r=[],a=l.popLast()}o?n[l.lastSegment()]=Ac(o):r.push(l.lastSegment())}));let i=this.getFieldsMap(a);this.applyChanges(i,n,r)}delete(e){let a=this.field(e.popLast());fp(a)&&a.mapValue.fields&&delete a.mapValue.fields[e.lastSegment()]}isEqual(e){return On(this.value,e.value)}getFieldsMap(e){let a=this.value;a.mapValue.fields||(a.mapValue={fields:{}});for(let n=0;n<e.length;++n){let r=a.mapValue.fields[e.get(n)];fp(r)&&r.mapValue.fields||(r={mapValue:{fields:{}}},a.mapValue.fields[e.get(n)]=r),a=r}return a.mapValue.fields}applyChanges(e,a,n){ki(a,((r,i)=>e[r]=i));for(let r of n)delete e[r]}clone(){return new t(Ac(this.value))}};function EE(t){let e=[];return ki(t.fields,((a,n)=>{let r=new Ma([a]);if(fp(n)){let i=EE(n.mapValue).fields;if(i.length===0)e.push(r);else for(let o of i)e.push(r.child(o))}else e.push(r)})),new nn(e)}/**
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
 */var Va=class t{constructor(e,a,n,r,i,o,l){this.key=e,this.documentType=a,this.version=n,this.readTime=r,this.createTime=i,this.data=o,this.documentState=l}static newInvalidDocument(e){return new t(e,0,le.min(),le.min(),le.min(),ya.empty(),0)}static newFoundDocument(e,a,n,r){return new t(e,1,a,le.min(),n,r,0)}static newNoDocument(e,a){return new t(e,2,a,le.min(),le.min(),ya.empty(),0)}static newUnknownDocument(e,a){return new t(e,3,a,le.min(),le.min(),ya.empty(),2)}convertToFoundDocument(e,a){return!this.createTime.isEqual(le.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=a,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=ya.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=ya.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=le.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof t&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new t(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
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
 */var yl=class{constructor(e,a){this.position=e,this.inclusive=a}};function ET(t,e,a){let n=0;for(let r=0;r<t.position.length;r++){let i=e[r],o=t.position[r];if(i.field.isKeyField()?n=te.comparator(te.fromName(o.referenceValue),a.key):n=ml(o,a.data.field(i.field)),i.dir==="desc"&&(n*=-1),n!==0)break}return n}function AT(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let a=0;a<t.position.length;a++)if(!On(t.position[a],e.position[a]))return!1;return!0}/**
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
 */var vl=class{constructor(e,a="asc"){this.field=e,this.dir=a}};function hO(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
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
 */var xp=class{},Ct=class t extends xp{constructor(e,a,n){super(),this.field=e,this.op=a,this.value=n}static create(e,a,n){return e.isKeyField()?a==="in"||a==="not-in"?this.createKeyFieldInFilter(e,a,n):new qI(e,a,n):a==="array-contains"?new jI(e,n):a==="in"?new KI(e,n):a==="not-in"?new WI(e,n):a==="array-contains-any"?new QI(e,n):new t(e,a,n)}static createKeyFieldInFilter(e,a,n){return a==="in"?new HI(e,n):new GI(e,n)}matches(e){let a=e.data.field(this.field);return this.op==="!="?a!==null&&a.nullValue===void 0&&this.matchesComparison(ml(a,this.value)):a!==null&&Ti(this.value)===Ti(a)&&this.matchesComparison(ml(a,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ee(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Vn=class t extends xp{constructor(e,a){super(),this.filters=e,this.op=a,this.Pe=null}static create(e,a){return new t(e,a)}matches(e){return AE(this)?this.filters.find((a=>!a.matches(e)))===void 0:this.filters.find((a=>a.matches(e)))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce(((e,a)=>e.concat(a.getFlattenedFilters())),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}};function AE(t){return t.op==="and"}function kE(t){return pO(t)&&AE(t)}function pO(t){for(let e of t.filters)if(e instanceof Vn)return!1;return!0}function zI(t){if(t instanceof Ct)return t.field.canonicalString()+t.op.toString()+gl(t.value);if(kE(t))return t.filters.map((e=>zI(e))).join(",");{let e=t.filters.map((a=>zI(a))).join(",");return`${t.op}(${e})`}}function RE(t,e){return t instanceof Ct?(function(n,r){return r instanceof Ct&&n.op===r.op&&n.field.isEqual(r.field)&&On(n.value,r.value)})(t,e):t instanceof Vn?(function(n,r){return r instanceof Vn&&n.op===r.op&&n.filters.length===r.filters.length?n.filters.reduce(((i,o,l)=>i&&RE(o,r.filters[l])),!0):!1})(t,e):void ee(19439)}function DE(t){return t instanceof Ct?(function(a){return`${a.field.canonicalString()} ${a.op} ${gl(a.value)}`})(t):t instanceof Vn?(function(a){return a.op.toString()+" {"+a.getFilters().map(DE).join(" ,")+"}"})(t):"Filter"}var qI=class extends Ct{constructor(e,a,n){super(e,a,n),this.key=te.fromName(n.referenceValue)}matches(e){let a=te.comparator(e.key,this.key);return this.matchesComparison(a)}},HI=class extends Ct{constructor(e,a){super(e,"in",a),this.keys=PE("in",a)}matches(e){return this.keys.some((a=>a.isEqual(e.key)))}},GI=class extends Ct{constructor(e,a){super(e,"not-in",a),this.keys=PE("not-in",a)}matches(e){return!this.keys.some((a=>a.isEqual(e.key)))}};function PE(t,e){return(e.arrayValue?.values||[]).map((a=>te.fromName(a.referenceValue)))}var jI=class extends Ct{constructor(e,a){super(e,"array-contains",a)}matches(e){let a=e.data.field(this.field);return I1(a)&&Uc(a.arrayValue,this.value)}},KI=class extends Ct{constructor(e,a){super(e,"in",a)}matches(e){let a=e.data.field(this.field);return a!==null&&Uc(this.value.arrayValue,a)}},WI=class extends Ct{constructor(e,a){super(e,"not-in",a)}matches(e){if(Uc(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let a=e.data.field(this.field);return a!==null&&a.nullValue===void 0&&!Uc(this.value.arrayValue,a)}},QI=class extends Ct{constructor(e,a){super(e,"array-contains-any",a)}matches(e){let a=e.data.field(this.field);return!(!I1(a)||!a.arrayValue.values)&&a.arrayValue.values.some((n=>Uc(this.value.arrayValue,n)))}};/**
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
 */var XI=class{constructor(e,a=null,n=[],r=[],i=null,o=null,l=null){this.path=e,this.collectionGroup=a,this.orderBy=n,this.filters=r,this.limit=i,this.startAt=o,this.endAt=l,this.Te=null}};function kT(t,e=null,a=[],n=[],r=null,i=null,o=null){return new XI(t,e,a,n,r,i,o)}function x1(t){let e=ue(t);if(e.Te===null){let a=e.path.canonicalString();e.collectionGroup!==null&&(a+="|cg:"+e.collectionGroup),a+="|f:",a+=e.filters.map((n=>zI(n))).join(","),a+="|ob:",a+=e.orderBy.map((n=>(function(i){return i.field.canonicalString()+i.dir})(n))).join(","),Jc(e.limit)||(a+="|l:",a+=e.limit),e.startAt&&(a+="|lb:",a+=e.startAt.inclusive?"b:":"a:",a+=e.startAt.position.map((n=>gl(n))).join(",")),e.endAt&&(a+="|ub:",a+=e.endAt.inclusive?"a:":"b:",a+=e.endAt.position.map((n=>gl(n))).join(",")),e.Te=a}return e.Te}function b1(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let a=0;a<t.orderBy.length;a++)if(!hO(t.orderBy[a],e.orderBy[a]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let a=0;a<t.filters.length;a++)if(!RE(t.filters[a],e.filters[a]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!AT(t.startAt,e.startAt)&&AT(t.endAt,e.endAt)}function YI(t){return te.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}/**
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
 */var Il=class{constructor(e,a=null,n=[],r=[],i=null,o="F",l=null,u=null){this.path=e,this.collectionGroup=a,this.explicitOrderBy=n,this.filters=r,this.limit=i,this.limitType=o,this.startAt=l,this.endAt=u,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}};function mO(t,e,a,n,r,i,o,l){return new Il(t,e,a,n,r,i,o,l)}function Wp(t){return new Il(t)}function RT(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function gO(t){return t.collectionGroup!==null}function kc(t){let e=ue(t);if(e.Ie===null){e.Ie=[];let a=new Set;for(let i of e.explicitOrderBy)e.Ie.push(i),a.add(i.field.canonicalString());let n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let l=new Mt(Ma.comparator);return o.filters.forEach((u=>{u.getFlattenedFilters().forEach((c=>{c.isInequality()&&(l=l.add(c.field))}))})),l})(e).forEach((i=>{a.has(i.canonicalString())||i.isKeyField()||e.Ie.push(new vl(i,n))})),a.has(Ma.keyField().canonicalString())||e.Ie.push(new vl(Ma.keyField(),n))}return e.Ie}function Mn(t){let e=ue(t);return e.Ee||(e.Ee=yO(e,kc(t))),e.Ee}function yO(t,e){if(t.limitType==="F")return kT(t.path,t.collectionGroup,e,t.filters,t.limit,t.startAt,t.endAt);{e=e.map((r=>{let i=r.dir==="desc"?"asc":"desc";return new vl(r.field,i)}));let a=t.endAt?new yl(t.endAt.position,t.endAt.inclusive):null,n=t.startAt?new yl(t.startAt.position,t.startAt.inclusive):null;return kT(t.path,t.collectionGroup,e,t.filters,t.limit,a,n)}}function ZI(t,e,a){return new Il(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,a,t.startAt,t.endAt)}function Qp(t,e){return b1(Mn(t),Mn(e))&&t.limitType===e.limitType}function NE(t){return`${x1(Mn(t))}|lt:${t.limitType}`}function ol(t){return`Query(target=${(function(a){let n=a.path.canonicalString();return a.collectionGroup!==null&&(n+=" collectionGroup="+a.collectionGroup),a.filters.length>0&&(n+=`, filters: [${a.filters.map((r=>DE(r))).join(", ")}]`),Jc(a.limit)||(n+=", limit: "+a.limit),a.orderBy.length>0&&(n+=`, orderBy: [${a.orderBy.map((r=>(function(o){return`${o.field.canonicalString()} (${o.dir})`})(r))).join(", ")}]`),a.startAt&&(n+=", startAt: ",n+=a.startAt.inclusive?"b:":"a:",n+=a.startAt.position.map((r=>gl(r))).join(",")),a.endAt&&(n+=", endAt: ",n+=a.endAt.inclusive?"a:":"b:",n+=a.endAt.position.map((r=>gl(r))).join(",")),`Target(${n})`})(Mn(t))}; limitType=${t.limitType})`}function Xp(t,e){return e.isFoundDocument()&&(function(n,r){let i=r.key.path;return n.collectionGroup!==null?r.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(i):te.isDocumentKey(n.path)?n.path.isEqual(i):n.path.isImmediateParentOf(i)})(t,e)&&(function(n,r){for(let i of kc(n))if(!i.field.isKeyField()&&r.data.field(i.field)===null)return!1;return!0})(t,e)&&(function(n,r){for(let i of n.filters)if(!i.matches(r))return!1;return!0})(t,e)&&(function(n,r){return!(n.startAt&&!(function(o,l,u){let c=ET(o,l,u);return o.inclusive?c<=0:c<0})(n.startAt,kc(n),r)||n.endAt&&!(function(o,l,u){let c=ET(o,l,u);return o.inclusive?c>=0:c>0})(n.endAt,kc(n),r))})(t,e)}function vO(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function ME(t){return(e,a)=>{let n=!1;for(let r of kc(t)){let i=IO(r,e,a);if(i!==0)return i;n=n||r.field.isKeyField()}return 0}}function IO(t,e,a){let n=t.field.isKeyField()?te.comparator(e.key,a.key):(function(i,o,l){let u=o.data.field(i),c=l.data.field(i);return u!==null&&c!==null?ml(u,c):ee(42886)})(t.field,e,a);switch(t.dir){case"asc":return n;case"desc":return-1*n;default:return ee(19790,{direction:t.dir})}}/**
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
 */var br=class{constructor(e,a){this.mapKeyFn=e,this.equalsFn=a,this.inner={},this.innerSize=0}get(e){let a=this.mapKeyFn(e),n=this.inner[a];if(n!==void 0){for(let[r,i]of n)if(this.equalsFn(r,e))return i}}has(e){return this.get(e)!==void 0}set(e,a){let n=this.mapKeyFn(e),r=this.inner[n];if(r===void 0)return this.inner[n]=[[e,a]],void this.innerSize++;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return void(r[i]=[e,a]);r.push([e,a]),this.innerSize++}delete(e){let a=this.mapKeyFn(e),n=this.inner[a];if(n===void 0)return!1;for(let r=0;r<n.length;r++)if(this.equalsFn(n[r][0],e))return n.length===1?delete this.inner[a]:n.splice(r,1),this.innerSize--,!0;return!1}forEach(e){ki(this.inner,((a,n)=>{for(let[r,i]of n)e(r,i)}))}isEmpty(){return xE(this.inner)}size(){return this.innerSize}};/**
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
 */var xO=new nt(te.comparator);function wr(){return xO}var OE=new nt(te.comparator);function Tc(...t){let e=OE;for(let a of t)e=e.insert(a.key,a);return e}function VE(t){let e=OE;return t.forEach(((a,n)=>e=e.insert(a,n.overlayedDocument))),e}function To(){return Rc()}function BE(){return Rc()}function Rc(){return new br((t=>t.toString()),((t,e)=>t.isEqual(e)))}var bO=new nt(te.comparator),wO=new Mt(te.comparator);function xe(...t){let e=wO;for(let a of t)e=e.add(a);return e}var SO=new Mt(Ie);function _O(){return SO}/**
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
 */function w1(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Vc(e)?"-0":e}}function UE(t){return{integerValue:""+t}}function CO(t,e){return $M(e)?UE(e):w1(t,e)}/**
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
 */var xl=class{constructor(){this._=void 0}};function LO(t,e,a){return t instanceof Do?(function(r,i){let o={fields:{[wE]:{stringValue:bE},[_E]:{timestampValue:{seconds:r.seconds,nanos:r.nanoseconds}}}};return i&&g1(i)&&(i=Kp(i)),i&&(o.fields[SE]=i),{mapValue:o}})(a,e):t instanceof Po?zE(t,e):t instanceof No?qE(t,e):(function(r,i){let o=FE(r,i),l=DT(o)+DT(r.Ae);return FI(o)&&FI(r.Ae)?UE(l):w1(r.serializer,l)})(t,e)}function TO(t,e,a){return t instanceof Po?zE(t,e):t instanceof No?qE(t,e):a}function FE(t,e){return t instanceof bl?(function(n){return FI(n)||(function(i){return!!i&&"doubleValue"in i})(n)})(e)?e:{integerValue:0}:null}var Do=class extends xl{},Po=class extends xl{constructor(e){super(),this.elements=e}};function zE(t,e){let a=HE(e);for(let n of t.elements)a.some((r=>On(r,n)))||a.push(n);return{arrayValue:{values:a}}}var No=class extends xl{constructor(e){super(),this.elements=e}};function qE(t,e){let a=HE(e);for(let n of t.elements)a=a.filter((r=>!On(r,n)));return{arrayValue:{values:a}}}var bl=class extends xl{constructor(e,a){super(),this.serializer=e,this.Ae=a}};function DT(t){return Ze(t.integerValue||t.doubleValue)}function HE(t){return I1(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}/**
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
 */var JI=class{constructor(e,a){this.field=e,this.transform=a}};function EO(t,e){return t.field.isEqual(e.field)&&(function(n,r){return n instanceof Po&&r instanceof Po||n instanceof No&&r instanceof No?fl(n.elements,r.elements,On):n instanceof bl&&r instanceof bl?On(n.Ae,r.Ae):n instanceof Do&&r instanceof Do})(t.transform,e.transform)}var $I=class{constructor(e,a){this.version=e,this.transformResults=a}},an=class t{constructor(e,a){this.updateTime=e,this.exists=a}static none(){return new t}static exists(e){return new t(void 0,e)}static updateTime(e){return new t(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function hp(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}var wl=class{};function GE(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new Fc(t.key,an.none()):new Mo(t.key,t.data,an.none());{let a=t.data,n=ya.empty(),r=new Mt(Ma.comparator);for(let i of e.fields)if(!r.has(i)){let o=a.field(i);o===null&&i.length>1&&(i=i.popLast(),o=a.field(i)),o===null?n.delete(i):n.set(i,o),r=r.add(i)}return new Bn(t.key,n,new nn(r.toArray()),an.none())}}function AO(t,e,a){t instanceof Mo?(function(r,i,o){let l=r.value.clone(),u=NT(r.fieldTransforms,i,o.transformResults);l.setAll(u),i.convertToFoundDocument(o.version,l).setHasCommittedMutations()})(t,e,a):t instanceof Bn?(function(r,i,o){if(!hp(r.precondition,i))return void i.convertToUnknownDocument(o.version);let l=NT(r.fieldTransforms,i,o.transformResults),u=i.data;u.setAll(jE(r)),u.setAll(l),i.convertToFoundDocument(o.version,u).setHasCommittedMutations()})(t,e,a):(function(r,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()})(0,e,a)}function Dc(t,e,a,n){return t instanceof Mo?(function(i,o,l,u){if(!hp(i.precondition,o))return l;let c=i.value.clone(),f=MT(i.fieldTransforms,u,o);return c.setAll(f),o.convertToFoundDocument(o.version,c).setHasLocalMutations(),null})(t,e,a,n):t instanceof Bn?(function(i,o,l,u){if(!hp(i.precondition,o))return l;let c=MT(i.fieldTransforms,u,o),f=o.data;return f.setAll(jE(i)),f.setAll(c),o.convertToFoundDocument(o.version,f).setHasLocalMutations(),l===null?null:l.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map((p=>p.field)))})(t,e,a,n):(function(i,o,l){return hp(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):l})(t,e,a)}function kO(t,e){let a=null;for(let n of t.fieldTransforms){let r=e.data.field(n.field),i=FE(n.transform,r||null);i!=null&&(a===null&&(a=ya.empty()),a.set(n.field,i))}return a||null}function PT(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!(function(n,r){return n===void 0&&r===void 0||!(!n||!r)&&fl(n,r,((i,o)=>EO(i,o)))})(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}var Mo=class extends wl{constructor(e,a,n,r=[]){super(),this.key=e,this.value=a,this.precondition=n,this.fieldTransforms=r,this.type=0}getFieldMask(){return null}},Bn=class extends wl{constructor(e,a,n,r,i=[]){super(),this.key=e,this.data=a,this.fieldMask=n,this.precondition=r,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function jE(t){let e=new Map;return t.fieldMask.fields.forEach((a=>{if(!a.isEmpty()){let n=t.data.field(a);e.set(a,n)}})),e}function NT(t,e,a){let n=new Map;_e(t.length===a.length,32656,{Re:a.length,Ve:t.length});for(let r=0;r<a.length;r++){let i=t[r],o=i.transform,l=e.data.field(i.field);n.set(i.field,TO(o,l,a[r]))}return n}function MT(t,e,a){let n=new Map;for(let r of t){let i=r.transform,o=a.data.field(r.field);n.set(r.field,LO(i,o,e))}return n}var Fc=class extends wl{constructor(e,a){super(),this.key=e,this.precondition=a,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},bp=class extends wl{constructor(e,a){super(),this.key=e,this.precondition=a,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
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
 */var e0=class{constructor(e,a,n,r){this.batchId=e,this.localWriteTime=a,this.baseMutations=n,this.mutations=r}applyToRemoteDocument(e,a){let n=a.mutationResults;for(let r=0;r<this.mutations.length;r++){let i=this.mutations[r];i.key.isEqual(e.key)&&AO(i,e,n[r])}}applyToLocalView(e,a){for(let n of this.baseMutations)n.key.isEqual(e.key)&&(a=Dc(n,e,a,this.localWriteTime));for(let n of this.mutations)n.key.isEqual(e.key)&&(a=Dc(n,e,a,this.localWriteTime));return a}applyToLocalDocumentSet(e,a){let n=BE();return this.mutations.forEach((r=>{let i=e.get(r.key),o=i.overlayedDocument,l=this.applyToLocalView(o,i.mutatedFields);l=a.has(r.key)?null:l;let u=GE(o,l);u!==null&&n.set(r.key,u),o.isValidDocument()||o.convertToNoDocument(le.min())})),n}keys(){return this.mutations.reduce(((e,a)=>e.add(a.key)),xe())}isEqual(e){return this.batchId===e.batchId&&fl(this.mutations,e.mutations,((a,n)=>PT(a,n)))&&fl(this.baseMutations,e.baseMutations,((a,n)=>PT(a,n)))}},t0=class t{constructor(e,a,n,r){this.batch=e,this.commitVersion=a,this.mutationResults=n,this.docVersions=r}static from(e,a,n){_e(e.mutations.length===n.length,58842,{me:e.mutations.length,fe:n.length});let r=(function(){return bO})(),i=e.mutations;for(let o=0;o<i.length;o++)r=r.insert(i[o].key,n[o].version);return new t(e,a,n,r)}};/**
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
 */var a0=class{constructor(e,a){this.largestBatchId=e,this.mutation=a}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */var n0=class{constructor(e,a){this.count=e,this.unchangedNames=a}};/**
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
 */var yt,Se;function KE(t){switch(t){case F.OK:return ee(64938);case F.CANCELLED:case F.UNKNOWN:case F.DEADLINE_EXCEEDED:case F.RESOURCE_EXHAUSTED:case F.INTERNAL:case F.UNAVAILABLE:case F.UNAUTHENTICATED:return!1;case F.INVALID_ARGUMENT:case F.NOT_FOUND:case F.ALREADY_EXISTS:case F.PERMISSION_DENIED:case F.FAILED_PRECONDITION:case F.ABORTED:case F.OUT_OF_RANGE:case F.UNIMPLEMENTED:case F.DATA_LOSS:return!0;default:return ee(15467,{code:t})}}function WE(t){if(t===void 0)return vr("GRPC error has no .code"),F.UNKNOWN;switch(t){case yt.OK:return F.OK;case yt.CANCELLED:return F.CANCELLED;case yt.UNKNOWN:return F.UNKNOWN;case yt.DEADLINE_EXCEEDED:return F.DEADLINE_EXCEEDED;case yt.RESOURCE_EXHAUSTED:return F.RESOURCE_EXHAUSTED;case yt.INTERNAL:return F.INTERNAL;case yt.UNAVAILABLE:return F.UNAVAILABLE;case yt.UNAUTHENTICATED:return F.UNAUTHENTICATED;case yt.INVALID_ARGUMENT:return F.INVALID_ARGUMENT;case yt.NOT_FOUND:return F.NOT_FOUND;case yt.ALREADY_EXISTS:return F.ALREADY_EXISTS;case yt.PERMISSION_DENIED:return F.PERMISSION_DENIED;case yt.FAILED_PRECONDITION:return F.FAILED_PRECONDITION;case yt.ABORTED:return F.ABORTED;case yt.OUT_OF_RANGE:return F.OUT_OF_RANGE;case yt.UNIMPLEMENTED:return F.UNIMPLEMENTED;case yt.DATA_LOSS:return F.DATA_LOSS;default:return ee(39323,{code:t})}}(Se=yt||(yt={}))[Se.OK=0]="OK",Se[Se.CANCELLED=1]="CANCELLED",Se[Se.UNKNOWN=2]="UNKNOWN",Se[Se.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Se[Se.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Se[Se.NOT_FOUND=5]="NOT_FOUND",Se[Se.ALREADY_EXISTS=6]="ALREADY_EXISTS",Se[Se.PERMISSION_DENIED=7]="PERMISSION_DENIED",Se[Se.UNAUTHENTICATED=16]="UNAUTHENTICATED",Se[Se.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Se[Se.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Se[Se.ABORTED=10]="ABORTED",Se[Se.OUT_OF_RANGE=11]="OUT_OF_RANGE",Se[Se.UNIMPLEMENTED=12]="UNIMPLEMENTED",Se[Se.INTERNAL=13]="INTERNAL",Se[Se.UNAVAILABLE=14]="UNAVAILABLE",Se[Se.DATA_LOSS=15]="DATA_LOSS";/**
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
 */var RO=null;/**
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
 */function DO(){return new TextEncoder}/**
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
 */var PO=new mr([4294967295,4294967295],0);function OT(t){let e=DO().encode(t),a=new II;return a.update(e),new Uint8Array(a.digest())}function VT(t){let e=new DataView(t.buffer),a=e.getUint32(0,!0),n=e.getUint32(4,!0),r=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new mr([a,n],0),new mr([r,i],0)]}var r0=class t{constructor(e,a,n){if(this.bitmap=e,this.padding=a,this.hashCount=n,a<0||a>=8)throw new Eo(`Invalid padding: ${a}`);if(n<0)throw new Eo(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new Eo(`Invalid hash count: ${n}`);if(e.length===0&&a!==0)throw new Eo(`Invalid padding when bitmap length is 0: ${a}`);this.ge=8*e.length-a,this.pe=mr.fromNumber(this.ge)}ye(e,a,n){let r=e.add(a.multiply(mr.fromNumber(n)));return r.compare(PO)===1&&(r=new mr([r.getBits(0),r.getBits(1)],0)),r.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;let a=OT(e),[n,r]=VT(a);for(let i=0;i<this.hashCount;i++){let o=this.ye(n,r,i);if(!this.we(o))return!1}return!0}static create(e,a,n){let r=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new t(i,r,a);return n.forEach((l=>o.insert(l))),o}insert(e){if(this.ge===0)return;let a=OT(e),[n,r]=VT(a);for(let i=0;i<this.hashCount;i++){let o=this.ye(n,r,i);this.Se(o)}}Se(e){let a=Math.floor(e/8),n=e%8;this.bitmap[a]|=1<<n}},Eo=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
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
 */var wp=class t{constructor(e,a,n,r,i){this.snapshotVersion=e,this.targetChanges=a,this.targetMismatches=n,this.documentUpdates=r,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,a,n){let r=new Map;return r.set(e,zc.createSynthesizedTargetChangeForCurrentChange(e,a,n)),new t(le.min(),r,new nt(Ie),wr(),xe())}},zc=class t{constructor(e,a,n,r,i){this.resumeToken=e,this.current=a,this.addedDocuments=n,this.modifiedDocuments=r,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,a,n){return new t(n,a,xe(),xe(),xe())}};/**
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
 */var cl=class{constructor(e,a,n,r){this.be=e,this.removedTargetIds=a,this.key=n,this.De=r}},Sp=class{constructor(e,a){this.targetId=e,this.Ce=a}},_p=class{constructor(e,a,n=$t.EMPTY_BYTE_STRING,r=null){this.state=e,this.targetIds=a,this.resumeToken=n,this.cause=r}},Cp=class{constructor(){this.ve=0,this.Fe=BT(),this.Me=$t.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=xe(),a=xe(),n=xe();return this.Fe.forEach(((r,i)=>{switch(i){case 0:e=e.add(r);break;case 2:a=a.add(r);break;case 1:n=n.add(r);break;default:ee(38017,{changeType:i})}})),new zc(this.Me,this.xe,e,a,n)}qe(){this.Oe=!1,this.Fe=BT()}Qe(e,a){this.Oe=!0,this.Fe=this.Fe.insert(e,a)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,_e(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}},i0=class{constructor(e){this.Ge=e,this.ze=new Map,this.je=wr(),this.Je=up(),this.He=up(),this.Ye=new nt(Ie)}Ze(e){for(let a of e.be)e.De&&e.De.isFoundDocument()?this.Xe(a,e.De):this.et(a,e.key,e.De);for(let a of e.removedTargetIds)this.et(a,e.key,e.De)}tt(e){this.forEachTarget(e,(a=>{let n=this.nt(a);switch(e.state){case 0:this.rt(a)&&n.Le(e.resumeToken);break;case 1:n.Ke(),n.Ne||n.qe(),n.Le(e.resumeToken);break;case 2:n.Ke(),n.Ne||this.removeTarget(a);break;case 3:this.rt(a)&&(n.We(),n.Le(e.resumeToken));break;case 4:this.rt(a)&&(this.it(a),n.Le(e.resumeToken));break;default:ee(56790,{state:e.state})}}))}forEachTarget(e,a){e.targetIds.length>0?e.targetIds.forEach(a):this.ze.forEach(((n,r)=>{this.rt(r)&&a(r)}))}st(e){let a=e.targetId,n=e.Ce.count,r=this.ot(a);if(r){let i=r.target;if(YI(i))if(n===0){let o=new te(i.path);this.et(a,o,Va.newNoDocument(o,le.min()))}else _e(n===1,20013,{expectedCount:n});else{let o=this._t(a);if(o!==n){let l=this.ut(e),u=l?this.ct(l,e,o):1;if(u!==0){this.it(a);let c=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(a,c)}RO?.lt((function(f,p,m,y,E){let A={localCacheCount:f,existenceFilterCount:p.count,databaseId:m.database,projectId:m.projectId},T=p.unchangedNames;return T&&(A.bloomFilter={applied:E===0,hashCount:T?.hashCount??0,bitmapLength:T?.bits?.bitmap?.length??0,padding:T?.bits?.padding??0,mightContain:I=>y?.mightContain(I)??!1}),A})(o,e.Ce,this.Ge.ht(),l,u))}}}}ut(e){let a=e.Ce.unchangedNames;if(!a||!a.bits)return null;let{bits:{bitmap:n="",padding:r=0},hashCount:i=0}=a,o,l;try{o=xr(n).toUint8Array()}catch(u){if(u instanceof yp)return Nc("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{l=new r0(o,r,i)}catch(u){return Nc(u instanceof Eo?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return l.ge===0?null:l}ct(e,a,n){return a.Ce.count===n-this.Pt(e,a.targetId)?0:2}Pt(e,a){let n=this.Ge.getRemoteKeysForTarget(a),r=0;return n.forEach((i=>{let o=this.Ge.ht(),l=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(l)||(this.et(a,i,null),r++)})),r}Tt(e){let a=new Map;this.ze.forEach(((i,o)=>{let l=this.ot(o);if(l){if(i.current&&YI(l.target)){let u=new te(l.target.path);this.It(u).has(o)||this.Et(o,u)||this.et(o,u,Va.newNoDocument(u,e))}i.Be&&(a.set(o,i.ke()),i.qe())}}));let n=xe();this.He.forEach(((i,o)=>{let l=!0;o.forEachWhile((u=>{let c=this.ot(u);return!c||c.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)})),l&&(n=n.add(i))})),this.je.forEach(((i,o)=>o.setReadTime(e)));let r=new wp(e,a,this.Ye,this.je,n);return this.je=wr(),this.Je=up(),this.He=up(),this.Ye=new nt(Ie),r}Xe(e,a){if(!this.rt(e))return;let n=this.Et(e,a.key)?2:0;this.nt(e).Qe(a.key,n),this.je=this.je.insert(a.key,a),this.Je=this.Je.insert(a.key,this.It(a.key).add(e)),this.He=this.He.insert(a.key,this.dt(a.key).add(e))}et(e,a,n){if(!this.rt(e))return;let r=this.nt(e);this.Et(e,a)?r.Qe(a,1):r.$e(a),this.He=this.He.insert(a,this.dt(a).delete(e)),this.He=this.He.insert(a,this.dt(a).add(e)),n&&(this.je=this.je.insert(a,n))}removeTarget(e){this.ze.delete(e)}_t(e){let a=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+a.addedDocuments.size-a.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let a=this.ze.get(e);return a||(a=new Cp,this.ze.set(e,a)),a}dt(e){let a=this.He.get(e);return a||(a=new Mt(Ie),this.He=this.He.insert(e,a)),a}It(e){let a=this.Je.get(e);return a||(a=new Mt(Ie),this.Je=this.Je.insert(e,a)),a}rt(e){let a=this.ot(e)!==null;return a||J("WatchChangeAggregator","Detected inactive target",e),a}ot(e){let a=this.ze.get(e);return a&&a.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new Cp),this.Ge.getRemoteKeysForTarget(e).forEach((a=>{this.et(e,a,null)}))}Et(e,a){return this.Ge.getRemoteKeysForTarget(e).has(a)}};function up(){return new nt(te.comparator)}function BT(){return new nt(te.comparator)}var NO={asc:"ASCENDING",desc:"DESCENDING"},MO={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},OO={and:"AND",or:"OR"},o0=class{constructor(e,a){this.databaseId=e,this.useProto3Json=a}};function s0(t,e){return t.useProto3Json||Jc(e)?e:{value:e}}function Lp(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function QE(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function VO(t,e){return Lp(t,e.toTimestamp())}function Oa(t){return _e(!!t,49232),le.fromTimestamp((function(a){let n=Ir(a);return new xt(n.seconds,n.nanos)})(t))}function S1(t,e){return l0(t,e).canonicalString()}function l0(t,e){let a=(function(r){return new We(["projects",r.projectId,"databases",r.database])})(t).child("documents");return e===void 0?a:a.child(e)}function XE(t){let e=We.fromString(t);return _e(tA(e),10190,{key:e.toString()}),e}function Tp(t,e){return S1(t.databaseId,e.path)}function Pc(t,e){let a=XE(e);if(a.get(1)!==t.databaseId.projectId)throw new Y(F.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+a.get(1)+" vs "+t.databaseId.projectId);if(a.get(3)!==t.databaseId.database)throw new Y(F.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+a.get(3)+" vs "+t.databaseId.database);return new te(ZE(a))}function YE(t,e){return S1(t.databaseId,e)}function BO(t){let e=XE(t);return e.length===4?We.emptyPath():ZE(e)}function u0(t){return new We(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function ZE(t){return _e(t.length>4&&t.get(4)==="documents",29091,{key:t.toString()}),t.popFirst(5)}function UT(t,e,a){return{name:Tp(t,e),fields:a.value.mapValue.fields}}function UO(t,e){return"found"in e?(function(n,r){_e(!!r.found,43571),r.found.name,r.found.updateTime;let i=Pc(n,r.found.name),o=Oa(r.found.updateTime),l=r.found.createTime?Oa(r.found.createTime):le.min(),u=new ya({mapValue:{fields:r.found.fields}});return Va.newFoundDocument(i,o,l,u)})(t,e):"missing"in e?(function(n,r){_e(!!r.missing,3894),_e(!!r.readTime,22933);let i=Pc(n,r.missing),o=Oa(r.readTime);return Va.newNoDocument(i,o)})(t,e):ee(7234,{result:e})}function FO(t,e){let a;if("targetChange"in e){e.targetChange;let n=(function(c){return c==="NO_CHANGE"?0:c==="ADD"?1:c==="REMOVE"?2:c==="CURRENT"?3:c==="RESET"?4:ee(39313,{state:c})})(e.targetChange.targetChangeType||"NO_CHANGE"),r=e.targetChange.targetIds||[],i=(function(c,f){return c.useProto3Json?(_e(f===void 0||typeof f=="string",58123),$t.fromBase64String(f||"")):(_e(f===void 0||f instanceof Buffer||f instanceof Uint8Array,16193),$t.fromUint8Array(f||new Uint8Array))})(t,e.targetChange.resumeToken),o=e.targetChange.cause,l=o&&(function(c){let f=c.code===void 0?F.UNKNOWN:WE(c.code);return new Y(f,c.message||"")})(o);a=new _p(n,r,i,l||null)}else if("documentChange"in e){e.documentChange;let n=e.documentChange;n.document,n.document.name,n.document.updateTime;let r=Pc(t,n.document.name),i=Oa(n.document.updateTime),o=n.document.createTime?Oa(n.document.createTime):le.min(),l=new ya({mapValue:{fields:n.document.fields}}),u=Va.newFoundDocument(r,i,o,l),c=n.targetIds||[],f=n.removedTargetIds||[];a=new cl(c,f,u.key,u)}else if("documentDelete"in e){e.documentDelete;let n=e.documentDelete;n.document;let r=Pc(t,n.document),i=n.readTime?Oa(n.readTime):le.min(),o=Va.newNoDocument(r,i),l=n.removedTargetIds||[];a=new cl([],l,o.key,o)}else if("documentRemove"in e){e.documentRemove;let n=e.documentRemove;n.document;let r=Pc(t,n.document),i=n.removedTargetIds||[];a=new cl([],i,r,null)}else{if(!("filter"in e))return ee(11601,{Rt:e});{e.filter;let n=e.filter;n.targetId;let{count:r=0,unchangedNames:i}=n,o=new n0(r,i),l=n.targetId;a=new Sp(l,o)}}return a}function JE(t,e){let a;if(e instanceof Mo)a={update:UT(t,e.key,e.value)};else if(e instanceof Fc)a={delete:Tp(t,e.key)};else if(e instanceof Bn)a={update:UT(t,e.key,e.data),updateMask:XO(e.fieldMask)};else{if(!(e instanceof bp))return ee(16599,{Vt:e.type});a={verify:Tp(t,e.key)}}return e.fieldTransforms.length>0&&(a.updateTransforms=e.fieldTransforms.map((n=>(function(i,o){let l=o.transform;if(l instanceof Do)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof Po)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof No)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof bl)return{fieldPath:o.field.canonicalString(),increment:l.Ae};throw ee(20930,{transform:o.transform})})(0,n)))),e.precondition.isNone||(a.currentDocument=(function(r,i){return i.updateTime!==void 0?{updateTime:VO(r,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:ee(27497)})(t,e.precondition)),a}function zO(t,e){return t&&t.length>0?(_e(e!==void 0,14353),t.map((a=>(function(r,i){let o=r.updateTime?Oa(r.updateTime):Oa(i);return o.isEqual(le.min())&&(o=Oa(i)),new $I(o,r.transformResults||[])})(a,e)))):[]}function qO(t,e){return{documents:[YE(t,e.path)]}}function HO(t,e){let a={structuredQuery:{}},n=e.path,r;e.collectionGroup!==null?(r=n,a.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(r=n.popLast(),a.structuredQuery.from=[{collectionId:n.lastSegment()}]),a.parent=YE(t,r);let i=(function(c){if(c.length!==0)return eA(Vn.create(c,"and"))})(e.filters);i&&(a.structuredQuery.where=i);let o=(function(c){if(c.length!==0)return c.map((f=>(function(m){return{field:sl(m.field),direction:KO(m.dir)}})(f)))})(e.orderBy);o&&(a.structuredQuery.orderBy=o);let l=s0(t,e.limit);return l!==null&&(a.structuredQuery.limit=l),e.startAt&&(a.structuredQuery.startAt=(function(c){return{before:c.inclusive,values:c.position}})(e.startAt)),e.endAt&&(a.structuredQuery.endAt=(function(c){return{before:!c.inclusive,values:c.position}})(e.endAt)),{ft:a,parent:r}}function GO(t){let e=BO(t.parent),a=t.structuredQuery,n=a.from?a.from.length:0,r=null;if(n>0){_e(n===1,65062);let f=a.from[0];f.allDescendants?r=f.collectionId:e=e.child(f.collectionId)}let i=[];a.where&&(i=(function(p){let m=$E(p);return m instanceof Vn&&kE(m)?m.getFilters():[m]})(a.where));let o=[];a.orderBy&&(o=(function(p){return p.map((m=>(function(E){return new vl(ll(E.field),(function(T){switch(T){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(E.direction))})(m)))})(a.orderBy));let l=null;a.limit&&(l=(function(p){let m;return m=typeof p=="object"?p.value:p,Jc(m)?null:m})(a.limit));let u=null;a.startAt&&(u=(function(p){let m=!!p.before,y=p.values||[];return new yl(y,m)})(a.startAt));let c=null;return a.endAt&&(c=(function(p){let m=!p.before,y=p.values||[];return new yl(y,m)})(a.endAt)),mO(e,r,o,i,l,"F",u,c)}function jO(t,e){let a=(function(r){switch(r){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ee(28987,{purpose:r})}})(e.purpose);return a==null?null:{"goog-listen-tags":a}}function $E(t){return t.unaryFilter!==void 0?(function(a){switch(a.unaryFilter.op){case"IS_NAN":let n=ll(a.unaryFilter.field);return Ct.create(n,"==",{doubleValue:NaN});case"IS_NULL":let r=ll(a.unaryFilter.field);return Ct.create(r,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=ll(a.unaryFilter.field);return Ct.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let o=ll(a.unaryFilter.field);return Ct.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ee(61313);default:return ee(60726)}})(t):t.fieldFilter!==void 0?(function(a){return Ct.create(ll(a.fieldFilter.field),(function(r){switch(r){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ee(58110);default:return ee(50506)}})(a.fieldFilter.op),a.fieldFilter.value)})(t):t.compositeFilter!==void 0?(function(a){return Vn.create(a.compositeFilter.filters.map((n=>$E(n))),(function(r){switch(r){case"AND":return"and";case"OR":return"or";default:return ee(1026)}})(a.compositeFilter.op))})(t):ee(30097,{filter:t})}function KO(t){return NO[t]}function WO(t){return MO[t]}function QO(t){return OO[t]}function sl(t){return{fieldPath:t.canonicalString()}}function ll(t){return Ma.fromServerFormat(t.fieldPath)}function eA(t){return t instanceof Ct?(function(a){if(a.op==="=="){if(TT(a.value))return{unaryFilter:{field:sl(a.field),op:"IS_NAN"}};if(LT(a.value))return{unaryFilter:{field:sl(a.field),op:"IS_NULL"}}}else if(a.op==="!="){if(TT(a.value))return{unaryFilter:{field:sl(a.field),op:"IS_NOT_NAN"}};if(LT(a.value))return{unaryFilter:{field:sl(a.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:sl(a.field),op:WO(a.op),value:a.value}}})(t):t instanceof Vn?(function(a){let n=a.getFilters().map((r=>eA(r)));return n.length===1?n[0]:{compositeFilter:{op:QO(a.op),filters:n}}})(t):ee(54877,{filter:t})}function XO(t){let e=[];return t.fields.forEach((a=>e.push(a.canonicalString()))),{fieldPaths:e}}function tA(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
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
 */var qc=class t{constructor(e,a,n,r,i=le.min(),o=le.min(),l=$t.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=a,this.purpose=n,this.sequenceNumber=r,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=l,this.expectedCount=u}withSequenceNumber(e){return new t(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,a){return new t(this.target,this.targetId,this.purpose,this.sequenceNumber,a,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new t(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new t(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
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
 */var c0=class{constructor(e){this.yt=e}};function YO(t){let e=GO({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?ZI(e,e.limit,"L"):e}/**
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
 */var Ep=class{constructor(){}Dt(e,a){this.Ct(e,a),a.vt()}Ct(e,a){if("nullValue"in e)this.Ft(a,5);else if("booleanValue"in e)this.Ft(a,10),a.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(a,15),a.Mt(Ze(e.integerValue));else if("doubleValue"in e){let n=Ze(e.doubleValue);isNaN(n)?this.Ft(a,13):(this.Ft(a,15),Vc(n)?a.Mt(0):a.Mt(n))}else if("timestampValue"in e){let n=e.timestampValue;this.Ft(a,20),typeof n=="string"&&(n=Ir(n)),a.xt(`${n.seconds||""}`),a.Mt(n.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,a),this.Nt(a);else if("bytesValue"in e)this.Ft(a,30),a.Bt(xr(e.bytesValue)),this.Nt(a);else if("referenceValue"in e)this.Lt(e.referenceValue,a);else if("geoPointValue"in e){let n=e.geoPointValue;this.Ft(a,45),a.Mt(n.latitude||0),a.Mt(n.longitude||0)}else"mapValue"in e?TE(e)?this.Ft(a,Number.MAX_SAFE_INTEGER):LE(e)?this.kt(e.mapValue,a):(this.qt(e.mapValue,a),this.Nt(a)):"arrayValue"in e?(this.Qt(e.arrayValue,a),this.Nt(a)):ee(19022,{$t:e})}Ot(e,a){this.Ft(a,25),this.Ut(e,a)}Ut(e,a){a.xt(e)}qt(e,a){let n=e.fields||{};this.Ft(a,55);for(let r of Object.keys(n))this.Ot(r,a),this.Ct(n[r],a)}kt(e,a){let n=e.fields||{};this.Ft(a,53);let r=pl,i=n[r].arrayValue?.values?.length||0;this.Ft(a,15),a.Mt(Ze(i)),this.Ot(r,a),this.Ct(n[r],a)}Qt(e,a){let n=e.values||[];this.Ft(a,50);for(let r of n)this.Ct(r,a)}Lt(e,a){this.Ft(a,37),te.fromName(e).path.forEach((n=>{this.Ft(a,60),this.Ut(n,a)}))}Ft(e,a){e.Mt(a)}Nt(e){e.Mt(2)}};Ep.Kt=new Ep;/**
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
 */var d0=class{constructor(){this.Cn=new f0}addToCollectionParentIndex(e,a){return this.Cn.add(a),H.resolve()}getCollectionParents(e,a){return H.resolve(this.Cn.getEntries(a))}addFieldIndex(e,a){return H.resolve()}deleteFieldIndex(e,a){return H.resolve()}deleteAllFieldIndexes(e){return H.resolve()}createTargetIndexes(e,a){return H.resolve()}getDocumentsMatchingTarget(e,a){return H.resolve(null)}getIndexType(e,a){return H.resolve(0)}getFieldIndexes(e,a){return H.resolve([])}getNextCollectionGroupToUpdate(e){return H.resolve(null)}getMinOffset(e,a){return H.resolve(Ro.min())}getMinOffsetFromCollectionGroup(e,a){return H.resolve(Ro.min())}updateCollectionGroup(e,a,n){return H.resolve()}updateIndexEntries(e,a){return H.resolve()}},f0=class{constructor(){this.index={}}add(e){let a=e.lastSegment(),n=e.popLast(),r=this.index[a]||new Mt(We.comparator),i=!r.has(n);return this.index[a]=r.add(n),i}has(e){let a=e.lastSegment(),n=e.popLast(),r=this.index[a];return r&&r.has(n)}getEntries(e){return(this.index[e]||new Mt(We.comparator)).toArray()}};/**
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
 */var lB=new Uint8Array(0);/**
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
 */var FT={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},aA=41943040,tn=class t{static withCacheSize(e){return new t(e,t.DEFAULT_COLLECTION_PERCENTILE,t.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,a,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=a,this.maximumSequenceNumbersToCollect=n}};/**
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
 */tn.DEFAULT_COLLECTION_PERCENTILE=10,tn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,tn.DEFAULT=new tn(aA,tn.DEFAULT_COLLECTION_PERCENTILE,tn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),tn.DISABLED=new tn(-1,0,0);/**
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
 */var Hc=class t{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new t(0)}static cr(){return new t(-1)}};/**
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
 */var zT="LruGarbageCollector",nA=1048576;function qT([t,e],[a,n]){let r=Ie(t,a);return r===0?Ie(e,n):r}var h0=class{constructor(e){this.Ir=e,this.buffer=new Mt(qT),this.Er=0}dr(){return++this.Er}Ar(e){let a=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(a);else{let n=this.buffer.last();qT(a,n)<0&&(this.buffer=this.buffer.delete(n).add(a))}}get maxValue(){return this.buffer.last()[0]}},p0=class{constructor(e,a,n){this.garbageCollector=e,this.asyncQueue=a,this.localStore=n,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){J(zT,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(a){Rl(a)?J(zT,"Ignoring IndexedDB error during garbage collection: ",a):await kl(a)}await this.Vr(3e5)}))}},m0=class{constructor(e,a){this.mr=e,this.params=a}calculateTargetCount(e,a){return this.mr.gr(e).next((n=>Math.floor(a/100*n)))}nthSequenceNumber(e,a){if(a===0)return H.resolve(hl.ce);let n=new h0(a);return this.mr.forEachTarget(e,(r=>n.Ar(r.sequenceNumber))).next((()=>this.mr.pr(e,(r=>n.Ar(r))))).next((()=>n.maxValue))}removeTargets(e,a,n){return this.mr.removeTargets(e,a,n)}removeOrphanedDocuments(e,a){return this.mr.removeOrphanedDocuments(e,a)}collect(e,a){return this.params.cacheSizeCollectionThreshold===-1?(J("LruGarbageCollector","Garbage collection skipped; disabled"),H.resolve(FT)):this.getCacheSize(e).next((n=>n<this.params.cacheSizeCollectionThreshold?(J("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),FT):this.yr(e,a)))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,a){let n,r,i,o,l,u,c,f=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((p=>(p>this.params.maximumSequenceNumbersToCollect?(J("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${p}`),r=this.params.maximumSequenceNumbersToCollect):r=p,o=Date.now(),this.nthSequenceNumber(e,r)))).next((p=>(n=p,l=Date.now(),this.removeTargets(e,n,a)))).next((p=>(i=p,u=Date.now(),this.removeOrphanedDocuments(e,n)))).next((p=>(c=Date.now(),il()<=me.DEBUG&&J("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-f}ms
	Determined least recently used ${r} in `+(l-o)+`ms
	Removed ${i} targets in `+(u-l)+`ms
	Removed ${p} documents in `+(c-u)+`ms
Total Duration: ${c-f}ms`),H.resolve({didRun:!0,sequenceNumbersCollected:r,targetsRemoved:i,documentsRemoved:p}))))}};function ZO(t,e){return new m0(t,e)}/**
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
 */var g0=class{constructor(){this.changes=new br((e=>e.toString()),((e,a)=>e.isEqual(a))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,a){this.assertNotApplied(),this.changes.set(e,Va.newInvalidDocument(e).setReadTime(a))}getEntry(e,a){this.assertNotApplied();let n=this.changes.get(a);return n!==void 0?H.resolve(n):this.getFromCache(e,a)}getEntries(e,a){return this.getAllFromCache(e,a)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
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
 */var y0=class{constructor(e,a){this.overlayedDocument=e,this.mutatedFields=a}};/**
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
 */var v0=class{constructor(e,a,n,r){this.remoteDocumentCache=e,this.mutationQueue=a,this.documentOverlayCache=n,this.indexManager=r}getDocument(e,a){let n=null;return this.documentOverlayCache.getOverlay(e,a).next((r=>(n=r,this.remoteDocumentCache.getEntry(e,a)))).next((r=>(n!==null&&Dc(n.mutation,r,nn.empty(),xt.now()),r)))}getDocuments(e,a){return this.remoteDocumentCache.getEntries(e,a).next((n=>this.getLocalViewOfDocuments(e,n,xe()).next((()=>n))))}getLocalViewOfDocuments(e,a,n=xe()){let r=To();return this.populateOverlays(e,r,a).next((()=>this.computeViews(e,a,r,n).next((i=>{let o=Tc();return i.forEach(((l,u)=>{o=o.insert(l,u.overlayedDocument)})),o}))))}getOverlayedDocuments(e,a){let n=To();return this.populateOverlays(e,n,a).next((()=>this.computeViews(e,a,n,xe())))}populateOverlays(e,a,n){let r=[];return n.forEach((i=>{a.has(i)||r.push(i)})),this.documentOverlayCache.getOverlays(e,r).next((i=>{i.forEach(((o,l)=>{a.set(o,l)}))}))}computeViews(e,a,n,r){let i=wr(),o=Rc(),l=(function(){return Rc()})();return a.forEach(((u,c)=>{let f=n.get(c.key);r.has(c.key)&&(f===void 0||f.mutation instanceof Bn)?i=i.insert(c.key,c):f!==void 0?(o.set(c.key,f.mutation.getFieldMask()),Dc(f.mutation,c,f.mutation.getFieldMask(),xt.now())):o.set(c.key,nn.empty())})),this.recalculateAndSaveOverlays(e,i).next((u=>(u.forEach(((c,f)=>o.set(c,f))),a.forEach(((c,f)=>l.set(c,new y0(f,o.get(c)??null)))),l)))}recalculateAndSaveOverlays(e,a){let n=Rc(),r=new nt(((o,l)=>o-l)),i=xe();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,a).next((o=>{for(let l of o)l.keys().forEach((u=>{let c=a.get(u);if(c===null)return;let f=n.get(u)||nn.empty();f=l.applyToLocalView(c,f),n.set(u,f);let p=(r.get(l.batchId)||xe()).add(u);r=r.insert(l.batchId,p)}))})).next((()=>{let o=[],l=r.getReverseIterator();for(;l.hasNext();){let u=l.getNext(),c=u.key,f=u.value,p=BE();f.forEach((m=>{if(!i.has(m)){let y=GE(a.get(m),n.get(m));y!==null&&p.set(m,y),i=i.add(m)}})),o.push(this.documentOverlayCache.saveOverlays(e,c,p))}return H.waitFor(o)})).next((()=>n))}recalculateAndSaveOverlaysForDocumentKeys(e,a){return this.remoteDocumentCache.getEntries(e,a).next((n=>this.recalculateAndSaveOverlays(e,n)))}getDocumentsMatchingQuery(e,a,n,r){return(function(o){return te.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0})(a)?this.getDocumentsMatchingDocumentQuery(e,a.path):gO(a)?this.getDocumentsMatchingCollectionGroupQuery(e,a,n,r):this.getDocumentsMatchingCollectionQuery(e,a,n,r)}getNextDocuments(e,a,n,r){return this.remoteDocumentCache.getAllFromCollectionGroup(e,a,n,r).next((i=>{let o=r-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,a,n.largestBatchId,r-i.size):H.resolve(To()),l=Oc,u=i;return o.next((c=>H.forEach(c,((f,p)=>(l<p.largestBatchId&&(l=p.largestBatchId),i.get(f)?H.resolve():this.remoteDocumentCache.getEntry(e,f).next((m=>{u=u.insert(f,m)}))))).next((()=>this.populateOverlays(e,c,i))).next((()=>this.computeViews(e,u,c,xe()))).next((f=>({batchId:l,changes:VE(f)})))))}))}getDocumentsMatchingDocumentQuery(e,a){return this.getDocument(e,new te(a)).next((n=>{let r=Tc();return n.isFoundDocument()&&(r=r.insert(n.key,n)),r}))}getDocumentsMatchingCollectionGroupQuery(e,a,n,r){let i=a.collectionGroup,o=Tc();return this.indexManager.getCollectionParents(e,i).next((l=>H.forEach(l,(u=>{let c=(function(p,m){return new Il(m,null,p.explicitOrderBy.slice(),p.filters.slice(),p.limit,p.limitType,p.startAt,p.endAt)})(a,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,c,n,r).next((f=>{f.forEach(((p,m)=>{o=o.insert(p,m)}))}))})).next((()=>o))))}getDocumentsMatchingCollectionQuery(e,a,n,r){let i;return this.documentOverlayCache.getOverlaysForCollection(e,a.path,n.largestBatchId).next((o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,a,n,i,r)))).next((o=>{i.forEach(((u,c)=>{let f=c.getKey();o.get(f)===null&&(o=o.insert(f,Va.newInvalidDocument(f)))}));let l=Tc();return o.forEach(((u,c)=>{let f=i.get(u);f!==void 0&&Dc(f.mutation,c,nn.empty(),xt.now()),Xp(a,c)&&(l=l.insert(u,c))})),l}))}};/**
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
 */var I0=class{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,a){return H.resolve(this.Lr.get(a))}saveBundleMetadata(e,a){return this.Lr.set(a.id,(function(r){return{id:r.id,version:r.version,createTime:Oa(r.createTime)}})(a)),H.resolve()}getNamedQuery(e,a){return H.resolve(this.kr.get(a))}saveNamedQuery(e,a){return this.kr.set(a.name,(function(r){return{name:r.name,query:YO(r.bundledQuery),readTime:Oa(r.readTime)}})(a)),H.resolve()}};/**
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
 */var x0=class{constructor(){this.overlays=new nt(te.comparator),this.qr=new Map}getOverlay(e,a){return H.resolve(this.overlays.get(a))}getOverlays(e,a){let n=To();return H.forEach(a,(r=>this.getOverlay(e,r).next((i=>{i!==null&&n.set(r,i)})))).next((()=>n))}saveOverlays(e,a,n){return n.forEach(((r,i)=>{this.St(e,a,i)})),H.resolve()}removeOverlaysForBatchId(e,a,n){let r=this.qr.get(n);return r!==void 0&&(r.forEach((i=>this.overlays=this.overlays.remove(i))),this.qr.delete(n)),H.resolve()}getOverlaysForCollection(e,a,n){let r=To(),i=a.length+1,o=new te(a.child("")),l=this.overlays.getIteratorFrom(o);for(;l.hasNext();){let u=l.getNext().value,c=u.getKey();if(!a.isPrefixOf(c.path))break;c.path.length===i&&u.largestBatchId>n&&r.set(u.getKey(),u)}return H.resolve(r)}getOverlaysForCollectionGroup(e,a,n,r){let i=new nt(((c,f)=>c-f)),o=this.overlays.getIterator();for(;o.hasNext();){let c=o.getNext().value;if(c.getKey().getCollectionGroup()===a&&c.largestBatchId>n){let f=i.get(c.largestBatchId);f===null&&(f=To(),i=i.insert(c.largestBatchId,f)),f.set(c.getKey(),c)}}let l=To(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach(((c,f)=>l.set(c,f))),!(l.size()>=r)););return H.resolve(l)}St(e,a,n){let r=this.overlays.get(n.key);if(r!==null){let o=this.qr.get(r.largestBatchId).delete(n.key);this.qr.set(r.largestBatchId,o)}this.overlays=this.overlays.insert(n.key,new a0(a,n));let i=this.qr.get(a);i===void 0&&(i=xe(),this.qr.set(a,i)),this.qr.set(a,i.add(n.key))}};/**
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
 */var b0=class{constructor(){this.sessionToken=$t.EMPTY_BYTE_STRING}getSessionToken(e){return H.resolve(this.sessionToken)}setSessionToken(e,a){return this.sessionToken=a,H.resolve()}};/**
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
 */var Gc=class{constructor(){this.Qr=new Mt(vt.$r),this.Ur=new Mt(vt.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,a){let n=new vt(e,a);this.Qr=this.Qr.add(n),this.Ur=this.Ur.add(n)}Wr(e,a){e.forEach((n=>this.addReference(n,a)))}removeReference(e,a){this.Gr(new vt(e,a))}zr(e,a){e.forEach((n=>this.removeReference(n,a)))}jr(e){let a=new te(new We([])),n=new vt(a,e),r=new vt(a,e+1),i=[];return this.Ur.forEachInRange([n,r],(o=>{this.Gr(o),i.push(o.key)})),i}Jr(){this.Qr.forEach((e=>this.Gr(e)))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){let a=new te(new We([])),n=new vt(a,e),r=new vt(a,e+1),i=xe();return this.Ur.forEachInRange([n,r],(o=>{i=i.add(o.key)})),i}containsKey(e){let a=new vt(e,0),n=this.Qr.firstAfterOrEqual(a);return n!==null&&e.isEqual(n.key)}},vt=class{constructor(e,a){this.key=e,this.Yr=a}static $r(e,a){return te.comparator(e.key,a.key)||Ie(e.Yr,a.Yr)}static Kr(e,a){return Ie(e.Yr,a.Yr)||te.comparator(e.key,a.key)}};/**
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
 */var w0=class{constructor(e,a){this.indexManager=e,this.referenceDelegate=a,this.mutationQueue=[],this.tr=1,this.Zr=new Mt(vt.$r)}checkEmpty(e){return H.resolve(this.mutationQueue.length===0)}addMutationBatch(e,a,n,r){let i=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let o=new e0(i,a,n,r);this.mutationQueue.push(o);for(let l of r)this.Zr=this.Zr.add(new vt(l.key,i)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return H.resolve(o)}lookupMutationBatch(e,a){return H.resolve(this.Xr(a))}getNextMutationBatchAfterBatchId(e,a){let n=a+1,r=this.ei(n),i=r<0?0:r;return H.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return H.resolve(this.mutationQueue.length===0?m1:this.tr-1)}getAllMutationBatches(e){return H.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,a){let n=new vt(a,0),r=new vt(a,Number.POSITIVE_INFINITY),i=[];return this.Zr.forEachInRange([n,r],(o=>{let l=this.Xr(o.Yr);i.push(l)})),H.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,a){let n=new Mt(Ie);return a.forEach((r=>{let i=new vt(r,0),o=new vt(r,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([i,o],(l=>{n=n.add(l.Yr)}))})),H.resolve(this.ti(n))}getAllMutationBatchesAffectingQuery(e,a){let n=a.path,r=n.length+1,i=n;te.isDocumentKey(i)||(i=i.child(""));let o=new vt(new te(i),0),l=new Mt(Ie);return this.Zr.forEachWhile((u=>{let c=u.key.path;return!!n.isPrefixOf(c)&&(c.length===r&&(l=l.add(u.Yr)),!0)}),o),H.resolve(this.ti(l))}ti(e){let a=[];return e.forEach((n=>{let r=this.Xr(n);r!==null&&a.push(r)})),a}removeMutationBatch(e,a){_e(this.ni(a.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.Zr;return H.forEach(a.mutations,(r=>{let i=new vt(r.key,a.batchId);return n=n.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,r.key)})).next((()=>{this.Zr=n}))}ir(e){}containsKey(e,a){let n=new vt(a,0),r=this.Zr.firstAfterOrEqual(n);return H.resolve(a.isEqual(r&&r.key))}performConsistencyCheck(e){return this.mutationQueue.length,H.resolve()}ni(e,a){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){let a=this.ei(e);return a<0||a>=this.mutationQueue.length?null:this.mutationQueue[a]}};/**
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
 */var S0=class{constructor(e){this.ri=e,this.docs=(function(){return new nt(te.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,a){let n=a.key,r=this.docs.get(n),i=r?r.size:0,o=this.ri(a);return this.docs=this.docs.insert(n,{document:a.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){let a=this.docs.get(e);a&&(this.docs=this.docs.remove(e),this.size-=a.size)}getEntry(e,a){let n=this.docs.get(a);return H.resolve(n?n.document.mutableCopy():Va.newInvalidDocument(a))}getEntries(e,a){let n=wr();return a.forEach((r=>{let i=this.docs.get(r);n=n.insert(r,i?i.document.mutableCopy():Va.newInvalidDocument(r))})),H.resolve(n)}getDocumentsMatchingQuery(e,a,n,r){let i=wr(),o=a.path,l=new te(o.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(l);for(;u.hasNext();){let{key:c,value:{document:f}}=u.getNext();if(!o.isPrefixOf(c.path))break;c.path.length>o.length+1||YM(XM(f),n)<=0||(r.has(f.key)||Xp(a,f))&&(i=i.insert(f.key,f.mutableCopy()))}return H.resolve(i)}getAllFromCollectionGroup(e,a,n,r){ee(9500)}ii(e,a){return H.forEach(this.docs,(n=>a(n)))}newChangeBuffer(e){return new _0(this)}getSize(e){return H.resolve(this.size)}},_0=class extends g0{constructor(e){super(),this.Nr=e}applyChanges(e){let a=[];return this.changes.forEach(((n,r)=>{r.isValidDocument()?a.push(this.Nr.addEntry(e,r)):this.Nr.removeEntry(n)})),H.waitFor(a)}getFromCache(e,a){return this.Nr.getEntry(e,a)}getAllFromCache(e,a){return this.Nr.getEntries(e,a)}};/**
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
 */var C0=class{constructor(e){this.persistence=e,this.si=new br((a=>x1(a)),b1),this.lastRemoteSnapshotVersion=le.min(),this.highestTargetId=0,this.oi=0,this._i=new Gc,this.targetCount=0,this.ai=Hc.ur()}forEachTarget(e,a){return this.si.forEach(((n,r)=>a(r))),H.resolve()}getLastRemoteSnapshotVersion(e){return H.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return H.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),H.resolve(this.highestTargetId)}setTargetsMetadata(e,a,n){return n&&(this.lastRemoteSnapshotVersion=n),a>this.oi&&(this.oi=a),H.resolve()}Pr(e){this.si.set(e.target,e);let a=e.targetId;a>this.highestTargetId&&(this.ai=new Hc(a),this.highestTargetId=a),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,a){return this.Pr(a),this.targetCount+=1,H.resolve()}updateTargetData(e,a){return this.Pr(a),H.resolve()}removeTargetData(e,a){return this.si.delete(a.target),this._i.jr(a.targetId),this.targetCount-=1,H.resolve()}removeTargets(e,a,n){let r=0,i=[];return this.si.forEach(((o,l)=>{l.sequenceNumber<=a&&n.get(l.targetId)===null&&(this.si.delete(o),i.push(this.removeMatchingKeysForTargetId(e,l.targetId)),r++)})),H.waitFor(i).next((()=>r))}getTargetCount(e){return H.resolve(this.targetCount)}getTargetData(e,a){let n=this.si.get(a)||null;return H.resolve(n)}addMatchingKeys(e,a,n){return this._i.Wr(a,n),H.resolve()}removeMatchingKeys(e,a,n){this._i.zr(a,n);let r=this.persistence.referenceDelegate,i=[];return r&&a.forEach((o=>{i.push(r.markPotentiallyOrphaned(e,o))})),H.waitFor(i)}removeMatchingKeysForTargetId(e,a){return this._i.jr(a),H.resolve()}getMatchingKeysForTargetId(e,a){let n=this._i.Hr(a);return H.resolve(n)}containsKey(e,a){return H.resolve(this._i.containsKey(a))}};/**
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
 */var Ap=class{constructor(e,a){this.ui={},this.overlays={},this.ci=new hl(0),this.li=!1,this.li=!0,this.hi=new b0,this.referenceDelegate=e(this),this.Pi=new C0(this),this.indexManager=new d0,this.remoteDocumentCache=(function(r){return new S0(r)})((n=>this.referenceDelegate.Ti(n))),this.serializer=new c0(a),this.Ii=new I0(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let a=this.overlays[e.toKey()];return a||(a=new x0,this.overlays[e.toKey()]=a),a}getMutationQueue(e,a){let n=this.ui[e.toKey()];return n||(n=new w0(a,this.referenceDelegate),this.ui[e.toKey()]=n),n}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,a,n){J("MemoryPersistence","Starting transaction:",e);let r=new L0(this.ci.next());return this.referenceDelegate.Ei(),n(r).next((i=>this.referenceDelegate.di(r).next((()=>i)))).toPromise().then((i=>(r.raiseOnCommittedEvent(),i)))}Ai(e,a){return H.or(Object.values(this.ui).map((n=>()=>n.containsKey(e,a))))}},L0=class extends VI{constructor(e){super(),this.currentSequenceNumber=e}},T0=class t{constructor(e){this.persistence=e,this.Ri=new Gc,this.Vi=null}static mi(e){return new t(e)}get fi(){if(this.Vi)return this.Vi;throw ee(60996)}addReference(e,a,n){return this.Ri.addReference(n,a),this.fi.delete(n.toString()),H.resolve()}removeReference(e,a,n){return this.Ri.removeReference(n,a),this.fi.add(n.toString()),H.resolve()}markPotentiallyOrphaned(e,a){return this.fi.add(a.toString()),H.resolve()}removeTarget(e,a){this.Ri.jr(a.targetId).forEach((r=>this.fi.add(r.toString())));let n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,a.targetId).next((r=>{r.forEach((i=>this.fi.add(i.toString())))})).next((()=>n.removeTargetData(e,a)))}Ei(){this.Vi=new Set}di(e){let a=this.persistence.getRemoteDocumentCache().newChangeBuffer();return H.forEach(this.fi,(n=>{let r=te.fromPath(n);return this.gi(e,r).next((i=>{i||a.removeEntry(r,le.min())}))})).next((()=>(this.Vi=null,a.apply(e))))}updateLimboDocument(e,a){return this.gi(e,a).next((n=>{n?this.fi.delete(a.toString()):this.fi.add(a.toString())}))}Ti(e){return 0}gi(e,a){return H.or([()=>H.resolve(this.Ri.containsKey(a)),()=>this.persistence.getTargetCache().containsKey(e,a),()=>this.persistence.Ai(e,a)])}},kp=class t{constructor(e,a){this.persistence=e,this.pi=new br((n=>eO(n.path)),((n,r)=>n.isEqual(r))),this.garbageCollector=ZO(this,a)}static mi(e,a){return new t(e,a)}Ei(){}di(e){return H.resolve()}forEachTarget(e,a){return this.persistence.getTargetCache().forEachTarget(e,a)}gr(e){let a=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next((n=>a.next((r=>n+r))))}wr(e){let a=0;return this.pr(e,(n=>{a++})).next((()=>a))}pr(e,a){return H.forEach(this.pi,((n,r)=>this.br(e,n,r).next((i=>i?H.resolve():a(r)))))}removeTargets(e,a,n){return this.persistence.getTargetCache().removeTargets(e,a,n)}removeOrphanedDocuments(e,a){let n=0,r=this.persistence.getRemoteDocumentCache(),i=r.newChangeBuffer();return r.ii(e,(o=>this.br(e,o,a).next((l=>{l||(n++,i.removeEntry(o,le.min()))})))).next((()=>i.apply(e))).next((()=>n))}markPotentiallyOrphaned(e,a){return this.pi.set(a,e.currentSequenceNumber),H.resolve()}removeTarget(e,a){let n=a.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,a,n){return this.pi.set(n,e.currentSequenceNumber),H.resolve()}removeReference(e,a,n){return this.pi.set(n,e.currentSequenceNumber),H.resolve()}updateLimboDocument(e,a){return this.pi.set(a,e.currentSequenceNumber),H.resolve()}Ti(e){let a=e.key.toString().length;return e.isFoundDocument()&&(a+=dp(e.data.value)),a}br(e,a,n){return H.or([()=>this.persistence.Ai(e,a),()=>this.persistence.getTargetCache().containsKey(e,a),()=>{let r=this.pi.get(a);return H.resolve(r!==void 0&&r>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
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
 */var E0=class t{constructor(e,a,n,r){this.targetId=e,this.fromCache=a,this.Es=n,this.ds=r}static As(e,a){let n=xe(),r=xe();for(let i of a.docChanges)switch(i.type){case 0:n=n.add(i.doc.key);break;case 1:r=r.add(i.doc.key)}return new t(e,a.fromCache,n,r)}};/**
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
 */var A0=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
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
 */var k0=class{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=(function(){return pL()?8:JM(Yt())>0?6:4})()}initialize(e,a){this.ps=e,this.indexManager=a,this.Rs=!0}getDocumentsMatchingQuery(e,a,n,r){let i={result:null};return this.ys(e,a).next((o=>{i.result=o})).next((()=>{if(!i.result)return this.ws(e,a,r,n).next((o=>{i.result=o}))})).next((()=>{if(i.result)return;let o=new A0;return this.Ss(e,a,o).next((l=>{if(i.result=l,this.Vs)return this.bs(e,a,o,l.size)}))})).next((()=>i.result))}bs(e,a,n,r){return n.documentReadCount<this.fs?(il()<=me.DEBUG&&J("QueryEngine","SDK will not create cache indexes for query:",ol(a),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),H.resolve()):(il()<=me.DEBUG&&J("QueryEngine","Query:",ol(a),"scans",n.documentReadCount,"local documents and returns",r,"documents as results."),n.documentReadCount>this.gs*r?(il()<=me.DEBUG&&J("QueryEngine","The SDK decides to create cache indexes for query:",ol(a),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Mn(a))):H.resolve())}ys(e,a){if(RT(a))return H.resolve(null);let n=Mn(a);return this.indexManager.getIndexType(e,n).next((r=>r===0?null:(a.limit!==null&&r===1&&(a=ZI(a,null,"F"),n=Mn(a)),this.indexManager.getDocumentsMatchingTarget(e,n).next((i=>{let o=xe(...i);return this.ps.getDocuments(e,o).next((l=>this.indexManager.getMinOffset(e,n).next((u=>{let c=this.Ds(a,l);return this.Cs(a,c,o,u.readTime)?this.ys(e,ZI(a,null,"F")):this.vs(e,c,a,u)}))))})))))}ws(e,a,n,r){return RT(a)||r.isEqual(le.min())?H.resolve(null):this.ps.getDocuments(e,n).next((i=>{let o=this.Ds(a,i);return this.Cs(a,o,n,r)?H.resolve(null):(il()<=me.DEBUG&&J("QueryEngine","Re-using previous result from %s to execute query: %s",r.toString(),ol(a)),this.vs(e,o,a,QM(r,Oc)).next((l=>l)))}))}Ds(e,a){let n=new Mt(ME(e));return a.forEach(((r,i)=>{Xp(e,i)&&(n=n.add(i))})),n}Cs(e,a,n,r){if(e.limit===null)return!1;if(n.size!==a.size)return!0;let i=e.limitType==="F"?a.last():a.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(r)>0)}Ss(e,a,n){return il()<=me.DEBUG&&J("QueryEngine","Using full collection scan to execute query:",ol(a)),this.ps.getDocumentsMatchingQuery(e,a,Ro.min(),n)}vs(e,a,n,r){return this.ps.getDocumentsMatchingQuery(e,n,r).next((i=>(a.forEach((o=>{i=i.insert(o.key,o)})),i)))}};/**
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
 */var _1="LocalStore",JO=3e8,R0=class{constructor(e,a,n,r){this.persistence=e,this.Fs=a,this.serializer=r,this.Ms=new nt(Ie),this.xs=new br((i=>x1(i)),b1),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(n)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new v0(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(a=>e.collect(a,this.Ms)))}};function $O(t,e,a,n){return new R0(t,e,a,n)}async function rA(t,e){let a=ue(t);return await a.persistence.runTransaction("Handle user change","readonly",(n=>{let r;return a.mutationQueue.getAllMutationBatches(n).next((i=>(r=i,a.Bs(e),a.mutationQueue.getAllMutationBatches(n)))).next((i=>{let o=[],l=[],u=xe();for(let c of r){o.push(c.batchId);for(let f of c.mutations)u=u.add(f.key)}for(let c of i){l.push(c.batchId);for(let f of c.mutations)u=u.add(f.key)}return a.localDocuments.getDocuments(n,u).next((c=>({Ls:c,removedBatchIds:o,addedBatchIds:l})))}))}))}function e4(t,e){let a=ue(t);return a.persistence.runTransaction("Acknowledge batch","readwrite-primary",(n=>{let r=e.batch.keys(),i=a.Ns.newChangeBuffer({trackRemovals:!0});return(function(l,u,c,f){let p=c.batch,m=p.keys(),y=H.resolve();return m.forEach((E=>{y=y.next((()=>f.getEntry(u,E))).next((A=>{let T=c.docVersions.get(E);_e(T!==null,48541),A.version.compareTo(T)<0&&(p.applyToRemoteDocument(A,c),A.isValidDocument()&&(A.setReadTime(c.commitVersion),f.addEntry(A)))}))})),y.next((()=>l.mutationQueue.removeMutationBatch(u,p)))})(a,n,e,i).next((()=>i.apply(n))).next((()=>a.mutationQueue.performConsistencyCheck(n))).next((()=>a.documentOverlayCache.removeOverlaysForBatchId(n,r,e.batch.batchId))).next((()=>a.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,(function(l){let u=xe();for(let c=0;c<l.mutationResults.length;++c)l.mutationResults[c].transformResults.length>0&&(u=u.add(l.batch.mutations[c].key));return u})(e)))).next((()=>a.localDocuments.getDocuments(n,r)))}))}function iA(t){let e=ue(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(a=>e.Pi.getLastRemoteSnapshotVersion(a)))}function t4(t,e){let a=ue(t),n=e.snapshotVersion,r=a.Ms;return a.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{let o=a.Ns.newChangeBuffer({trackRemovals:!0});r=a.Ms;let l=[];e.targetChanges.forEach(((f,p)=>{let m=r.get(p);if(!m)return;l.push(a.Pi.removeMatchingKeys(i,f.removedDocuments,p).next((()=>a.Pi.addMatchingKeys(i,f.addedDocuments,p))));let y=m.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(p)!==null?y=y.withResumeToken($t.EMPTY_BYTE_STRING,le.min()).withLastLimboFreeSnapshotVersion(le.min()):f.resumeToken.approximateByteSize()>0&&(y=y.withResumeToken(f.resumeToken,n)),r=r.insert(p,y),(function(A,T,I){return A.resumeToken.approximateByteSize()===0||T.snapshotVersion.toMicroseconds()-A.snapshotVersion.toMicroseconds()>=JO?!0:I.addedDocuments.size+I.modifiedDocuments.size+I.removedDocuments.size>0})(m,y,f)&&l.push(a.Pi.updateTargetData(i,y))}));let u=wr(),c=xe();if(e.documentUpdates.forEach((f=>{e.resolvedLimboDocuments.has(f)&&l.push(a.persistence.referenceDelegate.updateLimboDocument(i,f))})),l.push(a4(i,o,e.documentUpdates).next((f=>{u=f.ks,c=f.qs}))),!n.isEqual(le.min())){let f=a.Pi.getLastRemoteSnapshotVersion(i).next((p=>a.Pi.setTargetsMetadata(i,i.currentSequenceNumber,n)));l.push(f)}return H.waitFor(l).next((()=>o.apply(i))).next((()=>a.localDocuments.getLocalViewOfDocuments(i,u,c))).next((()=>u))})).then((i=>(a.Ms=r,i)))}function a4(t,e,a){let n=xe(),r=xe();return a.forEach((i=>n=n.add(i))),e.getEntries(t,n).next((i=>{let o=wr();return a.forEach(((l,u)=>{let c=i.get(l);u.isFoundDocument()!==c.isFoundDocument()&&(r=r.add(l)),u.isNoDocument()&&u.version.isEqual(le.min())?(e.removeEntry(l,u.readTime),o=o.insert(l,u)):!c.isValidDocument()||u.version.compareTo(c.version)>0||u.version.compareTo(c.version)===0&&c.hasPendingWrites?(e.addEntry(u),o=o.insert(l,u)):J(_1,"Ignoring outdated watch update for ",l,". Current version:",c.version," Watch version:",u.version)})),{ks:o,qs:r}}))}function n4(t,e){let a=ue(t);return a.persistence.runTransaction("Get next mutation batch","readonly",(n=>(e===void 0&&(e=m1),a.mutationQueue.getNextMutationBatchAfterBatchId(n,e))))}function r4(t,e){let a=ue(t);return a.persistence.runTransaction("Allocate target","readwrite",(n=>{let r;return a.Pi.getTargetData(n,e).next((i=>i?(r=i,H.resolve(r)):a.Pi.allocateTargetId(n).next((o=>(r=new qc(e,o,"TargetPurposeListen",n.currentSequenceNumber),a.Pi.addTargetData(n,r).next((()=>r)))))))})).then((n=>{let r=a.Ms.get(n.targetId);return(r===null||n.snapshotVersion.compareTo(r.snapshotVersion)>0)&&(a.Ms=a.Ms.insert(n.targetId,n),a.xs.set(e,n.targetId)),n}))}async function D0(t,e,a){let n=ue(t),r=n.Ms.get(e),i=a?"readwrite":"readwrite-primary";try{a||await n.persistence.runTransaction("Release target",i,(o=>n.persistence.referenceDelegate.removeTarget(o,r)))}catch(o){if(!Rl(o))throw o;J(_1,`Failed to update sequence numbers for target ${e}: ${o}`)}n.Ms=n.Ms.remove(e),n.xs.delete(r.target)}function HT(t,e,a){let n=ue(t),r=le.min(),i=xe();return n.persistence.runTransaction("Execute query","readwrite",(o=>(function(u,c,f){let p=ue(u),m=p.xs.get(f);return m!==void 0?H.resolve(p.Ms.get(m)):p.Pi.getTargetData(c,f)})(n,o,Mn(e)).next((l=>{if(l)return r=l.lastLimboFreeSnapshotVersion,n.Pi.getMatchingKeysForTargetId(o,l.targetId).next((u=>{i=u}))})).next((()=>n.Fs.getDocumentsMatchingQuery(o,e,a?r:le.min(),a?i:xe()))).next((l=>(i4(n,vO(e),l),{documents:l,Qs:i})))))}function i4(t,e,a){let n=t.Os.get(e)||le.min();a.forEach(((r,i)=>{i.readTime.compareTo(n)>0&&(n=i.readTime)})),t.Os.set(e,n)}/**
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
 */var Rp=class{constructor(){this.activeTargetIds=_O()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var P0=class{constructor(){this.Mo=new Rp,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,a,n){}addLocalQueryTarget(e,a=!0){return a&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,a,n){this.xo[e]=a}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new Rp,Promise.resolve()}handleUserChange(e,a,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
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
 */var N0=class{Oo(e){}shutdown(){}};/**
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
 */var GT="ConnectivityMonitor",Dp=class{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){J(GT,"Network connectivity changed: AVAILABLE");for(let e of this.qo)e(0)}ko(){J(GT,"Network connectivity changed: UNAVAILABLE");for(let e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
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
 */var cp=null;function M0(){return cp===null?cp=(function(){return 268435456+Math.round(2147483648*Math.random())})():cp++,"0x"+cp.toString(16)}/**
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
 */var LI="RestConnection",o4={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},O0=class{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let a=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),r=encodeURIComponent(this.databaseId.database);this.Uo=a+"://"+e.host,this.Ko=`projects/${n}/databases/${r}`,this.Wo=this.databaseId.database===vp?`project_id=${n}`:`project_id=${n}&database_id=${r}`}Go(e,a,n,r,i){let o=M0(),l=this.zo(e,a.toUriEncodedString());J(LI,`Sending RPC '${e}' ${o}:`,l,n);let u={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(u,r,i);let{host:c}=new URL(l),f=Ys(c);return this.Jo(e,l,u,n,f).then((p=>(J(LI,`Received RPC '${e}' ${o}: `,p),p)),(p=>{throw Nc(LI,`RPC '${e}' ${o} failed with error: `,p,"url: ",l,"request:",n),p}))}Ho(e,a,n,r,i,o){return this.Go(e,a,n,r,i)}jo(e,a,n){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Al})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),a&&a.headers.forEach(((r,i)=>e[i]=r)),n&&n.headers.forEach(((r,i)=>e[i]=r))}zo(e,a){let n=o4[e];return`${this.Uo}/v1/${a}:${n}`}terminate(){}};/**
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
 */var V0=class{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}};/**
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
 */var Zt="WebChannelConnection",B0=class extends O0{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,a,n,r,i){let o=M0();return new Promise(((l,u)=>{let c=new xI;c.setWithCredentials(!0),c.listenOnce(bI.COMPLETE,(()=>{try{switch(c.getLastErrorCode()){case Lc.NO_ERROR:let p=c.getResponseJson();J(Zt,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(p)),l(p);break;case Lc.TIMEOUT:J(Zt,`RPC '${e}' ${o} timed out`),u(new Y(F.DEADLINE_EXCEEDED,"Request time out"));break;case Lc.HTTP_ERROR:let m=c.getStatus();if(J(Zt,`RPC '${e}' ${o} failed with status:`,m,"response text:",c.getResponseText()),m>0){let y=c.getResponseJson();Array.isArray(y)&&(y=y[0]);let E=y?.error;if(E&&E.status&&E.message){let A=(function(I){let g=I.toLowerCase().replace(/_/g,"-");return Object.values(F).indexOf(g)>=0?g:F.UNKNOWN})(E.status);u(new Y(A,E.message))}else u(new Y(F.UNKNOWN,"Server responded with status "+c.getStatus()))}else u(new Y(F.UNAVAILABLE,"Connection failed."));break;default:ee(9055,{l_:e,streamId:o,h_:c.getLastErrorCode(),P_:c.getLastError()})}}finally{J(Zt,`RPC '${e}' ${o} completed.`)}}));let f=JSON.stringify(r);J(Zt,`RPC '${e}' ${o} sending request:`,r),c.send(a,"POST",f,n,15)}))}T_(e,a,n){let r=M0(),i=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=_I(),l=SI(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},c=this.longPollingOptions.timeoutSeconds;c!==void 0&&(u.longPollingTimeout=Math.round(1e3*c)),this.useFetchStreams&&(u.useFetchStreams=!0),this.jo(u.initMessageHeaders,a,n),u.encodeInitMessageHeaders=!0;let f=i.join("");J(Zt,`Creating RPC '${e}' stream ${r}: ${f}`,u);let p=o.createWebChannel(f,u);this.I_(p);let m=!1,y=!1,E=new V0({Yo:T=>{y?J(Zt,`Not sending because RPC '${e}' stream ${r} is closed:`,T):(m||(J(Zt,`Opening RPC '${e}' stream ${r} transport.`),p.open(),m=!0),J(Zt,`RPC '${e}' stream ${r} sending:`,T),p.send(T))},Zo:()=>p.close()}),A=(T,I,g)=>{T.listen(I,(S=>{try{g(S)}catch(k){setTimeout((()=>{throw k}),0)}}))};return A(p,rl.EventType.OPEN,(()=>{y||(J(Zt,`RPC '${e}' stream ${r} transport opened.`),E.o_())})),A(p,rl.EventType.CLOSE,(()=>{y||(y=!0,J(Zt,`RPC '${e}' stream ${r} transport closed`),E.a_(),this.E_(p))})),A(p,rl.EventType.ERROR,(T=>{y||(y=!0,Nc(Zt,`RPC '${e}' stream ${r} transport errored. Name:`,T.name,"Message:",T.message),E.a_(new Y(F.UNAVAILABLE,"The operation could not be completed")))})),A(p,rl.EventType.MESSAGE,(T=>{if(!y){let I=T.data[0];_e(!!I,16349);let g=I,S=g?.error||g[0]?.error;if(S){J(Zt,`RPC '${e}' stream ${r} received error:`,S);let k=S.status,V=(function(v){let w=yt[v];if(w!==void 0)return WE(w)})(k),q=S.message;V===void 0&&(V=F.INTERNAL,q="Unknown error status: "+k+" with message "+S.message),y=!0,E.a_(new Y(V,q)),p.close()}else J(Zt,`RPC '${e}' stream ${r} received:`,I),E.u_(I)}})),A(l,wI.STAT_EVENT,(T=>{T.stat===sp.PROXY?J(Zt,`RPC '${e}' stream ${r} detected buffering proxy`):T.stat===sp.NOPROXY&&J(Zt,`RPC '${e}' stream ${r} detected no buffering proxy`)})),setTimeout((()=>{E.__()}),0),E}terminate(){this.c_.forEach((e=>e.close())),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter((a=>a===e))}};/**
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
 */function TI(){return typeof document<"u"?document:null}/**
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
 */function Yp(t){return new o0(t,!0)}/**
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
 */var jc=class{constructor(e,a,n=1e3,r=1.5,i=6e4){this.Mi=e,this.timerId=a,this.d_=n,this.A_=r,this.R_=i,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();let a=Math.floor(this.V_+this.y_()),n=Math.max(0,Date.now()-this.f_),r=Math.max(0,a-n);r>0&&J("ExponentialBackoff",`Backing off for ${r} ms (base delay: ${this.V_} ms, delay with jitter: ${a} ms, last attempt: ${n} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,r,(()=>(this.f_=Date.now(),e()))),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}};/**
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
 */var jT="PersistentStream",Pp=class{constructor(e,a,n,r,i,o,l,u){this.Mi=e,this.S_=n,this.b_=r,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=l,this.listener=u,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new jc(e,a)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,(()=>this.k_())))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,a){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():a&&a.code===F.RESOURCE_EXHAUSTED?(vr(a.toString()),vr("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):a&&a.code===F.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(a)}K_(){}auth(){this.state=1;let e=this.W_(this.D_),a=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([n,r])=>{this.D_===a&&this.G_(n,r)}),(n=>{e((()=>{let r=new Y(F.UNKNOWN,"Fetching auth token failed: "+n.message);return this.z_(r)}))}))}G_(e,a){let n=this.W_(this.D_);this.stream=this.j_(e,a),this.stream.Xo((()=>{n((()=>this.listener.Xo()))})),this.stream.t_((()=>{n((()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,(()=>(this.O_()&&(this.state=3),Promise.resolve()))),this.listener.t_())))})),this.stream.r_((r=>{n((()=>this.z_(r)))})),this.stream.onMessage((r=>{n((()=>++this.F_==1?this.J_(r):this.onNext(r)))}))}N_(){this.state=5,this.M_.p_((async()=>{this.state=0,this.start()}))}z_(e){return J(jT,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return a=>{this.Mi.enqueueAndForget((()=>this.D_===e?a():(J(jT,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},U0=class extends Pp{constructor(e,a,n,r,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",a,n,r,o),this.serializer=i}j_(e,a){return this.connection.T_("Listen",e,a)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();let a=FO(this.serializer,e),n=(function(i){if(!("targetChange"in i))return le.min();let o=i.targetChange;return o.targetIds&&o.targetIds.length?le.min():o.readTime?Oa(o.readTime):le.min()})(e);return this.listener.H_(a,n)}Y_(e){let a={};a.database=u0(this.serializer),a.addTarget=(function(i,o){let l,u=o.target;if(l=YI(u)?{documents:qO(i,u)}:{query:HO(i,u).ft},l.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){l.resumeToken=QE(i,o.resumeToken);let c=s0(i,o.expectedCount);c!==null&&(l.expectedCount=c)}else if(o.snapshotVersion.compareTo(le.min())>0){l.readTime=Lp(i,o.snapshotVersion.toTimestamp());let c=s0(i,o.expectedCount);c!==null&&(l.expectedCount=c)}return l})(this.serializer,e);let n=jO(this.serializer,e);n&&(a.labels=n),this.q_(a)}Z_(e){let a={};a.database=u0(this.serializer),a.removeTarget=e,this.q_(a)}},F0=class extends Pp{constructor(e,a,n,r,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",a,n,r,o),this.serializer=i}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,a){return this.connection.T_("Write",e,a)}J_(e){return _e(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,_e(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){_e(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();let a=zO(e.writeResults,e.commitTime),n=Oa(e.commitTime);return this.listener.na(n,a)}ra(){let e={};e.database=u0(this.serializer),this.q_(e)}ea(e){let a={streamToken:this.lastStreamToken,writes:e.map((n=>JE(this.serializer,n)))};this.q_(a)}};/**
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
 */var z0=class{},q0=class extends z0{constructor(e,a,n,r){super(),this.authCredentials=e,this.appCheckCredentials=a,this.connection=n,this.serializer=r,this.ia=!1}sa(){if(this.ia)throw new Y(F.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,a,n,r){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,o])=>this.connection.Go(e,l0(a,n),r,i,o))).catch((i=>{throw i.name==="FirebaseError"?(i.code===F.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new Y(F.UNKNOWN,i.toString())}))}Ho(e,a,n,r,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([o,l])=>this.connection.Ho(e,l0(a,n),r,o,l,i))).catch((o=>{throw o.name==="FirebaseError"?(o.code===F.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new Y(F.UNKNOWN,o.toString())}))}terminate(){this.ia=!0,this.connection.terminate()}},H0=class{constructor(e,a){this.asyncQueue=e,this.onlineStateHandler=a,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve()))))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){let a=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(vr(a),this.aa=!1):J("OnlineStateTracker",a)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}};/**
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
 */var Oo="RemoteStore",G0=class{constructor(e,a,n,r,i){this.localStore=e,this.datastore=a,this.asyncQueue=n,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=i,this.Aa.Oo((o=>{n.enqueueAndForget((async()=>{Vo(this)&&(J(Oo,"Restarting streams for network reachability change."),await(async function(u){let c=ue(u);c.Ea.add(4),await $c(c),c.Ra.set("Unknown"),c.Ea.delete(4),await Zp(c)})(this))}))})),this.Ra=new H0(n,r)}};async function Zp(t){if(Vo(t))for(let e of t.da)await e(!0)}async function $c(t){for(let e of t.da)await e(!1)}function oA(t,e){let a=ue(t);a.Ia.has(e.targetId)||(a.Ia.set(e.targetId,e),E1(a)?T1(a):Dl(a).O_()&&L1(a,e))}function C1(t,e){let a=ue(t),n=Dl(a);a.Ia.delete(e),n.O_()&&sA(a,e),a.Ia.size===0&&(n.O_()?n.L_():Vo(a)&&a.Ra.set("Unknown"))}function L1(t,e){if(t.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(le.min())>0){let a=t.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(a)}Dl(t).Y_(e)}function sA(t,e){t.Va.Ue(e),Dl(t).Z_(e)}function T1(t){t.Va=new i0({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),At:e=>t.Ia.get(e)||null,ht:()=>t.datastore.serializer.databaseId}),Dl(t).start(),t.Ra.ua()}function E1(t){return Vo(t)&&!Dl(t).x_()&&t.Ia.size>0}function Vo(t){return ue(t).Ea.size===0}function lA(t){t.Va=void 0}async function s4(t){t.Ra.set("Online")}async function l4(t){t.Ia.forEach(((e,a)=>{L1(t,e)}))}async function u4(t,e){lA(t),E1(t)?(t.Ra.ha(e),T1(t)):t.Ra.set("Unknown")}async function c4(t,e,a){if(t.Ra.set("Online"),e instanceof _p&&e.state===2&&e.cause)try{await(async function(r,i){let o=i.cause;for(let l of i.targetIds)r.Ia.has(l)&&(await r.remoteSyncer.rejectListen(l,o),r.Ia.delete(l),r.Va.removeTarget(l))})(t,e)}catch(n){J(Oo,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await Np(t,n)}else if(e instanceof cl?t.Va.Ze(e):e instanceof Sp?t.Va.st(e):t.Va.tt(e),!a.isEqual(le.min()))try{let n=await iA(t.localStore);a.compareTo(n)>=0&&await(function(i,o){let l=i.Va.Tt(o);return l.targetChanges.forEach(((u,c)=>{if(u.resumeToken.approximateByteSize()>0){let f=i.Ia.get(c);f&&i.Ia.set(c,f.withResumeToken(u.resumeToken,o))}})),l.targetMismatches.forEach(((u,c)=>{let f=i.Ia.get(u);if(!f)return;i.Ia.set(u,f.withResumeToken($t.EMPTY_BYTE_STRING,f.snapshotVersion)),sA(i,u);let p=new qc(f.target,u,c,f.sequenceNumber);L1(i,p)})),i.remoteSyncer.applyRemoteEvent(l)})(t,a)}catch(n){J(Oo,"Failed to raise snapshot:",n),await Np(t,n)}}async function Np(t,e,a){if(!Rl(e))throw e;t.Ea.add(1),await $c(t),t.Ra.set("Offline"),a||(a=()=>iA(t.localStore)),t.asyncQueue.enqueueRetryable((async()=>{J(Oo,"Retrying IndexedDB access"),await a(),t.Ea.delete(1),await Zp(t)}))}function uA(t,e){return e().catch((a=>Np(t,a,e)))}async function Jp(t){let e=ue(t),a=Ei(e),n=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:m1;for(;d4(e);)try{let r=await n4(e.localStore,n);if(r===null){e.Ta.length===0&&a.L_();break}n=r.batchId,f4(e,r)}catch(r){await Np(e,r)}cA(e)&&dA(e)}function d4(t){return Vo(t)&&t.Ta.length<10}function f4(t,e){t.Ta.push(e);let a=Ei(t);a.O_()&&a.X_&&a.ea(e.mutations)}function cA(t){return Vo(t)&&!Ei(t).x_()&&t.Ta.length>0}function dA(t){Ei(t).start()}async function h4(t){Ei(t).ra()}async function p4(t){let e=Ei(t);for(let a of t.Ta)e.ea(a.mutations)}async function m4(t,e,a){let n=t.Ta.shift(),r=t0.from(n,e,a);await uA(t,(()=>t.remoteSyncer.applySuccessfulWrite(r))),await Jp(t)}async function g4(t,e){e&&Ei(t).X_&&await(async function(n,r){if((function(o){return KE(o)&&o!==F.ABORTED})(r.code)){let i=n.Ta.shift();Ei(n).B_(),await uA(n,(()=>n.remoteSyncer.rejectFailedWrite(i.batchId,r))),await Jp(n)}})(t,e),cA(t)&&dA(t)}async function KT(t,e){let a=ue(t);a.asyncQueue.verifyOperationInProgress(),J(Oo,"RemoteStore received new credentials");let n=Vo(a);a.Ea.add(3),await $c(a),n&&a.Ra.set("Unknown"),await a.remoteSyncer.handleCredentialChange(e),a.Ea.delete(3),await Zp(a)}async function y4(t,e){let a=ue(t);e?(a.Ea.delete(2),await Zp(a)):e||(a.Ea.add(2),await $c(a),a.Ra.set("Unknown"))}function Dl(t){return t.ma||(t.ma=(function(a,n,r){let i=ue(a);return i.sa(),new U0(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(t.datastore,t.asyncQueue,{Xo:s4.bind(null,t),t_:l4.bind(null,t),r_:u4.bind(null,t),H_:c4.bind(null,t)}),t.da.push((async e=>{e?(t.ma.B_(),E1(t)?T1(t):t.Ra.set("Unknown")):(await t.ma.stop(),lA(t))}))),t.ma}function Ei(t){return t.fa||(t.fa=(function(a,n,r){let i=ue(a);return i.sa(),new F0(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(t.datastore,t.asyncQueue,{Xo:()=>Promise.resolve(),t_:h4.bind(null,t),r_:g4.bind(null,t),ta:p4.bind(null,t),na:m4.bind(null,t)}),t.da.push((async e=>{e?(t.fa.B_(),await Jp(t)):(await t.fa.stop(),t.Ta.length>0&&(J(Oo,`Stopping write stream with ${t.Ta.length} pending writes`),t.Ta=[]))}))),t.fa}/**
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
 */var j0=class t{constructor(e,a,n,r,i){this.asyncQueue=e,this.timerId=a,this.targetTimeMs=n,this.op=r,this.removalCallback=i,this.deferred=new rn,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((o=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,a,n,r,i){let o=Date.now()+n,l=new t(e,a,o,r,i);return l.start(n),l}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new Y(F.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function A1(t,e){if(vr("AsyncQueue",`${e}: ${t}`),Rl(t))return new Y(F.UNAVAILABLE,`${e}: ${t}`);throw t}/**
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
 */var Mp=class t{static emptySet(e){return new t(e.comparator)}constructor(e){this.comparator=e?(a,n)=>e(a,n)||te.comparator(a.key,n.key):(a,n)=>te.comparator(a.key,n.key),this.keyedMap=Tc(),this.sortedSet=new nt(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let a=this.keyedMap.get(e);return a?this.sortedSet.indexOf(a):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((a,n)=>(e(a),!1)))}add(e){let a=this.delete(e.key);return a.copy(a.keyedMap.insert(e.key,e),a.sortedSet.insert(e,null))}delete(e){let a=this.get(e);return a?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(a)):this}isEqual(e){if(!(e instanceof t)||this.size!==e.size)return!1;let a=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;a.hasNext();){let r=a.getNext().key,i=n.getNext().key;if(!r.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach((a=>{e.push(a.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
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
 */var Op=class{constructor(){this.ga=new nt(te.comparator)}track(e){let a=e.doc.key,n=this.ga.get(a);n?e.type!==0&&n.type===3?this.ga=this.ga.insert(a,e):e.type===3&&n.type!==1?this.ga=this.ga.insert(a,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.ga=this.ga.insert(a,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.ga=this.ga.insert(a,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.ga=this.ga.remove(a):e.type===1&&n.type===2?this.ga=this.ga.insert(a,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.ga=this.ga.insert(a,{type:2,doc:e.doc}):ee(63341,{Rt:e,pa:n}):this.ga=this.ga.insert(a,e)}ya(){let e=[];return this.ga.inorderTraversal(((a,n)=>{e.push(n)})),e}},Sl=class t{constructor(e,a,n,r,i,o,l,u,c){this.query=e,this.docs=a,this.oldDocs=n,this.docChanges=r,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=l,this.excludesMetadataChanges=u,this.hasCachedResults=c}static fromInitialDocuments(e,a,n,r,i){let o=[];return a.forEach((l=>{o.push({type:0,doc:l})})),new t(e,a,Mp.emptySet(a),o,n,r,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Qp(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let a=this.docChanges,n=e.docChanges;if(a.length!==n.length)return!1;for(let r=0;r<a.length;r++)if(a[r].type!==n[r].type||!a[r].doc.isEqual(n[r].doc))return!1;return!0}};/**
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
 */var K0=class{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some((e=>e.Da()))}},W0=class{constructor(){this.queries=WT(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(a,n){let r=ue(a),i=r.queries;r.queries=WT(),i.forEach(((o,l)=>{for(let u of l.Sa)u.onError(n)}))})(this,new Y(F.ABORTED,"Firestore shutting down"))}};function WT(){return new br((t=>NE(t)),Qp)}async function k1(t,e){let a=ue(t),n=3,r=e.query,i=a.queries.get(r);i?!i.ba()&&e.Da()&&(n=2):(i=new K0,n=e.Da()?0:1);try{switch(n){case 0:i.wa=await a.onListen(r,!0);break;case 1:i.wa=await a.onListen(r,!1);break;case 2:await a.onFirstRemoteStoreListen(r)}}catch(o){let l=A1(o,`Initialization of query '${ol(e.query)}' failed`);return void e.onError(l)}a.queries.set(r,i),i.Sa.push(e),e.va(a.onlineState),i.wa&&e.Fa(i.wa)&&D1(a)}async function R1(t,e){let a=ue(t),n=e.query,r=3,i=a.queries.get(n);if(i){let o=i.Sa.indexOf(e);o>=0&&(i.Sa.splice(o,1),i.Sa.length===0?r=e.Da()?0:1:!i.ba()&&e.Da()&&(r=2))}switch(r){case 0:return a.queries.delete(n),a.onUnlisten(n,!0);case 1:return a.queries.delete(n),a.onUnlisten(n,!1);case 2:return a.onLastRemoteStoreUnlisten(n);default:return}}function v4(t,e){let a=ue(t),n=!1;for(let r of e){let i=r.query,o=a.queries.get(i);if(o){for(let l of o.Sa)l.Fa(r)&&(n=!0);o.wa=r}}n&&D1(a)}function I4(t,e,a){let n=ue(t),r=n.queries.get(e);if(r)for(let i of r.Sa)i.onError(a);n.queries.delete(e)}function D1(t){t.Ca.forEach((e=>{e.next()}))}var Q0,QT;(QT=Q0||(Q0={})).Ma="default",QT.Cache="cache";var Kc=class{constructor(e,a,n){this.query=e,this.xa=a,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=n||{}}Fa(e){if(!this.options.includeMetadataChanges){let n=[];for(let r of e.docChanges)r.type!==3&&n.push(r);e=new Sl(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let a=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),a=!0):this.La(e,this.onlineState)&&(this.ka(e),a=!0),this.Na=e,a}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let a=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),a=!0),a}La(e,a){if(!e.fromCache||!this.Da())return!0;let n=a!=="Offline";return(!this.options.qa||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||a==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;let a=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!a)&&this.options.includeMetadataChanges===!0}ka(e){e=Sl.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==Q0.Cache}};/**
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
 */var Vp=class{constructor(e){this.key=e}},Bp=class{constructor(e){this.key=e}},X0=class{constructor(e,a){this.query=e,this.Ya=a,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=xe(),this.mutatedKeys=xe(),this.eu=ME(e),this.tu=new Mp(this.eu)}get nu(){return this.Ya}ru(e,a){let n=a?a.iu:new Op,r=a?a.tu:this.tu,i=a?a.mutatedKeys:this.mutatedKeys,o=r,l=!1,u=this.query.limitType==="F"&&r.size===this.query.limit?r.last():null,c=this.query.limitType==="L"&&r.size===this.query.limit?r.first():null;if(e.inorderTraversal(((f,p)=>{let m=r.get(f),y=Xp(this.query,p)?p:null,E=!!m&&this.mutatedKeys.has(m.key),A=!!y&&(y.hasLocalMutations||this.mutatedKeys.has(y.key)&&y.hasCommittedMutations),T=!1;m&&y?m.data.isEqual(y.data)?E!==A&&(n.track({type:3,doc:y}),T=!0):this.su(m,y)||(n.track({type:2,doc:y}),T=!0,(u&&this.eu(y,u)>0||c&&this.eu(y,c)<0)&&(l=!0)):!m&&y?(n.track({type:0,doc:y}),T=!0):m&&!y&&(n.track({type:1,doc:m}),T=!0,(u||c)&&(l=!0)),T&&(y?(o=o.add(y),i=A?i.add(f):i.delete(f)):(o=o.delete(f),i=i.delete(f)))})),this.query.limit!==null)for(;o.size>this.query.limit;){let f=this.query.limitType==="F"?o.last():o.first();o=o.delete(f.key),i=i.delete(f.key),n.track({type:1,doc:f})}return{tu:o,iu:n,Cs:l,mutatedKeys:i}}su(e,a){return e.hasLocalMutations&&a.hasCommittedMutations&&!a.hasLocalMutations}applyChanges(e,a,n,r){let i=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;let o=e.iu.ya();o.sort(((f,p)=>(function(y,E){let A=T=>{switch(T){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ee(20277,{Rt:T})}};return A(y)-A(E)})(f.type,p.type)||this.eu(f.doc,p.doc))),this.ou(n),r=r??!1;let l=a&&!r?this._u():[],u=this.Xa.size===0&&this.current&&!r?1:0,c=u!==this.Za;return this.Za=u,o.length!==0||c?{snapshot:new Sl(this.query,e.tu,i,o,e.mutatedKeys,u===0,c,!1,!!n&&n.resumeToken.approximateByteSize()>0),au:l}:{au:l}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new Op,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach((a=>this.Ya=this.Ya.add(a))),e.modifiedDocuments.forEach((a=>{})),e.removedDocuments.forEach((a=>this.Ya=this.Ya.delete(a))),this.current=e.current)}_u(){if(!this.current)return[];let e=this.Xa;this.Xa=xe(),this.tu.forEach((n=>{this.uu(n.key)&&(this.Xa=this.Xa.add(n.key))}));let a=[];return e.forEach((n=>{this.Xa.has(n)||a.push(new Bp(n))})),this.Xa.forEach((n=>{e.has(n)||a.push(new Vp(n))})),a}cu(e){this.Ya=e.Qs,this.Xa=xe();let a=this.ru(e.documents);return this.applyChanges(a,!0)}lu(){return Sl.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}},P1="SyncEngine",Y0=class{constructor(e,a,n){this.query=e,this.targetId=a,this.view=n}},Z0=class{constructor(e){this.key=e,this.hu=!1}},J0=class{constructor(e,a,n,r,i,o){this.localStore=e,this.remoteStore=a,this.eventManager=n,this.sharedClientState=r,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Pu={},this.Tu=new br((l=>NE(l)),Qp),this.Iu=new Map,this.Eu=new Set,this.du=new nt(te.comparator),this.Au=new Map,this.Ru=new Gc,this.Vu={},this.mu=new Map,this.fu=Hc.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}};async function x4(t,e,a=!0){let n=yA(t),r,i=n.Tu.get(e);return i?(n.sharedClientState.addLocalQueryTarget(i.targetId),r=i.view.lu()):r=await fA(n,e,a,!0),r}async function b4(t,e){let a=yA(t);await fA(a,e,!0,!1)}async function fA(t,e,a,n){let r=await r4(t.localStore,Mn(e)),i=r.targetId,o=t.sharedClientState.addLocalQueryTarget(i,a),l;return n&&(l=await w4(t,e,i,o==="current",r.resumeToken)),t.isPrimaryClient&&a&&oA(t.remoteStore,r),l}async function w4(t,e,a,n,r){t.pu=(p,m,y)=>(async function(A,T,I,g){let S=T.view.ru(I);S.Cs&&(S=await HT(A.localStore,T.query,!1).then((({documents:b})=>T.view.ru(b,S))));let k=g&&g.targetChanges.get(T.targetId),V=g&&g.targetMismatches.get(T.targetId)!=null,q=T.view.applyChanges(S,A.isPrimaryClient,k,V);return YT(A,T.targetId,q.au),q.snapshot})(t,p,m,y);let i=await HT(t.localStore,e,!0),o=new X0(e,i.Qs),l=o.ru(i.documents),u=zc.createSynthesizedTargetChangeForCurrentChange(a,n&&t.onlineState!=="Offline",r),c=o.applyChanges(l,t.isPrimaryClient,u);YT(t,a,c.au);let f=new Y0(e,a,o);return t.Tu.set(e,f),t.Iu.has(a)?t.Iu.get(a).push(e):t.Iu.set(a,[e]),c.snapshot}async function S4(t,e,a){let n=ue(t),r=n.Tu.get(e),i=n.Iu.get(r.targetId);if(i.length>1)return n.Iu.set(r.targetId,i.filter((o=>!Qp(o,e)))),void n.Tu.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(r.targetId),n.sharedClientState.isActiveQueryTarget(r.targetId)||await D0(n.localStore,r.targetId,!1).then((()=>{n.sharedClientState.clearQueryState(r.targetId),a&&C1(n.remoteStore,r.targetId),$0(n,r.targetId)})).catch(kl)):($0(n,r.targetId),await D0(n.localStore,r.targetId,!0))}async function _4(t,e){let a=ue(t),n=a.Tu.get(e),r=a.Iu.get(n.targetId);a.isPrimaryClient&&r.length===1&&(a.sharedClientState.removeLocalQueryTarget(n.targetId),C1(a.remoteStore,n.targetId))}async function C4(t,e,a){let n=D4(t);try{let r=await(function(o,l){let u=ue(o),c=xt.now(),f=l.reduce(((y,E)=>y.add(E.key)),xe()),p,m;return u.persistence.runTransaction("Locally write mutations","readwrite",(y=>{let E=wr(),A=xe();return u.Ns.getEntries(y,f).next((T=>{E=T,E.forEach(((I,g)=>{g.isValidDocument()||(A=A.add(I))}))})).next((()=>u.localDocuments.getOverlayedDocuments(y,E))).next((T=>{p=T;let I=[];for(let g of l){let S=kO(g,p.get(g.key).overlayedDocument);S!=null&&I.push(new Bn(g.key,S,EE(S.value.mapValue),an.exists(!0)))}return u.mutationQueue.addMutationBatch(y,c,I,l)})).next((T=>{m=T;let I=T.applyToLocalDocumentSet(p,A);return u.documentOverlayCache.saveOverlays(y,T.batchId,I)}))})).then((()=>({batchId:m.batchId,changes:VE(p)})))})(n.localStore,e);n.sharedClientState.addPendingMutation(r.batchId),(function(o,l,u){let c=o.Vu[o.currentUser.toKey()];c||(c=new nt(Ie)),c=c.insert(l,u),o.Vu[o.currentUser.toKey()]=c})(n,r.batchId,a),await ed(n,r.changes),await Jp(n.remoteStore)}catch(r){let i=A1(r,"Failed to persist write");a.reject(i)}}async function hA(t,e){let a=ue(t);try{let n=await t4(a.localStore,e);e.targetChanges.forEach(((r,i)=>{let o=a.Au.get(i);o&&(_e(r.addedDocuments.size+r.modifiedDocuments.size+r.removedDocuments.size<=1,22616),r.addedDocuments.size>0?o.hu=!0:r.modifiedDocuments.size>0?_e(o.hu,14607):r.removedDocuments.size>0&&(_e(o.hu,42227),o.hu=!1))})),await ed(a,n,e)}catch(n){await kl(n)}}function XT(t,e,a){let n=ue(t);if(n.isPrimaryClient&&a===0||!n.isPrimaryClient&&a===1){let r=[];n.Tu.forEach(((i,o)=>{let l=o.view.va(e);l.snapshot&&r.push(l.snapshot)})),(function(o,l){let u=ue(o);u.onlineState=l;let c=!1;u.queries.forEach(((f,p)=>{for(let m of p.Sa)m.va(l)&&(c=!0)})),c&&D1(u)})(n.eventManager,e),r.length&&n.Pu.H_(r),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function L4(t,e,a){let n=ue(t);n.sharedClientState.updateQueryState(e,"rejected",a);let r=n.Au.get(e),i=r&&r.key;if(i){let o=new nt(te.comparator);o=o.insert(i,Va.newNoDocument(i,le.min()));let l=xe().add(i),u=new wp(le.min(),new Map,new nt(Ie),o,l);await hA(n,u),n.du=n.du.remove(i),n.Au.delete(e),N1(n)}else await D0(n.localStore,e,!1).then((()=>$0(n,e,a))).catch(kl)}async function T4(t,e){let a=ue(t),n=e.batch.batchId;try{let r=await e4(a.localStore,e);mA(a,n,null),pA(a,n),a.sharedClientState.updateMutationState(n,"acknowledged"),await ed(a,r)}catch(r){await kl(r)}}async function E4(t,e,a){let n=ue(t);try{let r=await(function(o,l){let u=ue(o);return u.persistence.runTransaction("Reject batch","readwrite-primary",(c=>{let f;return u.mutationQueue.lookupMutationBatch(c,l).next((p=>(_e(p!==null,37113),f=p.keys(),u.mutationQueue.removeMutationBatch(c,p)))).next((()=>u.mutationQueue.performConsistencyCheck(c))).next((()=>u.documentOverlayCache.removeOverlaysForBatchId(c,f,l))).next((()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(c,f))).next((()=>u.localDocuments.getDocuments(c,f)))}))})(n.localStore,e);mA(n,e,a),pA(n,e),n.sharedClientState.updateMutationState(e,"rejected",a),await ed(n,r)}catch(r){await kl(r)}}function pA(t,e){(t.mu.get(e)||[]).forEach((a=>{a.resolve()})),t.mu.delete(e)}function mA(t,e,a){let n=ue(t),r=n.Vu[n.currentUser.toKey()];if(r){let i=r.get(e);i&&(a?i.reject(a):i.resolve(),r=r.remove(e)),n.Vu[n.currentUser.toKey()]=r}}function $0(t,e,a=null){t.sharedClientState.removeLocalQueryTarget(e);for(let n of t.Iu.get(e))t.Tu.delete(n),a&&t.Pu.yu(n,a);t.Iu.delete(e),t.isPrimaryClient&&t.Ru.jr(e).forEach((n=>{t.Ru.containsKey(n)||gA(t,n)}))}function gA(t,e){t.Eu.delete(e.path.canonicalString());let a=t.du.get(e);a!==null&&(C1(t.remoteStore,a),t.du=t.du.remove(e),t.Au.delete(a),N1(t))}function YT(t,e,a){for(let n of a)n instanceof Vp?(t.Ru.addReference(n.key,e),A4(t,n)):n instanceof Bp?(J(P1,"Document no longer in limbo: "+n.key),t.Ru.removeReference(n.key,e),t.Ru.containsKey(n.key)||gA(t,n.key)):ee(19791,{wu:n})}function A4(t,e){let a=e.key,n=a.path.canonicalString();t.du.get(a)||t.Eu.has(n)||(J(P1,"New document in limbo: "+a),t.Eu.add(n),N1(t))}function N1(t){for(;t.Eu.size>0&&t.du.size<t.maxConcurrentLimboResolutions;){let e=t.Eu.values().next().value;t.Eu.delete(e);let a=new te(We.fromString(e)),n=t.fu.next();t.Au.set(n,new Z0(a)),t.du=t.du.insert(a,n),oA(t.remoteStore,new qc(Mn(Wp(a.path)),n,"TargetPurposeLimboResolution",hl.ce))}}async function ed(t,e,a){let n=ue(t),r=[],i=[],o=[];n.Tu.isEmpty()||(n.Tu.forEach(((l,u)=>{o.push(n.pu(u,e,a).then((c=>{if((c||a)&&n.isPrimaryClient){let f=c?!c.fromCache:a?.targetChanges.get(u.targetId)?.current;n.sharedClientState.updateQueryState(u.targetId,f?"current":"not-current")}if(c){r.push(c);let f=E0.As(u.targetId,c);i.push(f)}})))})),await Promise.all(o),n.Pu.H_(r),await(async function(u,c){let f=ue(u);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",(p=>H.forEach(c,(m=>H.forEach(m.Es,(y=>f.persistence.referenceDelegate.addReference(p,m.targetId,y))).next((()=>H.forEach(m.ds,(y=>f.persistence.referenceDelegate.removeReference(p,m.targetId,y)))))))))}catch(p){if(!Rl(p))throw p;J(_1,"Failed to update sequence numbers: "+p)}for(let p of c){let m=p.targetId;if(!p.fromCache){let y=f.Ms.get(m),E=y.snapshotVersion,A=y.withLastLimboFreeSnapshotVersion(E);f.Ms=f.Ms.insert(m,A)}}})(n.localStore,i))}async function k4(t,e){let a=ue(t);if(!a.currentUser.isEqual(e)){J(P1,"User change. New user:",e.toKey());let n=await rA(a.localStore,e);a.currentUser=e,(function(i,o){i.mu.forEach((l=>{l.forEach((u=>{u.reject(new Y(F.CANCELLED,o))}))})),i.mu.clear()})(a,"'waitForPendingWrites' promise is rejected due to a user change."),a.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await ed(a,n.Ls)}}function R4(t,e){let a=ue(t),n=a.Au.get(e);if(n&&n.hu)return xe().add(n.key);{let r=xe(),i=a.Iu.get(e);if(!i)return r;for(let o of i){let l=a.Tu.get(o);r=r.unionWith(l.view.nu)}return r}}function yA(t){let e=ue(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=hA.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=R4.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=L4.bind(null,e),e.Pu.H_=v4.bind(null,e.eventManager),e.Pu.yu=I4.bind(null,e.eventManager),e}function D4(t){let e=ue(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=T4.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=E4.bind(null,e),e}var _l=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Yp(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,a){return null}Mu(e,a){return null}vu(e){return $O(this.persistence,new k0,e.initialUser,this.serializer)}Cu(e){return new Ap(T0.mi,this.serializer)}Du(e){return new P0}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};_l.provider={build:()=>new _l};var e1=class extends _l{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,a){_e(this.persistence.referenceDelegate instanceof kp,46915);let n=this.persistence.referenceDelegate.garbageCollector;return new p0(n,e.asyncQueue,a)}Cu(e){let a=this.cacheSizeBytes!==void 0?tn.withCacheSize(this.cacheSizeBytes):tn.DEFAULT;return new Ap((n=>kp.mi(n,a)),this.serializer)}};var Wc=class{async initialize(e,a){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(a),this.remoteStore=this.createRemoteStore(a),this.eventManager=this.createEventManager(a),this.syncEngine=this.createSyncEngine(a,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>XT(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=k4.bind(null,this.syncEngine),await y4(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new W0})()}createDatastore(e){let a=Yp(e.databaseInfo.databaseId),n=(function(i){return new B0(i)})(e.databaseInfo);return(function(i,o,l,u){return new q0(i,o,l,u)})(e.authCredentials,e.appCheckCredentials,n,a)}createRemoteStore(e){return(function(n,r,i,o,l){return new G0(n,r,i,o,l)})(this.localStore,this.datastore,e.asyncQueue,(a=>XT(this.syncEngine,a,0)),(function(){return Dp.v()?new Dp:new N0})())}createSyncEngine(e,a){return(function(r,i,o,l,u,c,f){let p=new J0(r,i,o,l,u,c);return f&&(p.gu=!0),p})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,a)}async terminate(){await(async function(a){let n=ue(a);J(Oo,"RemoteStore shutting down."),n.Ea.add(5),await $c(n),n.Aa.shutdown(),n.Ra.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};Wc.provider={build:()=>new Wc};/**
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
 */var Qc=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):vr("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,a){setTimeout((()=>{this.muted||e(a)}),0)}};/**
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
 */var t1=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new Y(F.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let a=await(async function(r,i){let o=ue(r),l={documents:i.map((p=>Tp(o.serializer,p)))},u=await o.Ho("BatchGetDocuments",o.serializer.databaseId,We.emptyPath(),l,i.length),c=new Map;u.forEach((p=>{let m=UO(o.serializer,p);c.set(m.key.toString(),m)}));let f=[];return i.forEach((p=>{let m=c.get(p.toString());_e(!!m,55234,{key:p}),f.push(m)})),f})(this.datastore,e);return a.forEach((n=>this.recordVersion(n))),a}set(e,a){this.write(a.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,a){try{this.write(a.toMutation(e,this.preconditionForUpdate(e)))}catch(n){this.lastTransactionError=n}this.writtenDocs.add(e.toString())}delete(e){this.write(new Fc(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach((a=>{e.delete(a.key.toString())})),e.forEach(((a,n)=>{let r=te.fromPath(n);this.mutations.push(new bp(r,this.precondition(r)))})),await(async function(n,r){let i=ue(n),o={writes:r.map((l=>JE(i.serializer,l)))};await i.Go("Commit",i.serializer.databaseId,We.emptyPath(),o)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let a;if(e.isFoundDocument())a=e.version;else{if(!e.isNoDocument())throw ee(50498,{Gu:e.constructor.name});a=le.min()}let n=this.readVersions.get(e.key.toString());if(n){if(!a.isEqual(n))throw new Y(F.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),a)}precondition(e){let a=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&a?a.isEqual(le.min())?an.exists(!1):an.updateTime(a):an.none()}preconditionForUpdate(e){let a=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&a){if(a.isEqual(le.min()))throw new Y(F.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return an.updateTime(a)}return an.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};/**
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
 */var a1=class{constructor(e,a,n,r,i){this.asyncQueue=e,this.datastore=a,this.options=n,this.updateFunction=r,this.deferred=i,this.zu=n.maxAttempts,this.M_=new jc(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_((async()=>{let e=new t1(this.datastore),a=this.Hu(e);a&&a.then((n=>{this.asyncQueue.enqueueAndForget((()=>e.commit().then((()=>{this.deferred.resolve(n)})).catch((r=>{this.Yu(r)}))))})).catch((n=>{this.Yu(n)}))}))}Hu(e){try{let a=this.updateFunction(e);return!Jc(a)&&a.catch&&a.then?a:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(a){return this.deferred.reject(a),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget((()=>(this.Ju(),Promise.resolve())))):this.deferred.reject(e)}Zu(e){if(e?.name==="FirebaseError"){let a=e.code;return a==="aborted"||a==="failed-precondition"||a==="already-exists"||!KE(a)}return!1}};/**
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
 */var Ai="FirestoreClient",n1=class{constructor(e,a,n,r,i){this.authCredentials=e,this.appCheckCredentials=a,this.asyncQueue=n,this.databaseInfo=r,this.user=Jt.UNAUTHENTICATED,this.clientId=Mc.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(n,(async o=>{J(Ai,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o})),this.appCheckCredentials.start(n,(o=>(J(Ai,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new rn;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(a){let n=A1(a,"Failed to shutdown persistence");e.reject(n)}})),e.promise}};async function EI(t,e){t.asyncQueue.verifyOperationInProgress(),J(Ai,"Initializing OfflineComponentProvider");let a=t.configuration;await e.initialize(a);let n=a.initialUser;t.setCredentialChangeListener((async r=>{n.isEqual(r)||(await rA(e.localStore,r),n=r)})),e.persistence.setDatabaseDeletedListener((()=>t.terminate())),t._offlineComponents=e}async function ZT(t,e){t.asyncQueue.verifyOperationInProgress();let a=await P4(t);J(Ai,"Initializing OnlineComponentProvider"),await e.initialize(a,t.configuration),t.setCredentialChangeListener((n=>KT(e.remoteStore,n))),t.setAppCheckTokenChangeListener(((n,r)=>KT(e.remoteStore,r))),t._onlineComponents=e}async function P4(t){if(!t._offlineComponents)if(t._uninitializedComponentsProvider){J(Ai,"Using user provided OfflineComponentProvider");try{await EI(t,t._uninitializedComponentsProvider._offline)}catch(e){let a=e;if(!(function(r){return r.name==="FirebaseError"?r.code===F.FAILED_PRECONDITION||r.code===F.UNIMPLEMENTED:!(typeof DOMException<"u"&&r instanceof DOMException)||r.code===22||r.code===20||r.code===11})(a))throw a;Nc("Error using user provided cache. Falling back to memory cache: "+a),await EI(t,new _l)}}else J(Ai,"Using default OfflineComponentProvider"),await EI(t,new e1(void 0));return t._offlineComponents}async function M1(t){return t._onlineComponents||(t._uninitializedComponentsProvider?(J(Ai,"Using user provided OnlineComponentProvider"),await ZT(t,t._uninitializedComponentsProvider._online)):(J(Ai,"Using default OnlineComponentProvider"),await ZT(t,new Wc))),t._onlineComponents}function N4(t){return M1(t).then((e=>e.syncEngine))}function M4(t){return M1(t).then((e=>e.datastore))}async function Up(t){let e=await M1(t),a=e.eventManager;return a.onListen=x4.bind(null,e.syncEngine),a.onUnlisten=S4.bind(null,e.syncEngine),a.onFirstRemoteStoreListen=b4.bind(null,e.syncEngine),a.onLastRemoteStoreUnlisten=_4.bind(null,e.syncEngine),a}function O4(t,e,a={}){let n=new rn;return t.asyncQueue.enqueueAndForget((async()=>(function(i,o,l,u,c){let f=new Qc({next:m=>{f.Nu(),o.enqueueAndForget((()=>R1(i,p)));let y=m.docs.has(l);!y&&m.fromCache?c.reject(new Y(F.UNAVAILABLE,"Failed to get document because the client is offline.")):y&&m.fromCache&&u&&u.source==="server"?c.reject(new Y(F.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):c.resolve(m)},error:m=>c.reject(m)}),p=new Kc(Wp(l.path),f,{includeMetadataChanges:!0,qa:!0});return k1(i,p)})(await Up(t),t.asyncQueue,e,a,n))),n.promise}function V4(t,e,a={}){let n=new rn;return t.asyncQueue.enqueueAndForget((async()=>(function(i,o,l,u,c){let f=new Qc({next:m=>{f.Nu(),o.enqueueAndForget((()=>R1(i,p))),m.fromCache&&u.source==="server"?c.reject(new Y(F.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):c.resolve(m)},error:m=>c.reject(m)}),p=new Kc(l,f,{includeMetadataChanges:!0,qa:!0});return k1(i,p)})(await Up(t),t.asyncQueue,e,a,n))),n.promise}/**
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
 */function vA(t){let e={};return t.timeoutSeconds!==void 0&&(e.timeoutSeconds=t.timeoutSeconds),e}/**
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
 */var JT=new Map;/**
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
 */var B4="firestore.googleapis.com",$T=!0,Fp=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new Y(F.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=B4,this.ssl=$T}else this.host=e.host,this.ssl=e.ssl??$T;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=aA;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<nA)throw new Y(F.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}WM("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=vA(e.experimentalLongPollingOptions??{}),(function(n){if(n.timeoutSeconds!==void 0){if(isNaN(n.timeoutSeconds))throw new Y(F.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (must not be NaN)`);if(n.timeoutSeconds<5)throw new Y(F.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (minimum allowed value is 5)`);if(n.timeoutSeconds>30)throw new Y(F.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(n,r){return n.timeoutSeconds===r.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},Xc=class{constructor(e,a,n,r){this._authCredentials=e,this._appCheckCredentials=a,this._databaseId=n,this._app=r,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Fp({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new Y(F.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new Y(F.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Fp(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(n){if(!n)return new kI;switch(n.type){case"firstParty":return new PI(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new Y(F.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(a){let n=JT.get(a);n&&(J("ComponentProvider","Removing Datastore"),JT.delete(a),n.terminate())})(this),Promise.resolve()}};/**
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
 */var Yc=class t{constructor(e,a,n){this.converter=a,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new t(this.firestore,e,this._query)}},Ot=class t{constructor(e,a,n){this.converter=a,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Si(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new t(this.firestore,e,this._key)}toJSON(){return{type:t._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,a,n){if(Zc(a,t._jsonSchema))return new t(e,n||null,new te(We.fromString(a.referencePath)))}};Ot._jsonSchemaVersion="firestore/documentReference/1.0",Ot._jsonSchema={type:It("string",Ot._jsonSchemaVersion),referencePath:It("string")};var Si=class t extends Yc{constructor(e,a,n){super(e,a,Wp(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Ot(this.firestore,null,new te(e))}withConverter(e){return new t(this.firestore,e,this._path)}};function $p(t,e,...a){if(t=gt(t),rE("collection","path",e),t instanceof Xc){let n=We.fromString(e,...a);return IT(n),new Si(t,null,n)}{if(!(t instanceof Ot||t instanceof Si))throw new Y(F.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=t._path.child(We.fromString(e,...a));return IT(n),new Si(t.firestore,null,n)}}function pn(t,e,...a){if(t=gt(t),arguments.length===1&&(e=Mc.newId()),rE("doc","path",e),t instanceof Xc){let n=We.fromString(e,...a);return vT(n),new Ot(t,null,new te(n))}{if(!(t instanceof Ot||t instanceof Si))throw new Y(F.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=t._path.child(We.fromString(e,...a));return vT(n),new Ot(t.firestore,t instanceof Si?t.converter:null,new te(n))}}/**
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
 */var eE="AsyncQueue",zp=class{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new jc(this,"async_queue_retry"),this._c=()=>{let n=TI();n&&J(eE,"Visibility state changed to "+n.visibilityState),this.M_.w_()},this.ac=e;let a=TI();a&&typeof a.addEventListener=="function"&&a.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;let a=TI();a&&typeof a.removeEventListener=="function"&&a.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise((()=>{}));let a=new rn;return this.cc((()=>this.ec&&this.sc?Promise.resolve():(e().then(a.resolve,a.reject),a.promise))).then((()=>a.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Xu.push(e),this.lc())))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!Rl(e))throw e;J(eE,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_((()=>this.lc()))}}cc(e){let a=this.ac.then((()=>(this.rc=!0,e().catch((n=>{throw this.nc=n,this.rc=!1,vr("INTERNAL UNHANDLED ERROR: ",tE(n)),n})).then((n=>(this.rc=!1,n))))));return this.ac=a,a}enqueueAfterDelay(e,a,n){this.uc(),this.oc.indexOf(e)>-1&&(a=0);let r=j0.createAndSchedule(this,e,a,n,(i=>this.hc(i)));return this.tc.push(r),r}uc(){this.nc&&ee(47125,{Pc:tE(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(let a of this.tc)if(a.timerId===e)return!0;return!1}Ec(e){return this.Tc().then((()=>{this.tc.sort(((a,n)=>a.targetTimeMs-n.targetTimeMs));for(let a of this.tc)if(a.skipDelay(),e!=="all"&&a.timerId===e)break;return this.Tc()}))}dc(e){this.oc.push(e)}hc(e){let a=this.tc.indexOf(e);this.tc.splice(a,1)}};function tE(t){let e=t.message||"";return t.stack&&(e=t.stack.includes(t.message)?t.stack:t.message+`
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
 */function aE(t){return(function(a,n){if(typeof a!="object"||a===null)return!1;let r=a;for(let i of n)if(i in r&&typeof r[i]=="function")return!0;return!1})(t,["next","error","complete"])}/**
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
 */var Sr=class extends Xc{constructor(e,a,n,r){super(e,a,n,r),this.type="firestore",this._queue=new zp,this._persistenceKey=r?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new zp(e),this._firestoreClient=void 0,await e}}};function IA(t,e,a){a||(a=vp);let n=Dh(t,"firestore");if(n.isInitialized(a)){let r=n.getImmediate({identifier:a}),i=n.getOptions(a);if(mi(i,e))return r;throw new Y(F.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new Y(F.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<nA)throw new Y(F.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&Ys(e.host)&&Cv(e.host),n.initialize({options:e,instanceIdentifier:a})}function td(t){if(t._terminated)throw new Y(F.FAILED_PRECONDITION,"The client has already been terminated.");return t._firestoreClient||U4(t),t._firestoreClient}function U4(t){let e=t._freezeSettings(),a=(function(r,i,o,l){return new BI(r,i,o,l.host,l.ssl,l.experimentalForceLongPolling,l.experimentalAutoDetectLongPolling,vA(l.experimentalLongPollingOptions),l.useFetchStreams,l.isUsingEmulator)})(t._databaseId,t._app?.options.appId||"",t._persistenceKey,e);t._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(t._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),t._firestoreClient=new n1(t._authCredentials,t._appCheckCredentials,t._queue,a,t._componentsProvider&&(function(r){let i=r?._online.build();return{_offline:r?._offline.build(i),_online:i}})(t._componentsProvider))}/**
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
 */var yr=class t{constructor(e){this._byteString=e}static fromBase64String(e){try{return new t($t.fromBase64String(e))}catch(a){throw new Y(F.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+a)}}static fromUint8Array(e){return new t($t.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:t._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Zc(e,t._jsonSchema))return t.fromBase64String(e.bytes)}};yr._jsonSchemaVersion="firestore/bytes/1.0",yr._jsonSchema={type:It("string",yr._jsonSchemaVersion),bytes:It("string")};/**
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
 */var Cl=class{constructor(...e){for(let a=0;a<e.length;++a)if(e[a].length===0)throw new Y(F.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Ma(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};/**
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
 */var Ll=class{constructor(e){this._methodName=e}};/**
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
 */var _i=class t{constructor(e,a){if(!isFinite(e)||e<-90||e>90)throw new Y(F.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(a)||a<-180||a>180)throw new Y(F.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+a);this._lat=e,this._long=a}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Ie(this._lat,e._lat)||Ie(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:t._jsonSchemaVersion}}static fromJSON(e){if(Zc(e,t._jsonSchema))return new t(e.latitude,e.longitude)}};_i._jsonSchemaVersion="firestore/geoPoint/1.0",_i._jsonSchema={type:It("string",_i._jsonSchemaVersion),latitude:It("number"),longitude:It("number")};/**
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
 */var Ci=class t{constructor(e){this._values=(e||[]).map((a=>a))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(n,r){if(n.length!==r.length)return!1;for(let i=0;i<n.length;++i)if(n[i]!==r[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:t._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Zc(e,t._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((a=>typeof a=="number")))return new t(e.vectorValues);throw new Y(F.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Ci._jsonSchemaVersion="firestore/vectorValue/1.0",Ci._jsonSchema={type:It("string",Ci._jsonSchemaVersion),vectorValues:It("object")};/**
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
 */var F4=/^__.*__$/,r1=class{constructor(e,a,n){this.data=e,this.fieldMask=a,this.fieldTransforms=n}toMutation(e,a){return this.fieldMask!==null?new Bn(e,this.data,this.fieldMask,a,this.fieldTransforms):new Mo(e,this.data,a,this.fieldTransforms)}},qp=class{constructor(e,a,n){this.data=e,this.fieldMask=a,this.fieldTransforms=n}toMutation(e,a){return new Bn(e,this.data,this.fieldMask,a,this.fieldTransforms)}};function xA(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ee(40011,{Ac:t})}}var i1=class t{constructor(e,a,n,r,i,o){this.settings=e,this.databaseId=a,this.serializer=n,this.ignoreUndefinedProperties=r,i===void 0&&this.Rc(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new t({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){let a=this.path?.child(e),n=this.Vc({path:a,fc:!1});return n.gc(e),n}yc(e){let a=this.path?.child(e),n=this.Vc({path:a,fc:!1});return n.Rc(),n}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return Gp(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find((a=>e.isPrefixOf(a)))!==void 0||this.fieldTransforms.find((a=>e.isPrefixOf(a.field)))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(xA(this.Ac)&&F4.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}},o1=class{constructor(e,a,n){this.databaseId=e,this.ignoreUndefinedProperties=a,this.serializer=n||Yp(e)}Cc(e,a,n,r=!1){return new i1({Ac:e,methodName:a,Dc:n,path:Ma.emptyPath(),fc:!1,bc:r},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function bA(t){let e=t._freezeSettings(),a=Yp(t._databaseId);return new o1(t._databaseId,!!e.ignoreUndefinedProperties,a)}function wA(t,e,a,n,r,i={}){let o=t.Cc(i.merge||i.mergeFields?2:0,e,a,r);O1("Data must be an object, but it was:",o,n);let l=SA(n,o),u,c;if(i.merge)u=new nn(o.fieldMask),c=o.fieldTransforms;else if(i.mergeFields){let f=[];for(let p of i.mergeFields){let m=l1(e,p,a);if(!o.contains(m))throw new Y(F.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);CA(f,m)||f.push(m)}u=new nn(f),c=o.fieldTransforms.filter((p=>u.covers(p.field)))}else u=null,c=o.fieldTransforms;return new r1(new ya(l),u,c)}var Hp=class t extends Ll{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof t}};var s1=class t extends Ll{_toFieldTransform(e){return new JI(e.path,new Do)}isEqual(e){return e instanceof t}};function z4(t,e,a,n){let r=t.Cc(1,e,a);O1("Data must be an object, but it was:",r,n);let i=[],o=ya.empty();ki(n,((u,c)=>{let f=V1(e,u,a);c=gt(c);let p=r.yc(f);if(c instanceof Hp)i.push(f);else{let m=em(c,p);m!=null&&(i.push(f),o.set(f,m))}}));let l=new nn(i);return new qp(o,l,r.fieldTransforms)}function q4(t,e,a,n,r,i){let o=t.Cc(1,e,a),l=[l1(e,n,a)],u=[r];if(i.length%2!=0)throw new Y(F.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<i.length;m+=2)l.push(l1(e,i[m])),u.push(i[m+1]);let c=[],f=ya.empty();for(let m=l.length-1;m>=0;--m)if(!CA(c,l[m])){let y=l[m],E=u[m];E=gt(E);let A=o.yc(y);if(E instanceof Hp)c.push(y);else{let T=em(E,A);T!=null&&(c.push(y),f.set(y,T))}}let p=new nn(c);return new qp(f,p,o.fieldTransforms)}function em(t,e){if(_A(t=gt(t)))return O1("Unsupported field value:",e,t),SA(t,e);if(t instanceof Ll)return(function(n,r){if(!xA(r.Ac))throw r.Sc(`${n._methodName}() can only be used with update() and set()`);if(!r.path)throw r.Sc(`${n._methodName}() is not currently supported inside arrays`);let i=n._toFieldTransform(r);i&&r.fieldTransforms.push(i)})(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return(function(n,r){let i=[],o=0;for(let l of n){let u=em(l,r.wc(o));u==null&&(u={nullValue:"NULL_VALUE"}),i.push(u),o++}return{arrayValue:{values:i}}})(t,e)}return(function(n,r){if((n=gt(n))===null)return{nullValue:"NULL_VALUE"};if(typeof n=="number")return CO(r.serializer,n);if(typeof n=="boolean")return{booleanValue:n};if(typeof n=="string")return{stringValue:n};if(n instanceof Date){let i=xt.fromDate(n);return{timestampValue:Lp(r.serializer,i)}}if(n instanceof xt){let i=new xt(n.seconds,1e3*Math.floor(n.nanoseconds/1e3));return{timestampValue:Lp(r.serializer,i)}}if(n instanceof _i)return{geoPointValue:{latitude:n.latitude,longitude:n.longitude}};if(n instanceof yr)return{bytesValue:QE(r.serializer,n._byteString)};if(n instanceof Ot){let i=r.databaseId,o=n.firestore._databaseId;if(!o.isEqual(i))throw r.Sc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:S1(n.firestore._databaseId||r.databaseId,n._key.path)}}if(n instanceof Ci)return(function(o,l){return{mapValue:{fields:{[y1]:{stringValue:v1},[pl]:{arrayValue:{values:o.toArray().map((c=>{if(typeof c!="number")throw l.Sc("VectorValues must only contain numeric values.");return w1(l.serializer,c)}))}}}}}})(n,r);throw r.Sc(`Unsupported field value: ${p1(n)}`)})(t,e)}function SA(t,e){let a={};return xE(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):ki(t,((n,r)=>{let i=em(r,e.mc(n));i!=null&&(a[n]=i)})),{mapValue:{fields:a}}}function _A(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof xt||t instanceof _i||t instanceof yr||t instanceof Ot||t instanceof Ll||t instanceof Ci)}function O1(t,e,a){if(!_A(a)||!iE(a)){let n=p1(a);throw n==="an object"?e.Sc(t+" a custom object"):e.Sc(t+" "+n)}}function l1(t,e,a){if((e=gt(e))instanceof Cl)return e._internalPath;if(typeof e=="string")return V1(t,e);throw Gp("Field path arguments must be of type string or ",t,!1,void 0,a)}var H4=new RegExp("[~\\*/\\[\\]]");function V1(t,e,a){if(e.search(H4)>=0)throw Gp(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,a);try{return new Cl(...e.split("."))._internalPath}catch{throw Gp(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,a)}}function Gp(t,e,a,n,r){let i=n&&!n.isEmpty(),o=r!==void 0,l=`Function ${e}() called with invalid data`;a&&(l+=" (via `toFirestore()`)"),l+=". ";let u="";return(i||o)&&(u+=" (found",i&&(u+=` in field ${n}`),o&&(u+=` in document ${r}`),u+=")"),new Y(F.INVALID_ARGUMENT,l+t+u)}function CA(t,e){return t.some((a=>a.isEqual(e)))}/**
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
 */var Tl=class{constructor(e,a,n,r,i){this._firestore=e,this._userDataWriter=a,this._key=n,this._document=r,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new Ot(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new u1(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let a=this._document.data.field(LA("DocumentSnapshot.get",e));if(a!==null)return this._userDataWriter.convertValue(a)}}},u1=class extends Tl{data(){return super.data()}};function LA(t,e){return typeof e=="string"?V1(t,e):e instanceof Cl?e._internalPath:e._delegate._internalPath}/**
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
 */function G4(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new Y(F.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var jp=class{convertValue(e,a="none"){switch(Ti(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Ze(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,a);case 5:return e.stringValue;case 6:return this.convertBytes(xr(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,a);case 11:return this.convertObject(e.mapValue,a);case 10:return this.convertVectorValue(e.mapValue);default:throw ee(62114,{value:e})}}convertObject(e,a){return this.convertObjectMap(e.fields,a)}convertObjectMap(e,a="none"){let n={};return ki(e,((r,i)=>{n[r]=this.convertValue(i,a)})),n}convertVectorValue(e){let a=e.fields?.[pl].arrayValue?.values?.map((n=>Ze(n.doubleValue)));return new Ci(a)}convertGeoPoint(e){return new _i(Ze(e.latitude),Ze(e.longitude))}convertArray(e,a){return(e.values||[]).map((n=>this.convertValue(n,a)))}convertServerTimestamp(e,a){switch(a){case"previous":let n=Kp(e);return n==null?null:this.convertValue(n,a);case"estimate":return this.convertTimestamp(Bc(e));default:return null}}convertTimestamp(e){let a=Ir(e);return new xt(a.seconds,a.nanos)}convertDocumentKey(e,a){let n=We.fromString(e);_e(tA(n),9688,{name:e});let r=new Ip(n.get(1),n.get(3)),i=new te(n.popFirst(5));return r.isEqual(a)||vr(`Document ${i} contains a document reference within a different database (${r.projectId}/${r.database}) which is not supported. It will be treated as a reference in the current database (${a.projectId}/${a.database}) instead.`),i}};/**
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
 */function TA(t,e,a){let n;return n=t?a&&(a.merge||a.mergeFields)?t.toFirestore(e,a):t.toFirestore(e):e,n}var c1=class extends jp{constructor(e){super(),this.firestore=e}convertBytes(e){return new yr(e)}convertReference(e){let a=this.convertDocumentKey(e,this.firestore._databaseId);return new Ot(this.firestore,null,a)}};/**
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
 */var wi=class{constructor(e,a){this.hasPendingWrites=e,this.fromCache=a}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Li=class t extends Tl{constructor(e,a,n,r,i,o){super(e,a,n,r,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let a=new dl(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(a,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,a={}){if(this._document){let n=this._document.data.field(LA("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,a.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new Y(F.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,a={};return a.type=t._jsonSchemaVersion,a.bundle="",a.bundleSource="DocumentSnapshot",a.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?a:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),a.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),a)}};Li._jsonSchemaVersion="firestore/documentSnapshot/1.0",Li._jsonSchema={type:It("string",Li._jsonSchemaVersion),bundleSource:It("string","DocumentSnapshot"),bundleName:It("string"),bundle:It("string")};var dl=class extends Li{data(e={}){return super.data(e)}},Ao=class t{constructor(e,a,n,r){this._firestore=e,this._userDataWriter=a,this._snapshot=r,this.metadata=new wi(r.hasPendingWrites,r.fromCache),this.query=n}get docs(){let e=[];return this.forEach((a=>e.push(a))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,a){this._snapshot.docs.forEach((n=>{e.call(a,new dl(this._firestore,this._userDataWriter,n.key,n,new wi(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let a=!!e.includeMetadataChanges;if(a&&this._snapshot.excludesMetadataChanges)throw new Y(F.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===a||(this._cachedChanges=(function(r,i){if(r._snapshot.oldDocs.isEmpty()){let o=0;return r._snapshot.docChanges.map((l=>{let u=new dl(r._firestore,r._userDataWriter,l.doc.key,l.doc,new wi(r._snapshot.mutatedKeys.has(l.doc.key),r._snapshot.fromCache),r.query.converter);return l.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}}))}{let o=r._snapshot.oldDocs;return r._snapshot.docChanges.filter((l=>i||l.type!==3)).map((l=>{let u=new dl(r._firestore,r._userDataWriter,l.doc.key,l.doc,new wi(r._snapshot.mutatedKeys.has(l.doc.key),r._snapshot.fromCache),r.query.converter),c=-1,f=-1;return l.type!==0&&(c=o.indexOf(l.doc.key),o=o.delete(l.doc.key)),l.type!==1&&(o=o.add(l.doc),f=o.indexOf(l.doc.key)),{type:j4(l.type),doc:u,oldIndex:c,newIndex:f}}))}})(this,a),this._cachedChangesIncludeMetadataChanges=a),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new Y(F.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=t._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Mc.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let a=[],n=[],r=[];return this.docs.forEach((i=>{i._document!==null&&(a.push(i._document),n.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),r.push(i.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function j4(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ee(61501,{type:t})}}/**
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
 */Ao._jsonSchemaVersion="firestore/querySnapshot/1.0",Ao._jsonSchema={type:It("string",Ao._jsonSchemaVersion),bundleSource:It("string","QuerySnapshot"),bundleName:It("string"),bundle:It("string")};var El=class extends jp{constructor(e){super(),this.firestore=e}convertBytes(e){return new yr(e)}convertReference(e){let a=this.convertDocumentKey(e,this.firestore._databaseId);return new Ot(this.firestore,null,a)}};function ad(t){t=Pn(t,Ot);let e=Pn(t.firestore,Sr);return O4(td(e),t._key,{source:"server"}).then((a=>kA(e,t,a)))}function EA(t){t=Pn(t,Yc);let e=Pn(t.firestore,Sr),a=td(e),n=new El(e);return V4(a,t._query,{source:"server"}).then((r=>new Ao(e,n,t,r)))}function AA(t,e,a){t=Pn(t,Ot);let n=Pn(t.firestore,Sr),r=TA(t.converter,e,a);return K4(n,[wA(bA(n),"setDoc",t._key,r,t.converter!==null,a).toMutation(t._key,an.none())])}function Bo(t,...e){t=gt(t);let a={includeMetadataChanges:!1,source:"default"},n=0;typeof e[n]!="object"||aE(e[n])||(a=e[n++]);let r={includeMetadataChanges:a.includeMetadataChanges,source:a.source};if(aE(e[n])){let u=e[n];e[n]=u.next?.bind(u),e[n+1]=u.error?.bind(u),e[n+2]=u.complete?.bind(u)}let i,o,l;if(t instanceof Ot)o=Pn(t.firestore,Sr),l=Wp(t._key.path),i={next:u=>{e[n]&&e[n](kA(o,t,u))},error:e[n+1],complete:e[n+2]};else{let u=Pn(t,Yc);o=Pn(u.firestore,Sr),l=u._query;let c=new El(o);i={next:f=>{e[n]&&e[n](new Ao(o,c,u,f))},error:e[n+1],complete:e[n+2]},G4(t._query)}return(function(c,f,p,m){let y=new Qc(m),E=new Kc(f,y,p);return c.asyncQueue.enqueueAndForget((async()=>k1(await Up(c),E))),()=>{y.Nu(),c.asyncQueue.enqueueAndForget((async()=>R1(await Up(c),E)))}})(td(o),l,r,i)}function K4(t,e){return(function(n,r){let i=new rn;return n.asyncQueue.enqueueAndForget((async()=>C4(await N4(n),r,i))),i.promise})(td(t),e)}function kA(t,e,a){let n=a.docs.get(e._key),r=new El(t);return new Li(t,r,e._key,n,new wi(a.hasPendingWrites,a.fromCache),e.converter)}/**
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
 */var W4={maxAttempts:5};/**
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
 */function Ec(t,e){if((t=gt(t)).firestore!==e)throw new Y(F.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return t}/**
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
 */var d1=class{constructor(e,a){this._firestore=e,this._transaction=a,this._dataReader=bA(e)}get(e){let a=Ec(e,this._firestore),n=new c1(this._firestore);return this._transaction.lookup([a._key]).then((r=>{if(!r||r.length!==1)return ee(24041);let i=r[0];if(i.isFoundDocument())return new Tl(this._firestore,n,i.key,i,a.converter);if(i.isNoDocument())return new Tl(this._firestore,n,a._key,null,a.converter);throw ee(18433,{doc:i})}))}set(e,a,n){let r=Ec(e,this._firestore),i=TA(r.converter,a,n),o=wA(this._dataReader,"Transaction.set",r._key,i,r.converter!==null,n);return this._transaction.set(r._key,o),this}update(e,a,n,...r){let i=Ec(e,this._firestore),o;return o=typeof(a=gt(a))=="string"||a instanceof Cl?q4(this._dataReader,"Transaction.update",i._key,a,n,r):z4(this._dataReader,"Transaction.update",i._key,a),this._transaction.update(i._key,o),this}delete(e){let a=Ec(e,this._firestore);return this._transaction.delete(a._key),this}};/**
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
 */var f1=class extends d1{constructor(e,a){super(e,a),this._firestore=e}get(e){let a=Ec(e,this._firestore),n=new El(this._firestore);return super.get(e).then((r=>new Li(this._firestore,n,a._key,r._document,new wi(!1,!1),a.converter)))}};function B1(t,e,a){t=Pn(t,Sr);let n={...W4,...a};return(function(i){if(i.maxAttempts<1)throw new Y(F.INVALID_ARGUMENT,"Max attempts must be at least 1")})(n),(function(i,o,l){let u=new rn;return i.asyncQueue.enqueueAndForget((async()=>{let c=await M4(i);new a1(i.asyncQueue,c,l,o,u).ju()})),u.promise})(td(t),(r=>e(new f1(t,r))),n)}/**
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
 */function RA(){return new s1("serverTimestamp")}/**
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
 */(function(e,a=!0){(function(r){Al=r})($s),yi(new en("firestore",((n,{instanceIdentifier:r,options:i})=>{let o=n.getProvider("app").getImmediate(),l=new Sr(new RI(n.getProvider("auth-internal")),new NI(o,n.getProvider("app-check-internal")),(function(c,f){if(!Object.prototype.hasOwnProperty.apply(c.options,["projectId"]))throw new Y(F.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Ip(c.options.projectId,f)})(o,r),o);return i={useFetchStreams:a,...i},l._setSettings(i),l}),"PUBLIC").setMultipleInstances(!0)),hn(mT,gT,e),hn(mT,gT,"esm2020")})();var nm=Te(ra(),1);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var tm=(...t)=>t.filter((e,a,n)=>!!e&&e.trim()!==""&&n.indexOf(e)===a).join(" ").trim();/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var DA=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var PA=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,a,n)=>n?n.toUpperCase():a.toLowerCase());/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var U1=t=>{let e=PA(t);return e.charAt(0).toUpperCase()+e.slice(1)};var nd=Te(ra(),1);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var am={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var NA=t=>{for(let e in t)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1};var Pl=Te(ra(),1);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Q4=(0,Pl.createContext)({});var MA=()=>(0,Pl.useContext)(Q4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var OA=(0,nd.forwardRef)(({color:t,size:e,strokeWidth:a,absoluteStrokeWidth:n,className:r="",children:i,iconNode:o,...l},u)=>{let{size:c=24,strokeWidth:f=2,absoluteStrokeWidth:p=!1,color:m="currentColor",className:y=""}=MA()??{},E=n??p?Number(a??f)*24/Number(e??c):a??f;return(0,nd.createElement)("svg",{ref:u,...am,width:e??c??am.width,height:e??c??am.height,stroke:t??m,strokeWidth:E,className:tm("lucide",y,r),...!i&&!NA(l)&&{"aria-hidden":"true"},...l},[...o.map(([A,T])=>(0,nd.createElement)(A,T)),...Array.isArray(i)?i:[i]])});/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var z=(t,e)=>{let a=(0,nm.forwardRef)(({className:n,...r},i)=>(0,nm.createElement)(OA,{ref:i,iconNode:e,className:tm(`lucide-${DA(U1(t))}`,`lucide-${t}`,n),...r}));return a.displayName=U1(t),a};/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var X4=[["path",{d:"m7 7 10 10",key:"1fmybs"}],["path",{d:"M17 7v10H7",key:"6fjiku"}]],rd=z("arrow-down-right",X4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Y4=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Nl=z("arrow-left",Y4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Z4=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],id=z("arrow-right",Z4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var J4=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],Ml=z("arrow-up-right",J4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $4=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M6 12h.01M18 12h.01",key:"113zkx"}]],od=z("banknote",$4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var e3=[["path",{d:"M10 10v4",key:"1mb2ec"}],["path",{d:"M14 10v4",key:"1nt88p"}],["path",{d:"M22 14v-4",key:"14q9d5"}],["path",{d:"M6 10v4",key:"1n77qd"}],["rect",{x:"2",y:"6",width:"16",height:"12",rx:"2",key:"13zb55"}]],sd=z("battery-full",e3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var t3=[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",key:"1fyvmf"}]],ld=z("book-open",t3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var a3=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",key:"lc1i9w"}],["path",{d:"m7 16.5-4.74-2.85",key:"1o9zyk"}],["path",{d:"m7 16.5 5-3",key:"va8pkn"}],["path",{d:"M7 16.5v5.17",key:"jnp8gn"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",key:"8zsnat"}],["path",{d:"m17 16.5-5-3",key:"8arw3v"}],["path",{d:"m17 16.5 4.74-2.85",key:"8rfmw"}],["path",{d:"M17 16.5v5.17",key:"k6z78m"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",key:"1xygjf"}],["path",{d:"M12 8 7.26 5.15",key:"1vbdud"}],["path",{d:"m12 8 4.74-2.85",key:"3rx089"}],["path",{d:"M12 13.5V8",key:"1io7kd"}]],_r=z("boxes",a3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var n3=[["path",{d:"M8 2v3",key:"1ioesn"}],["path",{d:"M16 2v3",key:"otl347"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M8 13h.01",key:"1sbv64"}],["path",{d:"M12 13h.01",key:"y0uutt"}],["path",{d:"M16 13h.01",key:"wip0gl"}],["path",{d:"M8 17h.01",key:"p3bg7i"}],["path",{d:"M12 17h.01",key:"p32p05"}],["path",{d:"M16 17h.01",key:"ql8jdd"}]],ud=z("calendar-days",n3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var r3=[["path",{d:"M5 21v-6",key:"1hz6c0"}],["path",{d:"M12 21V3",key:"1lcnhd"}],["path",{d:"M19 21V9",key:"unv183"}]],Ri=z("chart-no-axes-column",r3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var i3=[["path",{d:"M12 16v5",key:"zza2cw"}],["path",{d:"M16 14.639V21",key:"1s85h0"}],["path",{d:"M20 10.656V21",key:"q45596"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15",key:"1fw8x9"}],["path",{d:"M4 18.463V21",key:"1otddq"}],["path",{d:"M8 14.656V21",key:"1t2idw"}]],cd=z("chart-no-axes-combined",i3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var o3=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],va=z("check",o3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var s3=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Cr=z("chevron-down",s3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var l3=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],dd=z("chevron-left",l3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var u3=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],fd=z("chevron-right",u3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var c3=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],hd=z("chevron-up",c3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var d3=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Di=z("circle-check",d3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var f3=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"m9 14 2 2 4-4",key:"df797q"}]],Ol=z("clipboard-check",f3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var h3=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Pi=z("copy",h3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var p3=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5v14a9 3 0 0 0 18 0V5",key:"aqi0yr"}]],pd=z("cylinder",p3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var m3=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],md=z("download",m3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var g3=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],gd=z("external-link",g3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var y3=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],Uo=z("eye-off",y3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var v3=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],yd=z("eye",v3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var I3=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]],vd=z("file-spreadsheet",I3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var x3=[["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"M3 12h18",key:"1i2n21"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}]],Ni=z("grid-2x2",x3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var b3=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],Un=z("heart",b3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var w3=[["path",{d:"M16 5h6",key:"1vod17"}],["path",{d:"M19 2v6",key:"4bpg5p"}],["path",{d:"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5",key:"1ue2ih"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}]],Vl=z("image-plus",w3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var S3=[["path",{d:"m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16",key:"9kzy35"}],["path",{d:"M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2",key:"1t0f0t"}],["circle",{cx:"13",cy:"7",r:"1",fill:"currentColor",key:"1obus6"}],["rect",{x:"8",y:"2",width:"14",height:"14",rx:"2",key:"1gvhby"}]],Id=z("images",S3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var _3=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]],xd=z("layout-grid",_3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var C3=[["circle",{cx:"12",cy:"16",r:"1",key:"1au0dj"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2",key:"6s8ecr"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3",key:"1pqi11"}]],bd=z("lock-keyhole",C3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var L3=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],Fo=z("log-out",L3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var T3=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",key:"1sd12s"}]],Bl=z("message-circle",T3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var E3=[["path",{d:"M5 12h14",key:"1ays0h"}]],Lr=z("minus",E3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var A3=[["path",{d:"M12 22V12",key:"d0xqtd"}],["path",{d:"m16 17 2 2 4-4",key:"uh5qu3"}],["path",{d:"M21 11.127V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.32-.753",key:"kpkbpo"}],["path",{d:"M3.29 7 12 12l8.71-5",key:"19ckod"}],["path",{d:"m7.5 4.27 8.997 5.148",key:"9yrvtv"}]],wd=z("package-check",A3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var k3=[["path",{d:"M12 22v-9",key:"x3hkom"}],["path",{d:"M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z",key:"2ntwy6"}],["path",{d:"M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13",key:"1pmm1c"}],["path",{d:"M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z",key:"12ttoo"}]],zo=z("package-open",k3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var R3=[["path",{d:"M12 22V12",key:"d0xqtd"}],["path",{d:"m16.5 14.5 5 5",key:"ozpm51"}],["path",{d:"m16.5 19.5 5-5",key:"syf6b9"}],["path",{d:"M21 10.5V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l.13-.074",key:"isw6gs"}],["path",{d:"M3.29 7 12 12l8.71-5",key:"19ckod"}],["path",{d:"m7.5 4.27 8.997 5.148",key:"9yrvtv"}]],qo=z("package-x",R3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var D3=[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]],Ho=z("package",D3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var P3=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]],Mi=z("pencil",P3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var N3=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Ia=z("plus",N3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var M3=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478",key:"1fwjs5"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134",key:"ehdyv1"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134",key:"1q22gi"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478",key:"r2q7qm"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],Sd=z("radio",M3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var O3=[["path",{d:"M13 16H8",key:"wsln4y"}],["path",{d:"M14 8H8",key:"1l3xfs"}],["path",{d:"M16 12H8",key:"1fr5h0"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z",key:"ycz6yz"}]],Go=z("receipt-text",O3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var V3=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],Oi=z("rotate-ccw-clock",V3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var B3=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],jo=z("rotate-ccw",B3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var U3=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]],_d=z("rotate-cw",U3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var F3=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M21 9H3",key:"1338ky"}],["path",{d:"M21 15H3",key:"9uk58r"}]],Vi=z("rows-3",F3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var z3=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Bi=z("search",z3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var q3=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Cd=z("shield-check",q3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var H3=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],Ko=z("sliders-horizontal",H3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var G3=[["path",{d:"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5",key:"slp6dd"}],["path",{d:"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244",key:"o0xfot"}],["path",{d:"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05",key:"wn3emo"}]],Ld=z("store",G3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var j3=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],Wo=z("trash-2",j3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var K3=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Fn=z("triangle-alert",K3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var W3=[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]],Td=z("upload",W3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Q3=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]],Ed=z("wallet",Q3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var X3=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],zn=z("x",X3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Y3=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]],Ad=z("zoom-in",Y3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Z3="firebase",J3="12.6.0";/**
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
 */hn(Z3,J3,"app");var on,Ba;function VA(){return typeof firebaseConfig<"u"&&!!firebaseConfig?.projectId&&!!firebaseConfig.apiKey&&!!firebaseConfig.appId&&!firebaseConfig.projectId.startsWith("YOUR_")}async function BA(t){let e=t?zv(firebaseConfig):zv(firebaseConfig,"dispo-catalog");Ba=fI(e,{persistence:t?[rp,al]:[vI,yI,rp,al]}),on=IA(e,{ignoreUndefinedProperties:!0}),await Ba.authStateReady()}function rm(){return gI(Ba)}function Tr(t){let e=t?.code;return e==="permission-denied"?"Access denied. Check the account role and the Firestore rules for this project.":e==="unavailable"||e==="auth/network-request-failed"?"Connection lost. Reconnect to the internet and try again.":e==="resource-exhausted"?"Firebase quota reached. Check Usage in the Firebase console.":e==="auth/operation-not-allowed"?"Enable Email/Password sign-in in Firebase Authentication.":e==="auth/invalid-api-key"||e==="auth/configuration-not-found"?"Check your Firebase web configuration and Authentication settings.":e==="auth/too-many-requests"?"Too many attempts. Wait a moment before trying again.":e?.startsWith("auth/")?"Sign-in failed. Check your email and password.":"Unable to load the store. Check your connection and Firebase setup."}function Qo(t){let e=t?.code;return e==="auth/admin-restricted-operation"||e==="auth/operation-not-allowed"||e==="auth/configuration-not-found"?"Guest access isn't available yet. Please check back later.":e==="permission-denied"?"The catalog couldn't be opened. Please refresh and confirm your age again.":e==="resource-exhausted"||e==="auth/too-many-requests"?"The catalog is busy. Please try again in a few minutes.":"We couldn't load the catalog. Check your connection and try again."}Fa();Fa();var Lt="Black / XBlack / Smug Pod Formula",FA=["Black Pod Formula","XBlack Pod Formula","Smug Pod Formula"],tV=new Set(FA.flatMap(t=>[Bt(t),Bt(t).replace(" pod formula","")]).concat(["x black","x black pod formula","black / xblack / smug",Bt(Lt)]));function Hn(t,e){return e==="Pods"&&tV.has(Bt(t).replace(/^x-black\b/,"xblack"))}function om(t){return Hn(t.brand,t.category)?Lt:t.brand}function Yo(t){let e=[...new Set(t.map(r=>r.unitPrice))],a=e.length===1?e[0]:null,n=a!=null?Vt(a):e.length>1?"Mixed prices":"No price set";return{common:a,label:n}}var aV=[["Blueberry","Blue Freeze"],["Yakult","Bacteria Monster"],["Matcha","Green Tokyo"],["Strawberry","Very Baguio","Strawberry Ice"],["Kool Aid","Rainbow Punch","Kool-Aid"],["Mango"],["Melon Ice Cream"],["Sea Salt Lemon"],["Pineapple Strawberry"],["Grapes","Trouble Purple","Grapes Ice"],["Watermelon","Red Pulp"],["Mixed Berries","Very More"],["Strawberry Banana","Very Money"],["Black Currant","Blackcurrant"],["Mint","Frest Menthol","Fresh Menthol"],["Banana"],["Bubblegum","Bubble Gum"],["Honey Peach"],["Lychee"]],nV=new Map(aV.flatMap(t=>t.map(e=>[Bt(e),t])));function Fl(t){if(!Hn(t.brand,t.category))return null;let e=Bt(t.variant),a=Bt(t.name),n=nV.get(e||a);return n||[t.variant||t.name]}function zl(t){let e=Fl(t);return e?"menthol-"+encodeURIComponent(Bt(e[0])):null}function zA(t){return Hn(t.brand,t.category)?FA.join(" ")+" X-Black X Black Mentholated "+(Fl(t)??[]).join(" "):""}function qA(t){let e=Fl(t);return e?(Bt(t.brand).startsWith("black")?"XBlack X-Black X Black":"")+" Mentholated "+e.join(" "):""}function HA(t){let e=new Map;for(let a of t){if(a.pending)continue;let n=zl(a)??a.id,r=e.get(n)??[];r.push(a),e.set(n,r)}return Array.from(e,([a,n])=>{let r=n[0],i=Fl(r),{stock:o,minimum:l,...u}=r;if(!i)return u;let c=n.reduce((A,T)=>A+T.stock,0),f=Array.from(new Set(n.flatMap(A=>[A.name,A.variant]).filter(A=>A&&Bt(A)!==Bt(i[0])))),p=n.filter(A=>A.stock>0),m=(p.length?p:n).flatMap(A=>A.price!=null?[A.price]:[]),y=Math.max(...n.map(A=>A.minimum)),E=n.find(A=>A.linePhoto)?.linePhoto??"";return{...u,id:a,category:"Pods",brand:Lt,name:i[0],variant:f.join(" \xB7 "),price:m.length?Math.min(...m):void 0,highPrice:m.length?Math.max(...m):void 0,linePhoto:E,photo:n.find(A=>A.photo&&A.stock>0)?.photo??n.find(A=>A.photo)?.photo??"",updated:Math.max(...n.map(A=>A.updated)),pending:n.some(A=>A.pending),sources:n.map(A=>A.id),status:Ul(c,y)}})}Fi();var Er=class extends Error{},GA=()=>crypto.randomUUID();function Ce(t,e="Review the fields before saving."){if(!t)throw new Er(e)}function xa(t,e=0,a=999999){return Ce(Number.isSafeInteger(t)&&t>=e&&t<=a),t}function Zo(t,e=0){return xa(t,e,99999999)}function ta(t,e=160,a=0){return Ce(typeof t=="string"&&t.trim().length>=a&&t.trim().length<=e),t.trim()}function lm(t){Ce(/^\d{4}-\d{2}-\d{2}$/.test(t)&&t>="2000-01-01"&&t<=sn()&&Number.isFinite(Date.parse(t))&&new Date(t).toISOString().slice(0,10)===t,"Check the sale date in Philippine time.")}function ql(t){return typeof t=="string"&&/^[A-Za-z0-9:._-]{1,220}$/.test(t)&&!t.startsWith(".")}function KA(t){Ce(typeof t=="string"&&/^data:image\/(webp|jpeg);base64,[a-zA-Z0-9+/]+=*$/.test(t)&&t.length<=85e4,"Choose a smaller WebP or JPEG photo.")}var q1=t=>JSON.parse(JSON.stringify(t)),Hl=t=>({stock:pn(t,"dispoPrivate","stock"),catalog:pn(t,"dispoCatalog","current"),event:e=>pn(t,"dispoEvents",e),photo:e=>pn(t,"dispoPhotos",e),receipt:e=>pn(t,"dispoReceipts",e)}),WA=t=>Bt(om(t)),H1=(t,e)=>e.lines.find(a=>a.brand===WA(t))?.photo||"";function iV(t){let e=HA(t.rows.filter(n=>n.visible&&!n.pending).map(n=>{let{id:r,name:i,brand:o,variant:l,art:u,category:c,stock:f,minimum:p,updated:m,photo:y}=n;return{id:r,name:i,brand:o,variant:l,art:u,category:c,stock:f,minimum:p,updated:m,photo:y,linePhoto:H1(n,t),price:n.unitPrice??void 0,status:Ul(f,p),pending:!1}})),a=[...new Set(e.flatMap(n=>[n.photo,n.linePhoto]).filter(Boolean))];return q1({items:e,photoKeys:a})}function QA(t,e,a){for(let i of a.rows)i.status=Ul(i.stock,i.minimum),i.price=i.unitPrice??void 0;let n=Hl(e),r=iV(a);for(let i of[a,r])Ce(new TextEncoder().encode(JSON.stringify(i)).length<78e4,"Inventory has reached its size limit. Contact the site owner.");t.set(n.stock,q1(a)),t.set(n.catalog,r)}function G1(t){Ce(t?.format==="dispo-bar-10"&&Array.isArray(t.stock?.rows)&&Array.isArray(t.photos)&&Array.isArray(t.events)&&Array.isArray(t.stock.lines),"Select a Dispo Bar private backup."),Ce(t.stock.rows.length>0&&t.events.length+t.photos.length<440,"Invalid backup size.");let e=new Set,a=new Set,n=new Set;for(let r of t.photos)Ce(ql(r.id)&&!a.has(r.id)),a.add(r.id),KA(r.data);for(let r of t.stock.rows)Ce(ql(r.id)&&!e.has(r.id)&&Xo.includes(r.category)&&typeof r.visible=="boolean"&&typeof r.pending=="boolean"&&(!r.photo||a.has(r.photo))),e.add(r.id),ta(r.brand,70,1),ta(r.name,80,1),ta(r.variant,100),ta(r.version,150,1),xa(r.stock),xa(r.minimum),r.cost!==null&&Zo(r.cost),r.unitPrice!==null&&xa(r.unitPrice);for(let r of t.stock.lines)ta(r.brand,150,1),Ce(a.has(r.photo));for(let r of t.events){if(Ce(ql(r.id)&&!n.has(r.id)&&(r.sale||r.expense||r.move)),n.add(r.id),r.sale){let i=r.sale;Ce(i.id===r.id&&e.has(i.product)&&ql(i.receipt)&&mn.includes(i.tender)),Zo(i.price,1),xa(i.quantity,1),lm(i.day)}r.expense&&(Ce(r.expense.id===r.id),Zo(r.expense.amount,1),lm(r.expense.day))}return t}async function XA(t,e){G1(e);let a=Hl(t);await B1(t,async n=>{Ce(!(await n.get(a.stock)).exists(),"This project already has inventory. Import stopped to protect current data."),QA(n,t,e.stock);for(let r of e.photos)n.set(a.photo(r.id),{data:r.data});for(let r of e.events)n.set(a.event(r.id),r);for(let r of new Set(e.events.flatMap(i=>i.sale?[i.sale.receipt]:[])))n.set(a.receipt(r),{ids:e.events.filter(i=>i.sale?.receipt===r).map(i=>i.id)})})}async function j1(t,e,a){await AA(pn(t,"dispoAge",e),{adult:a,at:RA()})}function jA(t){return[t.brand,t.name,t.variant,t.category].map(Bt).join(`
`)}async function YA(t,e){let a=e,n=Hl(t),r=Date.now(),i=GA(),o="This entry changed. Check the latest stock before retrying.",l=a.kind==="costs"&&a.fillMissing?(await EA($p(t,"dispoEvents"))).docs.filter(u=>{let c=u.data().sale;return c&&!c.voided&&c.cost===null&&a.targets.some(f=>c.product===f.id)}):[];return Ce(l.length<=400,"Set costs for fewer products at a time."),B1(t,async u=>{let c=(await u.get(n.stock)).data();Ce(c,"Import the private backup first.");let f=c.rows;function p(T,I){let g=f.find(S=>S.id===T);return Ce(g&&(!I||g.version===I),o),g}let m=T=>{T.updated=r,T.version=i},y=T=>u.set(n.event(T.id),q1(T)),E=(T,I,g,S="",k=i)=>({id:k,product:T.id,label:ea(T),action:I,delta:g,balance:T.stock,note:S,stamp:r});function A(T,I){return I&&(KA(I),u.set(n.photo(i),{data:I})),T&&u.delete(n.photo(T)),I?i:""}switch(a.kind){case"sale":{lm(a.day),Ce(mn.includes(a.tender)&&ql(a.receipt)),ta(a.note),Ce(a.lines.length>0&&a.lines.length<=40&&new Set(a.lines.map(g=>g.id)).size===a.lines.length,"Check each item and quantity.");let T=await u.get(n.receipt(a.receipt));if(T.exists()){let g=T.data().ids,S=await Promise.all(g.map(V=>u.get(n.event(V)))),k=g.length===a.lines.length&&a.lines.every(V=>S.some(q=>{let b=q.data()?.sale;return b&&!b.voided&&b.product===V.id&&b.quantity===V.quantity&&b.price===V.price&&b.tender===a.tender&&b.day===a.day&&b.note===a.note.trim()}));Ce(k,"This receipt was already used or reversed. Check Reports.");return}let I=[];for(let g of a.lines){let S=p(g.id,ta(g.version,150,1));xa(g.quantity,1),Zo(g.price,1),Ce(!S.pending&&S.stock>=g.quantity,"Not enough stock. Check the latest count.");let k=a.receipt+":"+g.id;I.push(k),S.stock-=g.quantity,m(S);let V=E(S,"Sale",-g.quantity,ta(a.note),k);y({id:k,move:V,sale:{id:k,receipt:a.receipt,product:S.id,label:V.label,quantity:g.quantity,price:g.price,cost:S.cost,day:a.day,tender:a.tender,note:V.note,stamp:r,revision:i,voided:null}})}u.set(n.receipt(a.receipt),{ids:I});break}case"expense":{lm(a.day),Zo(a.amount,1),ta(a.label,160,1),Ce(mn.includes(a.tender)&&ql(a.id));let T=await u.get(n.event(a.id));if(T.exists()){let I=T.data().expense;Ce(I&&!I.voided&&I.amount===a.amount&&I.label===a.label&&I.day===a.day&&I.tender===a.tender,o);return}y({id:a.id,expense:{id:a.id,label:a.label,amount:a.amount,tender:a.tender,day:a.day,stamp:r,voided:null}});return}case"voidExpense":{let T=(await u.get(n.event(a.id))).data();Ce(T?.expense&&!T.expense.voided,o),T.expense.voided=r,y(T);return}case"undo":case"saleInfo":{let T=(await u.get(n.event(a.id))).data(),I=T?.sale;if(Ce(I&&!I.voided&&I.revision===a.revision,o),I.revision=i,a.kind==="saleInfo"){a.cost!==null&&Zo(a.cost),Ce(mn.includes(a.tender)),I.cost=a.cost,I.tender=a.tender,y(T);return}let g=p(I.product);g.stock=xa(g.stock+I.quantity),m(g),I.voided=r,y(T),y({id:i,move:E(g,"Sale reversed",I.quantity,"Returned to stock")});break}case"costs":case"podPrice":{let T=a.kind==="podPrice",I=T?a.previous:a.targets;Ce(I.length>0&&new Set(I.map(V=>V.id)).size===I.length,o);let g=I.map(V=>p(V.id,ta(V.version,150,1))),S=Lt,k="";if(T){Ce(g.length===f.filter(V=>Hn(V.brand,V.category)).length&&g.every(V=>Hn(V.brand,V.category)),o),xa(a.unitPrice,1),k=Yo(g).label+" to "+Vt(a.unitPrice)+" each \xB7 "+g.length+" entries";for(let V of g)V.unitPrice=a.unitPrice,m(V)}else{Zo(a.cost);let V=await Promise.all(l.map(q=>u.get(q.ref)));for(let q of V){let b=q.data();b?.sale&&b.sale.cost===null&&!b.sale.voided&&g.some(v=>v.id===b.sale.product)&&(b.sale.cost=a.cost,b.sale.revision=i,y(b))}S=g.length===1?ea(g[0]):g.length+" inventory entries",k=Qe(a.cost)+" per unit"+(a.fillMissing?" \xB7 Included uncosted sales":"");for(let q of g)q.cost=a.cost,q.version=i}y({id:i,move:{id:i,product:T?"pod-group":"unit-costs",label:S,action:T?"Group price":"Cost updated",balance:g.reduce((V,q)=>V+q.stock,0),delta:0,note:k,stamp:r}});break}case"line":{let T=Bt(a.brand);Ce(f.some(S=>WA(S)===T),o);let I=c.lines.find(S=>S.brand===T)?.photo||"";Ce(I===a.previous,o);let g=A(I,a.photo);c.lines=c.lines.filter(S=>S.brand!==T),g&&c.lines.push({brand:T,photo:g});break}case"move":case"count":{let T=p(a.id,ta(a.version,150,1)),I=T.stock;a.kind==="count"?(T.stock=xa(a.quantity),T.pending=!1):(Ce(a.direction==="in"||a.direction==="out"),xa(a.quantity,1),T.stock=xa(I+(a.direction==="in"?1:-1)*a.quantity)),m(T),y({id:i,move:E(T,a.kind==="count"?"Stock count":"Stock "+a.direction,T.stock-I,ta(a.note))});break}case"edit":case"add":{let T=a.kind==="edit"?p(a.id,ta(a.version,150,1)):null;Ce(Xo.includes(a.category)&&typeof a.visible=="boolean"),xa(a.minimum);let I=ta(a.brand,36,1),g=ta(a.name,60,1),S=ta(a.variant,55),k=a.category,V=Hn(I,k),q=V&&a.kind==="add"&&a.unitPrice==null?Yo(f.filter(L=>Hn(L.brand,L.category))).common??300:a.unitPrice;q!==null&&xa(q,V?1:0),V&&Ce(q!==null,"Enter a group price.");let b=T?.id??GA(),v=a.kind==="add"?xa(a.stock):T.stock,w={...T,id:b,brand:I,name:g,category:k,variant:S,art:a.art,stock:v,unitPrice:q,visible:a.visible,updated:r,status:Ul(v,a.minimum),minimum:a.minimum,version:i,pending:T?.pending??!1,cost:T?.cost??null,photo:T?.photo||"",linePhoto:""};Ce(!f.some(L=>L.id!==b&&jA(L)===jA(w)),"This product already exists. Adjust its stock instead."),a.photo!==null&&(w.photo=A(w.photo,a.photo));let C=T&&T.unitPrice!==w.unitPrice?"Price changed from "+(T.unitPrice==null?"unset":Vt(T.unitPrice))+" to "+(w.unitPrice==null?"unset":Vt(w.unitPrice)):"";T?Object.assign(T,w):f.unshift(w),y({id:i,move:E(w,T?"Edited":"Opening stock",T?0:v,C)});break}default:throw new Er("Unknown operation.")}QA(u,t,c)})}async function ZA(t,e){let a=Hl(t),n=await ad(a.receipt(e.receipt));return n.exists()?(await Promise.all(n.data().ids.map(i=>ad(a.event(i))))).map(i=>i.data()?.sale):[]}function JA(t,e,a,n,r){let i=Hl(t),o=new Map,l=!1,u=0,c=!1,f=!e,p,m,y=[],E=!1,A=!1;async function T(){if(l||!c||!f)return;let S=++u,k=e?p?.rows:m;if(!k){a(null);return}let V=b=>e?H1(b,p):b.linePhoto,q=new Set(k.flatMap(b=>[b.photo,V(b)]).filter(Boolean));try{if(await Promise.all([...q].map(async w=>{if(o.has(w))return;let C=await ad(i.photo(w));C.exists()&&o.set(w,C.data().data)})),l||u!==S)return;for(let w of o.keys())q.has(w)||o.delete(w);let b=k.map(w=>({...w,photo:o.get(w.photo)||"",linePhoto:o.get(V(w))||"",linePhotoKey:V(w)}));if(!e){a({sample:!1,items:b});return}let v=(w,C)=>C.stamp-w.stamp;a({items:b,sample:!1,now:Date.now(),history:y.flatMap(w=>w.move?[w.move]:[]).sort(v).slice(0,200),sales:y.flatMap(w=>w.sale?[w.sale]:[]).sort(v),expenses:y.flatMap(w=>w.expense?[w.expense]:[]).sort(v)})}catch(b){!l&&u===S&&n(b)}}let I=Bo(e?i.stock:i.catalog,{includeMetadataChanges:!0},S=>{E=S.metadata.fromCache,r(E||A),!(S.metadata.hasPendingWrites||E)&&(c=!0,e?p=S.data():m=S.data()?.items,T())},n),g=e?Bo($p(t,"dispoEvents"),{includeMetadataChanges:!0},S=>{A=S.metadata.fromCache,r(E||A),!(S.metadata.hasPendingWrites||A)&&(f=!0,y=S.docs.map(k=>k.data()),T())},n):null;return()=>{l=!0,o.clear(),I(),g?.()}}var Ar=Te(ra(),1);var $=Te(Tt(),1);function Rd(){return(0,$.jsxs)("a",{className:"brand",href:"./","aria-label":"Dispo Bar catalog",children:[(0,$.jsx)("span",{className:"monogram","aria-hidden":"true"}),(0,$.jsxs)("span",{children:["Dispo ",(0,$.jsx)("span",{children:"Bar"})]})]})}function cm({active:t,guide:e,saved:a=0,navigate:n}){let[r,i]=(0,Ar.useState)(!1);function o(l,u){!n||l.ctrlKey||l.metaKey||l.shiftKey||(l.preventDefault(),n(u))}return(0,$.jsxs)("header",{className:"top",children:[(0,$.jsxs)("div",{className:"wrap bar",children:[(0,$.jsx)(Rd,{}),(0,$.jsxs)("nav",{"aria-label":"Main",children:[(0,$.jsxs)("a",{href:"./",className:t==="shop"?"current":"",onClick:l=>o(l,!1),children:[(0,$.jsx)(xd,{size:18}),"Catalog"]}),(0,$.jsxs)("a",{href:"./#saved",className:t==="saved"?"current":"",onClick:l=>o(l,!0),children:[(0,$.jsx)(Un,{size:18}),"Saved",a>0&&(0,$.jsx)("b",{children:a})]}),e&&(0,$.jsxs)("button",{className:"guideLink",onClick:e,"aria-haspopup":"dialog",children:[(0,$.jsx)(ld,{size:18}),"How to buy"]})]}),(0,$.jsxs)("div",{className:"barRight",children:[t==="admin"&&(0,$.jsx)("button",{className:"icon signOut",onClick:()=>{rm()},title:"Sign out","aria-label":"Sign out",children:(0,$.jsx)(Fo,{size:18})}),(0,$.jsx)("button",{"aria-label":"18 and over. View health notice",className:"age",onClick:()=>i(!0),children:"18+"})]})]}),r&&(0,$.jsx)(ua,{title:"Adults only",onClose:()=>i(!1),children:(0,$.jsxs)("div",{className:"noticeText",children:[(0,$.jsx)(Cd,{size:32}),(0,$.jsx)("h2",{children:"For ages 18 and over"}),(0,$.jsx)("p",{children:zi}),(0,$.jsx)("p",{children:"You can prepare an order message here and send it yourself in Messenger. The shop confirms availability and checks age before a sale. No payments are taken on this site."}),(0,$.jsx)("button",{className:"button primary",onClick:()=>i(!1),children:"Close"})]})})]})}var zi="Government Warning: This product is harmful and contains nicotine which is a highly addictive substance. This is for use only by adults and is not recommended for use by nonsmokers.",K1="The sale or distribution of Vaporized Nicotine and Non-Nicotine Products to or by persons below eighteen (18) years of age is illegal. These products are harmful and contain nicotine which is a highly addictive substance. It is not recommended for use by nonsmokers.";function ak(){return(0,$.jsxs)("footer",{className:"wrap",children:[(0,$.jsx)("span",{className:"age",children:"18+"}),(0,$.jsx)("p",{children:K1})]})}function ua({title:t,onClose:e,children:a,wide:n=!1,busy:r=!1}){let i=(0,Ar.useRef)(null);return(0,Ar.useEffect)(()=>{let o=i.current,l=document.body.style.overflow;return o.showModal(),document.body.style.overflow="hidden",()=>{o.close(),document.body.style.overflow=l}},[]),(0,$.jsx)("dialog",{className:n?"wide":"",ref:i,"aria-label":t,onCancel:o=>{o.preventDefault(),r||e()},onClick:o=>{o.target===i.current&&!r&&e()},children:(0,$.jsxs)("div",{className:"inner",children:[(0,$.jsx)("button",{type:"button","aria-label":"Close",className:"icon close",disabled:r,onClick:e,children:(0,$.jsx)(zn,{size:21})}),a]})})}function qi({art:t,photo:e,small:a=!1}){let[n,r]=(0,Ar.useState)("");return(0,$.jsx)("div",{className:"art "+(a?"small":""),children:e&&n!==e?(0,$.jsx)("img",{alt:"",src:e,onError:()=>r(e)}):t<0?(0,$.jsx)(Ho,{strokeWidth:1.15,className:"artPlaceholder"}):(0,$.jsx)("span",{className:"thumb",style:{backgroundPosition:t%4*100/3+"% "+(t>=4?100:0)+"%"}})})}function Jo({value:t}){return(0,$.jsxs)("span",{className:"status "+(t==="In stock"?"green":t==="Low stock"?"amber":"red"),children:[(0,$.jsx)("i",{}),t]})}function dm({q:t,set:e,placeholder:a,hero:n=!1}){let r=(0,Ar.useRef)(null);return(0,Ar.useEffect)(()=>{function i(o){o.key==="/"&&!o.metaKey&&!o.ctrlKey&&!o.altKey&&!document.querySelector("dialog[open]")&&!(o.target instanceof HTMLInputElement||o.target instanceof HTMLTextAreaElement||o.target instanceof HTMLSelectElement)&&(o.preventDefault(),r.current?.focus())}return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},[]),(0,$.jsxs)("div",{className:"search "+(n?"heroSearch":""),children:[(0,$.jsx)(Bi,{size:n?22:19}),(0,$.jsx)("input",{type:"search",value:t,autoComplete:"off",ref:r,"aria-label":a,placeholder:a,onChange:i=>e(i.target.value)}),t?(0,$.jsx)("button",{className:"icon",onClick:()=>{e(""),r.current?.focus()},"aria-label":"Clear search",children:(0,$.jsx)(zn,{size:18})}):n?(0,$.jsx)("kbd",{children:"/"}):null]})}function Ut({children:t,...e}){return(0,$.jsxs)("div",{className:"select",children:[(0,$.jsx)("select",{...e,children:t}),(0,$.jsx)(Cr,{size:17})]})}function kr({title:t,info:e,action:a,run:n,saved:r=!1}){return(0,$.jsxs)("div",{className:"empty",children:[r?(0,$.jsx)(Un,{}):(0,$.jsx)(Bi,{}),(0,$.jsx)("h2",{children:t}),(0,$.jsx)("p",{children:e}),(0,$.jsx)("button",{className:"button",onClick:n,children:a})]})}var Et=Te(ra(),1);Fa();var rt=Te(ra(),1);Fa();function Q1(t,e){let a=e.filter(n=>n.receipt===t.receipt);return a.length?a.length===t.lines.length&&t.lines.every(n=>a.some(r=>r.voided==null&&r.product===n.id&&r.quantity===n.quantity&&r.price===n.price&&r.day===t.day&&r.tender===t.tender&&r.note===t.note.trim()))?"saved":"conflict":"missing"}async function nk(t,e){let a=t?.kind==="sale"?t:null;try{return navigator.onLine?(await YA(on,t),{ok:!0}):{ok:!1,error:"You are offline. Reconnect before saving."}}catch(n){if(n instanceof Er)return{ok:!1,error:n.message};if(a){e("Checking receipt\u2026");try{let r=Q1(a,await ZA(on,a));if(r==="saved")return{ok:!0};if(r==="conflict")return{ok:!1,error:"This receipt was already used. Review Sales before retrying."}}catch{}}return{ok:!1,error:Tr(n)+(a?" Retry this receipt only.":""),reconnect:n.code==="permission-denied"}}}var W1=t=>"db:sale:v1:"+t;function fm(t,e){try{return e?sessionStorage.setItem(W1(t),JSON.stringify({at:Date.now(),sale:e})):sessionStorage.removeItem(W1(t)),!0}catch{return!1}}function rk(t){try{let{at:e,sale:a}=JSON.parse(sessionStorage.getItem(W1(t))||"{}");if(Number.isFinite(e)&&Math.abs(Date.now()-e)<864e5&&a?.kind==="sale"&&typeof a.receipt=="string"&&/^[a-f0-9-]{36}$/i.test(a.receipt)&&typeof a.note=="string"&&typeof a.day=="string"&&mn.includes(a.tender)&&Array.isArray(a.lines)&&a.lines.length>0&&a.lines.length<=40&&a.lines.every(n=>typeof n.id=="string"&&Number.isInteger(n.quantity)&&Number.isInteger(n.price)))return a}catch{}return fm(t,null),null}Fa();var B=Te(Tt(),1);function Gl({done:t}){let[e,a]=(0,rt.useState)(!1),[n,r]=(0,rt.useState)(""),[i,o]=(0,rt.useState)(""),[l,u]=(0,rt.useState)(!1),c=(0,rt.useRef)(!1);async function f(p,m){if(!c.current){c.current=!0,a(!0),r(""),u(!1),o("Saving\u2026");try{let y=await nk(p,o);y.ok?t(m):(r(y.error),u(!!y.reconnect))}catch{r("Connection interrupted. Check Reports or Inventory before retrying.")}finally{a(!1),c.current=!1}}}return{save:f,busy:e,error:n,fail:r,phase:i,reconnect:l}}async function ik(t){if(!t.type.startsWith("image/")||t.size>2e7)throw Error("Choose an image smaller than 20 MB.");let e=URL.createObjectURL(t);try{let a=new Image;a.src=e,await a.decode();let n=Math.min(1,1200/Math.max(a.naturalWidth,a.naturalHeight)),r=document.createElement("canvas");r.width=Math.max(1,Math.round(a.naturalWidth*n)),r.height=Math.max(1,Math.round(a.naturalHeight*n)),r.getContext("2d").drawImage(a,0,0,r.width,r.height);let i=r.toDataURL("image/webp",.88);if(i.startsWith("data:image/webp;")||(i=r.toDataURL("image/jpeg",.85)),i.length>85e4&&(i=r.toDataURL("image/jpeg",.68)),i.length>85e4)throw Error();return i}catch{throw Error("Unable to read this photo. Try a smaller JPG, PNG, or WebP.")}finally{URL.revokeObjectURL(e)}}function ok(t){let{items:e,close:a}=t,{save:n,busy:r,error:i}=Gl(t),{common:o,label:l}=Yo(e),[u,c]=(0,rt.useState)(o==null?"":String(o)),f=Number(u),p=Number.isInteger(f)&&f>=1&&f<=999999,m=e.filter(E=>E.unitPrice!==f).length;function y(E){if(E.preventDefault(),!p||!m||r)return;let A=e.map(({id:T,version:I})=>({id:T,version:I}));n({kind:"podPrice",previous:A,unitPrice:f},"Group price updated \xB7 "+Vt(f)+" each")}return(0,B.jsx)(ua,{title:"Edit group price",onClose:a,busy:r,children:(0,B.jsxs)("form",{className:"form",onSubmit:y,children:[(0,B.jsx)("h2",{children:"Edit group price"}),(0,B.jsxs)("div",{className:"priceSummary",children:[(0,B.jsx)("strong",{children:Lt}),(0,B.jsxs)("span",{children:["Current price ",(0,B.jsxs)("b",{children:[l,o!==null?" each":""]})]})]}),(0,B.jsxs)("div",{children:[(0,B.jsx)("label",{htmlFor:"podPrice",children:"New price per unit (\u20B1)"}),(0,B.jsxs)("div",{className:"quantity",children:[(0,B.jsxs)("button",{type:"button",className:"button",disabled:r||!p||f<=10,"aria-label":"Lower price by 10 pesos",onClick:()=>c(String(f-10)),children:[(0,B.jsx)(Lr,{size:16}),"10"]}),(0,B.jsx)("input",{type:"number",id:"podPrice",inputMode:"numeric",min:1,step:1,max:999999,required:!0,disabled:r,value:u,placeholder:"Enter price",onFocus:E=>E.currentTarget.select(),onChange:E=>c(E.target.value)}),(0,B.jsxs)("button",{type:"button",className:"button",disabled:r||!p||f>999989,"aria-label":"Raise price by 10 pesos",onClick:()=>c(String(f+10)),children:[(0,B.jsx)(Ia,{size:16}),"10"]})]})]}),(0,B.jsxs)("p",{className:"smallNote","aria-live":"polite",children:[p&&m>0?"Set all "+e.length+" entries to "+Vt(f)+" each.":"One price applies to all "+e.length+" entries."," Stock counts and previous sales stay the same."]}),u!==""&&!p&&(0,B.jsx)("p",{className:"error",role:"alert",children:"Enter a whole amount from \u20B11 to \u20B1999,999."}),i&&(0,B.jsx)("div",{role:"alert",className:"error",children:i}),(0,B.jsxs)("div",{className:"actions",children:[(0,B.jsx)("button",{type:"button",className:"button",disabled:r,onClick:a,children:"Cancel"}),(0,B.jsxs)("button",{className:"button primary",type:"submit",disabled:r||!p||!m,children:[(0,B.jsx)(va,{size:17}),r?"Saving\u2026":"Save price"]})]})]})})}function sk(t){let{item:e,close:a,sample:n}=t,{save:r,busy:i,error:o,fail:l}=Gl(t),[u,c]=(0,rt.useState)(e?.category??"Devices"),[f,p]=(0,rt.useState)(e?.brand??""),m=Hn(f,u),[y,E]=(0,rt.useState)(null),A=e?e.unitPrice:m?t.podPrice??300:null,[T,I]=(0,rt.useState)(e?.art??F1[u]),[g,S]=(0,rt.useState)(null),[k,V]=(0,rt.useState)(e?.visible??!0),[q,b]=(0,rt.useState)(!1),v=(0,rt.useRef)(null),w=e?"Edit product":"Add product",C=g??e?.photo;async function L(_){if(_){l(""),b(!0);try{S(await ik(_))}catch(ie){l(ie.message)}finally{b(!1),v.current&&(v.current.value="")}}}function R(_){_.preventDefault();let ie=new FormData(_.currentTarget),ne=String(ie.get("brand")).trim(),Oe=String(ie.get("name")).trim(),be=String(ie.get("variant")).trim();if(!ne||!Oe){l("Enter a brand and product name.");return}let Le=e?{kind:"edit",id:e.id,version:e.version}:{kind:"add",stock:Number(ie.get("stock"))},Re=ie.get("price");r({...Le,unitPrice:Re===""?null:Number(Re),brand:ne,name:Oe,category:u,variant:be,minimum:Number(ie.get("minimum")),visible:k,art:T,photo:g},e?"Product updated":"Product added")}return(0,B.jsx)(ua,{title:w,wide:!0,onClose:a,busy:i,children:(0,B.jsxs)("form",{className:"form",onSubmit:R,children:[(0,B.jsx)("h2",{children:w}),n&&(0,B.jsx)("p",{className:"smallNote",children:e?"Editing a sample. Changes stay separate from real products.":"Your first product replaces the sample catalog."}),(0,B.jsxs)("div",{className:"imageField",children:[(0,B.jsx)(qi,{small:!0,art:T,photo:C}),(0,B.jsxs)("div",{children:[(0,B.jsx)("input",{type:"file",accept:"image/png,image/jpeg,image/webp,image/heic,image/heif",hidden:!0,ref:v,onChange:_=>L(_.target.files?.[0])}),(0,B.jsxs)("button",{type:"button",className:"button",disabled:q||i,onClick:()=>v.current?.click(),children:[(0,B.jsx)(Vl,{size:18}),q?"Reading photo\u2026":C?"Change photo":"Upload photo"]}),C?(0,B.jsxs)("button",{type:"button",className:"link remove",disabled:q||i,onClick:()=>S(""),children:[(0,B.jsx)(zn,{size:16}),"Remove"]}):(0,B.jsx)("div",{className:"help",children:"Optional. A line photo can cover all flavors."})]})]}),(0,B.jsxs)("div",{className:"pair",children:[(0,B.jsxs)("label",{children:["Brand",(0,B.jsx)("input",{name:"brand",required:!0,value:f,onChange:_=>p(_.target.value),placeholder:"Brand name",maxLength:36})]}),(0,B.jsxs)("label",{children:["Product name",(0,B.jsx)("input",{name:"name",required:!0,defaultValue:e?.name,placeholder:"Model or name",maxLength:60})]})]}),(0,B.jsxs)("div",{className:"pair",children:[(0,B.jsxs)("label",{children:["Category",(0,B.jsx)(Ut,{value:u,onChange:_=>{let ie=_.target.value;c(ie),I(F1[ie])},children:Xo.map(_=>(0,B.jsx)("option",{children:_},_))})]}),(0,B.jsxs)("label",{children:["Flavor or variant",(0,B.jsx)("input",{name:"variant",defaultValue:e?.variant,placeholder:"Optional",maxLength:55})]})]}),(0,B.jsxs)("div",{className:"pair",children:[(0,B.jsxs)("label",{children:[e?"Current stock":"Starting stock",(0,B.jsx)("input",{type:"number",name:"stock",min:"0",max:"999999",required:!0,defaultValue:e?.stock??0,inputMode:"numeric",disabled:!!e})]}),(0,B.jsxs)("label",{children:["Low-stock limit",(0,B.jsx)("input",{type:"number",name:"minimum",min:"0",max:"999999",required:!0,defaultValue:e?.minimum??3,inputMode:"numeric"})]})]}),(0,B.jsx)("div",{className:"help",children:"Low stock appears at or below this limit. Zero always shows as out of stock."}),(0,B.jsxs)("label",{children:["Catalog price per unit (\u20B1)",(0,B.jsx)("input",{type:"number",name:"price",min:m?1:0,max:"999999",required:m,inputMode:"numeric",value:y??A??"",onChange:_=>E(_.target.value),placeholder:m?"Enter price":"Optional"})]}),m&&(0,B.jsx)("p",{className:"help",children:"This price applies to one entry. Use Edit group price to change all three labels together."}),(0,B.jsxs)("button",{type:"button",className:"switchWrap vis",role:"switch","aria-checked":k,onClick:()=>V(!k),children:[k?(0,B.jsx)(yd,{size:18}):(0,B.jsx)(Uo,{size:18}),"Visible in catalog",(0,B.jsx)("span",{className:"switch"})]}),o&&(0,B.jsx)("div",{role:"alert",className:"error",children:o}),(0,B.jsxs)("div",{className:"actions",children:[(0,B.jsx)("button",{type:"button",className:"button",disabled:i,onClick:a,children:"Cancel"}),(0,B.jsxs)("button",{type:"submit",className:"button primary",disabled:i||q,children:[(0,B.jsx)(va,{size:17}),i?"Saving\u2026":e?"Save changes":"Add product"]})]})]})})}function lk(t){let{item:e,close:a,sample:n}=t,{save:r,busy:i,error:o}=Gl(t),[l,u]=(0,rt.useState)(e.pending?"count":"in"),c=l==="count",[f,p]=(0,rt.useState)(e.pending?"":"1");function m(I){u(I),p(I==="count"?"":"1")}let y=Number(f),E=c?y:e.stock+(l==="in"?y:-y),A=f!==""&&y>=(c?0:1)&&Number.isInteger(y)&&E>=0&&E<=999999;function T(I){if(I.preventDefault(),!A)return;let g=new FormData(I.currentTarget).get("note");r({kind:c?"count":"move",direction:l,quantity:y,note:g,id:e.id,version:e.version},e.name+" \xB7 "+E.toLocaleString()+" in stock")}return(0,B.jsx)(ua,{title:"Adjust stock",onClose:a,busy:i,children:(0,B.jsxs)("form",{className:"form",onSubmit:T,children:[(0,B.jsx)("h2",{children:"Adjust stock"}),(0,B.jsxs)("div",{className:"summary",children:[(0,B.jsx)(qi,{art:e.art,photo:e.photo||e.linePhoto,small:!0}),(0,B.jsxs)("div",{children:[ea(e),n&&(0,B.jsx)("div",{className:"help",children:"Sample product"})]})]}),(0,B.jsxs)("div",{className:"seg",children:[(0,B.jsxs)("button",{type:"button","aria-pressed":l==="in",onClick:()=>m("in"),children:[(0,B.jsx)(Ia,{size:16}),"Stock in"]}),(0,B.jsxs)("button",{type:"button","aria-pressed":l==="out",onClick:()=>m("out"),children:[(0,B.jsx)(Lr,{size:16}),"Stock out"]}),(0,B.jsx)("button",{type:"button","aria-pressed":c,onClick:()=>m("count"),children:"Count"})]}),c&&(0,B.jsxs)("div",{className:"countNote",children:[e.counted!=null&&(0,B.jsxs)("div",{children:["Dec 20 count ",(0,B.jsx)("b",{children:e.counted})," \xB7 Current stock ",(0,B.jsx)("b",{children:e.stock})]}),(0,B.jsx)("p",{children:"Enter what you physically counted, including zero. This replaces the on-hand quantity and marks it checked."})]}),l==="out"&&(0,B.jsx)("p",{className:"smallNote",children:"Stock out only adjusts the count. Use Record sale for purchases so the payment appears in Reports."}),!c&&e.pending&&(0,B.jsx)("p",{className:"smallNote",children:"This adjustment will keep the item in draft until you confirm a count."}),(0,B.jsxs)("div",{children:[(0,B.jsx)("label",{htmlFor:"qty",children:c?"Actual stock":"Quantity"}),(0,B.jsxs)("div",{className:"quantity",children:[(0,B.jsx)("button",{className:"button",type:"button","aria-label":"Decrease quantity",disabled:y<=(c?0:1),onClick:()=>p(String(Math.max(c?0:1,y-1))),children:(0,B.jsx)(Lr,{size:18})}),(0,B.jsx)("input",{id:"qty",type:"number",required:!0,value:f,inputMode:"numeric",placeholder:c?"Enter count":"1",min:c?0:1,max:999999,onChange:I=>p(I.target.value),onFocus:I=>I.currentTarget.select()}),(0,B.jsx)("button",{className:"button",type:"button","aria-label":"Increase quantity",disabled:y>=999999,onClick:()=>p(String(y+1)),children:(0,B.jsx)(Ia,{size:18})})]})]}),(0,B.jsxs)("label",{children:["Note ",(0,B.jsx)("input",{name:"note",maxLength:160,placeholder:"Optional reason or reference"})]}),(0,B.jsxs)("div",{className:"balance","aria-live":"polite",children:[(0,B.jsxs)("span",{children:["On hand ",(0,B.jsx)("b",{children:e.stock.toLocaleString()})]}),(0,B.jsxs)("span",{children:["New stock ",(0,B.jsx)("b",{children:A?E.toLocaleString():"\u2014"})]})]}),f!==""&&!A&&(0,B.jsx)("div",{className:"error",role:"alert",children:E<0?"Stock out cannot exceed "+e.stock+" units.":"Enter a whole quantity that keeps stock between 0 and 999,999."}),o&&(0,B.jsx)("div",{role:"alert",className:"error",children:o}),(0,B.jsxs)("div",{className:"actions",children:[(0,B.jsx)("button",{type:"button",className:"button",disabled:i,onClick:a,children:"Cancel"}),(0,B.jsxs)("button",{className:"button primary",disabled:i||!A,type:"submit",children:[(0,B.jsx)(va,{size:17}),i?"Saving\u2026":c?"Confirm count":"Save stock "+l]})]})]})})}function uk(t){let e=qn(t.items.map(g=>({...g,brand:om(g)}))),[a,n]=(0,rt.useState)(e[0][0]),r=e.find(g=>g[0]===a)[1],i=r[0].linePhoto,[o,l]=(0,rt.useState)(null),[u,c]=(0,rt.useState)(!1),{save:f,busy:p,error:m,fail:y}=Gl(t),E=o??i,A=(0,rt.useRef)(null);async function T(g){if(g){c(!0),y("");try{l(await ik(g))}catch(S){y(S.message)}finally{c(!1),A.current&&(A.current.value="")}}}function I(g){if(g.preventDefault(),o===null||u)return;let S=r[0].linePhotoKey??"";f({kind:"line",brand:a,photo:o,previous:S},o?"Line photo updated":"Line photo removed")}return(0,B.jsx)(ua,{title:"Line photo",busy:p,onClose:t.close,children:(0,B.jsxs)("form",{className:"form",onSubmit:I,children:[(0,B.jsx)("h2",{children:"Line photo"}),(0,B.jsxs)("label",{children:["Product line",(0,B.jsx)(Ut,{value:a,disabled:p||u,onChange:g=>{n(g.target.value),l(null),y("")},children:e.map(([g,S])=>(0,B.jsxs)("option",{value:g,children:[g," (",S.length,")"]},g))})]}),(0,B.jsxs)("p",{className:"smallNote",children:[a===Lt?"This photo covers Black, XBlack and Smug.":"Use one group photo for this line."," Individual product photos stay in place."]}),(0,B.jsx)("input",{type:"file",ref:A,accept:"image/*",hidden:!0,onChange:g=>T(g.target.files?.[0])}),E&&(0,B.jsx)("img",{src:E,alt:a+" line preview",className:"previewPhoto"}),(0,B.jsxs)("button",{type:"button",className:"button",disabled:p||u,onClick:()=>A.current?.click(),children:[(0,B.jsx)(Vl,{size:18}),u?"Reading\u2026":E?"Change photo":"Choose photo"]}),E&&(0,B.jsx)("button",{type:"button",className:"link",disabled:p||u,onClick:()=>l(i?"":null),children:"Remove photo"}),o===""&&(0,B.jsx)("p",{className:"smallNote",children:"Save to remove the shared photo for this product line."}),m&&(0,B.jsx)("div",{role:"alert",className:"error",children:m}),(0,B.jsxs)("div",{className:"actions",children:[(0,B.jsx)("button",{type:"button",className:"button",disabled:p,onClick:t.close,children:"Cancel"}),(0,B.jsxs)("button",{className:"button primary",disabled:p||u||o===null,children:[(0,B.jsx)(va,{size:16}),p?"Saving\u2026":o===""?"Remove":"Save photo"]})]})]})})}var ln=Te(ra(),1);Fa();Fi();var K=Te(Tt(),1),lV={sale:"Record sale",expense:"Add expense",costs:"Set unit costs",undo:"Undo sale",saleInfo:"Sale details",voidExpense:"Undo expense"};function X1(){return{brand:"",id:"",qty:"1",amount:""}}function ck(t){let{close:e,panel:a}=t,[n]=(0,ln.useState)(t.data),r=a.kind==="sale"?t.data:n,[i]=(0,ln.useState)(()=>a.kind==="sale"?t.pending:null),[o]=(0,ln.useState)(()=>i?.receipt??crypto.randomUUID()),l=sn(r.now),[u,c]=(0,ln.useState)(i?.day??l),{save:f,busy:p,error:m,fail:y,phase:E,reconnect:A}=Gl({...t,done:j=>t.done(j,u)}),T="sale"in a?a.sale:null,I="expense"in a?a.expense:null,[g,S]=(0,ln.useState)(i?.tender??T?.tender??"Unspecified"),[k,V]=(0,ln.useState)(()=>i?i.lines.map(j=>({brand:r.items.find(re=>re.id===j.id)?.brand??"",id:j.id,qty:String(j.quantity),amount:String(j.price/100)})):[X1()]),[q,b]=(0,ln.useState)(i?.note??""),[v,w]=(0,ln.useState)(""),[C,L]=(0,ln.useState)(""),[R,_]=(0,ln.useState)(""),[ie,ne]=(0,ln.useState)(!1),Oe=lV[a.kind],be=a.kind==="sale",Le=a.kind==="costs",Re=a.kind==="saleInfo",ct=a.kind==="expense",ze=a.kind==="undo"||a.kind==="voidExpense",Je=r.items.filter(j=>!j.pending&&(j.stock>0||k.some(re=>re.id===j.id))),dt=qn(be?Je:r.items),Q=r.items.filter(j=>j.brand===v&&(!C||j.id===C)),oe=r.sales.filter(j=>!j.voided&&j.cost===null&&Q.some(re=>re.id===j.product)),it=z1(R),$e=k.map(j=>{let re=Je.find(Ft=>Ft.id===j.id),Ue=Number(j.qty),pe=z1(j.amount);return{id:j.id,version:re?.version,price:pe,quantity:Ue,valid:re&&Ue>0&&Number.isInteger(Ue)&&Ue<=re.stock&&pe!=null&&pe>=1}}),za=$e.reduce((j,re)=>j+(re.valid?re.quantity*re.price:0),0),un=be?$e.every(j=>j.valid):ct?q.trim()&&it!=null&&it>0:Le?Q.length&&it!=null:!0;function Qt(j,re){y(""),V(Ue=>Ue.map((pe,Ft)=>Ft===j?{...pe,...re}:pe))}function jn(j){if(j.preventDefault(),!(!un||p))switch(a.kind){case"sale":{let re={kind:"sale",receipt:o,lines:$e.map(Ue=>({id:Ue.id,version:Ue.version,quantity:Ue.quantity,price:Ue.price})),day:u,tender:g,note:q.trim()};return t.remember(re),void f(re,"Sale recorded \xB7 "+Qe(za))}case"expense":return void f({kind:"expense",day:u,id:o,amount:it,tender:g,label:q},"Expense recorded \xB7 "+Qe(it));case"costs":return void f({kind:"costs",targets:Q.map(re=>({id:re.id,version:re.version})),cost:it,fillMissing:ie},"Unit cost saved for "+Q.length+" entries");case"saleInfo":return void f({kind:"saleInfo",id:a.sale.id,revision:a.sale.revision,tender:g,cost:a.sale.cost},"Sale details updated");case"undo":return void f({kind:"undo",id:a.sale.id,revision:a.sale.revision},"Sale reversed \xB7 "+a.sale.quantity+" returned to stock");case"voidExpense":return void f({kind:"voidExpense",id:a.expense.id},"Expense reversed")}}let qa=dt.map(([j])=>(0,K.jsx)("option",{value:j,children:j},j));return(0,K.jsx)(ua,{title:Oe,onClose:e,busy:p,wide:be,children:(0,K.jsxs)("form",{className:"form ledgerForm",onSubmit:jn,"aria-busy":p,children:[(0,K.jsx)("h2",{children:Oe}),be&&(0,K.jsxs)(K.Fragment,{children:[i&&(0,K.jsx)("div",{className:"guideNote",children:"Draft restored. Review the latest stock and payment before retrying. This keeps the same receipt."}),k.map((j,re)=>{let Ue=Je.find(pe=>pe.id===j.id);return(0,K.jsxs)("fieldset",{className:"sellLine",disabled:p,children:[k.length>1&&(0,K.jsxs)("div",{className:"split",children:[(0,K.jsxs)("b",{children:["Item ",re+1]}),(0,K.jsxs)("button",{className:"link remove",type:"button","aria-label":"Remove item "+(re+1),onClick:()=>V(k.filter((pe,Ft)=>Ft!==re)),children:[(0,K.jsx)(Wo,{size:16}),"Remove"]})]}),(0,K.jsxs)("label",{children:["Product line",(0,K.jsxs)(Ut,{required:!0,value:j.brand,onChange:pe=>Qt(re,{...X1(),brand:pe.target.value}),children:[(0,K.jsx)("option",{value:"",children:"Choose a brand or model"}),qa]})]}),(0,K.jsxs)("label",{children:["Product or flavor",(0,K.jsxs)(Ut,{value:j.id,disabled:!j.brand,required:!0,onChange:pe=>{let Ft=Je.find(yn=>yn.id===pe.target.value);Qt(re,{id:pe.target.value,amount:Ft?.unitPrice?.toString()??"",qty:"1"})},children:[(0,K.jsx)("option",{value:"",children:"Select an item"}),Je.filter(pe=>pe.brand===j.brand).map(pe=>(0,K.jsxs)("option",{value:pe.id,disabled:k.some((Ft,yn)=>yn!==re&&Ft.id===pe.id),children:[[pe.name,pe.variant].filter(Boolean).join(" \xB7 ")," (",pe.stock,")"]},pe.id))]})]}),(0,K.jsxs)("div",{className:"pair",children:[(0,K.jsxs)("label",{children:["Quantity",(0,K.jsx)("input",{type:"number",required:!0,min:"1",max:Ue?.stock??999999,step:"1",inputMode:"numeric",value:j.qty,onFocus:pe=>pe.target.select(),onChange:pe=>Qt(re,{qty:pe.target.value})})]}),(0,K.jsxs)("label",{children:["Price each (\u20B1)",(0,K.jsx)("input",{type:"number",required:!0,step:".01",min:".01",max:"999999.99",inputMode:"decimal",placeholder:"0.00",value:j.amount,onFocus:pe=>pe.target.select(),onChange:pe=>Qt(re,{amount:pe.target.value})})]})]}),Ue&&(0,K.jsxs)("div",{className:"sellHint",children:[Number(j.qty)>Ue.stock?(0,K.jsxs)("span",{className:"negative",children:["Only ",Ue.stock," in stock"]}):(0,K.jsxs)("span",{children:[Ue.stock," on hand \xB7 ",Math.max(0,Ue.stock-Number(j.qty))," left"]}),(0,K.jsx)("b",{children:$e[re].valid?Qe($e[re].quantity*$e[re].price):"\u2014"})]})]},re)}),(0,K.jsxs)("button",{type:"button",className:"link addLine",disabled:p||k.length>=Math.min(40,Je.length)||!$e.every(j=>j.valid),onClick:()=>V([...k,X1()]),children:[(0,K.jsx)(Ia,{size:17}),"Add another item"]})]}),T&&(0,K.jsxs)("div",{className:"priceSummary",children:[(0,K.jsx)("strong",{children:T.label}),(0,K.jsxs)("span",{children:[Ui(T.day)," \xB7 ",T.quantity," \xD7 ",Qe(T.price),(0,K.jsx)("b",{children:Qe(T.quantity*T.price)})]})]}),I&&(0,K.jsxs)("div",{className:"priceSummary",children:[(0,K.jsx)("strong",{children:I.label}),(0,K.jsxs)("span",{children:[Ui(I.day),(0,K.jsx)("b",{children:Qe(I.amount)})]})]}),ze&&(0,K.jsxs)("p",{className:"smallNote",children:[T?"Return "+T.quantity+" unit"+(T.quantity===1?"":"s")+" to this item and remove this line from sales totals? Other items on this receipt will stay recorded.":"Exclude this expense from the report?"," The original entry stays in the activity log."]}),Le&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)("label",{children:["Product line",(0,K.jsxs)(Ut,{value:v,onChange:j=>{w(j.target.value),L(""),_(""),ne(!1)},required:!0,children:[(0,K.jsx)("option",{value:"",children:"Choose a brand or model"}),qa]})]}),(0,K.jsxs)("label",{children:["Apply to",(0,K.jsxs)(Ut,{disabled:!v,value:C,onChange:j=>{L(j.target.value);let re=r.items.find(Ue=>Ue.id===j.target.value);_(re?.cost!=null?String(re.cost/100):""),ne(!1)},children:[(0,K.jsxs)("option",{value:"",children:["All entries in this line (",r.items.filter(j=>j.brand===v).length,")"]}),r.items.filter(j=>j.brand===v).map(j=>(0,K.jsxs)("option",{value:j.id,children:[j.name," \xB7 ",j.cost==null?"No cost":Qe(j.cost)]},j.id))]})]})]}),ct&&(0,K.jsxs)("label",{children:["Expense description",(0,K.jsx)("input",{required:!0,value:q,onChange:j=>b(j.target.value),maxLength:160,placeholder:"Rent, utilities, delivery\u2026"})]}),(Le||ct)&&(0,K.jsxs)("label",{children:[ct?"Amount (\u20B1)":"Purchase cost per unit (\u20B1)",(0,K.jsx)("input",{type:"number",min:ct?".01":"0",max:"999999.99",step:".01",required:!0,value:R,onChange:j=>_(j.target.value),inputMode:"decimal",placeholder:"0.00"})]}),Le&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)("p",{className:"smallNote",children:[Q.length?"Update "+Q.length+" inventory entries. ":"","This sets the cost for future sales. Saved costs on previous sales stay unchanged."]}),oe.length>0&&(0,K.jsxs)("label",{className:"fillCosts",children:[(0,K.jsx)("input",{type:"checkbox",checked:ie,onChange:j=>ne(j.target.checked)}),"Also fill ",oe.length," past sale ",oe.length===1?"line":"lines"," with missing costs"]})]}),ct&&(0,K.jsx)("p",{className:"smallNote",children:"Add a business expense such as rent, delivery or utilities."}),(be||ct||Re)&&(0,K.jsxs)("div",{className:Re?"":"pair",children:[(0,K.jsxs)("label",{children:["Payment method",(0,K.jsx)(Ut,{disabled:p,value:g,onChange:j=>S(j.target.value),children:mn.map(j=>(0,K.jsx)("option",{children:j},j))})]}),!Re&&(0,K.jsxs)("label",{children:["Date (PHT)",(0,K.jsx)("input",{type:"date",disabled:p,value:u,onChange:j=>c(j.target.value),required:!0,min:"2000-01-01",max:l})]})]}),be&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)("label",{children:["Note",(0,K.jsx)("input",{disabled:p,value:q,onChange:j=>b(j.target.value),maxLength:160,placeholder:"Optional reference"})]}),(0,K.jsxs)("div",{className:"sellTotal","aria-live":"polite",children:[(0,K.jsx)("span",{children:"Total sale"}),(0,K.jsx)("strong",{children:Qe(za)})]})]}),m&&(0,K.jsxs)("div",{className:"error",role:"alert",children:[m,be&&t.canRestore&&(0,K.jsx)("span",{className:"receiptHelp",children:"Draft kept in this tab for 24 hours."}),A&&(0,K.jsx)("a",{className:"link reconnectAdmin",href:"./admin.html",children:"Reopen Admin"})]}),(0,K.jsxs)("div",{className:"actions",children:[(0,K.jsx)("button",{type:"button",className:"button",onClick:e,disabled:p,children:be&&t.pending?"Close":"Cancel"}),(0,K.jsxs)("button",{type:"submit",className:"button "+(ze?"reverseButton":"primary"),disabled:!un||p,"aria-live":"polite",children:[ze?(0,K.jsx)(jo,{size:16}):(0,K.jsx)(va,{size:16}),p?E:be&&t.pending?"Retry sale":Re?"Save details":Le?"Save costs":Oe]})]})]})})}Fi();var dk=Te(ra(),1);Fa();Fi();var G=Te(Tt(),1),uV=["Day","Week","Month"];function cV({sales:t,expenses:e,open:a,mode:n,set:r}){let[i,o]=(0,dk.useState)(10),l=n==="Sales"?t:e;return(0,G.jsxs)("section",{className:"reportPanel activity",children:[(0,G.jsxs)("div",{className:"split logHeader",children:[(0,G.jsx)("h2",{children:"Transactions"}),(0,G.jsx)("div",{className:"seg",children:["Sales","Expenses"].map(u=>(0,G.jsx)("button",{"aria-pressed":u===n,onClick:()=>{r(u),o(10)},children:u},u))})]}),!l.length&&(0,G.jsx)(kr,{title:"No "+n.toLowerCase()+" for this period",info:"Recorded entries appear here.",action:n==="Sales"?"Record sale":"Add expense",run:()=>a({kind:n==="Sales"?"sale":"expense"})}),l.slice(0,i).map(u=>{let c="quantity"in u;return(0,G.jsxs)("article",{className:"logItem"+(u.voided?" reversed":""),children:[(0,G.jsx)("div",{className:"txIcon "+(c?"":"debit"),children:c?(0,G.jsx)(Ml,{size:19}):(0,G.jsx)(rd,{size:19})}),(0,G.jsxs)("div",{className:"txText",children:[(0,G.jsx)("strong",{children:u.label}),(0,G.jsxs)("span",{children:[Ui(u.day,!1)," \xB7 ",u.tender,c?" \xB7 "+u.quantity+" \xD7 "+Qe(u.price):""]}),c&&u.note&&(0,G.jsx)("span",{children:u.note}),u.voided?(0,G.jsxs)("small",{children:["Reversed \xB7 ",Ua(u.voided)]}):null]}),(0,G.jsx)("b",{className:"txAmount",children:c?Qe(u.price*u.quantity):"\u2212"+Qe(u.amount)}),!u.voided&&(0,G.jsxs)("div",{className:"txActions",children:[c&&(0,G.jsxs)("button",{className:"link",title:"Edit payment method","aria-label":"Edit details for "+u.label,onClick:()=>a({kind:"saleInfo",sale:u}),children:[(0,G.jsx)(Mi,{size:15}),"Details"]}),(0,G.jsxs)("button",{className:"link","aria-label":"Undo "+u.label,onClick:()=>a(c?{kind:"undo",sale:u}:{kind:"voidExpense",expense:u}),children:[(0,G.jsx)(jo,{size:15}),"Undo"]})]})]},u.id)}),l.length>i&&(0,G.jsx)("button",{className:"link",onClick:()=>o(i+20),children:"Show more"})]})}function fk({data:t,day:e,period:a,pick:n,open:r,stock:i,activity:o,onActivity:l}){let u=sn(t.now),c=sm(t,e,a),f=g=>g.day>=c.start&&g.day<=c.end,p=t.sales.filter(f).sort((g,S)=>S.day.localeCompare(g.day)||S.stamp-g.stamp),m=t.expenses.filter(f).sort((g,S)=>S.day.localeCompare(g.day)||S.stamp-g.stamp),y=t.items.reduce((g,S)=>g+S.stock,0),E=t.items.filter(g=>g.status===lt[1]),A=t.items.filter(g=>g.status===lt[2]),T=t.items.filter(g=>g.stock>0).length,I=e===u;return(0,G.jsxs)("div",{className:"reports",children:[(0,G.jsxs)("div",{className:"periodBar",children:[(0,G.jsx)("div",{className:"seg","aria-label":"Report period",children:uV.map(g=>(0,G.jsx)("button",{"aria-pressed":g===a,onClick:()=>n(e,g),children:g},g))}),(0,G.jsxs)("div",{className:"dates",children:[(0,G.jsx)("button",{type:"button",className:"icon","aria-label":"Previous period",onClick:()=>n(kd(c.start,-1),a),children:(0,G.jsx)(dd,{size:18})}),(0,G.jsxs)("label",{className:"datePicker",children:[(0,G.jsx)(ud,{size:16}),c.label,(0,G.jsx)("input",{type:"date","aria-label":"Report date",max:u,min:"2000-01-01",value:e,onClick:g=>{try{g.currentTarget.showPicker()}catch{}},onChange:g=>{let S=g.target.value;S&&S<=u&&S>="2000-01-01"&&n(S,a)}})]}),(0,G.jsx)("button",{type:"button",className:"icon","aria-label":"Next period",disabled:c.end>=u,onClick:()=>n(kd(c.end,1),a),children:(0,G.jsx)(fd,{size:18})}),!I&&(0,G.jsx)("button",{className:"link",onClick:()=>n(u,a),children:"Today"})]})]}),(0,G.jsxs)("div",{className:"summaryGrid",children:[(0,G.jsxs)("div",{className:"salesHero",children:[(0,G.jsxs)("span",{children:[(0,G.jsx)(Go,{size:19}),a==="Day"&&I?"Sales today":a==="Week"&&I?"Sales this week":a==="Month"&&I?"Sales this month":"Total sales"]}),(0,G.jsx)("strong",{children:Qe(c.revenue)}),(0,G.jsxs)("small",{children:[c.sales.length," sale ",c.sales.length===1?"entry":"entries"]})]}),(0,G.jsxs)("div",{children:[(0,G.jsxs)("span",{children:[(0,G.jsx)(Ed,{size:18}),"Expenses"]}),(0,G.jsx)("strong",{children:Qe(c.outgoing)}),(0,G.jsx)("button",{className:"link",onClick:()=>r({kind:"expense"}),children:"Add expense"})]}),(0,G.jsxs)("div",{children:[(0,G.jsxs)("span",{children:[(0,G.jsx)(wd,{size:18}),"Units sold"]}),(0,G.jsx)("strong",{children:c.units.toLocaleString("en-PH")}),(0,G.jsxs)("small",{children:[c.ranked.length," ",c.ranked.length===1?"product":"products"]})]})]}),(0,G.jsxs)("div",{className:"reportColumns",children:[(0,G.jsxs)("section",{className:"reportPanel",children:[(0,G.jsxs)("h2",{children:[(0,G.jsx)(od,{size:19}),"Payment breakdown"]}),(0,G.jsx)("div",{className:"tenderList",children:c.channels.map(({name:g,total:S})=>(0,G.jsxs)("div",{children:[(0,G.jsxs)("div",{className:"split",children:[(0,G.jsx)("span",{children:g}),(0,G.jsx)("b",{children:Qe(S)})]}),(0,G.jsx)("div",{className:"track",children:(0,G.jsx)("i",{style:{width:(c.revenue?100*S/c.revenue:0)+"%"}})})]},g))}),c.channels[3].total>0&&(0,G.jsx)("p",{className:"smallNote",children:"Choose Details on a sale below to set its payment method."})]}),(0,G.jsxs)("section",{className:"reportPanel",children:[(0,G.jsxs)("h2",{children:[(0,G.jsx)(Ri,{size:19}),"Top products"]}),c.ranked.length===0?(0,G.jsx)("p",{className:"smallNote",children:"No units sold in this period."}):(0,G.jsx)("div",{style:{display:"grid",gap:12},children:c.ranked.slice(0,3).map(g=>{let S=g.label.split(" \xB7 "),k=S.length>1?S.shift():"";return(0,G.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"minmax(0,1fr) auto",alignItems:"center",gap:12},children:[(0,G.jsxs)("div",{style:{overflowWrap:"anywhere"},children:[(0,G.jsx)("b",{style:{display:"block",fontSize:15},children:S.join(" \xB7 ")}),k&&(0,G.jsx)("small",{className:"smallNote",children:k})]}),(0,G.jsxs)("div",{style:{textAlign:"right"},children:[(0,G.jsxs)("b",{style:{display:"block",color:"var(--mint)"},children:[g.quantity," sold"]}),(0,G.jsx)("small",{className:"smallNote",children:Qe(g.total)})]})]},g.id)})})]}),(0,G.jsxs)("section",{className:"reportPanel currentStock",children:[(0,G.jsxs)("h2",{children:[(0,G.jsx)(_r,{size:19}),"Inventory now"]}),(0,G.jsxs)("div",{className:"retail",children:[(0,G.jsx)("b",{children:c.retail==null?"Price missing":Qe(c.retail)}),(0,G.jsxs)("span",{children:["Retail value \xB7 ",y.toLocaleString("en-PH")," units"]})]}),(0,G.jsxs)("div",{className:"split",children:[(0,G.jsx)("span",{children:"With stock"}),(0,G.jsxs)("b",{children:[T," of ",t.items.length," entries"]})]}),(0,G.jsxs)("div",{className:"stockLinks",children:[(0,G.jsxs)("button",{onClick:()=>i(1),children:[(0,G.jsx)(Fn,{size:15}),E.length," low"]}),(0,G.jsxs)("button",{onClick:()=>i(2),children:[(0,G.jsx)(qo,{size:16}),A.length," out"]})]}),(0,G.jsxs)("button",{className:"link",onClick:()=>i(-1),children:["View inventory ",(0,G.jsx)(Ml,{size:15})]})]})]}),(0,G.jsx)(cV,{mode:o,set:l,sales:p,expenses:m,open:r},c.start+a),(0,G.jsx)("p",{className:"smallNote timeNote",children:"Philippine time \xB7 Weeks start on Monday. The previous sales sheet is kept separately under Inventory."})]})}Fi();var O=Te(Tt(),1);function LV(t){let a=[["Brand","Product","Category","Variant","Unit price PHP","Current stock","Dec 20 physical count","Count status","Low stock limit","Working status","Visibility setting","Source name","Original unit price","Qty in hand","Qty sold","Inventory value","Sales value","Available per list","Balance value"],...t.items.map(i=>[i.brand,i.name,i.category,i.variant,i.unitPrice??"",i.stock,i.counted??"",i.pending?(i.source?.actual??0)<0?"For checking":"Pending":"Confirmed",i.minimum,i.status,i.visible?"Visible":"Hidden",i.source?.product??"",i.source?.price??"",i.source?.start??"",i.source?.sold??"",i.source?(i.source.start??0)*i.source.price:"",i.source?i.source.sold*i.source.price:"",i.source?.actual??"",i.source?i.source.actual*i.source.price:""])].map(i=>i.map(o=>typeof o=="number"?String(o):'"'+String(o).replace(/^[=+@\-\t\r]/,"'$&").replace(/"/g,'""')+'"').join(",")).join(`\r
`),n=URL.createObjectURL(new Blob(["\uFEFF"+a],{type:"text/csv;charset=utf-8"})),r=document.createElement("a");r.download="Dispo-Bar-"+(t.sample?"sample-":"")+new Date().toISOString().slice(0,10)+".csv",r.href=n,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),4e3)}function Pk({initial:t,account:e}){let a=t,[n,r]=(0,Et.useState)(-1),[i,o]=(0,Et.useState)(""),[l,u]=(0,Et.useState)(""),[c,f]=(0,Et.useState)("Reports"),p=c==="History",[m,y]=(0,Et.useState)(null),[E,A]=(0,Et.useState)(""),[T,I]=(0,Et.useState)("Day"),[g,S]=(0,Et.useState)(""),k=g||sn(a.now),[V,q]=(0,Et.useState)("Sales"),[b,v]=(0,Et.useState)(!1);async function w(){v(!0);try{let{downloadWorkbook:M}=await Promise.resolve().then(()=>(Dk(),Rk));M(a,k,T)}catch{ie("Export failed. Please try again.")}finally{v(!1)}}function C(M){f(M),vn(),window.scrollTo(0,0)}let[L,R]=(0,Et.useState)(null),[_,ie]=(0,Et.useState)("");(0,Et.useEffect)(()=>{if(!_)return;let M=setTimeout(()=>ie(""),3500);return()=>clearTimeout(M)},[_]);let[ne,Oe]=(0,Et.useState)(null),[be,Le]=(0,Et.useState)(!1);function Re(M){Le(fm(e,M)),Oe(M)}(0,Et.useEffect)(()=>{let M=rk(e);Oe(M),Le(!!M)},[e]),(0,Et.useEffect)(()=>{if(!ne||m?.kind==="sale")return;let M=Q1(ne,a.sales);M!=="missing"&&(fm(e,null),Oe(null),M==="saved"?(I("Day"),S(ne.day),q("Sales"),f("Reports"),ie("Sale already recorded \xB7 "+Qe(ne.lines.reduce((he,xn)=>he+xn.quantity*xn.price,0)))):ie("Receipt already used. Check Sales for details."))},[e,ne,a.sales,m]);let ct=a.items.reduce((M,he)=>M+he.stock,0),ze=M=>M.pending&&(M.source?.actual??0)<0,Je=a.items.filter(ze),dt=a.items.filter(M=>M.pending),Q=a.items.flatMap(M=>M.source?[M.source]:[]),oe=Q.reduce((M,he)=>M+(he.start??0)*he.price,0),it=Q.reduce((M,he)=>M+he.sold*he.price,0),$e=Q.reduce((M,he)=>M+he.actual,0),za=Q.reduce((M,he)=>M+he.sold,0),un=a.items.filter(M=>M.counted!==void 0),Qt=new Map,jn=0;for(let M of a.items){let he=zl(M);if(!he)continue;let xn=Qt.get(he)??{units:0,count:0};xn.units+=M.stock,xn.count++,jn+=M.stock,Qt.set(he,xn)}let qa=a.items.filter(M=>zl(M)!==null),j=Yo(qa),re=a.items.filter(M=>(!l||(l===Lt?!!zl(M):M.brand===l))&&im(M,i,qA(M))&&(n===3?ze(M):n===4?M.pending:n<0||M.status===lt[n])),Ue=qn(a.items);function pe(M){C("Inventory"),r(c==="Inventory"&&n===M?-1:M)}let Ft=a.history.filter(M=>(!E||M.action===E)&&(M.label+" "+M.note+" "+M.action).toLowerCase().includes(i.trim().toLowerCase()));function yn(){R(null)}function vn(){o(""),A(""),r(-1),u("")}function kt(M,he){m?.kind==="sale"&&Re(null),(m?.kind==="sale"||m?.kind==="expense")&&(C("Reports"),I("Day"),S(he&&he!==sn(a.now)?he:""),q(m.kind==="sale"?"Sales":"Expenses")),y(null),L?.mode==="item"&&!L.item?vn():(n===3&&Je.length<=1||n===4&&dt.length<=1)&&r(-1),yn(),ie(M)}let zt=[{label:"Stock entries",amount:a.items.length,icon:Ho,filter:-1},{label:dt.length?"Working units":"Units in stock",amount:ct,icon:_r,filter:-1},{label:"Low stock",amount:a.items.filter(M=>M.status===lt[1]).length,icon:Fn,filter:1},{label:"Out of stock",amount:a.items.filter(M=>M.status===lt[2]).length,icon:qo,filter:2}],In={close:yn,done:kt,sample:a.sample};return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(cm,{active:"admin"}),(0,O.jsxs)("main",{className:"wrap dashboard",children:[(0,O.jsxs)("div",{className:"bizHeader",children:[(0,O.jsxs)("div",{children:[(0,O.jsx)("div",{className:"eyebrow",children:"Admin dashboard"}),(0,O.jsx)("h1",{children:c==="Reports"?"Sales & expenses":c==="History"?"Stock history":"Inventory"})]}),(0,O.jsxs)("div",{className:"bizActions",children:[(0,O.jsxs)("button",{type:"button",className:"button",onClick:w,disabled:b,"aria-label":"Export Excel workbook",children:[(0,O.jsx)(vd,{size:18}),b?"Preparing\u2026":"Excel"]}),(0,O.jsxs)("button",{type:"button",className:"button primary",onClick:()=>y({kind:"sale"}),children:[(0,O.jsx)(Go,{size:18}),ne?"Resume sale":"Record sale"]})]})]}),ne&&(0,O.jsxs)("div",{className:"pendingSale",role:"status",children:[(0,O.jsxs)("div",{children:[(0,O.jsxs)("b",{children:["Unconfirmed sale \xB7 ",Qe(ne.lines.reduce((M,he)=>M+he.quantity*he.price,0))]}),(0,O.jsxs)("span",{children:[ne.day," \xB7 ",ne.tender,". Resume to check and retry this receipt."]})]}),(0,O.jsx)("button",{className:"link",type:"button",onClick:()=>Re(null),children:"Discard draft"})]}),(0,O.jsx)("nav",{className:"bizTabs","aria-label":"Admin sections",children:["Reports","Inventory","History"].map((M,he)=>{let xn=[cd,zo,Oi][he];return(0,O.jsxs)("button",{type:"button","aria-pressed":c===M,onClick:()=>C(M),children:[(0,O.jsx)(xn,{size:17}),M]},M)})}),c==="Reports"?(0,O.jsx)(fk,{activity:V,onActivity:q,data:a,period:T,day:k,open:y,stock:pe,pick:(M,he)=>{I(he),S(M===sn(a.now)?"":M)}}):(0,O.jsxs)(O.Fragment,{children:[!p&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)("div",{className:"dashActions invControls",children:[(0,O.jsxs)("button",{className:"button",type:"button",onClick:()=>LV(a),"aria-label":"Export CSV",children:[(0,O.jsx)(md,{size:18}),(0,O.jsx)("span",{children:"CSV"})]}),Ue.length>0&&(0,O.jsxs)("button",{className:"button lineBtn",onClick:()=>R({mode:"line"}),children:[(0,O.jsx)(Id,{size:17}),"Line photo"]}),(0,O.jsx)("button",{className:"button",type:"button",onClick:()=>y({kind:"costs"}),children:"Unit costs"}),(0,O.jsxs)("button",{className:"button primary",onClick:()=>R({mode:"item"}),children:[(0,O.jsx)(Ia,{size:17}),"Add product"]})]}),Q.length>0&&(0,O.jsxs)("section",{className:"reviewBox",children:[dt.length>0&&(0,O.jsxs)("div",{className:"reviewTop",children:[(0,O.jsx)(Ol,{size:24}),(0,O.jsxs)("div",{children:[(0,O.jsx)("h2",{children:"Stock check"}),(0,O.jsxs)("p",{children:[dt.length," pending \xB7 Only admins can preview draft items."]})]}),(0,O.jsxs)("div",{className:"reviewButtons",children:[(0,O.jsxs)("button",{className:"button","aria-pressed":n===4,onClick:()=>pe(4),children:["Pending (",dt.length,")"]}),Je.length>0&&(0,O.jsxs)("button",{className:"button flag","aria-pressed":n===3,onClick:()=>pe(3),children:["For checking (",Je.length,")"]})]})]}),un.length>0&&(0,O.jsxs)("div",{className:"countHeadline",children:[(0,O.jsx)(Ol,{size:22}),(0,O.jsxs)("div",{children:[(0,O.jsx)("strong",{children:"Stock count \xB7 Dec 20, 2026"}),(0,O.jsxs)("span",{children:[un.length," entries \xB7 ",un.reduce((M,he)=>M+(he.counted??0),0).toLocaleString("en-PH")," units at count"]})]}),(0,O.jsxs)("button",{type:"button",className:"button comboFilter","aria-pressed":l===Lt,onClick:()=>{vn(),f("Inventory"),u(l===Lt?"":Lt)},children:["Mentholated pods \xB7 ",jn," units"]})]}),qa.length>0&&(0,O.jsxs)("div",{className:"priceRow",children:[(0,O.jsxs)("div",{children:[(0,O.jsx)("strong",{children:Lt}),(0,O.jsxs)("div",{children:[(0,O.jsx)("b",{children:j.label}),j.common!==null?" each \xB7 ":" \xB7 ",Qt.size," flavors"]})]}),(0,O.jsxs)("button",{className:"button",type:"button",onClick:()=>R({mode:"price",items:qa}),children:[(0,O.jsx)(Mi,{size:16}),"Edit group price"]})]}),(0,O.jsxs)("details",{className:"sourceInfo",children:[(0,O.jsxs)("summary",{children:["Previous sales sheet \xB7 ",Q.length," entries ",(0,O.jsx)(Cr,{size:17})]}),(0,O.jsxs)("div",{className:"sourceNums",children:[(0,O.jsxs)("div",{children:["Inventory value",(0,O.jsx)("b",{children:Vt(oe)})]}),(0,O.jsxs)("div",{children:["Sales value",(0,O.jsx)("b",{children:Vt(it)})]}),(0,O.jsxs)("div",{children:["Balance value",(0,O.jsx)("b",{children:Vt(oe-it)})]}),(0,O.jsxs)("div",{children:["Qty sold",(0,O.jsx)("b",{children:za.toLocaleString()})]})]}),(0,O.jsxs)("p",{children:["The previous balance was ",$e.toLocaleString()," units, including negative entries. These figures are kept for reference. The new stock count does not change the sales record."]})]})]}),(0,O.jsx)("div",{className:"stats",children:zt.map(M=>(0,O.jsxs)("button",{onClick:()=>pe(M.filter),className:!p&&M.filter>=0&&n===M.filter?"on":"",children:[(0,O.jsxs)("span",{children:[(0,O.jsx)(M.icon,{size:19}),M.label]}),(0,O.jsx)("b",{children:M.amount.toLocaleString("en-PH")})]},M.label))})]}),(0,O.jsxs)("div",{className:"tableTools",children:[p&&(0,O.jsxs)(Ut,{"aria-label":"Filter stock history",value:E,onChange:M=>A(M.target.value),children:[(0,O.jsx)("option",{value:"",children:"All changes"}),Array.from(new Set(a.history.map(M=>M.action))).map(M=>(0,O.jsx)("option",{children:M},M))]}),!p&&(0,O.jsxs)(Ut,{"aria-label":"Product line",value:l,onChange:M=>u(M.target.value),children:[(0,O.jsx)("option",{value:"",children:"All product lines"}),Qt.size>0&&(0,O.jsx)("option",{value:Lt,children:Lt}),Ue.map(([M,he])=>(0,O.jsxs)("option",{value:M,children:[M," (",he.length,")"]},M))]}),(0,O.jsx)(dm,{placeholder:p?"Search history":"Search inventory",q:i,set:o})]}),(n>=0||i||l||E)&&(0,O.jsxs)("div",{className:"results",children:[(n<0?"":(n===3?"For checking":n===4?"Pending":lt[n])+" \xB7 ")+(p?Ft.length:re.length)," results",(0,O.jsx)("button",{className:"link",onClick:vn,children:"Clear all"})]}),p?(0,O.jsxs)("section",{className:"history",children:[(0,O.jsx)("p",{className:"smallNote",children:"Latest 200 changes \xB7 Philippine time"}),Ft.map(M=>(0,O.jsxs)("article",{children:[(0,O.jsxs)("div",{children:[(0,O.jsx)("strong",{children:M.label}),(0,O.jsxs)("span",{children:[M.action," \xB7 ",Ua(M.stamp)]}),M.note&&(0,O.jsx)("p",{children:M.note})]}),M.action==="Group price"||M.action==="Cost updated"?null:(0,O.jsxs)("div",{children:[(0,O.jsxs)("b",{className:M.delta<0?"negative":M.delta>0?"positive":"",children:[M.delta>0?"+":"",M.delta||"\u2014"]}),(0,O.jsxs)("span",{children:["Balance ",M.balance]})]})]},M.id)),!Ft.length&&(0,O.jsx)(kr,{title:i?"No matches":"No changes yet",info:i?"Try a different search.":"Stock updates and product edits appear here.",action:i?"Clear search":"View products",run:()=>{i||C("Inventory"),vn()}})]}):(0,O.jsxs)("section",{className:"table","aria-label":"Inventory",children:[(0,O.jsxs)("div",{className:"tableRow tHead",children:[(0,O.jsx)("span",{children:"Product"}),(0,O.jsx)("span",{children:"Unit price"}),(0,O.jsx)("span",{children:"On hand"}),(0,O.jsx)("span",{children:"Status"}),(0,O.jsx)("span",{children:"Actions"})]}),re.map(M=>{let he=Qt.get(zl(M)??"");return(0,O.jsxs)("article",{className:"tableRow tData",children:[(0,O.jsxs)("div",{className:"productCell",children:[(M.photo||M.linePhoto)&&(0,O.jsx)(qi,{small:!0,art:M.art,photo:M.photo||M.linePhoto}),(0,O.jsxs)("div",{children:[(0,O.jsxs)("strong",{children:[M.brand," ",M.name]}),(0,O.jsxs)("span",{children:[M.variant||M.category,(0,O.jsx)("span",{className:"miniPrice",children:M.unitPrice!==null&&" \xB7 "+Vt(M.unitPrice)}),!M.visible&&(0,O.jsxs)("em",{children:[(0,O.jsx)(Uo,{size:14}),"Hidden"]})]}),M.cost!=null&&(0,O.jsxs)("span",{children:["Unit cost \xB7 \u20B1",(M.cost/100).toLocaleString("en-PH")]}),he&&he.count>1&&(0,O.jsxs)("span",{className:"comboText",children:[Fl(M)?.[0]," \xB7 ",he.units," across labels"]}),ze(M)?(0,O.jsxs)("span",{className:"issue",children:["For checking \xB7 List balance ",M.source?.actual]}):M.pending?(0,O.jsx)("span",{className:"checkState",children:"Pending count"}):null]})]}),(0,O.jsx)("div",{className:"typeCell",children:M.unitPrice!==null?Vt(M.unitPrice):"\u2014"}),(0,O.jsxs)("div",{className:"countCell",children:[M.stock.toLocaleString("en-PH"),(0,O.jsx)("span",{children:" units"})]}),(0,O.jsx)("div",{className:"statusCell",children:(0,O.jsx)(Jo,{value:M.status})}),(0,O.jsxs)("div",{className:"actionCell",children:[(0,O.jsxs)("button",{className:"button",onClick:()=>R({mode:"move",item:M}),"aria-label":"Adjust stock for "+ea(M),children:[(0,O.jsx)(Ko,{size:16}),"Adjust",(0,O.jsx)("span",{children:" stock"})]}),(0,O.jsx)("button",{"aria-label":"Edit "+ea(M),className:"button",onClick:()=>R({mode:"item",item:M}),children:(0,O.jsx)(Mi,{size:16})})]})]},M.id)}),!re.length&&(0,O.jsx)(kr,{title:"No matches",info:"Try another name or stock status.",action:"Clear filters",run:vn})]})]})]}),m&&(0,O.jsx)(ck,{...In,data:a,panel:m,pending:ne,remember:Re,canRestore:be,close:()=>y(null)}),L?.mode==="price"&&(0,O.jsx)(ok,{...In,items:L.items}),L?.mode==="line"&&(0,O.jsx)(uk,{...In,items:a.items}),L?.mode==="move"&&(0,O.jsx)(lk,{item:L.item,...In}),L?.mode==="item"&&(0,O.jsx)(sk,{item:L.item,podPrice:j.common,...In}),_&&(0,O.jsxs)("div",{className:"toast",role:"status",children:[(0,O.jsx)(Di,{size:18}),_]})]})}var ut=Te(ra(),1);Fa();var Hi=Te(ra(),1);Fa();Fa();var Nk="https://www.facebook.com/share/1EGK97ncW4/",sx=999999,lx=40;function jl(t){return!!t&&!t.pending&&(t.status===lt[0]||t.status===lt[1])&&t.price!=null&&Number.isFinite(t.price)&&t.price>0&&(t.highPrice==null||Number.isFinite(t.highPrice)&&t.highPrice>=t.price)}function ux(t){if(!/^\d+$/.test(t))return 0;let e=Number(t);return e>=1&&e<=sx?e:0}function cx(t,e){let a=ux(e);if(!jl(t)||!a)return null;let n=Math.round(t.price*100)*a,r=Math.round((t.highPrice??t.price)*100)*a;return{item:t,count:a,low:n,high:r,subtotal:gn({price:n/100,highPrice:r/100})}}function Mk(t,e,a){if(!e.length||e.length>lx||new Set(e.map(m=>m.id)).size!==e.length)return null;let n=new Map(t.map(m=>[m.id,m])),r=[],i=[],o=0,l=0,u=0;for(let m of e){let y=cx(n.get(m.id),m.quantity);if(!y)return null;o+=y.low,l+=y.high,u+=y.count,i.push(y.item.status),r.push(ea(y.item)+`
`+y.count+" \xD7 "+gn(y.item)+" = "+y.subtotal)}let c=gn({price:o/100,highPrice:l/100}),f=a.trim().replace(/\s+/g," ").slice(0,160);return{message:["Hi Dispo Bar! Ito po ang order request ko.",...r,"Estimated total: "+c+(f?`
Note: `+f:""),"Paki-confirm po ang stock at final price. Salamat!"].join(`

`),total:c,count:u,availability:i.join("|")}}function Ok(t,e){return t.message===e?.message&&t.availability===e.availability}async function Vk(t,e){try{if(typeof navigator.clipboard?.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}if(e?.isConnected&&e.value===t)try{return e.focus(),e.select(),e.setSelectionRange(0,t.length),document.execCommand("copy")===!0}catch{}return!1}var W=Te(Tt(),1),TV=".orderSheet{grid-template-columns:minmax(0,1fr);overflow-wrap:anywhere;padding-top:29px;gap:15px}.orderSheet .button{white-space:normal;text-align:center}.orderSheet .eyebrow{margin-bottom:6px;padding-right:35px}.orderSheet .sellHint,.orderSheet .sellTotal{flex-wrap:wrap}.orderSheet .orderQuantity{display:grid;grid-template-columns:44px minmax(0,1fr) 44px;margin:0;gap:6px;max-width:174px}.orderSheet .orderQuantity .button{padding:0}.orderSheet .orderQuantity input{font-size:1.07rem;text-align:center;padding:0 3px;height:44px}.orderSheet textarea{display:block;background:#0c0f14;color:var(--text);border:1px solid var(--soft);border-radius:12px;width:100%;margin-top:7px;font-size:1rem;line-height:1.45;padding:12px 14px;resize:vertical;min-height:9rem;user-select:text;-webkit-user-select:text}.orderSheet textarea:focus{border-color:var(--mint)}.orderSheet .orderFoot{font-size:.8rem;line-height:1.5;color:#aab3bd}.orderSheet .link{min-height:42px}.orderSheet .orderTotal{font-size:1.25rem}.orderSheet .orderActions{display:flex;justify-content:space-between;gap:4px;flex-wrap:wrap}.orderSheet .orderActions button{flex:1 1 auto;font-size:.89rem}.orderSheet .orderActions .link{justify-content:start}.orderSheet .orderActions .button{padding:0 10px}.orderSheet .orderStep{display:grid;gap:9px}.orderSheet .orderStep strong{font-size:1rem;color:#e5faf5}.orderSheet .orderStep b{color:var(--mint);font-weight:600}.orderSheet .orderStep p{line-height:1.5}.orderSheet .addLine{margin:-9px 0}.orderSheet .orderLine{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}.orderSheet .orderQuote{overflow-wrap:anywhere;min-width:0}.orderSheet .orderQuantityRow{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}.orderSheet .itemSummary{font-size:1.16rem;line-height:1.28;letter-spacing:-.015em}.orderSheet .lineBrand{font-size:.81rem;line-height:1.45;color:#b5c5cf;margin-bottom:4px}.orderSheet .qtyPrompt{font-size:.9rem;font-weight:500;color:#d4dae2;width:auto}.orderSheet .orderTitle{font-size:1.68rem;line-height:1.16}.orderSheet .orderHint{line-height:1.5;color:#b5c5cf;font-size:.88rem}.orderSheet .orderRowFooter{display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:space-between;margin-top:-4px}.orderSheet .orderRowFooter b{font-weight:610;color:var(--mint)}.orderSheet .orderRowFooter button{padding:0 10px}.orderSheet .orderDivider{border-top:1px solid var(--border);margin:0;padding-top:12px}.orderSheet .orderBad{color:var(--amber);font-size:.89rem}.orderSheet .orderGuide{font-size:.91rem;color:#c4d0d8}.orderStart{margin:0 0 14px}.orderSheet .orderNote{color:#aab3bd;font-weight:400}";function dx({step:t,title:e}){return(0,W.jsxs)("div",{children:[(0,W.jsxs)("div",{className:"eyebrow",children:["Dispo Bar \xB7 ",t," of 2"]}),(0,W.jsx)("h2",{className:"orderTitle",children:e})]})}function EV({p:t,line:e,index:a,update:n,remove:r}){let i=cx(t,e.quantity),o=ux(e.quantity),l="qty-"+a;return(0,W.jsxs)("section",{className:"sellLine orderLine",children:[(0,W.jsxs)("div",{className:"orderQuote",children:[(0,W.jsx)("p",{className:"lineBrand",children:t?.brand}),(0,W.jsx)("strong",{className:"itemSummary",children:t?.name??"Unavailable product"}),t?.variant&&(0,W.jsx)("p",{className:"smallNote",children:t.variant})]}),jl(t)?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)("div",{className:"sellHint",children:[(0,W.jsxs)("span",{children:[gn(t)," each"]}),(0,W.jsx)(Jo,{value:t.status})]}),(0,W.jsxs)("div",{className:"orderQuantityRow",children:[(0,W.jsx)("label",{className:"qtyPrompt",htmlFor:l,children:"Quantity"}),(0,W.jsxs)("div",{className:"orderQuantity",children:[(0,W.jsx)("button",{className:"button","aria-label":"Decrease quantity for "+t.name,type:"button",disabled:o<=1,onClick:()=>n(String(o-1)),children:(0,W.jsx)(Lr,{size:18})}),(0,W.jsx)("input",{id:l,type:"text",inputMode:"numeric",pattern:"[0-9]+",autoComplete:"off",required:!0,value:e.quantity,"aria-invalid":!o,"aria-describedby":o?void 0:l+"-error",onChange:u=>n(u.target.value),onBlur:()=>{o&&n(String(o))}}),(0,W.jsx)("button",{className:"button","aria-label":"Increase quantity for "+t.name,type:"button",disabled:o>=sx,onClick:()=>n(String(o+1)),children:(0,W.jsx)(Ia,{size:18})})]})]}),!o&&(0,W.jsx)("p",{className:"orderBad",id:l+"-error",role:"alert",children:"Enter a whole number from 1 to 999,999."})]}):(0,W.jsx)("p",{role:"alert",className:"orderBad",children:"This item is no longer available. Please review your order."}),r&&(0,W.jsxs)("div",{className:"orderRowFooter orderDivider",children:[(0,W.jsxs)("button",{type:"button",className:"link","aria-label":"Remove "+(t?.name??"item"),onClick:r,children:[(0,W.jsx)(Wo,{size:16}),"Remove"]}),(0,W.jsx)("b",{children:i?.subtotal})]})]})}function AV({draft:t,latest:e,state:a,copy:n,edit:r}){let i=(0,Hi.useRef)(null),o=!Ok(t,e),l=a==="busy",u=a==="copied";return o?(0,W.jsxs)("div",{className:"form orderSheet",children:[(0,W.jsx)(dx,{step:2,title:"Review your order"}),(0,W.jsx)("p",{className:"guideNote",role:"alert",children:"A price or availability changed. Please discard the previous copy, review the order and copy it again."}),(0,W.jsx)("button",{type:"button",className:"button primary saveFull",onClick:r,disabled:l,children:"Review order"})]}):(0,W.jsxs)("div",{className:"form orderSheet",children:[(0,W.jsx)(dx,{step:2,title:l?"Copying order\u2026":u?"Order copied":"Copy your order"}),(0,W.jsxs)("div",{className:u?"guideNote orderStep":"error orderStep","aria-live":"polite",role:"status",children:[!l&&!u&&(0,W.jsx)("strong",{children:"Automatic copy is unavailable."}),u?(0,W.jsxs)("p",{children:[(0,W.jsx)(va,{size:17})," Your message is ready. Nothing has been sent yet."]}):(0,W.jsx)("p",{children:l?"Preparing your message\u2026":"Tap and hold the message below, choose Select all, then Copy."}),(0,W.jsxs)("p",{children:["Open the Dispo Bar page. Tap ",(0,W.jsx)("b",{children:"Message"}),", paste your order in Messenger and tap ",(0,W.jsx)("b",{children:"Send"}),"."]})]}),(0,W.jsxs)("label",{children:["Order message",(0,W.jsx)("textarea",{readOnly:!0,rows:Math.min(11,t.message.split(`
`).length+2),ref:i,value:t.message,onFocus:c=>c.currentTarget.select(),spellCheck:!1})]}),(0,W.jsxs)("div",{className:"orderActions",children:[(0,W.jsxs)("button",{className:"link",type:"button",disabled:l,onClick:r,children:[(0,W.jsx)(Nl,{size:17}),"Edit order"]}),(0,W.jsxs)("button",{className:"button",type:"button",disabled:l,onClick:()=>n(t,i.current),children:[(0,W.jsx)(Pi,{size:17}),u?"Copy again":"Copy message"]})]}),!l&&(0,W.jsxs)("a",{href:Nk,target:"_blank",rel:"noopener noreferrer",className:"button primary saveFull",children:["Open Facebook Page ",(0,W.jsx)(gd,{size:18})]}),(0,W.jsx)("p",{className:"orderGuide",children:"Wait for the shop to confirm the quantity and final price. Copying this message does not reserve stock or take payment."}),(0,W.jsxs)("p",{className:"orderFoot orderDivider",children:["18+ only. ",zi]})]})}function Bk({first:t,items:e,back:a,close:n}){let[r,i]=(0,Hi.useState)([{id:t.id,quantity:"1"}]),[o,l]=(0,Hi.useState)(""),[u,c]=(0,Hi.useState)(!1),[f,p]=(0,Hi.useState)(null),[m,y]=(0,Hi.useState)("manual"),E=e.filter(I=>jl(I)&&!r.some(g=>g.id===I.id)),A=Mk(e,r,o);async function T(I,g){if(m==="busy")return;let S=Vk(I.message,g);p(I),y("busy"),y(await S?"copied":"manual")}return(0,W.jsxs)(ua,{title:f?"Send your order":"Order details",onClose:n,children:[(0,W.jsx)("style",{children:TV}),f?(0,W.jsx)(AV,{draft:f,latest:A,state:m,copy:T,edit:()=>p(null)}):(0,W.jsxs)("form",{className:"form ledgerForm orderSheet",noValidate:!0,onSubmit:I=>{I.preventDefault(),A&&T(A)},children:[(0,W.jsx)(dx,{step:1,title:"Order details"}),r.map((I,g)=>(0,W.jsx)(EV,{p:e.find(S=>S.id===I.id),line:I,index:g,update:S=>i(k=>k.map(V=>V.id===I.id?{...V,quantity:S}:V)),remove:r.length>1?()=>i(S=>S.filter(k=>k.id!==I.id)):void 0},I.id)),E.length>0&&r.length<lx&&(u?(0,W.jsxs)("div",{children:[(0,W.jsxs)("label",{children:["Add another item",(0,W.jsxs)(Ut,{value:"",onChange:I=>{let g=I.target.value;E.some(S=>S.id===g)&&(i(S=>[...S,{id:g,quantity:"1"}]),c(!1))},children:[(0,W.jsx)("option",{value:"",children:"Select product or flavor"}),qn(E).map(([I,g])=>(0,W.jsx)("optgroup",{label:I,children:g.map(S=>(0,W.jsxs)("option",{value:S.id,children:[ea({...S,brand:""})," \xB7 ",gn(S)]},S.id))},I))]})]}),(0,W.jsx)("button",{className:"link",type:"button",onClick:()=>c(!1),children:"Cancel"})]}):(0,W.jsxs)("button",{className:"link addLine",type:"button",onClick:()=>c(!0),children:[(0,W.jsx)(Ia,{size:18}),"Add another item"]})),(0,W.jsxs)("label",{children:["Note ",(0,W.jsx)("span",{className:"orderNote",children:"(optional)"}),(0,W.jsx)("input",{type:"text",value:o,maxLength:160,autoComplete:"off",placeholder:"Any packaging preference?",onChange:I=>l(I.target.value)})]}),(0,W.jsxs)("div",{className:"sellTotal","aria-live":"polite",children:[(0,W.jsxs)("span",{children:["Estimated total",A?" \xB7 "+A.count+" "+(A.count===1?"pc":"pcs"):""]}),(0,W.jsx)("strong",{className:"orderTotal",children:A?.total??"\u2014"})]}),(0,W.jsx)("p",{className:"orderHint",children:"You\u2019ll copy the order, then paste and send it in Messenger. The shop will confirm availability and the final price."}),(0,W.jsxs)("button",{className:"button primary saveFull",type:"submit",disabled:!A,children:[(0,W.jsx)(Pi,{size:18}),"Copy order & continue"]}),(0,W.jsxs)("button",{className:"link",type:"button",onClick:a,children:[(0,W.jsx)(Nl,{size:17}),"Back to product"]}),(0,W.jsxs)("p",{className:"orderFoot orderDivider",children:["18+ only. ",zi]})]})]},f?"message":"details")}var D=Te(Tt(),1);function hx({denied:t=!1,choose:e}){let[a,n]=(0,ut.useState)(!1),r=t||a,[i,o]=(0,ut.useState)(!1),[l,u]=(0,ut.useState)("");async function c(f){if(!(i||r)){u(""),o(!0),f||n(!0);try{await e(f)}catch(p){f&&u(Qo(p))}finally{o(!1)}}}return(0,D.jsx)("main",{className:"gate ageGate",children:(0,D.jsxs)("section",{children:[(0,D.jsxs)("div",{className:"ageBrand",children:[(0,D.jsx)(Rd,{}),(0,D.jsx)("span",{className:"age",children:"18+"})]}),(0,D.jsx)("h1",{children:r?"Adults only":"Are you 18 or older?"}),r?(0,D.jsx)("p",{role:"status",children:"This catalog is unavailable to anyone under 18. You can close this tab."}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("p",{children:"This catalog is for adults aged 18 and over."}),(0,D.jsx)("button",{type:"button",className:"button primary",onClick:()=>c(!0),disabled:i,children:i?"Please wait\u2026":"Yes, I\u2019m 18 or older"}),(0,D.jsx)("button",{type:"button",className:"button",onClick:()=>c(!1),disabled:i,children:"I\u2019m under 18"}),l&&(0,D.jsx)("div",{className:"error",role:"alert",children:l})]}),(0,D.jsx)("div",{className:"ageLegal",children:K1})]})})}function kV({close:t,saved:e,view:a}){return(0,D.jsx)(ua,{title:"How to buy",onClose:t,children:(0,D.jsxs)("div",{className:"form customerGuide",children:[(0,D.jsxs)("div",{children:[(0,D.jsx)("div",{className:"eyebrow",children:"Dispo Bar \xB7 18+"}),(0,D.jsx)("h2",{children:"How to buy"})]}),(0,D.jsxs)("ol",{children:[(0,D.jsxs)("li",{children:[(0,D.jsx)(Bi,{}),(0,D.jsxs)("div",{children:[(0,D.jsx)("strong",{children:"1. Check availability"}),(0,D.jsx)("p",{children:"Tap an available item, check its price and choose Order via Facebook."})]})]}),(0,D.jsxs)("li",{children:[(0,D.jsx)(Pi,{}),(0,D.jsxs)("div",{children:[(0,D.jsx)("strong",{children:"2. Copy your order"}),(0,D.jsx)("p",{children:"Enter the quantity and add any other items. Review the estimated total, then tap Copy order & continue. If needed, select the message and copy it manually."})]})]}),(0,D.jsxs)("li",{children:[(0,D.jsx)(Bl,{}),(0,D.jsxs)("div",{children:[(0,D.jsx)("strong",{children:"3. Send in Messenger"}),(0,D.jsx)("p",{children:"Tap Open Facebook Page, then Message. Paste the order and tap Send. Wait for Dispo Bar to confirm stock and the final price."})]})]})]}),(0,D.jsx)("div",{className:"guideNote",children:"For adults 18+ only. Preparing a message does not send it, reserve stock or take payment."}),(0,D.jsx)("button",{type:"button",className:"button primary",onClick:()=>a(e>0),children:e?"View saved items ("+e+")":"Browse catalog"})]})})}var es=["Default order","Name A\u2013Z","Recently updated","Availability"],fx={brand:"",status:"",order:es[0]};function RV({brands:t,initial:e,apply:a,close:n}){let[r,i]=(0,ut.useState)(e);return(0,D.jsx)(ua,{title:"Filters",onClose:n,children:(0,D.jsxs)("div",{className:"form",children:[(0,D.jsx)("h2",{children:"Filters"}),(0,D.jsxs)("label",{children:["Brand",(0,D.jsxs)(Ut,{value:r.brand,onChange:o=>i({...r,brand:o.target.value}),children:[(0,D.jsx)("option",{value:"",children:"All brands"}),t.map(o=>(0,D.jsx)("option",{children:o},o))]})]}),(0,D.jsxs)("label",{children:["Availability",(0,D.jsxs)(Ut,{value:r.status,onChange:o=>i({...r,status:o.target.value}),children:[(0,D.jsx)("option",{value:"",children:"Any status"}),lt.map(o=>(0,D.jsx)("option",{children:o},o))]})]}),(0,D.jsxs)("label",{children:["Sort by",(0,D.jsx)(Ut,{value:r.order,onChange:o=>i({...r,order:o.target.value}),children:es.map(o=>(0,D.jsx)("option",{children:o},o))})]}),(0,D.jsxs)("div",{className:"actions",children:[(0,D.jsx)("button",{className:"button",onClick:()=>a(fx),children:"Reset"}),(0,D.jsxs)("button",{className:"button primary",onClick:()=>a(r),children:[(0,D.jsx)(va,{size:18}),"Apply filters"]})]})]})})}function DV({p:t,items:e,saved:a,close:n,toggle:r}){let[i,o]=(0,ut.useState)(!1);if(i)return(0,D.jsx)(Bk,{first:t,items:e,back:()=>o(!1),close:n});let l=t.brand===Lt;return(0,D.jsx)(ua,{title:t.name,onClose:n,children:(0,D.jsxs)("div",{className:"detail",children:[(t.photo||t.linePhoto)&&(0,D.jsxs)("div",{className:"detailImage",children:[(0,D.jsx)(qi,{art:-1,photo:t.photo||t.linePhoto}),!t.photo&&t.linePhoto&&(0,D.jsx)("small",{children:"Product line photo"})]}),(0,D.jsxs)("div",{className:"detailBody",children:[(0,D.jsxs)("div",{className:"split",children:[(0,D.jsx)("div",{className:"label",children:t.brand}),(0,D.jsx)(Jo,{value:t.status})]}),(0,D.jsx)("h2",{children:t.name}),l&&(0,D.jsx)("p",{className:"podNotice",children:"Black, XBlack and Smug Pod Formula share one listing per mentholated flavor. Packaging may vary."}),(0,D.jsxs)("dl",{children:[t.price!=null&&(0,D.jsxs)("div",{children:[(0,D.jsx)("dt",{children:"Price per unit"}),(0,D.jsx)("dd",{className:"catalogPrice",children:gn(t)})]}),(0,D.jsxs)("div",{children:[(0,D.jsx)("dt",{children:"Category"}),(0,D.jsx)("dd",{children:t.category})]}),t.variant&&(0,D.jsxs)("div",{children:[(0,D.jsx)("dt",{children:l?"Also labeled":UA(t.category)}),(0,D.jsx)("dd",{children:t.variant})]}),t.pending?(0,D.jsxs)("div",{children:[(0,D.jsx)("dt",{children:"Inventory"}),(0,D.jsx)("dd",{children:"Pending stock check"})]}):(0,D.jsxs)("div",{children:[(0,D.jsx)("dt",{children:"Updated (PHT)"}),(0,D.jsx)("dd",{children:Ua(t.updated)})]})]}),jl(t)&&(0,D.jsxs)("button",{type:"button",className:"button primary saveFull",style:{marginBottom:12,whiteSpace:"normal"},"aria-haspopup":"dialog",onClick:()=>o(!0),children:[(0,D.jsx)(Bl,{size:19}),"Order via Facebook"]}),(0,D.jsx)("p",{className:"detailWarning",children:zi}),(0,D.jsxs)("button",{className:"button saveFull "+(a?"selected":""),"aria-pressed":a,onClick:r,children:[(0,D.jsx)(Un,{size:20,fill:a?"currentColor":"none"}),a?"Saved":"Save product"]})]})]})})}function Uk({item:t,showBrand:e=!1,open:a,saved:n,toggle:r}){let i=n.includes(t.id),o=t.photo||(e?t.linePhoto:"");return(0,D.jsxs)("article",{className:"flavorRow",children:[(0,D.jsxs)("button",{className:"openFlavor",onClick:()=>a(t.id),"aria-label":"View "+ea(t)+(t.price!=null?", "+gn(t):"")+", "+t.status,children:[o&&(0,D.jsx)(qi,{small:!0,art:-1,photo:o}),(0,D.jsxs)("div",{className:"flavorName",children:[e&&(0,D.jsx)("small",{children:t.brand}),(0,D.jsx)("strong",{children:t.name}),t.variant&&(0,D.jsx)("span",{children:t.variant})]}),(0,D.jsxs)("div",{className:"priceStatus",children:[t.price!=null&&(0,D.jsx)("b",{className:"catalogPrice",children:gn(t)}),(0,D.jsx)(Jo,{value:t.status})]})]}),(0,D.jsx)("button",{className:"icon rowSave","aria-label":(i?"Unsave ":"Save ")+ea(t),"aria-pressed":i,onClick:()=>r(t.id),children:(0,D.jsx)(Un,{size:18,fill:i?"currentColor":"none"})})]})}function PV({list:t,brand:e,expand:a,...n}){let[r,i]=(0,ut.useState)(!1),[o,l]=(0,ut.useState)(!1),{linePhoto:u,category:c}=t[0],f=e===Lt,p=c==="Cartridges"?pd:c==="Accessories"?sd:c==="Pods"?_r:zo,m=a||r,y=t.length>1;return(0,D.jsxs)("section",{className:"lineCard","aria-label":e,children:[o&&u&&(0,D.jsx)(ua,{wide:!0,title:e+" line photo",onClose:()=>l(!1),children:(0,D.jsxs)("div",{className:"form",children:[(0,D.jsx)("h2",{children:e}),(0,D.jsx)("img",{src:u,alt:e+" product line",className:"lineZoom"}),(0,D.jsxs)("p",{className:"smallNote",children:["Check the catalog for current prices and availability. ",zi]})]})}),(0,D.jsxs)("div",{className:"lineTop",children:[u&&(0,D.jsxs)("button",{type:"button",className:"photoThumb",onClick:()=>l(!0),"aria-label":"View "+e+" photo",children:[(0,D.jsx)("img",{src:u,alt:e+" product line",loading:"lazy"}),(0,D.jsx)(Ad,{size:19})]}),(0,D.jsxs)("div",{className:"lineInfo",children:[(0,D.jsxs)("span",{className:"lineMeta",children:[(0,D.jsx)(p,{size:16}),f?"Mentholated pods":c]}),(0,D.jsx)("h2",{children:e}),(0,D.jsxs)("span",{className:"lineCount",children:[t.length," ",f?y?"flavors":"flavor":y?"items":"item"]})]})]}),f&&(0,D.jsx)("p",{className:"podCaption",children:"Matching flavors share one listing. Packaging may vary."}),(0,D.jsx)("div",{className:"flavors",children:(m?t:t.slice(0,4)).map(E=>(0,D.jsx)(Uk,{item:E,...n},E.id))}),t.length>4&&!a&&(0,D.jsxs)("button",{className:"moreLine",onClick:()=>i(!r),"aria-expanded":r,children:[r?"Show fewer":"Show all "+t.length,r?(0,D.jsx)(hd,{size:16}):(0,D.jsx)(Cr,{size:16})]})]})}function Fk({initial:t,account:e}){let a="dispo-bar-saved-v1:"+e,n=t,[r,i]=(0,ut.useState)([]),[o,l]=(0,ut.useState)(!1),[u,c]=(0,ut.useState)(""),[f,p]=(0,ut.useState)(""),[m,y]=(0,ut.useState)(fx),[E,A]=(0,ut.useState)(!1),[T,I]=(0,ut.useState)(!1),[g,S]=(0,ut.useState)(!1),[k,V]=(0,ut.useState)(""),[q,b]=(0,ut.useState)(!1),v=n.items,w=v.find(Q=>Q.id===k),C=Array.from(new Set(v.map(Q=>Q.brand))).sort(),L=Xo.filter(Q=>v.some(oe=>oe.category===Q)),R=v.filter(Q=>r.includes(Q.id)||Q.sources?.some(oe=>r.includes(oe))),_=R.map(Q=>Q.id),ne=(o?R:v).filter(Q=>(!f||Q.category===f)&&(!E||Q.status!==lt[2])&&(!m.brand||Q.brand===m.brand)&&(!m.status||Q.status===m.status)&&im(Q,u,zA(Q)));m.order===es[1]&&ne.sort((Q,oe)=>Q.name.localeCompare(oe.name)),m.order===es[2]&&ne.sort((Q,oe)=>oe.updated-Q.updated),m.order===es[3]&&ne.sort((Q,oe)=>lt.indexOf(Q.status)-lt.indexOf(oe.status));let Oe=qn(ne);m.order===es[0]&&Oe.sort((Q,oe)=>+(Q[1].length===1)-+(oe[1].length===1));let[be,Le]=(0,ut.useState)(!1),Re=+!!m.brand+ +!!m.status+ +(m.order!==es[0]);function ct(){y(fx),c(""),p(""),A(!1)}function ze(Q){Le(!1),l(Q),ct(),V(""),window.history.pushState(null,"",Q?"./#saved":"./"),window.scrollTo(0,0)}(0,ut.useEffect)(()=>{function Q(){try{let it=JSON.parse(localStorage.getItem(a)??"[]");Array.isArray(it)&&i(it.filter($e=>typeof $e=="string"))}catch{b(!0)}}function oe(){l(location.hash==="#saved"),Le(location.hash==="#guide"),ct(),V("")}return Q(),oe(),window.addEventListener("storage",Q),window.addEventListener("popstate",oe),window.addEventListener("hashchange",oe),()=>{window.removeEventListener("storage",Q),window.removeEventListener("popstate",oe),window.removeEventListener("hashchange",oe)}},[]);function Je(Q){let oe=new Set([Q,...v.find($e=>$e.id===Q)?.sources??[]]),it=_.includes(Q)?r.filter($e=>!oe.has($e)):[...r,Q];i(it);try{localStorage.setItem(a,JSON.stringify(it))}catch{b(!0)}}let dt={saved:_,toggle:Je,open:V};return(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(cm,{active:o?"saved":"shop",guide:()=>Le(!0),saved:R.length,navigate:ze}),(0,D.jsxs)("main",{children:[(0,D.jsx)("div",{className:"hero",children:(0,D.jsxs)("div",{className:"wrap heroInside",children:[(0,D.jsx)("div",{className:"eyebrow",children:o?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(Un,{size:16}),"Saved on this device"]}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(Sd,{size:17}),"Stock availability"]})}),(0,D.jsxs)("h1",{children:[o?"Saved products":"Stock finder",(0,D.jsx)("span",{children:"."})]}),(0,D.jsx)(dm,{q:u,set:c,placeholder:"Search by brand, product, or flavor",hero:!0})]})}),(0,D.jsxs)("section",{className:"wrap listing","aria-label":"Product availability",children:[q&&(0,D.jsx)("div",{className:"stale",children:"Saved products are available only until you close this tab."}),(0,D.jsxs)("div",{className:"catalogWarning",children:[(0,D.jsx)("strong",{children:"18+"}),(0,D.jsx)("span",{children:zi})]}),o&&R.length>0&&(0,D.jsxs)("div",{className:"savedHint",children:[(0,D.jsx)(Ld,{size:19}),(0,D.jsx)("span",{children:"Tap an available item to prepare an order. Saving items does not reserve them."})]}),(0,D.jsxs)("div",{className:"controls",children:[(0,D.jsx)("div",{className:"categories","aria-label":"Product categories",children:["",...L].map(Q=>(0,D.jsx)("button",{"aria-pressed":f===Q,onClick:oe=>{p(Q),window.innerWidth<760&&oe.currentTarget.scrollIntoView({block:"nearest",inline:"center"})},children:Q||"All products"},Q))}),(0,D.jsxs)("div",{className:"tools",children:[(0,D.jsxs)("button",{className:"switchWrap",role:"switch","aria-checked":E,onClick:()=>{A(!E),!E&&m.status===lt[2]&&y({...m,status:""})},children:[(0,D.jsx)("span",{className:"switch"}),(0,D.jsx)("span",{children:"In stock only"})]}),(0,D.jsxs)("button",{className:"button filters "+(Re?"applied":""),onClick:()=>I(!0),children:[(0,D.jsx)(Ko,{size:17}),"Filters ",Re||""]}),(0,D.jsxs)("div",{className:"view",children:[(0,D.jsx)("button",{"aria-pressed":!g,"aria-label":"Grid view",onClick:()=>S(!1),children:(0,D.jsx)(Ni,{size:18})}),(0,D.jsx)("button",{"aria-pressed":g,"aria-label":"List view",onClick:()=>S(!0),children:(0,D.jsx)(Vi,{size:18})})]})]})]}),(u||f||E||Re>0)&&(0,D.jsxs)("div",{className:"results",children:[(0,D.jsxs)("span",{role:"status",children:[ne.length," ",ne.length===1?"product":"products",m.brand&&" \xB7 "+m.brand,m.status&&" \xB7 "+m.status]}),(0,D.jsxs)("button",{className:"link",onClick:ct,children:[(0,D.jsx)(zn,{size:15}),"Clear all"]})]}),ne.length>0&&(g?(0,D.jsx)("div",{className:"flatList",children:ne.map(Q=>(0,D.jsx)(Uk,{item:Q,showBrand:!0,...dt},Q.id))}):(0,D.jsx)("div",{className:"lineGrid",children:Oe.map(([Q,oe])=>(0,D.jsx)(PV,{brand:Q,list:oe,expand:!!(u||o||m.brand||Oe.length===1),...dt},Q))})),!ne.length&&(o&&!R.length?(0,D.jsx)(kr,{saved:!0,title:"No saved products",info:"Tap the heart on a product to save it on this device.",action:"View catalog",run:()=>ze(!1)}):v.length?(0,D.jsx)(kr,{title:"No matches",info:"Try a different brand, product, or flavor.",action:"Clear filters",run:ct}):(0,D.jsx)(kr,{title:"No products listed",info:"There are no visible products in this catalog yet.",action:"Refresh",run:()=>location.reload()}))]})]}),(0,D.jsx)(ak,{}),be&&(0,D.jsx)(kV,{close:()=>{Le(!1),location.hash==="#guide"&&window.history.replaceState(null,"","./")},saved:R.length,view:ze}),T&&(0,D.jsx)(RV,{initial:m,brands:C,apply:Q=>{y(Q),Q.status===lt[2]&&A(!1),I(!1)},close:()=>I(!1)}),w&&(0,D.jsx)(DV,{p:w,items:v,saved:_.includes(w.id),toggle:()=>Je(w.id),close:()=>V("")},w.id)]})}var Pr=Te(ra(),1);var gx=Te(Tt(),1),mx=1440*60*1e3,yx="dispo-bar-catalog:declined-until:v1";function px(){try{let t=Number(localStorage.getItem(yx));if(Number.isFinite(t)&&t>Date.now())return t}catch{}return 0}function NV(t){try{localStorage.setItem(yx,String(t))}catch{}}function MV(t,e=Date.now()){let a=t?.at?.toMillis?.();return typeof a=="number"&&typeof t?.adult=="boolean"&&a+mx>e?{adult:t.adult,expires:a+mx}:null}function zk({content:t,checking:e,failed:a}){let[n,r]=(0,Pr.useState)(()=>Ba.currentUser?.isAnonymous?Ba.currentUser.uid:""),[i,o]=(0,Pr.useState)(n?void 0:null),[l,u]=(0,Pr.useState)(px),[c,f]=(0,Pr.useState)("");(0,Pr.useEffect)(()=>{let m=y=>{y.key===yx&&u(E=>Math.max(E,px()))};return window.addEventListener("storage",m),()=>window.removeEventListener("storage",m)},[]),(0,Pr.useEffect)(()=>{if(n)return Bo(pn(on,"dispoAge",n),{includeMetadataChanges:!0},m=>{m.metadata.fromCache||m.metadata.hasPendingWrites||o(MV(m.data()))},m=>f(Qo(m)))},[n]),(0,Pr.useEffect)(()=>{let m=()=>{let A=Date.now();l&&l<=A&&u(0),i&&i.expires<=A&&o(null)},y=Math.min(l||1/0,i?.expires||1/0);if(!Number.isFinite(y))return;let E=window.setTimeout(m,Math.max(0,y-Date.now()+5));return document.addEventListener("visibilitychange",m),window.addEventListener("pageshow",m),()=>{clearTimeout(E),document.removeEventListener("visibilitychange",m),window.removeEventListener("pageshow",m)}},[l,i]);async function p(m){if(!m){let A=Date.now()+mx;u(A),NV(A),n&&await j1(on,n,!1);return}if(l>Date.now()||px()||i?.adult===!1)return;let y=Ba.currentUser,E=y?.isAnonymous?y:(await hI(Ba)).user;if(!E.isAnonymous)throw new Error("Guest access unavailable");await j1(on,E.uid,!0),E.uid!==n&&(o(void 0),r(E.uid))}return l||i?.adult===!1?(0,gx.jsx)(hx,{denied:!0,choose:p},"declined"):c?a(c):i===void 0?e:!n||!i?.adult||i.expires<=Date.now()?(0,gx.jsx)(hx,{choose:p},"prompt"):t(n)}Fi();var Z=Te(Tt(),1),Gn=document.body.dataset.view==="admin";function Nr({title:t,children:e,logout:a=!1}){return(0,Z.jsx)("main",{className:"gate ageGate",children:(0,Z.jsxs)("section",{className:"accessBox",children:[(0,Z.jsxs)("div",{className:"ageBrand",children:[(0,Z.jsx)(Rd,{}),(0,Z.jsx)("span",{className:"age",children:"18+"})]}),(0,Z.jsx)("h1",{children:t}),e,Gn&&a&&(0,Z.jsxs)("button",{type:"button",className:"link exit",onClick:()=>{rm()},children:[(0,Z.jsx)(Fo,{size:17}),"Sign out"]})]})})}function Od({message:t}){return(0,Z.jsxs)(Nr,{title:"Unable to connect",logout:!!Ba?.currentUser,children:[(0,Z.jsx)("p",{role:"alert",children:t}),(0,Z.jsxs)("button",{className:"button primary",onClick:()=>location.reload(),children:[(0,Z.jsx)(_d,{size:17}),"Try again"]})]})}function OV(){let[t,e]=(0,At.useState)(!1),[a,n]=(0,At.useState)("");async function r(i){if(i.preventDefault(),t)return;let o=new FormData(i.currentTarget);e(!0),n("");try{await pI(Ba,String(o.get("email")).trim(),String(o.get("password")))}catch(l){n(Tr(l))}finally{e(!1)}}return(0,Z.jsxs)(Nr,{title:"Admin sign in",children:[(0,Z.jsx)("p",{children:"Use the account authorized to manage stock."}),(0,Z.jsxs)("form",{className:"form account",onSubmit:r,children:[(0,Z.jsxs)("label",{children:["Email",(0,Z.jsx)("input",{name:"email",type:"email",autoComplete:"username",required:!0,placeholder:"Email address"})]}),(0,Z.jsxs)("label",{children:["Password",(0,Z.jsx)("input",{name:"password",type:"password",autoComplete:"current-password",required:!0,placeholder:"Password"})]}),a&&(0,Z.jsx)("div",{className:"error",role:"alert",children:a}),(0,Z.jsxs)("button",{type:"submit",className:"button primary",disabled:t,children:[(0,Z.jsx)(bd,{size:17}),t?"Signing in\u2026":"Sign in",(0,Z.jsx)(id,{size:17})]})]})]})}function VV(){let[t,e]=(0,At.useState)(null),[a,n]=(0,At.useState)(""),[r,i]=(0,At.useState)(!1);async function o(c){if(c){e(null),n(""),i(!0);try{if(c.size>75e5)throw Error();e(G1(JSON.parse(await c.text())))}catch(f){n(f instanceof Er?f.message:"Choose the private Dispo Bar JSON backup.")}finally{i(!1)}}}async function l(){if(!(r||!t)){i(!0),n("");try{await XA(on,t)}catch(c){n(c instanceof Er?c.message:Tr(c))}finally{i(!1)}}}let u=t?.events.flatMap(c=>c.sale&&!c.sale.voided?[c.sale]:[])||[];return(0,Z.jsxs)(Nr,{title:"Set up inventory",logout:!0,children:[(0,Z.jsx)("p",{children:"Import your private backup once. Review the counts before saving."}),(0,Z.jsxs)("label",{className:"button chooseFile",children:[(0,Z.jsx)(Td,{size:18}),"Choose backup",(0,Z.jsx)("input",{hidden:!0,disabled:r,type:"file",accept:".json,application/json",onChange:c=>{o(c.target.files?.[0])}})]}),t&&(0,Z.jsxs)("div",{className:"summaryBox",children:[(0,Z.jsxs)("b",{children:[t.stock.rows.length," stock entries \xB7 ",t.stock.rows.reduce((c,f)=>c+f.stock,0).toLocaleString("en-PH")," units"]}),(0,Z.jsxs)("span",{children:[u.length," sales entries \xB7 ",Qe(u.reduce((c,f)=>c+f.quantity*f.price,0))]}),(0,Z.jsxs)("span",{children:[t.photos.length," photos \xB7 ",t.events.filter(c=>!!c.expense).length," expenses"]}),(0,Z.jsxs)("span",{children:["Snapshot taken ",new Date(t.snapshot).toLocaleString("en-PH",{timeZone:"Asia/Manila"})," PHT"]})]}),a&&(0,Z.jsx)("div",{role:"alert",className:"error",children:a}),t&&(0,Z.jsx)("button",{type:"button",className:"button primary",onClick:()=>{l()},disabled:r,children:r?"Importing\u2026":"Import inventory"})]})}function Hk({uid:t}){let[e,a]=(0,At.useState)(Date.now);(0,At.useEffect)(()=>{if(!Gn)return;let c=window.setInterval(()=>a(Date.now()),3e4);return()=>clearInterval(c)},[]);let[n,r]=(0,At.useState)(),[i,o]=(0,At.useState)(""),[l,u]=(0,At.useState)(!1);return(0,At.useEffect)(()=>JA(on,Gn,r,c=>o(Gn?Tr(c):Qo(c)),u),[]),i?(0,Z.jsx)(Od,{message:i}):n===void 0?(0,Z.jsxs)(Nr,{title:l?"Connecting\u2026":"Opening store\u2026",logout:!0,children:[(0,Z.jsx)("p",{children:"Checking the latest records."}),l&&(0,Z.jsx)("button",{className:"button",onClick:()=>location.reload(),children:"Reconnect"})]}):n===null?Gn?(0,Z.jsx)(VV,{}):(0,Z.jsx)(Nr,{title:"Catalog coming soon",children:(0,Z.jsx)("p",{children:"The product list is being prepared. It will appear here automatically when ready."})}):(0,Z.jsxs)(Z.Fragment,{children:[l&&(0,Z.jsx)("div",{role:"alert",className:"offlineNotice",children:"Reconnecting. Stock may be out of date."}),Gn?(0,Z.jsx)(Pk,{initial:{...n,now:Math.max(n.now,e)},account:t}):(0,Z.jsx)(Fk,{initial:n,account:t})]})}function BV({user:t}){let[e,a]=(0,At.useState)(),[n,r]=(0,At.useState)("");return(0,At.useEffect)(()=>Bo(pn(on,"dispoAccess",t.uid),{includeMetadataChanges:!0},i=>{i.metadata.fromCache||a(i.data()?.role||"none")},i=>r(Tr(i))),[t.uid]),n?(0,Z.jsx)(Od,{message:n}):e?e!=="admin"?(0,Z.jsx)(Nr,{title:"Access required",logout:!0,children:(0,Z.jsx)("p",{children:"This account has no access to this page. Contact the store owner."})}):(0,Z.jsx)(Hk,{uid:t.uid}):(0,Z.jsx)(Nr,{title:"Checking access\u2026",logout:!0,children:(0,Z.jsx)("p",{children:"Connecting to the store."})})}function UV(){let[t,e]=(0,At.useState)(()=>Ba.currentUser),[a,n]=(0,At.useState)("");return(0,At.useEffect)(()=>mI(Ba,e,r=>n(Tr(r))),[]),a?(0,Z.jsx)(Od,{message:a}):t&&!t.isAnonymous?(0,Z.jsx)(BV,{user:t},t.uid):(0,Z.jsx)(OV,{})}var vx=(0,qk.createRoot)(document.getElementById("app"));VA()?BA(Gn).then(()=>vx.render(Gn?(0,Z.jsx)(UV,{}):(0,Z.jsx)(zk,{checking:(0,Z.jsx)(Nr,{title:"Opening catalog\u2026",children:(0,Z.jsx)("p",{children:"Checking availability."})}),failed:t=>(0,Z.jsx)(Od,{message:t}),content:t=>(0,Z.jsx)(Hk,{uid:t},t)}))).catch(t=>vx.render((0,Z.jsx)(Od,{message:Gn?Tr(t):Qo(t)}))):vx.render((0,Z.jsxs)(Nr,{title:"Firebase setup required",children:[(0,Z.jsx)("p",{children:"The store is not connected yet."}),Gn&&(0,Z.jsx)("p",{children:"Paste the Web app settings into firebase-config.js, then refresh this page."})]}));})();
