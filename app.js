"use strict";(()=>{var Zk=Object.create;var Em=Object.defineProperty;var Jk=Object.getOwnPropertyDescriptor;var $k=Object.getOwnPropertyNames;var e2=Object.getPrototypeOf,t2=Object.prototype.hasOwnProperty;var qd=(t,e)=>()=>(t&&(e=t(t=0)),e);var wn=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports),a2=(t,e)=>{for(var a in e)Em(t,a,{get:e[a],enumerable:!0})},n2=(t,e,a,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of $k(e))!t2.call(t,r)&&r!==a&&Em(t,r,{get:()=>e[r],enumerable:!(n=Jk(e,r))||n.enumerable});return t};var De=(t,e,a)=>(a=t!=null?Zk(e2(t)):{},n2(e||!t||!t.__esModule?Em(a,"default",{value:t,enumerable:!0}):a,t));var cb=wn(ue=>{"use strict";/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rm=Symbol.for("react.transitional.element"),r2=Symbol.for("react.portal"),i2=Symbol.for("react.fragment"),s2=Symbol.for("react.strict_mode"),o2=Symbol.for("react.profiler"),l2=Symbol.for("react.consumer"),u2=Symbol.for("react.context"),c2=Symbol.for("react.forward_ref"),d2=Symbol.for("react.suspense"),f2=Symbol.for("react.memo"),rb=Symbol.for("react.lazy"),h2=Symbol.for("react.activity"),eb=Symbol.iterator;function p2(t){return t===null||typeof t!="object"?null:(t=eb&&t[eb]||t["@@iterator"],typeof t=="function"?t:null)}var ib={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},sb=Object.assign,ob={};function Zs(t,e,a){this.props=t,this.context=e,this.refs=ob,this.updater=a||ib}Zs.prototype.isReactComponent={};Zs.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Zs.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function lb(){}lb.prototype=Zs.prototype;function Dm(t,e,a){this.props=t,this.context=e,this.refs=ob,this.updater=a||ib}var Pm=Dm.prototype=new lb;Pm.constructor=Dm;sb(Pm,Zs.prototype);Pm.isPureReactComponent=!0;var tb=Array.isArray;function km(){}var qe={H:null,A:null,T:null,S:null},ub=Object.prototype.hasOwnProperty;function Nm(t,e,a){var n=a.ref;return{$$typeof:Rm,type:t,key:e,ref:n!==void 0?n:null,props:a}}function m2(t,e){return Nm(t.type,e,t.props)}function Mm(t){return typeof t=="object"&&t!==null&&t.$$typeof===Rm}function g2(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var ab=/\/+/g;function Am(t,e){return typeof t=="object"&&t!==null&&t.key!=null?g2(""+t.key):e.toString(36)}function y2(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(km,km):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Ys(t,e,a,n,r){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var s=!1;if(t===null)s=!0;else switch(i){case"bigint":case"string":case"number":s=!0;break;case"object":switch(t.$$typeof){case Rm:case r2:s=!0;break;case rb:return s=t._init,Ys(s(t._payload),e,a,n,r)}}if(s)return r=r(t),s=n===""?"."+Am(t,0):n,tb(r)?(a="",s!=null&&(a=s.replace(ab,"$&/")+"/"),Ys(r,e,a,"",function(c){return c})):r!=null&&(Mm(r)&&(r=m2(r,a+(r.key==null||t&&t.key===r.key?"":(""+r.key).replace(ab,"$&/")+"/")+s)),e.push(r)),1;s=0;var l=n===""?".":n+":";if(tb(t))for(var u=0;u<t.length;u++)n=t[u],i=l+Am(n,u),s+=Ys(n,e,a,i,r);else if(u=p2(t),typeof u=="function")for(t=u.call(t),u=0;!(n=t.next()).done;)n=n.value,i=l+Am(n,u++),s+=Ys(n,e,a,i,r);else if(i==="object"){if(typeof t.then=="function")return Ys(y2(t),e,a,n,r);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return s}function Hd(t,e,a){if(t==null)return t;var n=[],r=0;return Ys(t,n,"","",function(i){return e.call(a,i,r++)}),n}function v2(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(a){(t._status===0||t._status===-1)&&(t._status=1,t._result=a)},function(a){(t._status===0||t._status===-1)&&(t._status=2,t._result=a)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var nb=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},I2={map:Hd,forEach:function(t,e,a){Hd(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return Hd(t,function(){e++}),e},toArray:function(t){return Hd(t,function(e){return e})||[]},only:function(t){if(!Mm(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ue.Activity=h2;ue.Children=I2;ue.Component=Zs;ue.Fragment=i2;ue.Profiler=o2;ue.PureComponent=Dm;ue.StrictMode=s2;ue.Suspense=d2;ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=qe;ue.__COMPILER_RUNTIME={__proto__:null,c:function(t){return qe.H.useMemoCache(t)}};ue.cache=function(t){return function(){return t.apply(null,arguments)}};ue.cacheSignal=function(){return null};ue.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var n=sb({},t.props),r=t.key;if(e!=null)for(i in e.key!==void 0&&(r=""+e.key),e)!ub.call(e,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&e.ref===void 0||(n[i]=e[i]);var i=arguments.length-2;if(i===1)n.children=a;else if(1<i){for(var s=Array(i),l=0;l<i;l++)s[l]=arguments[l+2];n.children=s}return Nm(t.type,r,n)};ue.createContext=function(t){return t={$$typeof:u2,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:l2,_context:t},t};ue.createElement=function(t,e,a){var n,r={},i=null;if(e!=null)for(n in e.key!==void 0&&(i=""+e.key),e)ub.call(e,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(r[n]=e[n]);var s=arguments.length-2;if(s===1)r.children=a;else if(1<s){for(var l=Array(s),u=0;u<s;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(n in s=t.defaultProps,s)r[n]===void 0&&(r[n]=s[n]);return Nm(t,i,r)};ue.createRef=function(){return{current:null}};ue.forwardRef=function(t){return{$$typeof:c2,render:t}};ue.isValidElement=Mm;ue.lazy=function(t){return{$$typeof:rb,_payload:{_status:-1,_result:t},_init:v2}};ue.memo=function(t,e){return{$$typeof:f2,type:t,compare:e===void 0?null:e}};ue.startTransition=function(t){var e=qe.T,a={};qe.T=a;try{var n=t(),r=qe.S;r!==null&&r(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(km,nb)}catch(i){nb(i)}finally{e!==null&&a.types!==null&&(e.types=a.types),qe.T=e}};ue.unstable_useCacheRefresh=function(){return qe.H.useCacheRefresh()};ue.use=function(t){return qe.H.use(t)};ue.useActionState=function(t,e,a){return qe.H.useActionState(t,e,a)};ue.useCallback=function(t,e){return qe.H.useCallback(t,e)};ue.useContext=function(t){return qe.H.useContext(t)};ue.useDebugValue=function(){};ue.useDeferredValue=function(t,e){return qe.H.useDeferredValue(t,e)};ue.useEffect=function(t,e){return qe.H.useEffect(t,e)};ue.useEffectEvent=function(t){return qe.H.useEffectEvent(t)};ue.useId=function(){return qe.H.useId()};ue.useImperativeHandle=function(t,e,a){return qe.H.useImperativeHandle(t,e,a)};ue.useInsertionEffect=function(t,e){return qe.H.useInsertionEffect(t,e)};ue.useLayoutEffect=function(t,e){return qe.H.useLayoutEffect(t,e)};ue.useMemo=function(t,e){return qe.H.useMemo(t,e)};ue.useOptimistic=function(t,e){return qe.H.useOptimistic(t,e)};ue.useReducer=function(t,e,a){return qe.H.useReducer(t,e,a)};ue.useRef=function(t){return qe.H.useRef(t)};ue.useState=function(t){return qe.H.useState(t)};ue.useSyncExternalStore=function(t,e,a){return qe.H.useSyncExternalStore(t,e,a)};ue.useTransition=function(){return qe.H.useTransition()};ue.version="19.2.6"});var sa=wn((xV,db)=>{"use strict";db.exports=cb()});var bb=wn(Xe=>{"use strict";/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function Um(t,e){var a=t.length;t.push(e);e:for(;0<a;){var n=a-1>>>1,r=t[n];if(0<Gd(r,e))t[n]=e,t[a]=r,a=n;else break e}}function Sn(t){return t.length===0?null:t[0]}function Kd(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;e:for(var n=0,r=t.length,i=r>>>1;n<i;){var s=2*(n+1)-1,l=t[s],u=s+1,c=t[u];if(0>Gd(l,a))u<r&&0>Gd(c,l)?(t[n]=c,t[u]=a,n=u):(t[n]=l,t[s]=a,n=s);else if(u<r&&0>Gd(c,a))t[n]=c,t[u]=a,n=u;else break e}}return e}function Gd(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}Xe.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(fb=performance,Xe.unstable_now=function(){return fb.now()}):(Om=Date,hb=Om.now(),Xe.unstable_now=function(){return Om.now()-hb});var fb,Om,hb,Hn=[],Vr=[],x2=1,Ba=null,Wt=3,Fm=!1,$l=!1,eu=!1,zm=!1,gb=typeof setTimeout=="function"?setTimeout:null,yb=typeof clearTimeout=="function"?clearTimeout:null,pb=typeof setImmediate<"u"?setImmediate:null;function jd(t){for(var e=Sn(Vr);e!==null;){if(e.callback===null)Kd(Vr);else if(e.startTime<=t)Kd(Vr),e.sortIndex=e.expirationTime,Um(Hn,e);else break;e=Sn(Vr)}}function qm(t){if(eu=!1,jd(t),!$l)if(Sn(Hn)!==null)$l=!0,$s||($s=!0,Js());else{var e=Sn(Vr);e!==null&&Hm(qm,e.startTime-t)}}var $s=!1,tu=-1,vb=5,Ib=-1;function xb(){return zm?!0:!(Xe.unstable_now()-Ib<vb)}function Vm(){if(zm=!1,$s){var t=Xe.unstable_now();Ib=t;var e=!0;try{e:{$l=!1,eu&&(eu=!1,yb(tu),tu=-1),Fm=!0;var a=Wt;try{t:{for(jd(t),Ba=Sn(Hn);Ba!==null&&!(Ba.expirationTime>t&&xb());){var n=Ba.callback;if(typeof n=="function"){Ba.callback=null,Wt=Ba.priorityLevel;var r=n(Ba.expirationTime<=t);if(t=Xe.unstable_now(),typeof r=="function"){Ba.callback=r,jd(t),e=!0;break t}Ba===Sn(Hn)&&Kd(Hn),jd(t)}else Kd(Hn);Ba=Sn(Hn)}if(Ba!==null)e=!0;else{var i=Sn(Vr);i!==null&&Hm(qm,i.startTime-t),e=!1}}break e}finally{Ba=null,Wt=a,Fm=!1}e=void 0}}finally{e?Js():$s=!1}}}var Js;typeof pb=="function"?Js=function(){pb(Vm)}:typeof MessageChannel<"u"?(Bm=new MessageChannel,mb=Bm.port2,Bm.port1.onmessage=Vm,Js=function(){mb.postMessage(null)}):Js=function(){gb(Vm,0)};var Bm,mb;function Hm(t,e){tu=gb(function(){t(Xe.unstable_now())},e)}Xe.unstable_IdlePriority=5;Xe.unstable_ImmediatePriority=1;Xe.unstable_LowPriority=4;Xe.unstable_NormalPriority=3;Xe.unstable_Profiling=null;Xe.unstable_UserBlockingPriority=2;Xe.unstable_cancelCallback=function(t){t.callback=null};Xe.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):vb=0<t?Math.floor(1e3/t):5};Xe.unstable_getCurrentPriorityLevel=function(){return Wt};Xe.unstable_next=function(t){switch(Wt){case 1:case 2:case 3:var e=3;break;default:e=Wt}var a=Wt;Wt=e;try{return t()}finally{Wt=a}};Xe.unstable_requestPaint=function(){zm=!0};Xe.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=Wt;Wt=t;try{return e()}finally{Wt=a}};Xe.unstable_scheduleCallback=function(t,e,a){var n=Xe.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,t){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=a+r,t={id:x2++,callback:e,priorityLevel:t,startTime:a,expirationTime:r,sortIndex:-1},a>n?(t.sortIndex=a,Um(Vr,t),Sn(Hn)===null&&t===Sn(Vr)&&(eu?(yb(tu),tu=-1):eu=!0,Hm(qm,a-n))):(t.sortIndex=r,Um(Hn,t),$l||Fm||($l=!0,$s||($s=!0,Js()))),t};Xe.unstable_shouldYield=xb;Xe.unstable_wrapCallback=function(t){var e=Wt;return function(){var a=Wt;Wt=e;try{return t.apply(this,arguments)}finally{Wt=a}}}});var Sb=wn((wV,wb)=>{"use strict";wb.exports=bb()});var Cb=wn(na=>{"use strict";/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var b2=sa();function _b(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Br(){}var aa={d:{f:Br,r:function(){throw Error(_b(522))},D:Br,C:Br,L:Br,m:Br,X:Br,S:Br,M:Br},p:0,findDOMNode:null},w2=Symbol.for("react.portal");function S2(t,e,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:w2,key:n==null?null:""+n,children:t,containerInfo:e,implementation:a}}var au=b2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Wd(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}na.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=aa;na.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(_b(299));return S2(t,e,null,a)};na.flushSync=function(t){var e=au.T,a=aa.p;try{if(au.T=null,aa.p=2,t)return t()}finally{au.T=e,aa.p=a,aa.d.f()}};na.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,aa.d.C(t,e))};na.prefetchDNS=function(t){typeof t=="string"&&aa.d.D(t)};na.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,n=Wd(a,e.crossOrigin),r=typeof e.integrity=="string"?e.integrity:void 0,i=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?aa.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:n,integrity:r,fetchPriority:i}):a==="script"&&aa.d.X(t,{crossOrigin:n,integrity:r,fetchPriority:i,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};na.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=Wd(e.as,e.crossOrigin);aa.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&aa.d.M(t)};na.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,n=Wd(a,e.crossOrigin);aa.d.L(t,a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};na.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=Wd(e.as,e.crossOrigin);aa.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else aa.d.m(t)};na.requestFormReset=function(t){aa.d.r(t)};na.unstable_batchedUpdates=function(t,e){return t(e)};na.useFormState=function(t,e,a){return au.H.useFormState(t,e,a)};na.useFormStatus=function(){return au.H.useHostTransitionStatus()};na.version="19.2.6"});var Eb=wn((_V,Tb)=>{"use strict";function Lb(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Lb)}catch(t){console.error(t)}}Lb(),Tb.exports=Cb()});var FC=wn(Ih=>{"use strict";/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bt=Sb(),eS=sa(),_2=Eb();function U(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function tS(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function qu(t){var e=t,a=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(a=e.return),t=e.return;while(t)}return e.tag===3?a:null}function aS(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function nS(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Ab(t){if(qu(t)!==t)throw Error(U(188))}function C2(t){var e=t.alternate;if(!e){if(e=qu(t),e===null)throw Error(U(188));return e!==t?null:t}for(var a=t,n=e;;){var r=a.return;if(r===null)break;var i=r.alternate;if(i===null){if(n=r.return,n!==null){a=n;continue}break}if(r.child===i.child){for(i=r.child;i;){if(i===a)return Ab(r),t;if(i===n)return Ab(r),e;i=i.sibling}throw Error(U(188))}if(a.return!==n.return)a=r,n=i;else{for(var s=!1,l=r.child;l;){if(l===a){s=!0,a=r,n=i;break}if(l===n){s=!0,n=r,a=i;break}l=l.sibling}if(!s){for(l=i.child;l;){if(l===a){s=!0,a=i,n=r;break}if(l===n){s=!0,n=i,a=r;break}l=l.sibling}if(!s)throw Error(U(189))}}if(a.alternate!==n)throw Error(U(190))}if(a.tag!==3)throw Error(U(188));return a.stateNode.current===a?t:e}function rS(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=rS(t),e!==null)return e;t=t.sibling}return null}var je=Object.assign,L2=Symbol.for("react.element"),Xd=Symbol.for("react.transitional.element"),cu=Symbol.for("react.portal"),io=Symbol.for("react.fragment"),iS=Symbol.for("react.strict_mode"),Sg=Symbol.for("react.profiler"),sS=Symbol.for("react.consumer"),Zn=Symbol.for("react.context"),vy=Symbol.for("react.forward_ref"),_g=Symbol.for("react.suspense"),Cg=Symbol.for("react.suspense_list"),Iy=Symbol.for("react.memo"),Ur=Symbol.for("react.lazy"),Lg=Symbol.for("react.activity"),T2=Symbol.for("react.memo_cache_sentinel"),kb=Symbol.iterator;function nu(t){return t===null||typeof t!="object"?null:(t=kb&&t[kb]||t["@@iterator"],typeof t=="function"?t:null)}var E2=Symbol.for("react.client.reference");function Tg(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===E2?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case io:return"Fragment";case Sg:return"Profiler";case iS:return"StrictMode";case _g:return"Suspense";case Cg:return"SuspenseList";case Lg:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case cu:return"Portal";case Zn:return t.displayName||"Context";case sS:return(t._context.displayName||"Context")+".Consumer";case vy:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Iy:return e=t.displayName||null,e!==null?e:Tg(t.type)||"Memo";case Ur:e=t._payload,t=t._init;try{return Tg(t(e))}catch{}}return null}var du=Array.isArray,se=eS.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ee=_2.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Xi={pending:!1,data:null,method:null,action:null},Eg=[],so=-1;function En(t){return{current:t}}function Rt(t){0>so||(t.current=Eg[so],Eg[so]=null,so--)}function Ue(t,e){so++,Eg[so]=t.current,t.current=e}var Tn=En(null),Eu=En(null),Yr=En(null),Ef=En(null);function Af(t,e){switch(Ue(Yr,e),Ue(Eu,t),Ue(Tn,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?Vw(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Vw(e),t=LC(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Rt(Tn),Ue(Tn,t)}function Co(){Rt(Tn),Rt(Eu),Rt(Yr)}function Ag(t){t.memoizedState!==null&&Ue(Ef,t);var e=Tn.current,a=LC(e,t.type);e!==a&&(Ue(Eu,t),Ue(Tn,a))}function kf(t){Eu.current===t&&(Rt(Tn),Rt(Eu)),Ef.current===t&&(Rt(Ef),Uu._currentValue=Xi)}var Gm,Rb;function Gi(t){if(Gm===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);Gm=e&&e[1]||"",Rb=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Gm+t+Rb}var jm=!1;function Km(t,e){if(!t||jm)return"";jm=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(g){var m=g}Reflect.construct(t,[],p)}else{try{p.call()}catch(g){m=g}t.call(p.prototype)}}else{try{throw Error()}catch(g){m=g}(p=t())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(g){if(g&&m&&typeof g.stack=="string")return[g.stack,m.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=n.DetermineComponentFrameRoot(),s=i[0],l=i[1];if(s&&l){var u=s.split(`
`),c=l.split(`
`);for(r=n=0;n<u.length&&!u[n].includes("DetermineComponentFrameRoot");)n++;for(;r<c.length&&!c[r].includes("DetermineComponentFrameRoot");)r++;if(n===u.length||r===c.length)for(n=u.length-1,r=c.length-1;1<=n&&0<=r&&u[n]!==c[r];)r--;for(;1<=n&&0<=r;n--,r--)if(u[n]!==c[r]){if(n!==1||r!==1)do if(n--,r--,0>r||u[n]!==c[r]){var f=`
`+u[n].replace(" at new "," at ");return t.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",t.displayName)),f}while(1<=n&&0<=r);break}}}finally{jm=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Gi(a):""}function A2(t,e){switch(t.tag){case 26:case 27:case 5:return Gi(t.type);case 16:return Gi("Lazy");case 13:return t.child!==e&&e!==null?Gi("Suspense Fallback"):Gi("Suspense");case 19:return Gi("SuspenseList");case 0:case 15:return Km(t.type,!1);case 11:return Km(t.type.render,!1);case 1:return Km(t.type,!0);case 31:return Gi("Activity");default:return""}}function Db(t){try{var e="",a=null;do e+=A2(t,a),a=t,t=t.return;while(t);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var kg=Object.prototype.hasOwnProperty,xy=bt.unstable_scheduleCallback,Wm=bt.unstable_cancelCallback,k2=bt.unstable_shouldYield,R2=bt.unstable_requestPaint,wa=bt.unstable_now,D2=bt.unstable_getCurrentPriorityLevel,oS=bt.unstable_ImmediatePriority,lS=bt.unstable_UserBlockingPriority,Rf=bt.unstable_NormalPriority,P2=bt.unstable_LowPriority,uS=bt.unstable_IdlePriority,N2=bt.log,M2=bt.unstable_setDisableYieldValue,Hu=null,Sa=null;function jr(t){if(typeof N2=="function"&&M2(t),Sa&&typeof Sa.setStrictMode=="function")try{Sa.setStrictMode(Hu,t)}catch{}}var _a=Math.clz32?Math.clz32:B2,O2=Math.log,V2=Math.LN2;function B2(t){return t>>>=0,t===0?32:31-(O2(t)/V2|0)|0}var Qd=256,Yd=262144,Zd=4194304;function ji(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function nh(t,e,a){var n=t.pendingLanes;if(n===0)return 0;var r=0,i=t.suspendedLanes,s=t.pingedLanes;t=t.warmLanes;var l=n&134217727;return l!==0?(n=l&~i,n!==0?r=ji(n):(s&=l,s!==0?r=ji(s):a||(a=l&~t,a!==0&&(r=ji(a))))):(l=n&~i,l!==0?r=ji(l):s!==0?r=ji(s):a||(a=n&~t,a!==0&&(r=ji(a)))),r===0?0:e!==0&&e!==r&&(e&i)===0&&(i=r&-r,a=e&-e,i>=a||i===32&&(a&4194048)!==0)?e:r}function Gu(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function U2(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cS(){var t=Zd;return Zd<<=1,(Zd&62914560)===0&&(Zd=4194304),t}function Xm(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function ju(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function F2(t,e,a,n,r,i){var s=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var l=t.entanglements,u=t.expirationTimes,c=t.hiddenUpdates;for(a=s&~a;0<a;){var f=31-_a(a),p=1<<f;l[f]=0,u[f]=-1;var m=c[f];if(m!==null)for(c[f]=null,f=0;f<m.length;f++){var g=m[f];g!==null&&(g.lane&=-536870913)}a&=~p}n!==0&&dS(t,n,0),i!==0&&r===0&&t.tag!==0&&(t.suspendedLanes|=i&~(s&~e))}function dS(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var n=31-_a(e);t.entangledLanes|=e,t.entanglements[n]=t.entanglements[n]|1073741824|a&261930}function fS(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var n=31-_a(a),r=1<<n;r&e|t[n]&e&&(t[n]|=e),a&=~r}}function hS(t,e){var a=e&-e;return a=(a&42)!==0?1:by(a),(a&(t.suspendedLanes|e))!==0?0:a}function by(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function wy(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function pS(){var t=Ee.p;return t!==0?t:(t=window.event,t===void 0?32:VC(t.type))}function Pb(t,e){var a=Ee.p;try{return Ee.p=t,e()}finally{Ee.p=a}}var ui=Math.random().toString(36).slice(2),Ft="__reactFiber$"+ui,fa="__reactProps$"+ui,Oo="__reactContainer$"+ui,Rg="__reactEvents$"+ui,z2="__reactListeners$"+ui,q2="__reactHandles$"+ui,Nb="__reactResources$"+ui,Ku="__reactMarker$"+ui;function Sy(t){delete t[Ft],delete t[fa],delete t[Rg],delete t[z2],delete t[q2]}function oo(t){var e=t[Ft];if(e)return e;for(var a=t.parentNode;a;){if(e=a[Oo]||a[Ft]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=qw(t);t!==null;){if(a=t[Ft])return a;t=qw(t)}return e}t=a,a=t.parentNode}return null}function Vo(t){if(t=t[Ft]||t[Oo]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function fu(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(U(33))}function vo(t){var e=t[Nb];return e||(e=t[Nb]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function kt(t){t[Ku]=!0}var mS=new Set,gS={};function rs(t,e){Lo(t,e),Lo(t+"Capture",e)}function Lo(t,e){for(gS[t]=e,t=0;t<e.length;t++)mS.add(e[t])}var H2=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Mb={},Ob={};function G2(t){return kg.call(Ob,t)?!0:kg.call(Mb,t)?!1:H2.test(t)?Ob[t]=!0:(Mb[t]=!0,!1)}function hf(t,e,a){if(G2(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+a)}}function Jd(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+a)}}function Gn(t,e,a,n){if(n===null)t.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,""+n)}}function Fa(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function yS(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function j2(t,e,a){var n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,i=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(s){a=""+s,i.call(this,s)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(s){a=""+s},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Dg(t){if(!t._valueTracker){var e=yS(t)?"checked":"value";t._valueTracker=j2(t,e,""+t[e])}}function vS(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),n="";return t&&(n=yS(t)?t.checked?"true":"false":t.value),t=n,t!==a?(e.setValue(t),!0):!1}function Df(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var K2=/[\n"\\]/g;function Ha(t){return t.replace(K2,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Pg(t,e,a,n,r,i,s,l){t.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?t.type=s:t.removeAttribute("type"),e!=null?s==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Fa(e)):t.value!==""+Fa(e)&&(t.value=""+Fa(e)):s!=="submit"&&s!=="reset"||t.removeAttribute("value"),e!=null?Ng(t,s,Fa(e)):a!=null?Ng(t,s,Fa(a)):n!=null&&t.removeAttribute("value"),r==null&&i!=null&&(t.defaultChecked=!!i),r!=null&&(t.checked=r&&typeof r!="function"&&typeof r!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?t.name=""+Fa(l):t.removeAttribute("name")}function IS(t,e,a,n,r,i,s,l){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(t.type=i),e!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||e!=null)){Dg(t);return}a=a!=null?""+Fa(a):"",e=e!=null?""+Fa(e):a,l||e===t.value||(t.value=e),t.defaultValue=e}n=n??r,n=typeof n!="function"&&typeof n!="symbol"&&!!n,t.checked=l?t.checked:!!n,t.defaultChecked=!!n,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.name=s),Dg(t)}function Ng(t,e,a){e==="number"&&Df(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function Io(t,e,a,n){if(t=t.options,e){e={};for(var r=0;r<a.length;r++)e["$"+a[r]]=!0;for(a=0;a<t.length;a++)r=e.hasOwnProperty("$"+t[a].value),t[a].selected!==r&&(t[a].selected=r),r&&n&&(t[a].defaultSelected=!0)}else{for(a=""+Fa(a),e=null,r=0;r<t.length;r++){if(t[r].value===a){t[r].selected=!0,n&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function xS(t,e,a){if(e!=null&&(e=""+Fa(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+Fa(a):""}function bS(t,e,a,n){if(e==null){if(n!=null){if(a!=null)throw Error(U(92));if(du(n)){if(1<n.length)throw Error(U(93));n=n[0]}a=n}a==null&&(a=""),e=a}a=Fa(e),t.defaultValue=a,n=t.textContent,n===a&&n!==""&&n!==null&&(t.value=n),Dg(t)}function To(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var W2=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Vb(t,e,a){var n=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":n?t.setProperty(e,a):typeof a!="number"||a===0||W2.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function wS(t,e,a){if(e!=null&&typeof e!="object")throw Error(U(62));if(t=t.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="");for(var r in e)n=e[r],e.hasOwnProperty(r)&&a[r]!==n&&Vb(t,r,n)}else for(var i in e)e.hasOwnProperty(i)&&Vb(t,i,e[i])}function _y(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var X2=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Q2=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function pf(t){return Q2.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Jn(){}var Mg=null;function Cy(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var lo=null,xo=null;function Bb(t){var e=Vo(t);if(e&&(t=e.stateNode)){var a=t[fa]||null;e:switch(t=e.stateNode,e.type){case"input":if(Pg(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ha(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var n=a[e];if(n!==t&&n.form===t.form){var r=n[fa]||null;if(!r)throw Error(U(90));Pg(n,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(e=0;e<a.length;e++)n=a[e],n.form===t.form&&vS(n)}break e;case"textarea":xS(t,a.value,a.defaultValue);break e;case"select":e=a.value,e!=null&&Io(t,!!a.multiple,e,!1)}}}var Qm=!1;function SS(t,e,a){if(Qm)return t(e,a);Qm=!0;try{var n=t(e);return n}finally{if(Qm=!1,(lo!==null||xo!==null)&&(mh(),lo&&(e=lo,t=xo,xo=lo=null,Bb(e),t)))for(e=0;e<t.length;e++)Bb(t[e])}}function Au(t,e){var a=t.stateNode;if(a===null)return null;var n=a[fa]||null;if(n===null)return null;a=n[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(t=t.type,n=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!n;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(U(231,e,typeof a));return a}var nr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Og=!1;if(nr)try{eo={},Object.defineProperty(eo,"passive",{get:function(){Og=!0}}),window.addEventListener("test",eo,eo),window.removeEventListener("test",eo,eo)}catch{Og=!1}var eo,Kr=null,Ly=null,mf=null;function _S(){if(mf)return mf;var t,e=Ly,a=e.length,n,r="value"in Kr?Kr.value:Kr.textContent,i=r.length;for(t=0;t<a&&e[t]===r[t];t++);var s=a-t;for(n=1;n<=s&&e[a-n]===r[i-n];n++);return mf=r.slice(t,1<n?1-n:void 0)}function gf(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function $d(){return!0}function Ub(){return!1}function ha(t){function e(a,n,r,i,s){this._reactName=a,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var l in t)t.hasOwnProperty(l)&&(a=t[l],this[l]=a?a(i):i[l]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?$d:Ub,this.isPropagationStopped=Ub,this}return je(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=$d)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=$d)},persist:function(){},isPersistent:$d}),e}var is={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},rh=ha(is),Wu=je({},is,{view:0,detail:0}),Y2=ha(Wu),Ym,Zm,ru,ih=je({},Wu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ty,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ru&&(ru&&t.type==="mousemove"?(Ym=t.screenX-ru.screenX,Zm=t.screenY-ru.screenY):Zm=Ym=0,ru=t),Ym)},movementY:function(t){return"movementY"in t?t.movementY:Zm}}),Fb=ha(ih),Z2=je({},ih,{dataTransfer:0}),J2=ha(Z2),$2=je({},Wu,{relatedTarget:0}),Jm=ha($2),eR=je({},is,{animationName:0,elapsedTime:0,pseudoElement:0}),tR=ha(eR),aR=je({},is,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),nR=ha(aR),rR=je({},is,{data:0}),zb=ha(rR),iR={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},sR={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},oR={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function lR(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=oR[t])?!!e[t]:!1}function Ty(){return lR}var uR=je({},Wu,{key:function(t){if(t.key){var e=iR[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=gf(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?sR[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ty,charCode:function(t){return t.type==="keypress"?gf(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?gf(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),cR=ha(uR),dR=je({},ih,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),qb=ha(dR),fR=je({},Wu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ty}),hR=ha(fR),pR=je({},is,{propertyName:0,elapsedTime:0,pseudoElement:0}),mR=ha(pR),gR=je({},ih,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),yR=ha(gR),vR=je({},is,{newState:0,oldState:0}),IR=ha(vR),xR=[9,13,27,32],Ey=nr&&"CompositionEvent"in window,mu=null;nr&&"documentMode"in document&&(mu=document.documentMode);var bR=nr&&"TextEvent"in window&&!mu,CS=nr&&(!Ey||mu&&8<mu&&11>=mu),Hb=" ",Gb=!1;function LS(t,e){switch(t){case"keyup":return xR.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function TS(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var uo=!1;function wR(t,e){switch(t){case"compositionend":return TS(e);case"keypress":return e.which!==32?null:(Gb=!0,Hb);case"textInput":return t=e.data,t===Hb&&Gb?null:t;default:return null}}function SR(t,e){if(uo)return t==="compositionend"||!Ey&&LS(t,e)?(t=_S(),mf=Ly=Kr=null,uo=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return CS&&e.locale!=="ko"?null:e.data;default:return null}}var _R={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function jb(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!_R[t.type]:e==="textarea"}function ES(t,e,a,n){lo?xo?xo.push(n):xo=[n]:lo=n,e=Yf(e,"onChange"),0<e.length&&(a=new rh("onChange","change",null,a,n),t.push({event:a,listeners:e}))}var gu=null,ku=null;function CR(t){SC(t,0)}function sh(t){var e=fu(t);if(vS(e))return t}function Kb(t,e){if(t==="change")return e}var AS=!1;nr&&(nr?(tf="oninput"in document,tf||($m=document.createElement("div"),$m.setAttribute("oninput","return;"),tf=typeof $m.oninput=="function"),ef=tf):ef=!1,AS=ef&&(!document.documentMode||9<document.documentMode));var ef,tf,$m;function Wb(){gu&&(gu.detachEvent("onpropertychange",kS),ku=gu=null)}function kS(t){if(t.propertyName==="value"&&sh(ku)){var e=[];ES(e,ku,t,Cy(t)),SS(CR,e)}}function LR(t,e,a){t==="focusin"?(Wb(),gu=e,ku=a,gu.attachEvent("onpropertychange",kS)):t==="focusout"&&Wb()}function TR(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return sh(ku)}function ER(t,e){if(t==="click")return sh(e)}function AR(t,e){if(t==="input"||t==="change")return sh(e)}function kR(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var La=typeof Object.is=="function"?Object.is:kR;function Ru(t,e){if(La(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),n=Object.keys(e);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var r=a[n];if(!kg.call(e,r)||!La(t[r],e[r]))return!1}return!0}function Xb(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Qb(t,e){var a=Xb(t);t=0;for(var n;a;){if(a.nodeType===3){if(n=t+a.textContent.length,t<=e&&n>=e)return{node:a,offset:e-t};t=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Xb(a)}}function RS(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?RS(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function DS(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Df(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=Df(t.document)}return e}function Ay(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var RR=nr&&"documentMode"in document&&11>=document.documentMode,co=null,Vg=null,yu=null,Bg=!1;function Yb(t,e,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Bg||co==null||co!==Df(n)||(n=co,"selectionStart"in n&&Ay(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),yu&&Ru(yu,n)||(yu=n,n=Yf(Vg,"onSelect"),0<n.length&&(e=new rh("onSelect","select",null,e,a),t.push({event:e,listeners:n}),e.target=co)))}function Hi(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var fo={animationend:Hi("Animation","AnimationEnd"),animationiteration:Hi("Animation","AnimationIteration"),animationstart:Hi("Animation","AnimationStart"),transitionrun:Hi("Transition","TransitionRun"),transitionstart:Hi("Transition","TransitionStart"),transitioncancel:Hi("Transition","TransitionCancel"),transitionend:Hi("Transition","TransitionEnd")},eg={},PS={};nr&&(PS=document.createElement("div").style,"AnimationEvent"in window||(delete fo.animationend.animation,delete fo.animationiteration.animation,delete fo.animationstart.animation),"TransitionEvent"in window||delete fo.transitionend.transition);function ss(t){if(eg[t])return eg[t];if(!fo[t])return t;var e=fo[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in PS)return eg[t]=e[a];return t}var NS=ss("animationend"),MS=ss("animationiteration"),OS=ss("animationstart"),DR=ss("transitionrun"),PR=ss("transitionstart"),NR=ss("transitioncancel"),VS=ss("transitionend"),BS=new Map,Ug="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ug.push("scrollEnd");function un(t,e){BS.set(t,e),rs(e,[t])}var Pf=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ua=[],ho=0,ky=0;function oh(){for(var t=ho,e=ky=ho=0;e<t;){var a=Ua[e];Ua[e++]=null;var n=Ua[e];Ua[e++]=null;var r=Ua[e];Ua[e++]=null;var i=Ua[e];if(Ua[e++]=null,n!==null&&r!==null){var s=n.pending;s===null?r.next=r:(r.next=s.next,s.next=r),n.pending=r}i!==0&&US(a,r,i)}}function lh(t,e,a,n){Ua[ho++]=t,Ua[ho++]=e,Ua[ho++]=a,Ua[ho++]=n,ky|=n,t.lanes|=n,t=t.alternate,t!==null&&(t.lanes|=n)}function Ry(t,e,a,n){return lh(t,e,a,n),Nf(t)}function os(t,e){return lh(t,null,null,e),Nf(t)}function US(t,e,a){t.lanes|=a;var n=t.alternate;n!==null&&(n.lanes|=a);for(var r=!1,i=t.return;i!==null;)i.childLanes|=a,n=i.alternate,n!==null&&(n.childLanes|=a),i.tag===22&&(t=i.stateNode,t===null||t._visibility&1||(r=!0)),t=i,i=i.return;return t.tag===3?(i=t.stateNode,r&&e!==null&&(r=31-_a(a),t=i.hiddenUpdates,n=t[r],n===null?t[r]=[e]:n.push(e),e.lane=a|536870912),i):null}function Nf(t){if(50<Lu)throw Lu=0,sy=null,Error(U(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var po={};function MR(t,e,a,n){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xa(t,e,a,n){return new MR(t,e,a,n)}function Dy(t){return t=t.prototype,!(!t||!t.isReactComponent)}function er(t,e){var a=t.alternate;return a===null?(a=xa(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function FS(t,e){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function yf(t,e,a,n,r,i){var s=0;if(n=t,typeof t=="function")Dy(t)&&(s=1);else if(typeof t=="string")s=BD(t,a,Tn.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case Lg:return t=xa(31,a,e,r),t.elementType=Lg,t.lanes=i,t;case io:return Qi(a.children,r,i,e);case iS:s=8,r|=24;break;case Sg:return t=xa(12,a,e,r|2),t.elementType=Sg,t.lanes=i,t;case _g:return t=xa(13,a,e,r),t.elementType=_g,t.lanes=i,t;case Cg:return t=xa(19,a,e,r),t.elementType=Cg,t.lanes=i,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Zn:s=10;break e;case sS:s=9;break e;case vy:s=11;break e;case Iy:s=14;break e;case Ur:s=16,n=null;break e}s=29,a=Error(U(130,t===null?"null":typeof t,"")),n=null}return e=xa(s,a,e,r),e.elementType=t,e.type=n,e.lanes=i,e}function Qi(t,e,a,n){return t=xa(7,t,n,e),t.lanes=a,t}function tg(t,e,a){return t=xa(6,t,null,e),t.lanes=a,t}function zS(t){var e=xa(18,null,null,0);return e.stateNode=t,e}function ag(t,e,a){return e=xa(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Zb=new WeakMap;function Ga(t,e){if(typeof t=="object"&&t!==null){var a=Zb.get(t);return a!==void 0?a:(e={value:t,source:e,stack:Db(e)},Zb.set(t,e),e)}return{value:t,source:e,stack:Db(e)}}var mo=[],go=0,Mf=null,Du=0,za=[],qa=0,ii=null,_n=1,Cn="";function Qn(t,e){mo[go++]=Du,mo[go++]=Mf,Mf=t,Du=e}function qS(t,e,a){za[qa++]=_n,za[qa++]=Cn,za[qa++]=ii,ii=t;var n=_n;t=Cn;var r=32-_a(n)-1;n&=~(1<<r),a+=1;var i=32-_a(e)+r;if(30<i){var s=r-r%5;i=(n&(1<<s)-1).toString(32),n>>=s,r-=s,_n=1<<32-_a(e)+r|a<<r|n,Cn=i+t}else _n=1<<i|a<<r|n,Cn=t}function Py(t){t.return!==null&&(Qn(t,1),qS(t,1,0))}function Ny(t){for(;t===Mf;)Mf=mo[--go],mo[go]=null,Du=mo[--go],mo[go]=null;for(;t===ii;)ii=za[--qa],za[qa]=null,Cn=za[--qa],za[qa]=null,_n=za[--qa],za[qa]=null}function HS(t,e){za[qa++]=_n,za[qa++]=Cn,za[qa++]=ii,_n=e.id,Cn=e.overflow,ii=t}var zt=null,Ge=null,be=!1,Zr=null,ja=!1,Fg=Error(U(519));function si(t){var e=Error(U(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Pu(Ga(e,t)),Fg}function Jb(t){var e=t.stateNode,a=t.type,n=t.memoizedProps;switch(e[Ft]=t,e[fa]=n,a){case"dialog":me("cancel",e),me("close",e);break;case"iframe":case"object":case"embed":me("load",e);break;case"video":case"audio":for(a=0;a<Vu.length;a++)me(Vu[a],e);break;case"source":me("error",e);break;case"img":case"image":case"link":me("error",e),me("load",e);break;case"details":me("toggle",e);break;case"input":me("invalid",e),IS(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":me("invalid",e);break;case"textarea":me("invalid",e),bS(e,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||n.suppressHydrationWarning===!0||CC(e.textContent,a)?(n.popover!=null&&(me("beforetoggle",e),me("toggle",e)),n.onScroll!=null&&me("scroll",e),n.onScrollEnd!=null&&me("scrollend",e),n.onClick!=null&&(e.onclick=Jn),e=!0):e=!1,e||si(t,!0)}function $b(t){for(zt=t.return;zt;)switch(zt.tag){case 5:case 31:case 13:ja=!1;return;case 27:case 3:ja=!0;return;default:zt=zt.return}}function to(t){if(t!==zt)return!1;if(!be)return $b(t),be=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||dy(t.type,t.memoizedProps)),a=!a),a&&Ge&&si(t),$b(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(U(317));Ge=zw(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(U(317));Ge=zw(t)}else e===27?(e=Ge,ci(t.type)?(t=my,my=null,Ge=t):Ge=e):Ge=zt?Wa(t.stateNode.nextSibling):null;return!0}function $i(){Ge=zt=null,be=!1}function ng(){var t=Zr;return t!==null&&(ca===null?ca=t:ca.push.apply(ca,t),Zr=null),t}function Pu(t){Zr===null?Zr=[t]:Zr.push(t)}var zg=En(null),ls=null,$n=null;function zr(t,e,a){Ue(zg,e._currentValue),e._currentValue=a}function tr(t){t._currentValue=zg.current,Rt(zg)}function qg(t,e,a){for(;t!==null;){var n=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),t===a)break;t=t.return}}function Hg(t,e,a,n){var r=t.child;for(r!==null&&(r.return=t);r!==null;){var i=r.dependencies;if(i!==null){var s=r.child;i=i.firstContext;e:for(;i!==null;){var l=i;i=r;for(var u=0;u<e.length;u++)if(l.context===e[u]){i.lanes|=a,l=i.alternate,l!==null&&(l.lanes|=a),qg(i.return,a,t),n||(s=null);break e}i=l.next}}else if(r.tag===18){if(s=r.return,s===null)throw Error(U(341));s.lanes|=a,i=s.alternate,i!==null&&(i.lanes|=a),qg(s,a,t),s=null}else s=r.child;if(s!==null)s.return=r;else for(s=r;s!==null;){if(s===t){s=null;break}if(r=s.sibling,r!==null){r.return=s.return,s=r;break}s=s.return}r=s}}function Bo(t,e,a,n){t=null;for(var r=e,i=!1;r!==null;){if(!i){if((r.flags&524288)!==0)i=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var s=r.alternate;if(s===null)throw Error(U(387));if(s=s.memoizedProps,s!==null){var l=r.type;La(r.pendingProps.value,s.value)||(t!==null?t.push(l):t=[l])}}else if(r===Ef.current){if(s=r.alternate,s===null)throw Error(U(387));s.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(t!==null?t.push(Uu):t=[Uu])}r=r.return}t!==null&&Hg(e,t,a,n),e.flags|=262144}function Of(t){for(t=t.firstContext;t!==null;){if(!La(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function es(t){ls=t,$n=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function qt(t){return GS(ls,t)}function af(t,e){return ls===null&&es(t),GS(t,e)}function GS(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},$n===null){if(t===null)throw Error(U(308));$n=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else $n=$n.next=e;return a}var OR=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,n){t.push(n)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},VR=bt.unstable_scheduleCallback,BR=bt.unstable_NormalPriority,dt={$$typeof:Zn,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function My(){return{controller:new OR,data:new Map,refCount:0}}function Xu(t){t.refCount--,t.refCount===0&&VR(BR,function(){t.controller.abort()})}var vu=null,Gg=0,Eo=0,bo=null;function UR(t,e){if(vu===null){var a=vu=[];Gg=0,Eo=sv(),bo={status:"pending",value:void 0,then:function(n){a.push(n)}}}return Gg++,e.then(ew,ew),e}function ew(){if(--Gg===0&&vu!==null){bo!==null&&(bo.status="fulfilled");var t=vu;vu=null,Eo=0,bo=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function FR(t,e){var a=[],n={status:"pending",value:null,reason:null,then:function(r){a.push(r)}};return t.then(function(){n.status="fulfilled",n.value=e;for(var r=0;r<a.length;r++)(0,a[r])(e)},function(r){for(n.status="rejected",n.reason=r,r=0;r<a.length;r++)(0,a[r])(void 0)}),n}var tw=se.S;se.S=function(t,e){rC=wa(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&UR(t,e),tw!==null&&tw(t,e)};var Yi=En(null);function Oy(){var t=Yi.current;return t!==null?t:Ve.pooledCache}function vf(t,e){e===null?Ue(Yi,Yi.current):Ue(Yi,e.pool)}function jS(){var t=Oy();return t===null?null:{parent:dt._currentValue,pool:t}}var Uo=Error(U(460)),Vy=Error(U(474)),uh=Error(U(542)),Vf={then:function(){}};function aw(t){return t=t.status,t==="fulfilled"||t==="rejected"}function KS(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(Jn,Jn),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,rw(t),t;default:if(typeof e.status=="string")e.then(Jn,Jn);else{if(t=Ve,t!==null&&100<t.shellSuspendCounter)throw Error(U(482));t=e,t.status="pending",t.then(function(n){if(e.status==="pending"){var r=e;r.status="fulfilled",r.value=n}},function(n){if(e.status==="pending"){var r=e;r.status="rejected",r.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,rw(t),t}throw Zi=e,Uo}}function Ki(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Zi=a,Uo):a}}var Zi=null;function nw(){if(Zi===null)throw Error(U(459));var t=Zi;return Zi=null,t}function rw(t){if(t===Uo||t===uh)throw Error(U(483))}var wo=null,Nu=0;function nf(t){var e=Nu;return Nu+=1,wo===null&&(wo=[]),KS(wo,t,e)}function iu(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function rf(t,e){throw e.$$typeof===L2?Error(U(525)):(t=Object.prototype.toString.call(e),Error(U(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function WS(t){function e(b,v){if(t){var S=b.deletions;S===null?(b.deletions=[v],b.flags|=16):S.push(v)}}function a(b,v){if(!t)return null;for(;v!==null;)e(b,v),v=v.sibling;return null}function n(b){for(var v=new Map;b!==null;)b.key!==null?v.set(b.key,b):v.set(b.index,b),b=b.sibling;return v}function r(b,v){return b=er(b,v),b.index=0,b.sibling=null,b}function i(b,v,S){return b.index=S,t?(S=b.alternate,S!==null?(S=S.index,S<v?(b.flags|=67108866,v):S):(b.flags|=67108866,v)):(b.flags|=1048576,v)}function s(b){return t&&b.alternate===null&&(b.flags|=67108866),b}function l(b,v,S,L){return v===null||v.tag!==6?(v=tg(S,b.mode,L),v.return=b,v):(v=r(v,S),v.return=b,v)}function u(b,v,S,L){var M=S.type;return M===io?f(b,v,S.props.children,L,S.key):v!==null&&(v.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===Ur&&Ki(M)===v.type)?(v=r(v,S.props),iu(v,S),v.return=b,v):(v=yf(S.type,S.key,S.props,null,b.mode,L),iu(v,S),v.return=b,v)}function c(b,v,S,L){return v===null||v.tag!==4||v.stateNode.containerInfo!==S.containerInfo||v.stateNode.implementation!==S.implementation?(v=ag(S,b.mode,L),v.return=b,v):(v=r(v,S.children||[]),v.return=b,v)}function f(b,v,S,L,M){return v===null||v.tag!==7?(v=Qi(S,b.mode,L,M),v.return=b,v):(v=r(v,S),v.return=b,v)}function p(b,v,S){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return v=tg(""+v,b.mode,S),v.return=b,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Xd:return S=yf(v.type,v.key,v.props,null,b.mode,S),iu(S,v),S.return=b,S;case cu:return v=ag(v,b.mode,S),v.return=b,v;case Ur:return v=Ki(v),p(b,v,S)}if(du(v)||nu(v))return v=Qi(v,b.mode,S,null),v.return=b,v;if(typeof v.then=="function")return p(b,nf(v),S);if(v.$$typeof===Zn)return p(b,af(b,v),S);rf(b,v)}return null}function m(b,v,S,L){var M=v!==null?v.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return M!==null?null:l(b,v,""+S,L);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Xd:return S.key===M?u(b,v,S,L):null;case cu:return S.key===M?c(b,v,S,L):null;case Ur:return S=Ki(S),m(b,v,S,L)}if(du(S)||nu(S))return M!==null?null:f(b,v,S,L,null);if(typeof S.then=="function")return m(b,v,nf(S),L);if(S.$$typeof===Zn)return m(b,v,af(b,S),L);rf(b,S)}return null}function g(b,v,S,L,M){if(typeof L=="string"&&L!==""||typeof L=="number"||typeof L=="bigint")return b=b.get(S)||null,l(v,b,""+L,M);if(typeof L=="object"&&L!==null){switch(L.$$typeof){case Xd:return b=b.get(L.key===null?S:L.key)||null,u(v,b,L,M);case cu:return b=b.get(L.key===null?S:L.key)||null,c(v,b,L,M);case Ur:return L=Ki(L),g(b,v,S,L,M)}if(du(L)||nu(L))return b=b.get(S)||null,f(v,b,L,M,null);if(typeof L.then=="function")return g(b,v,S,nf(L),M);if(L.$$typeof===Zn)return g(b,v,S,af(v,L),M);rf(v,L)}return null}function A(b,v,S,L){for(var M=null,z=null,x=v,y=v=0,w=null;x!==null&&y<S.length;y++){x.index>y?(w=x,x=null):w=x.sibling;var C=m(b,x,S[y],L);if(C===null){x===null&&(x=w);break}t&&x&&C.alternate===null&&e(b,x),v=i(C,v,y),z===null?M=C:z.sibling=C,z=C,x=w}if(y===S.length)return a(b,x),be&&Qn(b,y),M;if(x===null){for(;y<S.length;y++)x=p(b,S[y],L),x!==null&&(v=i(x,v,y),z===null?M=x:z.sibling=x,z=x);return be&&Qn(b,y),M}for(x=n(x);y<S.length;y++)w=g(x,b,y,S[y],L),w!==null&&(t&&w.alternate!==null&&x.delete(w.key===null?y:w.key),v=i(w,v,y),z===null?M=w:z.sibling=w,z=w);return t&&x.forEach(function(E){return e(b,E)}),be&&Qn(b,y),M}function k(b,v,S,L){if(S==null)throw Error(U(151));for(var M=null,z=null,x=v,y=v=0,w=null,C=S.next();x!==null&&!C.done;y++,C=S.next()){x.index>y?(w=x,x=null):w=x.sibling;var E=m(b,x,C.value,L);if(E===null){x===null&&(x=w);break}t&&x&&E.alternate===null&&e(b,x),v=i(E,v,y),z===null?M=E:z.sibling=E,z=E,x=w}if(C.done)return a(b,x),be&&Qn(b,y),M;if(x===null){for(;!C.done;y++,C=S.next())C=p(b,C.value,L),C!==null&&(v=i(C,v,y),z===null?M=C:z.sibling=C,z=C);return be&&Qn(b,y),M}for(x=n(x);!C.done;y++,C=S.next())C=g(x,b,y,C.value,L),C!==null&&(t&&C.alternate!==null&&x.delete(C.key===null?y:C.key),v=i(C,v,y),z===null?M=C:z.sibling=C,z=C);return t&&x.forEach(function(R){return e(b,R)}),be&&Qn(b,y),M}function T(b,v,S,L){if(typeof S=="object"&&S!==null&&S.type===io&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case Xd:e:{for(var M=S.key;v!==null;){if(v.key===M){if(M=S.type,M===io){if(v.tag===7){a(b,v.sibling),L=r(v,S.props.children),L.return=b,b=L;break e}}else if(v.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===Ur&&Ki(M)===v.type){a(b,v.sibling),L=r(v,S.props),iu(L,S),L.return=b,b=L;break e}a(b,v);break}else e(b,v);v=v.sibling}S.type===io?(L=Qi(S.props.children,b.mode,L,S.key),L.return=b,b=L):(L=yf(S.type,S.key,S.props,null,b.mode,L),iu(L,S),L.return=b,b=L)}return s(b);case cu:e:{for(M=S.key;v!==null;){if(v.key===M)if(v.tag===4&&v.stateNode.containerInfo===S.containerInfo&&v.stateNode.implementation===S.implementation){a(b,v.sibling),L=r(v,S.children||[]),L.return=b,b=L;break e}else{a(b,v);break}else e(b,v);v=v.sibling}L=ag(S,b.mode,L),L.return=b,b=L}return s(b);case Ur:return S=Ki(S),T(b,v,S,L)}if(du(S))return A(b,v,S,L);if(nu(S)){if(M=nu(S),typeof M!="function")throw Error(U(150));return S=M.call(S),k(b,v,S,L)}if(typeof S.then=="function")return T(b,v,nf(S),L);if(S.$$typeof===Zn)return T(b,v,af(b,S),L);rf(b,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,v!==null&&v.tag===6?(a(b,v.sibling),L=r(v,S),L.return=b,b=L):(a(b,v),L=tg(S,b.mode,L),L.return=b,b=L),s(b)):a(b,v)}return function(b,v,S,L){try{Nu=0;var M=T(b,v,S,L);return wo=null,M}catch(x){if(x===Uo||x===uh)throw x;var z=xa(29,x,null,b.mode);return z.lanes=L,z.return=b,z}}}var ts=WS(!0),XS=WS(!1),Fr=!1;function By(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function jg(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Jr(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function $r(t,e,a){var n=t.updateQueue;if(n===null)return null;if(n=n.shared,(Te&2)!==0){var r=n.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),n.pending=e,e=Nf(t),US(t,null,a),e}return lh(t,n,e,a),Nf(t)}function Iu(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,fS(t,a)}}function rg(t,e){var a=t.updateQueue,n=t.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var r=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var s={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?r=i=s:i=i.next=s,a=a.next}while(a!==null);i===null?r=i=e:i=i.next=e}else r=i=e;a={baseState:n.baseState,firstBaseUpdate:r,lastBaseUpdate:i,shared:n.shared,callbacks:n.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var Kg=!1;function xu(){if(Kg){var t=bo;if(t!==null)throw t}}function bu(t,e,a,n){Kg=!1;var r=t.updateQueue;Fr=!1;var i=r.firstBaseUpdate,s=r.lastBaseUpdate,l=r.shared.pending;if(l!==null){r.shared.pending=null;var u=l,c=u.next;u.next=null,s===null?i=c:s.next=c,s=u;var f=t.alternate;f!==null&&(f=f.updateQueue,l=f.lastBaseUpdate,l!==s&&(l===null?f.firstBaseUpdate=c:l.next=c,f.lastBaseUpdate=u))}if(i!==null){var p=r.baseState;s=0,f=c=u=null,l=i;do{var m=l.lane&-536870913,g=m!==l.lane;if(g?(ye&m)===m:(n&m)===m){m!==0&&m===Eo&&(Kg=!0),f!==null&&(f=f.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var A=t,k=l;m=e;var T=a;switch(k.tag){case 1:if(A=k.payload,typeof A=="function"){p=A.call(T,p,m);break e}p=A;break e;case 3:A.flags=A.flags&-65537|128;case 0:if(A=k.payload,m=typeof A=="function"?A.call(T,p,m):A,m==null)break e;p=je({},p,m);break e;case 2:Fr=!0}}m=l.callback,m!==null&&(t.flags|=64,g&&(t.flags|=8192),g=r.callbacks,g===null?r.callbacks=[m]:g.push(m))}else g={lane:m,tag:l.tag,payload:l.payload,callback:l.callback,next:null},f===null?(c=f=g,u=p):f=f.next=g,s|=m;if(l=l.next,l===null){if(l=r.shared.pending,l===null)break;g=l,l=g.next,g.next=null,r.lastBaseUpdate=g,r.shared.pending=null}}while(!0);f===null&&(u=p),r.baseState=u,r.firstBaseUpdate=c,r.lastBaseUpdate=f,i===null&&(r.shared.lanes=0),li|=s,t.lanes=s,t.memoizedState=p}}function QS(t,e){if(typeof t!="function")throw Error(U(191,t));t.call(e)}function YS(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)QS(a[t],e)}var Ao=En(null),Bf=En(0);function iw(t,e){t=or,Ue(Bf,t),Ue(Ao,e),or=t|e.baseLanes}function Wg(){Ue(Bf,or),Ue(Ao,Ao.current)}function Uy(){or=Bf.current,Rt(Ao),Rt(Bf)}var Ta=En(null),Ka=null;function qr(t){var e=t.alternate;Ue(it,it.current&1),Ue(Ta,t),Ka===null&&(e===null||Ao.current!==null||e.memoizedState!==null)&&(Ka=t)}function Xg(t){Ue(it,it.current),Ue(Ta,t),Ka===null&&(Ka=t)}function ZS(t){t.tag===22?(Ue(it,it.current),Ue(Ta,t),Ka===null&&(Ka=t)):Hr(t)}function Hr(){Ue(it,it.current),Ue(Ta,Ta.current)}function Ia(t){Rt(Ta),Ka===t&&(Ka=null),Rt(it)}var it=En(0);function Uf(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||hy(a)||py(a)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var rr=0,ce=null,Ne=null,ut=null,Ff=!1,So=!1,as=!1,zf=0,Mu=0,_o=null,zR=0;function tt(){throw Error(U(321))}function Fy(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!La(t[a],e[a]))return!1;return!0}function zy(t,e,a,n,r,i){return rr=i,ce=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,se.H=t===null||t.memoizedState===null?E_:Jy,as=!1,i=a(n,r),as=!1,So&&(i=$S(e,a,n,r)),JS(t),i}function JS(t){se.H=Ou;var e=Ne!==null&&Ne.next!==null;if(rr=0,ut=Ne=ce=null,Ff=!1,Mu=0,_o=null,e)throw Error(U(300));t===null||ft||(t=t.dependencies,t!==null&&Of(t)&&(ft=!0))}function $S(t,e,a,n){ce=t;var r=0;do{if(So&&(_o=null),Mu=0,So=!1,25<=r)throw Error(U(301));if(r+=1,ut=Ne=null,t.updateQueue!=null){var i=t.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}se.H=A_,i=e(a,n)}while(So);return i}function qR(){var t=se.H,e=t.useState()[0];return e=typeof e.then=="function"?Qu(e):e,t=t.useState()[0],(Ne!==null?Ne.memoizedState:null)!==t&&(ce.flags|=1024),e}function qy(){var t=zf!==0;return zf=0,t}function Hy(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function Gy(t){if(Ff){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Ff=!1}rr=0,ut=Ne=ce=null,So=!1,Mu=zf=0,_o=null}function ra(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ut===null?ce.memoizedState=ut=t:ut=ut.next=t,ut}function st(){if(Ne===null){var t=ce.alternate;t=t!==null?t.memoizedState:null}else t=Ne.next;var e=ut===null?ce.memoizedState:ut.next;if(e!==null)ut=e,Ne=t;else{if(t===null)throw ce.alternate===null?Error(U(467)):Error(U(310));Ne=t,t={memoizedState:Ne.memoizedState,baseState:Ne.baseState,baseQueue:Ne.baseQueue,queue:Ne.queue,next:null},ut===null?ce.memoizedState=ut=t:ut=ut.next=t}return ut}function ch(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Qu(t){var e=Mu;return Mu+=1,_o===null&&(_o=[]),t=KS(_o,t,e),e=ce,(ut===null?e.memoizedState:ut.next)===null&&(e=e.alternate,se.H=e===null||e.memoizedState===null?E_:Jy),t}function dh(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Qu(t);if(t.$$typeof===Zn)return qt(t)}throw Error(U(438,String(t)))}function jy(t){var e=null,a=ce.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var n=ce.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(r){return r.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=ch(),ce.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),n=0;n<t;n++)a[n]=T2;return e.index++,a}function ir(t,e){return typeof e=="function"?e(t):e}function If(t){var e=st();return Ky(e,Ne,t)}function Ky(t,e,a){var n=t.queue;if(n===null)throw Error(U(311));n.lastRenderedReducer=a;var r=t.baseQueue,i=n.pending;if(i!==null){if(r!==null){var s=r.next;r.next=i.next,i.next=s}e.baseQueue=r=i,n.pending=null}if(i=t.baseState,r===null)t.memoizedState=i;else{e=r.next;var l=s=null,u=null,c=e,f=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(ye&p)===p:(rr&p)===p){var m=c.revertLane;if(m===0)u!==null&&(u=u.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===Eo&&(f=!0);else if((rr&m)===m){c=c.next,m===Eo&&(f=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},u===null?(l=u=p,s=i):u=u.next=p,ce.lanes|=m,li|=m;p=c.action,as&&a(i,p),i=c.hasEagerState?c.eagerState:a(i,p)}else m={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},u===null?(l=u=m,s=i):u=u.next=m,ce.lanes|=p,li|=p;c=c.next}while(c!==null&&c!==e);if(u===null?s=i:u.next=l,!La(i,t.memoizedState)&&(ft=!0,f&&(a=bo,a!==null)))throw a;t.memoizedState=i,t.baseState=s,t.baseQueue=u,n.lastRenderedState=i}return r===null&&(n.lanes=0),[t.memoizedState,n.dispatch]}function ig(t){var e=st(),a=e.queue;if(a===null)throw Error(U(311));a.lastRenderedReducer=t;var n=a.dispatch,r=a.pending,i=e.memoizedState;if(r!==null){a.pending=null;var s=r=r.next;do i=t(i,s.action),s=s.next;while(s!==r);La(i,e.memoizedState)||(ft=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),a.lastRenderedState=i}return[i,n]}function e_(t,e,a){var n=ce,r=st(),i=be;if(i){if(a===void 0)throw Error(U(407));a=a()}else a=e();var s=!La((Ne||r).memoizedState,a);if(s&&(r.memoizedState=a,ft=!0),r=r.queue,Wy(n_.bind(null,n,r,t),[t]),r.getSnapshot!==e||s||ut!==null&&ut.memoizedState.tag&1){if(n.flags|=2048,ko(9,{destroy:void 0},a_.bind(null,n,r,a,e),null),Ve===null)throw Error(U(349));i||(rr&127)!==0||t_(n,e,a)}return a}function t_(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=ce.updateQueue,e===null?(e=ch(),ce.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function a_(t,e,a,n){e.value=a,e.getSnapshot=n,r_(e)&&i_(t)}function n_(t,e,a){return a(function(){r_(e)&&i_(t)})}function r_(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!La(t,a)}catch{return!0}}function i_(t){var e=os(t,2);e!==null&&da(e,t,2)}function Qg(t){var e=ra();if(typeof t=="function"){var a=t;if(t=a(),as){jr(!0);try{a()}finally{jr(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ir,lastRenderedState:t},e}function s_(t,e,a,n){return t.baseState=a,Ky(t,Ne,typeof n=="function"?n:ir)}function HR(t,e,a,n,r){if(hh(t))throw Error(U(485));if(t=e.action,t!==null){var i={payload:r,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){i.listeners.push(s)}};se.T!==null?a(!0):i.isTransition=!1,n(i),a=e.pending,a===null?(i.next=e.pending=i,o_(e,i)):(i.next=a.next,e.pending=a.next=i)}}function o_(t,e){var a=e.action,n=e.payload,r=t.state;if(e.isTransition){var i=se.T,s={};se.T=s;try{var l=a(r,n),u=se.S;u!==null&&u(s,l),sw(t,e,l)}catch(c){Yg(t,e,c)}finally{i!==null&&s.types!==null&&(i.types=s.types),se.T=i}}else try{i=a(r,n),sw(t,e,i)}catch(c){Yg(t,e,c)}}function sw(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){ow(t,e,n)},function(n){return Yg(t,e,n)}):ow(t,e,a)}function ow(t,e,a){e.status="fulfilled",e.value=a,l_(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,o_(t,a)))}function Yg(t,e,a){var n=t.pending;if(t.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=a,l_(e),e=e.next;while(e!==n)}t.action=null}function l_(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function u_(t,e){return e}function lw(t,e){if(be){var a=Ve.formState;if(a!==null){e:{var n=ce;if(be){if(Ge){t:{for(var r=Ge,i=ja;r.nodeType!==8;){if(!i){r=null;break t}if(r=Wa(r.nextSibling),r===null){r=null;break t}}i=r.data,r=i==="F!"||i==="F"?r:null}if(r){Ge=Wa(r.nextSibling),n=r.data==="F!";break e}}si(n)}n=!1}n&&(e=a[0])}}return a=ra(),a.memoizedState=a.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:u_,lastRenderedState:e},a.queue=n,a=C_.bind(null,ce,n),n.dispatch=a,n=Qg(!1),i=Zy.bind(null,ce,!1,n.queue),n=ra(),r={state:e,dispatch:null,action:t,pending:null},n.queue=r,a=HR.bind(null,ce,r,i,a),r.dispatch=a,n.memoizedState=t,[e,a,!1]}function uw(t){var e=st();return c_(e,Ne,t)}function c_(t,e,a){if(e=Ky(t,e,u_)[0],t=If(ir)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=Qu(e)}catch(s){throw s===Uo?uh:s}else n=e;e=st();var r=e.queue,i=r.dispatch;return a!==e.memoizedState&&(ce.flags|=2048,ko(9,{destroy:void 0},GR.bind(null,r,a),null)),[n,i,t]}function GR(t,e){t.action=e}function cw(t){var e=st(),a=Ne;if(a!==null)return c_(e,a,t);st(),e=e.memoizedState,a=st();var n=a.queue.dispatch;return a.memoizedState=t,[e,n,!1]}function ko(t,e,a,n){return t={tag:t,create:a,deps:n,inst:e,next:null},e=ce.updateQueue,e===null&&(e=ch(),ce.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(n=a.next,a.next=t,t.next=n,e.lastEffect=t),t}function d_(){return st().memoizedState}function xf(t,e,a,n){var r=ra();ce.flags|=t,r.memoizedState=ko(1|e,{destroy:void 0},a,n===void 0?null:n)}function fh(t,e,a,n){var r=st();n=n===void 0?null:n;var i=r.memoizedState.inst;Ne!==null&&n!==null&&Fy(n,Ne.memoizedState.deps)?r.memoizedState=ko(e,i,a,n):(ce.flags|=t,r.memoizedState=ko(1|e,i,a,n))}function dw(t,e){xf(8390656,8,t,e)}function Wy(t,e){fh(2048,8,t,e)}function jR(t){ce.flags|=4;var e=ce.updateQueue;if(e===null)e=ch(),ce.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function f_(t){var e=st().memoizedState;return jR({ref:e,nextImpl:t}),function(){if((Te&2)!==0)throw Error(U(440));return e.impl.apply(void 0,arguments)}}function h_(t,e){return fh(4,2,t,e)}function p_(t,e){return fh(4,4,t,e)}function m_(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function g_(t,e,a){a=a!=null?a.concat([t]):null,fh(4,4,m_.bind(null,e,t),a)}function Xy(){}function y_(t,e){var a=st();e=e===void 0?null:e;var n=a.memoizedState;return e!==null&&Fy(e,n[1])?n[0]:(a.memoizedState=[t,e],t)}function v_(t,e){var a=st();e=e===void 0?null:e;var n=a.memoizedState;if(e!==null&&Fy(e,n[1]))return n[0];if(n=t(),as){jr(!0);try{t()}finally{jr(!1)}}return a.memoizedState=[n,e],n}function Qy(t,e,a){return a===void 0||(rr&1073741824)!==0&&(ye&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=sC(),ce.lanes|=t,li|=t,a)}function I_(t,e,a,n){return La(a,e)?a:Ao.current!==null?(t=Qy(t,a,n),La(t,e)||(ft=!0),t):(rr&42)===0||(rr&1073741824)!==0&&(ye&261930)===0?(ft=!0,t.memoizedState=a):(t=sC(),ce.lanes|=t,li|=t,e)}function x_(t,e,a,n,r){var i=Ee.p;Ee.p=i!==0&&8>i?i:8;var s=se.T,l={};se.T=l,Zy(t,!1,e,a);try{var u=r(),c=se.S;if(c!==null&&c(l,u),u!==null&&typeof u=="object"&&typeof u.then=="function"){var f=FR(u,n);wu(t,e,f,Ca(t))}else wu(t,e,n,Ca(t))}catch(p){wu(t,e,{then:function(){},status:"rejected",reason:p},Ca())}finally{Ee.p=i,s!==null&&l.types!==null&&(s.types=l.types),se.T=s}}function KR(){}function Zg(t,e,a,n){if(t.tag!==5)throw Error(U(476));var r=b_(t).queue;x_(t,r,e,Xi,a===null?KR:function(){return w_(t),a(n)})}function b_(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Xi,baseState:Xi,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ir,lastRenderedState:Xi},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ir,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function w_(t){var e=b_(t);e.next===null&&(e=t.alternate.memoizedState),wu(t,e.next.queue,{},Ca())}function Yy(){return qt(Uu)}function S_(){return st().memoizedState}function __(){return st().memoizedState}function WR(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=Ca();t=Jr(a);var n=$r(e,t,a);n!==null&&(da(n,e,a),Iu(n,e,a)),e={cache:My()},t.payload=e;return}e=e.return}}function XR(t,e,a){var n=Ca();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},hh(t)?L_(e,a):(a=Ry(t,e,a,n),a!==null&&(da(a,t,n),T_(a,e,n)))}function C_(t,e,a){var n=Ca();wu(t,e,a,n)}function wu(t,e,a,n){var r={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(hh(t))L_(e,r);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var s=e.lastRenderedState,l=i(s,a);if(r.hasEagerState=!0,r.eagerState=l,La(l,s))return lh(t,e,r,0),Ve===null&&oh(),!1}catch{}if(a=Ry(t,e,r,n),a!==null)return da(a,t,n),T_(a,e,n),!0}return!1}function Zy(t,e,a,n){if(n={lane:2,revertLane:sv(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},hh(t)){if(e)throw Error(U(479))}else e=Ry(t,a,n,2),e!==null&&da(e,t,2)}function hh(t){var e=t.alternate;return t===ce||e!==null&&e===ce}function L_(t,e){So=Ff=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function T_(t,e,a){if((a&4194048)!==0){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,fS(t,a)}}var Ou={readContext:qt,use:dh,useCallback:tt,useContext:tt,useEffect:tt,useImperativeHandle:tt,useLayoutEffect:tt,useInsertionEffect:tt,useMemo:tt,useReducer:tt,useRef:tt,useState:tt,useDebugValue:tt,useDeferredValue:tt,useTransition:tt,useSyncExternalStore:tt,useId:tt,useHostTransitionStatus:tt,useFormState:tt,useActionState:tt,useOptimistic:tt,useMemoCache:tt,useCacheRefresh:tt};Ou.useEffectEvent=tt;var E_={readContext:qt,use:dh,useCallback:function(t,e){return ra().memoizedState=[t,e===void 0?null:e],t},useContext:qt,useEffect:dw,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,xf(4194308,4,m_.bind(null,e,t),a)},useLayoutEffect:function(t,e){return xf(4194308,4,t,e)},useInsertionEffect:function(t,e){xf(4,2,t,e)},useMemo:function(t,e){var a=ra();e=e===void 0?null:e;var n=t();if(as){jr(!0);try{t()}finally{jr(!1)}}return a.memoizedState=[n,e],n},useReducer:function(t,e,a){var n=ra();if(a!==void 0){var r=a(e);if(as){jr(!0);try{a(e)}finally{jr(!1)}}}else r=e;return n.memoizedState=n.baseState=r,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:r},n.queue=t,t=t.dispatch=XR.bind(null,ce,t),[n.memoizedState,t]},useRef:function(t){var e=ra();return t={current:t},e.memoizedState=t},useState:function(t){t=Qg(t);var e=t.queue,a=C_.bind(null,ce,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:Xy,useDeferredValue:function(t,e){var a=ra();return Qy(a,t,e)},useTransition:function(){var t=Qg(!1);return t=x_.bind(null,ce,t.queue,!0,!1),ra().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var n=ce,r=ra();if(be){if(a===void 0)throw Error(U(407));a=a()}else{if(a=e(),Ve===null)throw Error(U(349));(ye&127)!==0||t_(n,e,a)}r.memoizedState=a;var i={value:a,getSnapshot:e};return r.queue=i,dw(n_.bind(null,n,i,t),[t]),n.flags|=2048,ko(9,{destroy:void 0},a_.bind(null,n,i,a,e),null),a},useId:function(){var t=ra(),e=Ve.identifierPrefix;if(be){var a=Cn,n=_n;a=(n&~(1<<32-_a(n)-1)).toString(32)+a,e="_"+e+"R_"+a,a=zf++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=zR++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Yy,useFormState:lw,useActionState:lw,useOptimistic:function(t){var e=ra();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=Zy.bind(null,ce,!0,a),a.dispatch=e,[t,e]},useMemoCache:jy,useCacheRefresh:function(){return ra().memoizedState=WR.bind(null,ce)},useEffectEvent:function(t){var e=ra(),a={impl:t};return e.memoizedState=a,function(){if((Te&2)!==0)throw Error(U(440));return a.impl.apply(void 0,arguments)}}},Jy={readContext:qt,use:dh,useCallback:y_,useContext:qt,useEffect:Wy,useImperativeHandle:g_,useInsertionEffect:h_,useLayoutEffect:p_,useMemo:v_,useReducer:If,useRef:d_,useState:function(){return If(ir)},useDebugValue:Xy,useDeferredValue:function(t,e){var a=st();return I_(a,Ne.memoizedState,t,e)},useTransition:function(){var t=If(ir)[0],e=st().memoizedState;return[typeof t=="boolean"?t:Qu(t),e]},useSyncExternalStore:e_,useId:S_,useHostTransitionStatus:Yy,useFormState:uw,useActionState:uw,useOptimistic:function(t,e){var a=st();return s_(a,Ne,t,e)},useMemoCache:jy,useCacheRefresh:__};Jy.useEffectEvent=f_;var A_={readContext:qt,use:dh,useCallback:y_,useContext:qt,useEffect:Wy,useImperativeHandle:g_,useInsertionEffect:h_,useLayoutEffect:p_,useMemo:v_,useReducer:ig,useRef:d_,useState:function(){return ig(ir)},useDebugValue:Xy,useDeferredValue:function(t,e){var a=st();return Ne===null?Qy(a,t,e):I_(a,Ne.memoizedState,t,e)},useTransition:function(){var t=ig(ir)[0],e=st().memoizedState;return[typeof t=="boolean"?t:Qu(t),e]},useSyncExternalStore:e_,useId:S_,useHostTransitionStatus:Yy,useFormState:cw,useActionState:cw,useOptimistic:function(t,e){var a=st();return Ne!==null?s_(a,Ne,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:jy,useCacheRefresh:__};A_.useEffectEvent=f_;function sg(t,e,a,n){e=t.memoizedState,a=a(n,e),a=a==null?e:je({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Jg={enqueueSetState:function(t,e,a){t=t._reactInternals;var n=Ca(),r=Jr(n);r.payload=e,a!=null&&(r.callback=a),e=$r(t,r,n),e!==null&&(da(e,t,n),Iu(e,t,n))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var n=Ca(),r=Jr(n);r.tag=1,r.payload=e,a!=null&&(r.callback=a),e=$r(t,r,n),e!==null&&(da(e,t,n),Iu(e,t,n))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=Ca(),n=Jr(a);n.tag=2,e!=null&&(n.callback=e),e=$r(t,n,a),e!==null&&(da(e,t,a),Iu(e,t,a))}};function fw(t,e,a,n,r,i,s){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(n,i,s):e.prototype&&e.prototype.isPureReactComponent?!Ru(a,n)||!Ru(r,i):!0}function hw(t,e,a,n){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,n),e.state!==t&&Jg.enqueueReplaceState(e,e.state,null)}function ns(t,e){var a=e;if("ref"in e){a={};for(var n in e)n!=="ref"&&(a[n]=e[n])}if(t=t.defaultProps){a===e&&(a=je({},a));for(var r in t)a[r]===void 0&&(a[r]=t[r])}return a}function k_(t){Pf(t)}function R_(t){console.error(t)}function D_(t){Pf(t)}function qf(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function pw(t,e,a){try{var n=t.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function $g(t,e,a){return a=Jr(a),a.tag=3,a.payload={element:null},a.callback=function(){qf(t,e)},a}function P_(t){return t=Jr(t),t.tag=3,t}function N_(t,e,a,n){var r=a.type.getDerivedStateFromError;if(typeof r=="function"){var i=n.value;t.payload=function(){return r(i)},t.callback=function(){pw(e,a,n)}}var s=a.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){pw(e,a,n),typeof r!="function"&&(ei===null?ei=new Set([this]):ei.add(this));var l=n.stack;this.componentDidCatch(n.value,{componentStack:l!==null?l:""})})}function QR(t,e,a,n,r){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=a.alternate,e!==null&&Bo(e,a,r,!0),a=Ta.current,a!==null){switch(a.tag){case 31:case 13:return Ka===null?Wf():a.alternate===null&&at===0&&(at=3),a.flags&=-257,a.flags|=65536,a.lanes=r,n===Vf?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([n]):e.add(n),yg(t,n,r)),!1;case 22:return a.flags|=65536,n===Vf?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([n]):a.add(n)),yg(t,n,r)),!1}throw Error(U(435,a.tag))}return yg(t,n,r),Wf(),!1}if(be)return e=Ta.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=r,n!==Fg&&(t=Error(U(422),{cause:n}),Pu(Ga(t,a)))):(n!==Fg&&(e=Error(U(423),{cause:n}),Pu(Ga(e,a))),t=t.current.alternate,t.flags|=65536,r&=-r,t.lanes|=r,n=Ga(n,a),r=$g(t.stateNode,n,r),rg(t,r),at!==4&&(at=2)),!1;var i=Error(U(520),{cause:n});if(i=Ga(i,a),Cu===null?Cu=[i]:Cu.push(i),at!==4&&(at=2),e===null)return!0;n=Ga(n,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=r&-r,a.lanes|=t,t=$g(a.stateNode,n,t),rg(a,t),!1;case 1:if(e=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(ei===null||!ei.has(i))))return a.flags|=65536,r&=-r,a.lanes|=r,r=P_(r),N_(r,t,a,n),rg(a,r),!1}a=a.return}while(a!==null);return!1}var $y=Error(U(461)),ft=!1;function Ut(t,e,a,n){e.child=t===null?XS(e,null,a,n):ts(e,t.child,a,n)}function mw(t,e,a,n,r){a=a.render;var i=e.ref;if("ref"in n){var s={};for(var l in n)l!=="ref"&&(s[l]=n[l])}else s=n;return es(e),n=zy(t,e,a,s,i,r),l=qy(),t!==null&&!ft?(Hy(t,e,r),sr(t,e,r)):(be&&l&&Py(e),e.flags|=1,Ut(t,e,n,r),e.child)}function gw(t,e,a,n,r){if(t===null){var i=a.type;return typeof i=="function"&&!Dy(i)&&i.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=i,M_(t,e,i,n,r)):(t=yf(a.type,null,n,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!ev(t,r)){var s=i.memoizedProps;if(a=a.compare,a=a!==null?a:Ru,a(s,n)&&t.ref===e.ref)return sr(t,e,r)}return e.flags|=1,t=er(i,n),t.ref=e.ref,t.return=e,e.child=t}function M_(t,e,a,n,r){if(t!==null){var i=t.memoizedProps;if(Ru(i,n)&&t.ref===e.ref)if(ft=!1,e.pendingProps=n=i,ev(t,r))(t.flags&131072)!==0&&(ft=!0);else return e.lanes=t.lanes,sr(t,e,r)}return ey(t,e,a,n,r)}function O_(t,e,a,n){var r=n.children,i=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(i=i!==null?i.baseLanes|a:a,t!==null){for(n=e.child=t.child,r=0;n!==null;)r=r|n.lanes|n.childLanes,n=n.sibling;n=r&~i}else n=0,e.child=null;return yw(t,e,i,a,n)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&vf(e,i!==null?i.cachePool:null),i!==null?iw(e,i):Wg(),ZS(e);else return n=e.lanes=536870912,yw(t,e,i!==null?i.baseLanes|a:a,a,n)}else i!==null?(vf(e,i.cachePool),iw(e,i),Hr(e),e.memoizedState=null):(t!==null&&vf(e,null),Wg(),Hr(e));return Ut(t,e,r,a),e.child}function hu(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function yw(t,e,a,n,r){var i=Oy();return i=i===null?null:{parent:dt._currentValue,pool:i},e.memoizedState={baseLanes:a,cachePool:i},t!==null&&vf(e,null),Wg(),ZS(e),t!==null&&Bo(t,e,n,!0),e.childLanes=r,null}function bf(t,e){return e=Hf({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function vw(t,e,a){return ts(e,t.child,null,a),t=bf(e,e.pendingProps),t.flags|=2,Ia(e),e.memoizedState=null,t}function YR(t,e,a){var n=e.pendingProps,r=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(be){if(n.mode==="hidden")return t=bf(e,n),e.lanes=536870912,hu(null,t);if(Xg(e),(t=Ge)?(t=EC(t,ja),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ii!==null?{id:_n,overflow:Cn}:null,retryLane:536870912,hydrationErrors:null},a=zS(t),a.return=e,e.child=a,zt=e,Ge=null)):t=null,t===null)throw si(e);return e.lanes=536870912,null}return bf(e,n)}var i=t.memoizedState;if(i!==null){var s=i.dehydrated;if(Xg(e),r)if(e.flags&256)e.flags&=-257,e=vw(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(U(558));else if(ft||Bo(t,e,a,!1),r=(a&t.childLanes)!==0,ft||r){if(n=Ve,n!==null&&(s=hS(n,a),s!==0&&s!==i.retryLane))throw i.retryLane=s,os(t,s),da(n,t,s),$y;Wf(),e=vw(t,e,a)}else t=i.treeContext,Ge=Wa(s.nextSibling),zt=e,be=!0,Zr=null,ja=!1,t!==null&&HS(e,t),e=bf(e,n),e.flags|=4096;return e}return t=er(t.child,{mode:n.mode,children:n.children}),t.ref=e.ref,e.child=t,t.return=e,t}function wf(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(U(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function ey(t,e,a,n,r){return es(e),a=zy(t,e,a,n,void 0,r),n=qy(),t!==null&&!ft?(Hy(t,e,r),sr(t,e,r)):(be&&n&&Py(e),e.flags|=1,Ut(t,e,a,r),e.child)}function Iw(t,e,a,n,r,i){return es(e),e.updateQueue=null,a=$S(e,n,a,r),JS(t),n=qy(),t!==null&&!ft?(Hy(t,e,i),sr(t,e,i)):(be&&n&&Py(e),e.flags|=1,Ut(t,e,a,i),e.child)}function xw(t,e,a,n,r){if(es(e),e.stateNode===null){var i=po,s=a.contextType;typeof s=="object"&&s!==null&&(i=qt(s)),i=new a(n,i),e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Jg,e.stateNode=i,i._reactInternals=e,i=e.stateNode,i.props=n,i.state=e.memoizedState,i.refs={},By(e),s=a.contextType,i.context=typeof s=="object"&&s!==null?qt(s):po,i.state=e.memoizedState,s=a.getDerivedStateFromProps,typeof s=="function"&&(sg(e,a,s,n),i.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(s=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),s!==i.state&&Jg.enqueueReplaceState(i,i.state,null),bu(e,n,i,r),xu(),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(t===null){i=e.stateNode;var l=e.memoizedProps,u=ns(a,l);i.props=u;var c=i.context,f=a.contextType;s=po,typeof f=="object"&&f!==null&&(s=qt(f));var p=a.getDerivedStateFromProps;f=typeof p=="function"||typeof i.getSnapshotBeforeUpdate=="function",l=e.pendingProps!==l,f||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l||c!==s)&&hw(e,i,n,s),Fr=!1;var m=e.memoizedState;i.state=m,bu(e,n,i,r),xu(),c=e.memoizedState,l||m!==c||Fr?(typeof p=="function"&&(sg(e,a,p,n),c=e.memoizedState),(u=Fr||fw(e,a,u,n,m,c,s))?(f||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(e.flags|=4194308)):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=c),i.props=n,i.state=c,i.context=s,n=u):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{i=e.stateNode,jg(t,e),s=e.memoizedProps,f=ns(a,s),i.props=f,p=e.pendingProps,m=i.context,c=a.contextType,u=po,typeof c=="object"&&c!==null&&(u=qt(c)),l=a.getDerivedStateFromProps,(c=typeof l=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==p||m!==u)&&hw(e,i,n,u),Fr=!1,m=e.memoizedState,i.state=m,bu(e,n,i,r),xu();var g=e.memoizedState;s!==p||m!==g||Fr||t!==null&&t.dependencies!==null&&Of(t.dependencies)?(typeof l=="function"&&(sg(e,a,l,n),g=e.memoizedState),(f=Fr||fw(e,a,f,n,m,g,u)||t!==null&&t.dependencies!==null&&Of(t.dependencies))?(c||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(n,g,u),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(n,g,u)),typeof i.componentDidUpdate=="function"&&(e.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=g),i.props=n,i.state=g,i.context=u,n=f):(typeof i.componentDidUpdate!="function"||s===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),n=!1)}return i=n,wf(t,e),n=(e.flags&128)!==0,i||n?(i=e.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:i.render(),e.flags|=1,t!==null&&n?(e.child=ts(e,t.child,null,r),e.child=ts(e,null,a,r)):Ut(t,e,a,r),e.memoizedState=i.state,t=e.child):t=sr(t,e,r),t}function bw(t,e,a,n){return $i(),e.flags|=256,Ut(t,e,a,n),e.child}var og={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function lg(t){return{baseLanes:t,cachePool:jS()}}function ug(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=ba),t}function V_(t,e,a){var n=e.pendingProps,r=!1,i=(e.flags&128)!==0,s;if((s=i)||(s=t!==null&&t.memoizedState===null?!1:(it.current&2)!==0),s&&(r=!0,e.flags&=-129),s=(e.flags&32)!==0,e.flags&=-33,t===null){if(be){if(r?qr(e):Hr(e),(t=Ge)?(t=EC(t,ja),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ii!==null?{id:_n,overflow:Cn}:null,retryLane:536870912,hydrationErrors:null},a=zS(t),a.return=e,e.child=a,zt=e,Ge=null)):t=null,t===null)throw si(e);return py(t)?e.lanes=32:e.lanes=536870912,null}var l=n.children;return n=n.fallback,r?(Hr(e),r=e.mode,l=Hf({mode:"hidden",children:l},r),n=Qi(n,r,a,null),l.return=e,n.return=e,l.sibling=n,e.child=l,n=e.child,n.memoizedState=lg(a),n.childLanes=ug(t,s,a),e.memoizedState=og,hu(null,n)):(qr(e),ty(e,l))}var u=t.memoizedState;if(u!==null&&(l=u.dehydrated,l!==null)){if(i)e.flags&256?(qr(e),e.flags&=-257,e=cg(t,e,a)):e.memoizedState!==null?(Hr(e),e.child=t.child,e.flags|=128,e=null):(Hr(e),l=n.fallback,r=e.mode,n=Hf({mode:"visible",children:n.children},r),l=Qi(l,r,a,null),l.flags|=2,n.return=e,l.return=e,n.sibling=l,e.child=n,ts(e,t.child,null,a),n=e.child,n.memoizedState=lg(a),n.childLanes=ug(t,s,a),e.memoizedState=og,e=hu(null,n));else if(qr(e),py(l)){if(s=l.nextSibling&&l.nextSibling.dataset,s)var c=s.dgst;s=c,n=Error(U(419)),n.stack="",n.digest=s,Pu({value:n,source:null,stack:null}),e=cg(t,e,a)}else if(ft||Bo(t,e,a,!1),s=(a&t.childLanes)!==0,ft||s){if(s=Ve,s!==null&&(n=hS(s,a),n!==0&&n!==u.retryLane))throw u.retryLane=n,os(t,n),da(s,t,n),$y;hy(l)||Wf(),e=cg(t,e,a)}else hy(l)?(e.flags|=192,e.child=t.child,e=null):(t=u.treeContext,Ge=Wa(l.nextSibling),zt=e,be=!0,Zr=null,ja=!1,t!==null&&HS(e,t),e=ty(e,n.children),e.flags|=4096);return e}return r?(Hr(e),l=n.fallback,r=e.mode,u=t.child,c=u.sibling,n=er(u,{mode:"hidden",children:n.children}),n.subtreeFlags=u.subtreeFlags&65011712,c!==null?l=er(c,l):(l=Qi(l,r,a,null),l.flags|=2),l.return=e,n.return=e,n.sibling=l,e.child=n,hu(null,n),n=e.child,l=t.child.memoizedState,l===null?l=lg(a):(r=l.cachePool,r!==null?(u=dt._currentValue,r=r.parent!==u?{parent:u,pool:u}:r):r=jS(),l={baseLanes:l.baseLanes|a,cachePool:r}),n.memoizedState=l,n.childLanes=ug(t,s,a),e.memoizedState=og,hu(t.child,n)):(qr(e),a=t.child,t=a.sibling,a=er(a,{mode:"visible",children:n.children}),a.return=e,a.sibling=null,t!==null&&(s=e.deletions,s===null?(e.deletions=[t],e.flags|=16):s.push(t)),e.child=a,e.memoizedState=null,a)}function ty(t,e){return e=Hf({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Hf(t,e){return t=xa(22,t,null,e),t.lanes=0,t}function cg(t,e,a){return ts(e,t.child,null,a),t=ty(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function ww(t,e,a){t.lanes|=e;var n=t.alternate;n!==null&&(n.lanes|=e),qg(t.return,e,a)}function dg(t,e,a,n,r,i){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:r,treeForkCount:i}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=n,s.tail=a,s.tailMode=r,s.treeForkCount=i)}function B_(t,e,a){var n=e.pendingProps,r=n.revealOrder,i=n.tail;n=n.children;var s=it.current,l=(s&2)!==0;if(l?(s=s&1|2,e.flags|=128):s&=1,Ue(it,s),Ut(t,e,n,a),n=be?Du:0,!l&&t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&ww(t,a,e);else if(t.tag===19)ww(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(r){case"forwards":for(a=e.child,r=null;a!==null;)t=a.alternate,t!==null&&Uf(t)===null&&(r=a),a=a.sibling;a=r,a===null?(r=e.child,e.child=null):(r=a.sibling,a.sibling=null),dg(e,!1,r,a,i,n);break;case"backwards":case"unstable_legacy-backwards":for(a=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Uf(t)===null){e.child=r;break}t=r.sibling,r.sibling=a,a=r,r=t}dg(e,!0,a,null,i,n);break;case"together":dg(e,!1,null,null,void 0,n);break;default:e.memoizedState=null}return e.child}function sr(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),li|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(Bo(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(U(153));if(e.child!==null){for(t=e.child,a=er(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=er(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function ev(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Of(t)))}function ZR(t,e,a){switch(e.tag){case 3:Af(e,e.stateNode.containerInfo),zr(e,dt,t.memoizedState.cache),$i();break;case 27:case 5:Ag(e);break;case 4:Af(e,e.stateNode.containerInfo);break;case 10:zr(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Xg(e),null;break;case 13:var n=e.memoizedState;if(n!==null)return n.dehydrated!==null?(qr(e),e.flags|=128,null):(a&e.child.childLanes)!==0?V_(t,e,a):(qr(e),t=sr(t,e,a),t!==null?t.sibling:null);qr(e);break;case 19:var r=(t.flags&128)!==0;if(n=(a&e.childLanes)!==0,n||(Bo(t,e,a,!1),n=(a&e.childLanes)!==0),r){if(n)return B_(t,e,a);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Ue(it,it.current),n)break;return null;case 22:return e.lanes=0,O_(t,e,a,e.pendingProps);case 24:zr(e,dt,t.memoizedState.cache)}return sr(t,e,a)}function U_(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)ft=!0;else{if(!ev(t,a)&&(e.flags&128)===0)return ft=!1,ZR(t,e,a);ft=(t.flags&131072)!==0}else ft=!1,be&&(e.flags&1048576)!==0&&qS(e,Du,e.index);switch(e.lanes=0,e.tag){case 16:e:{var n=e.pendingProps;if(t=Ki(e.elementType),e.type=t,typeof t=="function")Dy(t)?(n=ns(t,n),e.tag=1,e=xw(null,e,t,n,a)):(e.tag=0,e=ey(null,e,t,n,a));else{if(t!=null){var r=t.$$typeof;if(r===vy){e.tag=11,e=mw(null,e,t,n,a);break e}else if(r===Iy){e.tag=14,e=gw(null,e,t,n,a);break e}}throw e=Tg(t)||t,Error(U(306,e,""))}}return e;case 0:return ey(t,e,e.type,e.pendingProps,a);case 1:return n=e.type,r=ns(n,e.pendingProps),xw(t,e,n,r,a);case 3:e:{if(Af(e,e.stateNode.containerInfo),t===null)throw Error(U(387));n=e.pendingProps;var i=e.memoizedState;r=i.element,jg(t,e),bu(e,n,null,a);var s=e.memoizedState;if(n=s.cache,zr(e,dt,n),n!==i.cache&&Hg(e,[dt],a,!0),xu(),n=s.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:s.cache},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){e=bw(t,e,n,a);break e}else if(n!==r){r=Ga(Error(U(424)),e),Pu(r),e=bw(t,e,n,a);break e}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ge=Wa(t.firstChild),zt=e,be=!0,Zr=null,ja=!0,a=XS(e,null,n,a),e.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if($i(),n===r){e=sr(t,e,a);break e}Ut(t,e,n,a)}e=e.child}return e;case 26:return wf(t,e),t===null?(a=Gw(e.type,null,e.pendingProps,null))?e.memoizedState=a:be||(a=e.type,t=e.pendingProps,n=Zf(Yr.current).createElement(a),n[Ft]=e,n[fa]=t,Ht(n,a,t),kt(n),e.stateNode=n):e.memoizedState=Gw(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Ag(e),t===null&&be&&(n=e.stateNode=AC(e.type,e.pendingProps,Yr.current),zt=e,ja=!0,r=Ge,ci(e.type)?(my=r,Ge=Wa(n.firstChild)):Ge=r),Ut(t,e,e.pendingProps.children,a),wf(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&be&&((r=n=Ge)&&(n=CD(n,e.type,e.pendingProps,ja),n!==null?(e.stateNode=n,zt=e,Ge=Wa(n.firstChild),ja=!1,r=!0):r=!1),r||si(e)),Ag(e),r=e.type,i=e.pendingProps,s=t!==null?t.memoizedProps:null,n=i.children,dy(r,i)?n=null:s!==null&&dy(r,s)&&(e.flags|=32),e.memoizedState!==null&&(r=zy(t,e,qR,null,null,a),Uu._currentValue=r),wf(t,e),Ut(t,e,n,a),e.child;case 6:return t===null&&be&&((t=a=Ge)&&(a=LD(a,e.pendingProps,ja),a!==null?(e.stateNode=a,zt=e,Ge=null,t=!0):t=!1),t||si(e)),null;case 13:return V_(t,e,a);case 4:return Af(e,e.stateNode.containerInfo),n=e.pendingProps,t===null?e.child=ts(e,null,n,a):Ut(t,e,n,a),e.child;case 11:return mw(t,e,e.type,e.pendingProps,a);case 7:return Ut(t,e,e.pendingProps,a),e.child;case 8:return Ut(t,e,e.pendingProps.children,a),e.child;case 12:return Ut(t,e,e.pendingProps.children,a),e.child;case 10:return n=e.pendingProps,zr(e,e.type,n.value),Ut(t,e,n.children,a),e.child;case 9:return r=e.type._context,n=e.pendingProps.children,es(e),r=qt(r),n=n(r),e.flags|=1,Ut(t,e,n,a),e.child;case 14:return gw(t,e,e.type,e.pendingProps,a);case 15:return M_(t,e,e.type,e.pendingProps,a);case 19:return B_(t,e,a);case 31:return YR(t,e,a);case 22:return O_(t,e,a,e.pendingProps);case 24:return es(e),n=qt(dt),t===null?(r=Oy(),r===null&&(r=Ve,i=My(),r.pooledCache=i,i.refCount++,i!==null&&(r.pooledCacheLanes|=a),r=i),e.memoizedState={parent:n,cache:r},By(e),zr(e,dt,r)):((t.lanes&a)!==0&&(jg(t,e),bu(e,null,null,a),xu()),r=t.memoizedState,i=e.memoizedState,r.parent!==n?(r={parent:n,cache:n},e.memoizedState=r,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=r),zr(e,dt,n)):(n=i.cache,zr(e,dt,n),n!==r.cache&&Hg(e,[dt],a,!0))),Ut(t,e,e.pendingProps.children,a),e.child;case 29:throw e.pendingProps}throw Error(U(156,e.tag))}function jn(t){t.flags|=4}function fg(t,e,a,n,r){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(r&335544128)===r)if(t.stateNode.complete)t.flags|=8192;else if(uC())t.flags|=8192;else throw Zi=Vf,Vy}else t.flags&=-16777217}function Sw(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!DC(e))if(uC())t.flags|=8192;else throw Zi=Vf,Vy}function sf(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?cS():536870912,t.lanes|=e,Ro|=e)}function su(t,e){if(!be)switch(t.tailMode){case"hidden":e=t.tail;for(var a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:n.sibling=null}}function He(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,n=0;if(e)for(var r=t.child;r!==null;)a|=r.lanes|r.childLanes,n|=r.subtreeFlags&65011712,n|=r.flags&65011712,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)a|=r.lanes|r.childLanes,n|=r.subtreeFlags,n|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=n,t.childLanes=a,e}function JR(t,e,a){var n=e.pendingProps;switch(Ny(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return He(e),null;case 1:return He(e),null;case 3:return a=e.stateNode,n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),tr(dt),Co(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(to(e)?jn(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,ng())),He(e),null;case 26:var r=e.type,i=e.memoizedState;return t===null?(jn(e),i!==null?(He(e),Sw(e,i)):(He(e),fg(e,r,null,n,a))):i?i!==t.memoizedState?(jn(e),He(e),Sw(e,i)):(He(e),e.flags&=-16777217):(t=t.memoizedProps,t!==n&&jn(e),He(e),fg(e,r,t,n,a)),null;case 27:if(kf(e),a=Yr.current,r=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&jn(e);else{if(!n){if(e.stateNode===null)throw Error(U(166));return He(e),null}t=Tn.current,to(e)?Jb(e,t):(t=AC(r,n,a),e.stateNode=t,jn(e))}return He(e),null;case 5:if(kf(e),r=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&jn(e);else{if(!n){if(e.stateNode===null)throw Error(U(166));return He(e),null}if(i=Tn.current,to(e))Jb(e,i);else{var s=Zf(Yr.current);switch(i){case 1:i=s.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:i=s.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":i=s.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":i=s.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":i=s.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof n.is=="string"?s.createElement("select",{is:n.is}):s.createElement("select"),n.multiple?i.multiple=!0:n.size&&(i.size=n.size);break;default:i=typeof n.is=="string"?s.createElement(r,{is:n.is}):s.createElement(r)}}i[Ft]=e,i[fa]=n;e:for(s=e.child;s!==null;){if(s.tag===5||s.tag===6)i.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===e)break e;for(;s.sibling===null;){if(s.return===null||s.return===e)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}e.stateNode=i;e:switch(Ht(i,r,n),r){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&jn(e)}}return He(e),fg(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==n&&jn(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(U(166));if(t=Yr.current,to(e)){if(t=e.stateNode,a=e.memoizedProps,n=null,r=zt,r!==null)switch(r.tag){case 27:case 5:n=r.memoizedProps}t[Ft]=e,t=!!(t.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||CC(t.nodeValue,a)),t||si(e,!0)}else t=Zf(t).createTextNode(n),t[Ft]=e,e.stateNode=t}return He(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(n=to(e),a!==null){if(t===null){if(!n)throw Error(U(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(U(557));t[Ft]=e}else $i(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;He(e),t=!1}else a=ng(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(Ia(e),e):(Ia(e),null);if((e.flags&128)!==0)throw Error(U(558))}return He(e),null;case 13:if(n=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(r=to(e),n!==null&&n.dehydrated!==null){if(t===null){if(!r)throw Error(U(318));if(r=e.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(U(317));r[Ft]=e}else $i(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;He(e),r=!1}else r=ng(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=r),r=!0;if(!r)return e.flags&256?(Ia(e),e):(Ia(e),null)}return Ia(e),(e.flags&128)!==0?(e.lanes=a,e):(a=n!==null,t=t!==null&&t.memoizedState!==null,a&&(n=e.child,r=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(r=n.alternate.memoizedState.cachePool.pool),i=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(i=n.memoizedState.cachePool.pool),i!==r&&(n.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),sf(e,e.updateQueue),He(e),null);case 4:return Co(),t===null&&ov(e.stateNode.containerInfo),He(e),null;case 10:return tr(e.type),He(e),null;case 19:if(Rt(it),n=e.memoizedState,n===null)return He(e),null;if(r=(e.flags&128)!==0,i=n.rendering,i===null)if(r)su(n,!1);else{if(at!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(i=Uf(t),i!==null){for(e.flags|=128,su(n,!1),t=i.updateQueue,e.updateQueue=t,sf(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)FS(a,t),a=a.sibling;return Ue(it,it.current&1|2),be&&Qn(e,n.treeForkCount),e.child}t=t.sibling}n.tail!==null&&wa()>jf&&(e.flags|=128,r=!0,su(n,!1),e.lanes=4194304)}else{if(!r)if(t=Uf(i),t!==null){if(e.flags|=128,r=!0,t=t.updateQueue,e.updateQueue=t,sf(e,t),su(n,!0),n.tail===null&&n.tailMode==="hidden"&&!i.alternate&&!be)return He(e),null}else 2*wa()-n.renderingStartTime>jf&&a!==536870912&&(e.flags|=128,r=!0,su(n,!1),e.lanes=4194304);n.isBackwards?(i.sibling=e.child,e.child=i):(t=n.last,t!==null?t.sibling=i:e.child=i,n.last=i)}return n.tail!==null?(t=n.tail,n.rendering=t,n.tail=t.sibling,n.renderingStartTime=wa(),t.sibling=null,a=it.current,Ue(it,r?a&1|2:a&1),be&&Qn(e,n.treeForkCount),t):(He(e),null);case 22:case 23:return Ia(e),Uy(),n=e.memoizedState!==null,t!==null?t.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(a&536870912)!==0&&(e.flags&128)===0&&(He(e),e.subtreeFlags&6&&(e.flags|=8192)):He(e),a=e.updateQueue,a!==null&&sf(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==a&&(e.flags|=2048),t!==null&&Rt(Yi),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),tr(dt),He(e),null;case 25:return null;case 30:return null}throw Error(U(156,e.tag))}function $R(t,e){switch(Ny(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return tr(dt),Co(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return kf(e),null;case 31:if(e.memoizedState!==null){if(Ia(e),e.alternate===null)throw Error(U(340));$i()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Ia(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(U(340));$i()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Rt(it),null;case 4:return Co(),null;case 10:return tr(e.type),null;case 22:case 23:return Ia(e),Uy(),t!==null&&Rt(Yi),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return tr(dt),null;case 25:return null;default:return null}}function F_(t,e){switch(Ny(e),e.tag){case 3:tr(dt),Co();break;case 26:case 27:case 5:kf(e);break;case 4:Co();break;case 31:e.memoizedState!==null&&Ia(e);break;case 13:Ia(e);break;case 19:Rt(it);break;case 10:tr(e.type);break;case 22:case 23:Ia(e),Uy(),t!==null&&Rt(Yi);break;case 24:tr(dt)}}function Yu(t,e){try{var a=e.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var r=n.next;a=r;do{if((a.tag&t)===t){n=void 0;var i=a.create,s=a.inst;n=i(),s.destroy=n}a=a.next}while(a!==r)}}catch(l){Re(e,e.return,l)}}function oi(t,e,a){try{var n=e.updateQueue,r=n!==null?n.lastEffect:null;if(r!==null){var i=r.next;n=i;do{if((n.tag&t)===t){var s=n.inst,l=s.destroy;if(l!==void 0){s.destroy=void 0,r=e;var u=a,c=l;try{c()}catch(f){Re(r,u,f)}}}n=n.next}while(n!==i)}}catch(f){Re(e,e.return,f)}}function z_(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{YS(e,a)}catch(n){Re(t,t.return,n)}}}function q_(t,e,a){a.props=ns(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(n){Re(t,e,n)}}function Su(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var n=t.stateNode;break;case 30:n=t.stateNode;break;default:n=t.stateNode}typeof a=="function"?t.refCleanup=a(n):a.current=n}}catch(r){Re(t,e,r)}}function Ln(t,e){var a=t.ref,n=t.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(r){Re(t,e,r)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(r){Re(t,e,r)}else a.current=null}function H_(t){var e=t.type,a=t.memoizedProps,n=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(r){Re(t,t.return,r)}}function hg(t,e,a){try{var n=t.stateNode;ID(n,t.type,a,e),n[fa]=e}catch(r){Re(t,t.return,r)}}function G_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ci(t.type)||t.tag===4}function pg(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||G_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ci(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ay(t,e,a){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(t),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=Jn));else if(n!==4&&(n===27&&ci(t.type)&&(a=t.stateNode,e=null),t=t.child,t!==null))for(ay(t,e,a),t=t.sibling;t!==null;)ay(t,e,a),t=t.sibling}function Gf(t,e,a){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?a.insertBefore(t,e):a.appendChild(t);else if(n!==4&&(n===27&&ci(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Gf(t,e,a),t=t.sibling;t!==null;)Gf(t,e,a),t=t.sibling}function j_(t){var e=t.stateNode,a=t.memoizedProps;try{for(var n=t.type,r=e.attributes;r.length;)e.removeAttributeNode(r[0]);Ht(e,n,a),e[Ft]=t,e[fa]=a}catch(i){Re(t,t.return,i)}}var Yn=!1,ct=!1,mg=!1,_w=typeof WeakSet=="function"?WeakSet:Set,At=null;function eD(t,e){if(t=t.containerInfo,uy=th,t=DS(t),Ay(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var r=n.anchorOffset,i=n.focusNode;n=n.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break e}var s=0,l=-1,u=-1,c=0,f=0,p=t,m=null;t:for(;;){for(var g;p!==a||r!==0&&p.nodeType!==3||(l=s+r),p!==i||n!==0&&p.nodeType!==3||(u=s+n),p.nodeType===3&&(s+=p.nodeValue.length),(g=p.firstChild)!==null;)m=p,p=g;for(;;){if(p===t)break t;if(m===a&&++c===r&&(l=s),m===i&&++f===n&&(u=s),(g=p.nextSibling)!==null)break;p=m,m=p.parentNode}p=g}a=l===-1||u===-1?null:{start:l,end:u}}else a=null}a=a||{start:0,end:0}}else a=null;for(cy={focusedElem:t,selectionRange:a},th=!1,At=e;At!==null;)if(e=At,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,At=t;else for(;At!==null;){switch(e=At,i=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)r=t[a],r.ref.impl=r.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&i!==null){t=void 0,a=e,r=i.memoizedProps,i=i.memoizedState,n=a.stateNode;try{var A=ns(a.type,r);t=n.getSnapshotBeforeUpdate(A,i),n.__reactInternalSnapshotBeforeUpdate=t}catch(k){Re(a,a.return,k)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,a=t.nodeType,a===9)fy(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":fy(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(U(163))}if(t=e.sibling,t!==null){t.return=e.return,At=t;break}At=e.return}}function K_(t,e,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Wn(t,a),n&4&&Yu(5,a);break;case 1:if(Wn(t,a),n&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(s){Re(a,a.return,s)}else{var r=ns(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(r,e,t.__reactInternalSnapshotBeforeUpdate)}catch(s){Re(a,a.return,s)}}n&64&&z_(a),n&512&&Su(a,a.return);break;case 3:if(Wn(t,a),n&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{YS(t,e)}catch(s){Re(a,a.return,s)}}break;case 27:e===null&&n&4&&j_(a);case 26:case 5:Wn(t,a),e===null&&n&4&&H_(a),n&512&&Su(a,a.return);break;case 12:Wn(t,a);break;case 31:Wn(t,a),n&4&&Q_(t,a);break;case 13:Wn(t,a),n&4&&Y_(t,a),n&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=uD.bind(null,a),TD(t,a))));break;case 22:if(n=a.memoizedState!==null||Yn,!n){e=e!==null&&e.memoizedState!==null||ct,r=Yn;var i=ct;Yn=n,(ct=e)&&!i?Xn(t,a,(a.subtreeFlags&8772)!==0):Wn(t,a),Yn=r,ct=i}break;case 30:break;default:Wn(t,a)}}function W_(t){var e=t.alternate;e!==null&&(t.alternate=null,W_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Sy(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Qe=null,ua=!1;function Kn(t,e,a){for(a=a.child;a!==null;)X_(t,e,a),a=a.sibling}function X_(t,e,a){if(Sa&&typeof Sa.onCommitFiberUnmount=="function")try{Sa.onCommitFiberUnmount(Hu,a)}catch{}switch(a.tag){case 26:ct||Ln(a,e),Kn(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ct||Ln(a,e);var n=Qe,r=ua;ci(a.type)&&(Qe=a.stateNode,ua=!1),Kn(t,e,a),Tu(a.stateNode),Qe=n,ua=r;break;case 5:ct||Ln(a,e);case 6:if(n=Qe,r=ua,Qe=null,Kn(t,e,a),Qe=n,ua=r,Qe!==null)if(ua)try{(Qe.nodeType===9?Qe.body:Qe.nodeName==="HTML"?Qe.ownerDocument.body:Qe).removeChild(a.stateNode)}catch(i){Re(a,e,i)}else try{Qe.removeChild(a.stateNode)}catch(i){Re(a,e,i)}break;case 18:Qe!==null&&(ua?(t=Qe,Uw(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Mo(t)):Uw(Qe,a.stateNode));break;case 4:n=Qe,r=ua,Qe=a.stateNode.containerInfo,ua=!0,Kn(t,e,a),Qe=n,ua=r;break;case 0:case 11:case 14:case 15:oi(2,a,e),ct||oi(4,a,e),Kn(t,e,a);break;case 1:ct||(Ln(a,e),n=a.stateNode,typeof n.componentWillUnmount=="function"&&q_(a,e,n)),Kn(t,e,a);break;case 21:Kn(t,e,a);break;case 22:ct=(n=ct)||a.memoizedState!==null,Kn(t,e,a),ct=n;break;default:Kn(t,e,a)}}function Q_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Mo(t)}catch(a){Re(e,e.return,a)}}}function Y_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Mo(t)}catch(a){Re(e,e.return,a)}}function tD(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new _w),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new _w),e;default:throw Error(U(435,t.tag))}}function of(t,e){var a=tD(t);e.forEach(function(n){if(!a.has(n)){a.add(n);var r=cD.bind(null,t,n);n.then(r,r)}})}function oa(t,e){var a=e.deletions;if(a!==null)for(var n=0;n<a.length;n++){var r=a[n],i=t,s=e,l=s;e:for(;l!==null;){switch(l.tag){case 27:if(ci(l.type)){Qe=l.stateNode,ua=!1;break e}break;case 5:Qe=l.stateNode,ua=!1;break e;case 3:case 4:Qe=l.stateNode.containerInfo,ua=!0;break e}l=l.return}if(Qe===null)throw Error(U(160));X_(i,s,r),Qe=null,ua=!1,i=r.alternate,i!==null&&(i.return=null),r.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)Z_(e,t),e=e.sibling}var ln=null;function Z_(t,e){var a=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:oa(e,t),la(t),n&4&&(oi(3,t,t.return),Yu(3,t),oi(5,t,t.return));break;case 1:oa(e,t),la(t),n&512&&(ct||a===null||Ln(a,a.return)),n&64&&Yn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var r=ln;if(oa(e,t),la(t),n&512&&(ct||a===null||Ln(a,a.return)),n&4){var i=a!==null?a.memoizedState:null;if(n=t.memoizedState,a===null)if(n===null)if(t.stateNode===null){e:{n=t.type,a=t.memoizedProps,r=r.ownerDocument||r;t:switch(n){case"title":i=r.getElementsByTagName("title")[0],(!i||i[Ku]||i[Ft]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=r.createElement(n),r.head.insertBefore(i,r.querySelector("head > title"))),Ht(i,n,a),i[Ft]=t,kt(i),n=i;break e;case"link":var s=Kw("link","href",r).get(n+(a.href||""));if(s){for(var l=0;l<s.length;l++)if(i=s[l],i.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&i.getAttribute("rel")===(a.rel==null?null:a.rel)&&i.getAttribute("title")===(a.title==null?null:a.title)&&i.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){s.splice(l,1);break t}}i=r.createElement(n),Ht(i,n,a),r.head.appendChild(i);break;case"meta":if(s=Kw("meta","content",r).get(n+(a.content||""))){for(l=0;l<s.length;l++)if(i=s[l],i.getAttribute("content")===(a.content==null?null:""+a.content)&&i.getAttribute("name")===(a.name==null?null:a.name)&&i.getAttribute("property")===(a.property==null?null:a.property)&&i.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&i.getAttribute("charset")===(a.charSet==null?null:a.charSet)){s.splice(l,1);break t}}i=r.createElement(n),Ht(i,n,a),r.head.appendChild(i);break;default:throw Error(U(468,n))}i[Ft]=t,kt(i),n=i}t.stateNode=n}else Ww(r,t.type,t.stateNode);else t.stateNode=jw(r,n,t.memoizedProps);else i!==n?(i===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):i.count--,n===null?Ww(r,t.type,t.stateNode):jw(r,n,t.memoizedProps)):n===null&&t.stateNode!==null&&hg(t,t.memoizedProps,a.memoizedProps)}break;case 27:oa(e,t),la(t),n&512&&(ct||a===null||Ln(a,a.return)),a!==null&&n&4&&hg(t,t.memoizedProps,a.memoizedProps);break;case 5:if(oa(e,t),la(t),n&512&&(ct||a===null||Ln(a,a.return)),t.flags&32){r=t.stateNode;try{To(r,"")}catch(A){Re(t,t.return,A)}}n&4&&t.stateNode!=null&&(r=t.memoizedProps,hg(t,r,a!==null?a.memoizedProps:r)),n&1024&&(mg=!0);break;case 6:if(oa(e,t),la(t),n&4){if(t.stateNode===null)throw Error(U(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n}catch(A){Re(t,t.return,A)}}break;case 3:if(Cf=null,r=ln,ln=Jf(e.containerInfo),oa(e,t),ln=r,la(t),n&4&&a!==null&&a.memoizedState.isDehydrated)try{Mo(e.containerInfo)}catch(A){Re(t,t.return,A)}mg&&(mg=!1,J_(t));break;case 4:n=ln,ln=Jf(t.stateNode.containerInfo),oa(e,t),la(t),ln=n;break;case 12:oa(e,t),la(t);break;case 31:oa(e,t),la(t),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,of(t,n)));break;case 13:oa(e,t),la(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(ph=wa()),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,of(t,n)));break;case 22:r=t.memoizedState!==null;var u=a!==null&&a.memoizedState!==null,c=Yn,f=ct;if(Yn=c||r,ct=f||u,oa(e,t),ct=f,Yn=c,la(t),n&8192)e:for(e=t.stateNode,e._visibility=r?e._visibility&-2:e._visibility|1,r&&(a===null||u||Yn||ct||Wi(t)),a=null,e=t;;){if(e.tag===5||e.tag===26){if(a===null){u=a=e;try{if(i=u.stateNode,r)s=i.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none";else{l=u.stateNode;var p=u.memoizedProps.style,m=p!=null&&p.hasOwnProperty("display")?p.display:null;l.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(A){Re(u,u.return,A)}}}else if(e.tag===6){if(a===null){u=e;try{u.stateNode.nodeValue=r?"":u.memoizedProps}catch(A){Re(u,u.return,A)}}}else if(e.tag===18){if(a===null){u=e;try{var g=u.stateNode;r?Fw(g,!0):Fw(u.stateNode,!1)}catch(A){Re(u,u.return,A)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;a===e&&(a=null),e=e.return}a===e&&(a=null),e.sibling.return=e.return,e=e.sibling}n&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,of(t,a))));break;case 19:oa(e,t),la(t),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,of(t,n)));break;case 30:break;case 21:break;default:oa(e,t),la(t)}}function la(t){var e=t.flags;if(e&2){try{for(var a,n=t.return;n!==null;){if(G_(n)){a=n;break}n=n.return}if(a==null)throw Error(U(160));switch(a.tag){case 27:var r=a.stateNode,i=pg(t);Gf(t,i,r);break;case 5:var s=a.stateNode;a.flags&32&&(To(s,""),a.flags&=-33);var l=pg(t);Gf(t,l,s);break;case 3:case 4:var u=a.stateNode.containerInfo,c=pg(t);ay(t,c,u);break;default:throw Error(U(161))}}catch(f){Re(t,t.return,f)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function J_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;J_(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function Wn(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)K_(t,e.alternate,e),e=e.sibling}function Wi(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:oi(4,e,e.return),Wi(e);break;case 1:Ln(e,e.return);var a=e.stateNode;typeof a.componentWillUnmount=="function"&&q_(e,e.return,a),Wi(e);break;case 27:Tu(e.stateNode);case 26:case 5:Ln(e,e.return),Wi(e);break;case 22:e.memoizedState===null&&Wi(e);break;case 30:Wi(e);break;default:Wi(e)}t=t.sibling}}function Xn(t,e,a){for(a=a&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var n=e.alternate,r=t,i=e,s=i.flags;switch(i.tag){case 0:case 11:case 15:Xn(r,i,a),Yu(4,i);break;case 1:if(Xn(r,i,a),n=i,r=n.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(c){Re(n,n.return,c)}if(n=i,r=n.updateQueue,r!==null){var l=n.stateNode;try{var u=r.shared.hiddenCallbacks;if(u!==null)for(r.shared.hiddenCallbacks=null,r=0;r<u.length;r++)QS(u[r],l)}catch(c){Re(n,n.return,c)}}a&&s&64&&z_(i),Su(i,i.return);break;case 27:j_(i);case 26:case 5:Xn(r,i,a),a&&n===null&&s&4&&H_(i),Su(i,i.return);break;case 12:Xn(r,i,a);break;case 31:Xn(r,i,a),a&&s&4&&Q_(r,i);break;case 13:Xn(r,i,a),a&&s&4&&Y_(r,i);break;case 22:i.memoizedState===null&&Xn(r,i,a),Su(i,i.return);break;case 30:break;default:Xn(r,i,a)}e=e.sibling}}function tv(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Xu(a))}function av(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Xu(t))}function on(t,e,a,n){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)$_(t,e,a,n),e=e.sibling}function $_(t,e,a,n){var r=e.flags;switch(e.tag){case 0:case 11:case 15:on(t,e,a,n),r&2048&&Yu(9,e);break;case 1:on(t,e,a,n);break;case 3:on(t,e,a,n),r&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Xu(t)));break;case 12:if(r&2048){on(t,e,a,n),t=e.stateNode;try{var i=e.memoizedProps,s=i.id,l=i.onPostCommit;typeof l=="function"&&l(s,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(u){Re(e,e.return,u)}}else on(t,e,a,n);break;case 31:on(t,e,a,n);break;case 13:on(t,e,a,n);break;case 23:break;case 22:i=e.stateNode,s=e.alternate,e.memoizedState!==null?i._visibility&2?on(t,e,a,n):_u(t,e):i._visibility&2?on(t,e,a,n):(i._visibility|=2,no(t,e,a,n,(e.subtreeFlags&10256)!==0||!1)),r&2048&&tv(s,e);break;case 24:on(t,e,a,n),r&2048&&av(e.alternate,e);break;default:on(t,e,a,n)}}function no(t,e,a,n,r){for(r=r&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var i=t,s=e,l=a,u=n,c=s.flags;switch(s.tag){case 0:case 11:case 15:no(i,s,l,u,r),Yu(8,s);break;case 23:break;case 22:var f=s.stateNode;s.memoizedState!==null?f._visibility&2?no(i,s,l,u,r):_u(i,s):(f._visibility|=2,no(i,s,l,u,r)),r&&c&2048&&tv(s.alternate,s);break;case 24:no(i,s,l,u,r),r&&c&2048&&av(s.alternate,s);break;default:no(i,s,l,u,r)}e=e.sibling}}function _u(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,n=e,r=n.flags;switch(n.tag){case 22:_u(a,n),r&2048&&tv(n.alternate,n);break;case 24:_u(a,n),r&2048&&av(n.alternate,n);break;default:_u(a,n)}e=e.sibling}}var pu=8192;function ao(t,e,a){if(t.subtreeFlags&pu)for(t=t.child;t!==null;)eC(t,e,a),t=t.sibling}function eC(t,e,a){switch(t.tag){case 26:ao(t,e,a),t.flags&pu&&t.memoizedState!==null&&UD(a,ln,t.memoizedState,t.memoizedProps);break;case 5:ao(t,e,a);break;case 3:case 4:var n=ln;ln=Jf(t.stateNode.containerInfo),ao(t,e,a),ln=n;break;case 22:t.memoizedState===null&&(n=t.alternate,n!==null&&n.memoizedState!==null?(n=pu,pu=16777216,ao(t,e,a),pu=n):ao(t,e,a));break;default:ao(t,e,a)}}function tC(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function ou(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];At=n,nC(n,t)}tC(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)aC(t),t=t.sibling}function aC(t){switch(t.tag){case 0:case 11:case 15:ou(t),t.flags&2048&&oi(9,t,t.return);break;case 3:ou(t);break;case 12:ou(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Sf(t)):ou(t);break;default:ou(t)}}function Sf(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];At=n,nC(n,t)}tC(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:oi(8,e,e.return),Sf(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,Sf(e));break;default:Sf(e)}t=t.sibling}}function nC(t,e){for(;At!==null;){var a=At;switch(a.tag){case 0:case 11:case 15:oi(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Xu(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,At=n;else e:for(a=t;At!==null;){n=At;var r=n.sibling,i=n.return;if(W_(n),n===a){At=null;break e}if(r!==null){r.return=i,At=r;break e}At=i}}}var aD={getCacheForType:function(t){var e=qt(dt),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return qt(dt).controller.signal}},nD=typeof WeakMap=="function"?WeakMap:Map,Te=0,Ve=null,ge=null,ye=0,ke=0,va=null,Wr=!1,Fo=!1,nv=!1,or=0,at=0,li=0,Ji=0,rv=0,ba=0,Ro=0,Cu=null,ca=null,ny=!1,ph=0,rC=0,jf=1/0,Kf=null,ei=null,xt=0,ti=null,Do=null,ar=0,ry=0,iy=null,iC=null,Lu=0,sy=null;function Ca(){return(Te&2)!==0&&ye!==0?ye&-ye:se.T!==null?sv():pS()}function sC(){if(ba===0)if((ye&536870912)===0||be){var t=Yd;Yd<<=1,(Yd&3932160)===0&&(Yd=262144),ba=t}else ba=536870912;return t=Ta.current,t!==null&&(t.flags|=32),ba}function da(t,e,a){(t===Ve&&(ke===2||ke===9)||t.cancelPendingCommit!==null)&&(Po(t,0),Xr(t,ye,ba,!1)),ju(t,a),((Te&2)===0||t!==Ve)&&(t===Ve&&((Te&2)===0&&(Ji|=a),at===4&&Xr(t,ye,ba,!1)),An(t))}function oC(t,e,a){if((Te&6)!==0)throw Error(U(327));var n=!a&&(e&127)===0&&(e&t.expiredLanes)===0||Gu(t,e),r=n?sD(t,e):gg(t,e,!0),i=n;do{if(r===0){Fo&&!n&&Xr(t,e,0,!1);break}else{if(a=t.current.alternate,i&&!rD(a)){r=gg(t,e,!1),i=!1;continue}if(r===2){if(i=e,t.errorRecoveryDisabledLanes&i)var s=0;else s=t.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){e=s;e:{var l=t;r=Cu;var u=l.current.memoizedState.isDehydrated;if(u&&(Po(l,s).flags|=256),s=gg(l,s,!1),s!==2){if(nv&&!u){l.errorRecoveryDisabledLanes|=i,Ji|=i,r=4;break e}i=ca,ca=r,i!==null&&(ca===null?ca=i:ca.push.apply(ca,i))}r=s}if(i=!1,r!==2)continue}}if(r===1){Po(t,0),Xr(t,e,0,!0);break}e:{switch(n=t,i=r,i){case 0:case 1:throw Error(U(345));case 4:if((e&4194048)!==e)break;case 6:Xr(n,e,ba,!Wr);break e;case 2:ca=null;break;case 3:case 5:break;default:throw Error(U(329))}if((e&62914560)===e&&(r=ph+300-wa(),10<r)){if(Xr(n,e,ba,!Wr),nh(n,0,!0)!==0)break e;ar=e,n.timeoutHandle=TC(Cw.bind(null,n,a,ca,Kf,ny,e,ba,Ji,Ro,Wr,i,"Throttled",-0,0),r);break e}Cw(n,a,ca,Kf,ny,e,ba,Ji,Ro,Wr,i,null,-0,0)}}break}while(!0);An(t)}function Cw(t,e,a,n,r,i,s,l,u,c,f,p,m,g){if(t.timeoutHandle=-1,p=e.subtreeFlags,p&8192||(p&16785408)===16785408){p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Jn},eC(e,i,p);var A=(i&62914560)===i?ph-wa():(i&4194048)===i?rC-wa():0;if(A=FD(p,A),A!==null){ar=i,t.cancelPendingCommit=A(Tw.bind(null,t,e,i,a,n,r,s,l,u,f,p,null,m,g)),Xr(t,i,s,!c);return}}Tw(t,e,i,a,n,r,s,l,u)}function rD(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var r=a[n],i=r.getSnapshot;r=r.value;try{if(!La(i(),r))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Xr(t,e,a,n){e&=~rv,e&=~Ji,t.suspendedLanes|=e,t.pingedLanes&=~e,n&&(t.warmLanes|=e),n=t.expirationTimes;for(var r=e;0<r;){var i=31-_a(r),s=1<<i;n[i]=-1,r&=~s}a!==0&&dS(t,a,e)}function mh(){return(Te&6)===0?(Zu(0,!1),!1):!0}function iv(){if(ge!==null){if(ke===0)var t=ge.return;else t=ge,$n=ls=null,Gy(t),wo=null,Nu=0,t=ge;for(;t!==null;)F_(t.alternate,t),t=t.return;ge=null}}function Po(t,e){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,wD(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ar=0,iv(),Ve=t,ge=a=er(t.current,null),ye=e,ke=0,va=null,Wr=!1,Fo=Gu(t,e),nv=!1,Ro=ba=rv=Ji=li=at=0,ca=Cu=null,ny=!1,(e&8)!==0&&(e|=e&32);var n=t.entangledLanes;if(n!==0)for(t=t.entanglements,n&=e;0<n;){var r=31-_a(n),i=1<<r;e|=t[r],n&=~i}return or=e,oh(),a}function lC(t,e){ce=null,se.H=Ou,e===Uo||e===uh?(e=nw(),ke=3):e===Vy?(e=nw(),ke=4):ke=e===$y?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,va=e,ge===null&&(at=1,qf(t,Ga(e,t.current)))}function uC(){var t=Ta.current;return t===null?!0:(ye&4194048)===ye?Ka===null:(ye&62914560)===ye||(ye&536870912)!==0?t===Ka:!1}function cC(){var t=se.H;return se.H=Ou,t===null?Ou:t}function dC(){var t=se.A;return se.A=aD,t}function Wf(){at=4,Wr||(ye&4194048)!==ye&&Ta.current!==null||(Fo=!0),(li&134217727)===0&&(Ji&134217727)===0||Ve===null||Xr(Ve,ye,ba,!1)}function gg(t,e,a){var n=Te;Te|=2;var r=cC(),i=dC();(Ve!==t||ye!==e)&&(Kf=null,Po(t,e)),e=!1;var s=at;e:do try{if(ke!==0&&ge!==null){var l=ge,u=va;switch(ke){case 8:iv(),s=6;break e;case 3:case 2:case 9:case 6:Ta.current===null&&(e=!0);var c=ke;if(ke=0,va=null,yo(t,l,u,c),a&&Fo){s=0;break e}break;default:c=ke,ke=0,va=null,yo(t,l,u,c)}}iD(),s=at;break}catch(f){lC(t,f)}while(!0);return e&&t.shellSuspendCounter++,$n=ls=null,Te=n,se.H=r,se.A=i,ge===null&&(Ve=null,ye=0,oh()),s}function iD(){for(;ge!==null;)fC(ge)}function sD(t,e){var a=Te;Te|=2;var n=cC(),r=dC();Ve!==t||ye!==e?(Kf=null,jf=wa()+500,Po(t,e)):Fo=Gu(t,e);e:do try{if(ke!==0&&ge!==null){e=ge;var i=va;t:switch(ke){case 1:ke=0,va=null,yo(t,e,i,1);break;case 2:case 9:if(aw(i)){ke=0,va=null,Lw(e);break}e=function(){ke!==2&&ke!==9||Ve!==t||(ke=7),An(t)},i.then(e,e);break e;case 3:ke=7;break e;case 4:ke=5;break e;case 7:aw(i)?(ke=0,va=null,Lw(e)):(ke=0,va=null,yo(t,e,i,7));break;case 5:var s=null;switch(ge.tag){case 26:s=ge.memoizedState;case 5:case 27:var l=ge;if(s?DC(s):l.stateNode.complete){ke=0,va=null;var u=l.sibling;if(u!==null)ge=u;else{var c=l.return;c!==null?(ge=c,gh(c)):ge=null}break t}}ke=0,va=null,yo(t,e,i,5);break;case 6:ke=0,va=null,yo(t,e,i,6);break;case 8:iv(),at=6;break e;default:throw Error(U(462))}}oD();break}catch(f){lC(t,f)}while(!0);return $n=ls=null,se.H=n,se.A=r,Te=a,ge!==null?0:(Ve=null,ye=0,oh(),at)}function oD(){for(;ge!==null&&!k2();)fC(ge)}function fC(t){var e=U_(t.alternate,t,or);t.memoizedProps=t.pendingProps,e===null?gh(t):ge=e}function Lw(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=Iw(a,e,e.pendingProps,e.type,void 0,ye);break;case 11:e=Iw(a,e,e.pendingProps,e.type.render,e.ref,ye);break;case 5:Gy(e);default:F_(a,e),e=ge=FS(e,or),e=U_(a,e,or)}t.memoizedProps=t.pendingProps,e===null?gh(t):ge=e}function yo(t,e,a,n){$n=ls=null,Gy(e),wo=null,Nu=0;var r=e.return;try{if(QR(t,r,e,a,ye)){at=1,qf(t,Ga(a,t.current)),ge=null;return}}catch(i){if(r!==null)throw ge=r,i;at=1,qf(t,Ga(a,t.current)),ge=null;return}e.flags&32768?(be||n===1?t=!0:Fo||(ye&536870912)!==0?t=!1:(Wr=t=!0,(n===2||n===9||n===3||n===6)&&(n=Ta.current,n!==null&&n.tag===13&&(n.flags|=16384))),hC(e,t)):gh(e)}function gh(t){var e=t;do{if((e.flags&32768)!==0){hC(e,Wr);return}t=e.return;var a=JR(e.alternate,e,or);if(a!==null){ge=a;return}if(e=e.sibling,e!==null){ge=e;return}ge=e=t}while(e!==null);at===0&&(at=5)}function hC(t,e){do{var a=$R(t.alternate,t);if(a!==null){a.flags&=32767,ge=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){ge=t;return}ge=t=a}while(t!==null);at=6,ge=null}function Tw(t,e,a,n,r,i,s,l,u){t.cancelPendingCommit=null;do yh();while(xt!==0);if((Te&6)!==0)throw Error(U(327));if(e!==null){if(e===t.current)throw Error(U(177));if(i=e.lanes|e.childLanes,i|=ky,F2(t,a,i,s,l,u),t===Ve&&(ge=Ve=null,ye=0),Do=e,ti=t,ar=a,ry=i,iy=r,iC=n,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,dD(Rf,function(){return vC(),null})):(t.callbackNode=null,t.callbackPriority=0),n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=se.T,se.T=null,r=Ee.p,Ee.p=2,s=Te,Te|=4;try{eD(t,e,a)}finally{Te=s,Ee.p=r,se.T=n}}xt=1,pC(),mC(),gC()}}function pC(){if(xt===1){xt=0;var t=ti,e=Do,a=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||a){a=se.T,se.T=null;var n=Ee.p;Ee.p=2;var r=Te;Te|=4;try{Z_(e,t);var i=cy,s=DS(t.containerInfo),l=i.focusedElem,u=i.selectionRange;if(s!==l&&l&&l.ownerDocument&&RS(l.ownerDocument.documentElement,l)){if(u!==null&&Ay(l)){var c=u.start,f=u.end;if(f===void 0&&(f=c),"selectionStart"in l)l.selectionStart=c,l.selectionEnd=Math.min(f,l.value.length);else{var p=l.ownerDocument||document,m=p&&p.defaultView||window;if(m.getSelection){var g=m.getSelection(),A=l.textContent.length,k=Math.min(u.start,A),T=u.end===void 0?k:Math.min(u.end,A);!g.extend&&k>T&&(s=T,T=k,k=s);var b=Qb(l,k),v=Qb(l,T);if(b&&v&&(g.rangeCount!==1||g.anchorNode!==b.node||g.anchorOffset!==b.offset||g.focusNode!==v.node||g.focusOffset!==v.offset)){var S=p.createRange();S.setStart(b.node,b.offset),g.removeAllRanges(),k>T?(g.addRange(S),g.extend(v.node,v.offset)):(S.setEnd(v.node,v.offset),g.addRange(S))}}}}for(p=[],g=l;g=g.parentNode;)g.nodeType===1&&p.push({element:g,left:g.scrollLeft,top:g.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<p.length;l++){var L=p[l];L.element.scrollLeft=L.left,L.element.scrollTop=L.top}}th=!!uy,cy=uy=null}finally{Te=r,Ee.p=n,se.T=a}}t.current=e,xt=2}}function mC(){if(xt===2){xt=0;var t=ti,e=Do,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=se.T,se.T=null;var n=Ee.p;Ee.p=2;var r=Te;Te|=4;try{K_(t,e.alternate,e)}finally{Te=r,Ee.p=n,se.T=a}}xt=3}}function gC(){if(xt===4||xt===3){xt=0,R2();var t=ti,e=Do,a=ar,n=iC;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?xt=5:(xt=0,Do=ti=null,yC(t,t.pendingLanes));var r=t.pendingLanes;if(r===0&&(ei=null),wy(a),e=e.stateNode,Sa&&typeof Sa.onCommitFiberRoot=="function")try{Sa.onCommitFiberRoot(Hu,e,void 0,(e.current.flags&128)===128)}catch{}if(n!==null){e=se.T,r=Ee.p,Ee.p=2,se.T=null;try{for(var i=t.onRecoverableError,s=0;s<n.length;s++){var l=n[s];i(l.value,{componentStack:l.stack})}}finally{se.T=e,Ee.p=r}}(ar&3)!==0&&yh(),An(t),r=t.pendingLanes,(a&261930)!==0&&(r&42)!==0?t===sy?Lu++:(Lu=0,sy=t):Lu=0,Zu(0,!1)}}function yC(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Xu(e)))}function yh(){return pC(),mC(),gC(),vC()}function vC(){if(xt!==5)return!1;var t=ti,e=ry;ry=0;var a=wy(ar),n=se.T,r=Ee.p;try{Ee.p=32>a?32:a,se.T=null,a=iy,iy=null;var i=ti,s=ar;if(xt=0,Do=ti=null,ar=0,(Te&6)!==0)throw Error(U(331));var l=Te;if(Te|=4,aC(i.current),$_(i,i.current,s,a),Te=l,Zu(0,!1),Sa&&typeof Sa.onPostCommitFiberRoot=="function")try{Sa.onPostCommitFiberRoot(Hu,i)}catch{}return!0}finally{Ee.p=r,se.T=n,yC(t,e)}}function Ew(t,e,a){e=Ga(a,e),e=$g(t.stateNode,e,2),t=$r(t,e,2),t!==null&&(ju(t,2),An(t))}function Re(t,e,a){if(t.tag===3)Ew(t,t,a);else for(;e!==null;){if(e.tag===3){Ew(e,t,a);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(ei===null||!ei.has(n))){t=Ga(a,t),a=P_(2),n=$r(e,a,2),n!==null&&(N_(a,n,e,t),ju(n,2),An(n));break}}e=e.return}}function yg(t,e,a){var n=t.pingCache;if(n===null){n=t.pingCache=new nD;var r=new Set;n.set(e,r)}else r=n.get(e),r===void 0&&(r=new Set,n.set(e,r));r.has(a)||(nv=!0,r.add(a),t=lD.bind(null,t,e,a),e.then(t,t))}function lD(t,e,a){var n=t.pingCache;n!==null&&n.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ve===t&&(ye&a)===a&&(at===4||at===3&&(ye&62914560)===ye&&300>wa()-ph?(Te&2)===0&&Po(t,0):rv|=a,Ro===ye&&(Ro=0)),An(t)}function IC(t,e){e===0&&(e=cS()),t=os(t,e),t!==null&&(ju(t,e),An(t))}function uD(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),IC(t,a)}function cD(t,e){var a=0;switch(t.tag){case 31:case 13:var n=t.stateNode,r=t.memoizedState;r!==null&&(a=r.retryLane);break;case 19:n=t.stateNode;break;case 22:n=t.stateNode._retryCache;break;default:throw Error(U(314))}n!==null&&n.delete(e),IC(t,a)}function dD(t,e){return xy(t,e)}var Xf=null,ro=null,oy=!1,Qf=!1,vg=!1,Qr=0;function An(t){t!==ro&&t.next===null&&(ro===null?Xf=ro=t:ro=ro.next=t),Qf=!0,oy||(oy=!0,hD())}function Zu(t,e){if(!vg&&Qf){vg=!0;do for(var a=!1,n=Xf;n!==null;){if(!e)if(t!==0){var r=n.pendingLanes;if(r===0)var i=0;else{var s=n.suspendedLanes,l=n.pingedLanes;i=(1<<31-_a(42|t)+1)-1,i&=r&~(s&~l),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,Aw(n,i))}else i=ye,i=nh(n,n===Ve?i:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(i&3)===0||Gu(n,i)||(a=!0,Aw(n,i));n=n.next}while(a);vg=!1}}function fD(){xC()}function xC(){Qf=oy=!1;var t=0;Qr!==0&&bD()&&(t=Qr);for(var e=wa(),a=null,n=Xf;n!==null;){var r=n.next,i=bC(n,e);i===0?(n.next=null,a===null?Xf=r:a.next=r,r===null&&(ro=a)):(a=n,(t!==0||(i&3)!==0)&&(Qf=!0)),n=r}xt!==0&&xt!==5||Zu(t,!1),Qr!==0&&(Qr=0)}function bC(t,e){for(var a=t.suspendedLanes,n=t.pingedLanes,r=t.expirationTimes,i=t.pendingLanes&-62914561;0<i;){var s=31-_a(i),l=1<<s,u=r[s];u===-1?((l&a)===0||(l&n)!==0)&&(r[s]=U2(l,e)):u<=e&&(t.expiredLanes|=l),i&=~l}if(e=Ve,a=ye,a=nh(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n=t.callbackNode,a===0||t===e&&(ke===2||ke===9)||t.cancelPendingCommit!==null)return n!==null&&n!==null&&Wm(n),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Gu(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(n!==null&&Wm(n),wy(a)){case 2:case 8:a=lS;break;case 32:a=Rf;break;case 268435456:a=uS;break;default:a=Rf}return n=wC.bind(null,t),a=xy(a,n),t.callbackPriority=e,t.callbackNode=a,e}return n!==null&&n!==null&&Wm(n),t.callbackPriority=2,t.callbackNode=null,2}function wC(t,e){if(xt!==0&&xt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(yh()&&t.callbackNode!==a)return null;var n=ye;return n=nh(t,t===Ve?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n===0?null:(oC(t,n,e),bC(t,wa()),t.callbackNode!=null&&t.callbackNode===a?wC.bind(null,t):null)}function Aw(t,e){if(yh())return null;oC(t,e,!0)}function hD(){SD(function(){(Te&6)!==0?xy(oS,fD):xC()})}function sv(){if(Qr===0){var t=Eo;t===0&&(t=Qd,Qd<<=1,(Qd&261888)===0&&(Qd=256)),Qr=t}return Qr}function kw(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:pf(""+t)}function Rw(t,e){var a=e.ownerDocument.createElement("input");return a.name=e.name,a.value=e.value,t.id&&a.setAttribute("form",t.id),e.parentNode.insertBefore(a,e),t=new FormData(t),a.parentNode.removeChild(a),t}function pD(t,e,a,n,r){if(e==="submit"&&a&&a.stateNode===r){var i=kw((r[fa]||null).action),s=n.submitter;s&&(e=(e=s[fa]||null)?kw(e.formAction):s.getAttribute("formAction"),e!==null&&(i=e,s=null));var l=new rh("action","action",null,n,r);t.push({event:l,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Qr!==0){var u=s?Rw(r,s):new FormData(r);Zg(a,{pending:!0,data:u,method:r.method,action:i},null,u)}}else typeof i=="function"&&(l.preventDefault(),u=s?Rw(r,s):new FormData(r),Zg(a,{pending:!0,data:u,method:r.method,action:i},i,u))},currentTarget:r}]})}}for(lf=0;lf<Ug.length;lf++)uf=Ug[lf],Dw=uf.toLowerCase(),Pw=uf[0].toUpperCase()+uf.slice(1),un(Dw,"on"+Pw);var uf,Dw,Pw,lf;un(NS,"onAnimationEnd");un(MS,"onAnimationIteration");un(OS,"onAnimationStart");un("dblclick","onDoubleClick");un("focusin","onFocus");un("focusout","onBlur");un(DR,"onTransitionRun");un(PR,"onTransitionStart");un(NR,"onTransitionCancel");un(VS,"onTransitionEnd");Lo("onMouseEnter",["mouseout","mouseover"]);Lo("onMouseLeave",["mouseout","mouseover"]);Lo("onPointerEnter",["pointerout","pointerover"]);Lo("onPointerLeave",["pointerout","pointerover"]);rs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));rs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));rs("onBeforeInput",["compositionend","keypress","textInput","paste"]);rs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));rs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));rs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Vu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),mD=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Vu));function SC(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var n=t[a],r=n.event;n=n.listeners;e:{var i=void 0;if(e)for(var s=n.length-1;0<=s;s--){var l=n[s],u=l.instance,c=l.currentTarget;if(l=l.listener,u!==i&&r.isPropagationStopped())break e;i=l,r.currentTarget=c;try{i(r)}catch(f){Pf(f)}r.currentTarget=null,i=u}else for(s=0;s<n.length;s++){if(l=n[s],u=l.instance,c=l.currentTarget,l=l.listener,u!==i&&r.isPropagationStopped())break e;i=l,r.currentTarget=c;try{i(r)}catch(f){Pf(f)}r.currentTarget=null,i=u}}}}function me(t,e){var a=e[Rg];a===void 0&&(a=e[Rg]=new Set);var n=t+"__bubble";a.has(n)||(_C(e,t,2,!1),a.add(n))}function Ig(t,e,a){var n=0;e&&(n|=4),_C(a,t,n,e)}var cf="_reactListening"+Math.random().toString(36).slice(2);function ov(t){if(!t[cf]){t[cf]=!0,mS.forEach(function(a){a!=="selectionchange"&&(mD.has(a)||Ig(a,!1,t),Ig(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[cf]||(e[cf]=!0,Ig("selectionchange",!1,e))}}function _C(t,e,a,n){switch(VC(e)){case 2:var r=HD;break;case 8:r=GD;break;default:r=dv}a=r.bind(null,e,a,t),r=void 0,!Og||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),n?r!==void 0?t.addEventListener(e,a,{capture:!0,passive:r}):t.addEventListener(e,a,!0):r!==void 0?t.addEventListener(e,a,{passive:r}):t.addEventListener(e,a,!1)}function xg(t,e,a,n,r){var i=n;if((e&1)===0&&(e&2)===0&&n!==null)e:for(;;){if(n===null)return;var s=n.tag;if(s===3||s===4){var l=n.stateNode.containerInfo;if(l===r)break;if(s===4)for(s=n.return;s!==null;){var u=s.tag;if((u===3||u===4)&&s.stateNode.containerInfo===r)return;s=s.return}for(;l!==null;){if(s=oo(l),s===null)return;if(u=s.tag,u===5||u===6||u===26||u===27){n=i=s;continue e}l=l.parentNode}}n=n.return}SS(function(){var c=i,f=Cy(a),p=[];e:{var m=BS.get(t);if(m!==void 0){var g=rh,A=t;switch(t){case"keypress":if(gf(a)===0)break e;case"keydown":case"keyup":g=cR;break;case"focusin":A="focus",g=Jm;break;case"focusout":A="blur",g=Jm;break;case"beforeblur":case"afterblur":g=Jm;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=Fb;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=J2;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=hR;break;case NS:case MS:case OS:g=tR;break;case VS:g=mR;break;case"scroll":case"scrollend":g=Y2;break;case"wheel":g=yR;break;case"copy":case"cut":case"paste":g=nR;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=qb;break;case"toggle":case"beforetoggle":g=IR}var k=(e&4)!==0,T=!k&&(t==="scroll"||t==="scrollend"),b=k?m!==null?m+"Capture":null:m;k=[];for(var v=c,S;v!==null;){var L=v;if(S=L.stateNode,L=L.tag,L!==5&&L!==26&&L!==27||S===null||b===null||(L=Au(v,b),L!=null&&k.push(Bu(v,L,S))),T)break;v=v.return}0<k.length&&(m=new g(m,A,null,a,f),p.push({event:m,listeners:k}))}}if((e&7)===0){e:{if(m=t==="mouseover"||t==="pointerover",g=t==="mouseout"||t==="pointerout",m&&a!==Mg&&(A=a.relatedTarget||a.fromElement)&&(oo(A)||A[Oo]))break e;if((g||m)&&(m=f.window===f?f:(m=f.ownerDocument)?m.defaultView||m.parentWindow:window,g?(A=a.relatedTarget||a.toElement,g=c,A=A?oo(A):null,A!==null&&(T=qu(A),k=A.tag,A!==T||k!==5&&k!==27&&k!==6)&&(A=null)):(g=null,A=c),g!==A)){if(k=Fb,L="onMouseLeave",b="onMouseEnter",v="mouse",(t==="pointerout"||t==="pointerover")&&(k=qb,L="onPointerLeave",b="onPointerEnter",v="pointer"),T=g==null?m:fu(g),S=A==null?m:fu(A),m=new k(L,v+"leave",g,a,f),m.target=T,m.relatedTarget=S,L=null,oo(f)===c&&(k=new k(b,v+"enter",A,a,f),k.target=S,k.relatedTarget=T,L=k),T=L,g&&A)t:{for(k=gD,b=g,v=A,S=0,L=b;L;L=k(L))S++;L=0;for(var M=v;M;M=k(M))L++;for(;0<S-L;)b=k(b),S--;for(;0<L-S;)v=k(v),L--;for(;S--;){if(b===v||v!==null&&b===v.alternate){k=b;break t}b=k(b),v=k(v)}k=null}else k=null;g!==null&&Nw(p,m,g,k,!1),A!==null&&T!==null&&Nw(p,T,A,k,!0)}}e:{if(m=c?fu(c):window,g=m.nodeName&&m.nodeName.toLowerCase(),g==="select"||g==="input"&&m.type==="file")var z=Kb;else if(jb(m))if(AS)z=AR;else{z=TR;var x=LR}else g=m.nodeName,!g||g.toLowerCase()!=="input"||m.type!=="checkbox"&&m.type!=="radio"?c&&_y(c.elementType)&&(z=Kb):z=ER;if(z&&(z=z(t,c))){ES(p,z,a,f);break e}x&&x(t,m,c),t==="focusout"&&c&&m.type==="number"&&c.memoizedProps.value!=null&&Ng(m,"number",m.value)}switch(x=c?fu(c):window,t){case"focusin":(jb(x)||x.contentEditable==="true")&&(co=x,Vg=c,yu=null);break;case"focusout":yu=Vg=co=null;break;case"mousedown":Bg=!0;break;case"contextmenu":case"mouseup":case"dragend":Bg=!1,Yb(p,a,f);break;case"selectionchange":if(RR)break;case"keydown":case"keyup":Yb(p,a,f)}var y;if(Ey)e:{switch(t){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else uo?LS(t,a)&&(w="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(w="onCompositionStart");w&&(CS&&a.locale!=="ko"&&(uo||w!=="onCompositionStart"?w==="onCompositionEnd"&&uo&&(y=_S()):(Kr=f,Ly="value"in Kr?Kr.value:Kr.textContent,uo=!0)),x=Yf(c,w),0<x.length&&(w=new zb(w,t,null,a,f),p.push({event:w,listeners:x}),y?w.data=y:(y=TS(a),y!==null&&(w.data=y)))),(y=bR?wR(t,a):SR(t,a))&&(w=Yf(c,"onBeforeInput"),0<w.length&&(x=new zb("onBeforeInput","beforeinput",null,a,f),p.push({event:x,listeners:w}),x.data=y)),pD(p,t,c,a,f)}SC(p,e)})}function Bu(t,e,a){return{instance:t,listener:e,currentTarget:a}}function Yf(t,e){for(var a=e+"Capture",n=[];t!==null;){var r=t,i=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||i===null||(r=Au(t,a),r!=null&&n.unshift(Bu(t,r,i)),r=Au(t,e),r!=null&&n.push(Bu(t,r,i))),t.tag===3)return n;t=t.return}return[]}function gD(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Nw(t,e,a,n,r){for(var i=e._reactName,s=[];a!==null&&a!==n;){var l=a,u=l.alternate,c=l.stateNode;if(l=l.tag,u!==null&&u===n)break;l!==5&&l!==26&&l!==27||c===null||(u=c,r?(c=Au(a,i),c!=null&&s.unshift(Bu(a,c,u))):r||(c=Au(a,i),c!=null&&s.push(Bu(a,c,u)))),a=a.return}s.length!==0&&t.push({event:e,listeners:s})}var yD=/\r\n?/g,vD=/\u0000|\uFFFD/g;function Mw(t){return(typeof t=="string"?t:""+t).replace(yD,`
`).replace(vD,"")}function CC(t,e){return e=Mw(e),Mw(t)===e}function Pe(t,e,a,n,r,i){switch(a){case"children":typeof n=="string"?e==="body"||e==="textarea"&&n===""||To(t,n):(typeof n=="number"||typeof n=="bigint")&&e!=="body"&&To(t,""+n);break;case"className":Jd(t,"class",n);break;case"tabIndex":Jd(t,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Jd(t,a,n);break;case"style":wS(t,n,i);break;case"data":if(e!=="object"){Jd(t,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=pf(""+n),t.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(e!=="input"&&Pe(t,e,"name",r.name,r,null),Pe(t,e,"formEncType",r.formEncType,r,null),Pe(t,e,"formMethod",r.formMethod,r,null),Pe(t,e,"formTarget",r.formTarget,r,null)):(Pe(t,e,"encType",r.encType,r,null),Pe(t,e,"method",r.method,r,null),Pe(t,e,"target",r.target,r,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=pf(""+n),t.setAttribute(a,n);break;case"onClick":n!=null&&(t.onclick=Jn);break;case"onScroll":n!=null&&me("scroll",t);break;case"onScrollEnd":n!=null&&me("scrollend",t);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(U(61));if(a=n.__html,a!=null){if(r.children!=null)throw Error(U(60));t.innerHTML=a}}break;case"multiple":t.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":t.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){t.removeAttribute("xlink:href");break}a=pf(""+n),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""+n):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":n===!0?t.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?t.setAttribute(a,n):t.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?t.removeAttribute(a):t.setAttribute(a,n);break;case"popover":me("beforetoggle",t),me("toggle",t),hf(t,"popover",n);break;case"xlinkActuate":Gn(t,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Gn(t,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Gn(t,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Gn(t,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Gn(t,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Gn(t,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Gn(t,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Gn(t,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Gn(t,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":hf(t,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=X2.get(a)||a,hf(t,a,n))}}function ly(t,e,a,n,r,i){switch(a){case"style":wS(t,n,i);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(U(61));if(a=n.__html,a!=null){if(r.children!=null)throw Error(U(60));t.innerHTML=a}}break;case"children":typeof n=="string"?To(t,n):(typeof n=="number"||typeof n=="bigint")&&To(t,""+n);break;case"onScroll":n!=null&&me("scroll",t);break;case"onScrollEnd":n!=null&&me("scrollend",t);break;case"onClick":n!=null&&(t.onclick=Jn);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!gS.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(r=a.endsWith("Capture"),e=a.slice(2,r?a.length-7:void 0),i=t[fa]||null,i=i!=null?i[a]:null,typeof i=="function"&&t.removeEventListener(e,i,r),typeof n=="function")){typeof i!="function"&&i!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(e,n,r);break e}a in t?t[a]=n:n===!0?t.setAttribute(a,""):hf(t,a,n)}}}function Ht(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":me("error",t),me("load",t);var n=!1,r=!1,i;for(i in a)if(a.hasOwnProperty(i)){var s=a[i];if(s!=null)switch(i){case"src":n=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(U(137,e));default:Pe(t,e,i,s,a,null)}}r&&Pe(t,e,"srcSet",a.srcSet,a,null),n&&Pe(t,e,"src",a.src,a,null);return;case"input":me("invalid",t);var l=i=s=r=null,u=null,c=null;for(n in a)if(a.hasOwnProperty(n)){var f=a[n];if(f!=null)switch(n){case"name":r=f;break;case"type":s=f;break;case"checked":u=f;break;case"defaultChecked":c=f;break;case"value":i=f;break;case"defaultValue":l=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(U(137,e));break;default:Pe(t,e,n,f,a,null)}}IS(t,i,l,u,c,s,r,!1);return;case"select":me("invalid",t),n=s=i=null;for(r in a)if(a.hasOwnProperty(r)&&(l=a[r],l!=null))switch(r){case"value":i=l;break;case"defaultValue":s=l;break;case"multiple":n=l;default:Pe(t,e,r,l,a,null)}e=i,a=s,t.multiple=!!n,e!=null?Io(t,!!n,e,!1):a!=null&&Io(t,!!n,a,!0);return;case"textarea":me("invalid",t),i=r=n=null;for(s in a)if(a.hasOwnProperty(s)&&(l=a[s],l!=null))switch(s){case"value":n=l;break;case"defaultValue":r=l;break;case"children":i=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(U(91));break;default:Pe(t,e,s,l,a,null)}bS(t,n,r,i);return;case"option":for(u in a)a.hasOwnProperty(u)&&(n=a[u],n!=null)&&(u==="selected"?t.selected=n&&typeof n!="function"&&typeof n!="symbol":Pe(t,e,u,n,a,null));return;case"dialog":me("beforetoggle",t),me("toggle",t),me("cancel",t),me("close",t);break;case"iframe":case"object":me("load",t);break;case"video":case"audio":for(n=0;n<Vu.length;n++)me(Vu[n],t);break;case"image":me("error",t),me("load",t);break;case"details":me("toggle",t);break;case"embed":case"source":case"link":me("error",t),me("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in a)if(a.hasOwnProperty(c)&&(n=a[c],n!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(U(137,e));default:Pe(t,e,c,n,a,null)}return;default:if(_y(e)){for(f in a)a.hasOwnProperty(f)&&(n=a[f],n!==void 0&&ly(t,e,f,n,a,void 0));return}}for(l in a)a.hasOwnProperty(l)&&(n=a[l],n!=null&&Pe(t,e,l,n,a,null))}function ID(t,e,a,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,i=null,s=null,l=null,u=null,c=null,f=null;for(g in a){var p=a[g];if(a.hasOwnProperty(g)&&p!=null)switch(g){case"checked":break;case"value":break;case"defaultValue":u=p;default:n.hasOwnProperty(g)||Pe(t,e,g,null,n,p)}}for(var m in n){var g=n[m];if(p=a[m],n.hasOwnProperty(m)&&(g!=null||p!=null))switch(m){case"type":i=g;break;case"name":r=g;break;case"checked":c=g;break;case"defaultChecked":f=g;break;case"value":s=g;break;case"defaultValue":l=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(U(137,e));break;default:g!==p&&Pe(t,e,m,g,n,p)}}Pg(t,s,l,u,c,f,i,r);return;case"select":g=s=l=m=null;for(i in a)if(u=a[i],a.hasOwnProperty(i)&&u!=null)switch(i){case"value":break;case"multiple":g=u;default:n.hasOwnProperty(i)||Pe(t,e,i,null,n,u)}for(r in n)if(i=n[r],u=a[r],n.hasOwnProperty(r)&&(i!=null||u!=null))switch(r){case"value":m=i;break;case"defaultValue":l=i;break;case"multiple":s=i;default:i!==u&&Pe(t,e,r,i,n,u)}e=l,a=s,n=g,m!=null?Io(t,!!a,m,!1):!!n!=!!a&&(e!=null?Io(t,!!a,e,!0):Io(t,!!a,a?[]:"",!1));return;case"textarea":g=m=null;for(l in a)if(r=a[l],a.hasOwnProperty(l)&&r!=null&&!n.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:Pe(t,e,l,null,n,r)}for(s in n)if(r=n[s],i=a[s],n.hasOwnProperty(s)&&(r!=null||i!=null))switch(s){case"value":m=r;break;case"defaultValue":g=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(U(91));break;default:r!==i&&Pe(t,e,s,r,n,i)}xS(t,m,g);return;case"option":for(var A in a)m=a[A],a.hasOwnProperty(A)&&m!=null&&!n.hasOwnProperty(A)&&(A==="selected"?t.selected=!1:Pe(t,e,A,null,n,m));for(u in n)m=n[u],g=a[u],n.hasOwnProperty(u)&&m!==g&&(m!=null||g!=null)&&(u==="selected"?t.selected=m&&typeof m!="function"&&typeof m!="symbol":Pe(t,e,u,m,n,g));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var k in a)m=a[k],a.hasOwnProperty(k)&&m!=null&&!n.hasOwnProperty(k)&&Pe(t,e,k,null,n,m);for(c in n)if(m=n[c],g=a[c],n.hasOwnProperty(c)&&m!==g&&(m!=null||g!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(U(137,e));break;default:Pe(t,e,c,m,n,g)}return;default:if(_y(e)){for(var T in a)m=a[T],a.hasOwnProperty(T)&&m!==void 0&&!n.hasOwnProperty(T)&&ly(t,e,T,void 0,n,m);for(f in n)m=n[f],g=a[f],!n.hasOwnProperty(f)||m===g||m===void 0&&g===void 0||ly(t,e,f,m,n,g);return}}for(var b in a)m=a[b],a.hasOwnProperty(b)&&m!=null&&!n.hasOwnProperty(b)&&Pe(t,e,b,null,n,m);for(p in n)m=n[p],g=a[p],!n.hasOwnProperty(p)||m===g||m==null&&g==null||Pe(t,e,p,m,n,g)}function Ow(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function xD(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var r=a[n],i=r.transferSize,s=r.initiatorType,l=r.duration;if(i&&l&&Ow(s)){for(s=0,l=r.responseEnd,n+=1;n<a.length;n++){var u=a[n],c=u.startTime;if(c>l)break;var f=u.transferSize,p=u.initiatorType;f&&Ow(p)&&(u=u.responseEnd,s+=f*(u<l?1:(l-c)/(u-c)))}if(--n,e+=8*(i+s)/(r.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var uy=null,cy=null;function Zf(t){return t.nodeType===9?t:t.ownerDocument}function Vw(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function LC(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function dy(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var bg=null;function bD(){var t=window.event;return t&&t.type==="popstate"?t===bg?!1:(bg=t,!0):(bg=null,!1)}var TC=typeof setTimeout=="function"?setTimeout:void 0,wD=typeof clearTimeout=="function"?clearTimeout:void 0,Bw=typeof Promise=="function"?Promise:void 0,SD=typeof queueMicrotask=="function"?queueMicrotask:typeof Bw<"u"?function(t){return Bw.resolve(null).then(t).catch(_D)}:TC;function _D(t){setTimeout(function(){throw t})}function ci(t){return t==="head"}function Uw(t,e){var a=e,n=0;do{var r=a.nextSibling;if(t.removeChild(a),r&&r.nodeType===8)if(a=r.data,a==="/$"||a==="/&"){if(n===0){t.removeChild(r),Mo(e);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")Tu(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Tu(a);for(var i=a.firstChild;i;){var s=i.nextSibling,l=i.nodeName;i[Ku]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=s}}else a==="body"&&Tu(t.ownerDocument.body);a=r}while(a);Mo(e)}function Fw(t,e){var a=t;t=0;do{var n=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=n}while(a)}function fy(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":fy(a),Sy(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function CD(t,e,a,n){for(;t.nodeType===1;){var r=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(n){if(!t[Ku])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(i=t.getAttribute("rel"),i==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(i!==r.rel||t.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||t.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||t.getAttribute("title")!==(r.title==null?null:r.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(i=t.getAttribute("src"),(i!==(r.src==null?null:r.src)||t.getAttribute("type")!==(r.type==null?null:r.type)||t.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&i&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var i=r.name==null?null:""+r.name;if(r.type==="hidden"&&t.getAttribute("name")===i)return t}else return t;if(t=Wa(t.nextSibling),t===null)break}return null}function LD(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Wa(t.nextSibling),t===null))return null;return t}function EC(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Wa(t.nextSibling),t===null))return null;return t}function hy(t){return t.data==="$?"||t.data==="$~"}function py(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function TD(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var n=function(){e(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),t._reactRetry=n}}function Wa(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var my=null;function zw(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return Wa(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function qw(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function AC(t,e,a){switch(e=Zf(a),t){case"html":if(t=e.documentElement,!t)throw Error(U(452));return t;case"head":if(t=e.head,!t)throw Error(U(453));return t;case"body":if(t=e.body,!t)throw Error(U(454));return t;default:throw Error(U(451))}}function Tu(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Sy(t)}var Xa=new Map,Hw=new Set;function Jf(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var lr=Ee.d;Ee.d={f:ED,r:AD,D:kD,C:RD,L:DD,m:PD,X:MD,S:ND,M:OD};function ED(){var t=lr.f(),e=mh();return t||e}function AD(t){var e=Vo(t);e!==null&&e.tag===5&&e.type==="form"?w_(e):lr.r(t)}var zo=typeof document>"u"?null:document;function kC(t,e,a){var n=zo;if(n&&typeof e=="string"&&e){var r=Ha(e);r='link[rel="'+t+'"][href="'+r+'"]',typeof a=="string"&&(r+='[crossorigin="'+a+'"]'),Hw.has(r)||(Hw.add(r),t={rel:t,crossOrigin:a,href:e},n.querySelector(r)===null&&(e=n.createElement("link"),Ht(e,"link",t),kt(e),n.head.appendChild(e)))}}function kD(t){lr.D(t),kC("dns-prefetch",t,null)}function RD(t,e){lr.C(t,e),kC("preconnect",t,e)}function DD(t,e,a){lr.L(t,e,a);var n=zo;if(n&&t&&e){var r='link[rel="preload"][as="'+Ha(e)+'"]';e==="image"&&a&&a.imageSrcSet?(r+='[imagesrcset="'+Ha(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(r+='[imagesizes="'+Ha(a.imageSizes)+'"]')):r+='[href="'+Ha(t)+'"]';var i=r;switch(e){case"style":i=No(t);break;case"script":i=qo(t)}Xa.has(i)||(t=je({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),Xa.set(i,t),n.querySelector(r)!==null||e==="style"&&n.querySelector(Ju(i))||e==="script"&&n.querySelector($u(i))||(e=n.createElement("link"),Ht(e,"link",t),kt(e),n.head.appendChild(e)))}}function PD(t,e){lr.m(t,e);var a=zo;if(a&&t){var n=e&&typeof e.as=="string"?e.as:"script",r='link[rel="modulepreload"][as="'+Ha(n)+'"][href="'+Ha(t)+'"]',i=r;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=qo(t)}if(!Xa.has(i)&&(t=je({rel:"modulepreload",href:t},e),Xa.set(i,t),a.querySelector(r)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector($u(i)))return}n=a.createElement("link"),Ht(n,"link",t),kt(n),a.head.appendChild(n)}}}function ND(t,e,a){lr.S(t,e,a);var n=zo;if(n&&t){var r=vo(n).hoistableStyles,i=No(t);e=e||"default";var s=r.get(i);if(!s){var l={loading:0,preload:null};if(s=n.querySelector(Ju(i)))l.loading=5;else{t=je({rel:"stylesheet",href:t,"data-precedence":e},a),(a=Xa.get(i))&&lv(t,a);var u=s=n.createElement("link");kt(u),Ht(u,"link",t),u._p=new Promise(function(c,f){u.onload=c,u.onerror=f}),u.addEventListener("load",function(){l.loading|=1}),u.addEventListener("error",function(){l.loading|=2}),l.loading|=4,_f(s,e,n)}s={type:"stylesheet",instance:s,count:1,state:l},r.set(i,s)}}}function MD(t,e){lr.X(t,e);var a=zo;if(a&&t){var n=vo(a).hoistableScripts,r=qo(t),i=n.get(r);i||(i=a.querySelector($u(r)),i||(t=je({src:t,async:!0},e),(e=Xa.get(r))&&uv(t,e),i=a.createElement("script"),kt(i),Ht(i,"link",t),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(r,i))}}function OD(t,e){lr.M(t,e);var a=zo;if(a&&t){var n=vo(a).hoistableScripts,r=qo(t),i=n.get(r);i||(i=a.querySelector($u(r)),i||(t=je({src:t,async:!0,type:"module"},e),(e=Xa.get(r))&&uv(t,e),i=a.createElement("script"),kt(i),Ht(i,"link",t),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(r,i))}}function Gw(t,e,a,n){var r=(r=Yr.current)?Jf(r):null;if(!r)throw Error(U(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(e=No(a.href),a=vo(r).hoistableStyles,n=a.get(e),n||(n={type:"style",instance:null,count:0,state:null},a.set(e,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=No(a.href);var i=vo(r).hoistableStyles,s=i.get(t);if(s||(r=r.ownerDocument||r,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(t,s),(i=r.querySelector(Ju(t)))&&!i._p&&(s.instance=i,s.state.loading=5),Xa.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Xa.set(t,a),i||VD(r,t,a,s.state))),e&&n===null)throw Error(U(528,""));return s}if(e&&n!==null)throw Error(U(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=qo(a),a=vo(r).hoistableScripts,n=a.get(e),n||(n={type:"script",instance:null,count:0,state:null},a.set(e,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(U(444,t))}}function No(t){return'href="'+Ha(t)+'"'}function Ju(t){return'link[rel="stylesheet"]['+t+"]"}function RC(t){return je({},t,{"data-precedence":t.precedence,precedence:null})}function VD(t,e,a,n){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?n.loading=1:(e=t.createElement("link"),n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2}),Ht(e,"link",a),kt(e),t.head.appendChild(e))}function qo(t){return'[src="'+Ha(t)+'"]'}function $u(t){return"script[async]"+t}function jw(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var n=t.querySelector('style[data-href~="'+Ha(a.href)+'"]');if(n)return e.instance=n,kt(n),n;var r=je({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(t.ownerDocument||t).createElement("style"),kt(n),Ht(n,"style",r),_f(n,a.precedence,t),e.instance=n;case"stylesheet":r=No(a.href);var i=t.querySelector(Ju(r));if(i)return e.state.loading|=4,e.instance=i,kt(i),i;n=RC(a),(r=Xa.get(r))&&lv(n,r),i=(t.ownerDocument||t).createElement("link"),kt(i);var s=i;return s._p=new Promise(function(l,u){s.onload=l,s.onerror=u}),Ht(i,"link",n),e.state.loading|=4,_f(i,a.precedence,t),e.instance=i;case"script":return i=qo(a.src),(r=t.querySelector($u(i)))?(e.instance=r,kt(r),r):(n=a,(r=Xa.get(i))&&(n=je({},a),uv(n,r)),t=t.ownerDocument||t,r=t.createElement("script"),kt(r),Ht(r,"link",n),t.head.appendChild(r),e.instance=r);case"void":return null;default:throw Error(U(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,_f(n,a.precedence,t));return e.instance}function _f(t,e,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=n.length?n[n.length-1]:null,i=r,s=0;s<n.length;s++){var l=n[s];if(l.dataset.precedence===e)i=l;else if(i!==r)break}i?i.parentNode.insertBefore(t,i.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function lv(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function uv(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Cf=null;function Kw(t,e,a){if(Cf===null){var n=new Map,r=Cf=new Map;r.set(a,n)}else r=Cf,n=r.get(a),n||(n=new Map,r.set(a,n));if(n.has(t))return n;for(n.set(t,null),a=a.getElementsByTagName(t),r=0;r<a.length;r++){var i=a[r];if(!(i[Ku]||i[Ft]||t==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var s=i.getAttribute(e)||"";s=t+s;var l=n.get(s);l?l.push(i):n.set(s,[i])}}return n}function Ww(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function BD(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function DC(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function UD(t,e,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var r=No(n.href),i=e.querySelector(Ju(r));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=$f.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=i,kt(i);return}i=e.ownerDocument||e,n=RC(n),(r=Xa.get(r))&&lv(n,r),i=i.createElement("link"),kt(i);var s=i;s._p=new Promise(function(l,u){s.onload=l,s.onerror=u}),Ht(i,"link",n),a.instance=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=$f.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var wg=0;function FD(t,e){return t.stylesheets&&t.count===0&&Lf(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var n=setTimeout(function(){if(t.stylesheets&&Lf(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},6e4+e);0<t.imgBytes&&wg===0&&(wg=62500*xD());var r=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Lf(t,t.stylesheets),t.unsuspend)){var i=t.unsuspend;t.unsuspend=null,i()}},(t.imgBytes>wg?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(n),clearTimeout(r)}}:null}function $f(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Lf(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var eh=null;function Lf(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,eh=new Map,e.forEach(zD,t),eh=null,$f.call(t))}function zD(t,e){if(!(e.state.loading&4)){var a=eh.get(t);if(a)var n=a.get(null);else{a=new Map,eh.set(t,a);for(var r=t.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<r.length;i++){var s=r[i];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(a.set(s.dataset.precedence,s),n=s)}n&&a.set(null,n)}r=e.instance,s=r.getAttribute("data-precedence"),i=a.get(s)||n,i===n&&a.set(null,r),a.set(s,r),this.count++,n=$f.bind(this),r.addEventListener("load",n),r.addEventListener("error",n),i?i.parentNode.insertBefore(r,i.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(r,t.firstChild)),e.state.loading|=4}}var Uu={$$typeof:Zn,Provider:null,Consumer:null,_currentValue:Xi,_currentValue2:Xi,_threadCount:0};function qD(t,e,a,n,r,i,s,l,u){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Xm(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Xm(0),this.hiddenUpdates=Xm(null),this.identifierPrefix=n,this.onUncaughtError=r,this.onCaughtError=i,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=u,this.incompleteTransitions=new Map}function PC(t,e,a,n,r,i,s,l,u,c,f,p){return t=new qD(t,e,a,s,u,c,f,p,l),e=1,i===!0&&(e|=24),i=xa(3,null,null,e),t.current=i,i.stateNode=t,e=My(),e.refCount++,t.pooledCache=e,e.refCount++,i.memoizedState={element:n,isDehydrated:a,cache:e},By(i),t}function NC(t){return t?(t=po,t):po}function MC(t,e,a,n,r,i){r=NC(r),n.context===null?n.context=r:n.pendingContext=r,n=Jr(e),n.payload={element:a},i=i===void 0?null:i,i!==null&&(n.callback=i),a=$r(t,n,e),a!==null&&(da(a,t,e),Iu(a,t,e))}function Xw(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function cv(t,e){Xw(t,e),(t=t.alternate)&&Xw(t,e)}function OC(t){if(t.tag===13||t.tag===31){var e=os(t,67108864);e!==null&&da(e,t,67108864),cv(t,67108864)}}function Qw(t){if(t.tag===13||t.tag===31){var e=Ca();e=by(e);var a=os(t,e);a!==null&&da(a,t,e),cv(t,e)}}var th=!0;function HD(t,e,a,n){var r=se.T;se.T=null;var i=Ee.p;try{Ee.p=2,dv(t,e,a,n)}finally{Ee.p=i,se.T=r}}function GD(t,e,a,n){var r=se.T;se.T=null;var i=Ee.p;try{Ee.p=8,dv(t,e,a,n)}finally{Ee.p=i,se.T=r}}function dv(t,e,a,n){if(th){var r=gy(n);if(r===null)xg(t,e,n,ah,a),Yw(t,n);else if(KD(r,t,e,a,n))n.stopPropagation();else if(Yw(t,n),e&4&&-1<jD.indexOf(t)){for(;r!==null;){var i=Vo(r);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var s=ji(i.pendingLanes);if(s!==0){var l=i;for(l.pendingLanes|=2,l.entangledLanes|=2;s;){var u=1<<31-_a(s);l.entanglements[1]|=u,s&=~u}An(i),(Te&6)===0&&(jf=wa()+500,Zu(0,!1))}}break;case 31:case 13:l=os(i,2),l!==null&&da(l,i,2),mh(),cv(i,2)}if(i=gy(n),i===null&&xg(t,e,n,ah,a),i===r)break;r=i}r!==null&&n.stopPropagation()}else xg(t,e,n,null,a)}}function gy(t){return t=Cy(t),fv(t)}var ah=null;function fv(t){if(ah=null,t=oo(t),t!==null){var e=qu(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=aS(e),t!==null)return t;t=null}else if(a===31){if(t=nS(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return ah=t,null}function VC(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(D2()){case oS:return 2;case lS:return 8;case Rf:case P2:return 32;case uS:return 268435456;default:return 32}default:return 32}}var yy=!1,ai=null,ni=null,ri=null,Fu=new Map,zu=new Map,Gr=[],jD="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Yw(t,e){switch(t){case"focusin":case"focusout":ai=null;break;case"dragenter":case"dragleave":ni=null;break;case"mouseover":case"mouseout":ri=null;break;case"pointerover":case"pointerout":Fu.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":zu.delete(e.pointerId)}}function lu(t,e,a,n,r,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:a,eventSystemFlags:n,nativeEvent:i,targetContainers:[r]},e!==null&&(e=Vo(e),e!==null&&OC(e)),t):(t.eventSystemFlags|=n,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function KD(t,e,a,n,r){switch(e){case"focusin":return ai=lu(ai,t,e,a,n,r),!0;case"dragenter":return ni=lu(ni,t,e,a,n,r),!0;case"mouseover":return ri=lu(ri,t,e,a,n,r),!0;case"pointerover":var i=r.pointerId;return Fu.set(i,lu(Fu.get(i)||null,t,e,a,n,r)),!0;case"gotpointercapture":return i=r.pointerId,zu.set(i,lu(zu.get(i)||null,t,e,a,n,r)),!0}return!1}function BC(t){var e=oo(t.target);if(e!==null){var a=qu(e);if(a!==null){if(e=a.tag,e===13){if(e=aS(a),e!==null){t.blockedOn=e,Pb(t.priority,function(){Qw(a)});return}}else if(e===31){if(e=nS(a),e!==null){t.blockedOn=e,Pb(t.priority,function(){Qw(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Tf(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=gy(t.nativeEvent);if(a===null){a=t.nativeEvent;var n=new a.constructor(a.type,a);Mg=n,a.target.dispatchEvent(n),Mg=null}else return e=Vo(a),e!==null&&OC(e),t.blockedOn=a,!1;e.shift()}return!0}function Zw(t,e,a){Tf(t)&&a.delete(e)}function WD(){yy=!1,ai!==null&&Tf(ai)&&(ai=null),ni!==null&&Tf(ni)&&(ni=null),ri!==null&&Tf(ri)&&(ri=null),Fu.forEach(Zw),zu.forEach(Zw)}function df(t,e){t.blockedOn===e&&(t.blockedOn=null,yy||(yy=!0,bt.unstable_scheduleCallback(bt.unstable_NormalPriority,WD)))}var ff=null;function Jw(t){ff!==t&&(ff=t,bt.unstable_scheduleCallback(bt.unstable_NormalPriority,function(){ff===t&&(ff=null);for(var e=0;e<t.length;e+=3){var a=t[e],n=t[e+1],r=t[e+2];if(typeof n!="function"){if(fv(n||a)===null)continue;break}var i=Vo(a);i!==null&&(t.splice(e,3),e-=3,Zg(i,{pending:!0,data:r,method:a.method,action:n},n,r))}}))}function Mo(t){function e(u){return df(u,t)}ai!==null&&df(ai,t),ni!==null&&df(ni,t),ri!==null&&df(ri,t),Fu.forEach(e),zu.forEach(e);for(var a=0;a<Gr.length;a++){var n=Gr[a];n.blockedOn===t&&(n.blockedOn=null)}for(;0<Gr.length&&(a=Gr[0],a.blockedOn===null);)BC(a),a.blockedOn===null&&Gr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var r=a[n],i=a[n+1],s=r[fa]||null;if(typeof i=="function")s||Jw(a);else if(s){var l=null;if(i&&i.hasAttribute("formAction")){if(r=i,s=i[fa]||null)l=s.formAction;else if(fv(r)!==null)continue}else l=s.action;typeof l=="function"?a[n+1]=l:(a.splice(n,3),n-=3),Jw(a)}}}function UC(){function t(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(s){return r=s})},focusReset:"manual",scroll:"manual"})}function e(){r!==null&&(r(),r=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,r=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),r!==null&&(r(),r=null)}}}function hv(t){this._internalRoot=t}vh.prototype.render=hv.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(U(409));var a=e.current,n=Ca();MC(a,n,t,e,null,null)};vh.prototype.unmount=hv.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;MC(t.current,2,null,t,null,null),mh(),e[Oo]=null}};function vh(t){this._internalRoot=t}vh.prototype.unstable_scheduleHydration=function(t){if(t){var e=pS();t={blockedOn:null,target:t,priority:e};for(var a=0;a<Gr.length&&e!==0&&e<Gr[a].priority;a++);Gr.splice(a,0,t),a===0&&BC(t)}};var $w=eS.version;if($w!=="19.2.6")throw Error(U(527,$w,"19.2.6"));Ee.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(U(188)):(t=Object.keys(t).join(","),Error(U(268,t)));return t=C2(e),t=t!==null?rS(t):null,t=t===null?null:t.stateNode,t};var XD={bundleType:0,version:"19.2.6",rendererPackageName:"react-dom",currentDispatcherRef:se,reconcilerVersion:"19.2.6"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(uu=__REACT_DEVTOOLS_GLOBAL_HOOK__,!uu.isDisabled&&uu.supportsFiber))try{Hu=uu.inject(XD),Sa=uu}catch{}var uu;Ih.createRoot=function(t,e){if(!tS(t))throw Error(U(299));var a=!1,n="",r=k_,i=R_,s=D_;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(r=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=PC(t,1,!1,null,null,a,n,null,r,i,s,UC),t[Oo]=e.current,ov(t),new hv(e)};Ih.hydrateRoot=function(t,e,a){if(!tS(t))throw Error(U(299));var n=!1,r="",i=k_,s=R_,l=D_,u=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(r=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(s=a.onCaughtError),a.onRecoverableError!==void 0&&(l=a.onRecoverableError),a.formState!==void 0&&(u=a.formState)),e=PC(t,1,!0,e,a??null,n,r,u,i,s,l,UC),e.context=NC(null),a=e.current,n=Ca(),n=by(n),r=Jr(n),r.callback=null,$r(a,r,n),a=n,e.current.lanes=a,ju(e,a),An(e),t[Oo]=e.current,ov(t),new vh(e)};Ih.version="19.2.6"});var HC=wn((LV,qC)=>{"use strict";function zC(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(zC)}catch(t){console.error(t)}}zC(),qC.exports=FC()});function Rl(t,e){return t===0?Nt[2]:t<=e?Nt[1]:Nt[0]}function an(t){return[t.brand,t.name,t.variant].filter(Boolean).join(" \xB7 ")}function Ot(t){return t.normalize("NFKC").toLowerCase().trim().replace(/\s+/g," ")}function Jp(t,e,a=""){t.brand===D3&&(a+=" Spark Dispo 2.0 20000 20,000"),t.brand===P3&&(a+=" 50000 50,000");let n=Ot(an(t)+" "+t.category+" "+a);return Ot(e).split(" ").every(r=>n.includes(r))}function Na(t){return new Intl.DateTimeFormat("en-PH",{timeZone:"Asia/Manila",month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit",hour12:!0}).format(new Date(t))}function Pi(t){let e=new Map;for(let a of t){let n=e.get(a.brand)??[];n.push(a),e.set(a.brand,n)}return Array.from(e)}function $p(t){return t.price==null?"":t.highPrice!=null&&t.highPrice!==t.price?Mt(t.price)+"\u2013"+Mt(t.highPrice):Mt(t.price)}var qs,Nt,pn,N1,TA,D3,P3,Mt,mn=qd(()=>{"use strict";qs=["Devices","Disposables","Pods","Cartridges","E-liquids","Accessories"],Nt=["In stock","Low stock","Out of stock"],pn=["Cash","GCash","Maya","Unspecified"];N1={Devices:-1,Disposables:-1,Pods:-1,Cartridges:-1,"E-liquids":-1,Accessories:-1},TA=t=>t==="E-liquids"||t==="Disposables"||t==="Pods"?"Flavor":"Variant";D3="Spark Basic X 20K Puffs",P3="XFlava 50K Puffs V2 Clear";Mt=t=>"\u20B1"+t.toLocaleString("en-PH")});function bd(t,e){let a=new Date(t+"T00:00:00Z");return a.setUTCDate(a.getUTCDate()+e),a.toISOString().slice(0,10)}function V3(t,e){let a=new Date(t+"T00:00:00Z");if(e==="Month"){let n=t.slice(0,7)+"-01";return a.setUTCMonth(a.getUTCMonth()+1,0),{start:n,end:a.toISOString().slice(0,10),label:a.toLocaleDateString("en-PH",{month:"long",year:"numeric",timeZone:"UTC"})}}if(e==="Week"){let n=bd(t,-((a.getUTCDay()+6)%7)),r=bd(n,6);return{start:n,end:r,label:Ni(n,!1)+" \u2013 "+Ni(r)}}return{start:t,end:t,label:Ni(t)}}function tm(t,e,a){let{start:n,end:r,label:i}=V3(e,a),s=L=>L.day>=n&&L.day<=r&&!L.voided,l=t.sales.filter(s),u=t.expenses.filter(s),c=pn.map(L=>({name:L,total:0})),f=0,p=0,m=0,g=0,A=new Map;for(let L of l){let M=L.price*L.quantity;f+=M,p+=L.quantity,L.cost===null?m+=L.quantity:g+=L.cost*L.quantity,c.find(z=>z.name===L.tender).total+=M,A.set(L.day,(A.get(L.day)??0)+M)}let k=u.reduce((L,M)=>L+M.amount,0),T=t.items.reduce((L,M)=>L+(M.unitPrice??0)*100*M.stock,0),b=t.items.reduce((L,M)=>L+(M.cost??0)*M.stock,0),v=t.items.some(L=>L.stock>0&&L.unitPrice===null),S=t.items.some(L=>L.stock>0&&L.cost===null);return{start:n,end:r,label:i,units:p,sales:l,expenses:u,revenue:f,outgoing:k,channels:c,dates:A,missing:m,cost:m?null:g,profit:m?null:f-g-k,retail:v?null:T,inventoryCost:S?null:b}}var We,M1,nn,Ni,Mi=qd(()=>{"use strict";mn();We=t=>new Intl.NumberFormat("en-PH",{style:"currency",currency:"PHP",minimumFractionDigits:t%100===0?0:2,maximumFractionDigits:2}).format(t/100),M1=t=>/^\d{1,7}(?:\.\d{1,2})?$/.test(t.trim())?Math.round(Number(t)*100):null,nn=(t=Date.now())=>new Date(t+8*36e5).toISOString().slice(0,10),Ni=(t,e=!0)=>new Date(t+"T00:00:00Z").toLocaleDateString("en-PH",{timeZone:"UTC",month:"short",day:"numeric",year:e?"numeric":void 0})});var qA=wn(nm=>{"use strict";/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var U3=Symbol.for("react.transitional.element"),F3=Symbol.for("react.fragment");function zA(t,e,a){var n=null;if(a!==void 0&&(n=""+a),e.key!==void 0&&(n=""+e.key),"key"in e){a={};for(var r in e)r!=="key"&&(a[r]=e[r])}else a=e;return e=a.ref,{$$typeof:U3,type:t,key:n,ref:e!==void 0?e:null,props:a}}nm.Fragment=F3;nm.jsx=zA;nm.jsxs=zA});var Gt=wn((wz,HA)=>{"use strict";HA.exports=qA()});function $3(t,e){return J3(t,e||{},0,0)}function lm(t,e){if(e){for(var a=new ea(t.length),n=0;n<t.length;++n)a[n]=t.charCodeAt(n);return a}if(ik)return ik.encode(t);for(var r=t.length,i=new ea(t.length+(t.length>>1)),s=0,l=function(f){i[s++]=f},n=0;n<r;++n){if(s+5>i.length){var u=new ea(s+8+(r-n<<1));u.set(i),i=u}var c=t.charCodeAt(n);c<128||e?l(c):c<2048?(l(192|c>>6),l(128|c&63)):c>55295&&c<57344?(c=65536+(c&1047552)|t.charCodeAt(++n)&1023,l(240|c>>18),l(128|c>>12&63),l(128|c>>6&63),l(128|c&63)):(l(224|c>>12),l(128|c>>6&63),l(128|c&63))}return dk(i,0,s)}function pk(t,e){e||(e={});var a={},n=[];hk(t,"",a,e);var r=0,i=0;for(var s in a){var l=a[s],u=l[0],c=l[1],f=c.level==0?0:8,p=lm(s),m=p.length,g=c.comment,A=g&&lm(g),k=A&&A.length,T=Q1(c.extra);m>65535&&cm(11);var b=f?$3(u,c):u,v=b.length,S=Z3();S.p(u),n.push(fk(c,{size:u.length,crc:S.d(),c:b,f:p,m:A,u:m!=s.length||A&&g.length!=k,o:r,compression:f})),r+=30+m+T+v,i+=76+2*(m+T)+(k||0)+v}for(var L=new ea(i+22),M=r,z=i-r,x=0;x<n.length;++x){var p=n[x];sk(L,p.o,p,p.f,p.u,p.c.length);var y=30+p.f.length+Q1(p.extra);L.set(p.c,p.o+y),sk(L,r,p,p.f,p.u,p.c.length,p.o,p.m),r+=16+y+(p.m?p.m.length:0)}return aV(L,r,n.length,z,M),L}var ea,ga,um,Y1,Z1,tk,ok,lk,G3,j1,uk,Yz,ak,K1,Tr,Ae,Td,js,Ae,Ae,Ae,Ae,om,Ae,j3,K3,ck,dk,W3,cm,Er,Cd,G1,W1,nk,Ld,X1,rk,X3,J1,Q3,Y3,Z3,J3,fk,jt,hk,ik,eV,tV,Q1,sk,aV,mk=qd(()=>{ea=Uint8Array,ga=Uint16Array,um=Uint32Array,Y1=new ea([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Z1=new ea([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),tk=new ea([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ok=function(t,e){for(var a=new ga(31),n=0;n<31;++n)a[n]=e+=1<<t[n-1];for(var r=new um(a[30]),n=1;n<30;++n)for(var i=a[n];i<a[n+1];++i)r[i]=i-a[n]<<5|n;return[a,r]},lk=ok(Y1,2),G3=lk[0],j1=lk[1];G3[28]=258,j1[258]=28;uk=ok(Z1,0),Yz=uk[0],ak=uk[1],K1=new ga(32768);for(Ae=0;Ae<32768;++Ae)Tr=(Ae&43690)>>>1|(Ae&21845)<<1,Tr=(Tr&52428)>>>2|(Tr&13107)<<2,Tr=(Tr&61680)>>>4|(Tr&3855)<<4,K1[Ae]=((Tr&65280)>>>8|(Tr&255)<<8)>>>1;Td=(function(t,e,a){for(var n=t.length,r=0,i=new ga(e);r<n;++r)t[r]&&++i[t[r]-1];var s=new ga(e);for(r=0;r<e;++r)s[r]=s[r-1]+i[r-1]<<1;var l;if(a){l=new ga(1<<e);var u=15-e;for(r=0;r<n;++r)if(t[r])for(var c=r<<4|t[r],f=e-t[r],p=s[t[r]-1]++<<f,m=p|(1<<f)-1;p<=m;++p)l[K1[p]>>>u]=c}else for(l=new ga(n),r=0;r<n;++r)t[r]&&(l[r]=K1[s[t[r]-1]++]>>>15-t[r]);return l}),js=new ea(288);for(Ae=0;Ae<144;++Ae)js[Ae]=8;for(Ae=144;Ae<256;++Ae)js[Ae]=9;for(Ae=256;Ae<280;++Ae)js[Ae]=7;for(Ae=280;Ae<288;++Ae)js[Ae]=8;om=new ea(32);for(Ae=0;Ae<32;++Ae)om[Ae]=5;j3=Td(js,9,0),K3=Td(om,5,0),ck=function(t){return(t+7)/8|0},dk=function(t,e,a){(e==null||e<0)&&(e=0),(a==null||a>t.length)&&(a=t.length);var n=new(t.BYTES_PER_ELEMENT==2?ga:t.BYTES_PER_ELEMENT==4?um:ea)(a-e);return n.set(t.subarray(e,a)),n},W3=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],cm=function(t,e,a){var n=new Error(e||W3[t]);if(n.code=t,Error.captureStackTrace&&Error.captureStackTrace(n,cm),!a)throw n;return n},Er=function(t,e,a){a<<=e&7;var n=e/8|0;t[n]|=a,t[n+1]|=a>>>8},Cd=function(t,e,a){a<<=e&7;var n=e/8|0;t[n]|=a,t[n+1]|=a>>>8,t[n+2]|=a>>>16},G1=function(t,e){for(var a=[],n=0;n<t.length;++n)t[n]&&a.push({s:n,f:t[n]});var r=a.length,i=a.slice();if(!r)return[J1,0];if(r==1){var s=new ea(a[0].s+1);return s[a[0].s]=1,[s,1]}a.sort(function(M,z){return M.f-z.f}),a.push({s:-1,f:25001});var l=a[0],u=a[1],c=0,f=1,p=2;for(a[0]={s:-1,f:l.f+u.f,l,r:u};f!=r-1;)l=a[a[c].f<a[p].f?c++:p++],u=a[c!=f&&a[c].f<a[p].f?c++:p++],a[f++]={s:-1,f:l.f+u.f,l,r:u};for(var m=i[0].s,n=1;n<r;++n)i[n].s>m&&(m=i[n].s);var g=new ga(m+1),A=W1(a[f-1],g,0);if(A>e){var n=0,k=0,T=A-e,b=1<<T;for(i.sort(function(z,x){return g[x.s]-g[z.s]||z.f-x.f});n<r;++n){var v=i[n].s;if(g[v]>e)k+=b-(1<<A-g[v]),g[v]=e;else break}for(k>>>=T;k>0;){var S=i[n].s;g[S]<e?k-=1<<e-g[S]++-1:++n}for(;n>=0&&k;--n){var L=i[n].s;g[L]==e&&(--g[L],++k)}A=e}return[new ea(g),A]},W1=function(t,e,a){return t.s==-1?Math.max(W1(t.l,e,a+1),W1(t.r,e,a+1)):e[t.s]=a},nk=function(t){for(var e=t.length;e&&!t[--e];);for(var a=new ga(++e),n=0,r=t[0],i=1,s=function(u){a[n++]=u},l=1;l<=e;++l)if(t[l]==r&&l!=e)++i;else{if(!r&&i>2){for(;i>138;i-=138)s(32754);i>2&&(s(i>10?i-11<<5|28690:i-3<<5|12305),i=0)}else if(i>3){for(s(r),--i;i>6;i-=6)s(8304);i>2&&(s(i-3<<5|8208),i=0)}for(;i--;)s(r);i=1,r=t[l]}return[a.subarray(0,n),e]},Ld=function(t,e){for(var a=0,n=0;n<e.length;++n)a+=t[n]*e[n];return a},X1=function(t,e,a){var n=a.length,r=ck(e+2);t[r]=n&255,t[r+1]=n>>>8,t[r+2]=t[r]^255,t[r+3]=t[r+1]^255;for(var i=0;i<n;++i)t[r+i+4]=a[i];return(r+4+n)*8},rk=function(t,e,a,n,r,i,s,l,u,c,f){Er(e,f++,a),++r[256];for(var p=G1(r,15),m=p[0],g=p[1],A=G1(i,15),k=A[0],T=A[1],b=nk(m),v=b[0],S=b[1],L=nk(k),M=L[0],z=L[1],x=new ga(19),y=0;y<v.length;++y)x[v[y]&31]++;for(var y=0;y<M.length;++y)x[M[y]&31]++;for(var w=G1(x,7),C=w[0],E=w[1],R=19;R>4&&!C[tk[R-1]];--R);var _=c+5<<3,re=Ld(r,js)+Ld(i,om)+s,ae=Ld(r,m)+Ld(i,k)+s+14+3*R+Ld(x,C)+(2*x[16]+3*x[17]+7*x[18]);if(_<=re&&_<=ae)return X1(e,f,t.subarray(u,u+c));var Me,xe,Le,we;if(Er(e,f,1+(ae<re)),f+=2,ae<re){Me=Td(m,g,0),xe=m,Le=Td(k,T,0),we=k;var ot=Td(C,E,0);Er(e,f,S-257),Er(e,f+5,z-1),Er(e,f+10,R-4),f+=14;for(var y=0;y<R;++y)Er(e,f+3*y,C[tk[y]]);f+=3*R;for(var Fe=[v,M],Je=0;Je<2;++Je)for(var lt=Fe[Je],y=0;y<lt.length;++y){var W=lt[y]&31;Er(e,f,ot[W]),f+=C[W],W>15&&(Er(e,f,lt[y]>>>5&127),f+=lt[y]>>>12)}}else Me=j3,xe=js,Le=K3,we=om;for(var y=0;y<l;++y)if(n[y]>255){var W=n[y]>>>18&31;Cd(e,f,Me[W+257]),f+=xe[W+257],W>7&&(Er(e,f,n[y]>>>23&31),f+=Y1[W]);var ie=n[y]&31;Cd(e,f,Le[ie]),f+=we[ie],ie>3&&(Cd(e,f,n[y]>>>5&8191),f+=Z1[ie])}else Cd(e,f,Me[n[y]]),f+=xe[n[y]];return Cd(e,f,Me[256]),f+xe[256]},X3=new um([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),J1=new ea(0),Q3=function(t,e,a,n,r,i){var s=t.length,l=new ea(n+s+5*(1+Math.ceil(s/7e3))+r),u=l.subarray(n,l.length-r),c=0;if(!e||s<8)for(var f=0;f<=s;f+=65535){var p=f+65535;p>=s&&(u[c>>3]=i),c=X1(u,c+1,t.subarray(f,p))}else{for(var m=X3[e-1],g=m>>>13,A=m&8191,k=(1<<a)-1,T=new ga(32768),b=new ga(k+1),v=Math.ceil(a/3),S=2*v,L=function(ne){return(t[ne]^t[ne+1]<<v^t[ne+2]<<S)&k},M=new um(25e3),z=new ga(288),x=new ga(32),y=0,w=0,f=0,C=0,E=0,R=0;f<s;++f){var _=L(f),re=f&32767,ae=b[_];if(T[re]=ae,b[_]=re,E<=f){var Me=s-f;if((y>7e3||C>24576)&&Me>423){c=rk(t,u,0,M,z,x,w,C,R,f-R,c),C=y=w=0,R=f;for(var xe=0;xe<286;++xe)z[xe]=0;for(var xe=0;xe<30;++xe)x[xe]=0}var Le=2,we=0,ot=A,Fe=re-ae&32767;if(Me>2&&_==L(f-Fe))for(var Je=Math.min(g,Me)-1,lt=Math.min(32767,f),W=Math.min(258,Me);Fe<=lt&&--ot&&re!=ae;){if(t[f+Le]==t[f+Le-Fe]){for(var ie=0;ie<W&&t[f+ie]==t[f+ie-Fe];++ie);if(ie>Le){if(Le=ie,we=Fe,ie>Je)break;for(var Ze=Math.min(Fe,ie-2),$e=0,xe=0;xe<Ze;++xe){var Oa=f-Fe+xe+32768&32767,sn=T[Oa],Kt=Oa-sn+32768&32767;Kt>$e&&($e=Kt,ae=Oa)}}}re=ae,ae=T[re],Fe+=re-ae+32768&32767}if(we){M[C++]=268435456|j1[Le]<<18|ak[we];var qn=j1[Le]&31,Va=ak[we]&31;w+=Y1[qn]+Z1[Va],++z[257+qn],++x[Va],E=f+Le,++y}else M[C++]=t[f],++z[t[f]]}}c=rk(t,u,i,M,z,x,w,C,R,f-R,c),!i&&c&7&&(c=X1(u,c+1,J1))}return dk(l,0,n+ck(c)+r)},Y3=(function(){for(var t=new Int32Array(256),e=0;e<256;++e){for(var a=e,n=9;--n;)a=(a&1&&-306674912)^a>>>1;t[e]=a}return t})(),Z3=function(){var t=-1;return{p:function(e){for(var a=t,n=0;n<e.length;++n)a=Y3[a&255^e[n]]^a>>>8;t=a},d:function(){return~t}}},J3=function(t,e,a,n,r){return Q3(t,e.level==null?6:e.level,e.mem==null?Math.ceil(Math.max(8,Math.min(13,Math.log(t.length)))*1.5):12+e.mem,a,n,!r)},fk=function(t,e){var a={};for(var n in t)a[n]=t[n];for(var n in e)a[n]=e[n];return a},jt=function(t,e,a){for(;a;++e)t[e]=a,a>>>=8};hk=function(t,e,a,n){for(var r in t){var i=t[r],s=e+r,l=n;Array.isArray(i)&&(l=fk(n,i[1]),i=i[0]),i instanceof ea?a[s]=[i,l]:(a[s+="/"]=[new ea(0),l],hk(i,s,a,n))}},ik=typeof TextEncoder<"u"&&new TextEncoder,eV=typeof TextDecoder<"u"&&new TextDecoder,tV=0;try{eV.decode(J1,{stream:!0}),tV=1}catch{}Q1=function(t){var e=0;if(t)for(var a in t){var n=t[a].length;n>65535&&cm(9),e+=n+4}return e},sk=function(t,e,a,n,r,i,s,l){var u=n.length,c=a.extra,f=l&&l.length,p=Q1(c);jt(t,e,s!=null?33639248:67324752),e+=4,s!=null&&(t[e++]=20,t[e++]=a.os),t[e]=20,e+=2,t[e++]=a.flag<<1|(i<0&&8),t[e++]=r&&8,t[e++]=a.compression&255,t[e++]=a.compression>>8;var m=new Date(a.mtime==null?Date.now():a.mtime),g=m.getFullYear()-1980;if((g<0||g>119)&&cm(10),jt(t,e,g<<25|m.getMonth()+1<<21|m.getDate()<<16|m.getHours()<<11|m.getMinutes()<<5|m.getSeconds()>>>1),e+=4,i!=-1&&(jt(t,e,a.crc),jt(t,e+4,i<0?-i-2:i),jt(t,e+8,a.size)),jt(t,e+12,u),jt(t,e+14,p),e+=16,s!=null&&(jt(t,e,f),jt(t,e+6,a.attrs),jt(t,e+10,s),e+=14),t.set(n,e),e+=u,p)for(var A in c){var k=c[A],T=k.length;jt(t,e,+A),jt(t,e+2,T),t.set(k,e+4),e+=4+T}return f&&(t.set(l,e),e+=f),e},aV=function(t,e,a,n,r){jt(t,e,101010256),jt(t,e+8,a),jt(t,e+10,a),jt(t,e+12,n),jt(t,e+16,r)}});var Ik={};a2(Ik,{downloadWorkbook:()=>rV,workbook:()=>vk});function nV(t){let e=[t.columns,...t.rows],a=String.fromCharCode(64+t.columns.length)+e.length;return Ed+'<worksheet xmlns="'+$1+'"><dimension ref="A1:'+a+'"/><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" state="frozen" activePane="bottomLeft"/></sheetView></sheetViews><cols>'+t.widths.map((n,r)=>'<col min="'+(r+1)+'" max="'+(r+1)+'" width="'+n+'" customWidth="1"/>').join("")+"</cols><sheetData>"+e.map((n,r)=>'<row r="'+(r+1)+'" ht="'+(r?20:27)+'" customHeight="1">'+n.map((i,s)=>{let l=String.fromCharCode(65+s)+(r+1),u=r===0?1:t.money.includes(s)&&typeof i=="number"?2:0,c='<c r="'+l+'" s="'+u+'"';return i==null?c+"/>":typeof i=="number"?c+"><v>"+i+"</v></c>":c+' t="inlineStr"><is><t xml:space="preserve">'+yk(i)+"</t></is></c>"}).join("")+"</row>").join("")+"</sheetData>"+(t.name==="Summary"?"":'<autoFilter ref="A1:'+a+'"/>')+"</worksheet>"}function vk(t,e,a){let n=tm(t,e,a),r=[{name:"Summary",columns:["Dispo Bar","Value"],widths:[36,40],money:[1],rows:[["Period (Philippine time)",n.label],["Sales",Vi(n.revenue)],["Cost of goods sold",Vi(n.cost)??"Pending unit costs"],["Operating expenses",Vi(n.outgoing)],["Net profit",Vi(n.profit)??"Pending unit costs"],["Units sold",String(n.units)],["Units without a cost",String(n.missing)],...n.channels.map(u=>["Sales \xB7 "+u.name,u.total/100]),["Current retail inventory value",Vi(n.retail)??"Missing prices"],["Current inventory at cost",Vi(n.inventoryCost)??"Missing unit costs"],["Units on hand",String(t.items.reduce((u,c)=>u+c.stock,0))],["Exported (PHT)",Na(t.now)],["Sales and expenses sheets","All dates, including reversed entries"],["Summary","Excludes reversed entries"],["Stock history","Latest 200 changes"]]},{name:"Sales",columns:["Business date","Product","Qty","Unit price","Sales","Unit cost","Total cost","Payment","Status","Recorded (PHT)","Note","Receipt","Reversed (PHT)"],widths:[18,60,10,16,16,16,17,20,14,30,38,56,30],money:[3,4,5,6],rows:t.sales.map(u=>[u.day,u.label,u.quantity,u.price/100,u.voided?0:u.quantity*u.price/100,Vi(u.cost),u.voided?0:u.cost==null?null:u.quantity*u.cost/100,u.tender,u.voided?"Reversed":"Recorded",Na(u.stamp),u.note,u.receipt,u.voided?Na(u.voided):""])},{name:"Expenses",columns:["Business date","Description","Original amount","Expenses","Paid via","Status","Recorded (PHT)","Reversed (PHT)"],widths:[18,46,22,16,18,16,30,30],money:[2,3],rows:t.expenses.map(u=>[u.day,u.label,u.amount/100,u.voided?0:u.amount/100,u.tender,u.voided?"Reversed":"Recorded",Na(u.stamp),u.voided?Na(u.voided):""])},{name:"Inventory",columns:["Product line","Product","Variant","Stock","Unit price","Unit cost","Retail value","Inventory at cost","Status","Low limit","Visibility","Opening count"],widths:[34,32,30,12,16,16,22,23,20,13,16,20],money:[4,5,6,7],rows:t.items.map(u=>[u.brand,u.name,u.variant,u.stock,u.unitPrice,Vi(u.cost),u.unitPrice==null?null:u.unitPrice*u.stock,u.cost==null?null:u.stock*u.cost/100,u.status,u.minimum,u.visible?"Visible":"Hidden",u.counted??null])},{name:"Stock history",columns:["Recorded (PHT)","Activity","Product","Change","Balance","Note"],widths:[30,22,60,16,16,48],money:[],rows:t.history.map(u=>[Na(u.stamp),u.action,u.label,u.delta,u.action==="Cost updated"?null:u.balance,u.note])}],i={};function s(u,c){i[u]=lm(c)}let l="application/vnd.openxmlformats-officedocument.spreadsheetml.";return s("[Content_Types].xml",Ed+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="'+l+'sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="'+l+'styles+xml"/>'+r.map((u,c)=>'<Override PartName="/xl/worksheets/sheet'+(c+1)+'.xml" ContentType="'+l+'worksheet+xml"/>').join("")+"</Types>"),s("_rels/.rels",gk('<Relationship Id="rId1" Type="'+dm+'/officeDocument" Target="xl/workbook.xml"/>')),s("xl/workbook.xml",Ed+'<workbook xmlns="'+$1+'" xmlns:r="'+dm+'"><sheets>'+r.map((u,c)=>'<sheet name="'+yk(u.name)+'" sheetId="'+(c+1)+'" r:id="rId'+(c+1)+'"/>').join("")+"</sheets></workbook>"),s("xl/_rels/workbook.xml.rels",gk(r.map((u,c)=>'<Relationship Id="rId'+(c+1)+'" Type="'+dm+'/worksheet" Target="worksheets/sheet'+(c+1)+'.xml"/>').join("")+'<Relationship Id="style" Type="'+dm+'/styles" Target="styles.xml"/>')),s("xl/styles.xml",Ed+'<styleSheet xmlns="'+$1+'"><numFmts count="1"><numFmt numFmtId="164" formatCode="&quot;\u20B1&quot;#,##0.00;[Red](&quot;\u20B1&quot;#,##0.00)"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF125B53"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf xfId="0" numFmtId="0" fontId="0" fillId="0" borderId="0"/><xf xfId="0" numFmtId="0" fontId="1" fillId="2" borderId="0" applyFont="1" applyFill="1"/><xf xfId="0" numFmtId="164" fontId="0" fillId="0" borderId="0" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'),r.forEach((u,c)=>s("xl/worksheets/sheet"+(c+1)+".xml",nV(u))),pk(i,{level:5})}function rV(t,e,a){let n=vk(t,e,a),r=URL.createObjectURL(new Blob([new Uint8Array(n)],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})),i=document.createElement("a");i.href=r,i.download="Dispo-Bar-"+a+"-"+(e||nn())+".xlsx",document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),1e4)}var yk,Ed,$1,dm,gk,Vi,xk=qd(()=>{"use strict";mk();mn();Mi();yk=t=>t.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Ed='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',$1="http://schemas.openxmlformats.org/spreadsheetml/2006/main",dm="http://schemas.openxmlformats.org/officeDocument/2006/relationships",gk=t=>Ed+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+t+"</Relationships>",Vi=t=>t==null?null:t/100});var Lt=De(sa(),1),Ck=De(HC(),1);/**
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
 */var GC=()=>{};/**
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
 */var KC=function(t){let e=[],a=0;for(let n=0;n<t.length;n++){let r=t.charCodeAt(n);r<128?e[a++]=r:r<2048?(e[a++]=r>>6|192,e[a++]=r&63|128):(r&64512)===55296&&n+1<t.length&&(t.charCodeAt(n+1)&64512)===56320?(r=65536+((r&1023)<<10)+(t.charCodeAt(++n)&1023),e[a++]=r>>18|240,e[a++]=r>>12&63|128,e[a++]=r>>6&63|128,e[a++]=r&63|128):(e[a++]=r>>12|224,e[a++]=r>>6&63|128,e[a++]=r&63|128)}return e},QD=function(t){let e=[],a=0,n=0;for(;a<t.length;){let r=t[a++];if(r<128)e[n++]=String.fromCharCode(r);else if(r>191&&r<224){let i=t[a++];e[n++]=String.fromCharCode((r&31)<<6|i&63)}else if(r>239&&r<365){let i=t[a++],s=t[a++],l=t[a++],u=((r&7)<<18|(i&63)<<12|(s&63)<<6|l&63)-65536;e[n++]=String.fromCharCode(55296+(u>>10)),e[n++]=String.fromCharCode(56320+(u&1023))}else{let i=t[a++],s=t[a++];e[n++]=String.fromCharCode((r&15)<<12|(i&63)<<6|s&63)}}return e.join("")},WC={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();let a=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let r=0;r<t.length;r+=3){let i=t[r],s=r+1<t.length,l=s?t[r+1]:0,u=r+2<t.length,c=u?t[r+2]:0,f=i>>2,p=(i&3)<<4|l>>4,m=(l&15)<<2|c>>6,g=c&63;u||(g=64,s||(m=64)),n.push(a[f],a[p],a[m],a[g])}return n.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(KC(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):QD(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();let a=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let r=0;r<t.length;){let i=a[t.charAt(r++)],l=r<t.length?a[t.charAt(r)]:0;++r;let c=r<t.length?a[t.charAt(r)]:64;++r;let p=r<t.length?a[t.charAt(r)]:64;if(++r,i==null||l==null||c==null||p==null)throw new mv;let m=i<<2|l>>4;if(n.push(m),c!==64){let g=l<<4&240|c>>2;if(n.push(g),p!==64){let A=c<<6&192|p;n.push(A)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}},mv=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},YD=function(t){let e=KC(t);return WC.encodeByteArray(e,!0)},yv=function(t){return YD(t).replace(/\./g,"")},bh=function(t){try{return WC.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function XC(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */var ZD=()=>XC().__FIREBASE_DEFAULTS__,JD=()=>{if(typeof process>"u"||typeof process.env>"u")return;let t=process.env.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},$D=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=t&&bh(t[1]);return e&&JSON.parse(e)},vv=()=>{try{return GC()||ZD()||JD()||$D()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}};var QC=()=>vv()?.config,YC=t=>vv()?.[`_${t}`];/**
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
 */var xh=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,a)=>{this.resolve=e,this.reject=a})}wrapCallback(e){return(a,n)=>{a?this.reject(a):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(a):e(a,n))}}};/**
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
 */function Ho(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Iv(t){return(await fetch(t,{credentials:"include"})).ok}/**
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
 */function Xt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function ZC(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Xt())}function eP(){let t=vv()?.forceEnvironment;if(t==="node")return!0;if(t==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function JC(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function $C(){let t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function eL(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function tL(){let t=Xt();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function aL(){return!eP()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function xv(){try{return typeof indexedDB=="object"}catch{return!1}}function nL(){return new Promise((t,e)=>{try{let a=!0,n="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(n);r.onsuccess=()=>{r.result.close(),a||self.indexedDB.deleteDatabase(n),t(!0)},r.onupgradeneeded=()=>{a=!1},r.onerror=()=>{e(r.error?.message||"")}}catch(a){e(a)}})}/**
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
 */var tP="FirebaseError",Ea=class t extends Error{constructor(e,a,n){super(a),this.code=e,this.customData=n,this.name=tP,Object.setPrototypeOf(this,t.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,ur.prototype.create)}},ur=class{constructor(e,a,n){this.service=e,this.serviceName=a,this.errors=n}create(e,...a){let n=a[0]||{},r=`${this.service}/${e}`,i=this.errors[e],s=i?aP(i,n):"Error",l=`${this.serviceName}: ${s} (${r}).`;return new Ea(r,l,n)}};function aP(t,e){return t.replace(nP,(a,n)=>{let r=e[n];return r!=null?String(r):`<${n}?>`})}var nP=/\{\$([^}]+)}/g;/**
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
 */function di(t,e){if(t===e)return!0;let a=Object.keys(t),n=Object.keys(e);for(let r of a){if(!n.includes(r))return!1;let i=t[r],s=e[r];if(jC(i)&&jC(s)){if(!di(i,s))return!1}else if(i!==s)return!1}for(let r of n)if(!a.includes(r))return!1;return!0}function jC(t){return t!==null&&typeof t=="object"}/**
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
 */function wh(t){let e=[];for(let[a,n]of Object.entries(t))Array.isArray(n)?n.forEach(r=>{e.push(encodeURIComponent(a)+"="+encodeURIComponent(r))}):e.push(encodeURIComponent(a)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function Go(t){let e={};return t.replace(/^\?/,"").split("&").forEach(n=>{if(n){let[r,i]=n.split("=");e[decodeURIComponent(r)]=decodeURIComponent(i)}}),e}function jo(t){let e=t.indexOf("?");if(!e)return"";let a=t.indexOf("#",e);return t.substring(e,a>0?a:void 0)}/**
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
 */function rL(t,e){let a=new gv(t,e);return a.subscribe.bind(a)}var gv=class{constructor(e,a){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=a,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(a=>{a.next(e)})}error(e){this.forEachObserver(a=>{a.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,a,n){let r;if(e===void 0&&a===void 0&&n===void 0)throw new Error("Missing Observer.");rP(e,["next","error","complete"])?r=e:r={next:e,error:a,complete:n},r.next===void 0&&(r.next=pv),r.error===void 0&&(r.error=pv),r.complete===void 0&&(r.complete=pv);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch{}}),this.observers.push(r),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let a=0;a<this.observers.length;a++)this.sendOne(a,e)}sendOne(e,a){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{a(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function rP(t,e){if(typeof t!="object"||t===null)return!1;for(let a of e)if(a in t&&typeof t[a]=="function")return!0;return!1}function pv(){}/**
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
 */var AV=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function ht(t){return t&&t._delegate?t._delegate:t}var Qa=class{constructor(e,a,n){this.name=e,this.instanceFactory=a,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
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
 */var us="[DEFAULT]";/**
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
 */var bv=class{constructor(e,a){this.name=e,this.container=a,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let a=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(a)){let n=new xh;if(this.instancesDeferred.set(a,n),this.isInitialized(a)||this.shouldAutoInitialize())try{let r=this.getOrInitializeService({instanceIdentifier:a});r&&n.resolve(r)}catch{}}return this.instancesDeferred.get(a).promise}getImmediate(e){let a=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(this.isInitialized(a)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:a})}catch(r){if(n)return null;throw r}else{if(n)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(sP(e))try{this.getOrInitializeService({instanceIdentifier:us})}catch{}for(let[a,n]of this.instancesDeferred.entries()){let r=this.normalizeInstanceIdentifier(a);try{let i=this.getOrInitializeService({instanceIdentifier:r});n.resolve(i)}catch{}}}}clearInstance(e=us){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(a=>"INTERNAL"in a).map(a=>a.INTERNAL.delete()),...e.filter(a=>"_delete"in a).map(a=>a._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=us){return this.instances.has(e)}getOptions(e=us){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:a={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let r=this.getOrInitializeService({instanceIdentifier:n,options:a});for(let[i,s]of this.instancesDeferred.entries()){let l=this.normalizeInstanceIdentifier(i);n===l&&s.resolve(r)}return r}onInit(e,a){let n=this.normalizeInstanceIdentifier(a),r=this.onInitCallbacks.get(n)??new Set;r.add(e),this.onInitCallbacks.set(n,r);let i=this.instances.get(n);return i&&e(i,n),()=>{r.delete(e)}}invokeOnInitCallbacks(e,a){let n=this.onInitCallbacks.get(a);if(n)for(let r of n)try{r(e,a)}catch{}}getOrInitializeService({instanceIdentifier:e,options:a={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:iP(e),options:a}),this.instances.set(e,n),this.instancesOptions.set(e,a),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=us){return this.component?this.component.multipleInstances?e:us:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function iP(t){return t===us?void 0:t}function sP(t){return t.instantiationMode==="EAGER"}/**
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
 */var Sh=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let a=this.getProvider(e.name);if(a.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);a.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let a=new bv(e,this);return this.providers.set(e,a),a}getProviders(){return Array.from(this.providers.values())}};/**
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
 */var oP=[],pe;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(pe||(pe={}));var lP={debug:pe.DEBUG,verbose:pe.VERBOSE,info:pe.INFO,warn:pe.WARN,error:pe.ERROR,silent:pe.SILENT},uP=pe.INFO,cP={[pe.DEBUG]:"log",[pe.VERBOSE]:"log",[pe.INFO]:"info",[pe.WARN]:"warn",[pe.ERROR]:"error"},dP=(t,e,...a)=>{if(e<t.logLevel)return;let n=new Date().toISOString(),r=cP[e];if(r)console[r](`[${n}]  ${t.name}:`,...a);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},fi=class{constructor(e){this.name=e,this._logLevel=uP,this._logHandler=dP,this._userLogHandler=null,oP.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in pe))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?lP[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,pe.DEBUG,...e),this._logHandler(this,pe.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,pe.VERBOSE,...e),this._logHandler(this,pe.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,pe.INFO,...e),this._logHandler(this,pe.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,pe.WARN,...e),this._logHandler(this,pe.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,pe.ERROR,...e),this._logHandler(this,pe.ERROR,...e)}};var fP=(t,e)=>e.some(a=>t instanceof a),iL,sL;function hP(){return iL||(iL=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function pP(){return sL||(sL=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var oL=new WeakMap,Sv=new WeakMap,lL=new WeakMap,wv=new WeakMap,Cv=new WeakMap;function mP(t){let e=new Promise((a,n)=>{let r=()=>{t.removeEventListener("success",i),t.removeEventListener("error",s)},i=()=>{a(kn(t.result)),r()},s=()=>{n(t.error),r()};t.addEventListener("success",i),t.addEventListener("error",s)});return e.then(a=>{a instanceof IDBCursor&&oL.set(a,t)}).catch(()=>{}),Cv.set(e,t),e}function gP(t){if(Sv.has(t))return;let e=new Promise((a,n)=>{let r=()=>{t.removeEventListener("complete",i),t.removeEventListener("error",s),t.removeEventListener("abort",s)},i=()=>{a(),r()},s=()=>{n(t.error||new DOMException("AbortError","AbortError")),r()};t.addEventListener("complete",i),t.addEventListener("error",s),t.addEventListener("abort",s)});Sv.set(t,e)}var _v={get(t,e,a){if(t instanceof IDBTransaction){if(e==="done")return Sv.get(t);if(e==="objectStoreNames")return t.objectStoreNames||lL.get(t);if(e==="store")return a.objectStoreNames[1]?void 0:a.objectStore(a.objectStoreNames[0])}return kn(t[e])},set(t,e,a){return t[e]=a,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function uL(t){_v=t(_v)}function yP(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...a){let n=t.call(_h(this),e,...a);return lL.set(n,e.sort?e.sort():[e]),kn(n)}:pP().includes(t)?function(...e){return t.apply(_h(this),e),kn(oL.get(this))}:function(...e){return kn(t.apply(_h(this),e))}}function vP(t){return typeof t=="function"?yP(t):(t instanceof IDBTransaction&&gP(t),fP(t,hP())?new Proxy(t,_v):t)}function kn(t){if(t instanceof IDBRequest)return mP(t);if(wv.has(t))return wv.get(t);let e=vP(t);return e!==t&&(wv.set(t,e),Cv.set(e,t)),e}var _h=t=>Cv.get(t);function dL(t,e,{blocked:a,upgrade:n,blocking:r,terminated:i}={}){let s=indexedDB.open(t,e),l=kn(s);return n&&s.addEventListener("upgradeneeded",u=>{n(kn(s.result),u.oldVersion,u.newVersion,kn(s.transaction),u)}),a&&s.addEventListener("blocked",u=>a(u.oldVersion,u.newVersion,u)),l.then(u=>{i&&u.addEventListener("close",()=>i()),r&&u.addEventListener("versionchange",c=>r(c.oldVersion,c.newVersion,c))}).catch(()=>{}),l}var IP=["get","getKey","getAll","getAllKeys","count"],xP=["put","add","delete","clear"],Lv=new Map;function cL(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Lv.get(e))return Lv.get(e);let a=e.replace(/FromIndex$/,""),n=e!==a,r=xP.includes(a);if(!(a in(n?IDBIndex:IDBObjectStore).prototype)||!(r||IP.includes(a)))return;let i=async function(s,...l){let u=this.transaction(s,r?"readwrite":"readonly"),c=u.store;return n&&(c=c.index(l.shift())),(await Promise.all([c[a](...l),r&&u.done]))[0]};return Lv.set(e,i),i}uL(t=>({...t,get:(e,a,n)=>cL(e,a)||t.get(e,a,n),has:(e,a)=>!!cL(e,a)||t.has(e,a)}));/**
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
 */var Ev=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(a=>{if(bP(a)){let n=a.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(a=>a).join(" ")}};function bP(t){return t.getComponent()?.type==="VERSION"}var Av="@firebase/app",fL="0.14.6";/**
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
 */var cr=new fi("@firebase/app"),wP="@firebase/app-compat",SP="@firebase/analytics-compat",_P="@firebase/analytics",CP="@firebase/app-check-compat",LP="@firebase/app-check",TP="@firebase/auth",EP="@firebase/auth-compat",AP="@firebase/database",kP="@firebase/data-connect",RP="@firebase/database-compat",DP="@firebase/functions",PP="@firebase/functions-compat",NP="@firebase/installations",MP="@firebase/installations-compat",OP="@firebase/messaging",VP="@firebase/messaging-compat",BP="@firebase/performance",UP="@firebase/performance-compat",FP="@firebase/remote-config",zP="@firebase/remote-config-compat",qP="@firebase/storage",HP="@firebase/storage-compat",GP="@firebase/firestore",jP="@firebase/ai",KP="@firebase/firestore-compat",WP="firebase",XP="12.6.0";/**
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
 */var QP="[DEFAULT]",YP={[Av]:"fire-core",[wP]:"fire-core-compat",[_P]:"fire-analytics",[SP]:"fire-analytics-compat",[LP]:"fire-app-check",[CP]:"fire-app-check-compat",[TP]:"fire-auth",[EP]:"fire-auth-compat",[AP]:"fire-rtdb",[kP]:"fire-data-connect",[RP]:"fire-rtdb-compat",[DP]:"fire-fn",[PP]:"fire-fn-compat",[NP]:"fire-iid",[MP]:"fire-iid-compat",[OP]:"fire-fcm",[VP]:"fire-fcm-compat",[BP]:"fire-perf",[UP]:"fire-perf-compat",[FP]:"fire-rc",[zP]:"fire-rc-compat",[qP]:"fire-gcs",[HP]:"fire-gcs-compat",[GP]:"fire-fst",[KP]:"fire-fst-compat",[jP]:"fire-vertex","fire-js":"fire-js",[WP]:"fire-js-all"};/**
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
 */var kv=new Map,ZP=new Map,Rv=new Map;function hL(t,e){try{t.container.addComponent(e)}catch(a){cr.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,a)}}function hi(t){let e=t.name;if(Rv.has(e))return cr.debug(`There were multiple attempts to register component ${e}.`),!1;Rv.set(e,t);for(let a of kv.values())hL(a,t);for(let a of ZP.values())hL(a,t);return!0}function Ch(t,e){let a=t.container.getProvider("heartbeat").getImmediate({optional:!0});return a&&a.triggerHeartbeat(),t.container.getProvider(e)}function Aa(t){return t==null?!1:t.settings!==void 0}/**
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
 */var JP={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},cs=new ur("app","Firebase",JP);/**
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
 */var Dv=class{constructor(e,a,n){this._isDeleted=!1,this._options={...e},this._config={...a},this._name=a.name,this._automaticDataCollectionEnabled=a.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new Qa("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw cs.create("app-deleted",{appName:this._name})}};/**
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
 */var Ko=XP;function Mv(t,e={}){let a=t;typeof e!="object"&&(e={name:e});let n={name:QP,automaticDataCollectionEnabled:!0,...e},r=n.name;if(typeof r!="string"||!r)throw cs.create("bad-app-name",{appName:String(r)});if(a||(a=QC()),!a)throw cs.create("no-options");let i=kv.get(r);if(i){if(di(a,i.options)&&di(n,i.config))return i;throw cs.create("duplicate-app",{appName:r})}let s=new Sh(r);for(let u of Rv.values())s.addComponent(u);let l=new Dv(a,n,s);return kv.set(r,l),l}function cn(t,e,a){let n=YP[t]??t;a&&(n+=`-${a}`);let r=n.match(/\s|\//),i=e.match(/\s|\//);if(r||i){let s=[`Unable to register library "${n}" with version "${e}":`];r&&s.push(`library name "${n}" contains illegal characters (whitespace or "/")`),r&&i&&s.push("and"),i&&s.push(`version name "${e}" contains illegal characters (whitespace or "/")`),cr.warn(s.join(" "));return}hi(new Qa(`${n}-version`,()=>({library:n,version:e}),"VERSION"))}/**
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
 */var $P="firebase-heartbeat-database",eN=1,ec="firebase-heartbeat-store",Tv=null;function yL(){return Tv||(Tv=dL($P,eN,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(ec)}catch(a){console.warn(a)}}}}).catch(t=>{throw cs.create("idb-open",{originalErrorMessage:t.message})})),Tv}async function tN(t){try{let a=(await yL()).transaction(ec),n=await a.objectStore(ec).get(vL(t));return await a.done,n}catch(e){if(e instanceof Ea)cr.warn(e.message);else{let a=cs.create("idb-get",{originalErrorMessage:e?.message});cr.warn(a.message)}}}async function pL(t,e){try{let n=(await yL()).transaction(ec,"readwrite");await n.objectStore(ec).put(e,vL(t)),await n.done}catch(a){if(a instanceof Ea)cr.warn(a.message);else{let n=cs.create("idb-set",{originalErrorMessage:a?.message});cr.warn(n.message)}}}function vL(t){return`${t.name}!${t.options.appId}`}/**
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
 */var aN=1024,nN=30,Pv=class{constructor(e){this.container=e,this._heartbeatsCache=null;let a=this.container.getProvider("app").getImmediate();this._storage=new Nv(a),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){try{let a=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),n=mL();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===n||this._heartbeatsCache.heartbeats.some(r=>r.date===n))return;if(this._heartbeatsCache.heartbeats.push({date:n,agent:a}),this._heartbeatsCache.heartbeats.length>nN){let r=iN(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(r,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){cr.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=mL(),{heartbeatsToSend:a,unsentEntries:n}=rN(this._heartbeatsCache.heartbeats),r=yv(JSON.stringify({version:2,heartbeats:a}));return this._heartbeatsCache.lastSentHeartbeatDate=e,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(e){return cr.warn(e),""}}};function mL(){return new Date().toISOString().substring(0,10)}function rN(t,e=aN){let a=[],n=t.slice();for(let r of t){let i=a.find(s=>s.agent===r.agent);if(i){if(i.dates.push(r.date),gL(a)>e){i.dates.pop();break}}else if(a.push({agent:r.agent,dates:[r.date]}),gL(a)>e){a.pop();break}n=n.slice(1)}return{heartbeatsToSend:a,unsentEntries:n}}var Nv=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return xv()?nL().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let a=await tN(this.app);return a?.heartbeats?a:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return pL(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return pL(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}else return}};function gL(t){return yv(JSON.stringify({version:2,heartbeats:t})).length}function iN(t){if(t.length===0)return-1;let e=0,a=t[0].date;for(let n=1;n<t.length;n++)t[n].date<a&&(a=t[n].date,e=n);return e}/**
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
 */function sN(t){hi(new Qa("platform-logger",e=>new Ev(e),"PRIVATE")),hi(new Qa("heartbeat",e=>new Pv(e),"PRIVATE")),cn(Av,fL,t),cn(Av,fL,"esm2020"),cn("fire-js","")}sN("");/**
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
 */function PL(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var NL=PL,ML=new ur("auth","Firebase",PL());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ah=new fi("@firebase/auth");function uN(t,...e){Ah.logLevel<=pe.WARN&&Ah.warn(`Auth (${Ko}): ${t}`,...e)}function Th(t,...e){Ah.logLevel<=pe.ERROR&&Ah.error(`Auth (${Ko}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dr(t,...e){throw nI(t,...e)}function Wo(t,...e){return nI(t,...e)}function OL(t,e,a){let n={...NL(),[e]:a};return new ur("auth","Firebase",n).create(e,{appName:t.name})}function gi(t){return OL(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function nI(t,...e){if(typeof t!="string"){let a=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=t.name),t._errorFactory.create(a,...n)}return ML.create(t,...e)}function te(t,e,...a){if(!t)throw nI(e,...a)}function Rn(t){let e="INTERNAL ASSERTION FAILED: "+t;throw Th(e),new Error(e)}function fs(t,e){t||Rn(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cN(){return IL()==="http:"||IL()==="https:"}function IL(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dN(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(cN()||$C()||"connection"in navigator)?navigator.onLine:!0}function fN(){if(typeof navigator>"u")return null;let t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hs=class{constructor(e,a){this.shortDelay=e,this.longDelay=a,fs(a>e,"Short delay should be less than long delay!"),this.isMobile=ZC()||eL()}get(){return dN()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hN(t,e){fs(t.emulator,"Emulator should always be set here");let{url:a}=t.emulator;return e?`${a}${e.startsWith("/")?e.slice(1):e}`:a}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kh=class{static initialize(e,a,n){this.fetchImpl=e,a&&(this.headersImpl=a),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Rn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Rn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Rn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pN={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mN=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],gN=new hs(3e4,6e4);function wt(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function ia(t,e,a,n,r={}){return VL(t,r,async()=>{let i={},s={};n&&(e==="GET"?s=n:i={body:JSON.stringify(n)});let l=wh({key:t.config.apiKey,...s}).slice(1),u=await t._getAdditionalHeaders();u["Content-Type"]="application/json",t.languageCode&&(u["X-Firebase-Locale"]=t.languageCode);let c={method:e,headers:u,...i};return JC()||(c.referrerPolicy="no-referrer"),t.emulatorConfig&&Ho(t.emulatorConfig.host)&&(c.credentials="include"),kh.fetch()(await BL(t,t.config.apiHost,a,l),c)})}async function VL(t,e,a){t._canInitEmulator=!1;let n={...pN,...e};try{let r=new zv(t),i=await Promise.race([a(),r.promise]);r.clearNetworkTimeout();let s=await i.json();if("needConfirmation"in s)throw ac(t,"account-exists-with-different-credential",s);if(i.ok&&!("errorMessage"in s))return s;{let l=i.ok?s.errorMessage:s.error.message,[u,c]=l.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw ac(t,"credential-already-in-use",s);if(u==="EMAIL_EXISTS")throw ac(t,"email-already-in-use",s);if(u==="USER_DISABLED")throw ac(t,"user-disabled",s);let f=n[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(c)throw OL(t,f,c);dr(t,f)}}catch(r){if(r instanceof Ea)throw r;dr(t,"network-request-failed",{message:String(r)})}}async function yi(t,e,a,n,r={}){let i=await ia(t,e,a,n,r);return"mfaPendingCredential"in i&&dr(t,"multi-factor-auth-required",{_serverResponse:i}),i}async function BL(t,e,a,n){let r=`${e}${a}?${n}`,i=t,s=i.config.emulator?hN(t.config,r):`${t.config.apiScheme}://${r}`;return mN.includes(a)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(s).toString():s}function yN(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var zv=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((a,n)=>{this.timer=setTimeout(()=>n(Wo(this.auth,"network-request-failed")),gN.get())})}};function ac(t,e,a){let n={appName:t.name};a.email&&(n.email=a.email),a.phoneNumber&&(n.phoneNumber=a.phoneNumber);let r=Wo(t,e,n);return r.customData._tokenResponse=a,r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xL(t){return t!==void 0&&t.enterprise!==void 0}var Rh=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let a of this.recaptchaEnforcementState)if(a.provider&&a.provider===e)return yN(a.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function UL(t,e){return ia(t,"GET","/v2/recaptchaConfig",wt(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function vN(t,e){return ia(t,"POST","/v1/accounts:delete",e)}async function Dh(t,e){return ia(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */async function FL(t,e=!1){let a=ht(t),n=await a.getIdToken(e),r=rI(n);te(r&&r.exp&&r.auth_time&&r.iat,a.auth,"internal-error");let i=typeof r.firebase=="object"?r.firebase:void 0,s=i?.sign_in_provider;return{claims:r,token:n,authTime:nc(Ov(r.auth_time)),issuedAtTime:nc(Ov(r.iat)),expirationTime:nc(Ov(r.exp)),signInProvider:s||null,signInSecondFactor:i?.sign_in_second_factor||null}}function Ov(t){return Number(t)*1e3}function rI(t){let[e,a,n]=t.split(".");if(e===void 0||a===void 0||n===void 0)return Th("JWT malformed, contained fewer than 3 sections"),null;try{let r=bh(a);return r?JSON.parse(r):(Th("Failed to decode base64 JWT payload"),null)}catch(r){return Th("Caught error parsing JWT payload as JSON",r?.toString()),null}}function bL(t){let e=rI(t);return te(e,"internal-error"),te(typeof e.exp<"u","internal-error"),te(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function oc(t,e,a=!1){if(a)return e;try{return await e}catch(n){throw n instanceof Ea&&IN(n)&&t.auth.currentUser===t&&await t.auth.signOut(),n}}function IN({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qv=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){let a=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),a}else{this.errorBackoff=3e4;let n=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,n)}}schedule(e=!1){if(!this.isRunning)return;let a=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},a)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */async function Ph(t){let e=t.auth,a=await t.getIdToken(),n=await oc(t,Dh(e,{idToken:a}));te(n?.users.length,e,"internal-error");let r=n.users[0];t._notifyReloadListener(r);let i=r.providerUserInfo?.length?qL(r.providerUserInfo):[],s=xN(t.providerData,i),l=t.isAnonymous,u=!(t.email&&r.passwordHash)&&!s?.length,c=l?u:!1,f={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:s,metadata:new lc(r.createdAt,r.lastLoginAt),isAnonymous:c};Object.assign(t,f)}async function zL(t){let e=ht(t);await Ph(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function xN(t,e){return[...t.filter(n=>!e.some(r=>r.providerId===n.providerId)),...e]}function qL(t){return t.map(({providerId:e,...a})=>({providerId:e,uid:a.rawId||"",displayName:a.displayName||null,email:a.email||null,phoneNumber:a.phoneNumber||null,photoURL:a.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function bN(t,e){let a=await VL(t,{},async()=>{let n=wh({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:r,apiKey:i}=t.config,s=await BL(t,r,"/v1/token",`key=${i}`),l=await t._getAdditionalHeaders();l["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:l,body:n};return t.emulatorConfig&&Ho(t.emulatorConfig.host)&&(u.credentials="include"),kh.fetch()(s,u)});return{accessToken:a.access_token,expiresIn:a.expires_in,refreshToken:a.refresh_token}}async function wN(t,e){return ia(t,"POST","/v2/accounts:revokeToken",wt(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rc=class t{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){te(e.idToken,"internal-error"),te(typeof e.idToken<"u","internal-error"),te(typeof e.refreshToken<"u","internal-error");let a="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):bL(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,a)}updateFromIdToken(e){te(e.length!==0,"internal-error");let a=bL(e);this.updateTokensAndExpiration(e,null,a)}async getToken(e,a=!1){return!a&&this.accessToken&&!this.isExpired?this.accessToken:(te(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,a){let{accessToken:n,refreshToken:r,expiresIn:i}=await bN(e,a);this.updateTokensAndExpiration(n,r,Number(i))}updateTokensAndExpiration(e,a,n){this.refreshToken=a||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,a){let{refreshToken:n,accessToken:r,expirationTime:i}=a,s=new t;return n&&(te(typeof n=="string","internal-error",{appName:e}),s.refreshToken=n),r&&(te(typeof r=="string","internal-error",{appName:e}),s.accessToken=r),i&&(te(typeof i=="number","internal-error",{appName:e}),s.expirationTime=i),s}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new t,this.toJSON())}_performRefresh(){return Rn("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pi(t,e){te(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}var mi=class t{constructor({uid:e,auth:a,stsTokenManager:n,...r}){this.providerId="firebase",this.proactiveRefresh=new qv(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=a,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new lc(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){let a=await oc(this,this.stsTokenManager.getToken(this.auth,e));return te(a,this.auth,"internal-error"),this.accessToken!==a&&(this.accessToken=a,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),a}getIdTokenResult(e){return FL(this,e)}reload(){return zL(this)}_assign(e){this!==e&&(te(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(a=>({...a})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let a=new t({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return a.metadata._copy(this.metadata),a}_onReload(e){te(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,a=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),a&&await Ph(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Aa(this.auth.app))return Promise.reject(gi(this.auth));let e=await this.getIdToken();return await oc(this,vN(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,a){let n=a.displayName??void 0,r=a.email??void 0,i=a.phoneNumber??void 0,s=a.photoURL??void 0,l=a.tenantId??void 0,u=a._redirectEventId??void 0,c=a.createdAt??void 0,f=a.lastLoginAt??void 0,{uid:p,emailVerified:m,isAnonymous:g,providerData:A,stsTokenManager:k}=a;te(p&&k,e,"internal-error");let T=rc.fromJSON(this.name,k);te(typeof p=="string",e,"internal-error"),pi(n,e.name),pi(r,e.name),te(typeof m=="boolean",e,"internal-error"),te(typeof g=="boolean",e,"internal-error"),pi(i,e.name),pi(s,e.name),pi(l,e.name),pi(u,e.name),pi(c,e.name),pi(f,e.name);let b=new t({uid:p,auth:e,email:r,emailVerified:m,displayName:n,isAnonymous:g,photoURL:s,phoneNumber:i,tenantId:l,stsTokenManager:T,createdAt:c,lastLoginAt:f});return A&&Array.isArray(A)&&(b.providerData=A.map(v=>({...v}))),u&&(b._redirectEventId=u),b}static async _fromIdTokenResponse(e,a,n=!1){let r=new rc;r.updateFromServerResponse(a);let i=new t({uid:a.localId,auth:e,stsTokenManager:r,isAnonymous:n});return await Ph(i),i}static async _fromGetAccountInfoResponse(e,a,n){let r=a.users[0];te(r.localId!==void 0,"internal-error");let i=r.providerUserInfo!==void 0?qL(r.providerUserInfo):[],s=!(r.email&&r.passwordHash)&&!i?.length,l=new rc;l.updateFromIdToken(n);let u=new t({uid:r.localId,auth:e,stsTokenManager:l,isAnonymous:s}),c={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:i,metadata:new lc(r.createdAt,r.lastLoginAt),isAnonymous:!(r.email&&r.passwordHash)&&!i?.length};return Object.assign(u,c),u}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wL=new Map;function ds(t){fs(t instanceof Function,"Expected a class definition");let e=wL.get(t);return e?(fs(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,wL.set(t,e),e)}/**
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
 */var Nh=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,a){this.storage[e]=a}async _get(e){let a=this.storage[e];return a===void 0?null:a}async _remove(e){delete this.storage[e]}_addListener(e,a){}_removeListener(e,a){}};Nh.type="NONE";var Qo=Nh;/**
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
 */function Vv(t,e,a){return`firebase:${t}:${e}:${a}`}var Mh=class t{constructor(e,a,n){this.persistence=e,this.auth=a,this.userKey=n;let{config:r,name:i}=this.auth;this.fullUserKey=Vv(this.userKey,r.apiKey,i),this.fullPersistenceKey=Vv("persistence",r.apiKey,i),this.boundEventHandler=a._onStorageEvent.bind(a),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let a=await Dh(this.auth,{idToken:e}).catch(()=>{});return a?mi._fromGetAccountInfoResponse(this.auth,a,e):null}return mi._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let a=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,a)return this.setCurrentUser(a)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,a,n="authUser"){if(!a.length)return new t(ds(Qo),e,n);let r=(await Promise.all(a.map(async c=>{if(await c._isAvailable())return c}))).filter(c=>c),i=r[0]||ds(Qo),s=Vv(n,e.config.apiKey,e.name),l=null;for(let c of a)try{let f=await c._get(s);if(f){let p;if(typeof f=="string"){let m=await Dh(e,{idToken:f}).catch(()=>{});if(!m)break;p=await mi._fromGetAccountInfoResponse(e,m,f)}else p=mi._fromJSON(e,f);c!==i&&(l=p),i=c;break}}catch{}let u=r.filter(c=>c._shouldAllowMigration);return!i._shouldAllowMigration||!u.length?new t(i,e,n):(i=u[0],l&&await i._set(s,l.toJSON()),await Promise.all(a.map(async c=>{if(c!==i)try{await c._remove(s)}catch{}})),new t(i,e,n))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function SL(t){let e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(HL(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(SN(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(jL(e))return"Blackberry";if(KL(e))return"Webos";if(_N(e))return"Safari";if((e.includes("chrome/")||CN(e))&&!e.includes("edge/"))return"Chrome";if(GL(e))return"Android";{let a=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=t.match(a);if(n?.length===2)return n[1]}return"Other"}function SN(t=Xt()){return/firefox\//i.test(t)}function _N(t=Xt()){let e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function CN(t=Xt()){return/crios\//i.test(t)}function HL(t=Xt()){return/iemobile/i.test(t)}function GL(t=Xt()){return/android/i.test(t)}function jL(t=Xt()){return/blackberry/i.test(t)}function KL(t=Xt()){return/webos/i.test(t)}function LN(t=Xt()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function TN(){return tL()&&document.documentMode===10}function EN(t=Xt()){return LN(t)||GL(t)||KL(t)||jL(t)||/windows phone/i.test(t)||HL(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function WL(t,e=[]){let a;switch(t){case"Browser":a=SL(Xt());break;case"Worker":a=`${SL(Xt())}-${t}`;break;default:a=t}let n=e.length?e.join(","):"FirebaseCore-web";return`${a}/JsCore/${Ko}/${n}`}/**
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
 */var Hv=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,a){let n=i=>new Promise((s,l)=>{try{let u=e(i);s(u)}catch(u){l(u)}});n.onAbort=a,this.queue.push(n);let r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let a=[];try{for(let n of this.queue)await n(e),n.onAbort&&a.push(n.onAbort)}catch(n){a.reverse();for(let r of a)try{r()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n?.message})}}};/**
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
 */async function AN(t,e={}){return ia(t,"GET","/v2/passwordPolicy",wt(t,e))}/**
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
 */var kN=6,Gv=class{constructor(e){let a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=a.minPasswordLength??kN,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let a={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,a),this.validatePasswordCharacterOptions(e,a),a.isValid&&(a.isValid=a.meetsMinPasswordLength??!0),a.isValid&&(a.isValid=a.meetsMaxPasswordLength??!0),a.isValid&&(a.isValid=a.containsLowercaseLetter??!0),a.isValid&&(a.isValid=a.containsUppercaseLetter??!0),a.isValid&&(a.isValid=a.containsNumericCharacter??!0),a.isValid&&(a.isValid=a.containsNonAlphanumericCharacter??!0),a}validatePasswordLengthOptions(e,a){let n=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;n&&(a.meetsMinPasswordLength=e.length>=n),r&&(a.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,a){this.updatePasswordCharacterOptionsStatuses(a,!1,!1,!1,!1);let n;for(let r=0;r<e.length;r++)n=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(a,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,a,n,r,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=a)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jv=class{constructor(e,a,n,r){this.app=e,this.heartbeatServiceProvider=a,this.appCheckServiceProvider=n,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Oh(this),this.idTokenSubscription=new Oh(this),this.beforeStateQueue=new Hv(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=ML,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,a){return a&&(this._popupRedirectResolver=ds(a)),this._initializationPromise=this.queue(async()=>{if(!this._deleted&&(this.persistenceManager=await Mh.create(this,e),this._resolvePersistenceManagerAvailable?.(),!this._deleted)){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(a),this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let a=await Dh(this,{idToken:e}),n=await mi._fromGetAccountInfoResponse(this,a,e);await this.directlySetCurrentUser(n)}catch(a){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",a),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(Aa(this.app)){let i=this.app.settings.authIdToken;return i?new Promise(s=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(i).then(s,s))}):this.directlySetCurrentUser(null)}let a=await this.assertedPersistence.getCurrentUser(),n=a,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let i=this.redirectUser?._redirectEventId,s=n?._redirectEventId,l=await this.tryRedirectSignIn(e);(!i||i===s)&&l?.user&&(n=l.user,r=!0)}if(!n)return this.directlySetCurrentUser(null);if(!n._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(n)}catch(i){n=a,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(i))}return n?this.reloadAndSetCurrentUserOrClear(n):this.directlySetCurrentUser(null)}return te(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===n._redirectEventId?this.directlySetCurrentUser(n):this.reloadAndSetCurrentUserOrClear(n)}async tryRedirectSignIn(e){let a=null;try{a=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return a}async reloadAndSetCurrentUserOrClear(e){try{await Ph(e)}catch(a){if(a?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=fN()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Aa(this.app))return Promise.reject(gi(this));let a=e?ht(e):null;return a&&te(a.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(a&&a._clone(this))}async _updateCurrentUser(e,a=!1){if(!this._deleted)return e&&te(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),a||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Aa(this.app)?Promise.reject(gi(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Aa(this.app)?Promise.reject(gi(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(ds(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let a=this._getPasswordPolicyInternal();return a.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):a.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await AN(this),a=new Gv(e);this.tenantId===null?this._projectPasswordPolicy=a:this._tenantPasswordPolicies[this.tenantId]=a}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new ur("auth","Firebase",e())}onAuthStateChanged(e,a,n){return this.registerStateListener(this.authStateSubscription,e,a,n)}beforeAuthStateChanged(e,a){return this.beforeStateQueue.pushCallback(e,a)}onIdTokenChanged(e,a,n){return this.registerStateListener(this.idTokenSubscription,e,a,n)}authStateReady(){return new Promise((e,a)=>{if(this.currentUser)e();else{let n=this.onAuthStateChanged(()=>{n(),e()},a)}})}async revokeAccessToken(e){if(this.currentUser){let a=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:a};this.tenantId!=null&&(n.tenantId=this.tenantId),await wN(this,n)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,a){let n=await this.getOrInitRedirectPersistenceManager(a);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let a=e&&ds(e)||this._popupRedirectResolver;te(a,this,"argument-error"),this.redirectPersistenceManager=await Mh.create(this,[ds(a._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,a,n,r){if(this._deleted)return()=>{};let i=typeof a=="function"?a:a.next.bind(a),s=!1,l=this._isInitialized?Promise.resolve():this._initializationPromise;if(te(l,this,"internal-error"),l.then(()=>{s||i(this.currentUser)}),typeof a=="function"){let u=e.addObserver(a,n,r);return()=>{s=!0,u()}}else{let u=e.addObserver(a);return()=>{s=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return te(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=WL(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let a=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();a&&(e["X-Firebase-Client"]=a);let n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){if(Aa(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&uN(`Error while retrieving App Check token: ${e.error}`),e?.token}};function Is(t){return ht(t)}var Oh=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=rL(a=>this.observer=a)}get next(){return te(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var iI={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function RN(t){iI=t}function DN(t){return iI.loadJS(t)}function PN(){return iI.recaptchaEnterpriseScript}function NN(t){return`__${t}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kv=class{constructor(){this.enterprise=new Wv}ready(e){e()}execute(e,a){return Promise.resolve("token")}render(e,a){return""}},Wv=class{ready(e){e()}execute(e,a){return Promise.resolve("token")}render(e,a){return""}};var MN="recaptcha-enterprise",ic="NO_RECAPTCHA",Vh=class{constructor(e){this.type=MN,this.auth=Is(e)}async verify(e="verify",a=!1){async function n(i){if(!a){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(s,l)=>{UL(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)l(new Error("recaptcha Enterprise site key undefined"));else{let c=new Rh(u);return i.tenantId==null?i._agentRecaptchaConfig=c:i._tenantRecaptchaConfigs[i.tenantId]=c,s(c.siteKey)}}).catch(u=>{l(u)})})}function r(i,s,l){let u=window.grecaptcha;xL(u)?u.enterprise.ready(()=>{u.enterprise.execute(i,{action:e}).then(c=>{s(c)}).catch(()=>{s(ic)})}):l(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Kv().execute("siteKey",{action:"verify"}):new Promise((i,s)=>{n(this.auth).then(l=>{if(!a&&xL(window.grecaptcha))r(l,i,s);else{if(typeof window>"u"){s(new Error("RecaptchaVerifier is only supported in browser"));return}let u=PN();u.length!==0&&(u+=l),DN(u).then(()=>{r(l,i,s)}).catch(c=>{s(c)})}}).catch(l=>{s(l)})})}};async function tc(t,e,a,n=!1,r=!1){let i=new Vh(t),s;if(r)s=ic;else try{s=await i.verify(a)}catch{s=await i.verify(a,!0)}let l={...e};if(a==="mfaSmsEnrollment"||a==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in l){let u=l.phoneEnrollmentInfo.phoneNumber,c=l.phoneEnrollmentInfo.recaptchaToken;Object.assign(l,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:c,captchaResponse:s,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in l){let u=l.phoneSignInInfo.recaptchaToken;Object.assign(l,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:s,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return l}return n?Object.assign(l,{captchaResp:s}):Object.assign(l,{captchaResponse:s}),Object.assign(l,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(l,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),l}async function sc(t,e,a,n,r){if(r==="EMAIL_PASSWORD_PROVIDER")if(t._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let i=await tc(t,e,a,a==="getOobCode");return n(t,i)}else return n(t,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${a} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let s=await tc(t,e,a,a==="getOobCode");return n(t,s)}else return Promise.reject(i)});else if(r==="PHONE_PROVIDER")if(t._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let i=await tc(t,e,a);return n(t,i).catch(async s=>{if(t._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(s.code==="auth/missing-recaptcha-token"||s.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${a} flow.`);let l=await tc(t,e,a,!1,!0);return n(t,l)}return Promise.reject(s)})}else{let i=await tc(t,e,a,!1,!0);return n(t,i)}else return Promise.reject(r+" provider is not supported.")}async function ON(t){let e=Is(t),a=await UL(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),n=new Rh(a);e.tenantId==null?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,n.isAnyProviderEnabled()&&new Vh(e).verify()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sI(t,e){let a=Ch(t,"auth");if(a.isInitialized()){let r=a.getImmediate(),i=a.getOptions();if(di(i,e??{}))return r;dr(r,"already-initialized")}return a.initialize({options:e})}function VN(t,e){let a=e?.persistence||[],n=(Array.isArray(a)?a:[a]).map(ds);e?.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(n,e?.popupRedirectResolver)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ps=class{constructor(e,a){this.providerId=e,this.signInMethod=a}toJSON(){return Rn("not implemented")}_getIdTokenResponse(e){return Rn("not implemented")}_linkToIdToken(e,a){return Rn("not implemented")}_getReauthenticationResolver(e){return Rn("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function BN(t,e){return ia(t,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function UN(t,e){return yi(t,"POST","/v1/accounts:signInWithPassword",wt(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function FN(t,e){return yi(t,"POST","/v1/accounts:signInWithEmailLink",wt(t,e))}async function zN(t,e){return yi(t,"POST","/v1/accounts:signInWithEmailLink",wt(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uc=class t extends ps{constructor(e,a,n,r=null){super("password",n),this._email=e,this._password=a,this._tenantId=r}static _fromEmailAndPassword(e,a){return new t(e,a,"password")}static _fromEmailAndCode(e,a,n=null){return new t(e,a,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let a=typeof e=="string"?JSON.parse(e):e;if(a?.email&&a?.password){if(a.signInMethod==="password")return this._fromEmailAndPassword(a.email,a.password);if(a.signInMethod==="emailLink")return this._fromEmailAndCode(a.email,a.password,a.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let a={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return sc(e,a,"signInWithPassword",UN,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return FN(e,{email:this._email,oobCode:this._password});default:dr(e,"internal-error")}}async _linkToIdToken(e,a){switch(this.signInMethod){case"password":let n={idToken:a,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return sc(e,n,"signUpPassword",BN,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return zN(e,{idToken:a,email:this._email,oobCode:this._password});default:dr(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Xo(t,e){return yi(t,"POST","/v1/accounts:signInWithIdp",wt(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qN="http://localhost",ms=class t extends ps{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let a=new t(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(a.idToken=e.idToken),e.accessToken&&(a.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(a.nonce=e.nonce),e.pendingToken&&(a.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(a.accessToken=e.oauthToken,a.secret=e.oauthTokenSecret):dr("argument-error"),a}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let a=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:r,...i}=a;if(!n||!r)return null;let s=new t(n,r);return s.idToken=i.idToken||void 0,s.accessToken=i.accessToken||void 0,s.secret=i.secret,s.nonce=i.nonce,s.pendingToken=i.pendingToken||null,s}_getIdTokenResponse(e){let a=this.buildRequest();return Xo(e,a)}_linkToIdToken(e,a){let n=this.buildRequest();return n.idToken=a,Xo(e,n)}_getReauthenticationResolver(e){let a=this.buildRequest();return a.autoCreate=!1,Xo(e,a)}buildRequest(){let e={requestUri:qN,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let a={};this.idToken&&(a.id_token=this.idToken),this.accessToken&&(a.access_token=this.accessToken),this.secret&&(a.oauth_token_secret=this.secret),a.providerId=this.providerId,this.nonce&&!this.pendingToken&&(a.nonce=this.nonce),e.postBody=wh(a)}return e}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _L(t,e){return ia(t,"POST","/v1/accounts:sendVerificationCode",wt(t,e))}async function HN(t,e){return yi(t,"POST","/v1/accounts:signInWithPhoneNumber",wt(t,e))}async function GN(t,e){let a=await yi(t,"POST","/v1/accounts:signInWithPhoneNumber",wt(t,e));if(a.temporaryProof)throw ac(t,"account-exists-with-different-credential",a);return a}var jN={USER_NOT_FOUND:"user-not-found"};async function KN(t,e){let a={...e,operation:"REAUTH"};return yi(t,"POST","/v1/accounts:signInWithPhoneNumber",wt(t,a),jN)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cc=class t extends ps{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,a){return new t({verificationId:e,verificationCode:a})}static _fromTokenResponse(e,a){return new t({phoneNumber:e,temporaryProof:a})}_getIdTokenResponse(e){return HN(e,this._makeVerificationRequest())}_linkToIdToken(e,a){return GN(e,{idToken:a,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return KN(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:a,verificationId:n,verificationCode:r}=this.params;return e&&a?{temporaryProof:e,phoneNumber:a}:{sessionInfo:n,code:r}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:a,verificationCode:n,phoneNumber:r,temporaryProof:i}=e;return!n&&!a&&!r&&!i?null:new t({verificationId:a,verificationCode:n,phoneNumber:r,temporaryProof:i})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function WN(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function XN(t){let e=Go(jo(t)).link,a=e?Go(jo(e)).deep_link_id:null,n=Go(jo(t)).deep_link_id;return(n?Go(jo(n)).link:null)||n||a||e||t}var Bh=class t{constructor(e){let a=Go(jo(e)),n=a.apiKey??null,r=a.oobCode??null,i=WN(a.mode??null);te(n&&r&&i,"argument-error"),this.apiKey=n,this.operation=i,this.code=r,this.continueUrl=a.continueUrl??null,this.languageCode=a.lang??null,this.tenantId=a.tenantId??null}static parseLink(e){let a=XN(e);try{return new t(a)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gs=class t{constructor(){this.providerId=t.PROVIDER_ID}static credential(e,a){return uc._fromEmailAndPassword(e,a)}static credentialWithLink(e,a){let n=Bh.parseLink(a);return te(n,"argument-error"),uc._fromEmailAndCode(e,n.code,n.tenantId)}};gs.PROVIDER_ID="password";gs.EMAIL_PASSWORD_SIGN_IN_METHOD="password";gs.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xv=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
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
 */var Yo=class extends Xv{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dc=class t extends Yo{constructor(){super("facebook.com")}static credential(e){return ms._fromParams({providerId:t.PROVIDER_ID,signInMethod:t.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return t.credentialFromTaggedObject(e)}static credentialFromError(e){return t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return t.credential(e.oauthAccessToken)}catch{return null}}};dc.FACEBOOK_SIGN_IN_METHOD="facebook.com";dc.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fc=class t extends Yo{constructor(){super("google.com"),this.addScope("profile")}static credential(e,a){return ms._fromParams({providerId:t.PROVIDER_ID,signInMethod:t.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:a})}static credentialFromResult(e){return t.credentialFromTaggedObject(e)}static credentialFromError(e){return t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:a,oauthAccessToken:n}=e;if(!a&&!n)return null;try{return t.credential(a,n)}catch{return null}}};fc.GOOGLE_SIGN_IN_METHOD="google.com";fc.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hc=class t extends Yo{constructor(){super("github.com")}static credential(e){return ms._fromParams({providerId:t.PROVIDER_ID,signInMethod:t.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return t.credentialFromTaggedObject(e)}static credentialFromError(e){return t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return t.credential(e.oauthAccessToken)}catch{return null}}};hc.GITHUB_SIGN_IN_METHOD="github.com";hc.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var pc=class t extends Yo{constructor(){super("twitter.com")}static credential(e,a){return ms._fromParams({providerId:t.PROVIDER_ID,signInMethod:t.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:a})}static credentialFromResult(e){return t.credentialFromTaggedObject(e)}static credentialFromError(e){return t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:a,oauthTokenSecret:n}=e;if(!a||!n)return null;try{return t.credential(a,n)}catch{return null}}};pc.TWITTER_SIGN_IN_METHOD="twitter.com";pc.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function QN(t,e){return yi(t,"POST","/v1/accounts:signUp",wt(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ys=class t{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,a,n,r=!1){let i=await mi._fromIdTokenResponse(e,n,r),s=CL(n);return new t({user:i,providerId:s,_tokenResponse:n,operationType:a})}static async _forOperation(e,a,n){await e._updateTokensIfNecessary(n,!0);let r=CL(n);return new t({user:e,providerId:r,_tokenResponse:n,operationType:a})}};function CL(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function oI(t){if(Aa(t.app))return Promise.reject(gi(t));let e=Is(t);if(await e._initializationPromise,e.currentUser?.isAnonymous)return new ys({user:e.currentUser,providerId:null,operationType:"signIn"});let a=await QN(e,{returnSecureToken:!0}),n=await ys._fromIdTokenResponse(e,"signIn",a,!0);return await e._updateCurrentUser(n.user),n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qv=class t extends Ea{constructor(e,a,n,r){super(a.code,a.message),this.operationType=n,this.user=r,Object.setPrototypeOf(this,t.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:a.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,a,n,r){return new t(e,a,n,r)}};function XL(t,e,a,n){return(e==="reauthenticate"?a._getReauthenticationResolver(t):a._getIdTokenResponse(t)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Qv._fromErrorAndOperation(t,i,e,n):i})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */async function YN(t,e,a=!1){let n=await oc(t,e._linkToIdToken(t.auth,await t.getIdToken()),a);return ys._forOperation(t,"link",n)}/**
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
 */async function ZN(t,e,a=!1){let{auth:n}=t;if(Aa(n.app))return Promise.reject(gi(n));let r="reauthenticate";try{let i=await oc(t,XL(n,r,e,t),a);te(i.idToken,n,"internal-error");let s=rI(i.idToken);te(s,n,"internal-error");let{sub:l}=s;return te(t.uid===l,n,"user-mismatch"),ys._forOperation(t,r,i)}catch(i){throw i?.code==="auth/user-not-found"&&dr(n,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function QL(t,e,a=!1){if(Aa(t.app))return Promise.reject(gi(t));let n="signIn",r=await XL(t,n,e),i=await ys._fromIdTokenResponse(t,n,r);return a||await t._updateCurrentUser(i.user),i}async function YL(t,e){return QL(Is(t),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */async function JN(t){let e=Is(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}function lI(t,e,a){return Aa(t.app)?Promise.reject(gi(t)):YL(ht(t),gs.credential(e,a)).catch(async n=>{throw n.code==="auth/password-does-not-meet-requirements"&&JN(t),n})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function uI(t,e,a,n){return ht(t).onAuthStateChanged(e,a,n)}function cI(t){return ht(t).signOut()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function LL(t,e){return ia(t,"POST","/v2/accounts/mfaEnrollment:start",wt(t,e))}function $N(t,e){return ia(t,"POST","/v2/accounts/mfaEnrollment:finalize",wt(t,e))}function eM(t,e){return ia(t,"POST","/v2/accounts/mfaEnrollment:start",wt(t,e))}function tM(t,e){return ia(t,"POST","/v2/accounts/mfaEnrollment:finalize",wt(t,e))}var Uh="__sak";/**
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
 */var Fh=class{constructor(e,a){this.storageRetriever=e,this.type=a}_isAvailable(){try{return this.storage?(this.storage.setItem(Uh,"1"),this.storage.removeItem(Uh),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,a){return this.storage.setItem(e,JSON.stringify(a)),Promise.resolve()}_get(e){let a=this.storage.getItem(e);return Promise.resolve(a?JSON.parse(a):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var aM=1e3,nM=10,zh=class extends Fh{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,a)=>this.onStorageEvent(e,a),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=EN(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let a of Object.keys(this.listeners)){let n=this.storage.getItem(a),r=this.localCache[a];n!==r&&e(a,r,n)}}onStorageEvent(e,a=!1){if(!e.key){this.forAllChangedKeys((s,l,u)=>{this.notifyListeners(s,u)});return}let n=e.key;a?this.detachListener():this.stopPolling();let r=()=>{let s=this.storage.getItem(n);!a&&this.localCache[n]===s||this.notifyListeners(n,s)},i=this.storage.getItem(n);TN()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,nM):r()}notifyListeners(e,a){this.localCache[e]=a;let n=this.listeners[e];if(n)for(let r of Array.from(n))r(a&&JSON.parse(a))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,a,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:a,newValue:n}),!0)})},aM)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,a){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(a)}_removeListener(e,a){this.listeners[e]&&(this.listeners[e].delete(a),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,a){await super._set(e,a),this.localCache[e]=JSON.stringify(a)}async _get(e){let a=await super._get(e);return this.localCache[e]=JSON.stringify(a),a}async _remove(e){await super._remove(e),delete this.localCache[e]}};zh.type="LOCAL";var dI=zh;/**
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
 */var rM=1e3;function Bv(t){let e=t.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),a=RegExp(`${e}=([^;]+)`);return document.cookie.match(a)?.[1]??null}function Uv(t){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${t.split(":")[3]}`}var Yv=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let a=new URL(`${window.location.origin}/__cookies__`);return a.searchParams.set("finalTarget",e),a}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,a){}async _get(e){if(!this._isAvailable())return null;let a=Uv(e);return window.cookieStore?(await window.cookieStore.get(a))?.value:Bv(a)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let n=Uv(e);document.cookie=`${n}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,a){if(!this._isAvailable())return;let n=Uv(e);if(window.cookieStore){let l=(c=>{let f=c.changed.find(m=>m.name===n);f&&a(f.value),c.deleted.find(m=>m.name===n)&&a(null)}),u=()=>window.cookieStore.removeEventListener("change",l);return this.listenerUnsubscribes.set(a,u),window.cookieStore.addEventListener("change",l)}let r=Bv(n),i=setInterval(()=>{let l=Bv(n);l!==r&&(a(l),r=l)},rM),s=()=>clearInterval(i);this.listenerUnsubscribes.set(a,s)}_removeListener(e,a){let n=this.listenerUnsubscribes.get(a);n&&(n(),this.listenerUnsubscribes.delete(a))}};Yv.type="COOKIE";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qh=class extends Fh{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,a){}_removeListener(e,a){}};qh.type="SESSION";var Zh=qh;/**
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
 */function iM(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(a){return{fulfilled:!1,reason:a}}}))}/**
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
 */var Hh=class t{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let a=this.receivers.find(r=>r.isListeningto(e));if(a)return a;let n=new t(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let a=e,{eventId:n,eventType:r,data:i}=a.data,s=this.handlersMap[r];if(!s?.size)return;a.ports[0].postMessage({status:"ack",eventId:n,eventType:r});let l=Array.from(s).map(async c=>c(a.origin,i)),u=await iM(l);a.ports[0].postMessage({status:"done",eventId:n,eventType:r,response:u})}_subscribe(e,a){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(a)}_unsubscribe(e,a){this.handlersMap[e]&&a&&this.handlersMap[e].delete(a),(!a||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Hh.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ZL(t="",e=10){let a="";for(let n=0;n<e;n++)a+=Math.floor(Math.random()*10);return t+a}/**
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
 */var Zv=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,a,n=50){let r=typeof MessageChannel<"u"?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let i,s;return new Promise((l,u)=>{let c=ZL("",20);r.port1.start();let f=setTimeout(()=>{u(new Error("unsupported_event"))},n);s={messageChannel:r,onMessage(p){let m=p;if(m.data.eventId===c)switch(m.data.status){case"ack":clearTimeout(f),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),l(m.data.response);break;default:clearTimeout(f),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(s),r.port1.addEventListener("message",s.onMessage),this.target.postMessage({eventType:e,eventId:c,data:a},[r.port2])}).finally(()=>{s&&this.removeMessageHandler(s)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function TL(){return window}/**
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
 */function JL(){return typeof TL().WorkerGlobalScope<"u"&&typeof TL().importScripts=="function"}async function sM(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function oM(){return navigator?.serviceWorker?.controller||null}function lM(){return JL()?self:null}/**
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
 */var $L="firebaseLocalStorageDb",uM=1,Gh="firebaseLocalStorage",eT="fbase_key",vs=class{constructor(e){this.request=e}toPromise(){return new Promise((e,a)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{a(this.request.error)})})}};function Jh(t,e){return t.transaction([Gh],e?"readwrite":"readonly").objectStore(Gh)}function cM(){let t=indexedDB.deleteDatabase($L);return new vs(t).toPromise()}function Jv(){let t=indexedDB.open($L,uM);return new Promise((e,a)=>{t.addEventListener("error",()=>{a(t.error)}),t.addEventListener("upgradeneeded",()=>{let n=t.result;try{n.createObjectStore(Gh,{keyPath:eT})}catch(r){a(r)}}),t.addEventListener("success",async()=>{let n=t.result;n.objectStoreNames.contains(Gh)?e(n):(n.close(),await cM(),e(await Jv()))})})}async function EL(t,e,a){let n=Jh(t,!0).put({[eT]:e,value:a});return new vs(n).toPromise()}async function dM(t,e){let a=Jh(t,!1).get(e),n=await new vs(a).toPromise();return n===void 0?null:n.value}function AL(t,e){let a=Jh(t,!0).delete(e);return new vs(a).toPromise()}var fM=800,hM=3,jh=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Jv(),this.db)}async _withRetries(e){let a=0;for(;;)try{let n=await this._openDb();return await e(n)}catch(n){if(a++>hM)throw n;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return JL()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Hh._getInstance(lM()),this.receiver._subscribe("keyChanged",async(e,a)=>({keyProcessed:(await this._poll()).includes(a.key)})),this.receiver._subscribe("ping",async(e,a)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await sM(),!this.activeServiceWorker)return;this.sender=new Zv(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||oM()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await Jv();return await EL(e,Uh,"1"),await AL(e,Uh),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,a){return this._withPendingWrite(async()=>(await this._withRetries(n=>EL(n,e,a)),this.localCache[e]=a,this.notifyServiceWorker(e)))}async _get(e){let a=await this._withRetries(n=>dM(n,e));return this.localCache[e]=a,a}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(a=>AL(a,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(r=>{let i=Jh(r,!1).getAll();return new vs(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let a=[],n=new Set;if(e.length!==0)for(let{fbase_key:r,value:i}of e)n.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(i)&&(this.notifyListeners(r,i),a.push(r));for(let r of Object.keys(this.localCache))this.localCache[r]&&!n.has(r)&&(this.notifyListeners(r,null),a.push(r));return a}notifyListeners(e,a){this.localCache[e]=a;let n=this.listeners[e];if(n)for(let r of Array.from(n))r(a)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),fM)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,a){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(a)}_removeListener(e,a){this.listeners[e]&&(this.listeners[e].delete(a),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};jh.type="LOCAL";var fI=jh;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kL(t,e){return ia(t,"POST","/v2/accounts/mfaSignIn:start",wt(t,e))}function pM(t,e){return ia(t,"POST","/v2/accounts/mfaSignIn:finalize",wt(t,e))}function mM(t,e){return ia(t,"POST","/v2/accounts/mfaSignIn:finalize",wt(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var e6=NN("rcb"),t6=new hs(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Eh="recaptcha";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function gM(t,e,a){if(!t._getRecaptchaConfig())try{await ON(t)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let n;if(typeof e=="string"?n={phoneNumber:e}:n=e,"session"in n){let r=n.session;if("phoneNumber"in n){te(r.type==="enroll",t,"internal-error");let i={idToken:r.credential,phoneEnrollmentInfo:{phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await sc(t,i,"mfaSmsEnrollment",async(c,f)=>{if(f.phoneEnrollmentInfo.captchaResponse===ic){te(a?.type===Eh,c,"argument-error");let p=await Fv(c,f,a);return LL(c,p)}return LL(c,f)},"PHONE_PROVIDER").catch(c=>Promise.reject(c))).phoneSessionInfo.sessionInfo}else{te(r.type==="signin",t,"internal-error");let i=n.multiFactorHint?.uid||n.multiFactorUid;te(i,t,"missing-multi-factor-info");let s={mfaPendingCredential:r.credential,mfaEnrollmentId:i,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await sc(t,s,"mfaSmsSignIn",async(f,p)=>{if(p.phoneSignInInfo.captchaResponse===ic){te(a?.type===Eh,f,"argument-error");let m=await Fv(f,p,a);return kL(f,m)}return kL(f,p)},"PHONE_PROVIDER").catch(f=>Promise.reject(f))).phoneResponseInfo.sessionInfo}}else{let r={phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await sc(t,r,"sendVerificationCode",async(u,c)=>{if(c.captchaResponse===ic){te(a?.type===Eh,u,"argument-error");let f=await Fv(u,c,a);return _L(u,f)}return _L(u,c)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).sessionInfo}}finally{a?._reset()}}async function Fv(t,e,a){te(a.type===Eh,t,"argument-error");let n=await a.verify();te(typeof n=="string",t,"argument-error");let r={...e};if("phoneEnrollmentInfo"in r){let i=r.phoneEnrollmentInfo.phoneNumber,s=r.phoneEnrollmentInfo.captchaResponse,l=r.phoneEnrollmentInfo.clientType,u=r.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(r,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:n,captchaResponse:s,clientType:l,recaptchaVersion:u}}),r}else if("phoneSignInInfo"in r){let i=r.phoneSignInInfo.captchaResponse,s=r.phoneSignInInfo.clientType,l=r.phoneSignInInfo.recaptchaVersion;return Object.assign(r,{phoneSignInInfo:{recaptchaToken:n,captchaResponse:i,clientType:s,recaptchaVersion:l}}),r}else return Object.assign(r,{recaptchaToken:n}),r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mc=class t{constructor(e){this.providerId=t.PROVIDER_ID,this.auth=Is(e)}verifyPhoneNumber(e,a){return gM(this.auth,e,ht(a))}static credential(e,a){return cc._fromVerification(e,a)}static credentialFromResult(e){let a=e;return t.credentialFromTaggedObject(a)}static credentialFromError(e){return t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:a,temporaryProof:n}=e;return a&&n?cc._fromTokenResponse(a,n):null}};mc.PROVIDER_ID="phone";mc.PHONE_SIGN_IN_METHOD="phone";/**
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
 */var gc=class extends ps{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Xo(e,this._buildIdpRequest())}_linkToIdToken(e,a){return Xo(e,this._buildIdpRequest(a))}_getReauthenticationResolver(e){return Xo(e,this._buildIdpRequest())}_buildIdpRequest(e){let a={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(a.idToken=e),a}};function yM(t){return QL(t.auth,new gc(t),t.bypassAuthState)}function vM(t){let{auth:e,user:a}=t;return te(a,e,"internal-error"),ZN(a,new gc(t),t.bypassAuthState)}async function IM(t){let{auth:e,user:a}=t;return te(a,e,"internal-error"),YN(a,new gc(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $v=class{constructor(e,a,n,r,i=!1){this.auth=e,this.resolver=n,this.user=r,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(a)?a:[a]}execute(){return new Promise(async(e,a)=>{this.pendingPromise={resolve:e,reject:a};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){let{urlResponse:a,sessionId:n,postBody:r,tenantId:i,error:s,type:l}=e;if(s){this.reject(s);return}let u={auth:this.auth,requestUri:a,sessionId:n,tenantId:i||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(u))}catch(c){this.reject(c)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return yM;case"linkViaPopup":case"linkViaRedirect":return IM;case"reauthViaPopup":case"reauthViaRedirect":return vM;default:dr(this.auth,"internal-error")}}resolve(e){fs(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){fs(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xM=new hs(2e3,1e4);var eI=class t extends $v{constructor(e,a,n,r,i){super(e,a,r,i),this.provider=n,this.authWindow=null,this.pollId=null,t.currentPopupAction&&t.currentPopupAction.cancel(),t.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return te(e,this.auth,"internal-error"),e}async onExecution(){fs(this.filter.length===1,"Popup operations only handle one event");let e=ZL();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(a=>{this.reject(a)}),this.resolver._isIframeWebStorageSupported(this.auth,a=>{a||this.reject(Wo(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(Wo(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,t.currentPopupAction=null}pollUserCancellation(){let e=()=>{if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Wo(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,xM.get())};e()}};eI.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var a6=600*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var n6=new hs(3e4,6e4);/**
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
 */var r6=new hs(5e3,15e3);/**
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
 */var i6=encodeURIComponent("fac");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kh=class{constructor(e){this.factorId=e}_process(e,a,n){switch(a.type){case"enroll":return this._finalizeEnroll(e,a.credential,n);case"signin":return this._finalizeSignIn(e,a.credential);default:return Rn("unexpected MultiFactorSessionType")}}},tI=class t extends Kh{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new t(e)}_finalizeEnroll(e,a,n){return $N(e,{idToken:a,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,a){return pM(e,{mfaPendingCredential:a,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Wh=class{constructor(){}static assertion(e){return tI._fromCredential(e)}};Wh.FACTOR_ID="phone";var Xh=class{static assertionForEnrollment(e,a){return Qh._fromSecret(e,a)}static assertionForSignIn(e,a){return Qh._fromEnrollmentId(e,a)}static async generateSecret(e){let a=e;te(typeof a.user?.auth<"u","internal-error");let n=await eM(a.user.auth,{idToken:a.credential,totpEnrollmentInfo:{}});return Yh._fromStartTotpMfaEnrollmentResponse(n,a.user.auth)}};Xh.FACTOR_ID="totp";var Qh=class t extends Kh{constructor(e,a,n){super("totp"),this.otp=e,this.enrollmentId=a,this.secret=n}static _fromSecret(e,a){return new t(a,void 0,e)}static _fromEnrollmentId(e,a){return new t(a,e)}async _finalizeEnroll(e,a,n){return te(typeof this.secret<"u",e,"argument-error"),tM(e,{idToken:a,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,a){te(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let n={verificationCode:this.otp};return mM(e,{mfaPendingCredential:a,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}},Yh=class t{constructor(e,a,n,r,i,s,l){this.sessionInfo=s,this.auth=l,this.secretKey=e,this.hashingAlgorithm=a,this.codeLength=n,this.codeIntervalSeconds=r,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,a){return new t(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,a)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,a){let n=!1;return(Lh(e)||Lh(a))&&(n=!0),n&&(Lh(e)&&(e=this.auth.currentUser?.email||"unknownuser"),Lh(a)&&(a=this.auth.name)),`otpauth://totp/${a}:${e}?secret=${this.secretKey}&issuer=${a}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Lh(t){return typeof t>"u"||t?.length===0}var RL="@firebase/auth",DL="1.11.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var aI=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let a=this.auth.onIdTokenChanged(n=>{e(n?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,a),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let a=this.internalListeners.get(e);a&&(this.internalListeners.delete(e),a(),this.updateProactiveRefresh())}assertAuthConfigured(){te(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bM(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function wM(t){hi(new Qa("auth",(e,{options:a})=>{let n=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:s,authDomain:l}=n.options;te(s&&!s.includes(":"),"invalid-api-key",{appName:n.name});let u={apiKey:s,authDomain:l,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:WL(t)},c=new jv(n,r,i,u);return VN(c,a),c},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,a,n)=>{e.getProvider("auth-internal").initialize()})),hi(new Qa("auth-internal",e=>{let a=Is(e.getProvider("auth").getImmediate());return(n=>new aI(n))(a)},"PRIVATE").setInstantiationMode("EXPLICIT")),cn(RL,DL,bM(t)),cn(RL,DL,"esm2020")}/**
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
 */var SM=300,s6=YC("authIdTokenMaxAge")||SM;function _M(){return document.getElementsByTagName("head")?.[0]??document}RN({loadJS(t){return new Promise((e,a)=>{let n=document.createElement("script");n.setAttribute("src",t),n.onload=e,n.onerror=r=>{let i=Wo("internal-error");i.customData=r,a(i)},n.type="text/javascript",n.charset="UTF-8",_M().appendChild(n)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});wM("Browser");var tT=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},aT={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var fr,hI;(function(){var t;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(x,y){function w(){}w.prototype=y.prototype,x.F=y.prototype,x.prototype=new w,x.prototype.constructor=x,x.D=function(C,E,R){for(var _=Array(arguments.length-2),re=2;re<arguments.length;re++)_[re-2]=arguments[re];return y.prototype[E].apply(C,_)}}function a(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(n,a),n.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function r(x,y,w){w||(w=0);let C=Array(16);if(typeof y=="string")for(var E=0;E<16;++E)C[E]=y.charCodeAt(w++)|y.charCodeAt(w++)<<8|y.charCodeAt(w++)<<16|y.charCodeAt(w++)<<24;else for(E=0;E<16;++E)C[E]=y[w++]|y[w++]<<8|y[w++]<<16|y[w++]<<24;y=x.g[0],w=x.g[1],E=x.g[2];let R=x.g[3],_;_=y+(R^w&(E^R))+C[0]+3614090360&4294967295,y=w+(_<<7&4294967295|_>>>25),_=R+(E^y&(w^E))+C[1]+3905402710&4294967295,R=y+(_<<12&4294967295|_>>>20),_=E+(w^R&(y^w))+C[2]+606105819&4294967295,E=R+(_<<17&4294967295|_>>>15),_=w+(y^E&(R^y))+C[3]+3250441966&4294967295,w=E+(_<<22&4294967295|_>>>10),_=y+(R^w&(E^R))+C[4]+4118548399&4294967295,y=w+(_<<7&4294967295|_>>>25),_=R+(E^y&(w^E))+C[5]+1200080426&4294967295,R=y+(_<<12&4294967295|_>>>20),_=E+(w^R&(y^w))+C[6]+2821735955&4294967295,E=R+(_<<17&4294967295|_>>>15),_=w+(y^E&(R^y))+C[7]+4249261313&4294967295,w=E+(_<<22&4294967295|_>>>10),_=y+(R^w&(E^R))+C[8]+1770035416&4294967295,y=w+(_<<7&4294967295|_>>>25),_=R+(E^y&(w^E))+C[9]+2336552879&4294967295,R=y+(_<<12&4294967295|_>>>20),_=E+(w^R&(y^w))+C[10]+4294925233&4294967295,E=R+(_<<17&4294967295|_>>>15),_=w+(y^E&(R^y))+C[11]+2304563134&4294967295,w=E+(_<<22&4294967295|_>>>10),_=y+(R^w&(E^R))+C[12]+1804603682&4294967295,y=w+(_<<7&4294967295|_>>>25),_=R+(E^y&(w^E))+C[13]+4254626195&4294967295,R=y+(_<<12&4294967295|_>>>20),_=E+(w^R&(y^w))+C[14]+2792965006&4294967295,E=R+(_<<17&4294967295|_>>>15),_=w+(y^E&(R^y))+C[15]+1236535329&4294967295,w=E+(_<<22&4294967295|_>>>10),_=y+(E^R&(w^E))+C[1]+4129170786&4294967295,y=w+(_<<5&4294967295|_>>>27),_=R+(w^E&(y^w))+C[6]+3225465664&4294967295,R=y+(_<<9&4294967295|_>>>23),_=E+(y^w&(R^y))+C[11]+643717713&4294967295,E=R+(_<<14&4294967295|_>>>18),_=w+(R^y&(E^R))+C[0]+3921069994&4294967295,w=E+(_<<20&4294967295|_>>>12),_=y+(E^R&(w^E))+C[5]+3593408605&4294967295,y=w+(_<<5&4294967295|_>>>27),_=R+(w^E&(y^w))+C[10]+38016083&4294967295,R=y+(_<<9&4294967295|_>>>23),_=E+(y^w&(R^y))+C[15]+3634488961&4294967295,E=R+(_<<14&4294967295|_>>>18),_=w+(R^y&(E^R))+C[4]+3889429448&4294967295,w=E+(_<<20&4294967295|_>>>12),_=y+(E^R&(w^E))+C[9]+568446438&4294967295,y=w+(_<<5&4294967295|_>>>27),_=R+(w^E&(y^w))+C[14]+3275163606&4294967295,R=y+(_<<9&4294967295|_>>>23),_=E+(y^w&(R^y))+C[3]+4107603335&4294967295,E=R+(_<<14&4294967295|_>>>18),_=w+(R^y&(E^R))+C[8]+1163531501&4294967295,w=E+(_<<20&4294967295|_>>>12),_=y+(E^R&(w^E))+C[13]+2850285829&4294967295,y=w+(_<<5&4294967295|_>>>27),_=R+(w^E&(y^w))+C[2]+4243563512&4294967295,R=y+(_<<9&4294967295|_>>>23),_=E+(y^w&(R^y))+C[7]+1735328473&4294967295,E=R+(_<<14&4294967295|_>>>18),_=w+(R^y&(E^R))+C[12]+2368359562&4294967295,w=E+(_<<20&4294967295|_>>>12),_=y+(w^E^R)+C[5]+4294588738&4294967295,y=w+(_<<4&4294967295|_>>>28),_=R+(y^w^E)+C[8]+2272392833&4294967295,R=y+(_<<11&4294967295|_>>>21),_=E+(R^y^w)+C[11]+1839030562&4294967295,E=R+(_<<16&4294967295|_>>>16),_=w+(E^R^y)+C[14]+4259657740&4294967295,w=E+(_<<23&4294967295|_>>>9),_=y+(w^E^R)+C[1]+2763975236&4294967295,y=w+(_<<4&4294967295|_>>>28),_=R+(y^w^E)+C[4]+1272893353&4294967295,R=y+(_<<11&4294967295|_>>>21),_=E+(R^y^w)+C[7]+4139469664&4294967295,E=R+(_<<16&4294967295|_>>>16),_=w+(E^R^y)+C[10]+3200236656&4294967295,w=E+(_<<23&4294967295|_>>>9),_=y+(w^E^R)+C[13]+681279174&4294967295,y=w+(_<<4&4294967295|_>>>28),_=R+(y^w^E)+C[0]+3936430074&4294967295,R=y+(_<<11&4294967295|_>>>21),_=E+(R^y^w)+C[3]+3572445317&4294967295,E=R+(_<<16&4294967295|_>>>16),_=w+(E^R^y)+C[6]+76029189&4294967295,w=E+(_<<23&4294967295|_>>>9),_=y+(w^E^R)+C[9]+3654602809&4294967295,y=w+(_<<4&4294967295|_>>>28),_=R+(y^w^E)+C[12]+3873151461&4294967295,R=y+(_<<11&4294967295|_>>>21),_=E+(R^y^w)+C[15]+530742520&4294967295,E=R+(_<<16&4294967295|_>>>16),_=w+(E^R^y)+C[2]+3299628645&4294967295,w=E+(_<<23&4294967295|_>>>9),_=y+(E^(w|~R))+C[0]+4096336452&4294967295,y=w+(_<<6&4294967295|_>>>26),_=R+(w^(y|~E))+C[7]+1126891415&4294967295,R=y+(_<<10&4294967295|_>>>22),_=E+(y^(R|~w))+C[14]+2878612391&4294967295,E=R+(_<<15&4294967295|_>>>17),_=w+(R^(E|~y))+C[5]+4237533241&4294967295,w=E+(_<<21&4294967295|_>>>11),_=y+(E^(w|~R))+C[12]+1700485571&4294967295,y=w+(_<<6&4294967295|_>>>26),_=R+(w^(y|~E))+C[3]+2399980690&4294967295,R=y+(_<<10&4294967295|_>>>22),_=E+(y^(R|~w))+C[10]+4293915773&4294967295,E=R+(_<<15&4294967295|_>>>17),_=w+(R^(E|~y))+C[1]+2240044497&4294967295,w=E+(_<<21&4294967295|_>>>11),_=y+(E^(w|~R))+C[8]+1873313359&4294967295,y=w+(_<<6&4294967295|_>>>26),_=R+(w^(y|~E))+C[15]+4264355552&4294967295,R=y+(_<<10&4294967295|_>>>22),_=E+(y^(R|~w))+C[6]+2734768916&4294967295,E=R+(_<<15&4294967295|_>>>17),_=w+(R^(E|~y))+C[13]+1309151649&4294967295,w=E+(_<<21&4294967295|_>>>11),_=y+(E^(w|~R))+C[4]+4149444226&4294967295,y=w+(_<<6&4294967295|_>>>26),_=R+(w^(y|~E))+C[11]+3174756917&4294967295,R=y+(_<<10&4294967295|_>>>22),_=E+(y^(R|~w))+C[2]+718787259&4294967295,E=R+(_<<15&4294967295|_>>>17),_=w+(R^(E|~y))+C[9]+3951481745&4294967295,x.g[0]=x.g[0]+y&4294967295,x.g[1]=x.g[1]+(E+(_<<21&4294967295|_>>>11))&4294967295,x.g[2]=x.g[2]+E&4294967295,x.g[3]=x.g[3]+R&4294967295}n.prototype.v=function(x,y){y===void 0&&(y=x.length);let w=y-this.blockSize,C=this.C,E=this.h,R=0;for(;R<y;){if(E==0)for(;R<=w;)r(this,x,R),R+=this.blockSize;if(typeof x=="string"){for(;R<y;)if(C[E++]=x.charCodeAt(R++),E==this.blockSize){r(this,C),E=0;break}}else for(;R<y;)if(C[E++]=x[R++],E==this.blockSize){r(this,C),E=0;break}}this.h=E,this.o+=y},n.prototype.A=function(){var x=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);x[0]=128;for(var y=1;y<x.length-8;++y)x[y]=0;y=this.o*8;for(var w=x.length-8;w<x.length;++w)x[w]=y&255,y/=256;for(this.v(x),x=Array(16),y=0,w=0;w<4;++w)for(let C=0;C<32;C+=8)x[y++]=this.g[w]>>>C&255;return x};function i(x,y){var w=l;return Object.prototype.hasOwnProperty.call(w,x)?w[x]:w[x]=y(x)}function s(x,y){this.h=y;let w=[],C=!0;for(let E=x.length-1;E>=0;E--){let R=x[E]|0;C&&R==y||(w[E]=R,C=!1)}this.g=w}var l={};function u(x){return-128<=x&&x<128?i(x,function(y){return new s([y|0],y<0?-1:0)}):new s([x|0],x<0?-1:0)}function c(x){if(isNaN(x)||!isFinite(x))return p;if(x<0)return T(c(-x));let y=[],w=1;for(let C=0;x>=w;C++)y[C]=x/w|0,w*=4294967296;return new s(y,0)}function f(x,y){if(x.length==0)throw Error("number format error: empty string");if(y=y||10,y<2||36<y)throw Error("radix out of range: "+y);if(x.charAt(0)=="-")return T(f(x.substring(1),y));if(x.indexOf("-")>=0)throw Error('number format error: interior "-" character');let w=c(Math.pow(y,8)),C=p;for(let R=0;R<x.length;R+=8){var E=Math.min(8,x.length-R);let _=parseInt(x.substring(R,R+E),y);E<8?(E=c(Math.pow(y,E)),C=C.j(E).add(c(_))):(C=C.j(w),C=C.add(c(_)))}return C}var p=u(0),m=u(1),g=u(16777216);t=s.prototype,t.m=function(){if(k(this))return-T(this).m();let x=0,y=1;for(let w=0;w<this.g.length;w++){let C=this.i(w);x+=(C>=0?C:4294967296+C)*y,y*=4294967296}return x},t.toString=function(x){if(x=x||10,x<2||36<x)throw Error("radix out of range: "+x);if(A(this))return"0";if(k(this))return"-"+T(this).toString(x);let y=c(Math.pow(x,6));var w=this;let C="";for(;;){let E=L(w,y).g;w=b(w,E.j(y));let R=((w.g.length>0?w.g[0]:w.h)>>>0).toString(x);if(w=E,A(w))return R+C;for(;R.length<6;)R="0"+R;C=R+C}},t.i=function(x){return x<0?0:x<this.g.length?this.g[x]:this.h};function A(x){if(x.h!=0)return!1;for(let y=0;y<x.g.length;y++)if(x.g[y]!=0)return!1;return!0}function k(x){return x.h==-1}t.l=function(x){return x=b(this,x),k(x)?-1:A(x)?0:1};function T(x){let y=x.g.length,w=[];for(let C=0;C<y;C++)w[C]=~x.g[C];return new s(w,~x.h).add(m)}t.abs=function(){return k(this)?T(this):this},t.add=function(x){let y=Math.max(this.g.length,x.g.length),w=[],C=0;for(let E=0;E<=y;E++){let R=C+(this.i(E)&65535)+(x.i(E)&65535),_=(R>>>16)+(this.i(E)>>>16)+(x.i(E)>>>16);C=_>>>16,R&=65535,_&=65535,w[E]=_<<16|R}return new s(w,w[w.length-1]&-2147483648?-1:0)};function b(x,y){return x.add(T(y))}t.j=function(x){if(A(this)||A(x))return p;if(k(this))return k(x)?T(this).j(T(x)):T(T(this).j(x));if(k(x))return T(this.j(T(x)));if(this.l(g)<0&&x.l(g)<0)return c(this.m()*x.m());let y=this.g.length+x.g.length,w=[];for(var C=0;C<2*y;C++)w[C]=0;for(C=0;C<this.g.length;C++)for(let E=0;E<x.g.length;E++){let R=this.i(C)>>>16,_=this.i(C)&65535,re=x.i(E)>>>16,ae=x.i(E)&65535;w[2*C+2*E]+=_*ae,v(w,2*C+2*E),w[2*C+2*E+1]+=R*ae,v(w,2*C+2*E+1),w[2*C+2*E+1]+=_*re,v(w,2*C+2*E+1),w[2*C+2*E+2]+=R*re,v(w,2*C+2*E+2)}for(x=0;x<y;x++)w[x]=w[2*x+1]<<16|w[2*x];for(x=y;x<2*y;x++)w[x]=0;return new s(w,0)};function v(x,y){for(;(x[y]&65535)!=x[y];)x[y+1]+=x[y]>>>16,x[y]&=65535,y++}function S(x,y){this.g=x,this.h=y}function L(x,y){if(A(y))throw Error("division by zero");if(A(x))return new S(p,p);if(k(x))return y=L(T(x),y),new S(T(y.g),T(y.h));if(k(y))return y=L(x,T(y)),new S(T(y.g),y.h);if(x.g.length>30){if(k(x)||k(y))throw Error("slowDivide_ only works with positive integers.");for(var w=m,C=y;C.l(x)<=0;)w=M(w),C=M(C);var E=z(w,1),R=z(C,1);for(C=z(C,2),w=z(w,2);!A(C);){var _=R.add(C);_.l(x)<=0&&(E=E.add(w),R=_),C=z(C,1),w=z(w,1)}return y=b(x,E.j(y)),new S(E,y)}for(E=p;x.l(y)>=0;){for(w=Math.max(1,Math.floor(x.m()/y.m())),C=Math.ceil(Math.log(w)/Math.LN2),C=C<=48?1:Math.pow(2,C-48),R=c(w),_=R.j(y);k(_)||_.l(x)>0;)w-=C,R=c(w),_=R.j(y);A(R)&&(R=m),E=E.add(R),x=b(x,_)}return new S(E,x)}t.B=function(x){return L(this,x).h},t.and=function(x){let y=Math.max(this.g.length,x.g.length),w=[];for(let C=0;C<y;C++)w[C]=this.i(C)&x.i(C);return new s(w,this.h&x.h)},t.or=function(x){let y=Math.max(this.g.length,x.g.length),w=[];for(let C=0;C<y;C++)w[C]=this.i(C)|x.i(C);return new s(w,this.h|x.h)},t.xor=function(x){let y=Math.max(this.g.length,x.g.length),w=[];for(let C=0;C<y;C++)w[C]=this.i(C)^x.i(C);return new s(w,this.h^x.h)};function M(x){let y=x.g.length+1,w=[];for(let C=0;C<y;C++)w[C]=x.i(C)<<1|x.i(C-1)>>>31;return new s(w,x.h)}function z(x,y){let w=y>>5;y%=32;let C=x.g.length-w,E=[];for(let R=0;R<C;R++)E[R]=y>0?x.i(R+w)>>>y|x.i(R+w+1)<<32-y:x.i(R+w);return new s(E,x.h)}n.prototype.digest=n.prototype.A,n.prototype.reset=n.prototype.u,n.prototype.update=n.prototype.v,hI=aT.Md5=n,s.prototype.add=s.prototype.add,s.prototype.multiply=s.prototype.j,s.prototype.modulo=s.prototype.B,s.prototype.compare=s.prototype.l,s.prototype.toNumber=s.prototype.m,s.prototype.toString=s.prototype.toString,s.prototype.getBits=s.prototype.i,s.fromNumber=c,s.fromString=f,fr=aT.Integer=s}).apply(typeof tT<"u"?tT:typeof self<"u"?self:typeof window<"u"?window:{});var $h=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},hr={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var pI,CM,Zo,mI,yc,ep,gI,yI,vI;(function(){var t,e=Object.defineProperty;function a(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof $h=="object"&&$h];for(var d=0;d<o.length;++d){var h=o[d];if(h&&h.Math==Math)return h}throw Error("Cannot find global object")}var n=a(this);function r(o,d){if(d)e:{var h=n;o=o.split(".");for(var I=0;I<o.length-1;I++){var P=o[I];if(!(P in h))break e;h=h[P]}o=o[o.length-1],I=h[o],d=d(I),d!=I&&d!=null&&e(h,o,{configurable:!0,writable:!0,value:d})}}r("Symbol.dispose",function(o){return o||Symbol("Symbol.dispose")}),r("Array.prototype.values",function(o){return o||function(){return this[Symbol.iterator]()}}),r("Object.entries",function(o){return o||function(d){var h=[],I;for(I in d)Object.prototype.hasOwnProperty.call(d,I)&&h.push([I,d[I]]);return h}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},s=this||self;function l(o){var d=typeof o;return d=="object"&&o!=null||d=="function"}function u(o,d,h){return o.call.apply(o.bind,arguments)}function c(o,d,h){return c=u,c.apply(null,arguments)}function f(o,d){var h=Array.prototype.slice.call(arguments,1);return function(){var I=h.slice();return I.push.apply(I,arguments),o.apply(this,I)}}function p(o,d){function h(){}h.prototype=d.prototype,o.Z=d.prototype,o.prototype=new h,o.prototype.constructor=o,o.Ob=function(I,P,N){for(var X=Array(arguments.length-2),de=2;de<arguments.length;de++)X[de-2]=arguments[de];return d.prototype[P].apply(I,X)}}var m=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?o=>o&&AsyncContext.Snapshot.wrap(o):o=>o;function g(o){let d=o.length;if(d>0){let h=Array(d);for(let I=0;I<d;I++)h[I]=o[I];return h}return[]}function A(o,d){for(let I=1;I<arguments.length;I++){let P=arguments[I];var h=typeof P;if(h=h!="object"?h:P?Array.isArray(P)?"array":h:"null",h=="array"||h=="object"&&typeof P.length=="number"){h=o.length||0;let N=P.length||0;o.length=h+N;for(let X=0;X<N;X++)o[h+X]=P[X]}else o.push(P)}}class k{constructor(d,h){this.i=d,this.j=h,this.h=0,this.g=null}get(){let d;return this.h>0?(this.h--,d=this.g,this.g=d.next,d.next=null):d=this.i(),d}}function T(o){s.setTimeout(()=>{throw o},0)}function b(){var o=x;let d=null;return o.g&&(d=o.g,o.g=o.g.next,o.g||(o.h=null),d.next=null),d}class v{constructor(){this.h=this.g=null}add(d,h){let I=S.get();I.set(d,h),this.h?this.h.next=I:this.g=I,this.h=I}}var S=new k(()=>new L,o=>o.reset());class L{constructor(){this.next=this.g=this.h=null}set(d,h){this.h=d,this.g=h,this.next=null}reset(){this.next=this.g=this.h=null}}let M,z=!1,x=new v,y=()=>{let o=Promise.resolve(void 0);M=()=>{o.then(w)}};function w(){for(var o;o=b();){try{o.h.call(o.g)}catch(h){T(h)}var d=S;d.j(o),d.h<100&&(d.h++,o.next=d.g,d.g=o)}z=!1}function C(){this.u=this.u,this.C=this.C}C.prototype.u=!1,C.prototype.dispose=function(){this.u||(this.u=!0,this.N())},C.prototype[Symbol.dispose]=function(){this.dispose()},C.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function E(o,d){this.type=o,this.g=this.target=d,this.defaultPrevented=!1}E.prototype.h=function(){this.defaultPrevented=!0};var R=(function(){if(!s.addEventListener||!Object.defineProperty)return!1;var o=!1,d=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let h=()=>{};s.addEventListener("test",h,d),s.removeEventListener("test",h,d)}catch{}return o})();function _(o){return/^[\s\xa0]*$/.test(o)}function re(o,d){E.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o&&this.init(o,d)}p(re,E),re.prototype.init=function(o,d){let h=this.type=o.type,I=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;this.target=o.target||o.srcElement,this.g=d,d=o.relatedTarget,d||(h=="mouseover"?d=o.fromElement:h=="mouseout"&&(d=o.toElement)),this.relatedTarget=d,I?(this.clientX=I.clientX!==void 0?I.clientX:I.pageX,this.clientY=I.clientY!==void 0?I.clientY:I.pageY,this.screenX=I.screenX||0,this.screenY=I.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=o.pointerType,this.state=o.state,this.i=o,o.defaultPrevented&&re.Z.h.call(this)},re.prototype.h=function(){re.Z.h.call(this);let o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var ae="closure_listenable_"+(Math.random()*1e6|0),Me=0;function xe(o,d,h,I,P){this.listener=o,this.proxy=null,this.src=d,this.type=h,this.capture=!!I,this.ha=P,this.key=++Me,this.da=this.fa=!1}function Le(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function we(o,d,h){for(let I in o)d.call(h,o[I],I,o)}function ot(o,d){for(let h in o)d.call(void 0,o[h],h,o)}function Fe(o){let d={};for(let h in o)d[h]=o[h];return d}let Je="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function lt(o,d){let h,I;for(let P=1;P<arguments.length;P++){I=arguments[P];for(h in I)o[h]=I[h];for(let N=0;N<Je.length;N++)h=Je[N],Object.prototype.hasOwnProperty.call(I,h)&&(o[h]=I[h])}}function W(o){this.src=o,this.g={},this.h=0}W.prototype.add=function(o,d,h,I,P){let N=o.toString();o=this.g[N],o||(o=this.g[N]=[],this.h++);let X=Ze(o,d,I,P);return X>-1?(d=o[X],h||(d.fa=!1)):(d=new xe(d,this.src,N,!!I,P),d.fa=h,o.push(d)),d};function ie(o,d){let h=d.type;if(h in o.g){var I=o.g[h],P=Array.prototype.indexOf.call(I,d,void 0),N;(N=P>=0)&&Array.prototype.splice.call(I,P,1),N&&(Le(d),o.g[h].length==0&&(delete o.g[h],o.h--))}}function Ze(o,d,h,I){for(let P=0;P<o.length;++P){let N=o[P];if(!N.da&&N.listener==d&&N.capture==!!h&&N.ha==I)return P}return-1}var $e="closure_lm_"+(Math.random()*1e6|0),Oa={};function sn(o,d,h,I,P){if(I&&I.once)return Va(o,d,h,I,P);if(Array.isArray(d)){for(let N=0;N<d.length;N++)sn(o,d[N],h,I,P);return null}return h=yn(h),o&&o[ae]?o.J(d,h,l(I)?!!I.capture:!!I,P):Kt(o,d,h,!1,I,P)}function Kt(o,d,h,I,P,N){if(!d)throw Error("Invalid event type");let X=l(P)?!!P.capture:!!P,de=Vt(o);if(de||(o[$e]=de=new W(o)),h=de.add(d,h,I,X,N),h.proxy)return h;if(I=qn(),h.proxy=I,I.src=o,I.listener=h,o.addEventListener)R||(P=X),P===void 0&&(P=!1),o.addEventListener(d.toString(),I,P);else if(o.attachEvent)o.attachEvent(Be(d.toString()),I);else if(o.addListener&&o.removeListener)o.addListener(I);else throw Error("addEventListener and attachEvent are unavailable.");return h}function qn(){function o(h){return d.call(o.src,o.listener,h)}let d=he;return o}function Va(o,d,h,I,P){if(Array.isArray(d)){for(let N=0;N<d.length;N++)Va(o,d[N],h,I,P);return null}return h=yn(h),o&&o[ae]?o.K(d,h,l(I)?!!I.capture:!!I,P):Kt(o,d,h,!0,I,P)}function j(o,d,h,I,P){if(Array.isArray(d))for(var N=0;N<d.length;N++)j(o,d[N],h,I,P);else I=l(I)?!!I.capture:!!I,h=yn(h),o&&o[ae]?(o=o.i,N=String(d).toString(),N in o.g&&(d=o.g[N],h=Ze(d,h,I,P),h>-1&&(Le(d[h]),Array.prototype.splice.call(d,h,1),d.length==0&&(delete o.g[N],o.h--)))):o&&(o=Vt(o))&&(d=o.g[d.toString()],o=-1,d&&(o=Ze(d,h,I,P)),(h=o>-1?d[o]:null)&&ne(h))}function ne(o){if(typeof o!="number"&&o&&!o.da){var d=o.src;if(d&&d[ae])ie(d.i,o);else{var h=o.type,I=o.proxy;d.removeEventListener?d.removeEventListener(h,I,o.capture):d.detachEvent?d.detachEvent(Be(h),I):d.addListener&&d.removeListener&&d.removeListener(I),(h=Vt(d))?(ie(h,o),h.h==0&&(h.src=null,d[$e]=null)):Le(o)}}}function Be(o){return o in Oa?Oa[o]:Oa[o]="on"+o}function he(o,d){if(o.da)o=!0;else{d=new re(d,this);let h=o.listener,I=o.ha||o.src;o.fa&&ne(o),o=h.call(I,d)}return o}function Vt(o){return o=o[$e],o instanceof W?o:null}var gn="__closure_events_fn_"+(Math.random()*1e9>>>0);function yn(o){return typeof o=="function"?o:(o[gn]||(o[gn]=function(d){return o.handleEvent(d)}),o[gn])}function Tt(){C.call(this),this.i=new W(this),this.M=this,this.G=null}p(Tt,C),Tt.prototype[ae]=!0,Tt.prototype.removeEventListener=function(o,d,h,I){j(this,o,d,h,I)};function Bt(o,d){var h,I=o.G;if(I)for(h=[];I;I=I.G)h.push(I);if(o=o.M,I=d.type||d,typeof d=="string")d=new E(d,o);else if(d instanceof E)d.target=d.target||o;else{var P=d;d=new E(I,o),lt(d,P)}P=!0;let N,X;if(h)for(X=h.length-1;X>=0;X--)N=d.g=h[X],P=vn(N,I,!0,d)&&P;if(N=d.g=o,P=vn(N,I,!0,d)&&P,P=vn(N,I,!1,d)&&P,h)for(X=0;X<h.length;X++)N=d.g=h[X],P=vn(N,I,!1,d)&&P}Tt.prototype.N=function(){if(Tt.Z.N.call(this),this.i){var o=this.i;for(let d in o.g){let h=o.g[d];for(let I=0;I<h.length;I++)Le(h[I]);delete o.g[d],o.h--}}this.G=null},Tt.prototype.J=function(o,d,h,I){return this.i.add(String(o),d,!1,h,I)},Tt.prototype.K=function(o,d,h,I){return this.i.add(String(o),d,!0,h,I)};function vn(o,d,h,I){if(d=o.i.g[String(d)],!d)return!0;d=d.concat();let P=!0;for(let N=0;N<d.length;++N){let X=d[N];if(X&&!X.da&&X.capture==h){let de=X.listener,It=X.ha||X.src;X.fa&&ie(o.i,X),P=de.call(It,I)!==!1&&P}}return P&&!I.defaultPrevented}function O(o,d){if(typeof o!="function")if(o&&typeof o.handleEvent=="function")o=c(o.handleEvent,o);else throw Error("Invalid listener argument");return Number(d)>2147483647?-1:s.setTimeout(o,d||0)}function fe(o){o.g=O(()=>{o.g=null,o.i&&(o.i=!1,fe(o))},o.l);let d=o.h;o.h=null,o.m.apply(null,d)}class In extends C{constructor(d,h){super(),this.m=d,this.l=h,this.h=null,this.i=!1,this.g=null}j(d){this.h=arguments,this.g?this.i=!0:fe(this)}N(){super.N(),this.g&&(s.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Vl(o){C.call(this),this.h=o,this.g={}}p(Vl,C);var ox=[];function lx(o){we(o.g,function(d,h){this.g.hasOwnProperty(h)&&ne(d)},o),o.g={}}Vl.prototype.N=function(){Vl.Z.N.call(this),lx(this)},Vl.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var fm=s.JSON.stringify,Tk=s.JSON.parse,Ek=class{stringify(o){return s.JSON.stringify(o,void 0)}parse(o){return s.JSON.parse(o,void 0)}};function ux(){}function cx(){}var Bl={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function hm(){E.call(this,"d")}p(hm,E);function pm(){E.call(this,"c")}p(pm,E);var Bi={},dx=null;function kd(){return dx=dx||new Tt}Bi.Ia="serverreachability";function fx(o){E.call(this,Bi.Ia,o)}p(fx,E);function Ul(o){let d=kd();Bt(d,new fx(d))}Bi.STAT_EVENT="statevent";function hx(o,d){E.call(this,Bi.STAT_EVENT,o),this.stat=d}p(hx,E);function ta(o){let d=kd();Bt(d,new hx(d,o))}Bi.Ja="timingevent";function px(o,d){E.call(this,Bi.Ja,o),this.size=d}p(px,E);function Fl(o,d){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return s.setTimeout(function(){o()},d)}function zl(){this.g=!0}zl.prototype.ua=function(){this.g=!1};function Ak(o,d,h,I,P,N){o.info(function(){if(o.g)if(N){var X="",de=N.split("&");for(let Oe=0;Oe<de.length;Oe++){var It=de[Oe].split("=");if(It.length>1){let Et=It[0];It=It[1];let bn=Et.split("_");X=bn.length>=2&&bn[1]=="type"?X+(Et+"="+It+"&"):X+(Et+"=redacted&")}}}else X=null;else X=N;return"XMLHTTP REQ ("+I+") [attempt "+P+"]: "+d+`
`+h+`
`+X})}function kk(o,d,h,I,P,N,X){o.info(function(){return"XMLHTTP RESP ("+I+") [ attempt "+P+"]: "+d+`
`+h+`
`+N+" "+X})}function Ws(o,d,h,I){o.info(function(){return"XMLHTTP TEXT ("+d+"): "+Dk(o,h)+(I?" "+I:"")})}function Rk(o,d){o.info(function(){return"TIMEOUT: "+d})}zl.prototype.info=function(){};function Dk(o,d){if(!o.g)return d;if(!d)return null;try{let N=JSON.parse(d);if(N){for(o=0;o<N.length;o++)if(Array.isArray(N[o])){var h=N[o];if(!(h.length<2)){var I=h[1];if(Array.isArray(I)&&!(I.length<1)){var P=I[0];if(P!="noop"&&P!="stop"&&P!="close")for(let X=1;X<I.length;X++)I[X]=""}}}}return fm(N)}catch{return d}}var Rd={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},mx={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},gx;function mm(){}p(mm,ux),mm.prototype.g=function(){return new XMLHttpRequest},gx=new mm;function ql(o){return encodeURIComponent(String(o))}function Pk(o){var d=1;o=o.split(":");let h=[];for(;d>0&&o.length;)h.push(o.shift()),d--;return o.length&&h.push(o.join(":")),h}function Rr(o,d,h,I){this.j=o,this.i=d,this.l=h,this.S=I||1,this.V=new Vl(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new yx}function yx(){this.i=null,this.g="",this.h=!1}var vx={},gm={};function ym(o,d,h){o.M=1,o.A=Pd(xn(d)),o.u=h,o.R=!0,Ix(o,null)}function Ix(o,d){o.F=Date.now(),Dd(o),o.B=xn(o.A);var h=o.B,I=o.S;Array.isArray(I)||(I=[String(I)]),Dx(h.i,"t",I),o.C=0,h=o.j.L,o.h=new yx,o.g=Yx(o.j,h?d:null,!o.u),o.P>0&&(o.O=new In(c(o.Y,o,o.g),o.P)),d=o.V,h=o.g,I=o.ba;var P="readystatechange";Array.isArray(P)||(P&&(ox[0]=P.toString()),P=ox);for(let N=0;N<P.length;N++){let X=sn(h,P[N],I||d.handleEvent,!1,d.h||d);if(!X)break;d.g[X.key]=X}d=o.J?Fe(o.J):{},o.u?(o.v||(o.v="POST"),d["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.B,o.v,o.u,d)):(o.v="GET",o.g.ea(o.B,o.v,null,d)),Ul(),Ak(o.i,o.v,o.B,o.l,o.S,o.u)}Rr.prototype.ba=function(o){o=o.target;let d=this.O;d&&Nr(o)==3?d.j():this.Y(o)},Rr.prototype.Y=function(o){try{if(o==this.g)e:{let de=Nr(this.g),It=this.g.ya(),Oe=this.g.ca();if(!(de<3)&&(de!=3||this.g&&(this.h.h||this.g.la()||Ux(this.g)))){this.K||de!=4||It==7||(It==8||Oe<=0?Ul(3):Ul(2)),vm(this);var d=this.g.ca();this.X=d;var h=Nk(this);if(this.o=d==200,kk(this.i,this.v,this.B,this.l,this.S,de,d),this.o){if(this.U&&!this.L){t:{if(this.g){var I,P=this.g;if((I=P.g?P.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!_(I)){var N=I;break t}}N=null}if(o=N)Ws(this.i,this.l,o,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Im(this,o);else{this.o=!1,this.m=3,ta(12),Ui(this),Hl(this);break e}}if(this.R){o=!0;let Et;for(;!this.K&&this.C<h.length;)if(Et=Mk(this,h),Et==gm){de==4&&(this.m=4,ta(14),o=!1),Ws(this.i,this.l,null,"[Incomplete Response]");break}else if(Et==vx){this.m=4,ta(15),Ws(this.i,this.l,h,"[Invalid Chunk]"),o=!1;break}else Ws(this.i,this.l,Et,null),Im(this,Et);if(xx(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),de!=4||h.length!=0||this.h.h||(this.m=1,ta(16),o=!1),this.o=this.o&&o,!o)Ws(this.i,this.l,h,"[Invalid Chunked Response]"),Ui(this),Hl(this);else if(h.length>0&&!this.W){this.W=!0;var X=this.j;X.g==this&&X.aa&&!X.P&&(X.j.info("Great, no buffering proxy detected. Bytes received: "+h.length),Lm(X),X.P=!0,ta(11))}}else Ws(this.i,this.l,h,null),Im(this,h);de==4&&Ui(this),this.o&&!this.K&&(de==4?Kx(this.j,this):(this.o=!1,Dd(this)))}else Qk(this.g),d==400&&h.indexOf("Unknown SID")>0?(this.m=3,ta(12)):(this.m=0,ta(13)),Ui(this),Hl(this)}}}catch{}};function Nk(o){if(!xx(o))return o.g.la();let d=Ux(o.g);if(d==="")return"";let h="",I=d.length,P=Nr(o.g)==4;if(!o.h.i){if(typeof TextDecoder>"u")return Ui(o),Hl(o),"";o.h.i=new s.TextDecoder}for(let N=0;N<I;N++)o.h.h=!0,h+=o.h.i.decode(d[N],{stream:!(P&&N==I-1)});return d.length=0,o.h.g+=h,o.C=0,o.h.g}function xx(o){return o.g?o.v=="GET"&&o.M!=2&&o.j.Aa:!1}function Mk(o,d){var h=o.C,I=d.indexOf(`
`,h);return I==-1?gm:(h=Number(d.substring(h,I)),isNaN(h)?vx:(I+=1,I+h>d.length?gm:(d=d.slice(I,I+h),o.C=I+h,d)))}Rr.prototype.cancel=function(){this.K=!0,Ui(this)};function Dd(o){o.T=Date.now()+o.H,bx(o,o.H)}function bx(o,d){if(o.D!=null)throw Error("WatchDog timer not null");o.D=Fl(c(o.aa,o),d)}function vm(o){o.D&&(s.clearTimeout(o.D),o.D=null)}Rr.prototype.aa=function(){this.D=null;let o=Date.now();o-this.T>=0?(Rk(this.i,this.B),this.M!=2&&(Ul(),ta(17)),Ui(this),this.m=2,Hl(this)):bx(this,this.T-o)};function Hl(o){o.j.I==0||o.K||Kx(o.j,o)}function Ui(o){vm(o);var d=o.O;d&&typeof d.dispose=="function"&&d.dispose(),o.O=null,lx(o.V),o.g&&(d=o.g,o.g=null,d.abort(),d.dispose())}function Im(o,d){try{var h=o.j;if(h.I!=0&&(h.g==o||xm(h.h,o))){if(!o.L&&xm(h.h,o)&&h.I==3){try{var I=h.Ba.g.parse(d)}catch{I=null}if(Array.isArray(I)&&I.length==3){var P=I;if(P[0]==0){e:if(!h.v){if(h.g)if(h.g.F+3e3<o.F)Ud(h),Vd(h);else break e;Cm(h),ta(18)}}else h.xa=P[1],0<h.xa-h.K&&P[2]<37500&&h.F&&h.A==0&&!h.C&&(h.C=Fl(c(h.Va,h),6e3));_x(h.h)<=1&&h.ta&&(h.ta=void 0)}else zi(h,11)}else if((o.L||h.g==o)&&Ud(h),!_(d))for(P=h.Ba.g.parse(d),d=0;d<P.length;d++){let Oe=P[d],Et=Oe[0];if(!(Et<=h.K))if(h.K=Et,Oe=Oe[1],h.I==2)if(Oe[0]=="c"){h.M=Oe[1],h.ba=Oe[2];let bn=Oe[3];bn!=null&&(h.ka=bn,h.j.info("VER="+h.ka));let qi=Oe[4];qi!=null&&(h.za=qi,h.j.info("SVER="+h.za));let Mr=Oe[5];Mr!=null&&typeof Mr=="number"&&Mr>0&&(I=1.5*Mr,h.O=I,h.j.info("backChannelRequestTimeoutMs_="+I)),I=h;let Or=o.g;if(Or){let zd=Or.g?Or.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(zd){var N=I.h;N.g||zd.indexOf("spdy")==-1&&zd.indexOf("quic")==-1&&zd.indexOf("h2")==-1||(N.j=N.l,N.g=new Set,N.h&&(bm(N,N.h),N.h=null))}if(I.G){let Tm=Or.g?Or.g.getResponseHeader("X-HTTP-Session-Id"):null;Tm&&(I.wa=Tm,ze(I.J,I.G,Tm))}}h.I=3,h.l&&h.l.ra(),h.aa&&(h.T=Date.now()-o.F,h.j.info("Handshake RTT: "+h.T+"ms")),I=h;var X=o;if(I.na=Qx(I,I.L?I.ba:null,I.W),X.L){Cx(I.h,X);var de=X,It=I.O;It&&(de.H=It),de.D&&(vm(de),Dd(de)),I.g=X}else Gx(I);h.i.length>0&&Bd(h)}else Oe[0]!="stop"&&Oe[0]!="close"||zi(h,7);else h.I==3&&(Oe[0]=="stop"||Oe[0]=="close"?Oe[0]=="stop"?zi(h,7):_m(h):Oe[0]!="noop"&&h.l&&h.l.qa(Oe),h.A=0)}}Ul(4)}catch{}}var Ok=class{constructor(o,d){this.g=o,this.map=d}};function wx(o){this.l=o||10,s.PerformanceNavigationTiming?(o=s.performance.getEntriesByType("navigation"),o=o.length>0&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(s.chrome&&s.chrome.loadTimes&&s.chrome.loadTimes()&&s.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function Sx(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function _x(o){return o.h?1:o.g?o.g.size:0}function xm(o,d){return o.h?o.h==d:o.g?o.g.has(d):!1}function bm(o,d){o.g?o.g.add(d):o.h=d}function Cx(o,d){o.h&&o.h==d?o.h=null:o.g&&o.g.has(d)&&o.g.delete(d)}wx.prototype.cancel=function(){if(this.i=Lx(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function Lx(o){if(o.h!=null)return o.i.concat(o.h.G);if(o.g!=null&&o.g.size!==0){let d=o.i;for(let h of o.g.values())d=d.concat(h.G);return d}return g(o.i)}var Tx=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Vk(o,d){if(o){o=o.split("&");for(let h=0;h<o.length;h++){let I=o[h].indexOf("="),P,N=null;I>=0?(P=o[h].substring(0,I),N=o[h].substring(I+1)):P=o[h],d(P,N?decodeURIComponent(N.replace(/\+/g," ")):"")}}}function Dr(o){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let d;o instanceof Dr?(this.l=o.l,Gl(this,o.j),this.o=o.o,this.g=o.g,jl(this,o.u),this.h=o.h,wm(this,Px(o.i)),this.m=o.m):o&&(d=String(o).match(Tx))?(this.l=!1,Gl(this,d[1]||"",!0),this.o=Kl(d[2]||""),this.g=Kl(d[3]||"",!0),jl(this,d[4]),this.h=Kl(d[5]||"",!0),wm(this,d[6]||"",!0),this.m=Kl(d[7]||"")):(this.l=!1,this.i=new Xl(null,this.l))}Dr.prototype.toString=function(){let o=[];var d=this.j;d&&o.push(Wl(d,Ex,!0),":");var h=this.g;return(h||d=="file")&&(o.push("//"),(d=this.o)&&o.push(Wl(d,Ex,!0),"@"),o.push(ql(h).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),h=this.u,h!=null&&o.push(":",String(h))),(h=this.h)&&(this.g&&h.charAt(0)!="/"&&o.push("/"),o.push(Wl(h,h.charAt(0)=="/"?Fk:Uk,!0))),(h=this.i.toString())&&o.push("?",h),(h=this.m)&&o.push("#",Wl(h,qk)),o.join("")},Dr.prototype.resolve=function(o){let d=xn(this),h=!!o.j;h?Gl(d,o.j):h=!!o.o,h?d.o=o.o:h=!!o.g,h?d.g=o.g:h=o.u!=null;var I=o.h;if(h)jl(d,o.u);else if(h=!!o.h){if(I.charAt(0)!="/")if(this.g&&!this.h)I="/"+I;else{var P=d.h.lastIndexOf("/");P!=-1&&(I=d.h.slice(0,P+1)+I)}if(P=I,P==".."||P==".")I="";else if(P.indexOf("./")!=-1||P.indexOf("/.")!=-1){I=P.lastIndexOf("/",0)==0,P=P.split("/");let N=[];for(let X=0;X<P.length;){let de=P[X++];de=="."?I&&X==P.length&&N.push(""):de==".."?((N.length>1||N.length==1&&N[0]!="")&&N.pop(),I&&X==P.length&&N.push("")):(N.push(de),I=!0)}I=N.join("/")}else I=P}return h?d.h=I:h=o.i.toString()!=="",h?wm(d,Px(o.i)):h=!!o.m,h&&(d.m=o.m),d};function xn(o){return new Dr(o)}function Gl(o,d,h){o.j=h?Kl(d,!0):d,o.j&&(o.j=o.j.replace(/:$/,""))}function jl(o,d){if(d){if(d=Number(d),isNaN(d)||d<0)throw Error("Bad port number "+d);o.u=d}else o.u=null}function wm(o,d,h){d instanceof Xl?(o.i=d,Hk(o.i,o.l)):(h||(d=Wl(d,zk)),o.i=new Xl(d,o.l))}function ze(o,d,h){o.i.set(d,h)}function Pd(o){return ze(o,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),o}function Kl(o,d){return o?d?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function Wl(o,d,h){return typeof o=="string"?(o=encodeURI(o).replace(d,Bk),h&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function Bk(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Ex=/[#\/\?@]/g,Uk=/[#\?:]/g,Fk=/[#\?]/g,zk=/[#\?@]/g,qk=/#/g;function Xl(o,d){this.h=this.g=null,this.i=o||null,this.j=!!d}function Fi(o){o.g||(o.g=new Map,o.h=0,o.i&&Vk(o.i,function(d,h){o.add(decodeURIComponent(d.replace(/\+/g," ")),h)}))}t=Xl.prototype,t.add=function(o,d){Fi(this),this.i=null,o=Xs(this,o);let h=this.g.get(o);return h||this.g.set(o,h=[]),h.push(d),this.h+=1,this};function Ax(o,d){Fi(o),d=Xs(o,d),o.g.has(d)&&(o.i=null,o.h-=o.g.get(d).length,o.g.delete(d))}function kx(o,d){return Fi(o),d=Xs(o,d),o.g.has(d)}t.forEach=function(o,d){Fi(this),this.g.forEach(function(h,I){h.forEach(function(P){o.call(d,P,I,this)},this)},this)};function Rx(o,d){Fi(o);let h=[];if(typeof d=="string")kx(o,d)&&(h=h.concat(o.g.get(Xs(o,d))));else for(o=Array.from(o.g.values()),d=0;d<o.length;d++)h=h.concat(o[d]);return h}t.set=function(o,d){return Fi(this),this.i=null,o=Xs(this,o),kx(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[d]),this.h+=1,this},t.get=function(o,d){return o?(o=Rx(this,o),o.length>0?String(o[0]):d):d};function Dx(o,d,h){Ax(o,d),h.length>0&&(o.i=null,o.g.set(Xs(o,d),g(h)),o.h+=h.length)}t.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],d=Array.from(this.g.keys());for(let I=0;I<d.length;I++){var h=d[I];let P=ql(h);h=Rx(this,h);for(let N=0;N<h.length;N++){let X=P;h[N]!==""&&(X+="="+ql(h[N])),o.push(X)}}return this.i=o.join("&")};function Px(o){let d=new Xl;return d.i=o.i,o.g&&(d.g=new Map(o.g),d.h=o.h),d}function Xs(o,d){return d=String(d),o.j&&(d=d.toLowerCase()),d}function Hk(o,d){d&&!o.j&&(Fi(o),o.i=null,o.g.forEach(function(h,I){let P=I.toLowerCase();I!=P&&(Ax(this,I),Dx(this,P,h))},o)),o.j=d}function Gk(o,d){let h=new zl;if(s.Image){let I=new Image;I.onload=f(Pr,h,"TestLoadImage: loaded",!0,d,I),I.onerror=f(Pr,h,"TestLoadImage: error",!1,d,I),I.onabort=f(Pr,h,"TestLoadImage: abort",!1,d,I),I.ontimeout=f(Pr,h,"TestLoadImage: timeout",!1,d,I),s.setTimeout(function(){I.ontimeout&&I.ontimeout()},1e4),I.src=o}else d(!1)}function jk(o,d){let h=new zl,I=new AbortController,P=setTimeout(()=>{I.abort(),Pr(h,"TestPingServer: timeout",!1,d)},1e4);fetch(o,{signal:I.signal}).then(N=>{clearTimeout(P),N.ok?Pr(h,"TestPingServer: ok",!0,d):Pr(h,"TestPingServer: server error",!1,d)}).catch(()=>{clearTimeout(P),Pr(h,"TestPingServer: error",!1,d)})}function Pr(o,d,h,I,P){try{P&&(P.onload=null,P.onerror=null,P.onabort=null,P.ontimeout=null),I(h)}catch{}}function Kk(){this.g=new Ek}function Nd(o){this.i=o.Sb||null,this.h=o.ab||!1}p(Nd,ux),Nd.prototype.g=function(){return new Md(this.i,this.h)};function Md(o,d){Tt.call(this),this.H=o,this.o=d,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}p(Md,Tt),t=Md.prototype,t.open=function(o,d){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=o,this.D=d,this.readyState=1,Yl(this)},t.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let d={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};o&&(d.body=o),(this.H||s).fetch(new Request(this.D,d)).then(this.Pa.bind(this),this.ga.bind(this))},t.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Ql(this)),this.readyState=0},t.Pa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,Yl(this)),this.g&&(this.readyState=3,Yl(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof s.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;Nx(this)}else o.text().then(this.Oa.bind(this),this.ga.bind(this))};function Nx(o){o.j.read().then(o.Ma.bind(o)).catch(o.ga.bind(o))}t.Ma=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var d=o.value?o.value:new Uint8Array(0);(d=this.B.decode(d,{stream:!o.done}))&&(this.response=this.responseText+=d)}o.done?Ql(this):Yl(this),this.readyState==3&&Nx(this)}},t.Oa=function(o){this.g&&(this.response=this.responseText=o,Ql(this))},t.Na=function(o){this.g&&(this.response=o,Ql(this))},t.ga=function(){this.g&&Ql(this)};function Ql(o){o.readyState=4,o.l=null,o.j=null,o.B=null,Yl(o)}t.setRequestHeader=function(o,d){this.A.append(o,d)},t.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},t.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],d=this.h.entries();for(var h=d.next();!h.done;)h=h.value,o.push(h[0]+": "+h[1]),h=d.next();return o.join(`\r
`)};function Yl(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(Md.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Mx(o){let d="";return we(o,function(h,I){d+=I,d+=":",d+=h,d+=`\r
`}),d}function Sm(o,d,h){e:{for(I in h){var I=!1;break e}I=!0}I||(h=Mx(h),typeof o=="string"?h!=null&&ql(h):ze(o,d,h))}function et(o){Tt.call(this),this.headers=new Map,this.L=o||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}p(et,Tt);var Wk=/^https?$/i,Xk=["POST","PUT"];t=et.prototype,t.Fa=function(o){this.H=o},t.ea=function(o,d,h,I){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);d=d?d.toUpperCase():"GET",this.D=o,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():gx.g(),this.g.onreadystatechange=m(c(this.Ca,this));try{this.B=!0,this.g.open(d,String(o),!0),this.B=!1}catch(N){Ox(this,N);return}if(o=h||"",h=new Map(this.headers),I)if(Object.getPrototypeOf(I)===Object.prototype)for(var P in I)h.set(P,I[P]);else if(typeof I.keys=="function"&&typeof I.get=="function")for(let N of I.keys())h.set(N,I.get(N));else throw Error("Unknown input type for opt_headers: "+String(I));I=Array.from(h.keys()).find(N=>N.toLowerCase()=="content-type"),P=s.FormData&&o instanceof s.FormData,!(Array.prototype.indexOf.call(Xk,d,void 0)>=0)||I||P||h.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[N,X]of h)this.g.setRequestHeader(N,X);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(o),this.v=!1}catch(N){Ox(this,N)}};function Ox(o,d){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=d,o.o=5,Vx(o),Od(o)}function Vx(o){o.A||(o.A=!0,Bt(o,"complete"),Bt(o,"error"))}t.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=o||7,Bt(this,"complete"),Bt(this,"abort"),Od(this))},t.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Od(this,!0)),et.Z.N.call(this)},t.Ca=function(){this.u||(this.B||this.v||this.j?Bx(this):this.Xa())},t.Xa=function(){Bx(this)};function Bx(o){if(o.h&&typeof i<"u"){if(o.v&&Nr(o)==4)setTimeout(o.Ca.bind(o),0);else if(Bt(o,"readystatechange"),Nr(o)==4){o.h=!1;try{let N=o.ca();e:switch(N){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var d=!0;break e;default:d=!1}var h;if(!(h=d)){var I;if(I=N===0){let X=String(o.D).match(Tx)[1]||null;!X&&s.self&&s.self.location&&(X=s.self.location.protocol.slice(0,-1)),I=!Wk.test(X?X.toLowerCase():"")}h=I}if(h)Bt(o,"complete"),Bt(o,"success");else{o.o=6;try{var P=Nr(o)>2?o.g.statusText:""}catch{P=""}o.l=P+" ["+o.ca()+"]",Vx(o)}}finally{Od(o)}}}}function Od(o,d){if(o.g){o.m&&(clearTimeout(o.m),o.m=null);let h=o.g;o.g=null,d||Bt(o,"ready");try{h.onreadystatechange=null}catch{}}}t.isActive=function(){return!!this.g};function Nr(o){return o.g?o.g.readyState:0}t.ca=function(){try{return Nr(this)>2?this.g.status:-1}catch{return-1}},t.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},t.La=function(o){if(this.g){var d=this.g.responseText;return o&&d.indexOf(o)==0&&(d=d.substring(o.length)),Tk(d)}};function Ux(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.F){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function Qk(o){let d={};o=(o.g&&Nr(o)>=2&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let I=0;I<o.length;I++){if(_(o[I]))continue;var h=Pk(o[I]);let P=h[0];if(h=h[1],typeof h!="string")continue;h=h.trim();let N=d[P]||[];d[P]=N,N.push(h)}ot(d,function(I){return I.join(", ")})}t.ya=function(){return this.o},t.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Zl(o,d,h){return h&&h.internalChannelParams&&h.internalChannelParams[o]||d}function Fx(o){this.za=0,this.i=[],this.j=new zl,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Zl("failFast",!1,o),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Zl("baseRetryDelayMs",5e3,o),this.Za=Zl("retryDelaySeedMs",1e4,o),this.Ta=Zl("forwardChannelMaxRetries",2,o),this.va=Zl("forwardChannelRequestTimeoutMs",2e4,o),this.ma=o&&o.xmlHttpFactory||void 0,this.Ua=o&&o.Rb||void 0,this.Aa=o&&o.useFetchStreams||!1,this.O=void 0,this.L=o&&o.supportsCrossDomainXhr||!1,this.M="",this.h=new wx(o&&o.concurrentRequestLimit),this.Ba=new Kk,this.S=o&&o.fastHandshake||!1,this.R=o&&o.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=o&&o.Pb||!1,o&&o.ua&&this.j.ua(),o&&o.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&o&&o.detectBufferingProxy||!1,this.ia=void 0,o&&o.longPollingTimeout&&o.longPollingTimeout>0&&(this.ia=o.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}t=Fx.prototype,t.ka=8,t.I=1,t.connect=function(o,d,h,I){ta(0),this.W=o,this.H=d||{},h&&I!==void 0&&(this.H.OSID=h,this.H.OAID=I),this.F=this.X,this.J=Qx(this,null,this.W),Bd(this)};function _m(o){if(zx(o),o.I==3){var d=o.V++,h=xn(o.J);if(ze(h,"SID",o.M),ze(h,"RID",d),ze(h,"TYPE","terminate"),Jl(o,h),d=new Rr(o,o.j,d),d.M=2,d.A=Pd(xn(h)),h=!1,s.navigator&&s.navigator.sendBeacon)try{h=s.navigator.sendBeacon(d.A.toString(),"")}catch{}!h&&s.Image&&(new Image().src=d.A,h=!0),h||(d.g=Yx(d.j,null),d.g.ea(d.A)),d.F=Date.now(),Dd(d)}Xx(o)}function Vd(o){o.g&&(Lm(o),o.g.cancel(),o.g=null)}function zx(o){Vd(o),o.v&&(s.clearTimeout(o.v),o.v=null),Ud(o),o.h.cancel(),o.m&&(typeof o.m=="number"&&s.clearTimeout(o.m),o.m=null)}function Bd(o){if(!Sx(o.h)&&!o.m){o.m=!0;var d=o.Ea;M||y(),z||(M(),z=!0),x.add(d,o),o.D=0}}function Yk(o,d){return _x(o.h)>=o.h.j-(o.m?1:0)?!1:o.m?(o.i=d.G.concat(o.i),!0):o.I==1||o.I==2||o.D>=(o.Sa?0:o.Ta)?!1:(o.m=Fl(c(o.Ea,o,d),Wx(o,o.D)),o.D++,!0)}t.Ea=function(o){if(this.m)if(this.m=null,this.I==1){if(!o){this.V=Math.floor(Math.random()*1e5),o=this.V++;let P=new Rr(this,this.j,o),N=this.o;if(this.U&&(N?(N=Fe(N),lt(N,this.U)):N=this.U),this.u!==null||this.R||(P.J=N,N=null),this.S)e:{for(var d=0,h=0;h<this.i.length;h++){t:{var I=this.i[h];if("__data__"in I.map&&(I=I.map.__data__,typeof I=="string")){I=I.length;break t}I=void 0}if(I===void 0)break;if(d+=I,d>4096){d=h;break e}if(d===4096||h===this.i.length-1){d=h+1;break e}}d=1e3}else d=1e3;d=Hx(this,P,d),h=xn(this.J),ze(h,"RID",o),ze(h,"CVER",22),this.G&&ze(h,"X-HTTP-Session-Id",this.G),Jl(this,h),N&&(this.R?d="headers="+ql(Mx(N))+"&"+d:this.u&&Sm(h,this.u,N)),bm(this.h,P),this.Ra&&ze(h,"TYPE","init"),this.S?(ze(h,"$req",d),ze(h,"SID","null"),P.U=!0,ym(P,h,null)):ym(P,h,d),this.I=2}}else this.I==3&&(o?qx(this,o):this.i.length==0||Sx(this.h)||qx(this))};function qx(o,d){var h;d?h=d.l:h=o.V++;let I=xn(o.J);ze(I,"SID",o.M),ze(I,"RID",h),ze(I,"AID",o.K),Jl(o,I),o.u&&o.o&&Sm(I,o.u,o.o),h=new Rr(o,o.j,h,o.D+1),o.u===null&&(h.J=o.o),d&&(o.i=d.G.concat(o.i)),d=Hx(o,h,1e3),h.H=Math.round(o.va*.5)+Math.round(o.va*.5*Math.random()),bm(o.h,h),ym(h,I,d)}function Jl(o,d){o.H&&we(o.H,function(h,I){ze(d,I,h)}),o.l&&we({},function(h,I){ze(d,I,h)})}function Hx(o,d,h){h=Math.min(o.i.length,h);let I=o.l?c(o.l.Ka,o.l,o):null;e:{var P=o.i;let de=-1;for(;;){let It=["count="+h];de==-1?h>0?(de=P[0].g,It.push("ofs="+de)):de=0:It.push("ofs="+de);let Oe=!0;for(let Et=0;Et<h;Et++){var N=P[Et].g;let bn=P[Et].map;if(N-=de,N<0)de=Math.max(0,P[Et].g-100),Oe=!1;else try{N="req"+N+"_"||"";try{var X=bn instanceof Map?bn:Object.entries(bn);for(let[qi,Mr]of X){let Or=Mr;l(Mr)&&(Or=fm(Mr)),It.push(N+qi+"="+encodeURIComponent(Or))}}catch(qi){throw It.push(N+"type="+encodeURIComponent("_badmap")),qi}}catch{I&&I(bn)}}if(Oe){X=It.join("&");break e}}X=void 0}return o=o.i.splice(0,h),d.G=o,X}function Gx(o){if(!o.g&&!o.v){o.Y=1;var d=o.Da;M||y(),z||(M(),z=!0),x.add(d,o),o.A=0}}function Cm(o){return o.g||o.v||o.A>=3?!1:(o.Y++,o.v=Fl(c(o.Da,o),Wx(o,o.A)),o.A++,!0)}t.Da=function(){if(this.v=null,jx(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var o=4*this.T;this.j.info("BP detection timer enabled: "+o),this.B=Fl(c(this.Wa,this),o)}},t.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,ta(10),Vd(this),jx(this))};function Lm(o){o.B!=null&&(s.clearTimeout(o.B),o.B=null)}function jx(o){o.g=new Rr(o,o.j,"rpc",o.Y),o.u===null&&(o.g.J=o.o),o.g.P=0;var d=xn(o.na);ze(d,"RID","rpc"),ze(d,"SID",o.M),ze(d,"AID",o.K),ze(d,"CI",o.F?"0":"1"),!o.F&&o.ia&&ze(d,"TO",o.ia),ze(d,"TYPE","xmlhttp"),Jl(o,d),o.u&&o.o&&Sm(d,o.u,o.o),o.O&&(o.g.H=o.O);var h=o.g;o=o.ba,h.M=1,h.A=Pd(xn(d)),h.u=null,h.R=!0,Ix(h,o)}t.Va=function(){this.C!=null&&(this.C=null,Vd(this),Cm(this),ta(19))};function Ud(o){o.C!=null&&(s.clearTimeout(o.C),o.C=null)}function Kx(o,d){var h=null;if(o.g==d){Ud(o),Lm(o),o.g=null;var I=2}else if(xm(o.h,d))h=d.G,Cx(o.h,d),I=1;else return;if(o.I!=0){if(d.o)if(I==1){h=d.u?d.u.length:0,d=Date.now()-d.F;var P=o.D;I=kd(),Bt(I,new px(I,h)),Bd(o)}else Gx(o);else if(P=d.m,P==3||P==0&&d.X>0||!(I==1&&Yk(o,d)||I==2&&Cm(o)))switch(h&&h.length>0&&(d=o.h,d.i=d.i.concat(h)),P){case 1:zi(o,5);break;case 4:zi(o,10);break;case 3:zi(o,6);break;default:zi(o,2)}}}function Wx(o,d){let h=o.Qa+Math.floor(Math.random()*o.Za);return o.isActive()||(h*=2),h*d}function zi(o,d){if(o.j.info("Error code "+d),d==2){var h=c(o.bb,o),I=o.Ua;let P=!I;I=new Dr(I||"//www.google.com/images/cleardot.gif"),s.location&&s.location.protocol=="http"||Gl(I,"https"),Pd(I),P?Gk(I.toString(),h):jk(I.toString(),h)}else ta(2);o.I=0,o.l&&o.l.pa(d),Xx(o),zx(o)}t.bb=function(o){o?(this.j.info("Successfully pinged google.com"),ta(2)):(this.j.info("Failed to ping google.com"),ta(1))};function Xx(o){if(o.I=0,o.ja=[],o.l){let d=Lx(o.h);(d.length!=0||o.i.length!=0)&&(A(o.ja,d),A(o.ja,o.i),o.h.i.length=0,g(o.i),o.i.length=0),o.l.oa()}}function Qx(o,d,h){var I=h instanceof Dr?xn(h):new Dr(h);if(I.g!="")d&&(I.g=d+"."+I.g),jl(I,I.u);else{var P=s.location;I=P.protocol,d=d?d+"."+P.hostname:P.hostname,P=+P.port;let N=new Dr(null);I&&Gl(N,I),d&&(N.g=d),P&&jl(N,P),h&&(N.h=h),I=N}return h=o.G,d=o.wa,h&&d&&ze(I,h,d),ze(I,"VER",o.ka),Jl(o,I),I}function Yx(o,d,h){if(d&&!o.L)throw Error("Can't create secondary domain capable XhrIo object.");return d=o.Aa&&!o.ma?new et(new Nd({ab:h})):new et(o.ma),d.Fa(o.L),d}t.isActive=function(){return!!this.l&&this.l.isActive(this)};function Zx(){}t=Zx.prototype,t.ra=function(){},t.qa=function(){},t.pa=function(){},t.oa=function(){},t.isActive=function(){return!0},t.Ka=function(){};function Fd(){}Fd.prototype.g=function(o,d){return new ya(o,d)};function ya(o,d){Tt.call(this),this.g=new Fx(d),this.l=o,this.h=d&&d.messageUrlParams||null,o=d&&d.messageHeaders||null,d&&d.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=d&&d.initMessageHeaders||null,d&&d.messageContentType&&(o?o["X-WebChannel-Content-Type"]=d.messageContentType:o={"X-WebChannel-Content-Type":d.messageContentType}),d&&d.sa&&(o?o["X-WebChannel-Client-Profile"]=d.sa:o={"X-WebChannel-Client-Profile":d.sa}),this.g.U=o,(o=d&&d.Qb)&&!_(o)&&(this.g.u=o),this.A=d&&d.supportsCrossDomainXhr||!1,this.v=d&&d.sendRawJson||!1,(d=d&&d.httpSessionIdParam)&&!_(d)&&(this.g.G=d,o=this.h,o!==null&&d in o&&(o=this.h,d in o&&delete o[d])),this.j=new Qs(this)}p(ya,Tt),ya.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},ya.prototype.close=function(){_m(this.g)},ya.prototype.o=function(o){var d=this.g;if(typeof o=="string"){var h={};h.__data__=o,o=h}else this.v&&(h={},h.__data__=fm(o),o=h);d.i.push(new Ok(d.Ya++,o)),d.I==3&&Bd(d)},ya.prototype.N=function(){this.g.l=null,delete this.j,_m(this.g),delete this.g,ya.Z.N.call(this)};function Jx(o){hm.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var d=o.__sm__;if(d){e:{for(let h in d){o=h;break e}o=void 0}(this.i=o)&&(o=this.i,d=d!==null&&o in d?d[o]:void 0),this.data=d}else this.data=o}p(Jx,hm);function $x(){pm.call(this),this.status=1}p($x,pm);function Qs(o){this.g=o}p(Qs,Zx),Qs.prototype.ra=function(){Bt(this.g,"a")},Qs.prototype.qa=function(o){Bt(this.g,new Jx(o))},Qs.prototype.pa=function(o){Bt(this.g,new $x)},Qs.prototype.oa=function(){Bt(this.g,"b")},Fd.prototype.createWebChannel=Fd.prototype.g,ya.prototype.send=ya.prototype.o,ya.prototype.open=ya.prototype.m,ya.prototype.close=ya.prototype.close,vI=hr.createWebChannelTransport=function(){return new Fd},yI=hr.getStatEventTarget=function(){return kd()},gI=hr.Event=Bi,ep=hr.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Rd.NO_ERROR=0,Rd.TIMEOUT=8,Rd.HTTP_ERROR=6,yc=hr.ErrorCode=Rd,mx.COMPLETE="complete",mI=hr.EventType=mx,cx.EventType=Bl,Bl.OPEN="a",Bl.CLOSE="b",Bl.ERROR="c",Bl.MESSAGE="d",Tt.prototype.listen=Tt.prototype.J,Zo=hr.WebChannel=cx,CM=hr.FetchXmlHttpFactory=Nd,et.prototype.listenOnce=et.prototype.K,et.prototype.getLastError=et.prototype.Ha,et.prototype.getLastErrorCode=et.prototype.ya,et.prototype.getStatus=et.prototype.ca,et.prototype.getResponseJson=et.prototype.La,et.prototype.getResponseText=et.prototype.la,et.prototype.send=et.prototype.ea,et.prototype.setWithCredentials=et.prototype.Fa,pI=hr.XhrIo=et}).apply(typeof $h<"u"?$h:typeof self<"u"?self:typeof window<"u"?window:{});var nT="@firebase/firestore",rT="4.9.2";/**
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
 */var wl="12.3.0";/**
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
 */var Ss=new fi("@firebase/firestore");function Jo(){return Ss.logLevel}function Z(t,...e){if(Ss.logLevel<=pe.DEBUG){let a=e.map(o1);Ss.debug(`Firestore (${wl}): ${t}`,...a)}}function mr(t,...e){if(Ss.logLevel<=pe.ERROR){let a=e.map(o1);Ss.error(`Firestore (${wl}): ${t}`,...a)}}function Cc(t,...e){if(Ss.logLevel<=pe.WARN){let a=e.map(o1);Ss.warn(`Firestore (${wl}): ${t}`,...a)}}function o1(t){if(typeof t=="string")return t;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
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
 */function $(t,e,a){let n="Unexpected state";typeof e=="string"?n=e:a=e,jT(t,n,a)}function jT(t,e,a){let n=`FIRESTORE (${wl}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;if(a!==void 0)try{n+=" CONTEXT: "+JSON.stringify(a)}catch{n+=" CONTEXT: "+a}throw mr(n),new Error(n)}function _e(t,e,a,n){let r="Unexpected state";typeof a=="string"?r=a:n=a,t||jT(e,r,n)}function le(t,e){return t}/**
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
 */var F={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},Q=class extends Ea{constructor(e,a){super(e,a),this.code=e,this.message=a,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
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
 */var $a=class{constructor(){this.promise=new Promise(((e,a)=>{this.resolve=e,this.reject=a}))}};/**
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
 */var SI=class{constructor(e,a){this.user=a,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},_I=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,a){e.enqueueRetryable((()=>a(Yt.UNAUTHENTICATED)))}shutdown(){}};var CI=class{constructor(e){this.t=e,this.currentUser=Yt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,a){_e(this.o===void 0,42304);let n=this.i,r=u=>this.i!==n?(n=this.i,a(u)):Promise.resolve(),i=new $a;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new $a,e.enqueueRetryable((()=>r(this.currentUser)))};let s=()=>{let u=i;e.enqueueRetryable((async()=>{await u.promise,await r(this.currentUser)}))},l=u=>{Z("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),s())};this.t.onInit((u=>l(u))),setTimeout((()=>{if(!this.auth){let u=this.t.getImmediate({optional:!0});u?l(u):(Z("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new $a)}}),0),s()}getToken(){let e=this.i,a=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(a).then((n=>this.i!==e?(Z("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(_e(typeof n.accessToken=="string",31837,{l:n}),new SI(n.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return _e(e===null||typeof e=="string",2055,{h:e}),new Yt(e)}},LI=class{constructor(e,a,n){this.P=e,this.T=a,this.I=n,this.type="FirstParty",this.user=Yt.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},TI=class{constructor(e,a,n){this.P=e,this.T=a,this.I=n}getToken(){return Promise.resolve(new LI(this.P,this.T,this.I))}start(e,a){e.enqueueRetryable((()=>a(Yt.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},op=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},EI=class{constructor(e,a){this.V=a,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Aa(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,a){_e(this.o===void 0,3512);let n=i=>{i.error!=null&&Z("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);let s=i.token!==this.m;return this.m=i.token,Z("FirebaseAppCheckTokenProvider",`Received ${s?"new":"existing"} token.`),s?a(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable((()=>n(i)))};let r=i=>{Z("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((i=>r(i))),setTimeout((()=>{if(!this.appCheck){let i=this.V.getImmediate({optional:!0});i?r(i):Z("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new op(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((a=>a?(_e(typeof a.token=="string",44558,{tokenResult:a}),this.m=a.token,new op(a.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function LM(t){let e=typeof self<"u"&&(self.crypto||self.msCrypto),a=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(a);else for(let n=0;n<t;n++)a[n]=Math.floor(256*Math.random());return a}/**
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
 */var Lc=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",a=62*Math.floor(4.129032258064516),n="";for(;n.length<20;){let r=LM(40);for(let i=0;i<r.length;++i)n.length<20&&r[i]<a&&(n+=e.charAt(r[i]%62))}return n}};function ve(t,e){return t<e?-1:t>e?1:0}function AI(t,e){let a=Math.min(t.length,e.length);for(let n=0;n<a;n++){let r=t.charAt(n),i=e.charAt(n);if(r!==i)return II(r)===II(i)?ve(r,i):II(r)?1:-1}return ve(t.length,e.length)}var TM=55296,EM=57343;function II(t){let e=t.charCodeAt(0);return e>=TM&&e<=EM}function il(t,e,a){return t.length===e.length&&t.every(((n,r)=>a(n,e[r])))}/**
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
 */var iT="__name__",lp=class t{constructor(e,a,n){a===void 0?a=0:a>e.length&&$(637,{offset:a,range:e.length}),n===void 0?n=e.length-a:n>e.length-a&&$(1746,{length:n,range:e.length-a}),this.segments=e,this.offset=a,this.len=n}get length(){return this.len}isEqual(e){return t.comparator(this,e)===0}child(e){let a=this.segments.slice(this.offset,this.limit());return e instanceof t?e.forEach((n=>{a.push(n)})):a.push(e),this.construct(a)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let a=0;a<this.length;a++)if(this.get(a)!==e.get(a))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let a=0;a<this.length;a++)if(this.get(a)!==e.get(a))return!1;return!0}forEach(e){for(let a=this.offset,n=this.limit();a<n;a++)e(this.segments[a])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,a){let n=Math.min(e.length,a.length);for(let r=0;r<n;r++){let i=t.compareSegments(e.get(r),a.get(r));if(i!==0)return i}return ve(e.length,a.length)}static compareSegments(e,a){let n=t.isNumericId(e),r=t.isNumericId(a);return n&&!r?-1:!n&&r?1:n&&r?t.extractNumericId(e).compare(t.extractNumericId(a)):AI(e,a)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return fr.fromString(e.substring(4,e.length-2))}},Ke=class t extends lp{construct(e,a,n){return new t(e,a,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let a=[];for(let n of e){if(n.indexOf("//")>=0)throw new Q(F.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);a.push(...n.split("/").filter((r=>r.length>0)))}return new t(a)}static emptyPath(){return new t([])}},AM=/^[_a-zA-Z][_a-zA-Z0-9]*$/,ka=class t extends lp{construct(e,a,n){return new t(e,a,n)}static isValidIdentifier(e){return AM.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),t.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===iT}static keyField(){return new t([iT])}static fromServerFormat(e){let a=[],n="",r=0,i=()=>{if(n.length===0)throw new Q(F.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);a.push(n),n=""},s=!1;for(;r<e.length;){let l=e[r];if(l==="\\"){if(r+1===e.length)throw new Q(F.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[r+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new Q(F.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=u,r+=2}else l==="`"?(s=!s,r++):l!=="."||s?(n+=l,r++):(i(),r++)}if(i(),s)throw new Q(F.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new t(a)}static emptyPath(){return new t([])}};/**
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
 */var ee=class t{constructor(e){this.path=e}static fromPath(e){return new t(Ke.fromString(e))}static fromName(e){return new t(Ke.fromString(e).popFirst(5))}static empty(){return new t(Ke.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Ke.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,a){return Ke.comparator(e.path,a.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new t(new Ke(e.slice()))}};/**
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
 */function KT(t,e,a){if(!a)throw new Q(F.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function kM(t,e,a,n){if(e===!0&&n===!0)throw new Q(F.INVALID_ARGUMENT,`${t} and ${a} cannot be used together.`)}function sT(t){if(!ee.isDocumentKey(t))throw new Q(F.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function oT(t){if(ee.isDocumentKey(t))throw new Q(F.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function WT(t){return typeof t=="object"&&t!==null&&(Object.getPrototypeOf(t)===Object.prototype||Object.getPrototypeOf(t)===null)}function l1(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{let e=(function(n){return n.constructor?n.constructor.name:null})(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":$(12329,{type:typeof t})}function Dn(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new Q(F.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let a=l1(t);throw new Q(F.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${a}`)}}return t}/**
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
 */function gt(t,e){let a={typeString:t};return e&&(a.value=e),a}function qc(t,e){if(!WT(t))throw new Q(F.INVALID_ARGUMENT,"JSON must be an object");let a;for(let n in e)if(e[n]){let r=e[n].typeString,i="value"in e[n]?{value:e[n].value}:void 0;if(!(n in t)){a=`JSON missing required field: '${n}'`;break}let s=t[n];if(r&&typeof s!==r){a=`JSON field '${n}' must be a ${r}.`;break}if(i!==void 0&&s!==i.value){a=`Expected '${n}' field to equal '${i.value}'`;break}}if(a)throw new Q(F.INVALID_ARGUMENT,a);return!0}/**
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
 */var lT=-62135596800,uT=1e6,yt=class t{static now(){return t.fromMillis(Date.now())}static fromDate(e){return t.fromMillis(e.getTime())}static fromMillis(e){let a=Math.floor(e/1e3),n=Math.floor((e-1e3*a)*uT);return new t(a,n)}constructor(e,a){if(this.seconds=e,this.nanoseconds=a,a<0)throw new Q(F.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+a);if(a>=1e9)throw new Q(F.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+a);if(e<lT)throw new Q(F.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new Q(F.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/uT}_compareTo(e){return this.seconds===e.seconds?ve(this.nanoseconds,e.nanoseconds):ve(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:t._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(qc(e,t._jsonSchema))return new t(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-lT;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};yt._jsonSchemaVersion="firestore/timestamp/1.0",yt._jsonSchema={type:gt("string",yt._jsonSchemaVersion),seconds:gt("number"),nanoseconds:gt("number")};/**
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
 */var oe=class t{static fromTimestamp(e){return new t(e)}static min(){return new t(new yt(0,0))}static max(){return new t(new yt(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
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
 */var Tc=-1,kI=class{constructor(e,a,n,r){this.indexId=e,this.collectionGroup=a,this.fields=n,this.indexState=r}};kI.UNKNOWN_ID=-1;function RM(t,e){let a=t.toTimestamp().seconds,n=t.toTimestamp().nanoseconds+1,r=oe.fromTimestamp(n===1e9?new yt(a+1,0):new yt(a,n));return new _s(r,ee.empty(),e)}function DM(t){return new _s(t.readTime,t.key,Tc)}var _s=class t{constructor(e,a,n){this.readTime=e,this.documentKey=a,this.largestBatchId=n}static min(){return new t(oe.min(),ee.empty(),Tc)}static max(){return new t(oe.max(),ee.empty(),Tc)}};function PM(t,e){let a=t.readTime.compareTo(e.readTime);return a!==0?a:(a=ee.comparator(t.documentKey,e.documentKey),a!==0?a:ve(t.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var NM="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",RI=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};/**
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
 */async function Sl(t){if(t.code!==F.FAILED_PRECONDITION||t.message!==NM)throw t;Z("LocalStore","Unexpectedly lost primary lease")}/**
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
 */var H=class t{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((a=>{this.isDone=!0,this.result=a,this.nextCallback&&this.nextCallback(a)}),(a=>{this.isDone=!0,this.error=a,this.catchCallback&&this.catchCallback(a)}))}catch(e){return this.next(void 0,e)}next(e,a){return this.callbackAttached&&$(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(a,this.error):this.wrapSuccess(e,this.result):new t(((n,r)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(n,r)},this.catchCallback=i=>{this.wrapFailure(a,i).next(n,r)}}))}toPromise(){return new Promise(((e,a)=>{this.next(e,a)}))}wrapUserFunction(e){try{let a=e();return a instanceof t?a:t.resolve(a)}catch(a){return t.reject(a)}}wrapSuccess(e,a){return e?this.wrapUserFunction((()=>e(a))):t.resolve(a)}wrapFailure(e,a){return e?this.wrapUserFunction((()=>e(a))):t.reject(a)}static resolve(e){return new t(((a,n)=>{a(e)}))}static reject(e){return new t(((a,n)=>{n(e)}))}static waitFor(e){return new t(((a,n)=>{let r=0,i=0,s=!1;e.forEach((l=>{++r,l.next((()=>{++i,s&&i===r&&a()}),(u=>n(u)))})),s=!0,i===r&&a()}))}static or(e){let a=t.resolve(!1);for(let n of e)a=a.next((r=>r?t.resolve(r):n()));return a}static forEach(e,a){let n=[];return e.forEach(((r,i)=>{n.push(a.call(this,r,i))})),this.waitFor(n)}static mapArray(e,a){return new t(((n,r)=>{let i=e.length,s=new Array(i),l=0;for(let u=0;u<i;u++){let c=u;a(e[c]).next((f=>{s[c]=f,++l,l===i&&n(s)}),(f=>r(f)))}}))}static doWhile(e,a){return new t(((n,r)=>{let i=()=>{e()===!0?a().next((()=>{i()}),r):n()};i()}))}};/**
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
 */function MM(t){let e=t.match(/Android ([\d.]+)/i),a=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(a)}function _l(t){return t.name==="IndexedDbTransactionError"}/**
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
 */var sl=class{constructor(e,a){this.previousValue=e,a&&(a.sequenceNumberHandler=n=>this.ae(n),this.ue=n=>a.writeSequenceNumber(n))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ue&&this.ue(e),e}};sl.ce=-1;/**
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
 */var u1=-1;function Hc(t){return t==null}function Ec(t){return t===0&&1/t==-1/0}function OM(t){return typeof t=="number"&&Number.isInteger(t)&&!Ec(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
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
 */var XT="";function VM(t){let e="";for(let a=0;a<t.length;a++)e.length>0&&(e=cT(e)),e=BM(t.get(a),e);return cT(e)}function BM(t,e){let a=e,n=t.length;for(let r=0;r<n;r++){let i=t.charAt(r);switch(i){case"\0":a+="";break;case XT:a+="";break;default:a+=i}}return a}function cT(t){return t+XT+""}/**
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
 */var UM="remoteDocuments",QT="owner";var YT="mutationQueues";var ZT="mutations";/**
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
 */var JT="documentMutations",FM="remoteDocumentsV14";var $T="remoteDocumentGlobal";var eE="targets";var tE="targetDocuments";var aE="targetGlobal",nE="collectionParents";var rE="clientMetadata";var iE="bundles";var sE="namedQueries";var zM="indexConfiguration";var qM="indexState";var HM="indexEntries";var oE="documentOverlays";var GM="globals";var jM=[YT,ZT,JT,UM,eE,QT,aE,tE,rE,$T,nE,iE,sE],N5=[...jM,oE],KM=[YT,ZT,JT,FM,eE,QT,aE,tE,rE,$T,nE,iE,sE,oE],WM=KM,XM=[...WM,zM,qM,HM];var M5=[...XM,GM];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function dT(t){let e=0;for(let a in t)Object.prototype.hasOwnProperty.call(t,a)&&e++;return e}function Li(t,e){for(let a in t)Object.prototype.hasOwnProperty.call(t,a)&&e(a,t[a])}function lE(t){for(let e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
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
 */var nt=class t{constructor(e,a){this.comparator=e,this.root=a||Pn.EMPTY}insert(e,a){return new t(this.comparator,this.root.insert(e,a,this.comparator).copy(null,null,Pn.BLACK,null,null))}remove(e){return new t(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Pn.BLACK,null,null))}get(e){let a=this.root;for(;!a.isEmpty();){let n=this.comparator(e,a.key);if(n===0)return a.value;n<0?a=a.left:n>0&&(a=a.right)}return null}indexOf(e){let a=0,n=this.root;for(;!n.isEmpty();){let r=this.comparator(e,n.key);if(r===0)return a+n.left.size;r<0?n=n.left:(a+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((a,n)=>(e(a,n),!1)))}toString(){let e=[];return this.inorderTraversal(((a,n)=>(e.push(`${a}:${n}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new al(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new al(this.root,e,this.comparator,!1)}getReverseIterator(){return new al(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new al(this.root,e,this.comparator,!0)}},al=class{constructor(e,a,n,r){this.isReverse=r,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=a?n(e.key,a):1,a&&r&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),a={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return a}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Pn=class t{constructor(e,a,n,r,i){this.key=e,this.value=a,this.color=n??t.RED,this.left=r??t.EMPTY,this.right=i??t.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,a,n,r,i){return new t(e??this.key,a??this.value,n??this.color,r??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,a,n){let r=this,i=n(e,r.key);return r=i<0?r.copy(null,null,null,r.left.insert(e,a,n),null):i===0?r.copy(null,a,null,null,null):r.copy(null,null,null,null,r.right.insert(e,a,n)),r.fixUp()}removeMin(){if(this.left.isEmpty())return t.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,a){let n,r=this;if(a(e,r.key)<0)r.left.isEmpty()||r.left.isRed()||r.left.left.isRed()||(r=r.moveRedLeft()),r=r.copy(null,null,null,r.left.remove(e,a),null);else{if(r.left.isRed()&&(r=r.rotateRight()),r.right.isEmpty()||r.right.isRed()||r.right.left.isRed()||(r=r.moveRedRight()),a(e,r.key)===0){if(r.right.isEmpty())return t.EMPTY;n=r.right.min(),r=r.copy(n.key,n.value,null,null,r.right.removeMin())}r=r.copy(null,null,null,null,r.right.remove(e,a))}return r.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,t.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,t.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),a=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,a)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw $(43730,{key:this.key,value:this.value});if(this.right.isRed())throw $(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw $(27949);return e+(this.isRed()?0:1)}};Pn.EMPTY=null,Pn.RED=!0,Pn.BLACK=!1;Pn.EMPTY=new class{constructor(){this.size=0}get key(){throw $(57766)}get value(){throw $(16141)}get color(){throw $(16727)}get left(){throw $(29726)}get right(){throw $(36894)}copy(e,a,n,r,i){return this}insert(e,a,n){return new Pn(e,a)}remove(e,a){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */var Dt=class t{constructor(e){this.comparator=e,this.data=new nt(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((a,n)=>(e(a),!1)))}forEachInRange(e,a){let n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){let r=n.getNext();if(this.comparator(r.key,e[1])>=0)return;a(r.key)}}forEachWhile(e,a){let n;for(n=a!==void 0?this.data.getIteratorFrom(a):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){let a=this.data.getIteratorFrom(e);return a.hasNext()?a.getNext().key:null}getIterator(){return new up(this.data.getIterator())}getIteratorFrom(e){return new up(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let a=this;return a.size<e.size&&(a=e,e=this),e.forEach((n=>{a=a.add(n)})),a}isEqual(e){if(!(e instanceof t)||this.size!==e.size)return!1;let a=this.data.getIterator(),n=e.data.getIterator();for(;a.hasNext();){let r=a.getNext().key,i=n.getNext().key;if(this.comparator(r,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((a=>{e.push(a)})),e}toString(){let e=[];return this.forEach((a=>e.push(a))),"SortedSet("+e.toString()+")"}copy(e){let a=new t(this.comparator);return a.data=e,a}},up=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ja=class t{constructor(e){this.fields=e,e.sort(ka.comparator)}static empty(){return new t([])}unionWith(e){let a=new Dt(ka.comparator);for(let n of this.fields)a=a.add(n);for(let n of e)a=a.add(n);return new t(a.toArray())}covers(e){for(let a of this.fields)if(a.isPrefixOf(e))return!0;return!1}isEqual(e){return il(this.fields,e.fields,((a,n)=>a.isEqual(n)))}};/**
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
 */var cp=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Zt=class t{constructor(e){this.binaryString=e}static fromBase64String(e){let a=(function(r){try{return atob(r)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new cp("Invalid base64 string: "+i):i}})(e);return new t(a)}static fromUint8Array(e){let a=(function(r){let i="";for(let s=0;s<r.length;++s)i+=String.fromCharCode(r[s]);return i})(e);return new t(a)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(a){return btoa(a)})(this.binaryString)}toUint8Array(){return(function(a){let n=new Uint8Array(a.length);for(let r=0;r<a.length;r++)n[r]=a.charCodeAt(r);return n})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ve(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Zt.EMPTY_BYTE_STRING=new Zt("");var QM=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function gr(t){if(_e(!!t,39018),typeof t=="string"){let e=0,a=QM.exec(t);if(_e(!!a,46558,{timestamp:t}),a[1]){let r=a[1];r=(r+"000000000").substr(0,9),e=Number(r)}let n=new Date(t);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:Ye(t.seconds),nanos:Ye(t.nanos)}}function Ye(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function yr(t){return typeof t=="string"?Zt.fromBase64String(t):Zt.fromUint8Array(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uE="server_timestamp",cE="__type__",dE="__previous_value__",fE="__local_write_time__";function c1(t){return(t?.mapValue?.fields||{})[cE]?.stringValue===uE}function Up(t){let e=t.mapValue.fields[dE];return c1(e)?Up(e):e}function Ac(t){let e=gr(t.mapValue.fields[fE].timestampValue);return new yt(e.seconds,e.nanos)}/**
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
 */var DI=class{constructor(e,a,n,r,i,s,l,u,c,f){this.databaseId=e,this.appId=a,this.persistenceKey=n,this.host=r,this.ssl=i,this.forceLongPolling=s,this.autoDetectLongPolling=l,this.longPollingOptions=u,this.useFetchStreams=c,this.isUsingEmulator=f}},dp="(default)",fp=class t{constructor(e,a){this.projectId=e,this.database=a||dp}static empty(){return new t("","")}get isDefaultDatabase(){return this.database===dp}isEqual(e){return e instanceof t&&e.projectId===this.projectId&&e.database===this.database}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var d1="__type__",hE="__max__",tp={mapValue:{fields:{__type__:{stringValue:hE}}}},f1="__vector__",ol="value";function Si(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?c1(t)?4:mE(t)?9007199254740991:pE(t)?10:11:$(28295,{value:t})}function Mn(t,e){if(t===e)return!0;let a=Si(t);if(a!==Si(e))return!1;switch(a){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return Ac(t).isEqual(Ac(e));case 3:return(function(r,i){if(typeof r.timestampValue=="string"&&typeof i.timestampValue=="string"&&r.timestampValue.length===i.timestampValue.length)return r.timestampValue===i.timestampValue;let s=gr(r.timestampValue),l=gr(i.timestampValue);return s.seconds===l.seconds&&s.nanos===l.nanos})(t,e);case 5:return t.stringValue===e.stringValue;case 6:return(function(r,i){return yr(r.bytesValue).isEqual(yr(i.bytesValue))})(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return(function(r,i){return Ye(r.geoPointValue.latitude)===Ye(i.geoPointValue.latitude)&&Ye(r.geoPointValue.longitude)===Ye(i.geoPointValue.longitude)})(t,e);case 2:return(function(r,i){if("integerValue"in r&&"integerValue"in i)return Ye(r.integerValue)===Ye(i.integerValue);if("doubleValue"in r&&"doubleValue"in i){let s=Ye(r.doubleValue),l=Ye(i.doubleValue);return s===l?Ec(s)===Ec(l):isNaN(s)&&isNaN(l)}return!1})(t,e);case 9:return il(t.arrayValue.values||[],e.arrayValue.values||[],Mn);case 10:case 11:return(function(r,i){let s=r.mapValue.fields||{},l=i.mapValue.fields||{};if(dT(s)!==dT(l))return!1;for(let u in s)if(s.hasOwnProperty(u)&&(l[u]===void 0||!Mn(s[u],l[u])))return!1;return!0})(t,e);default:return $(52216,{left:t})}}function kc(t,e){return(t.values||[]).find((a=>Mn(a,e)))!==void 0}function ll(t,e){if(t===e)return 0;let a=Si(t),n=Si(e);if(a!==n)return ve(a,n);switch(a){case 0:case 9007199254740991:return 0;case 1:return ve(t.booleanValue,e.booleanValue);case 2:return(function(i,s){let l=Ye(i.integerValue||i.doubleValue),u=Ye(s.integerValue||s.doubleValue);return l<u?-1:l>u?1:l===u?0:isNaN(l)?isNaN(u)?0:-1:1})(t,e);case 3:return fT(t.timestampValue,e.timestampValue);case 4:return fT(Ac(t),Ac(e));case 5:return AI(t.stringValue,e.stringValue);case 6:return(function(i,s){let l=yr(i),u=yr(s);return l.compareTo(u)})(t.bytesValue,e.bytesValue);case 7:return(function(i,s){let l=i.split("/"),u=s.split("/");for(let c=0;c<l.length&&c<u.length;c++){let f=ve(l[c],u[c]);if(f!==0)return f}return ve(l.length,u.length)})(t.referenceValue,e.referenceValue);case 8:return(function(i,s){let l=ve(Ye(i.latitude),Ye(s.latitude));return l!==0?l:ve(Ye(i.longitude),Ye(s.longitude))})(t.geoPointValue,e.geoPointValue);case 9:return hT(t.arrayValue,e.arrayValue);case 10:return(function(i,s){let l=i.fields||{},u=s.fields||{},c=l[ol]?.arrayValue,f=u[ol]?.arrayValue,p=ve(c?.values?.length||0,f?.values?.length||0);return p!==0?p:hT(c,f)})(t.mapValue,e.mapValue);case 11:return(function(i,s){if(i===tp.mapValue&&s===tp.mapValue)return 0;if(i===tp.mapValue)return 1;if(s===tp.mapValue)return-1;let l=i.fields||{},u=Object.keys(l),c=s.fields||{},f=Object.keys(c);u.sort(),f.sort();for(let p=0;p<u.length&&p<f.length;++p){let m=AI(u[p],f[p]);if(m!==0)return m;let g=ll(l[u[p]],c[f[p]]);if(g!==0)return g}return ve(u.length,f.length)})(t.mapValue,e.mapValue);default:throw $(23264,{he:a})}}function fT(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return ve(t,e);let a=gr(t),n=gr(e),r=ve(a.seconds,n.seconds);return r!==0?r:ve(a.nanos,n.nanos)}function hT(t,e){let a=t.values||[],n=e.values||[];for(let r=0;r<a.length&&r<n.length;++r){let i=ll(a[r],n[r]);if(i)return i}return ve(a.length,n.length)}function ul(t){return PI(t)}function PI(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?(function(a){let n=gr(a);return`time(${n.seconds},${n.nanos})`})(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?(function(a){return yr(a).toBase64()})(t.bytesValue):"referenceValue"in t?(function(a){return ee.fromName(a).toString()})(t.referenceValue):"geoPointValue"in t?(function(a){return`geo(${a.latitude},${a.longitude})`})(t.geoPointValue):"arrayValue"in t?(function(a){let n="[",r=!0;for(let i of a.values||[])r?r=!1:n+=",",n+=PI(i);return n+"]"})(t.arrayValue):"mapValue"in t?(function(a){let n=Object.keys(a.fields||{}).sort(),r="{",i=!0;for(let s of n)i?i=!1:r+=",",r+=`${s}:${PI(a.fields[s])}`;return r+"}"})(t.mapValue):$(61005,{value:t})}function rp(t){switch(Si(t)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=Up(t);return e?16+rp(e):16;case 5:return 2*t.stringValue.length;case 6:return yr(t.bytesValue).approximateByteSize();case 7:return t.referenceValue.length;case 9:return(function(n){return(n.values||[]).reduce(((r,i)=>r+rp(i)),0)})(t.arrayValue);case 10:case 11:return(function(n){let r=0;return Li(n.fields,((i,s)=>{r+=i.length+rp(s)})),r})(t.mapValue);default:throw $(13486,{value:t})}}function NI(t){return!!t&&"integerValue"in t}function h1(t){return!!t&&"arrayValue"in t}function pT(t){return!!t&&"nullValue"in t}function mT(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function ip(t){return!!t&&"mapValue"in t}function pE(t){return(t?.mapValue?.fields||{})[d1]?.stringValue===f1}function xc(t){if(t.geoPointValue)return{geoPointValue:{...t.geoPointValue}};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:{...t.timestampValue}};if(t.mapValue){let e={mapValue:{fields:{}}};return Li(t.mapValue.fields,((a,n)=>e.mapValue.fields[a]=xc(n))),e}if(t.arrayValue){let e={arrayValue:{values:[]}};for(let a=0;a<(t.arrayValue.values||[]).length;++a)e.arrayValue.values[a]=xc(t.arrayValue.values[a]);return e}return{...t}}function mE(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue===hE}var V5={mapValue:{fields:{[d1]:{stringValue:f1},[ol]:{arrayValue:{}}}}};/**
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
 */var pa=class t{constructor(e){this.value=e}static empty(){return new t({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let a=this.value;for(let n=0;n<e.length-1;++n)if(a=(a.mapValue.fields||{})[e.get(n)],!ip(a))return null;return a=(a.mapValue.fields||{})[e.lastSegment()],a||null}}set(e,a){this.getFieldsMap(e.popLast())[e.lastSegment()]=xc(a)}setAll(e){let a=ka.emptyPath(),n={},r=[];e.forEach(((s,l)=>{if(!a.isImmediateParentOf(l)){let u=this.getFieldsMap(a);this.applyChanges(u,n,r),n={},r=[],a=l.popLast()}s?n[l.lastSegment()]=xc(s):r.push(l.lastSegment())}));let i=this.getFieldsMap(a);this.applyChanges(i,n,r)}delete(e){let a=this.field(e.popLast());ip(a)&&a.mapValue.fields&&delete a.mapValue.fields[e.lastSegment()]}isEqual(e){return Mn(this.value,e.value)}getFieldsMap(e){let a=this.value;a.mapValue.fields||(a.mapValue={fields:{}});for(let n=0;n<e.length;++n){let r=a.mapValue.fields[e.get(n)];ip(r)&&r.mapValue.fields||(r={mapValue:{fields:{}}},a.mapValue.fields[e.get(n)]=r),a=r}return a.mapValue.fields}applyChanges(e,a,n){Li(a,((r,i)=>e[r]=i));for(let r of n)delete e[r]}clone(){return new t(xc(this.value))}};function gE(t){let e=[];return Li(t.fields,((a,n)=>{let r=new ka([a]);if(ip(n)){let i=gE(n.mapValue).fields;if(i.length===0)e.push(r);else for(let s of i)e.push(r.child(s))}else e.push(r)})),new Ja(e)}/**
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
 */var Da=class t{constructor(e,a,n,r,i,s,l){this.key=e,this.documentType=a,this.version=n,this.readTime=r,this.createTime=i,this.data=s,this.documentState=l}static newInvalidDocument(e){return new t(e,0,oe.min(),oe.min(),oe.min(),pa.empty(),0)}static newFoundDocument(e,a,n,r){return new t(e,1,a,oe.min(),n,r,0)}static newNoDocument(e,a){return new t(e,2,a,oe.min(),oe.min(),pa.empty(),0)}static newUnknownDocument(e,a){return new t(e,3,a,oe.min(),oe.min(),pa.empty(),2)}convertToFoundDocument(e,a){return!this.createTime.isEqual(oe.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=a,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=pa.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=pa.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=oe.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof t&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new t(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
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
 */var cl=class{constructor(e,a){this.position=e,this.inclusive=a}};function gT(t,e,a){let n=0;for(let r=0;r<t.position.length;r++){let i=e[r],s=t.position[r];if(i.field.isKeyField()?n=ee.comparator(ee.fromName(s.referenceValue),a.key):n=ll(s,a.data.field(i.field)),i.dir==="desc"&&(n*=-1),n!==0)break}return n}function yT(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let a=0;a<t.position.length;a++)if(!Mn(t.position[a],e.position[a]))return!1;return!0}/**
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
 */var dl=class{constructor(e,a="asc"){this.field=e,this.dir=a}};function YM(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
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
 */var hp=class{},St=class t extends hp{constructor(e,a,n){super(),this.field=e,this.op=a,this.value=n}static create(e,a,n){return e.isKeyField()?a==="in"||a==="not-in"?this.createKeyFieldInFilter(e,a,n):new OI(e,a,n):a==="array-contains"?new UI(e,n):a==="in"?new FI(e,n):a==="not-in"?new zI(e,n):a==="array-contains-any"?new qI(e,n):new t(e,a,n)}static createKeyFieldInFilter(e,a,n){return a==="in"?new VI(e,n):new BI(e,n)}matches(e){let a=e.data.field(this.field);return this.op==="!="?a!==null&&a.nullValue===void 0&&this.matchesComparison(ll(a,this.value)):a!==null&&Si(this.value)===Si(a)&&this.matchesComparison(ll(a,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return $(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},On=class t extends hp{constructor(e,a){super(),this.filters=e,this.op=a,this.Pe=null}static create(e,a){return new t(e,a)}matches(e){return yE(this)?this.filters.find((a=>!a.matches(e)))===void 0:this.filters.find((a=>a.matches(e)))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce(((e,a)=>e.concat(a.getFlattenedFilters())),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}};function yE(t){return t.op==="and"}function vE(t){return ZM(t)&&yE(t)}function ZM(t){for(let e of t.filters)if(e instanceof On)return!1;return!0}function MI(t){if(t instanceof St)return t.field.canonicalString()+t.op.toString()+ul(t.value);if(vE(t))return t.filters.map((e=>MI(e))).join(",");{let e=t.filters.map((a=>MI(a))).join(",");return`${t.op}(${e})`}}function IE(t,e){return t instanceof St?(function(n,r){return r instanceof St&&n.op===r.op&&n.field.isEqual(r.field)&&Mn(n.value,r.value)})(t,e):t instanceof On?(function(n,r){return r instanceof On&&n.op===r.op&&n.filters.length===r.filters.length?n.filters.reduce(((i,s,l)=>i&&IE(s,r.filters[l])),!0):!1})(t,e):void $(19439)}function xE(t){return t instanceof St?(function(a){return`${a.field.canonicalString()} ${a.op} ${ul(a.value)}`})(t):t instanceof On?(function(a){return a.op.toString()+" {"+a.getFilters().map(xE).join(" ,")+"}"})(t):"Filter"}var OI=class extends St{constructor(e,a,n){super(e,a,n),this.key=ee.fromName(n.referenceValue)}matches(e){let a=ee.comparator(e.key,this.key);return this.matchesComparison(a)}},VI=class extends St{constructor(e,a){super(e,"in",a),this.keys=bE("in",a)}matches(e){return this.keys.some((a=>a.isEqual(e.key)))}},BI=class extends St{constructor(e,a){super(e,"not-in",a),this.keys=bE("not-in",a)}matches(e){return!this.keys.some((a=>a.isEqual(e.key)))}};function bE(t,e){return(e.arrayValue?.values||[]).map((a=>ee.fromName(a.referenceValue)))}var UI=class extends St{constructor(e,a){super(e,"array-contains",a)}matches(e){let a=e.data.field(this.field);return h1(a)&&kc(a.arrayValue,this.value)}},FI=class extends St{constructor(e,a){super(e,"in",a)}matches(e){let a=e.data.field(this.field);return a!==null&&kc(this.value.arrayValue,a)}},zI=class extends St{constructor(e,a){super(e,"not-in",a)}matches(e){if(kc(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let a=e.data.field(this.field);return a!==null&&a.nullValue===void 0&&!kc(this.value.arrayValue,a)}},qI=class extends St{constructor(e,a){super(e,"array-contains-any",a)}matches(e){let a=e.data.field(this.field);return!(!h1(a)||!a.arrayValue.values)&&a.arrayValue.values.some((n=>kc(this.value.arrayValue,n)))}};/**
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
 */var HI=class{constructor(e,a=null,n=[],r=[],i=null,s=null,l=null){this.path=e,this.collectionGroup=a,this.orderBy=n,this.filters=r,this.limit=i,this.startAt=s,this.endAt=l,this.Te=null}};function vT(t,e=null,a=[],n=[],r=null,i=null,s=null){return new HI(t,e,a,n,r,i,s)}function p1(t){let e=le(t);if(e.Te===null){let a=e.path.canonicalString();e.collectionGroup!==null&&(a+="|cg:"+e.collectionGroup),a+="|f:",a+=e.filters.map((n=>MI(n))).join(","),a+="|ob:",a+=e.orderBy.map((n=>(function(i){return i.field.canonicalString()+i.dir})(n))).join(","),Hc(e.limit)||(a+="|l:",a+=e.limit),e.startAt&&(a+="|lb:",a+=e.startAt.inclusive?"b:":"a:",a+=e.startAt.position.map((n=>ul(n))).join(",")),e.endAt&&(a+="|ub:",a+=e.endAt.inclusive?"a:":"b:",a+=e.endAt.position.map((n=>ul(n))).join(",")),e.Te=a}return e.Te}function m1(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let a=0;a<t.orderBy.length;a++)if(!YM(t.orderBy[a],e.orderBy[a]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let a=0;a<t.filters.length;a++)if(!IE(t.filters[a],e.filters[a]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!yT(t.startAt,e.startAt)&&yT(t.endAt,e.endAt)}function GI(t){return ee.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}/**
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
 */var fl=class{constructor(e,a=null,n=[],r=[],i=null,s="F",l=null,u=null){this.path=e,this.collectionGroup=a,this.explicitOrderBy=n,this.filters=r,this.limit=i,this.limitType=s,this.startAt=l,this.endAt=u,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}};function JM(t,e,a,n,r,i,s,l){return new fl(t,e,a,n,r,i,s,l)}function Fp(t){return new fl(t)}function IT(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function $M(t){return t.collectionGroup!==null}function bc(t){let e=le(t);if(e.Ie===null){e.Ie=[];let a=new Set;for(let i of e.explicitOrderBy)e.Ie.push(i),a.add(i.field.canonicalString());let n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(s){let l=new Dt(ka.comparator);return s.filters.forEach((u=>{u.getFlattenedFilters().forEach((c=>{c.isInequality()&&(l=l.add(c.field))}))})),l})(e).forEach((i=>{a.has(i.canonicalString())||i.isKeyField()||e.Ie.push(new dl(i,n))})),a.has(ka.keyField().canonicalString())||e.Ie.push(new dl(ka.keyField(),n))}return e.Ie}function Nn(t){let e=le(t);return e.Ee||(e.Ee=eO(e,bc(t))),e.Ee}function eO(t,e){if(t.limitType==="F")return vT(t.path,t.collectionGroup,e,t.filters,t.limit,t.startAt,t.endAt);{e=e.map((r=>{let i=r.dir==="desc"?"asc":"desc";return new dl(r.field,i)}));let a=t.endAt?new cl(t.endAt.position,t.endAt.inclusive):null,n=t.startAt?new cl(t.startAt.position,t.startAt.inclusive):null;return vT(t.path,t.collectionGroup,e,t.filters,t.limit,a,n)}}function jI(t,e,a){return new fl(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,a,t.startAt,t.endAt)}function zp(t,e){return m1(Nn(t),Nn(e))&&t.limitType===e.limitType}function wE(t){return`${p1(Nn(t))}|lt:${t.limitType}`}function $o(t){return`Query(target=${(function(a){let n=a.path.canonicalString();return a.collectionGroup!==null&&(n+=" collectionGroup="+a.collectionGroup),a.filters.length>0&&(n+=`, filters: [${a.filters.map((r=>xE(r))).join(", ")}]`),Hc(a.limit)||(n+=", limit: "+a.limit),a.orderBy.length>0&&(n+=`, orderBy: [${a.orderBy.map((r=>(function(s){return`${s.field.canonicalString()} (${s.dir})`})(r))).join(", ")}]`),a.startAt&&(n+=", startAt: ",n+=a.startAt.inclusive?"b:":"a:",n+=a.startAt.position.map((r=>ul(r))).join(",")),a.endAt&&(n+=", endAt: ",n+=a.endAt.inclusive?"a:":"b:",n+=a.endAt.position.map((r=>ul(r))).join(",")),`Target(${n})`})(Nn(t))}; limitType=${t.limitType})`}function qp(t,e){return e.isFoundDocument()&&(function(n,r){let i=r.key.path;return n.collectionGroup!==null?r.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(i):ee.isDocumentKey(n.path)?n.path.isEqual(i):n.path.isImmediateParentOf(i)})(t,e)&&(function(n,r){for(let i of bc(n))if(!i.field.isKeyField()&&r.data.field(i.field)===null)return!1;return!0})(t,e)&&(function(n,r){for(let i of n.filters)if(!i.matches(r))return!1;return!0})(t,e)&&(function(n,r){return!(n.startAt&&!(function(s,l,u){let c=gT(s,l,u);return s.inclusive?c<=0:c<0})(n.startAt,bc(n),r)||n.endAt&&!(function(s,l,u){let c=gT(s,l,u);return s.inclusive?c>=0:c>0})(n.endAt,bc(n),r))})(t,e)}function tO(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function SE(t){return(e,a)=>{let n=!1;for(let r of bc(t)){let i=aO(r,e,a);if(i!==0)return i;n=n||r.field.isKeyField()}return 0}}function aO(t,e,a){let n=t.field.isKeyField()?ee.comparator(e.key,a.key):(function(i,s,l){let u=s.data.field(i),c=l.data.field(i);return u!==null&&c!==null?ll(u,c):$(42886)})(t.field,e,a);switch(t.dir){case"asc":return n;case"desc":return-1*n;default:return $(19790,{direction:t.dir})}}/**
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
 */var vr=class{constructor(e,a){this.mapKeyFn=e,this.equalsFn=a,this.inner={},this.innerSize=0}get(e){let a=this.mapKeyFn(e),n=this.inner[a];if(n!==void 0){for(let[r,i]of n)if(this.equalsFn(r,e))return i}}has(e){return this.get(e)!==void 0}set(e,a){let n=this.mapKeyFn(e),r=this.inner[n];if(r===void 0)return this.inner[n]=[[e,a]],void this.innerSize++;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return void(r[i]=[e,a]);r.push([e,a]),this.innerSize++}delete(e){let a=this.mapKeyFn(e),n=this.inner[a];if(n===void 0)return!1;for(let r=0;r<n.length;r++)if(this.equalsFn(n[r][0],e))return n.length===1?delete this.inner[a]:n.splice(r,1),this.innerSize--,!0;return!1}forEach(e){Li(this.inner,((a,n)=>{for(let[r,i]of n)e(r,i)}))}isEmpty(){return lE(this.inner)}size(){return this.innerSize}};/**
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
 */var nO=new nt(ee.comparator);function Ir(){return nO}var _E=new nt(ee.comparator);function vc(...t){let e=_E;for(let a of t)e=e.insert(a.key,a);return e}function CE(t){let e=_E;return t.forEach(((a,n)=>e=e.insert(a,n.overlayedDocument))),e}function xs(){return wc()}function LE(){return wc()}function wc(){return new vr((t=>t.toString()),((t,e)=>t.isEqual(e)))}var rO=new nt(ee.comparator),iO=new Dt(ee.comparator);function Ie(...t){let e=iO;for(let a of t)e=e.add(a);return e}var sO=new Dt(ve);function oO(){return sO}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function g1(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Ec(e)?"-0":e}}function TE(t){return{integerValue:""+t}}function lO(t,e){return OM(e)?TE(e):g1(t,e)}/**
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
 */var hl=class{constructor(){this._=void 0}};function uO(t,e,a){return t instanceof Cs?(function(r,i){let s={fields:{[cE]:{stringValue:uE},[fE]:{timestampValue:{seconds:r.seconds,nanos:r.nanoseconds}}}};return i&&c1(i)&&(i=Up(i)),i&&(s.fields[dE]=i),{mapValue:s}})(a,e):t instanceof Ls?AE(t,e):t instanceof Ts?kE(t,e):(function(r,i){let s=EE(r,i),l=xT(s)+xT(r.Ae);return NI(s)&&NI(r.Ae)?TE(l):g1(r.serializer,l)})(t,e)}function cO(t,e,a){return t instanceof Ls?AE(t,e):t instanceof Ts?kE(t,e):a}function EE(t,e){return t instanceof pl?(function(n){return NI(n)||(function(i){return!!i&&"doubleValue"in i})(n)})(e)?e:{integerValue:0}:null}var Cs=class extends hl{},Ls=class extends hl{constructor(e){super(),this.elements=e}};function AE(t,e){let a=RE(e);for(let n of t.elements)a.some((r=>Mn(r,n)))||a.push(n);return{arrayValue:{values:a}}}var Ts=class extends hl{constructor(e){super(),this.elements=e}};function kE(t,e){let a=RE(e);for(let n of t.elements)a=a.filter((r=>!Mn(r,n)));return{arrayValue:{values:a}}}var pl=class extends hl{constructor(e,a){super(),this.serializer=e,this.Ae=a}};function xT(t){return Ye(t.integerValue||t.doubleValue)}function RE(t){return h1(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}/**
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
 */var KI=class{constructor(e,a){this.field=e,this.transform=a}};function dO(t,e){return t.field.isEqual(e.field)&&(function(n,r){return n instanceof Ls&&r instanceof Ls||n instanceof Ts&&r instanceof Ts?il(n.elements,r.elements,Mn):n instanceof pl&&r instanceof pl?Mn(n.Ae,r.Ae):n instanceof Cs&&r instanceof Cs})(t.transform,e.transform)}var WI=class{constructor(e,a){this.version=e,this.transformResults=a}},Za=class t{constructor(e,a){this.updateTime=e,this.exists=a}static none(){return new t}static exists(e){return new t(void 0,e)}static updateTime(e){return new t(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function sp(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}var ml=class{};function DE(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new Rc(t.key,Za.none()):new Es(t.key,t.data,Za.none());{let a=t.data,n=pa.empty(),r=new Dt(ka.comparator);for(let i of e.fields)if(!r.has(i)){let s=a.field(i);s===null&&i.length>1&&(i=i.popLast(),s=a.field(i)),s===null?n.delete(i):n.set(i,s),r=r.add(i)}return new Vn(t.key,n,new Ja(r.toArray()),Za.none())}}function fO(t,e,a){t instanceof Es?(function(r,i,s){let l=r.value.clone(),u=wT(r.fieldTransforms,i,s.transformResults);l.setAll(u),i.convertToFoundDocument(s.version,l).setHasCommittedMutations()})(t,e,a):t instanceof Vn?(function(r,i,s){if(!sp(r.precondition,i))return void i.convertToUnknownDocument(s.version);let l=wT(r.fieldTransforms,i,s.transformResults),u=i.data;u.setAll(PE(r)),u.setAll(l),i.convertToFoundDocument(s.version,u).setHasCommittedMutations()})(t,e,a):(function(r,i,s){i.convertToNoDocument(s.version).setHasCommittedMutations()})(0,e,a)}function Sc(t,e,a,n){return t instanceof Es?(function(i,s,l,u){if(!sp(i.precondition,s))return l;let c=i.value.clone(),f=ST(i.fieldTransforms,u,s);return c.setAll(f),s.convertToFoundDocument(s.version,c).setHasLocalMutations(),null})(t,e,a,n):t instanceof Vn?(function(i,s,l,u){if(!sp(i.precondition,s))return l;let c=ST(i.fieldTransforms,u,s),f=s.data;return f.setAll(PE(i)),f.setAll(c),s.convertToFoundDocument(s.version,f).setHasLocalMutations(),l===null?null:l.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map((p=>p.field)))})(t,e,a,n):(function(i,s,l){return sp(i.precondition,s)?(s.convertToNoDocument(s.version).setHasLocalMutations(),null):l})(t,e,a)}function hO(t,e){let a=null;for(let n of t.fieldTransforms){let r=e.data.field(n.field),i=EE(n.transform,r||null);i!=null&&(a===null&&(a=pa.empty()),a.set(n.field,i))}return a||null}function bT(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!(function(n,r){return n===void 0&&r===void 0||!(!n||!r)&&il(n,r,((i,s)=>dO(i,s)))})(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}var Es=class extends ml{constructor(e,a,n,r=[]){super(),this.key=e,this.value=a,this.precondition=n,this.fieldTransforms=r,this.type=0}getFieldMask(){return null}},Vn=class extends ml{constructor(e,a,n,r,i=[]){super(),this.key=e,this.data=a,this.fieldMask=n,this.precondition=r,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function PE(t){let e=new Map;return t.fieldMask.fields.forEach((a=>{if(!a.isEmpty()){let n=t.data.field(a);e.set(a,n)}})),e}function wT(t,e,a){let n=new Map;_e(t.length===a.length,32656,{Re:a.length,Ve:t.length});for(let r=0;r<a.length;r++){let i=t[r],s=i.transform,l=e.data.field(i.field);n.set(i.field,cO(s,l,a[r]))}return n}function ST(t,e,a){let n=new Map;for(let r of t){let i=r.transform,s=a.data.field(r.field);n.set(r.field,uO(i,s,e))}return n}var Rc=class extends ml{constructor(e,a){super(),this.key=e,this.precondition=a,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},pp=class extends ml{constructor(e,a){super(),this.key=e,this.precondition=a,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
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
 */var XI=class{constructor(e,a,n,r){this.batchId=e,this.localWriteTime=a,this.baseMutations=n,this.mutations=r}applyToRemoteDocument(e,a){let n=a.mutationResults;for(let r=0;r<this.mutations.length;r++){let i=this.mutations[r];i.key.isEqual(e.key)&&fO(i,e,n[r])}}applyToLocalView(e,a){for(let n of this.baseMutations)n.key.isEqual(e.key)&&(a=Sc(n,e,a,this.localWriteTime));for(let n of this.mutations)n.key.isEqual(e.key)&&(a=Sc(n,e,a,this.localWriteTime));return a}applyToLocalDocumentSet(e,a){let n=LE();return this.mutations.forEach((r=>{let i=e.get(r.key),s=i.overlayedDocument,l=this.applyToLocalView(s,i.mutatedFields);l=a.has(r.key)?null:l;let u=DE(s,l);u!==null&&n.set(r.key,u),s.isValidDocument()||s.convertToNoDocument(oe.min())})),n}keys(){return this.mutations.reduce(((e,a)=>e.add(a.key)),Ie())}isEqual(e){return this.batchId===e.batchId&&il(this.mutations,e.mutations,((a,n)=>bT(a,n)))&&il(this.baseMutations,e.baseMutations,((a,n)=>bT(a,n)))}},QI=class t{constructor(e,a,n,r){this.batch=e,this.commitVersion=a,this.mutationResults=n,this.docVersions=r}static from(e,a,n){_e(e.mutations.length===n.length,58842,{me:e.mutations.length,fe:n.length});let r=(function(){return rO})(),i=e.mutations;for(let s=0;s<i.length;s++)r=r.insert(i[s].key,n[s].version);return new t(e,a,n,r)}};/**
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
 */var YI=class{constructor(e,a){this.largestBatchId=e,this.mutation=a}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */var ZI=class{constructor(e,a){this.count=e,this.unchangedNames=a}};/**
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
 */var pt,Se;function NE(t){switch(t){case F.OK:return $(64938);case F.CANCELLED:case F.UNKNOWN:case F.DEADLINE_EXCEEDED:case F.RESOURCE_EXHAUSTED:case F.INTERNAL:case F.UNAVAILABLE:case F.UNAUTHENTICATED:return!1;case F.INVALID_ARGUMENT:case F.NOT_FOUND:case F.ALREADY_EXISTS:case F.PERMISSION_DENIED:case F.FAILED_PRECONDITION:case F.ABORTED:case F.OUT_OF_RANGE:case F.UNIMPLEMENTED:case F.DATA_LOSS:return!0;default:return $(15467,{code:t})}}function ME(t){if(t===void 0)return mr("GRPC error has no .code"),F.UNKNOWN;switch(t){case pt.OK:return F.OK;case pt.CANCELLED:return F.CANCELLED;case pt.UNKNOWN:return F.UNKNOWN;case pt.DEADLINE_EXCEEDED:return F.DEADLINE_EXCEEDED;case pt.RESOURCE_EXHAUSTED:return F.RESOURCE_EXHAUSTED;case pt.INTERNAL:return F.INTERNAL;case pt.UNAVAILABLE:return F.UNAVAILABLE;case pt.UNAUTHENTICATED:return F.UNAUTHENTICATED;case pt.INVALID_ARGUMENT:return F.INVALID_ARGUMENT;case pt.NOT_FOUND:return F.NOT_FOUND;case pt.ALREADY_EXISTS:return F.ALREADY_EXISTS;case pt.PERMISSION_DENIED:return F.PERMISSION_DENIED;case pt.FAILED_PRECONDITION:return F.FAILED_PRECONDITION;case pt.ABORTED:return F.ABORTED;case pt.OUT_OF_RANGE:return F.OUT_OF_RANGE;case pt.UNIMPLEMENTED:return F.UNIMPLEMENTED;case pt.DATA_LOSS:return F.DATA_LOSS;default:return $(39323,{code:t})}}(Se=pt||(pt={}))[Se.OK=0]="OK",Se[Se.CANCELLED=1]="CANCELLED",Se[Se.UNKNOWN=2]="UNKNOWN",Se[Se.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Se[Se.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Se[Se.NOT_FOUND=5]="NOT_FOUND",Se[Se.ALREADY_EXISTS=6]="ALREADY_EXISTS",Se[Se.PERMISSION_DENIED=7]="PERMISSION_DENIED",Se[Se.UNAUTHENTICATED=16]="UNAUTHENTICATED",Se[Se.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Se[Se.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Se[Se.ABORTED=10]="ABORTED",Se[Se.OUT_OF_RANGE=11]="OUT_OF_RANGE",Se[Se.UNIMPLEMENTED=12]="UNIMPLEMENTED",Se[Se.INTERNAL=13]="INTERNAL",Se[Se.UNAVAILABLE=14]="UNAVAILABLE",Se[Se.DATA_LOSS=15]="DATA_LOSS";/**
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
 */var pO=null;/**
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
 */function mO(){return new TextEncoder}/**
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
 */var gO=new fr([4294967295,4294967295],0);function _T(t){let e=mO().encode(t),a=new hI;return a.update(e),new Uint8Array(a.digest())}function CT(t){let e=new DataView(t.buffer),a=e.getUint32(0,!0),n=e.getUint32(4,!0),r=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new fr([a,n],0),new fr([r,i],0)]}var JI=class t{constructor(e,a,n){if(this.bitmap=e,this.padding=a,this.hashCount=n,a<0||a>=8)throw new bs(`Invalid padding: ${a}`);if(n<0)throw new bs(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new bs(`Invalid hash count: ${n}`);if(e.length===0&&a!==0)throw new bs(`Invalid padding when bitmap length is 0: ${a}`);this.ge=8*e.length-a,this.pe=fr.fromNumber(this.ge)}ye(e,a,n){let r=e.add(a.multiply(fr.fromNumber(n)));return r.compare(gO)===1&&(r=new fr([r.getBits(0),r.getBits(1)],0)),r.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;let a=_T(e),[n,r]=CT(a);for(let i=0;i<this.hashCount;i++){let s=this.ye(n,r,i);if(!this.we(s))return!1}return!0}static create(e,a,n){let r=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),s=new t(i,r,a);return n.forEach((l=>s.insert(l))),s}insert(e){if(this.ge===0)return;let a=_T(e),[n,r]=CT(a);for(let i=0;i<this.hashCount;i++){let s=this.ye(n,r,i);this.Se(s)}}Se(e){let a=Math.floor(e/8),n=e%8;this.bitmap[a]|=1<<n}},bs=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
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
 */var mp=class t{constructor(e,a,n,r,i){this.snapshotVersion=e,this.targetChanges=a,this.targetMismatches=n,this.documentUpdates=r,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,a,n){let r=new Map;return r.set(e,Dc.createSynthesizedTargetChangeForCurrentChange(e,a,n)),new t(oe.min(),r,new nt(ve),Ir(),Ie())}},Dc=class t{constructor(e,a,n,r,i){this.resumeToken=e,this.current=a,this.addedDocuments=n,this.modifiedDocuments=r,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,a,n){return new t(n,a,Ie(),Ie(),Ie())}};/**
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
 */var nl=class{constructor(e,a,n,r){this.be=e,this.removedTargetIds=a,this.key=n,this.De=r}},gp=class{constructor(e,a){this.targetId=e,this.Ce=a}},yp=class{constructor(e,a,n=Zt.EMPTY_BYTE_STRING,r=null){this.state=e,this.targetIds=a,this.resumeToken=n,this.cause=r}},vp=class{constructor(){this.ve=0,this.Fe=LT(),this.Me=Zt.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=Ie(),a=Ie(),n=Ie();return this.Fe.forEach(((r,i)=>{switch(i){case 0:e=e.add(r);break;case 2:a=a.add(r);break;case 1:n=n.add(r);break;default:$(38017,{changeType:i})}})),new Dc(this.Me,this.xe,e,a,n)}qe(){this.Oe=!1,this.Fe=LT()}Qe(e,a){this.Oe=!0,this.Fe=this.Fe.insert(e,a)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,_e(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}},$I=class{constructor(e){this.Ge=e,this.ze=new Map,this.je=Ir(),this.Je=ap(),this.He=ap(),this.Ye=new nt(ve)}Ze(e){for(let a of e.be)e.De&&e.De.isFoundDocument()?this.Xe(a,e.De):this.et(a,e.key,e.De);for(let a of e.removedTargetIds)this.et(a,e.key,e.De)}tt(e){this.forEachTarget(e,(a=>{let n=this.nt(a);switch(e.state){case 0:this.rt(a)&&n.Le(e.resumeToken);break;case 1:n.Ke(),n.Ne||n.qe(),n.Le(e.resumeToken);break;case 2:n.Ke(),n.Ne||this.removeTarget(a);break;case 3:this.rt(a)&&(n.We(),n.Le(e.resumeToken));break;case 4:this.rt(a)&&(this.it(a),n.Le(e.resumeToken));break;default:$(56790,{state:e.state})}}))}forEachTarget(e,a){e.targetIds.length>0?e.targetIds.forEach(a):this.ze.forEach(((n,r)=>{this.rt(r)&&a(r)}))}st(e){let a=e.targetId,n=e.Ce.count,r=this.ot(a);if(r){let i=r.target;if(GI(i))if(n===0){let s=new ee(i.path);this.et(a,s,Da.newNoDocument(s,oe.min()))}else _e(n===1,20013,{expectedCount:n});else{let s=this._t(a);if(s!==n){let l=this.ut(e),u=l?this.ct(l,e,s):1;if(u!==0){this.it(a);let c=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(a,c)}pO?.lt((function(f,p,m,g,A){let k={localCacheCount:f,existenceFilterCount:p.count,databaseId:m.database,projectId:m.projectId},T=p.unchangedNames;return T&&(k.bloomFilter={applied:A===0,hashCount:T?.hashCount??0,bitmapLength:T?.bits?.bitmap?.length??0,padding:T?.bits?.padding??0,mightContain:b=>g?.mightContain(b)??!1}),k})(s,e.Ce,this.Ge.ht(),l,u))}}}}ut(e){let a=e.Ce.unchangedNames;if(!a||!a.bits)return null;let{bits:{bitmap:n="",padding:r=0},hashCount:i=0}=a,s,l;try{s=yr(n).toUint8Array()}catch(u){if(u instanceof cp)return Cc("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{l=new JI(s,r,i)}catch(u){return Cc(u instanceof bs?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return l.ge===0?null:l}ct(e,a,n){return a.Ce.count===n-this.Pt(e,a.targetId)?0:2}Pt(e,a){let n=this.Ge.getRemoteKeysForTarget(a),r=0;return n.forEach((i=>{let s=this.Ge.ht(),l=`projects/${s.projectId}/databases/${s.database}/documents/${i.path.canonicalString()}`;e.mightContain(l)||(this.et(a,i,null),r++)})),r}Tt(e){let a=new Map;this.ze.forEach(((i,s)=>{let l=this.ot(s);if(l){if(i.current&&GI(l.target)){let u=new ee(l.target.path);this.It(u).has(s)||this.Et(s,u)||this.et(s,u,Da.newNoDocument(u,e))}i.Be&&(a.set(s,i.ke()),i.qe())}}));let n=Ie();this.He.forEach(((i,s)=>{let l=!0;s.forEachWhile((u=>{let c=this.ot(u);return!c||c.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)})),l&&(n=n.add(i))})),this.je.forEach(((i,s)=>s.setReadTime(e)));let r=new mp(e,a,this.Ye,this.je,n);return this.je=Ir(),this.Je=ap(),this.He=ap(),this.Ye=new nt(ve),r}Xe(e,a){if(!this.rt(e))return;let n=this.Et(e,a.key)?2:0;this.nt(e).Qe(a.key,n),this.je=this.je.insert(a.key,a),this.Je=this.Je.insert(a.key,this.It(a.key).add(e)),this.He=this.He.insert(a.key,this.dt(a.key).add(e))}et(e,a,n){if(!this.rt(e))return;let r=this.nt(e);this.Et(e,a)?r.Qe(a,1):r.$e(a),this.He=this.He.insert(a,this.dt(a).delete(e)),this.He=this.He.insert(a,this.dt(a).add(e)),n&&(this.je=this.je.insert(a,n))}removeTarget(e){this.ze.delete(e)}_t(e){let a=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+a.addedDocuments.size-a.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let a=this.ze.get(e);return a||(a=new vp,this.ze.set(e,a)),a}dt(e){let a=this.He.get(e);return a||(a=new Dt(ve),this.He=this.He.insert(e,a)),a}It(e){let a=this.Je.get(e);return a||(a=new Dt(ve),this.Je=this.Je.insert(e,a)),a}rt(e){let a=this.ot(e)!==null;return a||Z("WatchChangeAggregator","Detected inactive target",e),a}ot(e){let a=this.ze.get(e);return a&&a.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new vp),this.Ge.getRemoteKeysForTarget(e).forEach((a=>{this.et(e,a,null)}))}Et(e,a){return this.Ge.getRemoteKeysForTarget(e).has(a)}};function ap(){return new nt(ee.comparator)}function LT(){return new nt(ee.comparator)}var yO={asc:"ASCENDING",desc:"DESCENDING"},vO={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},IO={and:"AND",or:"OR"},e0=class{constructor(e,a){this.databaseId=e,this.useProto3Json=a}};function t0(t,e){return t.useProto3Json||Hc(e)?e:{value:e}}function Ip(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function OE(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function xO(t,e){return Ip(t,e.toTimestamp())}function Ra(t){return _e(!!t,49232),oe.fromTimestamp((function(a){let n=gr(a);return new yt(n.seconds,n.nanos)})(t))}function y1(t,e){return a0(t,e).canonicalString()}function a0(t,e){let a=(function(r){return new Ke(["projects",r.projectId,"databases",r.database])})(t).child("documents");return e===void 0?a:a.child(e)}function VE(t){let e=Ke.fromString(t);return _e(HE(e),10190,{key:e.toString()}),e}function xp(t,e){return y1(t.databaseId,e.path)}function _c(t,e){let a=VE(e);if(a.get(1)!==t.databaseId.projectId)throw new Q(F.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+a.get(1)+" vs "+t.databaseId.projectId);if(a.get(3)!==t.databaseId.database)throw new Q(F.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+a.get(3)+" vs "+t.databaseId.database);return new ee(UE(a))}function BE(t,e){return y1(t.databaseId,e)}function bO(t){let e=VE(t);return e.length===4?Ke.emptyPath():UE(e)}function n0(t){return new Ke(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function UE(t){return _e(t.length>4&&t.get(4)==="documents",29091,{key:t.toString()}),t.popFirst(5)}function TT(t,e,a){return{name:xp(t,e),fields:a.value.mapValue.fields}}function wO(t,e){return"found"in e?(function(n,r){_e(!!r.found,43571),r.found.name,r.found.updateTime;let i=_c(n,r.found.name),s=Ra(r.found.updateTime),l=r.found.createTime?Ra(r.found.createTime):oe.min(),u=new pa({mapValue:{fields:r.found.fields}});return Da.newFoundDocument(i,s,l,u)})(t,e):"missing"in e?(function(n,r){_e(!!r.missing,3894),_e(!!r.readTime,22933);let i=_c(n,r.missing),s=Ra(r.readTime);return Da.newNoDocument(i,s)})(t,e):$(7234,{result:e})}function SO(t,e){let a;if("targetChange"in e){e.targetChange;let n=(function(c){return c==="NO_CHANGE"?0:c==="ADD"?1:c==="REMOVE"?2:c==="CURRENT"?3:c==="RESET"?4:$(39313,{state:c})})(e.targetChange.targetChangeType||"NO_CHANGE"),r=e.targetChange.targetIds||[],i=(function(c,f){return c.useProto3Json?(_e(f===void 0||typeof f=="string",58123),Zt.fromBase64String(f||"")):(_e(f===void 0||f instanceof Buffer||f instanceof Uint8Array,16193),Zt.fromUint8Array(f||new Uint8Array))})(t,e.targetChange.resumeToken),s=e.targetChange.cause,l=s&&(function(c){let f=c.code===void 0?F.UNKNOWN:ME(c.code);return new Q(f,c.message||"")})(s);a=new yp(n,r,i,l||null)}else if("documentChange"in e){e.documentChange;let n=e.documentChange;n.document,n.document.name,n.document.updateTime;let r=_c(t,n.document.name),i=Ra(n.document.updateTime),s=n.document.createTime?Ra(n.document.createTime):oe.min(),l=new pa({mapValue:{fields:n.document.fields}}),u=Da.newFoundDocument(r,i,s,l),c=n.targetIds||[],f=n.removedTargetIds||[];a=new nl(c,f,u.key,u)}else if("documentDelete"in e){e.documentDelete;let n=e.documentDelete;n.document;let r=_c(t,n.document),i=n.readTime?Ra(n.readTime):oe.min(),s=Da.newNoDocument(r,i),l=n.removedTargetIds||[];a=new nl([],l,s.key,s)}else if("documentRemove"in e){e.documentRemove;let n=e.documentRemove;n.document;let r=_c(t,n.document),i=n.removedTargetIds||[];a=new nl([],i,r,null)}else{if(!("filter"in e))return $(11601,{Rt:e});{e.filter;let n=e.filter;n.targetId;let{count:r=0,unchangedNames:i}=n,s=new ZI(r,i),l=n.targetId;a=new gp(l,s)}}return a}function FE(t,e){let a;if(e instanceof Es)a={update:TT(t,e.key,e.value)};else if(e instanceof Rc)a={delete:xp(t,e.key)};else if(e instanceof Vn)a={update:TT(t,e.key,e.data),updateMask:DO(e.fieldMask)};else{if(!(e instanceof pp))return $(16599,{Vt:e.type});a={verify:xp(t,e.key)}}return e.fieldTransforms.length>0&&(a.updateTransforms=e.fieldTransforms.map((n=>(function(i,s){let l=s.transform;if(l instanceof Cs)return{fieldPath:s.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof Ls)return{fieldPath:s.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof Ts)return{fieldPath:s.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof pl)return{fieldPath:s.field.canonicalString(),increment:l.Ae};throw $(20930,{transform:s.transform})})(0,n)))),e.precondition.isNone||(a.currentDocument=(function(r,i){return i.updateTime!==void 0?{updateTime:xO(r,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:$(27497)})(t,e.precondition)),a}function _O(t,e){return t&&t.length>0?(_e(e!==void 0,14353),t.map((a=>(function(r,i){let s=r.updateTime?Ra(r.updateTime):Ra(i);return s.isEqual(oe.min())&&(s=Ra(i)),new WI(s,r.transformResults||[])})(a,e)))):[]}function CO(t,e){return{documents:[BE(t,e.path)]}}function LO(t,e){let a={structuredQuery:{}},n=e.path,r;e.collectionGroup!==null?(r=n,a.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(r=n.popLast(),a.structuredQuery.from=[{collectionId:n.lastSegment()}]),a.parent=BE(t,r);let i=(function(c){if(c.length!==0)return qE(On.create(c,"and"))})(e.filters);i&&(a.structuredQuery.where=i);let s=(function(c){if(c.length!==0)return c.map((f=>(function(m){return{field:el(m.field),direction:AO(m.dir)}})(f)))})(e.orderBy);s&&(a.structuredQuery.orderBy=s);let l=t0(t,e.limit);return l!==null&&(a.structuredQuery.limit=l),e.startAt&&(a.structuredQuery.startAt=(function(c){return{before:c.inclusive,values:c.position}})(e.startAt)),e.endAt&&(a.structuredQuery.endAt=(function(c){return{before:!c.inclusive,values:c.position}})(e.endAt)),{ft:a,parent:r}}function TO(t){let e=bO(t.parent),a=t.structuredQuery,n=a.from?a.from.length:0,r=null;if(n>0){_e(n===1,65062);let f=a.from[0];f.allDescendants?r=f.collectionId:e=e.child(f.collectionId)}let i=[];a.where&&(i=(function(p){let m=zE(p);return m instanceof On&&vE(m)?m.getFilters():[m]})(a.where));let s=[];a.orderBy&&(s=(function(p){return p.map((m=>(function(A){return new dl(tl(A.field),(function(T){switch(T){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(A.direction))})(m)))})(a.orderBy));let l=null;a.limit&&(l=(function(p){let m;return m=typeof p=="object"?p.value:p,Hc(m)?null:m})(a.limit));let u=null;a.startAt&&(u=(function(p){let m=!!p.before,g=p.values||[];return new cl(g,m)})(a.startAt));let c=null;return a.endAt&&(c=(function(p){let m=!p.before,g=p.values||[];return new cl(g,m)})(a.endAt)),JM(e,r,s,i,l,"F",u,c)}function EO(t,e){let a=(function(r){switch(r){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return $(28987,{purpose:r})}})(e.purpose);return a==null?null:{"goog-listen-tags":a}}function zE(t){return t.unaryFilter!==void 0?(function(a){switch(a.unaryFilter.op){case"IS_NAN":let n=tl(a.unaryFilter.field);return St.create(n,"==",{doubleValue:NaN});case"IS_NULL":let r=tl(a.unaryFilter.field);return St.create(r,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=tl(a.unaryFilter.field);return St.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let s=tl(a.unaryFilter.field);return St.create(s,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return $(61313);default:return $(60726)}})(t):t.fieldFilter!==void 0?(function(a){return St.create(tl(a.fieldFilter.field),(function(r){switch(r){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return $(58110);default:return $(50506)}})(a.fieldFilter.op),a.fieldFilter.value)})(t):t.compositeFilter!==void 0?(function(a){return On.create(a.compositeFilter.filters.map((n=>zE(n))),(function(r){switch(r){case"AND":return"and";case"OR":return"or";default:return $(1026)}})(a.compositeFilter.op))})(t):$(30097,{filter:t})}function AO(t){return yO[t]}function kO(t){return vO[t]}function RO(t){return IO[t]}function el(t){return{fieldPath:t.canonicalString()}}function tl(t){return ka.fromServerFormat(t.fieldPath)}function qE(t){return t instanceof St?(function(a){if(a.op==="=="){if(mT(a.value))return{unaryFilter:{field:el(a.field),op:"IS_NAN"}};if(pT(a.value))return{unaryFilter:{field:el(a.field),op:"IS_NULL"}}}else if(a.op==="!="){if(mT(a.value))return{unaryFilter:{field:el(a.field),op:"IS_NOT_NAN"}};if(pT(a.value))return{unaryFilter:{field:el(a.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:el(a.field),op:kO(a.op),value:a.value}}})(t):t instanceof On?(function(a){let n=a.getFilters().map((r=>qE(r)));return n.length===1?n[0]:{compositeFilter:{op:RO(a.op),filters:n}}})(t):$(54877,{filter:t})}function DO(t){let e=[];return t.fields.forEach((a=>e.push(a.canonicalString()))),{fieldPaths:e}}function HE(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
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
 */var Pc=class t{constructor(e,a,n,r,i=oe.min(),s=oe.min(),l=Zt.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=a,this.purpose=n,this.sequenceNumber=r,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=s,this.resumeToken=l,this.expectedCount=u}withSequenceNumber(e){return new t(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,a){return new t(this.target,this.targetId,this.purpose,this.sequenceNumber,a,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new t(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new t(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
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
 */var r0=class{constructor(e){this.yt=e}};function PO(t){let e=TO({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?jI(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var bp=class{constructor(){}Dt(e,a){this.Ct(e,a),a.vt()}Ct(e,a){if("nullValue"in e)this.Ft(a,5);else if("booleanValue"in e)this.Ft(a,10),a.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(a,15),a.Mt(Ye(e.integerValue));else if("doubleValue"in e){let n=Ye(e.doubleValue);isNaN(n)?this.Ft(a,13):(this.Ft(a,15),Ec(n)?a.Mt(0):a.Mt(n))}else if("timestampValue"in e){let n=e.timestampValue;this.Ft(a,20),typeof n=="string"&&(n=gr(n)),a.xt(`${n.seconds||""}`),a.Mt(n.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,a),this.Nt(a);else if("bytesValue"in e)this.Ft(a,30),a.Bt(yr(e.bytesValue)),this.Nt(a);else if("referenceValue"in e)this.Lt(e.referenceValue,a);else if("geoPointValue"in e){let n=e.geoPointValue;this.Ft(a,45),a.Mt(n.latitude||0),a.Mt(n.longitude||0)}else"mapValue"in e?mE(e)?this.Ft(a,Number.MAX_SAFE_INTEGER):pE(e)?this.kt(e.mapValue,a):(this.qt(e.mapValue,a),this.Nt(a)):"arrayValue"in e?(this.Qt(e.arrayValue,a),this.Nt(a)):$(19022,{$t:e})}Ot(e,a){this.Ft(a,25),this.Ut(e,a)}Ut(e,a){a.xt(e)}qt(e,a){let n=e.fields||{};this.Ft(a,55);for(let r of Object.keys(n))this.Ot(r,a),this.Ct(n[r],a)}kt(e,a){let n=e.fields||{};this.Ft(a,53);let r=ol,i=n[r].arrayValue?.values?.length||0;this.Ft(a,15),a.Mt(Ye(i)),this.Ot(r,a),this.Ct(n[r],a)}Qt(e,a){let n=e.values||[];this.Ft(a,50);for(let r of n)this.Ct(r,a)}Lt(e,a){this.Ft(a,37),ee.fromName(e).path.forEach((n=>{this.Ft(a,60),this.Ut(n,a)}))}Ft(e,a){e.Mt(a)}Nt(e){e.Mt(2)}};bp.Kt=new bp;/**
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
 */var i0=class{constructor(){this.Cn=new s0}addToCollectionParentIndex(e,a){return this.Cn.add(a),H.resolve()}getCollectionParents(e,a){return H.resolve(this.Cn.getEntries(a))}addFieldIndex(e,a){return H.resolve()}deleteFieldIndex(e,a){return H.resolve()}deleteAllFieldIndexes(e){return H.resolve()}createTargetIndexes(e,a){return H.resolve()}getDocumentsMatchingTarget(e,a){return H.resolve(null)}getIndexType(e,a){return H.resolve(0)}getFieldIndexes(e,a){return H.resolve([])}getNextCollectionGroupToUpdate(e){return H.resolve(null)}getMinOffset(e,a){return H.resolve(_s.min())}getMinOffsetFromCollectionGroup(e,a){return H.resolve(_s.min())}updateCollectionGroup(e,a,n){return H.resolve()}updateIndexEntries(e,a){return H.resolve()}},s0=class{constructor(){this.index={}}add(e){let a=e.lastSegment(),n=e.popLast(),r=this.index[a]||new Dt(Ke.comparator),i=!r.has(n);return this.index[a]=r.add(n),i}has(e){let a=e.lastSegment(),n=e.popLast(),r=this.index[a];return r&&r.has(n)}getEntries(e){return(this.index[e]||new Dt(Ke.comparator)).toArray()}};/**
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
 */var B5=new Uint8Array(0);/**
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
 */var ET={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},GE=41943040,Ya=class t{static withCacheSize(e){return new t(e,t.DEFAULT_COLLECTION_PERCENTILE,t.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,a,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=a,this.maximumSequenceNumbersToCollect=n}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */Ya.DEFAULT_COLLECTION_PERCENTILE=10,Ya.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Ya.DEFAULT=new Ya(GE,Ya.DEFAULT_COLLECTION_PERCENTILE,Ya.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Ya.DISABLED=new Ya(-1,0,0);/**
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
 */var Nc=class t{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new t(0)}static cr(){return new t(-1)}};/**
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
 */var AT="LruGarbageCollector",jE=1048576;function kT([t,e],[a,n]){let r=ve(t,a);return r===0?ve(e,n):r}var o0=class{constructor(e){this.Ir=e,this.buffer=new Dt(kT),this.Er=0}dr(){return++this.Er}Ar(e){let a=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(a);else{let n=this.buffer.last();kT(a,n)<0&&(this.buffer=this.buffer.delete(n).add(a))}}get maxValue(){return this.buffer.last()[0]}},l0=class{constructor(e,a,n){this.garbageCollector=e,this.asyncQueue=a,this.localStore=n,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){Z(AT,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(a){_l(a)?Z(AT,"Ignoring IndexedDB error during garbage collection: ",a):await Sl(a)}await this.Vr(3e5)}))}},u0=class{constructor(e,a){this.mr=e,this.params=a}calculateTargetCount(e,a){return this.mr.gr(e).next((n=>Math.floor(a/100*n)))}nthSequenceNumber(e,a){if(a===0)return H.resolve(sl.ce);let n=new o0(a);return this.mr.forEachTarget(e,(r=>n.Ar(r.sequenceNumber))).next((()=>this.mr.pr(e,(r=>n.Ar(r))))).next((()=>n.maxValue))}removeTargets(e,a,n){return this.mr.removeTargets(e,a,n)}removeOrphanedDocuments(e,a){return this.mr.removeOrphanedDocuments(e,a)}collect(e,a){return this.params.cacheSizeCollectionThreshold===-1?(Z("LruGarbageCollector","Garbage collection skipped; disabled"),H.resolve(ET)):this.getCacheSize(e).next((n=>n<this.params.cacheSizeCollectionThreshold?(Z("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),ET):this.yr(e,a)))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,a){let n,r,i,s,l,u,c,f=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((p=>(p>this.params.maximumSequenceNumbersToCollect?(Z("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${p}`),r=this.params.maximumSequenceNumbersToCollect):r=p,s=Date.now(),this.nthSequenceNumber(e,r)))).next((p=>(n=p,l=Date.now(),this.removeTargets(e,n,a)))).next((p=>(i=p,u=Date.now(),this.removeOrphanedDocuments(e,n)))).next((p=>(c=Date.now(),Jo()<=pe.DEBUG&&Z("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${s-f}ms
	Determined least recently used ${r} in `+(l-s)+`ms
	Removed ${i} targets in `+(u-l)+`ms
	Removed ${p} documents in `+(c-u)+`ms
Total Duration: ${c-f}ms`),H.resolve({didRun:!0,sequenceNumbersCollected:r,targetsRemoved:i,documentsRemoved:p}))))}};function NO(t,e){return new u0(t,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var c0=class{constructor(){this.changes=new vr((e=>e.toString()),((e,a)=>e.isEqual(a))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,a){this.assertNotApplied(),this.changes.set(e,Da.newInvalidDocument(e).setReadTime(a))}getEntry(e,a){this.assertNotApplied();let n=this.changes.get(a);return n!==void 0?H.resolve(n):this.getFromCache(e,a)}getEntries(e,a){return this.getAllFromCache(e,a)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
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
 */var d0=class{constructor(e,a){this.overlayedDocument=e,this.mutatedFields=a}};/**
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
 */var f0=class{constructor(e,a,n,r){this.remoteDocumentCache=e,this.mutationQueue=a,this.documentOverlayCache=n,this.indexManager=r}getDocument(e,a){let n=null;return this.documentOverlayCache.getOverlay(e,a).next((r=>(n=r,this.remoteDocumentCache.getEntry(e,a)))).next((r=>(n!==null&&Sc(n.mutation,r,Ja.empty(),yt.now()),r)))}getDocuments(e,a){return this.remoteDocumentCache.getEntries(e,a).next((n=>this.getLocalViewOfDocuments(e,n,Ie()).next((()=>n))))}getLocalViewOfDocuments(e,a,n=Ie()){let r=xs();return this.populateOverlays(e,r,a).next((()=>this.computeViews(e,a,r,n).next((i=>{let s=vc();return i.forEach(((l,u)=>{s=s.insert(l,u.overlayedDocument)})),s}))))}getOverlayedDocuments(e,a){let n=xs();return this.populateOverlays(e,n,a).next((()=>this.computeViews(e,a,n,Ie())))}populateOverlays(e,a,n){let r=[];return n.forEach((i=>{a.has(i)||r.push(i)})),this.documentOverlayCache.getOverlays(e,r).next((i=>{i.forEach(((s,l)=>{a.set(s,l)}))}))}computeViews(e,a,n,r){let i=Ir(),s=wc(),l=(function(){return wc()})();return a.forEach(((u,c)=>{let f=n.get(c.key);r.has(c.key)&&(f===void 0||f.mutation instanceof Vn)?i=i.insert(c.key,c):f!==void 0?(s.set(c.key,f.mutation.getFieldMask()),Sc(f.mutation,c,f.mutation.getFieldMask(),yt.now())):s.set(c.key,Ja.empty())})),this.recalculateAndSaveOverlays(e,i).next((u=>(u.forEach(((c,f)=>s.set(c,f))),a.forEach(((c,f)=>l.set(c,new d0(f,s.get(c)??null)))),l)))}recalculateAndSaveOverlays(e,a){let n=wc(),r=new nt(((s,l)=>s-l)),i=Ie();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,a).next((s=>{for(let l of s)l.keys().forEach((u=>{let c=a.get(u);if(c===null)return;let f=n.get(u)||Ja.empty();f=l.applyToLocalView(c,f),n.set(u,f);let p=(r.get(l.batchId)||Ie()).add(u);r=r.insert(l.batchId,p)}))})).next((()=>{let s=[],l=r.getReverseIterator();for(;l.hasNext();){let u=l.getNext(),c=u.key,f=u.value,p=LE();f.forEach((m=>{if(!i.has(m)){let g=DE(a.get(m),n.get(m));g!==null&&p.set(m,g),i=i.add(m)}})),s.push(this.documentOverlayCache.saveOverlays(e,c,p))}return H.waitFor(s)})).next((()=>n))}recalculateAndSaveOverlaysForDocumentKeys(e,a){return this.remoteDocumentCache.getEntries(e,a).next((n=>this.recalculateAndSaveOverlays(e,n)))}getDocumentsMatchingQuery(e,a,n,r){return(function(s){return ee.isDocumentKey(s.path)&&s.collectionGroup===null&&s.filters.length===0})(a)?this.getDocumentsMatchingDocumentQuery(e,a.path):$M(a)?this.getDocumentsMatchingCollectionGroupQuery(e,a,n,r):this.getDocumentsMatchingCollectionQuery(e,a,n,r)}getNextDocuments(e,a,n,r){return this.remoteDocumentCache.getAllFromCollectionGroup(e,a,n,r).next((i=>{let s=r-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,a,n.largestBatchId,r-i.size):H.resolve(xs()),l=Tc,u=i;return s.next((c=>H.forEach(c,((f,p)=>(l<p.largestBatchId&&(l=p.largestBatchId),i.get(f)?H.resolve():this.remoteDocumentCache.getEntry(e,f).next((m=>{u=u.insert(f,m)}))))).next((()=>this.populateOverlays(e,c,i))).next((()=>this.computeViews(e,u,c,Ie()))).next((f=>({batchId:l,changes:CE(f)})))))}))}getDocumentsMatchingDocumentQuery(e,a){return this.getDocument(e,new ee(a)).next((n=>{let r=vc();return n.isFoundDocument()&&(r=r.insert(n.key,n)),r}))}getDocumentsMatchingCollectionGroupQuery(e,a,n,r){let i=a.collectionGroup,s=vc();return this.indexManager.getCollectionParents(e,i).next((l=>H.forEach(l,(u=>{let c=(function(p,m){return new fl(m,null,p.explicitOrderBy.slice(),p.filters.slice(),p.limit,p.limitType,p.startAt,p.endAt)})(a,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,c,n,r).next((f=>{f.forEach(((p,m)=>{s=s.insert(p,m)}))}))})).next((()=>s))))}getDocumentsMatchingCollectionQuery(e,a,n,r){let i;return this.documentOverlayCache.getOverlaysForCollection(e,a.path,n.largestBatchId).next((s=>(i=s,this.remoteDocumentCache.getDocumentsMatchingQuery(e,a,n,i,r)))).next((s=>{i.forEach(((u,c)=>{let f=c.getKey();s.get(f)===null&&(s=s.insert(f,Da.newInvalidDocument(f)))}));let l=vc();return s.forEach(((u,c)=>{let f=i.get(u);f!==void 0&&Sc(f.mutation,c,Ja.empty(),yt.now()),qp(a,c)&&(l=l.insert(u,c))})),l}))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var h0=class{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,a){return H.resolve(this.Lr.get(a))}saveBundleMetadata(e,a){return this.Lr.set(a.id,(function(r){return{id:r.id,version:r.version,createTime:Ra(r.createTime)}})(a)),H.resolve()}getNamedQuery(e,a){return H.resolve(this.kr.get(a))}saveNamedQuery(e,a){return this.kr.set(a.name,(function(r){return{name:r.name,query:PO(r.bundledQuery),readTime:Ra(r.readTime)}})(a)),H.resolve()}};/**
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
 */var p0=class{constructor(){this.overlays=new nt(ee.comparator),this.qr=new Map}getOverlay(e,a){return H.resolve(this.overlays.get(a))}getOverlays(e,a){let n=xs();return H.forEach(a,(r=>this.getOverlay(e,r).next((i=>{i!==null&&n.set(r,i)})))).next((()=>n))}saveOverlays(e,a,n){return n.forEach(((r,i)=>{this.St(e,a,i)})),H.resolve()}removeOverlaysForBatchId(e,a,n){let r=this.qr.get(n);return r!==void 0&&(r.forEach((i=>this.overlays=this.overlays.remove(i))),this.qr.delete(n)),H.resolve()}getOverlaysForCollection(e,a,n){let r=xs(),i=a.length+1,s=new ee(a.child("")),l=this.overlays.getIteratorFrom(s);for(;l.hasNext();){let u=l.getNext().value,c=u.getKey();if(!a.isPrefixOf(c.path))break;c.path.length===i&&u.largestBatchId>n&&r.set(u.getKey(),u)}return H.resolve(r)}getOverlaysForCollectionGroup(e,a,n,r){let i=new nt(((c,f)=>c-f)),s=this.overlays.getIterator();for(;s.hasNext();){let c=s.getNext().value;if(c.getKey().getCollectionGroup()===a&&c.largestBatchId>n){let f=i.get(c.largestBatchId);f===null&&(f=xs(),i=i.insert(c.largestBatchId,f)),f.set(c.getKey(),c)}}let l=xs(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach(((c,f)=>l.set(c,f))),!(l.size()>=r)););return H.resolve(l)}St(e,a,n){let r=this.overlays.get(n.key);if(r!==null){let s=this.qr.get(r.largestBatchId).delete(n.key);this.qr.set(r.largestBatchId,s)}this.overlays=this.overlays.insert(n.key,new YI(a,n));let i=this.qr.get(a);i===void 0&&(i=Ie(),this.qr.set(a,i)),this.qr.set(a,i.add(n.key))}};/**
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
 */var m0=class{constructor(){this.sessionToken=Zt.EMPTY_BYTE_STRING}getSessionToken(e){return H.resolve(this.sessionToken)}setSessionToken(e,a){return this.sessionToken=a,H.resolve()}};/**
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
 */var Mc=class{constructor(){this.Qr=new Dt(mt.$r),this.Ur=new Dt(mt.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,a){let n=new mt(e,a);this.Qr=this.Qr.add(n),this.Ur=this.Ur.add(n)}Wr(e,a){e.forEach((n=>this.addReference(n,a)))}removeReference(e,a){this.Gr(new mt(e,a))}zr(e,a){e.forEach((n=>this.removeReference(n,a)))}jr(e){let a=new ee(new Ke([])),n=new mt(a,e),r=new mt(a,e+1),i=[];return this.Ur.forEachInRange([n,r],(s=>{this.Gr(s),i.push(s.key)})),i}Jr(){this.Qr.forEach((e=>this.Gr(e)))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){let a=new ee(new Ke([])),n=new mt(a,e),r=new mt(a,e+1),i=Ie();return this.Ur.forEachInRange([n,r],(s=>{i=i.add(s.key)})),i}containsKey(e){let a=new mt(e,0),n=this.Qr.firstAfterOrEqual(a);return n!==null&&e.isEqual(n.key)}},mt=class{constructor(e,a){this.key=e,this.Yr=a}static $r(e,a){return ee.comparator(e.key,a.key)||ve(e.Yr,a.Yr)}static Kr(e,a){return ve(e.Yr,a.Yr)||ee.comparator(e.key,a.key)}};/**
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
 */var g0=class{constructor(e,a){this.indexManager=e,this.referenceDelegate=a,this.mutationQueue=[],this.tr=1,this.Zr=new Dt(mt.$r)}checkEmpty(e){return H.resolve(this.mutationQueue.length===0)}addMutationBatch(e,a,n,r){let i=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let s=new XI(i,a,n,r);this.mutationQueue.push(s);for(let l of r)this.Zr=this.Zr.add(new mt(l.key,i)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return H.resolve(s)}lookupMutationBatch(e,a){return H.resolve(this.Xr(a))}getNextMutationBatchAfterBatchId(e,a){let n=a+1,r=this.ei(n),i=r<0?0:r;return H.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return H.resolve(this.mutationQueue.length===0?u1:this.tr-1)}getAllMutationBatches(e){return H.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,a){let n=new mt(a,0),r=new mt(a,Number.POSITIVE_INFINITY),i=[];return this.Zr.forEachInRange([n,r],(s=>{let l=this.Xr(s.Yr);i.push(l)})),H.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,a){let n=new Dt(ve);return a.forEach((r=>{let i=new mt(r,0),s=new mt(r,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([i,s],(l=>{n=n.add(l.Yr)}))})),H.resolve(this.ti(n))}getAllMutationBatchesAffectingQuery(e,a){let n=a.path,r=n.length+1,i=n;ee.isDocumentKey(i)||(i=i.child(""));let s=new mt(new ee(i),0),l=new Dt(ve);return this.Zr.forEachWhile((u=>{let c=u.key.path;return!!n.isPrefixOf(c)&&(c.length===r&&(l=l.add(u.Yr)),!0)}),s),H.resolve(this.ti(l))}ti(e){let a=[];return e.forEach((n=>{let r=this.Xr(n);r!==null&&a.push(r)})),a}removeMutationBatch(e,a){_e(this.ni(a.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.Zr;return H.forEach(a.mutations,(r=>{let i=new mt(r.key,a.batchId);return n=n.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,r.key)})).next((()=>{this.Zr=n}))}ir(e){}containsKey(e,a){let n=new mt(a,0),r=this.Zr.firstAfterOrEqual(n);return H.resolve(a.isEqual(r&&r.key))}performConsistencyCheck(e){return this.mutationQueue.length,H.resolve()}ni(e,a){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){let a=this.ei(e);return a<0||a>=this.mutationQueue.length?null:this.mutationQueue[a]}};/**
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
 */var y0=class{constructor(e){this.ri=e,this.docs=(function(){return new nt(ee.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,a){let n=a.key,r=this.docs.get(n),i=r?r.size:0,s=this.ri(a);return this.docs=this.docs.insert(n,{document:a.mutableCopy(),size:s}),this.size+=s-i,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){let a=this.docs.get(e);a&&(this.docs=this.docs.remove(e),this.size-=a.size)}getEntry(e,a){let n=this.docs.get(a);return H.resolve(n?n.document.mutableCopy():Da.newInvalidDocument(a))}getEntries(e,a){let n=Ir();return a.forEach((r=>{let i=this.docs.get(r);n=n.insert(r,i?i.document.mutableCopy():Da.newInvalidDocument(r))})),H.resolve(n)}getDocumentsMatchingQuery(e,a,n,r){let i=Ir(),s=a.path,l=new ee(s.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(l);for(;u.hasNext();){let{key:c,value:{document:f}}=u.getNext();if(!s.isPrefixOf(c.path))break;c.path.length>s.length+1||PM(DM(f),n)<=0||(r.has(f.key)||qp(a,f))&&(i=i.insert(f.key,f.mutableCopy()))}return H.resolve(i)}getAllFromCollectionGroup(e,a,n,r){$(9500)}ii(e,a){return H.forEach(this.docs,(n=>a(n)))}newChangeBuffer(e){return new v0(this)}getSize(e){return H.resolve(this.size)}},v0=class extends c0{constructor(e){super(),this.Nr=e}applyChanges(e){let a=[];return this.changes.forEach(((n,r)=>{r.isValidDocument()?a.push(this.Nr.addEntry(e,r)):this.Nr.removeEntry(n)})),H.waitFor(a)}getFromCache(e,a){return this.Nr.getEntry(e,a)}getAllFromCache(e,a){return this.Nr.getEntries(e,a)}};/**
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
 */var I0=class{constructor(e){this.persistence=e,this.si=new vr((a=>p1(a)),m1),this.lastRemoteSnapshotVersion=oe.min(),this.highestTargetId=0,this.oi=0,this._i=new Mc,this.targetCount=0,this.ai=Nc.ur()}forEachTarget(e,a){return this.si.forEach(((n,r)=>a(r))),H.resolve()}getLastRemoteSnapshotVersion(e){return H.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return H.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),H.resolve(this.highestTargetId)}setTargetsMetadata(e,a,n){return n&&(this.lastRemoteSnapshotVersion=n),a>this.oi&&(this.oi=a),H.resolve()}Pr(e){this.si.set(e.target,e);let a=e.targetId;a>this.highestTargetId&&(this.ai=new Nc(a),this.highestTargetId=a),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,a){return this.Pr(a),this.targetCount+=1,H.resolve()}updateTargetData(e,a){return this.Pr(a),H.resolve()}removeTargetData(e,a){return this.si.delete(a.target),this._i.jr(a.targetId),this.targetCount-=1,H.resolve()}removeTargets(e,a,n){let r=0,i=[];return this.si.forEach(((s,l)=>{l.sequenceNumber<=a&&n.get(l.targetId)===null&&(this.si.delete(s),i.push(this.removeMatchingKeysForTargetId(e,l.targetId)),r++)})),H.waitFor(i).next((()=>r))}getTargetCount(e){return H.resolve(this.targetCount)}getTargetData(e,a){let n=this.si.get(a)||null;return H.resolve(n)}addMatchingKeys(e,a,n){return this._i.Wr(a,n),H.resolve()}removeMatchingKeys(e,a,n){this._i.zr(a,n);let r=this.persistence.referenceDelegate,i=[];return r&&a.forEach((s=>{i.push(r.markPotentiallyOrphaned(e,s))})),H.waitFor(i)}removeMatchingKeysForTargetId(e,a){return this._i.jr(a),H.resolve()}getMatchingKeysForTargetId(e,a){let n=this._i.Hr(a);return H.resolve(n)}containsKey(e,a){return H.resolve(this._i.containsKey(a))}};/**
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
 */var wp=class{constructor(e,a){this.ui={},this.overlays={},this.ci=new sl(0),this.li=!1,this.li=!0,this.hi=new m0,this.referenceDelegate=e(this),this.Pi=new I0(this),this.indexManager=new i0,this.remoteDocumentCache=(function(r){return new y0(r)})((n=>this.referenceDelegate.Ti(n))),this.serializer=new r0(a),this.Ii=new h0(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let a=this.overlays[e.toKey()];return a||(a=new p0,this.overlays[e.toKey()]=a),a}getMutationQueue(e,a){let n=this.ui[e.toKey()];return n||(n=new g0(a,this.referenceDelegate),this.ui[e.toKey()]=n),n}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,a,n){Z("MemoryPersistence","Starting transaction:",e);let r=new x0(this.ci.next());return this.referenceDelegate.Ei(),n(r).next((i=>this.referenceDelegate.di(r).next((()=>i)))).toPromise().then((i=>(r.raiseOnCommittedEvent(),i)))}Ai(e,a){return H.or(Object.values(this.ui).map((n=>()=>n.containsKey(e,a))))}},x0=class extends RI{constructor(e){super(),this.currentSequenceNumber=e}},b0=class t{constructor(e){this.persistence=e,this.Ri=new Mc,this.Vi=null}static mi(e){return new t(e)}get fi(){if(this.Vi)return this.Vi;throw $(60996)}addReference(e,a,n){return this.Ri.addReference(n,a),this.fi.delete(n.toString()),H.resolve()}removeReference(e,a,n){return this.Ri.removeReference(n,a),this.fi.add(n.toString()),H.resolve()}markPotentiallyOrphaned(e,a){return this.fi.add(a.toString()),H.resolve()}removeTarget(e,a){this.Ri.jr(a.targetId).forEach((r=>this.fi.add(r.toString())));let n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,a.targetId).next((r=>{r.forEach((i=>this.fi.add(i.toString())))})).next((()=>n.removeTargetData(e,a)))}Ei(){this.Vi=new Set}di(e){let a=this.persistence.getRemoteDocumentCache().newChangeBuffer();return H.forEach(this.fi,(n=>{let r=ee.fromPath(n);return this.gi(e,r).next((i=>{i||a.removeEntry(r,oe.min())}))})).next((()=>(this.Vi=null,a.apply(e))))}updateLimboDocument(e,a){return this.gi(e,a).next((n=>{n?this.fi.delete(a.toString()):this.fi.add(a.toString())}))}Ti(e){return 0}gi(e,a){return H.or([()=>H.resolve(this.Ri.containsKey(a)),()=>this.persistence.getTargetCache().containsKey(e,a),()=>this.persistence.Ai(e,a)])}},Sp=class t{constructor(e,a){this.persistence=e,this.pi=new vr((n=>VM(n.path)),((n,r)=>n.isEqual(r))),this.garbageCollector=NO(this,a)}static mi(e,a){return new t(e,a)}Ei(){}di(e){return H.resolve()}forEachTarget(e,a){return this.persistence.getTargetCache().forEachTarget(e,a)}gr(e){let a=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next((n=>a.next((r=>n+r))))}wr(e){let a=0;return this.pr(e,(n=>{a++})).next((()=>a))}pr(e,a){return H.forEach(this.pi,((n,r)=>this.br(e,n,r).next((i=>i?H.resolve():a(r)))))}removeTargets(e,a,n){return this.persistence.getTargetCache().removeTargets(e,a,n)}removeOrphanedDocuments(e,a){let n=0,r=this.persistence.getRemoteDocumentCache(),i=r.newChangeBuffer();return r.ii(e,(s=>this.br(e,s,a).next((l=>{l||(n++,i.removeEntry(s,oe.min()))})))).next((()=>i.apply(e))).next((()=>n))}markPotentiallyOrphaned(e,a){return this.pi.set(a,e.currentSequenceNumber),H.resolve()}removeTarget(e,a){let n=a.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,a,n){return this.pi.set(n,e.currentSequenceNumber),H.resolve()}removeReference(e,a,n){return this.pi.set(n,e.currentSequenceNumber),H.resolve()}updateLimboDocument(e,a){return this.pi.set(a,e.currentSequenceNumber),H.resolve()}Ti(e){let a=e.key.toString().length;return e.isFoundDocument()&&(a+=rp(e.data.value)),a}br(e,a,n){return H.or([()=>this.persistence.Ai(e,a),()=>this.persistence.getTargetCache().containsKey(e,a),()=>{let r=this.pi.get(a);return H.resolve(r!==void 0&&r>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var w0=class t{constructor(e,a,n,r){this.targetId=e,this.fromCache=a,this.Es=n,this.ds=r}static As(e,a){let n=Ie(),r=Ie();for(let i of a.docChanges)switch(i.type){case 0:n=n.add(i.doc.key);break;case 1:r=r.add(i.doc.key)}return new t(e,a.fromCache,n,r)}};/**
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
 */var S0=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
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
 */var _0=class{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=(function(){return aL()?8:MM(Xt())>0?6:4})()}initialize(e,a){this.ps=e,this.indexManager=a,this.Rs=!0}getDocumentsMatchingQuery(e,a,n,r){let i={result:null};return this.ys(e,a).next((s=>{i.result=s})).next((()=>{if(!i.result)return this.ws(e,a,r,n).next((s=>{i.result=s}))})).next((()=>{if(i.result)return;let s=new S0;return this.Ss(e,a,s).next((l=>{if(i.result=l,this.Vs)return this.bs(e,a,s,l.size)}))})).next((()=>i.result))}bs(e,a,n,r){return n.documentReadCount<this.fs?(Jo()<=pe.DEBUG&&Z("QueryEngine","SDK will not create cache indexes for query:",$o(a),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),H.resolve()):(Jo()<=pe.DEBUG&&Z("QueryEngine","Query:",$o(a),"scans",n.documentReadCount,"local documents and returns",r,"documents as results."),n.documentReadCount>this.gs*r?(Jo()<=pe.DEBUG&&Z("QueryEngine","The SDK decides to create cache indexes for query:",$o(a),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Nn(a))):H.resolve())}ys(e,a){if(IT(a))return H.resolve(null);let n=Nn(a);return this.indexManager.getIndexType(e,n).next((r=>r===0?null:(a.limit!==null&&r===1&&(a=jI(a,null,"F"),n=Nn(a)),this.indexManager.getDocumentsMatchingTarget(e,n).next((i=>{let s=Ie(...i);return this.ps.getDocuments(e,s).next((l=>this.indexManager.getMinOffset(e,n).next((u=>{let c=this.Ds(a,l);return this.Cs(a,c,s,u.readTime)?this.ys(e,jI(a,null,"F")):this.vs(e,c,a,u)}))))})))))}ws(e,a,n,r){return IT(a)||r.isEqual(oe.min())?H.resolve(null):this.ps.getDocuments(e,n).next((i=>{let s=this.Ds(a,i);return this.Cs(a,s,n,r)?H.resolve(null):(Jo()<=pe.DEBUG&&Z("QueryEngine","Re-using previous result from %s to execute query: %s",r.toString(),$o(a)),this.vs(e,s,a,RM(r,Tc)).next((l=>l)))}))}Ds(e,a){let n=new Dt(SE(e));return a.forEach(((r,i)=>{qp(e,i)&&(n=n.add(i))})),n}Cs(e,a,n,r){if(e.limit===null)return!1;if(n.size!==a.size)return!0;let i=e.limitType==="F"?a.last():a.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(r)>0)}Ss(e,a,n){return Jo()<=pe.DEBUG&&Z("QueryEngine","Using full collection scan to execute query:",$o(a)),this.ps.getDocumentsMatchingQuery(e,a,_s.min(),n)}vs(e,a,n,r){return this.ps.getDocumentsMatchingQuery(e,n,r).next((i=>(a.forEach((s=>{i=i.insert(s.key,s)})),i)))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var v1="LocalStore",MO=3e8,C0=class{constructor(e,a,n,r){this.persistence=e,this.Fs=a,this.serializer=r,this.Ms=new nt(ve),this.xs=new vr((i=>p1(i)),m1),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(n)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new f0(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(a=>e.collect(a,this.Ms)))}};function OO(t,e,a,n){return new C0(t,e,a,n)}async function KE(t,e){let a=le(t);return await a.persistence.runTransaction("Handle user change","readonly",(n=>{let r;return a.mutationQueue.getAllMutationBatches(n).next((i=>(r=i,a.Bs(e),a.mutationQueue.getAllMutationBatches(n)))).next((i=>{let s=[],l=[],u=Ie();for(let c of r){s.push(c.batchId);for(let f of c.mutations)u=u.add(f.key)}for(let c of i){l.push(c.batchId);for(let f of c.mutations)u=u.add(f.key)}return a.localDocuments.getDocuments(n,u).next((c=>({Ls:c,removedBatchIds:s,addedBatchIds:l})))}))}))}function VO(t,e){let a=le(t);return a.persistence.runTransaction("Acknowledge batch","readwrite-primary",(n=>{let r=e.batch.keys(),i=a.Ns.newChangeBuffer({trackRemovals:!0});return(function(l,u,c,f){let p=c.batch,m=p.keys(),g=H.resolve();return m.forEach((A=>{g=g.next((()=>f.getEntry(u,A))).next((k=>{let T=c.docVersions.get(A);_e(T!==null,48541),k.version.compareTo(T)<0&&(p.applyToRemoteDocument(k,c),k.isValidDocument()&&(k.setReadTime(c.commitVersion),f.addEntry(k)))}))})),g.next((()=>l.mutationQueue.removeMutationBatch(u,p)))})(a,n,e,i).next((()=>i.apply(n))).next((()=>a.mutationQueue.performConsistencyCheck(n))).next((()=>a.documentOverlayCache.removeOverlaysForBatchId(n,r,e.batch.batchId))).next((()=>a.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,(function(l){let u=Ie();for(let c=0;c<l.mutationResults.length;++c)l.mutationResults[c].transformResults.length>0&&(u=u.add(l.batch.mutations[c].key));return u})(e)))).next((()=>a.localDocuments.getDocuments(n,r)))}))}function WE(t){let e=le(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(a=>e.Pi.getLastRemoteSnapshotVersion(a)))}function BO(t,e){let a=le(t),n=e.snapshotVersion,r=a.Ms;return a.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{let s=a.Ns.newChangeBuffer({trackRemovals:!0});r=a.Ms;let l=[];e.targetChanges.forEach(((f,p)=>{let m=r.get(p);if(!m)return;l.push(a.Pi.removeMatchingKeys(i,f.removedDocuments,p).next((()=>a.Pi.addMatchingKeys(i,f.addedDocuments,p))));let g=m.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(p)!==null?g=g.withResumeToken(Zt.EMPTY_BYTE_STRING,oe.min()).withLastLimboFreeSnapshotVersion(oe.min()):f.resumeToken.approximateByteSize()>0&&(g=g.withResumeToken(f.resumeToken,n)),r=r.insert(p,g),(function(k,T,b){return k.resumeToken.approximateByteSize()===0||T.snapshotVersion.toMicroseconds()-k.snapshotVersion.toMicroseconds()>=MO?!0:b.addedDocuments.size+b.modifiedDocuments.size+b.removedDocuments.size>0})(m,g,f)&&l.push(a.Pi.updateTargetData(i,g))}));let u=Ir(),c=Ie();if(e.documentUpdates.forEach((f=>{e.resolvedLimboDocuments.has(f)&&l.push(a.persistence.referenceDelegate.updateLimboDocument(i,f))})),l.push(UO(i,s,e.documentUpdates).next((f=>{u=f.ks,c=f.qs}))),!n.isEqual(oe.min())){let f=a.Pi.getLastRemoteSnapshotVersion(i).next((p=>a.Pi.setTargetsMetadata(i,i.currentSequenceNumber,n)));l.push(f)}return H.waitFor(l).next((()=>s.apply(i))).next((()=>a.localDocuments.getLocalViewOfDocuments(i,u,c))).next((()=>u))})).then((i=>(a.Ms=r,i)))}function UO(t,e,a){let n=Ie(),r=Ie();return a.forEach((i=>n=n.add(i))),e.getEntries(t,n).next((i=>{let s=Ir();return a.forEach(((l,u)=>{let c=i.get(l);u.isFoundDocument()!==c.isFoundDocument()&&(r=r.add(l)),u.isNoDocument()&&u.version.isEqual(oe.min())?(e.removeEntry(l,u.readTime),s=s.insert(l,u)):!c.isValidDocument()||u.version.compareTo(c.version)>0||u.version.compareTo(c.version)===0&&c.hasPendingWrites?(e.addEntry(u),s=s.insert(l,u)):Z(v1,"Ignoring outdated watch update for ",l,". Current version:",c.version," Watch version:",u.version)})),{ks:s,qs:r}}))}function FO(t,e){let a=le(t);return a.persistence.runTransaction("Get next mutation batch","readonly",(n=>(e===void 0&&(e=u1),a.mutationQueue.getNextMutationBatchAfterBatchId(n,e))))}function zO(t,e){let a=le(t);return a.persistence.runTransaction("Allocate target","readwrite",(n=>{let r;return a.Pi.getTargetData(n,e).next((i=>i?(r=i,H.resolve(r)):a.Pi.allocateTargetId(n).next((s=>(r=new Pc(e,s,"TargetPurposeListen",n.currentSequenceNumber),a.Pi.addTargetData(n,r).next((()=>r)))))))})).then((n=>{let r=a.Ms.get(n.targetId);return(r===null||n.snapshotVersion.compareTo(r.snapshotVersion)>0)&&(a.Ms=a.Ms.insert(n.targetId,n),a.xs.set(e,n.targetId)),n}))}async function L0(t,e,a){let n=le(t),r=n.Ms.get(e),i=a?"readwrite":"readwrite-primary";try{a||await n.persistence.runTransaction("Release target",i,(s=>n.persistence.referenceDelegate.removeTarget(s,r)))}catch(s){if(!_l(s))throw s;Z(v1,`Failed to update sequence numbers for target ${e}: ${s}`)}n.Ms=n.Ms.remove(e),n.xs.delete(r.target)}function RT(t,e,a){let n=le(t),r=oe.min(),i=Ie();return n.persistence.runTransaction("Execute query","readwrite",(s=>(function(u,c,f){let p=le(u),m=p.xs.get(f);return m!==void 0?H.resolve(p.Ms.get(m)):p.Pi.getTargetData(c,f)})(n,s,Nn(e)).next((l=>{if(l)return r=l.lastLimboFreeSnapshotVersion,n.Pi.getMatchingKeysForTargetId(s,l.targetId).next((u=>{i=u}))})).next((()=>n.Fs.getDocumentsMatchingQuery(s,e,a?r:oe.min(),a?i:Ie()))).next((l=>(qO(n,tO(e),l),{documents:l,Qs:i})))))}function qO(t,e,a){let n=t.Os.get(e)||oe.min();a.forEach(((r,i)=>{i.readTime.compareTo(n)>0&&(n=i.readTime)})),t.Os.set(e,n)}/**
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
 */var _p=class{constructor(){this.activeTargetIds=oO()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var T0=class{constructor(){this.Mo=new _p,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,a,n){}addLocalQueryTarget(e,a=!0){return a&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,a,n){this.xo[e]=a}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new _p,Promise.resolve()}handleUserChange(e,a,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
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
 */var E0=class{Oo(e){}shutdown(){}};/**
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
 */var DT="ConnectivityMonitor",Cp=class{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){Z(DT,"Network connectivity changed: AVAILABLE");for(let e of this.qo)e(0)}ko(){Z(DT,"Network connectivity changed: UNAVAILABLE");for(let e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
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
 */var np=null;function A0(){return np===null?np=(function(){return 268435456+Math.round(2147483648*Math.random())})():np++,"0x"+np.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xI="RestConnection",HO={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},k0=class{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let a=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),r=encodeURIComponent(this.databaseId.database);this.Uo=a+"://"+e.host,this.Ko=`projects/${n}/databases/${r}`,this.Wo=this.databaseId.database===dp?`project_id=${n}`:`project_id=${n}&database_id=${r}`}Go(e,a,n,r,i){let s=A0(),l=this.zo(e,a.toUriEncodedString());Z(xI,`Sending RPC '${e}' ${s}:`,l,n);let u={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(u,r,i);let{host:c}=new URL(l),f=Ho(c);return this.Jo(e,l,u,n,f).then((p=>(Z(xI,`Received RPC '${e}' ${s}: `,p),p)),(p=>{throw Cc(xI,`RPC '${e}' ${s} failed with error: `,p,"url: ",l,"request:",n),p}))}Ho(e,a,n,r,i,s){return this.Go(e,a,n,r,i)}jo(e,a,n){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+wl})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),a&&a.headers.forEach(((r,i)=>e[i]=r)),n&&n.headers.forEach(((r,i)=>e[i]=r))}zo(e,a){let n=HO[e];return`${this.Uo}/v1/${a}:${n}`}terminate(){}};/**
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
 */var R0=class{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}};/**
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
 */var Qt="WebChannelConnection",D0=class extends k0{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,a,n,r,i){let s=A0();return new Promise(((l,u)=>{let c=new pI;c.setWithCredentials(!0),c.listenOnce(mI.COMPLETE,(()=>{try{switch(c.getLastErrorCode()){case yc.NO_ERROR:let p=c.getResponseJson();Z(Qt,`XHR for RPC '${e}' ${s} received:`,JSON.stringify(p)),l(p);break;case yc.TIMEOUT:Z(Qt,`RPC '${e}' ${s} timed out`),u(new Q(F.DEADLINE_EXCEEDED,"Request time out"));break;case yc.HTTP_ERROR:let m=c.getStatus();if(Z(Qt,`RPC '${e}' ${s} failed with status:`,m,"response text:",c.getResponseText()),m>0){let g=c.getResponseJson();Array.isArray(g)&&(g=g[0]);let A=g?.error;if(A&&A.status&&A.message){let k=(function(b){let v=b.toLowerCase().replace(/_/g,"-");return Object.values(F).indexOf(v)>=0?v:F.UNKNOWN})(A.status);u(new Q(k,A.message))}else u(new Q(F.UNKNOWN,"Server responded with status "+c.getStatus()))}else u(new Q(F.UNAVAILABLE,"Connection failed."));break;default:$(9055,{l_:e,streamId:s,h_:c.getLastErrorCode(),P_:c.getLastError()})}}finally{Z(Qt,`RPC '${e}' ${s} completed.`)}}));let f=JSON.stringify(r);Z(Qt,`RPC '${e}' ${s} sending request:`,r),c.send(a,"POST",f,n,15)}))}T_(e,a,n){let r=A0(),i=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],s=vI(),l=yI(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},c=this.longPollingOptions.timeoutSeconds;c!==void 0&&(u.longPollingTimeout=Math.round(1e3*c)),this.useFetchStreams&&(u.useFetchStreams=!0),this.jo(u.initMessageHeaders,a,n),u.encodeInitMessageHeaders=!0;let f=i.join("");Z(Qt,`Creating RPC '${e}' stream ${r}: ${f}`,u);let p=s.createWebChannel(f,u);this.I_(p);let m=!1,g=!1,A=new R0({Yo:T=>{g?Z(Qt,`Not sending because RPC '${e}' stream ${r} is closed:`,T):(m||(Z(Qt,`Opening RPC '${e}' stream ${r} transport.`),p.open(),m=!0),Z(Qt,`RPC '${e}' stream ${r} sending:`,T),p.send(T))},Zo:()=>p.close()}),k=(T,b,v)=>{T.listen(b,(S=>{try{v(S)}catch(L){setTimeout((()=>{throw L}),0)}}))};return k(p,Zo.EventType.OPEN,(()=>{g||(Z(Qt,`RPC '${e}' stream ${r} transport opened.`),A.o_())})),k(p,Zo.EventType.CLOSE,(()=>{g||(g=!0,Z(Qt,`RPC '${e}' stream ${r} transport closed`),A.a_(),this.E_(p))})),k(p,Zo.EventType.ERROR,(T=>{g||(g=!0,Cc(Qt,`RPC '${e}' stream ${r} transport errored. Name:`,T.name,"Message:",T.message),A.a_(new Q(F.UNAVAILABLE,"The operation could not be completed")))})),k(p,Zo.EventType.MESSAGE,(T=>{if(!g){let b=T.data[0];_e(!!b,16349);let v=b,S=v?.error||v[0]?.error;if(S){Z(Qt,`RPC '${e}' stream ${r} received error:`,S);let L=S.status,M=(function(y){let w=pt[y];if(w!==void 0)return ME(w)})(L),z=S.message;M===void 0&&(M=F.INTERNAL,z="Unknown error status: "+L+" with message "+S.message),g=!0,A.a_(new Q(M,z)),p.close()}else Z(Qt,`RPC '${e}' stream ${r} received:`,b),A.u_(b)}})),k(l,gI.STAT_EVENT,(T=>{T.stat===ep.PROXY?Z(Qt,`RPC '${e}' stream ${r} detected buffering proxy`):T.stat===ep.NOPROXY&&Z(Qt,`RPC '${e}' stream ${r} detected no buffering proxy`)})),setTimeout((()=>{A.__()}),0),A}terminate(){this.c_.forEach((e=>e.close())),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter((a=>a===e))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function bI(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hp(t){return new e0(t,!0)}/**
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
 */var Oc=class{constructor(e,a,n=1e3,r=1.5,i=6e4){this.Mi=e,this.timerId=a,this.d_=n,this.A_=r,this.R_=i,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();let a=Math.floor(this.V_+this.y_()),n=Math.max(0,Date.now()-this.f_),r=Math.max(0,a-n);r>0&&Z("ExponentialBackoff",`Backing off for ${r} ms (base delay: ${this.V_} ms, delay with jitter: ${a} ms, last attempt: ${n} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,r,(()=>(this.f_=Date.now(),e()))),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}};/**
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
 */var PT="PersistentStream",Lp=class{constructor(e,a,n,r,i,s,l,u){this.Mi=e,this.S_=n,this.b_=r,this.connection=i,this.authCredentialsProvider=s,this.appCheckCredentialsProvider=l,this.listener=u,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new Oc(e,a)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,(()=>this.k_())))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,a){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():a&&a.code===F.RESOURCE_EXHAUSTED?(mr(a.toString()),mr("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):a&&a.code===F.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(a)}K_(){}auth(){this.state=1;let e=this.W_(this.D_),a=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([n,r])=>{this.D_===a&&this.G_(n,r)}),(n=>{e((()=>{let r=new Q(F.UNKNOWN,"Fetching auth token failed: "+n.message);return this.z_(r)}))}))}G_(e,a){let n=this.W_(this.D_);this.stream=this.j_(e,a),this.stream.Xo((()=>{n((()=>this.listener.Xo()))})),this.stream.t_((()=>{n((()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,(()=>(this.O_()&&(this.state=3),Promise.resolve()))),this.listener.t_())))})),this.stream.r_((r=>{n((()=>this.z_(r)))})),this.stream.onMessage((r=>{n((()=>++this.F_==1?this.J_(r):this.onNext(r)))}))}N_(){this.state=5,this.M_.p_((async()=>{this.state=0,this.start()}))}z_(e){return Z(PT,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return a=>{this.Mi.enqueueAndForget((()=>this.D_===e?a():(Z(PT,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},P0=class extends Lp{constructor(e,a,n,r,i,s){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",a,n,r,s),this.serializer=i}j_(e,a){return this.connection.T_("Listen",e,a)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();let a=SO(this.serializer,e),n=(function(i){if(!("targetChange"in i))return oe.min();let s=i.targetChange;return s.targetIds&&s.targetIds.length?oe.min():s.readTime?Ra(s.readTime):oe.min()})(e);return this.listener.H_(a,n)}Y_(e){let a={};a.database=n0(this.serializer),a.addTarget=(function(i,s){let l,u=s.target;if(l=GI(u)?{documents:CO(i,u)}:{query:LO(i,u).ft},l.targetId=s.targetId,s.resumeToken.approximateByteSize()>0){l.resumeToken=OE(i,s.resumeToken);let c=t0(i,s.expectedCount);c!==null&&(l.expectedCount=c)}else if(s.snapshotVersion.compareTo(oe.min())>0){l.readTime=Ip(i,s.snapshotVersion.toTimestamp());let c=t0(i,s.expectedCount);c!==null&&(l.expectedCount=c)}return l})(this.serializer,e);let n=EO(this.serializer,e);n&&(a.labels=n),this.q_(a)}Z_(e){let a={};a.database=n0(this.serializer),a.removeTarget=e,this.q_(a)}},N0=class extends Lp{constructor(e,a,n,r,i,s){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",a,n,r,s),this.serializer=i}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,a){return this.connection.T_("Write",e,a)}J_(e){return _e(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,_e(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){_e(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();let a=_O(e.writeResults,e.commitTime),n=Ra(e.commitTime);return this.listener.na(n,a)}ra(){let e={};e.database=n0(this.serializer),this.q_(e)}ea(e){let a={streamToken:this.lastStreamToken,writes:e.map((n=>FE(this.serializer,n)))};this.q_(a)}};/**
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
 */var M0=class{},O0=class extends M0{constructor(e,a,n,r){super(),this.authCredentials=e,this.appCheckCredentials=a,this.connection=n,this.serializer=r,this.ia=!1}sa(){if(this.ia)throw new Q(F.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,a,n,r){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,s])=>this.connection.Go(e,a0(a,n),r,i,s))).catch((i=>{throw i.name==="FirebaseError"?(i.code===F.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new Q(F.UNKNOWN,i.toString())}))}Ho(e,a,n,r,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([s,l])=>this.connection.Ho(e,a0(a,n),r,s,l,i))).catch((s=>{throw s.name==="FirebaseError"?(s.code===F.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new Q(F.UNKNOWN,s.toString())}))}terminate(){this.ia=!0,this.connection.terminate()}},V0=class{constructor(e,a){this.asyncQueue=e,this.onlineStateHandler=a,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve()))))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){let a=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(mr(a),this.aa=!1):Z("OnlineStateTracker",a)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}};/**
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
 */var As="RemoteStore",B0=class{constructor(e,a,n,r,i){this.localStore=e,this.datastore=a,this.asyncQueue=n,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=i,this.Aa.Oo((s=>{n.enqueueAndForget((async()=>{ks(this)&&(Z(As,"Restarting streams for network reachability change."),await(async function(u){let c=le(u);c.Ea.add(4),await Gc(c),c.Ra.set("Unknown"),c.Ea.delete(4),await Gp(c)})(this))}))})),this.Ra=new V0(n,r)}};async function Gp(t){if(ks(t))for(let e of t.da)await e(!0)}async function Gc(t){for(let e of t.da)await e(!1)}function XE(t,e){let a=le(t);a.Ia.has(e.targetId)||(a.Ia.set(e.targetId,e),w1(a)?b1(a):Cl(a).O_()&&x1(a,e))}function I1(t,e){let a=le(t),n=Cl(a);a.Ia.delete(e),n.O_()&&QE(a,e),a.Ia.size===0&&(n.O_()?n.L_():ks(a)&&a.Ra.set("Unknown"))}function x1(t,e){if(t.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(oe.min())>0){let a=t.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(a)}Cl(t).Y_(e)}function QE(t,e){t.Va.Ue(e),Cl(t).Z_(e)}function b1(t){t.Va=new $I({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),At:e=>t.Ia.get(e)||null,ht:()=>t.datastore.serializer.databaseId}),Cl(t).start(),t.Ra.ua()}function w1(t){return ks(t)&&!Cl(t).x_()&&t.Ia.size>0}function ks(t){return le(t).Ea.size===0}function YE(t){t.Va=void 0}async function GO(t){t.Ra.set("Online")}async function jO(t){t.Ia.forEach(((e,a)=>{x1(t,e)}))}async function KO(t,e){YE(t),w1(t)?(t.Ra.ha(e),b1(t)):t.Ra.set("Unknown")}async function WO(t,e,a){if(t.Ra.set("Online"),e instanceof yp&&e.state===2&&e.cause)try{await(async function(r,i){let s=i.cause;for(let l of i.targetIds)r.Ia.has(l)&&(await r.remoteSyncer.rejectListen(l,s),r.Ia.delete(l),r.Va.removeTarget(l))})(t,e)}catch(n){Z(As,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await Tp(t,n)}else if(e instanceof nl?t.Va.Ze(e):e instanceof gp?t.Va.st(e):t.Va.tt(e),!a.isEqual(oe.min()))try{let n=await WE(t.localStore);a.compareTo(n)>=0&&await(function(i,s){let l=i.Va.Tt(s);return l.targetChanges.forEach(((u,c)=>{if(u.resumeToken.approximateByteSize()>0){let f=i.Ia.get(c);f&&i.Ia.set(c,f.withResumeToken(u.resumeToken,s))}})),l.targetMismatches.forEach(((u,c)=>{let f=i.Ia.get(u);if(!f)return;i.Ia.set(u,f.withResumeToken(Zt.EMPTY_BYTE_STRING,f.snapshotVersion)),QE(i,u);let p=new Pc(f.target,u,c,f.sequenceNumber);x1(i,p)})),i.remoteSyncer.applyRemoteEvent(l)})(t,a)}catch(n){Z(As,"Failed to raise snapshot:",n),await Tp(t,n)}}async function Tp(t,e,a){if(!_l(e))throw e;t.Ea.add(1),await Gc(t),t.Ra.set("Offline"),a||(a=()=>WE(t.localStore)),t.asyncQueue.enqueueRetryable((async()=>{Z(As,"Retrying IndexedDB access"),await a(),t.Ea.delete(1),await Gp(t)}))}function ZE(t,e){return e().catch((a=>Tp(t,a,e)))}async function jp(t){let e=le(t),a=_i(e),n=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:u1;for(;XO(e);)try{let r=await FO(e.localStore,n);if(r===null){e.Ta.length===0&&a.L_();break}n=r.batchId,QO(e,r)}catch(r){await Tp(e,r)}JE(e)&&$E(e)}function XO(t){return ks(t)&&t.Ta.length<10}function QO(t,e){t.Ta.push(e);let a=_i(t);a.O_()&&a.X_&&a.ea(e.mutations)}function JE(t){return ks(t)&&!_i(t).x_()&&t.Ta.length>0}function $E(t){_i(t).start()}async function YO(t){_i(t).ra()}async function ZO(t){let e=_i(t);for(let a of t.Ta)e.ea(a.mutations)}async function JO(t,e,a){let n=t.Ta.shift(),r=QI.from(n,e,a);await ZE(t,(()=>t.remoteSyncer.applySuccessfulWrite(r))),await jp(t)}async function $O(t,e){e&&_i(t).X_&&await(async function(n,r){if((function(s){return NE(s)&&s!==F.ABORTED})(r.code)){let i=n.Ta.shift();_i(n).B_(),await ZE(n,(()=>n.remoteSyncer.rejectFailedWrite(i.batchId,r))),await jp(n)}})(t,e),JE(t)&&$E(t)}async function NT(t,e){let a=le(t);a.asyncQueue.verifyOperationInProgress(),Z(As,"RemoteStore received new credentials");let n=ks(a);a.Ea.add(3),await Gc(a),n&&a.Ra.set("Unknown"),await a.remoteSyncer.handleCredentialChange(e),a.Ea.delete(3),await Gp(a)}async function e4(t,e){let a=le(t);e?(a.Ea.delete(2),await Gp(a)):e||(a.Ea.add(2),await Gc(a),a.Ra.set("Unknown"))}function Cl(t){return t.ma||(t.ma=(function(a,n,r){let i=le(a);return i.sa(),new P0(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(t.datastore,t.asyncQueue,{Xo:GO.bind(null,t),t_:jO.bind(null,t),r_:KO.bind(null,t),H_:WO.bind(null,t)}),t.da.push((async e=>{e?(t.ma.B_(),w1(t)?b1(t):t.Ra.set("Unknown")):(await t.ma.stop(),YE(t))}))),t.ma}function _i(t){return t.fa||(t.fa=(function(a,n,r){let i=le(a);return i.sa(),new N0(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(t.datastore,t.asyncQueue,{Xo:()=>Promise.resolve(),t_:YO.bind(null,t),r_:$O.bind(null,t),ta:ZO.bind(null,t),na:JO.bind(null,t)}),t.da.push((async e=>{e?(t.fa.B_(),await jp(t)):(await t.fa.stop(),t.Ta.length>0&&(Z(As,`Stopping write stream with ${t.Ta.length} pending writes`),t.Ta=[]))}))),t.fa}/**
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
 */var U0=class t{constructor(e,a,n,r,i){this.asyncQueue=e,this.timerId=a,this.targetTimeMs=n,this.op=r,this.removalCallback=i,this.deferred=new $a,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((s=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,a,n,r,i){let s=Date.now()+n,l=new t(e,a,s,r,i);return l.start(n),l}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new Q(F.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function S1(t,e){if(mr("AsyncQueue",`${e}: ${t}`),_l(t))return new Q(F.UNAVAILABLE,`${e}: ${t}`);throw t}/**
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
 */var Ep=class t{static emptySet(e){return new t(e.comparator)}constructor(e){this.comparator=e?(a,n)=>e(a,n)||ee.comparator(a.key,n.key):(a,n)=>ee.comparator(a.key,n.key),this.keyedMap=vc(),this.sortedSet=new nt(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let a=this.keyedMap.get(e);return a?this.sortedSet.indexOf(a):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((a,n)=>(e(a),!1)))}add(e){let a=this.delete(e.key);return a.copy(a.keyedMap.insert(e.key,e),a.sortedSet.insert(e,null))}delete(e){let a=this.get(e);return a?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(a)):this}isEqual(e){if(!(e instanceof t)||this.size!==e.size)return!1;let a=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;a.hasNext();){let r=a.getNext().key,i=n.getNext().key;if(!r.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach((a=>{e.push(a.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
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
 */var Ap=class{constructor(){this.ga=new nt(ee.comparator)}track(e){let a=e.doc.key,n=this.ga.get(a);n?e.type!==0&&n.type===3?this.ga=this.ga.insert(a,e):e.type===3&&n.type!==1?this.ga=this.ga.insert(a,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.ga=this.ga.insert(a,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.ga=this.ga.insert(a,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.ga=this.ga.remove(a):e.type===1&&n.type===2?this.ga=this.ga.insert(a,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.ga=this.ga.insert(a,{type:2,doc:e.doc}):$(63341,{Rt:e,pa:n}):this.ga=this.ga.insert(a,e)}ya(){let e=[];return this.ga.inorderTraversal(((a,n)=>{e.push(n)})),e}},gl=class t{constructor(e,a,n,r,i,s,l,u,c){this.query=e,this.docs=a,this.oldDocs=n,this.docChanges=r,this.mutatedKeys=i,this.fromCache=s,this.syncStateChanged=l,this.excludesMetadataChanges=u,this.hasCachedResults=c}static fromInitialDocuments(e,a,n,r,i){let s=[];return a.forEach((l=>{s.push({type:0,doc:l})})),new t(e,a,Ep.emptySet(a),s,n,r,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&zp(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let a=this.docChanges,n=e.docChanges;if(a.length!==n.length)return!1;for(let r=0;r<a.length;r++)if(a[r].type!==n[r].type||!a[r].doc.isEqual(n[r].doc))return!1;return!0}};/**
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
 */var F0=class{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some((e=>e.Da()))}},z0=class{constructor(){this.queries=MT(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(a,n){let r=le(a),i=r.queries;r.queries=MT(),i.forEach(((s,l)=>{for(let u of l.Sa)u.onError(n)}))})(this,new Q(F.ABORTED,"Firestore shutting down"))}};function MT(){return new vr((t=>wE(t)),zp)}async function _1(t,e){let a=le(t),n=3,r=e.query,i=a.queries.get(r);i?!i.ba()&&e.Da()&&(n=2):(i=new F0,n=e.Da()?0:1);try{switch(n){case 0:i.wa=await a.onListen(r,!0);break;case 1:i.wa=await a.onListen(r,!1);break;case 2:await a.onFirstRemoteStoreListen(r)}}catch(s){let l=S1(s,`Initialization of query '${$o(e.query)}' failed`);return void e.onError(l)}a.queries.set(r,i),i.Sa.push(e),e.va(a.onlineState),i.wa&&e.Fa(i.wa)&&L1(a)}async function C1(t,e){let a=le(t),n=e.query,r=3,i=a.queries.get(n);if(i){let s=i.Sa.indexOf(e);s>=0&&(i.Sa.splice(s,1),i.Sa.length===0?r=e.Da()?0:1:!i.ba()&&e.Da()&&(r=2))}switch(r){case 0:return a.queries.delete(n),a.onUnlisten(n,!0);case 1:return a.queries.delete(n),a.onUnlisten(n,!1);case 2:return a.onLastRemoteStoreUnlisten(n);default:return}}function t4(t,e){let a=le(t),n=!1;for(let r of e){let i=r.query,s=a.queries.get(i);if(s){for(let l of s.Sa)l.Fa(r)&&(n=!0);s.wa=r}}n&&L1(a)}function a4(t,e,a){let n=le(t),r=n.queries.get(e);if(r)for(let i of r.Sa)i.onError(a);n.queries.delete(e)}function L1(t){t.Ca.forEach((e=>{e.next()}))}var q0,OT;(OT=q0||(q0={})).Ma="default",OT.Cache="cache";var Vc=class{constructor(e,a,n){this.query=e,this.xa=a,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=n||{}}Fa(e){if(!this.options.includeMetadataChanges){let n=[];for(let r of e.docChanges)r.type!==3&&n.push(r);e=new gl(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let a=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),a=!0):this.La(e,this.onlineState)&&(this.ka(e),a=!0),this.Na=e,a}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let a=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),a=!0),a}La(e,a){if(!e.fromCache||!this.Da())return!0;let n=a!=="Offline";return(!this.options.qa||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||a==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;let a=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!a)&&this.options.includeMetadataChanges===!0}ka(e){e=gl.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==q0.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var kp=class{constructor(e){this.key=e}},Rp=class{constructor(e){this.key=e}},H0=class{constructor(e,a){this.query=e,this.Ya=a,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=Ie(),this.mutatedKeys=Ie(),this.eu=SE(e),this.tu=new Ep(this.eu)}get nu(){return this.Ya}ru(e,a){let n=a?a.iu:new Ap,r=a?a.tu:this.tu,i=a?a.mutatedKeys:this.mutatedKeys,s=r,l=!1,u=this.query.limitType==="F"&&r.size===this.query.limit?r.last():null,c=this.query.limitType==="L"&&r.size===this.query.limit?r.first():null;if(e.inorderTraversal(((f,p)=>{let m=r.get(f),g=qp(this.query,p)?p:null,A=!!m&&this.mutatedKeys.has(m.key),k=!!g&&(g.hasLocalMutations||this.mutatedKeys.has(g.key)&&g.hasCommittedMutations),T=!1;m&&g?m.data.isEqual(g.data)?A!==k&&(n.track({type:3,doc:g}),T=!0):this.su(m,g)||(n.track({type:2,doc:g}),T=!0,(u&&this.eu(g,u)>0||c&&this.eu(g,c)<0)&&(l=!0)):!m&&g?(n.track({type:0,doc:g}),T=!0):m&&!g&&(n.track({type:1,doc:m}),T=!0,(u||c)&&(l=!0)),T&&(g?(s=s.add(g),i=k?i.add(f):i.delete(f)):(s=s.delete(f),i=i.delete(f)))})),this.query.limit!==null)for(;s.size>this.query.limit;){let f=this.query.limitType==="F"?s.last():s.first();s=s.delete(f.key),i=i.delete(f.key),n.track({type:1,doc:f})}return{tu:s,iu:n,Cs:l,mutatedKeys:i}}su(e,a){return e.hasLocalMutations&&a.hasCommittedMutations&&!a.hasLocalMutations}applyChanges(e,a,n,r){let i=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;let s=e.iu.ya();s.sort(((f,p)=>(function(g,A){let k=T=>{switch(T){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return $(20277,{Rt:T})}};return k(g)-k(A)})(f.type,p.type)||this.eu(f.doc,p.doc))),this.ou(n),r=r??!1;let l=a&&!r?this._u():[],u=this.Xa.size===0&&this.current&&!r?1:0,c=u!==this.Za;return this.Za=u,s.length!==0||c?{snapshot:new gl(this.query,e.tu,i,s,e.mutatedKeys,u===0,c,!1,!!n&&n.resumeToken.approximateByteSize()>0),au:l}:{au:l}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new Ap,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach((a=>this.Ya=this.Ya.add(a))),e.modifiedDocuments.forEach((a=>{})),e.removedDocuments.forEach((a=>this.Ya=this.Ya.delete(a))),this.current=e.current)}_u(){if(!this.current)return[];let e=this.Xa;this.Xa=Ie(),this.tu.forEach((n=>{this.uu(n.key)&&(this.Xa=this.Xa.add(n.key))}));let a=[];return e.forEach((n=>{this.Xa.has(n)||a.push(new Rp(n))})),this.Xa.forEach((n=>{e.has(n)||a.push(new kp(n))})),a}cu(e){this.Ya=e.Qs,this.Xa=Ie();let a=this.ru(e.documents);return this.applyChanges(a,!0)}lu(){return gl.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}},T1="SyncEngine",G0=class{constructor(e,a,n){this.query=e,this.targetId=a,this.view=n}},j0=class{constructor(e){this.key=e,this.hu=!1}},K0=class{constructor(e,a,n,r,i,s){this.localStore=e,this.remoteStore=a,this.eventManager=n,this.sharedClientState=r,this.currentUser=i,this.maxConcurrentLimboResolutions=s,this.Pu={},this.Tu=new vr((l=>wE(l)),zp),this.Iu=new Map,this.Eu=new Set,this.du=new nt(ee.comparator),this.Au=new Map,this.Ru=new Mc,this.Vu={},this.mu=new Map,this.fu=Nc.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}};async function n4(t,e,a=!0){let n=iA(t),r,i=n.Tu.get(e);return i?(n.sharedClientState.addLocalQueryTarget(i.targetId),r=i.view.lu()):r=await eA(n,e,a,!0),r}async function r4(t,e){let a=iA(t);await eA(a,e,!0,!1)}async function eA(t,e,a,n){let r=await zO(t.localStore,Nn(e)),i=r.targetId,s=t.sharedClientState.addLocalQueryTarget(i,a),l;return n&&(l=await i4(t,e,i,s==="current",r.resumeToken)),t.isPrimaryClient&&a&&XE(t.remoteStore,r),l}async function i4(t,e,a,n,r){t.pu=(p,m,g)=>(async function(k,T,b,v){let S=T.view.ru(b);S.Cs&&(S=await RT(k.localStore,T.query,!1).then((({documents:x})=>T.view.ru(x,S))));let L=v&&v.targetChanges.get(T.targetId),M=v&&v.targetMismatches.get(T.targetId)!=null,z=T.view.applyChanges(S,k.isPrimaryClient,L,M);return BT(k,T.targetId,z.au),z.snapshot})(t,p,m,g);let i=await RT(t.localStore,e,!0),s=new H0(e,i.Qs),l=s.ru(i.documents),u=Dc.createSynthesizedTargetChangeForCurrentChange(a,n&&t.onlineState!=="Offline",r),c=s.applyChanges(l,t.isPrimaryClient,u);BT(t,a,c.au);let f=new G0(e,a,s);return t.Tu.set(e,f),t.Iu.has(a)?t.Iu.get(a).push(e):t.Iu.set(a,[e]),c.snapshot}async function s4(t,e,a){let n=le(t),r=n.Tu.get(e),i=n.Iu.get(r.targetId);if(i.length>1)return n.Iu.set(r.targetId,i.filter((s=>!zp(s,e)))),void n.Tu.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(r.targetId),n.sharedClientState.isActiveQueryTarget(r.targetId)||await L0(n.localStore,r.targetId,!1).then((()=>{n.sharedClientState.clearQueryState(r.targetId),a&&I1(n.remoteStore,r.targetId),W0(n,r.targetId)})).catch(Sl)):(W0(n,r.targetId),await L0(n.localStore,r.targetId,!0))}async function o4(t,e){let a=le(t),n=a.Tu.get(e),r=a.Iu.get(n.targetId);a.isPrimaryClient&&r.length===1&&(a.sharedClientState.removeLocalQueryTarget(n.targetId),I1(a.remoteStore,n.targetId))}async function l4(t,e,a){let n=m4(t);try{let r=await(function(s,l){let u=le(s),c=yt.now(),f=l.reduce(((g,A)=>g.add(A.key)),Ie()),p,m;return u.persistence.runTransaction("Locally write mutations","readwrite",(g=>{let A=Ir(),k=Ie();return u.Ns.getEntries(g,f).next((T=>{A=T,A.forEach(((b,v)=>{v.isValidDocument()||(k=k.add(b))}))})).next((()=>u.localDocuments.getOverlayedDocuments(g,A))).next((T=>{p=T;let b=[];for(let v of l){let S=hO(v,p.get(v.key).overlayedDocument);S!=null&&b.push(new Vn(v.key,S,gE(S.value.mapValue),Za.exists(!0)))}return u.mutationQueue.addMutationBatch(g,c,b,l)})).next((T=>{m=T;let b=T.applyToLocalDocumentSet(p,k);return u.documentOverlayCache.saveOverlays(g,T.batchId,b)}))})).then((()=>({batchId:m.batchId,changes:CE(p)})))})(n.localStore,e);n.sharedClientState.addPendingMutation(r.batchId),(function(s,l,u){let c=s.Vu[s.currentUser.toKey()];c||(c=new nt(ve)),c=c.insert(l,u),s.Vu[s.currentUser.toKey()]=c})(n,r.batchId,a),await jc(n,r.changes),await jp(n.remoteStore)}catch(r){let i=S1(r,"Failed to persist write");a.reject(i)}}async function tA(t,e){let a=le(t);try{let n=await BO(a.localStore,e);e.targetChanges.forEach(((r,i)=>{let s=a.Au.get(i);s&&(_e(r.addedDocuments.size+r.modifiedDocuments.size+r.removedDocuments.size<=1,22616),r.addedDocuments.size>0?s.hu=!0:r.modifiedDocuments.size>0?_e(s.hu,14607):r.removedDocuments.size>0&&(_e(s.hu,42227),s.hu=!1))})),await jc(a,n,e)}catch(n){await Sl(n)}}function VT(t,e,a){let n=le(t);if(n.isPrimaryClient&&a===0||!n.isPrimaryClient&&a===1){let r=[];n.Tu.forEach(((i,s)=>{let l=s.view.va(e);l.snapshot&&r.push(l.snapshot)})),(function(s,l){let u=le(s);u.onlineState=l;let c=!1;u.queries.forEach(((f,p)=>{for(let m of p.Sa)m.va(l)&&(c=!0)})),c&&L1(u)})(n.eventManager,e),r.length&&n.Pu.H_(r),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function u4(t,e,a){let n=le(t);n.sharedClientState.updateQueryState(e,"rejected",a);let r=n.Au.get(e),i=r&&r.key;if(i){let s=new nt(ee.comparator);s=s.insert(i,Da.newNoDocument(i,oe.min()));let l=Ie().add(i),u=new mp(oe.min(),new Map,new nt(ve),s,l);await tA(n,u),n.du=n.du.remove(i),n.Au.delete(e),E1(n)}else await L0(n.localStore,e,!1).then((()=>W0(n,e,a))).catch(Sl)}async function c4(t,e){let a=le(t),n=e.batch.batchId;try{let r=await VO(a.localStore,e);nA(a,n,null),aA(a,n),a.sharedClientState.updateMutationState(n,"acknowledged"),await jc(a,r)}catch(r){await Sl(r)}}async function d4(t,e,a){let n=le(t);try{let r=await(function(s,l){let u=le(s);return u.persistence.runTransaction("Reject batch","readwrite-primary",(c=>{let f;return u.mutationQueue.lookupMutationBatch(c,l).next((p=>(_e(p!==null,37113),f=p.keys(),u.mutationQueue.removeMutationBatch(c,p)))).next((()=>u.mutationQueue.performConsistencyCheck(c))).next((()=>u.documentOverlayCache.removeOverlaysForBatchId(c,f,l))).next((()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(c,f))).next((()=>u.localDocuments.getDocuments(c,f)))}))})(n.localStore,e);nA(n,e,a),aA(n,e),n.sharedClientState.updateMutationState(e,"rejected",a),await jc(n,r)}catch(r){await Sl(r)}}function aA(t,e){(t.mu.get(e)||[]).forEach((a=>{a.resolve()})),t.mu.delete(e)}function nA(t,e,a){let n=le(t),r=n.Vu[n.currentUser.toKey()];if(r){let i=r.get(e);i&&(a?i.reject(a):i.resolve(),r=r.remove(e)),n.Vu[n.currentUser.toKey()]=r}}function W0(t,e,a=null){t.sharedClientState.removeLocalQueryTarget(e);for(let n of t.Iu.get(e))t.Tu.delete(n),a&&t.Pu.yu(n,a);t.Iu.delete(e),t.isPrimaryClient&&t.Ru.jr(e).forEach((n=>{t.Ru.containsKey(n)||rA(t,n)}))}function rA(t,e){t.Eu.delete(e.path.canonicalString());let a=t.du.get(e);a!==null&&(I1(t.remoteStore,a),t.du=t.du.remove(e),t.Au.delete(a),E1(t))}function BT(t,e,a){for(let n of a)n instanceof kp?(t.Ru.addReference(n.key,e),f4(t,n)):n instanceof Rp?(Z(T1,"Document no longer in limbo: "+n.key),t.Ru.removeReference(n.key,e),t.Ru.containsKey(n.key)||rA(t,n.key)):$(19791,{wu:n})}function f4(t,e){let a=e.key,n=a.path.canonicalString();t.du.get(a)||t.Eu.has(n)||(Z(T1,"New document in limbo: "+a),t.Eu.add(n),E1(t))}function E1(t){for(;t.Eu.size>0&&t.du.size<t.maxConcurrentLimboResolutions;){let e=t.Eu.values().next().value;t.Eu.delete(e);let a=new ee(Ke.fromString(e)),n=t.fu.next();t.Au.set(n,new j0(a)),t.du=t.du.insert(a,n),XE(t.remoteStore,new Pc(Nn(Fp(a.path)),n,"TargetPurposeLimboResolution",sl.ce))}}async function jc(t,e,a){let n=le(t),r=[],i=[],s=[];n.Tu.isEmpty()||(n.Tu.forEach(((l,u)=>{s.push(n.pu(u,e,a).then((c=>{if((c||a)&&n.isPrimaryClient){let f=c?!c.fromCache:a?.targetChanges.get(u.targetId)?.current;n.sharedClientState.updateQueryState(u.targetId,f?"current":"not-current")}if(c){r.push(c);let f=w0.As(u.targetId,c);i.push(f)}})))})),await Promise.all(s),n.Pu.H_(r),await(async function(u,c){let f=le(u);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",(p=>H.forEach(c,(m=>H.forEach(m.Es,(g=>f.persistence.referenceDelegate.addReference(p,m.targetId,g))).next((()=>H.forEach(m.ds,(g=>f.persistence.referenceDelegate.removeReference(p,m.targetId,g)))))))))}catch(p){if(!_l(p))throw p;Z(v1,"Failed to update sequence numbers: "+p)}for(let p of c){let m=p.targetId;if(!p.fromCache){let g=f.Ms.get(m),A=g.snapshotVersion,k=g.withLastLimboFreeSnapshotVersion(A);f.Ms=f.Ms.insert(m,k)}}})(n.localStore,i))}async function h4(t,e){let a=le(t);if(!a.currentUser.isEqual(e)){Z(T1,"User change. New user:",e.toKey());let n=await KE(a.localStore,e);a.currentUser=e,(function(i,s){i.mu.forEach((l=>{l.forEach((u=>{u.reject(new Q(F.CANCELLED,s))}))})),i.mu.clear()})(a,"'waitForPendingWrites' promise is rejected due to a user change."),a.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await jc(a,n.Ls)}}function p4(t,e){let a=le(t),n=a.Au.get(e);if(n&&n.hu)return Ie().add(n.key);{let r=Ie(),i=a.Iu.get(e);if(!i)return r;for(let s of i){let l=a.Tu.get(s);r=r.unionWith(l.view.nu)}return r}}function iA(t){let e=le(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=tA.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=p4.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=u4.bind(null,e),e.Pu.H_=t4.bind(null,e.eventManager),e.Pu.yu=a4.bind(null,e.eventManager),e}function m4(t){let e=le(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=c4.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=d4.bind(null,e),e}var yl=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Hp(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,a){return null}Mu(e,a){return null}vu(e){return OO(this.persistence,new _0,e.initialUser,this.serializer)}Cu(e){return new wp(b0.mi,this.serializer)}Du(e){return new T0}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};yl.provider={build:()=>new yl};var X0=class extends yl{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,a){_e(this.persistence.referenceDelegate instanceof Sp,46915);let n=this.persistence.referenceDelegate.garbageCollector;return new l0(n,e.asyncQueue,a)}Cu(e){let a=this.cacheSizeBytes!==void 0?Ya.withCacheSize(this.cacheSizeBytes):Ya.DEFAULT;return new wp((n=>Sp.mi(n,a)),this.serializer)}};var Bc=class{async initialize(e,a){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(a),this.remoteStore=this.createRemoteStore(a),this.eventManager=this.createEventManager(a),this.syncEngine=this.createSyncEngine(a,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>VT(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=h4.bind(null,this.syncEngine),await e4(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new z0})()}createDatastore(e){let a=Hp(e.databaseInfo.databaseId),n=(function(i){return new D0(i)})(e.databaseInfo);return(function(i,s,l,u){return new O0(i,s,l,u)})(e.authCredentials,e.appCheckCredentials,n,a)}createRemoteStore(e){return(function(n,r,i,s,l){return new B0(n,r,i,s,l)})(this.localStore,this.datastore,e.asyncQueue,(a=>VT(this.syncEngine,a,0)),(function(){return Cp.v()?new Cp:new E0})())}createSyncEngine(e,a){return(function(r,i,s,l,u,c,f){let p=new K0(r,i,s,l,u,c);return f&&(p.gu=!0),p})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,a)}async terminate(){await(async function(a){let n=le(a);Z(As,"RemoteStore shutting down."),n.Ea.add(5),await Gc(n),n.Aa.shutdown(),n.Ra.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};Bc.provider={build:()=>new Bc};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Uc=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):mr("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,a){setTimeout((()=>{this.muted||e(a)}),0)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Q0=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new Q(F.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let a=await(async function(r,i){let s=le(r),l={documents:i.map((p=>xp(s.serializer,p)))},u=await s.Ho("BatchGetDocuments",s.serializer.databaseId,Ke.emptyPath(),l,i.length),c=new Map;u.forEach((p=>{let m=wO(s.serializer,p);c.set(m.key.toString(),m)}));let f=[];return i.forEach((p=>{let m=c.get(p.toString());_e(!!m,55234,{key:p}),f.push(m)})),f})(this.datastore,e);return a.forEach((n=>this.recordVersion(n))),a}set(e,a){this.write(a.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,a){try{this.write(a.toMutation(e,this.preconditionForUpdate(e)))}catch(n){this.lastTransactionError=n}this.writtenDocs.add(e.toString())}delete(e){this.write(new Rc(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach((a=>{e.delete(a.key.toString())})),e.forEach(((a,n)=>{let r=ee.fromPath(n);this.mutations.push(new pp(r,this.precondition(r)))})),await(async function(n,r){let i=le(n),s={writes:r.map((l=>FE(i.serializer,l)))};await i.Go("Commit",i.serializer.databaseId,Ke.emptyPath(),s)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let a;if(e.isFoundDocument())a=e.version;else{if(!e.isNoDocument())throw $(50498,{Gu:e.constructor.name});a=oe.min()}let n=this.readVersions.get(e.key.toString());if(n){if(!a.isEqual(n))throw new Q(F.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),a)}precondition(e){let a=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&a?a.isEqual(oe.min())?Za.exists(!1):Za.updateTime(a):Za.none()}preconditionForUpdate(e){let a=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&a){if(a.isEqual(oe.min()))throw new Q(F.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return Za.updateTime(a)}return Za.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};/**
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
 */var Y0=class{constructor(e,a,n,r,i){this.asyncQueue=e,this.datastore=a,this.options=n,this.updateFunction=r,this.deferred=i,this.zu=n.maxAttempts,this.M_=new Oc(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_((async()=>{let e=new Q0(this.datastore),a=this.Hu(e);a&&a.then((n=>{this.asyncQueue.enqueueAndForget((()=>e.commit().then((()=>{this.deferred.resolve(n)})).catch((r=>{this.Yu(r)}))))})).catch((n=>{this.Yu(n)}))}))}Hu(e){try{let a=this.updateFunction(e);return!Hc(a)&&a.catch&&a.then?a:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(a){return this.deferred.reject(a),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget((()=>(this.Ju(),Promise.resolve())))):this.deferred.reject(e)}Zu(e){if(e?.name==="FirebaseError"){let a=e.code;return a==="aborted"||a==="failed-precondition"||a==="already-exists"||!NE(a)}return!1}};/**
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
 */var Ci="FirestoreClient",Z0=class{constructor(e,a,n,r,i){this.authCredentials=e,this.appCheckCredentials=a,this.asyncQueue=n,this.databaseInfo=r,this.user=Yt.UNAUTHENTICATED,this.clientId=Lc.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(n,(async s=>{Z(Ci,"Received user=",s.uid),await this.authCredentialListener(s),this.user=s})),this.appCheckCredentials.start(n,(s=>(Z(Ci,"Received new app check token=",s),this.appCheckCredentialListener(s,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new $a;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(a){let n=S1(a,"Failed to shutdown persistence");e.reject(n)}})),e.promise}};async function wI(t,e){t.asyncQueue.verifyOperationInProgress(),Z(Ci,"Initializing OfflineComponentProvider");let a=t.configuration;await e.initialize(a);let n=a.initialUser;t.setCredentialChangeListener((async r=>{n.isEqual(r)||(await KE(e.localStore,r),n=r)})),e.persistence.setDatabaseDeletedListener((()=>t.terminate())),t._offlineComponents=e}async function UT(t,e){t.asyncQueue.verifyOperationInProgress();let a=await g4(t);Z(Ci,"Initializing OnlineComponentProvider"),await e.initialize(a,t.configuration),t.setCredentialChangeListener((n=>NT(e.remoteStore,n))),t.setAppCheckTokenChangeListener(((n,r)=>NT(e.remoteStore,r))),t._onlineComponents=e}async function g4(t){if(!t._offlineComponents)if(t._uninitializedComponentsProvider){Z(Ci,"Using user provided OfflineComponentProvider");try{await wI(t,t._uninitializedComponentsProvider._offline)}catch(e){let a=e;if(!(function(r){return r.name==="FirebaseError"?r.code===F.FAILED_PRECONDITION||r.code===F.UNIMPLEMENTED:!(typeof DOMException<"u"&&r instanceof DOMException)||r.code===22||r.code===20||r.code===11})(a))throw a;Cc("Error using user provided cache. Falling back to memory cache: "+a),await wI(t,new yl)}}else Z(Ci,"Using default OfflineComponentProvider"),await wI(t,new X0(void 0));return t._offlineComponents}async function A1(t){return t._onlineComponents||(t._uninitializedComponentsProvider?(Z(Ci,"Using user provided OnlineComponentProvider"),await UT(t,t._uninitializedComponentsProvider._online)):(Z(Ci,"Using default OnlineComponentProvider"),await UT(t,new Bc))),t._onlineComponents}function y4(t){return A1(t).then((e=>e.syncEngine))}function v4(t){return A1(t).then((e=>e.datastore))}async function Dp(t){let e=await A1(t),a=e.eventManager;return a.onListen=n4.bind(null,e.syncEngine),a.onUnlisten=s4.bind(null,e.syncEngine),a.onFirstRemoteStoreListen=r4.bind(null,e.syncEngine),a.onLastRemoteStoreUnlisten=o4.bind(null,e.syncEngine),a}function I4(t,e,a={}){let n=new $a;return t.asyncQueue.enqueueAndForget((async()=>(function(i,s,l,u,c){let f=new Uc({next:m=>{f.Nu(),s.enqueueAndForget((()=>C1(i,p)));let g=m.docs.has(l);!g&&m.fromCache?c.reject(new Q(F.UNAVAILABLE,"Failed to get document because the client is offline.")):g&&m.fromCache&&u&&u.source==="server"?c.reject(new Q(F.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):c.resolve(m)},error:m=>c.reject(m)}),p=new Vc(Fp(l.path),f,{includeMetadataChanges:!0,qa:!0});return _1(i,p)})(await Dp(t),t.asyncQueue,e,a,n))),n.promise}function x4(t,e,a={}){let n=new $a;return t.asyncQueue.enqueueAndForget((async()=>(function(i,s,l,u,c){let f=new Uc({next:m=>{f.Nu(),s.enqueueAndForget((()=>C1(i,p))),m.fromCache&&u.source==="server"?c.reject(new Q(F.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):c.resolve(m)},error:m=>c.reject(m)}),p=new Vc(l,f,{includeMetadataChanges:!0,qa:!0});return _1(i,p)})(await Dp(t),t.asyncQueue,e,a,n))),n.promise}/**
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
 */function sA(t){let e={};return t.timeoutSeconds!==void 0&&(e.timeoutSeconds=t.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var FT=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var b4="firestore.googleapis.com",zT=!0,Pp=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new Q(F.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=b4,this.ssl=zT}else this.host=e.host,this.ssl=e.ssl??zT;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=GE;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<jE)throw new Q(F.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}kM("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=sA(e.experimentalLongPollingOptions??{}),(function(n){if(n.timeoutSeconds!==void 0){if(isNaN(n.timeoutSeconds))throw new Q(F.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (must not be NaN)`);if(n.timeoutSeconds<5)throw new Q(F.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (minimum allowed value is 5)`);if(n.timeoutSeconds>30)throw new Q(F.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(n,r){return n.timeoutSeconds===r.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},Fc=class{constructor(e,a,n,r){this._authCredentials=e,this._appCheckCredentials=a,this._databaseId=n,this._app=r,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Pp({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new Q(F.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new Q(F.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Pp(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(n){if(!n)return new _I;switch(n.type){case"firstParty":return new TI(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new Q(F.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(a){let n=FT.get(a);n&&(Z("ComponentProvider","Removing Datastore"),FT.delete(a),n.terminate())})(this),Promise.resolve()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zc=class t{constructor(e,a,n){this.converter=a,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new t(this.firestore,e,this._query)}},Pt=class t{constructor(e,a,n){this.converter=a,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Ii(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new t(this.firestore,e,this._key)}toJSON(){return{type:t._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,a,n){if(qc(a,t._jsonSchema))return new t(e,n||null,new ee(Ke.fromString(a.referencePath)))}};Pt._jsonSchemaVersion="firestore/documentReference/1.0",Pt._jsonSchema={type:gt("string",Pt._jsonSchemaVersion),referencePath:gt("string")};var Ii=class t extends zc{constructor(e,a,n){super(e,a,Fp(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Pt(this.firestore,null,new ee(e))}withConverter(e){return new t(this.firestore,e,this._path)}};function Kp(t,e,...a){if(t=ht(t),KT("collection","path",e),t instanceof Fc){let n=Ke.fromString(e,...a);return oT(n),new Ii(t,null,n)}{if(!(t instanceof Pt||t instanceof Ii))throw new Q(F.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=t._path.child(Ke.fromString(e,...a));return oT(n),new Ii(t.firestore,null,n)}}function dn(t,e,...a){if(t=ht(t),arguments.length===1&&(e=Lc.newId()),KT("doc","path",e),t instanceof Fc){let n=Ke.fromString(e,...a);return sT(n),new Pt(t,null,new ee(n))}{if(!(t instanceof Pt||t instanceof Ii))throw new Q(F.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=t._path.child(Ke.fromString(e,...a));return sT(n),new Pt(t.firestore,t instanceof Ii?t.converter:null,new ee(n))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qT="AsyncQueue",Np=class{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new Oc(this,"async_queue_retry"),this._c=()=>{let n=bI();n&&Z(qT,"Visibility state changed to "+n.visibilityState),this.M_.w_()},this.ac=e;let a=bI();a&&typeof a.addEventListener=="function"&&a.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;let a=bI();a&&typeof a.removeEventListener=="function"&&a.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise((()=>{}));let a=new $a;return this.cc((()=>this.ec&&this.sc?Promise.resolve():(e().then(a.resolve,a.reject),a.promise))).then((()=>a.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Xu.push(e),this.lc())))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!_l(e))throw e;Z(qT,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_((()=>this.lc()))}}cc(e){let a=this.ac.then((()=>(this.rc=!0,e().catch((n=>{throw this.nc=n,this.rc=!1,mr("INTERNAL UNHANDLED ERROR: ",HT(n)),n})).then((n=>(this.rc=!1,n))))));return this.ac=a,a}enqueueAfterDelay(e,a,n){this.uc(),this.oc.indexOf(e)>-1&&(a=0);let r=U0.createAndSchedule(this,e,a,n,(i=>this.hc(i)));return this.tc.push(r),r}uc(){this.nc&&$(47125,{Pc:HT(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(let a of this.tc)if(a.timerId===e)return!0;return!1}Ec(e){return this.Tc().then((()=>{this.tc.sort(((a,n)=>a.targetTimeMs-n.targetTimeMs));for(let a of this.tc)if(a.skipDelay(),e!=="all"&&a.timerId===e)break;return this.Tc()}))}dc(e){this.oc.push(e)}hc(e){let a=this.tc.indexOf(e);this.tc.splice(a,1)}};function HT(t){let e=t.message||"";return t.stack&&(e=t.stack.includes(t.message)?t.stack:t.message+`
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
 */function GT(t){return(function(a,n){if(typeof a!="object"||a===null)return!1;let r=a;for(let i of n)if(i in r&&typeof r[i]=="function")return!0;return!1})(t,["next","error","complete"])}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xr=class extends Fc{constructor(e,a,n,r){super(e,a,n,r),this.type="firestore",this._queue=new Np,this._persistenceKey=r?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Np(e),this._firestoreClient=void 0,await e}}};function oA(t,e,a){a||(a=dp);let n=Ch(t,"firestore");if(n.isInitialized(a)){let r=n.getImmediate({identifier:a}),i=n.getOptions(a);if(di(i,e))return r;throw new Q(F.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new Q(F.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<jE)throw new Q(F.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&Ho(e.host)&&Iv(e.host),n.initialize({options:e,instanceIdentifier:a})}function Kc(t){if(t._terminated)throw new Q(F.FAILED_PRECONDITION,"The client has already been terminated.");return t._firestoreClient||w4(t),t._firestoreClient}function w4(t){let e=t._freezeSettings(),a=(function(r,i,s,l){return new DI(r,i,s,l.host,l.ssl,l.experimentalForceLongPolling,l.experimentalAutoDetectLongPolling,sA(l.experimentalLongPollingOptions),l.useFetchStreams,l.isUsingEmulator)})(t._databaseId,t._app?.options.appId||"",t._persistenceKey,e);t._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(t._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),t._firestoreClient=new Z0(t._authCredentials,t._appCheckCredentials,t._queue,a,t._componentsProvider&&(function(r){let i=r?._online.build();return{_offline:r?._offline.build(i),_online:i}})(t._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var pr=class t{constructor(e){this._byteString=e}static fromBase64String(e){try{return new t(Zt.fromBase64String(e))}catch(a){throw new Q(F.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+a)}}static fromUint8Array(e){return new t(Zt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:t._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(qc(e,t._jsonSchema))return t.fromBase64String(e.bytes)}};pr._jsonSchemaVersion="firestore/bytes/1.0",pr._jsonSchema={type:gt("string",pr._jsonSchemaVersion),bytes:gt("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vl=class{constructor(...e){for(let a=0;a<e.length;++a)if(e[a].length===0)throw new Q(F.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new ka(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Il=class{constructor(e){this._methodName=e}};/**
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
 */var xi=class t{constructor(e,a){if(!isFinite(e)||e<-90||e>90)throw new Q(F.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(a)||a<-180||a>180)throw new Q(F.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+a);this._lat=e,this._long=a}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return ve(this._lat,e._lat)||ve(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:t._jsonSchemaVersion}}static fromJSON(e){if(qc(e,t._jsonSchema))return new t(e.latitude,e.longitude)}};xi._jsonSchemaVersion="firestore/geoPoint/1.0",xi._jsonSchema={type:gt("string",xi._jsonSchemaVersion),latitude:gt("number"),longitude:gt("number")};/**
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
 */var bi=class t{constructor(e){this._values=(e||[]).map((a=>a))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(n,r){if(n.length!==r.length)return!1;for(let i=0;i<n.length;++i)if(n[i]!==r[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:t._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(qc(e,t._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((a=>typeof a=="number")))return new t(e.vectorValues);throw new Q(F.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};bi._jsonSchemaVersion="firestore/vectorValue/1.0",bi._jsonSchema={type:gt("string",bi._jsonSchemaVersion),vectorValues:gt("object")};/**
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
 */var S4=/^__.*__$/,J0=class{constructor(e,a,n){this.data=e,this.fieldMask=a,this.fieldTransforms=n}toMutation(e,a){return this.fieldMask!==null?new Vn(e,this.data,this.fieldMask,a,this.fieldTransforms):new Es(e,this.data,a,this.fieldTransforms)}},Mp=class{constructor(e,a,n){this.data=e,this.fieldMask=a,this.fieldTransforms=n}toMutation(e,a){return new Vn(e,this.data,this.fieldMask,a,this.fieldTransforms)}};function lA(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw $(40011,{Ac:t})}}var $0=class t{constructor(e,a,n,r,i,s){this.settings=e,this.databaseId=a,this.serializer=n,this.ignoreUndefinedProperties=r,i===void 0&&this.Rc(),this.fieldTransforms=i||[],this.fieldMask=s||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new t({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){let a=this.path?.child(e),n=this.Vc({path:a,fc:!1});return n.gc(e),n}yc(e){let a=this.path?.child(e),n=this.Vc({path:a,fc:!1});return n.Rc(),n}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return Vp(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find((a=>e.isPrefixOf(a)))!==void 0||this.fieldTransforms.find((a=>e.isPrefixOf(a.field)))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(lA(this.Ac)&&S4.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}},e1=class{constructor(e,a,n){this.databaseId=e,this.ignoreUndefinedProperties=a,this.serializer=n||Hp(e)}Cc(e,a,n,r=!1){return new $0({Ac:e,methodName:a,Dc:n,path:ka.emptyPath(),fc:!1,bc:r},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function uA(t){let e=t._freezeSettings(),a=Hp(t._databaseId);return new e1(t._databaseId,!!e.ignoreUndefinedProperties,a)}function cA(t,e,a,n,r,i={}){let s=t.Cc(i.merge||i.mergeFields?2:0,e,a,r);k1("Data must be an object, but it was:",s,n);let l=dA(n,s),u,c;if(i.merge)u=new Ja(s.fieldMask),c=s.fieldTransforms;else if(i.mergeFields){let f=[];for(let p of i.mergeFields){let m=a1(e,p,a);if(!s.contains(m))throw new Q(F.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);hA(f,m)||f.push(m)}u=new Ja(f),c=s.fieldTransforms.filter((p=>u.covers(p.field)))}else u=null,c=s.fieldTransforms;return new J0(new pa(l),u,c)}var Op=class t extends Il{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof t}};var t1=class t extends Il{_toFieldTransform(e){return new KI(e.path,new Cs)}isEqual(e){return e instanceof t}};function _4(t,e,a,n){let r=t.Cc(1,e,a);k1("Data must be an object, but it was:",r,n);let i=[],s=pa.empty();Li(n,((u,c)=>{let f=R1(e,u,a);c=ht(c);let p=r.yc(f);if(c instanceof Op)i.push(f);else{let m=Wp(c,p);m!=null&&(i.push(f),s.set(f,m))}}));let l=new Ja(i);return new Mp(s,l,r.fieldTransforms)}function C4(t,e,a,n,r,i){let s=t.Cc(1,e,a),l=[a1(e,n,a)],u=[r];if(i.length%2!=0)throw new Q(F.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<i.length;m+=2)l.push(a1(e,i[m])),u.push(i[m+1]);let c=[],f=pa.empty();for(let m=l.length-1;m>=0;--m)if(!hA(c,l[m])){let g=l[m],A=u[m];A=ht(A);let k=s.yc(g);if(A instanceof Op)c.push(g);else{let T=Wp(A,k);T!=null&&(c.push(g),f.set(g,T))}}let p=new Ja(c);return new Mp(f,p,s.fieldTransforms)}function Wp(t,e){if(fA(t=ht(t)))return k1("Unsupported field value:",e,t),dA(t,e);if(t instanceof Il)return(function(n,r){if(!lA(r.Ac))throw r.Sc(`${n._methodName}() can only be used with update() and set()`);if(!r.path)throw r.Sc(`${n._methodName}() is not currently supported inside arrays`);let i=n._toFieldTransform(r);i&&r.fieldTransforms.push(i)})(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return(function(n,r){let i=[],s=0;for(let l of n){let u=Wp(l,r.wc(s));u==null&&(u={nullValue:"NULL_VALUE"}),i.push(u),s++}return{arrayValue:{values:i}}})(t,e)}return(function(n,r){if((n=ht(n))===null)return{nullValue:"NULL_VALUE"};if(typeof n=="number")return lO(r.serializer,n);if(typeof n=="boolean")return{booleanValue:n};if(typeof n=="string")return{stringValue:n};if(n instanceof Date){let i=yt.fromDate(n);return{timestampValue:Ip(r.serializer,i)}}if(n instanceof yt){let i=new yt(n.seconds,1e3*Math.floor(n.nanoseconds/1e3));return{timestampValue:Ip(r.serializer,i)}}if(n instanceof xi)return{geoPointValue:{latitude:n.latitude,longitude:n.longitude}};if(n instanceof pr)return{bytesValue:OE(r.serializer,n._byteString)};if(n instanceof Pt){let i=r.databaseId,s=n.firestore._databaseId;if(!s.isEqual(i))throw r.Sc(`Document reference is for database ${s.projectId}/${s.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:y1(n.firestore._databaseId||r.databaseId,n._key.path)}}if(n instanceof bi)return(function(s,l){return{mapValue:{fields:{[d1]:{stringValue:f1},[ol]:{arrayValue:{values:s.toArray().map((c=>{if(typeof c!="number")throw l.Sc("VectorValues must only contain numeric values.");return g1(l.serializer,c)}))}}}}}})(n,r);throw r.Sc(`Unsupported field value: ${l1(n)}`)})(t,e)}function dA(t,e){let a={};return lE(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Li(t,((n,r)=>{let i=Wp(r,e.mc(n));i!=null&&(a[n]=i)})),{mapValue:{fields:a}}}function fA(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof yt||t instanceof xi||t instanceof pr||t instanceof Pt||t instanceof Il||t instanceof bi)}function k1(t,e,a){if(!fA(a)||!WT(a)){let n=l1(a);throw n==="an object"?e.Sc(t+" a custom object"):e.Sc(t+" "+n)}}function a1(t,e,a){if((e=ht(e))instanceof vl)return e._internalPath;if(typeof e=="string")return R1(t,e);throw Vp("Field path arguments must be of type string or ",t,!1,void 0,a)}var L4=new RegExp("[~\\*/\\[\\]]");function R1(t,e,a){if(e.search(L4)>=0)throw Vp(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,a);try{return new vl(...e.split("."))._internalPath}catch{throw Vp(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,a)}}function Vp(t,e,a,n,r){let i=n&&!n.isEmpty(),s=r!==void 0,l=`Function ${e}() called with invalid data`;a&&(l+=" (via `toFirestore()`)"),l+=". ";let u="";return(i||s)&&(u+=" (found",i&&(u+=` in field ${n}`),s&&(u+=` in document ${r}`),u+=")"),new Q(F.INVALID_ARGUMENT,l+t+u)}function hA(t,e){return t.some((a=>a.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xl=class{constructor(e,a,n,r,i){this._firestore=e,this._userDataWriter=a,this._key=n,this._document=r,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new Pt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new n1(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let a=this._document.data.field(pA("DocumentSnapshot.get",e));if(a!==null)return this._userDataWriter.convertValue(a)}}},n1=class extends xl{data(){return super.data()}};function pA(t,e){return typeof e=="string"?R1(t,e):e instanceof vl?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function T4(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new Q(F.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var Bp=class{convertValue(e,a="none"){switch(Si(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Ye(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,a);case 5:return e.stringValue;case 6:return this.convertBytes(yr(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,a);case 11:return this.convertObject(e.mapValue,a);case 10:return this.convertVectorValue(e.mapValue);default:throw $(62114,{value:e})}}convertObject(e,a){return this.convertObjectMap(e.fields,a)}convertObjectMap(e,a="none"){let n={};return Li(e,((r,i)=>{n[r]=this.convertValue(i,a)})),n}convertVectorValue(e){let a=e.fields?.[ol].arrayValue?.values?.map((n=>Ye(n.doubleValue)));return new bi(a)}convertGeoPoint(e){return new xi(Ye(e.latitude),Ye(e.longitude))}convertArray(e,a){return(e.values||[]).map((n=>this.convertValue(n,a)))}convertServerTimestamp(e,a){switch(a){case"previous":let n=Up(e);return n==null?null:this.convertValue(n,a);case"estimate":return this.convertTimestamp(Ac(e));default:return null}}convertTimestamp(e){let a=gr(e);return new yt(a.seconds,a.nanos)}convertDocumentKey(e,a){let n=Ke.fromString(e);_e(HE(n),9688,{name:e});let r=new fp(n.get(1),n.get(3)),i=new ee(n.popFirst(5));return r.isEqual(a)||mr(`Document ${i} contains a document reference within a different database (${r.projectId}/${r.database}) which is not supported. It will be treated as a reference in the current database (${a.projectId}/${a.database}) instead.`),i}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mA(t,e,a){let n;return n=t?a&&(a.merge||a.mergeFields)?t.toFirestore(e,a):t.toFirestore(e):e,n}var r1=class extends Bp{constructor(e){super(),this.firestore=e}convertBytes(e){return new pr(e)}convertReference(e){let a=this.convertDocumentKey(e,this.firestore._databaseId);return new Pt(this.firestore,null,a)}};/**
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
 */var vi=class{constructor(e,a){this.hasPendingWrites=e,this.fromCache=a}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},wi=class t extends xl{constructor(e,a,n,r,i,s){super(e,a,n,r,s),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let a=new rl(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(a,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,a={}){if(this._document){let n=this._document.data.field(pA("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,a.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new Q(F.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,a={};return a.type=t._jsonSchemaVersion,a.bundle="",a.bundleSource="DocumentSnapshot",a.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?a:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),a.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),a)}};wi._jsonSchemaVersion="firestore/documentSnapshot/1.0",wi._jsonSchema={type:gt("string",wi._jsonSchemaVersion),bundleSource:gt("string","DocumentSnapshot"),bundleName:gt("string"),bundle:gt("string")};var rl=class extends wi{data(e={}){return super.data(e)}},ws=class t{constructor(e,a,n,r){this._firestore=e,this._userDataWriter=a,this._snapshot=r,this.metadata=new vi(r.hasPendingWrites,r.fromCache),this.query=n}get docs(){let e=[];return this.forEach((a=>e.push(a))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,a){this._snapshot.docs.forEach((n=>{e.call(a,new rl(this._firestore,this._userDataWriter,n.key,n,new vi(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let a=!!e.includeMetadataChanges;if(a&&this._snapshot.excludesMetadataChanges)throw new Q(F.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===a||(this._cachedChanges=(function(r,i){if(r._snapshot.oldDocs.isEmpty()){let s=0;return r._snapshot.docChanges.map((l=>{let u=new rl(r._firestore,r._userDataWriter,l.doc.key,l.doc,new vi(r._snapshot.mutatedKeys.has(l.doc.key),r._snapshot.fromCache),r.query.converter);return l.doc,{type:"added",doc:u,oldIndex:-1,newIndex:s++}}))}{let s=r._snapshot.oldDocs;return r._snapshot.docChanges.filter((l=>i||l.type!==3)).map((l=>{let u=new rl(r._firestore,r._userDataWriter,l.doc.key,l.doc,new vi(r._snapshot.mutatedKeys.has(l.doc.key),r._snapshot.fromCache),r.query.converter),c=-1,f=-1;return l.type!==0&&(c=s.indexOf(l.doc.key),s=s.delete(l.doc.key)),l.type!==1&&(s=s.add(l.doc),f=s.indexOf(l.doc.key)),{type:E4(l.type),doc:u,oldIndex:c,newIndex:f}}))}})(this,a),this._cachedChangesIncludeMetadataChanges=a),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new Q(F.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=t._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Lc.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let a=[],n=[],r=[];return this.docs.forEach((i=>{i._document!==null&&(a.push(i._document),n.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),r.push(i.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function E4(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return $(61501,{type:t})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ws._jsonSchemaVersion="firestore/querySnapshot/1.0",ws._jsonSchema={type:gt("string",ws._jsonSchemaVersion),bundleSource:gt("string","QuerySnapshot"),bundleName:gt("string"),bundle:gt("string")};var bl=class extends Bp{constructor(e){super(),this.firestore=e}convertBytes(e){return new pr(e)}convertReference(e){let a=this.convertDocumentKey(e,this.firestore._databaseId);return new Pt(this.firestore,null,a)}};function Wc(t){t=Dn(t,Pt);let e=Dn(t.firestore,xr);return I4(Kc(e),t._key,{source:"server"}).then((a=>vA(e,t,a)))}function gA(t){t=Dn(t,zc);let e=Dn(t.firestore,xr),a=Kc(e),n=new bl(e);return x4(a,t._query,{source:"server"}).then((r=>new ws(e,n,t,r)))}function yA(t,e,a){t=Dn(t,Pt);let n=Dn(t.firestore,xr),r=mA(t.converter,e,a);return A4(n,[cA(uA(n),"setDoc",t._key,r,t.converter!==null,a).toMutation(t._key,Za.none())])}function Rs(t,...e){t=ht(t);let a={includeMetadataChanges:!1,source:"default"},n=0;typeof e[n]!="object"||GT(e[n])||(a=e[n++]);let r={includeMetadataChanges:a.includeMetadataChanges,source:a.source};if(GT(e[n])){let u=e[n];e[n]=u.next?.bind(u),e[n+1]=u.error?.bind(u),e[n+2]=u.complete?.bind(u)}let i,s,l;if(t instanceof Pt)s=Dn(t.firestore,xr),l=Fp(t._key.path),i={next:u=>{e[n]&&e[n](vA(s,t,u))},error:e[n+1],complete:e[n+2]};else{let u=Dn(t,zc);s=Dn(u.firestore,xr),l=u._query;let c=new bl(s);i={next:f=>{e[n]&&e[n](new ws(s,c,u,f))},error:e[n+1],complete:e[n+2]},T4(t._query)}return(function(c,f,p,m){let g=new Uc(m),A=new Vc(f,g,p);return c.asyncQueue.enqueueAndForget((async()=>_1(await Dp(c),A))),()=>{g.Nu(),c.asyncQueue.enqueueAndForget((async()=>C1(await Dp(c),A)))}})(Kc(s),l,r,i)}function A4(t,e){return(function(n,r){let i=new $a;return n.asyncQueue.enqueueAndForget((async()=>l4(await y4(n),r,i))),i.promise})(Kc(t),e)}function vA(t,e,a){let n=a.docs.get(e._key),r=new bl(t);return new wi(t,r,e._key,n,new vi(a.hasPendingWrites,a.fromCache),e.converter)}/**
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
 */var k4={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ic(t,e){if((t=ht(t)).firestore!==e)throw new Q(F.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var i1=class{constructor(e,a){this._firestore=e,this._transaction=a,this._dataReader=uA(e)}get(e){let a=Ic(e,this._firestore),n=new r1(this._firestore);return this._transaction.lookup([a._key]).then((r=>{if(!r||r.length!==1)return $(24041);let i=r[0];if(i.isFoundDocument())return new xl(this._firestore,n,i.key,i,a.converter);if(i.isNoDocument())return new xl(this._firestore,n,a._key,null,a.converter);throw $(18433,{doc:i})}))}set(e,a,n){let r=Ic(e,this._firestore),i=mA(r.converter,a,n),s=cA(this._dataReader,"Transaction.set",r._key,i,r.converter!==null,n);return this._transaction.set(r._key,s),this}update(e,a,n,...r){let i=Ic(e,this._firestore),s;return s=typeof(a=ht(a))=="string"||a instanceof vl?C4(this._dataReader,"Transaction.update",i._key,a,n,r):_4(this._dataReader,"Transaction.update",i._key,a),this._transaction.update(i._key,s),this}delete(e){let a=Ic(e,this._firestore);return this._transaction.delete(a._key),this}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var s1=class extends i1{constructor(e,a){super(e,a),this._firestore=e}get(e){let a=Ic(e,this._firestore),n=new bl(this._firestore);return super.get(e).then((r=>new wi(this._firestore,n,a._key,r._document,new vi(!1,!1),a.converter)))}};function D1(t,e,a){t=Dn(t,xr);let n={...k4,...a};return(function(i){if(i.maxAttempts<1)throw new Q(F.INVALID_ARGUMENT,"Max attempts must be at least 1")})(n),(function(i,s,l){let u=new $a;return i.asyncQueue.enqueueAndForget((async()=>{let c=await v4(i);new Y0(i.asyncQueue,c,l,s,u).ju()})),u.promise})(Kc(t),(r=>e(new s1(t,r))),n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function IA(){return new t1("serverTimestamp")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */(function(e,a=!0){(function(r){wl=r})(Ko),hi(new Qa("firestore",((n,{instanceIdentifier:r,options:i})=>{let s=n.getProvider("app").getImmediate(),l=new xr(new CI(n.getProvider("auth-internal")),new EI(s,n.getProvider("app-check-internal")),(function(c,f){if(!Object.prototype.hasOwnProperty.apply(c.options,["projectId"]))throw new Q(F.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new fp(c.options.projectId,f)})(s,r),s);return i={useFetchStreams:a,...i},l._setSettings(i),l}),"PUBLIC").setMultipleInstances(!0)),cn(nT,rT,e),cn(nT,rT,"esm2020")})();var Yp=De(sa(),1);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Xp=(...t)=>t.filter((e,a,n)=>!!e&&e.trim()!==""&&n.indexOf(e)===a).join(" ").trim();/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var xA=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var bA=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,a,n)=>n?n.toUpperCase():a.toLowerCase());/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var P1=t=>{let e=bA(t);return e.charAt(0).toUpperCase()+e.slice(1)};var Xc=De(sa(),1);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Qp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var wA=t=>{for(let e in t)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1};var Ll=De(sa(),1);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var R4=(0,Ll.createContext)({});var SA=()=>(0,Ll.useContext)(R4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var _A=(0,Xc.forwardRef)(({color:t,size:e,strokeWidth:a,absoluteStrokeWidth:n,className:r="",children:i,iconNode:s,...l},u)=>{let{size:c=24,strokeWidth:f=2,absoluteStrokeWidth:p=!1,color:m="currentColor",className:g=""}=SA()??{},A=n??p?Number(a??f)*24/Number(e??c):a??f;return(0,Xc.createElement)("svg",{ref:u,...Qp,width:e??c??Qp.width,height:e??c??Qp.height,stroke:t??m,strokeWidth:A,className:Xp("lucide",g,r),...!i&&!wA(l)&&{"aria-hidden":"true"},...l},[...s.map(([k,T])=>(0,Xc.createElement)(k,T)),...Array.isArray(i)?i:[i]])});/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var q=(t,e)=>{let a=(0,Yp.forwardRef)(({className:n,...r},i)=>(0,Yp.createElement)(_A,{ref:i,iconNode:e,className:Xp(`lucide-${xA(P1(t))}`,`lucide-${t}`,n),...r}));return a.displayName=P1(t),a};/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var D4=[["path",{d:"m7 7 10 10",key:"1fmybs"}],["path",{d:"M17 7v10H7",key:"6fjiku"}]],Qc=q("arrow-down-right",D4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var P4=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Yc=q("arrow-right",P4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var N4=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],Zc=q("arrow-up-right",N4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var M4=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M6 12h.01M18 12h.01",key:"113zkx"}]],Jc=q("banknote",M4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var O4=[["path",{d:"M10 10v4",key:"1mb2ec"}],["path",{d:"M14 10v4",key:"1nt88p"}],["path",{d:"M22 14v-4",key:"14q9d5"}],["path",{d:"M6 10v4",key:"1n77qd"}],["rect",{x:"2",y:"6",width:"16",height:"12",rx:"2",key:"13zb55"}]],$c=q("battery-full",O4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var V4=[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",key:"1fyvmf"}]],ed=q("book-open",V4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var B4=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",key:"lc1i9w"}],["path",{d:"m7 16.5-4.74-2.85",key:"1o9zyk"}],["path",{d:"m7 16.5 5-3",key:"va8pkn"}],["path",{d:"M7 16.5v5.17",key:"jnp8gn"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",key:"8zsnat"}],["path",{d:"m17 16.5-5-3",key:"8arw3v"}],["path",{d:"m17 16.5 4.74-2.85",key:"8rfmw"}],["path",{d:"M17 16.5v5.17",key:"k6z78m"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",key:"1xygjf"}],["path",{d:"M12 8 7.26 5.15",key:"1vbdud"}],["path",{d:"m12 8 4.74-2.85",key:"3rx089"}],["path",{d:"M12 13.5V8",key:"1io7kd"}]],br=q("boxes",B4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var U4=[["path",{d:"M8 2v3",key:"1ioesn"}],["path",{d:"M16 2v3",key:"otl347"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M8 13h.01",key:"1sbv64"}],["path",{d:"M12 13h.01",key:"y0uutt"}],["path",{d:"M16 13h.01",key:"wip0gl"}],["path",{d:"M8 17h.01",key:"p3bg7i"}],["path",{d:"M12 17h.01",key:"p32p05"}],["path",{d:"M16 17h.01",key:"ql8jdd"}]],td=q("calendar-days",U4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var F4=[["path",{d:"M12 16v5",key:"zza2cw"}],["path",{d:"M16 14.639V21",key:"1s85h0"}],["path",{d:"M20 10.656V21",key:"q45596"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15",key:"1fw8x9"}],["path",{d:"M4 18.463V21",key:"1otddq"}],["path",{d:"M8 14.656V21",key:"1t2idw"}]],ad=q("chart-no-axes-combined",F4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var z4=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],en=q("check",z4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var q4=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],wr=q("chevron-down",q4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var H4=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],nd=q("chevron-left",H4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var G4=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],rd=q("chevron-right",G4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var j4=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],id=q("chevron-up",j4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var K4=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Ti=q("circle-check",K4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var W4=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"m9 14 2 2 4-4",key:"df797q"}]],Tl=q("clipboard-check",W4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var X4=[["path",{d:"M13.744 17.736a6 6 0 1 1-7.48-7.48",key:"bq4yh3"}],["path",{d:"M15 6h1v4",key:"11y1tn"}],["path",{d:"m6.134 14.768.866-.5 2 3.464",key:"17snzx"}],["circle",{cx:"16",cy:"8",r:"6",key:"14bfc9"}]],El=q("coins",X4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Q4=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5v14a9 3 0 0 0 18 0V5",key:"aqi0yr"}]],sd=q("cylinder",Q4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Y4=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],od=q("download",Y4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Z4=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],Ds=q("eye-off",Z4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var J4=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],ld=q("eye",J4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $4=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]],ud=q("file-spreadsheet",$4);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var e3=[["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"M3 12h18",key:"1i2n21"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}]],Ei=q("grid-2x2",e3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var t3=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],fn=q("heart",t3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var a3=[["path",{d:"M16 5h6",key:"1vod17"}],["path",{d:"M19 2v6",key:"4bpg5p"}],["path",{d:"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5",key:"1ue2ih"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}]],Al=q("image-plus",a3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var n3=[["path",{d:"m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16",key:"9kzy35"}],["path",{d:"M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2",key:"1t0f0t"}],["circle",{cx:"13",cy:"7",r:"1",fill:"currentColor",key:"1obus6"}],["rect",{x:"8",y:"2",width:"14",height:"14",rx:"2",key:"1gvhby"}]],cd=q("images",n3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var r3=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]],dd=q("layout-grid",r3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var i3=[["circle",{cx:"12",cy:"16",r:"1",key:"1au0dj"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2",key:"6s8ecr"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3",key:"1pqi11"}]],fd=q("lock-keyhole",i3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var s3=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],Ps=q("log-out",s3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var o3=[["path",{d:"M5 12h14",key:"1ays0h"}]],Ns=q("minus",o3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var l3=[["path",{d:"M12 22v-9",key:"x3hkom"}],["path",{d:"M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z",key:"2ntwy6"}],["path",{d:"M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13",key:"1pmm1c"}],["path",{d:"M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z",key:"12ttoo"}]],Ms=q("package-open",l3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var u3=[["path",{d:"M12 22V12",key:"d0xqtd"}],["path",{d:"m16.5 14.5 5 5",key:"ozpm51"}],["path",{d:"m16.5 19.5 5-5",key:"syf6b9"}],["path",{d:"M21 10.5V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l.13-.074",key:"isw6gs"}],["path",{d:"M3.29 7 12 12l8.71-5",key:"19ckod"}],["path",{d:"m7.5 4.27 8.997 5.148",key:"9yrvtv"}]],Os=q("package-x",u3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var c3=[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]],Vs=q("package",c3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var d3=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]],Ai=q("pencil",d3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var f3=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],hn=q("plus",f3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var h3=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478",key:"1fwjs5"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134",key:"ehdyv1"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134",key:"1q22gi"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478",key:"r2q7qm"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],hd=q("radio",h3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var p3=[["path",{d:"M13 16H8",key:"wsln4y"}],["path",{d:"M14 8H8",key:"1l3xfs"}],["path",{d:"M16 12H8",key:"1fr5h0"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z",key:"ycz6yz"}]],Bs=q("receipt-text",p3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var m3=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],ki=q("rotate-ccw-clock",m3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var g3=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Us=q("rotate-ccw",g3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var y3=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]],pd=q("rotate-cw",y3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var v3=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M21 9H3",key:"1338ky"}],["path",{d:"M21 15H3",key:"9uk58r"}]],Ri=q("rows-3",v3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var I3=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Di=q("search",I3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var x3=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],md=q("shield-check",x3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var b3=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],Fs=q("sliders-horizontal",b3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var w3=[["path",{d:"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5",key:"slp6dd"}],["path",{d:"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244",key:"o0xfot"}],["path",{d:"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05",key:"wn3emo"}]],kl=q("store",w3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var S3=[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]],gd=q("tag",S3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var _3=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],yd=q("trash-2",_3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var C3=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Bn=q("triangle-alert",C3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var L3=[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]],vd=q("upload",L3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var T3=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]],Id=q("wallet",T3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var E3=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Un=q("x",E3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var A3=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]],xd=q("zoom-in",A3);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var k3="firebase",R3="12.6.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */cn(k3,R3,"app");var tn,Pa;function CA(){return typeof firebaseConfig<"u"&&!!firebaseConfig?.projectId&&!!firebaseConfig.apiKey&&!!firebaseConfig.appId&&!firebaseConfig.projectId.startsWith("YOUR_")}async function LA(t){let e=t?Mv(firebaseConfig):Mv(firebaseConfig,"dispo-catalog");Pa=sI(e,{persistence:t?[Zh,Qo]:[fI,dI,Zh,Qo]}),tn=oA(e,{ignoreUndefinedProperties:!0}),await Pa.authStateReady()}function Zp(){return cI(Pa)}function Sr(t){let e=t?.code;return e==="permission-denied"?"Access denied. Check the account role and the Firestore rules for this project.":e==="unavailable"||e==="auth/network-request-failed"?"Connection lost. Reconnect to the internet and try again.":e==="resource-exhausted"?"Firebase quota reached. Check Usage in the Firebase console.":e==="auth/operation-not-allowed"?"Enable Email/Password sign-in in Firebase Authentication.":e==="auth/invalid-api-key"||e==="auth/configuration-not-found"?"Check your Firebase web configuration and Authentication settings.":e==="auth/too-many-requests"?"Too many attempts. Wait a moment before trying again.":e?.startsWith("auth/")?"Sign-in failed. Check your email and password.":"Unable to load the store. Check your connection and Firebase setup."}function zs(t){let e=t?.code;return e==="auth/admin-restricted-operation"||e==="auth/operation-not-allowed"||e==="auth/configuration-not-found"?"Guest access isn't available yet. Please check back later.":e==="permission-denied"?"The catalog couldn't be opened. Please refresh and confirm your age again.":e==="resource-exhausted"||e==="auth/too-many-requests"?"The catalog is busy. Please try again in a few minutes.":"We couldn't load the catalog. Check your connection and try again."}mn();mn();var _t="Black / XBlack / Smug Pod Formula",EA=["Black Pod Formula","XBlack Pod Formula","Smug Pod Formula"],N3=new Set(EA.flatMap(t=>[Ot(t),Ot(t).replace(" pod formula","")]).concat(["x black","x black pod formula","black / xblack / smug",Ot(_t)]));function Fn(t,e){return e==="Pods"&&N3.has(Ot(t).replace(/^x-black\b/,"xblack"))}function em(t){return Fn(t.brand,t.category)?_t:t.brand}function Hs(t){let e=[...new Set(t.map(r=>r.unitPrice))],a=e.length===1?e[0]:null,n=a!=null?Mt(a):e.length>1?"Mixed prices":"No price set";return{common:a,label:n}}var M3=[["Blueberry","Blue Freeze"],["Yakult","Bacteria Monster"],["Matcha","Green Tokyo"],["Strawberry","Very Baguio","Strawberry Ice"],["Kool Aid","Rainbow Punch","Kool-Aid"],["Mango"],["Melon Ice Cream"],["Sea Salt Lemon"],["Pineapple Strawberry"],["Grapes","Trouble Purple","Grapes Ice"],["Watermelon","Red Pulp"],["Mixed Berries","Very More"],["Strawberry Banana","Very Money"],["Black Currant","Blackcurrant"],["Mint","Frest Menthol","Fresh Menthol"],["Banana"],["Bubblegum","Bubble Gum"],["Honey Peach"],["Lychee"]],O3=new Map(M3.flatMap(t=>t.map(e=>[Ot(e),t])));function Dl(t){if(!Fn(t.brand,t.category))return null;let e=Ot(t.variant),a=Ot(t.name),n=O3.get(e||a);return n||[t.variant||t.name]}function Pl(t){let e=Dl(t);return e?"menthol-"+encodeURIComponent(Ot(e[0])):null}function AA(t){return Fn(t.brand,t.category)?EA.join(" ")+" X-Black X Black Mentholated "+(Dl(t)??[]).join(" "):""}function kA(t){let e=Dl(t);return e?(Ot(t.brand).startsWith("black")?"XBlack X-Black X Black":"")+" Mentholated "+e.join(" "):""}function RA(t){let e=new Map;for(let a of t){if(a.pending)continue;let n=Pl(a)??a.id,r=e.get(n)??[];r.push(a),e.set(n,r)}return Array.from(e,([a,n])=>{let r=n[0],i=Dl(r),{stock:s,minimum:l,...u}=r;if(!i)return u;let c=n.reduce((k,T)=>k+T.stock,0),f=Array.from(new Set(n.flatMap(k=>[k.name,k.variant]).filter(k=>k&&Ot(k)!==Ot(i[0])))),p=n.filter(k=>k.stock>0),m=(p.length?p:n).flatMap(k=>k.price!=null?[k.price]:[]),g=Math.max(...n.map(k=>k.minimum)),A=n.find(k=>k.linePhoto)?.linePhoto??"";return{...u,id:a,category:"Pods",brand:_t,name:i[0],variant:f.join(" \xB7 "),price:m.length?Math.min(...m):void 0,highPrice:m.length?Math.max(...m):void 0,linePhoto:A,photo:n.find(k=>k.photo&&k.stock>0)?.photo??n.find(k=>k.photo)?.photo??"",updated:Math.max(...n.map(k=>k.updated)),pending:n.some(k=>k.pending),sources:n.map(k=>k.id),status:Rl(c,g)}})}Mi();var _r=class extends Error{},DA=()=>crypto.randomUUID();function Ce(t,e="Review the fields before saving."){if(!t)throw new _r(e)}function ma(t,e=0,a=999999){return Ce(Number.isSafeInteger(t)&&t>=e&&t<=a),t}function Gs(t,e=0){return ma(t,e,99999999)}function Jt(t,e=160,a=0){return Ce(typeof t=="string"&&t.trim().length>=a&&t.trim().length<=e),t.trim()}function am(t){Ce(/^\d{4}-\d{2}-\d{2}$/.test(t)&&t>="2000-01-01"&&t<=nn()&&Number.isFinite(Date.parse(t))&&new Date(t).toISOString().slice(0,10)===t,"Check the sale date in Philippine time.")}function Nl(t){return typeof t=="string"&&/^[A-Za-z0-9:._-]{1,220}$/.test(t)&&!t.startsWith(".")}function NA(t){Ce(typeof t=="string"&&/^data:image\/(webp|jpeg);base64,[a-zA-Z0-9+/]+=*$/.test(t)&&t.length<=85e4,"Choose a smaller WebP or JPEG photo.")}var O1=t=>JSON.parse(JSON.stringify(t)),Ml=t=>({stock:dn(t,"dispoPrivate","stock"),catalog:dn(t,"dispoCatalog","current"),event:e=>dn(t,"dispoEvents",e),photo:e=>dn(t,"dispoPhotos",e),receipt:e=>dn(t,"dispoReceipts",e)}),MA=t=>Ot(em(t)),V1=(t,e)=>e.lines.find(a=>a.brand===MA(t))?.photo||"";function B3(t){let e=RA(t.rows.filter(n=>n.visible&&!n.pending).map(n=>{let{id:r,name:i,brand:s,variant:l,art:u,category:c,stock:f,minimum:p,updated:m,photo:g}=n;return{id:r,name:i,brand:s,variant:l,art:u,category:c,stock:f,minimum:p,updated:m,photo:g,linePhoto:V1(n,t),price:n.unitPrice??void 0,status:Rl(f,p),pending:!1}})),a=[...new Set(e.flatMap(n=>[n.photo,n.linePhoto]).filter(Boolean))];return O1({items:e,photoKeys:a})}function OA(t,e,a){for(let i of a.rows)i.status=Rl(i.stock,i.minimum),i.price=i.unitPrice??void 0;let n=Ml(e),r=B3(a);for(let i of[a,r])Ce(new TextEncoder().encode(JSON.stringify(i)).length<78e4,"Inventory has reached its size limit. Contact the site owner.");t.set(n.stock,O1(a)),t.set(n.catalog,r)}function B1(t){Ce(t?.format==="dispo-bar-10"&&Array.isArray(t.stock?.rows)&&Array.isArray(t.photos)&&Array.isArray(t.events)&&Array.isArray(t.stock.lines),"Select a Dispo Bar private backup."),Ce(t.stock.rows.length>0&&t.events.length+t.photos.length<440,"Invalid backup size.");let e=new Set,a=new Set,n=new Set;for(let r of t.photos)Ce(Nl(r.id)&&!a.has(r.id)),a.add(r.id),NA(r.data);for(let r of t.stock.rows)Ce(Nl(r.id)&&!e.has(r.id)&&qs.includes(r.category)&&typeof r.visible=="boolean"&&typeof r.pending=="boolean"&&(!r.photo||a.has(r.photo))),e.add(r.id),Jt(r.brand,70,1),Jt(r.name,80,1),Jt(r.variant,100),Jt(r.version,150,1),ma(r.stock),ma(r.minimum),r.cost!==null&&Gs(r.cost),r.unitPrice!==null&&ma(r.unitPrice);for(let r of t.stock.lines)Jt(r.brand,150,1),Ce(a.has(r.photo));for(let r of t.events){if(Ce(Nl(r.id)&&!n.has(r.id)&&(r.sale||r.expense||r.move)),n.add(r.id),r.sale){let i=r.sale;Ce(i.id===r.id&&e.has(i.product)&&Nl(i.receipt)&&pn.includes(i.tender)),Gs(i.price,1),ma(i.quantity,1),am(i.day)}r.expense&&(Ce(r.expense.id===r.id),Gs(r.expense.amount,1),am(r.expense.day))}return t}async function VA(t,e){B1(e);let a=Ml(t);await D1(t,async n=>{Ce(!(await n.get(a.stock)).exists(),"This project already has inventory. Import stopped to protect current data."),OA(n,t,e.stock);for(let r of e.photos)n.set(a.photo(r.id),{data:r.data});for(let r of e.events)n.set(a.event(r.id),r);for(let r of new Set(e.events.flatMap(i=>i.sale?[i.sale.receipt]:[])))n.set(a.receipt(r),{ids:e.events.filter(i=>i.sale?.receipt===r).map(i=>i.id)})})}async function U1(t,e,a){await yA(dn(t,"dispoAge",e),{adult:a,at:IA()})}function PA(t){return[t.brand,t.name,t.variant,t.category].map(Ot).join(`
`)}async function BA(t,e){let a=e,n=Ml(t),r=Date.now(),i=DA(),s="This entry changed. Check the latest stock before retrying.",l=a.kind==="costs"&&a.fillMissing?(await gA(Kp(t,"dispoEvents"))).docs.filter(u=>{let c=u.data().sale;return c&&!c.voided&&c.cost===null&&a.targets.some(f=>c.product===f.id)}):[];return Ce(l.length<=400,"Set costs for fewer products at a time."),D1(t,async u=>{let c=(await u.get(n.stock)).data();Ce(c,"Import the private backup first.");let f=c.rows;function p(T,b){let v=f.find(S=>S.id===T);return Ce(v&&(!b||v.version===b),s),v}let m=T=>{T.updated=r,T.version=i},g=T=>u.set(n.event(T.id),O1(T)),A=(T,b,v,S="",L=i)=>({id:L,product:T.id,label:an(T),action:b,delta:v,balance:T.stock,note:S,stamp:r});function k(T,b){return b&&(NA(b),u.set(n.photo(i),{data:b})),T&&u.delete(n.photo(T)),b?i:""}switch(a.kind){case"sale":{am(a.day),Ce(pn.includes(a.tender)&&Nl(a.receipt)),Jt(a.note),Ce(a.lines.length>0&&a.lines.length<=40&&new Set(a.lines.map(v=>v.id)).size===a.lines.length,"Check each item and quantity.");let T=await u.get(n.receipt(a.receipt));if(T.exists()){let v=T.data().ids,S=await Promise.all(v.map(M=>u.get(n.event(M)))),L=v.length===a.lines.length&&a.lines.every(M=>S.some(z=>{let x=z.data()?.sale;return x&&!x.voided&&x.product===M.id&&x.quantity===M.quantity&&x.price===M.price&&x.tender===a.tender&&x.day===a.day&&x.note===a.note.trim()}));Ce(L,"This receipt was already used or reversed. Check Reports.");return}let b=[];for(let v of a.lines){let S=p(v.id,Jt(v.version,150,1));ma(v.quantity,1),Gs(v.price,1),Ce(!S.pending&&S.stock>=v.quantity,"Not enough stock. Check the latest count.");let L=a.receipt+":"+v.id;b.push(L),S.stock-=v.quantity,m(S);let M=A(S,"Sale",-v.quantity,Jt(a.note),L);g({id:L,move:M,sale:{id:L,receipt:a.receipt,product:S.id,label:M.label,quantity:v.quantity,price:v.price,cost:S.cost,day:a.day,tender:a.tender,note:M.note,stamp:r,revision:i,voided:null}})}u.set(n.receipt(a.receipt),{ids:b});break}case"expense":{am(a.day),Gs(a.amount,1),Jt(a.label,160,1),Ce(pn.includes(a.tender)&&Nl(a.id));let T=await u.get(n.event(a.id));if(T.exists()){let b=T.data().expense;Ce(b&&!b.voided&&b.amount===a.amount&&b.label===a.label&&b.day===a.day&&b.tender===a.tender,s);return}g({id:a.id,expense:{id:a.id,label:a.label,amount:a.amount,tender:a.tender,day:a.day,stamp:r,voided:null}});return}case"voidExpense":{let T=(await u.get(n.event(a.id))).data();Ce(T?.expense&&!T.expense.voided,s),T.expense.voided=r,g(T);return}case"undo":case"saleInfo":{let T=(await u.get(n.event(a.id))).data(),b=T?.sale;if(Ce(b&&!b.voided&&b.revision===a.revision,s),b.revision=i,a.kind==="saleInfo"){a.cost!==null&&Gs(a.cost),Ce(pn.includes(a.tender)),b.cost=a.cost,b.tender=a.tender,g(T);return}let v=p(b.product);v.stock=ma(v.stock+b.quantity),m(v),b.voided=r,g(T),g({id:i,move:A(v,"Sale reversed",b.quantity,"Returned to stock")});break}case"costs":case"podPrice":{let T=a.kind==="podPrice",b=T?a.previous:a.targets;Ce(b.length>0&&new Set(b.map(M=>M.id)).size===b.length,s);let v=b.map(M=>p(M.id,Jt(M.version,150,1))),S=_t,L="";if(T){Ce(v.length===f.filter(M=>Fn(M.brand,M.category)).length&&v.every(M=>Fn(M.brand,M.category)),s),ma(a.unitPrice,1),L=Hs(v).label+" to "+Mt(a.unitPrice)+" each \xB7 "+v.length+" entries";for(let M of v)M.unitPrice=a.unitPrice,m(M)}else{Gs(a.cost);let M=await Promise.all(l.map(z=>u.get(z.ref)));for(let z of M){let x=z.data();x?.sale&&x.sale.cost===null&&!x.sale.voided&&v.some(y=>y.id===x.sale.product)&&(x.sale.cost=a.cost,x.sale.revision=i,g(x))}S=v.length===1?an(v[0]):v.length+" inventory entries",L=We(a.cost)+" per unit"+(a.fillMissing?" \xB7 Included uncosted sales":"");for(let z of v)z.cost=a.cost,z.version=i}g({id:i,move:{id:i,product:T?"pod-group":"unit-costs",label:S,action:T?"Group price":"Cost updated",balance:v.reduce((M,z)=>M+z.stock,0),delta:0,note:L,stamp:r}});break}case"line":{let T=Ot(a.brand);Ce(f.some(S=>MA(S)===T),s);let b=c.lines.find(S=>S.brand===T)?.photo||"";Ce(b===a.previous,s);let v=k(b,a.photo);c.lines=c.lines.filter(S=>S.brand!==T),v&&c.lines.push({brand:T,photo:v});break}case"move":case"count":{let T=p(a.id,Jt(a.version,150,1)),b=T.stock;a.kind==="count"?(T.stock=ma(a.quantity),T.pending=!1):(Ce(a.direction==="in"||a.direction==="out"),ma(a.quantity,1),T.stock=ma(b+(a.direction==="in"?1:-1)*a.quantity)),m(T),g({id:i,move:A(T,a.kind==="count"?"Stock count":"Stock "+a.direction,T.stock-b,Jt(a.note))});break}case"edit":case"add":{let T=a.kind==="edit"?p(a.id,Jt(a.version,150,1)):null;Ce(qs.includes(a.category)&&typeof a.visible=="boolean"),ma(a.minimum);let b=Jt(a.brand,36,1),v=Jt(a.name,60,1),S=Jt(a.variant,55),L=a.category,M=Fn(b,L),z=M&&a.kind==="add"&&a.unitPrice==null?Hs(f.filter(E=>Fn(E.brand,E.category))).common??300:a.unitPrice;z!==null&&ma(z,M?1:0),M&&Ce(z!==null,"Enter a group price.");let x=T?.id??DA(),y=a.kind==="add"?ma(a.stock):T.stock,w={...T,id:x,brand:b,name:v,category:L,variant:S,art:a.art,stock:y,unitPrice:z,visible:a.visible,updated:r,status:Rl(y,a.minimum),minimum:a.minimum,version:i,pending:T?.pending??!1,cost:T?.cost??null,photo:T?.photo||"",linePhoto:""};Ce(!f.some(E=>E.id!==x&&PA(E)===PA(w)),"This product already exists. Adjust its stock instead."),a.photo!==null&&(w.photo=k(w.photo,a.photo));let C=T&&T.unitPrice!==w.unitPrice?"Price changed from "+(T.unitPrice==null?"unset":Mt(T.unitPrice))+" to "+(w.unitPrice==null?"unset":Mt(w.unitPrice)):"";T?Object.assign(T,w):f.unshift(w),g({id:i,move:A(w,T?"Edited":"Opening stock",T?0:y,C)});break}default:throw new _r("Unknown operation.")}OA(u,t,c)})}async function UA(t,e){let a=Ml(t),n=await Wc(a.receipt(e.receipt));return n.exists()?(await Promise.all(n.data().ids.map(i=>Wc(a.event(i))))).map(i=>i.data()?.sale):[]}function FA(t,e,a,n,r){let i=Ml(t),s=new Map,l=!1,u=0,c=!1,f=!e,p,m,g=[],A=!1,k=!1;async function T(){if(l||!c||!f)return;let S=++u,L=e?p?.rows:m;if(!L){a(null);return}let M=x=>e?V1(x,p):x.linePhoto,z=new Set(L.flatMap(x=>[x.photo,M(x)]).filter(Boolean));try{if(await Promise.all([...z].map(async w=>{if(s.has(w))return;let C=await Wc(i.photo(w));C.exists()&&s.set(w,C.data().data)})),l||u!==S)return;for(let w of s.keys())z.has(w)||s.delete(w);let x=L.map(w=>({...w,photo:s.get(w.photo)||"",linePhoto:s.get(M(w))||"",linePhotoKey:M(w)}));if(!e){a({sample:!1,items:x});return}let y=(w,C)=>C.stamp-w.stamp;a({items:x,sample:!1,now:Date.now(),history:g.flatMap(w=>w.move?[w.move]:[]).sort(y).slice(0,200),sales:g.flatMap(w=>w.sale?[w.sale]:[]).sort(y),expenses:g.flatMap(w=>w.expense?[w.expense]:[]).sort(y)})}catch(x){!l&&u===S&&n(x)}}let b=Rs(e?i.stock:i.catalog,{includeMetadataChanges:!0},S=>{A=S.metadata.fromCache,r(A||k),!(S.metadata.hasPendingWrites||A)&&(c=!0,e?p=S.data():m=S.data()?.items,T())},n),v=e?Rs(Kp(t,"dispoEvents"),{includeMetadataChanges:!0},S=>{k=S.metadata.fromCache,r(A||k),!(S.metadata.hasPendingWrites||k)&&(f=!0,g=S.docs.map(L=>L.data()),T())},n):null;return()=>{l=!0,s.clear(),b(),v?.()}}var Cr=De(sa(),1);var J=De(Gt(),1);function wd(){return(0,J.jsxs)("a",{className:"brand",href:"./","aria-label":"Dispo Bar catalog",children:[(0,J.jsx)("span",{className:"monogram","aria-hidden":"true"}),(0,J.jsxs)("span",{children:["Dispo ",(0,J.jsx)("span",{children:"Bar"})]})]})}function rm({active:t,guide:e,saved:a=0,navigate:n}){let[r,i]=(0,Cr.useState)(!1);function s(l,u){!n||l.ctrlKey||l.metaKey||l.shiftKey||(l.preventDefault(),n(u))}return(0,J.jsxs)("header",{className:"top",children:[(0,J.jsxs)("div",{className:"wrap bar",children:[(0,J.jsx)(wd,{}),(0,J.jsxs)("nav",{"aria-label":"Main",children:[(0,J.jsxs)("a",{href:"./",className:t==="shop"?"current":"",onClick:l=>s(l,!1),children:[(0,J.jsx)(dd,{size:18}),"Catalog"]}),(0,J.jsxs)("a",{href:"./#saved",className:t==="saved"?"current":"",onClick:l=>s(l,!0),children:[(0,J.jsx)(fn,{size:18}),"Saved",a>0&&(0,J.jsx)("b",{children:a})]}),e&&(0,J.jsxs)("button",{className:"guideLink",onClick:e,"aria-haspopup":"dialog",children:[(0,J.jsx)(ed,{size:18}),"How to buy"]})]}),(0,J.jsxs)("div",{className:"barRight",children:[t==="admin"&&(0,J.jsx)("button",{className:"icon signOut",onClick:()=>{Zp()},title:"Sign out","aria-label":"Sign out",children:(0,J.jsx)(Ps,{size:18})}),(0,J.jsx)("button",{"aria-label":"18 and over. View health notice",className:"age",onClick:()=>i(!0),children:"18+"})]})]}),r&&(0,J.jsx)(Ma,{title:"Adults only",onClose:()=>i(!1),children:(0,J.jsxs)("div",{className:"noticeText",children:[(0,J.jsx)(md,{size:32}),(0,J.jsx)("h2",{children:"For ages 18 and over"}),(0,J.jsx)("p",{children:Sd}),(0,J.jsx)("p",{children:"Stock information only. This site does not take orders or payments."}),(0,J.jsx)("button",{className:"button primary",onClick:()=>i(!1),children:"Close"})]})})]})}var Sd="Government Warning: This product is harmful and contains nicotine which is a highly addictive substance. This is for use only by adults and is not recommended for use by nonsmokers.",F1="The sale or distribution of Vaporized Nicotine and Non-Nicotine Products to or by persons below eighteen (18) years of age is illegal. These products are harmful and contain nicotine which is a highly addictive substance. It is not recommended for use by nonsmokers.";function GA(){return(0,J.jsxs)("footer",{className:"wrap",children:[(0,J.jsx)("span",{className:"age",children:"18+"}),(0,J.jsx)("p",{children:F1})]})}function Ma({title:t,onClose:e,children:a,wide:n=!1,busy:r=!1}){let i=(0,Cr.useRef)(null);return(0,Cr.useEffect)(()=>{let s=i.current,l=document.body.style.overflow;return s.showModal(),document.body.style.overflow="hidden",()=>{s.close(),document.body.style.overflow=l}},[]),(0,J.jsx)("dialog",{className:n?"wide":"",ref:i,"aria-label":t,onCancel:s=>{s.preventDefault(),r||e()},onClick:s=>{s.target===i.current&&!r&&e()},children:(0,J.jsxs)("div",{className:"inner",children:[(0,J.jsx)("button",{type:"button","aria-label":"Close",className:"icon close",disabled:r,onClick:e,children:(0,J.jsx)(Un,{size:21})}),a]})})}function Oi({art:t,photo:e,small:a=!1}){let[n,r]=(0,Cr.useState)("");return(0,J.jsx)("div",{className:"art "+(a?"small":""),children:e&&n!==e?(0,J.jsx)("img",{alt:"",src:e,onError:()=>r(e)}):t<0?(0,J.jsx)(Vs,{strokeWidth:1.15,className:"artPlaceholder"}):(0,J.jsx)("span",{className:"thumb",style:{backgroundPosition:t%4*100/3+"% "+(t>=4?100:0)+"%"}})})}function _d({value:t}){return(0,J.jsxs)("span",{className:"status "+(t==="In stock"?"green":t==="Low stock"?"amber":"red"),children:[(0,J.jsx)("i",{}),t]})}function im({q:t,set:e,placeholder:a,hero:n=!1}){let r=(0,Cr.useRef)(null);return(0,Cr.useEffect)(()=>{function i(s){s.key==="/"&&!s.metaKey&&!s.ctrlKey&&!s.altKey&&!document.querySelector("dialog[open]")&&!(s.target instanceof HTMLInputElement||s.target instanceof HTMLTextAreaElement||s.target instanceof HTMLSelectElement)&&(s.preventDefault(),r.current?.focus())}return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},[]),(0,J.jsxs)("div",{className:"search "+(n?"heroSearch":""),children:[(0,J.jsx)(Di,{size:n?22:19}),(0,J.jsx)("input",{type:"search",value:t,autoComplete:"off",ref:r,"aria-label":a,placeholder:a,onChange:i=>e(i.target.value)}),t?(0,J.jsx)("button",{className:"icon",onClick:()=>{e(""),r.current?.focus()},"aria-label":"Clear search",children:(0,J.jsx)(Un,{size:18})}):n?(0,J.jsx)("kbd",{children:"/"}):null]})}function $t({children:t,...e}){return(0,J.jsxs)("div",{className:"select",children:[(0,J.jsx)("select",{...e,children:t}),(0,J.jsx)(wr,{size:17})]})}function Lr({title:t,info:e,action:a,run:n,saved:r=!1}){return(0,J.jsxs)("div",{className:"empty",children:[r?(0,J.jsx)(fn,{}):(0,J.jsx)(Di,{}),(0,J.jsx)("h2",{children:t}),(0,J.jsx)("p",{children:e}),(0,J.jsx)("button",{className:"button",onClick:n,children:a})]})}var Ct=De(sa(),1);mn();var rt=De(sa(),1);mn();function q1(t,e){let a=e.filter(n=>n.receipt===t.receipt);return a.length?a.length===t.lines.length&&t.lines.every(n=>a.some(r=>r.voided==null&&r.product===n.id&&r.quantity===n.quantity&&r.price===n.price&&r.day===t.day&&r.tender===t.tender&&r.note===t.note.trim()))?"saved":"conflict":"missing"}async function jA(t,e){let a=t?.kind==="sale"?t:null;try{return navigator.onLine?(await BA(tn,t),{ok:!0}):{ok:!1,error:"You are offline. Reconnect before saving."}}catch(n){if(n instanceof _r)return{ok:!1,error:n.message};if(a){e("Checking receipt\u2026");try{let r=q1(a,await UA(tn,a));if(r==="saved")return{ok:!0};if(r==="conflict")return{ok:!1,error:"This receipt was already used. Review Sales before retrying."}}catch{}}return{ok:!1,error:Sr(n)+(a?" Retry this receipt only.":""),reconnect:n.code==="permission-denied"}}}var z1=t=>"db:sale:v1:"+t;function sm(t,e){try{return e?sessionStorage.setItem(z1(t),JSON.stringify({at:Date.now(),sale:e})):sessionStorage.removeItem(z1(t)),!0}catch{return!1}}function KA(t){try{let{at:e,sale:a}=JSON.parse(sessionStorage.getItem(z1(t))||"{}");if(Number.isFinite(e)&&Math.abs(Date.now()-e)<864e5&&a?.kind==="sale"&&typeof a.receipt=="string"&&/^[a-f0-9-]{36}$/i.test(a.receipt)&&typeof a.note=="string"&&typeof a.day=="string"&&pn.includes(a.tender)&&Array.isArray(a.lines)&&a.lines.length>0&&a.lines.length<=40&&a.lines.every(n=>typeof n.id=="string"&&Number.isInteger(n.quantity)&&Number.isInteger(n.price)))return a}catch{}return sm(t,null),null}mn();var B=De(Gt(),1);function Ol({done:t}){let[e,a]=(0,rt.useState)(!1),[n,r]=(0,rt.useState)(""),[i,s]=(0,rt.useState)(""),[l,u]=(0,rt.useState)(!1),c=(0,rt.useRef)(!1);async function f(p,m){if(!c.current){c.current=!0,a(!0),r(""),u(!1),s("Saving\u2026");try{let g=await jA(p,s);g.ok?t(m):(r(g.error),u(!!g.reconnect))}catch{r("Connection interrupted. Check Reports or Inventory before retrying.")}finally{a(!1),c.current=!1}}}return{save:f,busy:e,error:n,fail:r,phase:i,reconnect:l}}async function WA(t){if(!t.type.startsWith("image/")||t.size>2e7)throw Error("Choose an image smaller than 20 MB.");let e=URL.createObjectURL(t);try{let a=new Image;a.src=e,await a.decode();let n=Math.min(1,1200/Math.max(a.naturalWidth,a.naturalHeight)),r=document.createElement("canvas");r.width=Math.max(1,Math.round(a.naturalWidth*n)),r.height=Math.max(1,Math.round(a.naturalHeight*n)),r.getContext("2d").drawImage(a,0,0,r.width,r.height);let i=r.toDataURL("image/webp",.88);if(i.startsWith("data:image/webp;")||(i=r.toDataURL("image/jpeg",.85)),i.length>85e4&&(i=r.toDataURL("image/jpeg",.68)),i.length>85e4)throw Error();return i}catch{throw Error("Unable to read this photo. Try a smaller JPG, PNG, or WebP.")}finally{URL.revokeObjectURL(e)}}function XA(t){let{items:e,close:a}=t,{save:n,busy:r,error:i}=Ol(t),{common:s,label:l}=Hs(e),[u,c]=(0,rt.useState)(s==null?"":String(s)),f=Number(u),p=Number.isInteger(f)&&f>=1&&f<=999999,m=e.filter(A=>A.unitPrice!==f).length;function g(A){if(A.preventDefault(),!p||!m||r)return;let k=e.map(({id:T,version:b})=>({id:T,version:b}));n({kind:"podPrice",previous:k,unitPrice:f},"Group price updated \xB7 "+Mt(f)+" each")}return(0,B.jsx)(Ma,{title:"Edit group price",onClose:a,busy:r,children:(0,B.jsxs)("form",{className:"form",onSubmit:g,children:[(0,B.jsx)("h2",{children:"Edit group price"}),(0,B.jsxs)("div",{className:"priceSummary",children:[(0,B.jsx)("strong",{children:_t}),(0,B.jsxs)("span",{children:["Current price ",(0,B.jsxs)("b",{children:[l,s!==null?" each":""]})]})]}),(0,B.jsxs)("div",{children:[(0,B.jsx)("label",{htmlFor:"podPrice",children:"New price per unit (\u20B1)"}),(0,B.jsxs)("div",{className:"quantity",children:[(0,B.jsxs)("button",{type:"button",className:"button",disabled:r||!p||f<=10,"aria-label":"Lower price by 10 pesos",onClick:()=>c(String(f-10)),children:[(0,B.jsx)(Ns,{size:16}),"10"]}),(0,B.jsx)("input",{type:"number",id:"podPrice",inputMode:"numeric",min:1,step:1,max:999999,required:!0,disabled:r,value:u,placeholder:"Enter price",onFocus:A=>A.currentTarget.select(),onChange:A=>c(A.target.value)}),(0,B.jsxs)("button",{type:"button",className:"button",disabled:r||!p||f>999989,"aria-label":"Raise price by 10 pesos",onClick:()=>c(String(f+10)),children:[(0,B.jsx)(hn,{size:16}),"10"]})]})]}),(0,B.jsxs)("p",{className:"smallNote","aria-live":"polite",children:[p&&m>0?"Set all "+e.length+" entries to "+Mt(f)+" each.":"One price applies to all "+e.length+" entries."," Stock counts and previous sales stay the same."]}),u!==""&&!p&&(0,B.jsx)("p",{className:"error",role:"alert",children:"Enter a whole amount from \u20B11 to \u20B1999,999."}),i&&(0,B.jsx)("div",{role:"alert",className:"error",children:i}),(0,B.jsxs)("div",{className:"actions",children:[(0,B.jsx)("button",{type:"button",className:"button",disabled:r,onClick:a,children:"Cancel"}),(0,B.jsxs)("button",{className:"button primary",type:"submit",disabled:r||!p||!m,children:[(0,B.jsx)(en,{size:17}),r?"Saving\u2026":"Save price"]})]})]})})}function QA(t){let{item:e,close:a,sample:n}=t,{save:r,busy:i,error:s,fail:l}=Ol(t),[u,c]=(0,rt.useState)(e?.category??"Devices"),[f,p]=(0,rt.useState)(e?.brand??""),m=Fn(f,u),[g,A]=(0,rt.useState)(null),k=e?e.unitPrice:m?t.podPrice??300:null,[T,b]=(0,rt.useState)(e?.art??N1[u]),[v,S]=(0,rt.useState)(null),[L,M]=(0,rt.useState)(e?.visible??!0),[z,x]=(0,rt.useState)(!1),y=(0,rt.useRef)(null),w=e?"Edit product":"Add product",C=v??e?.photo;async function E(_){if(_){l(""),x(!0);try{S(await WA(_))}catch(re){l(re.message)}finally{x(!1),y.current&&(y.current.value="")}}}function R(_){_.preventDefault();let re=new FormData(_.currentTarget),ae=String(re.get("brand")).trim(),Me=String(re.get("name")).trim(),xe=String(re.get("variant")).trim();if(!ae||!Me){l("Enter a brand and product name.");return}let Le=e?{kind:"edit",id:e.id,version:e.version}:{kind:"add",stock:Number(re.get("stock"))},we=re.get("price");r({...Le,unitPrice:we===""?null:Number(we),brand:ae,name:Me,category:u,variant:xe,minimum:Number(re.get("minimum")),visible:L,art:T,photo:v},e?"Product updated":"Product added")}return(0,B.jsx)(Ma,{title:w,wide:!0,onClose:a,busy:i,children:(0,B.jsxs)("form",{className:"form",onSubmit:R,children:[(0,B.jsx)("h2",{children:w}),n&&(0,B.jsx)("p",{className:"smallNote",children:e?"Editing a sample. Changes stay separate from real products.":"Your first product replaces the sample catalog."}),(0,B.jsxs)("div",{className:"imageField",children:[(0,B.jsx)(Oi,{small:!0,art:T,photo:C}),(0,B.jsxs)("div",{children:[(0,B.jsx)("input",{type:"file",accept:"image/png,image/jpeg,image/webp,image/heic,image/heif",hidden:!0,ref:y,onChange:_=>E(_.target.files?.[0])}),(0,B.jsxs)("button",{type:"button",className:"button",disabled:z||i,onClick:()=>y.current?.click(),children:[(0,B.jsx)(Al,{size:18}),z?"Reading photo\u2026":C?"Change photo":"Upload photo"]}),C?(0,B.jsxs)("button",{type:"button",className:"link remove",disabled:z||i,onClick:()=>S(""),children:[(0,B.jsx)(Un,{size:16}),"Remove"]}):(0,B.jsx)("div",{className:"help",children:"Optional. A line photo can cover all flavors."})]})]}),(0,B.jsxs)("div",{className:"pair",children:[(0,B.jsxs)("label",{children:["Brand",(0,B.jsx)("input",{name:"brand",required:!0,value:f,onChange:_=>p(_.target.value),placeholder:"Brand name",maxLength:36})]}),(0,B.jsxs)("label",{children:["Product name",(0,B.jsx)("input",{name:"name",required:!0,defaultValue:e?.name,placeholder:"Model or name",maxLength:60})]})]}),(0,B.jsxs)("div",{className:"pair",children:[(0,B.jsxs)("label",{children:["Category",(0,B.jsx)($t,{value:u,onChange:_=>{let re=_.target.value;c(re),b(N1[re])},children:qs.map(_=>(0,B.jsx)("option",{children:_},_))})]}),(0,B.jsxs)("label",{children:["Flavor or variant",(0,B.jsx)("input",{name:"variant",defaultValue:e?.variant,placeholder:"Optional",maxLength:55})]})]}),(0,B.jsxs)("div",{className:"pair",children:[(0,B.jsxs)("label",{children:[e?"Current stock":"Starting stock",(0,B.jsx)("input",{type:"number",name:"stock",min:"0",max:"999999",required:!0,defaultValue:e?.stock??0,inputMode:"numeric",disabled:!!e})]}),(0,B.jsxs)("label",{children:["Low-stock limit",(0,B.jsx)("input",{type:"number",name:"minimum",min:"0",max:"999999",required:!0,defaultValue:e?.minimum??3,inputMode:"numeric"})]})]}),(0,B.jsx)("div",{className:"help",children:"Low stock appears at or below this limit. Zero always shows as out of stock."}),(0,B.jsxs)("label",{children:["Catalog price per unit (\u20B1)",(0,B.jsx)("input",{type:"number",name:"price",min:m?1:0,max:"999999",required:m,inputMode:"numeric",value:g??k??"",onChange:_=>A(_.target.value),placeholder:m?"Enter price":"Optional"})]}),m&&(0,B.jsx)("p",{className:"help",children:"This price applies to one entry. Use Edit group price to change all three labels together."}),(0,B.jsxs)("button",{type:"button",className:"switchWrap vis",role:"switch","aria-checked":L,onClick:()=>M(!L),children:[L?(0,B.jsx)(ld,{size:18}):(0,B.jsx)(Ds,{size:18}),"Visible in catalog",(0,B.jsx)("span",{className:"switch"})]}),s&&(0,B.jsx)("div",{role:"alert",className:"error",children:s}),(0,B.jsxs)("div",{className:"actions",children:[(0,B.jsx)("button",{type:"button",className:"button",disabled:i,onClick:a,children:"Cancel"}),(0,B.jsxs)("button",{type:"submit",className:"button primary",disabled:i||z,children:[(0,B.jsx)(en,{size:17}),i?"Saving\u2026":e?"Save changes":"Add product"]})]})]})})}function YA(t){let{item:e,close:a,sample:n}=t,{save:r,busy:i,error:s}=Ol(t),[l,u]=(0,rt.useState)(e.pending?"count":"in"),c=l==="count",[f,p]=(0,rt.useState)(e.pending?"":"1");function m(b){u(b),p(b==="count"?"":"1")}let g=Number(f),A=c?g:e.stock+(l==="in"?g:-g),k=f!==""&&g>=(c?0:1)&&Number.isInteger(g)&&A>=0&&A<=999999;function T(b){if(b.preventDefault(),!k)return;let v=new FormData(b.currentTarget).get("note");r({kind:c?"count":"move",direction:l,quantity:g,note:v,id:e.id,version:e.version},e.name+" \xB7 "+A.toLocaleString()+" in stock")}return(0,B.jsx)(Ma,{title:"Adjust stock",onClose:a,busy:i,children:(0,B.jsxs)("form",{className:"form",onSubmit:T,children:[(0,B.jsx)("h2",{children:"Adjust stock"}),(0,B.jsxs)("div",{className:"summary",children:[(0,B.jsx)(Oi,{art:e.art,photo:e.photo||e.linePhoto,small:!0}),(0,B.jsxs)("div",{children:[an(e),n&&(0,B.jsx)("div",{className:"help",children:"Sample product"})]})]}),(0,B.jsxs)("div",{className:"seg",children:[(0,B.jsxs)("button",{type:"button","aria-pressed":l==="in",onClick:()=>m("in"),children:[(0,B.jsx)(hn,{size:16}),"Stock in"]}),(0,B.jsxs)("button",{type:"button","aria-pressed":l==="out",onClick:()=>m("out"),children:[(0,B.jsx)(Ns,{size:16}),"Stock out"]}),(0,B.jsx)("button",{type:"button","aria-pressed":c,onClick:()=>m("count"),children:"Count"})]}),c&&(0,B.jsxs)("div",{className:"countNote",children:[e.counted!=null&&(0,B.jsxs)("div",{children:["Dec 20 count ",(0,B.jsx)("b",{children:e.counted})," \xB7 Current stock ",(0,B.jsx)("b",{children:e.stock})]}),(0,B.jsx)("p",{children:"Enter what you physically counted, including zero. This replaces the on-hand quantity and marks it checked."})]}),l==="out"&&(0,B.jsx)("p",{className:"smallNote",children:"Stock out only adjusts the count. Use Record sale for purchases so the payment appears in Reports."}),!c&&e.pending&&(0,B.jsx)("p",{className:"smallNote",children:"This adjustment will keep the item in draft until you confirm a count."}),(0,B.jsxs)("div",{children:[(0,B.jsx)("label",{htmlFor:"qty",children:c?"Actual stock":"Quantity"}),(0,B.jsxs)("div",{className:"quantity",children:[(0,B.jsx)("button",{className:"button",type:"button","aria-label":"Decrease quantity",disabled:g<=(c?0:1),onClick:()=>p(String(Math.max(c?0:1,g-1))),children:(0,B.jsx)(Ns,{size:18})}),(0,B.jsx)("input",{id:"qty",type:"number",required:!0,value:f,inputMode:"numeric",placeholder:c?"Enter count":"1",min:c?0:1,max:999999,onChange:b=>p(b.target.value),onFocus:b=>b.currentTarget.select()}),(0,B.jsx)("button",{className:"button",type:"button","aria-label":"Increase quantity",disabled:g>=999999,onClick:()=>p(String(g+1)),children:(0,B.jsx)(hn,{size:18})})]})]}),(0,B.jsxs)("label",{children:["Note ",(0,B.jsx)("input",{name:"note",maxLength:160,placeholder:"Optional reason or reference"})]}),(0,B.jsxs)("div",{className:"balance","aria-live":"polite",children:[(0,B.jsxs)("span",{children:["On hand ",(0,B.jsx)("b",{children:e.stock.toLocaleString()})]}),(0,B.jsxs)("span",{children:["New stock ",(0,B.jsx)("b",{children:k?A.toLocaleString():"\u2014"})]})]}),f!==""&&!k&&(0,B.jsx)("div",{className:"error",role:"alert",children:A<0?"Stock out cannot exceed "+e.stock+" units.":"Enter a whole quantity that keeps stock between 0 and 999,999."}),s&&(0,B.jsx)("div",{role:"alert",className:"error",children:s}),(0,B.jsxs)("div",{className:"actions",children:[(0,B.jsx)("button",{type:"button",className:"button",disabled:i,onClick:a,children:"Cancel"}),(0,B.jsxs)("button",{className:"button primary",disabled:i||!k,type:"submit",children:[(0,B.jsx)(en,{size:17}),i?"Saving\u2026":c?"Confirm count":"Save stock "+l]})]})]})})}function ZA(t){let e=Pi(t.items.map(v=>({...v,brand:em(v)}))),[a,n]=(0,rt.useState)(e[0][0]),r=e.find(v=>v[0]===a)[1],i=r[0].linePhoto,[s,l]=(0,rt.useState)(null),[u,c]=(0,rt.useState)(!1),{save:f,busy:p,error:m,fail:g}=Ol(t),A=s??i,k=(0,rt.useRef)(null);async function T(v){if(v){c(!0),g("");try{l(await WA(v))}catch(S){g(S.message)}finally{c(!1),k.current&&(k.current.value="")}}}function b(v){if(v.preventDefault(),s===null||u)return;let S=r[0].linePhotoKey??"";f({kind:"line",brand:a,photo:s,previous:S},s?"Line photo updated":"Line photo removed")}return(0,B.jsx)(Ma,{title:"Line photo",busy:p,onClose:t.close,children:(0,B.jsxs)("form",{className:"form",onSubmit:b,children:[(0,B.jsx)("h2",{children:"Line photo"}),(0,B.jsxs)("label",{children:["Product line",(0,B.jsx)($t,{value:a,disabled:p||u,onChange:v=>{n(v.target.value),l(null),g("")},children:e.map(([v,S])=>(0,B.jsxs)("option",{value:v,children:[v," (",S.length,")"]},v))})]}),(0,B.jsxs)("p",{className:"smallNote",children:[a===_t?"This photo covers Black, XBlack and Smug.":"Use one group photo for this line."," Individual product photos stay in place."]}),(0,B.jsx)("input",{type:"file",ref:k,accept:"image/*",hidden:!0,onChange:v=>T(v.target.files?.[0])}),A&&(0,B.jsx)("img",{src:A,alt:a+" line preview",className:"previewPhoto"}),(0,B.jsxs)("button",{type:"button",className:"button",disabled:p||u,onClick:()=>k.current?.click(),children:[(0,B.jsx)(Al,{size:18}),u?"Reading\u2026":A?"Change photo":"Choose photo"]}),A&&(0,B.jsx)("button",{type:"button",className:"link",disabled:p||u,onClick:()=>l(i?"":null),children:"Remove photo"}),s===""&&(0,B.jsx)("p",{className:"smallNote",children:"Save to remove the shared photo for this product line."}),m&&(0,B.jsx)("div",{role:"alert",className:"error",children:m}),(0,B.jsxs)("div",{className:"actions",children:[(0,B.jsx)("button",{type:"button",className:"button",disabled:p,onClick:t.close,children:"Cancel"}),(0,B.jsxs)("button",{className:"button primary",disabled:p||u||s===null,children:[(0,B.jsx)(en,{size:16}),p?"Saving\u2026":s===""?"Remove":"Save photo"]})]})]})})}var rn=De(sa(),1);mn();Mi();var K=De(Gt(),1),z3={sale:"Record sale",expense:"Add expense",costs:"Set unit costs",undo:"Undo sale",saleInfo:"Sale details",voidExpense:"Undo expense"};function H1(){return{brand:"",id:"",qty:"1",amount:""}}function JA(t){let{close:e,panel:a}=t,[n]=(0,rn.useState)(t.data),r=a.kind==="sale"?t.data:n,[i]=(0,rn.useState)(()=>a.kind==="sale"?t.pending:null),[s]=(0,rn.useState)(()=>i?.receipt??crypto.randomUUID()),l=nn(r.now),[u,c]=(0,rn.useState)(i?.day??l),{save:f,busy:p,error:m,fail:g,phase:A,reconnect:k}=Ol({...t,done:j=>t.done(j,u)}),T="sale"in a?a.sale:null,b="expense"in a?a.expense:null,[v,S]=(0,rn.useState)(i?.tender??T?.tender??"Unspecified"),[L,M]=(0,rn.useState)(()=>i?i.lines.map(j=>({brand:r.items.find(ne=>ne.id===j.id)?.brand??"",id:j.id,qty:String(j.quantity),amount:String(j.price/100)})):[H1()]),[z,x]=(0,rn.useState)(i?.note??""),[y,w]=(0,rn.useState)(""),[C,E]=(0,rn.useState)(""),[R,_]=(0,rn.useState)(T?.cost!=null?String(T.cost/100):""),[re,ae]=(0,rn.useState)(!1),Me=z3[a.kind],xe=a.kind==="sale",Le=a.kind==="costs",we=a.kind==="saleInfo",ot=a.kind==="expense",Fe=a.kind==="undo"||a.kind==="voidExpense",Je=r.items.filter(j=>!j.pending&&(j.stock>0||L.some(ne=>ne.id===j.id))),lt=Pi(xe?Je:r.items),W=r.items.filter(j=>j.brand===y&&(!C||j.id===C)),ie=r.sales.filter(j=>!j.voided&&j.cost===null&&W.some(ne=>ne.id===j.product)),Ze=M1(R),$e=L.map(j=>{let ne=Je.find(Vt=>Vt.id===j.id),Be=Number(j.qty),he=M1(j.amount);return{id:j.id,version:ne?.version,price:he,quantity:Be,valid:ne&&Be>0&&Number.isInteger(Be)&&Be<=ne.stock&&he!=null&&he>=1}}),Oa=$e.reduce((j,ne)=>j+(ne.valid?ne.quantity*ne.price:0),0),sn=xe?$e.every(j=>j.valid):ot?z.trim()&&Ze!=null&&Ze>0:Le?W.length&&Ze!=null:we?!R||Ze!=null:!0;function Kt(j,ne){g(""),M(Be=>Be.map((he,Vt)=>Vt===j?{...he,...ne}:he))}function qn(j){if(j.preventDefault(),!(!sn||p))switch(a.kind){case"sale":{let ne={kind:"sale",receipt:s,lines:$e.map(Be=>({id:Be.id,version:Be.version,quantity:Be.quantity,price:Be.price})),day:u,tender:v,note:z.trim()};return t.remember(ne),void f(ne,"Sale recorded \xB7 "+We(Oa))}case"expense":return void f({kind:"expense",day:u,id:s,amount:Ze,tender:v,label:z},"Expense recorded \xB7 "+We(Ze));case"costs":return void f({kind:"costs",targets:W.map(ne=>({id:ne.id,version:ne.version})),cost:Ze,fillMissing:re},"Unit cost saved for "+W.length+" entries");case"saleInfo":return void f({kind:"saleInfo",id:a.sale.id,revision:a.sale.revision,tender:v,cost:Ze},"Sale details updated");case"undo":return void f({kind:"undo",id:a.sale.id,revision:a.sale.revision},"Sale reversed \xB7 "+a.sale.quantity+" returned to stock");case"voidExpense":return void f({kind:"voidExpense",id:a.expense.id},"Expense reversed")}}let Va=lt.map(([j])=>(0,K.jsx)("option",{value:j,children:j},j));return(0,K.jsx)(Ma,{title:Me,onClose:e,busy:p,wide:xe,children:(0,K.jsxs)("form",{className:"form ledgerForm",onSubmit:qn,"aria-busy":p,children:[(0,K.jsx)("h2",{children:Me}),xe&&(0,K.jsxs)(K.Fragment,{children:[i&&(0,K.jsx)("div",{className:"guideNote",children:"Draft restored. Review the latest stock and payment before retrying. This keeps the same receipt."}),L.map((j,ne)=>{let Be=Je.find(he=>he.id===j.id);return(0,K.jsxs)("fieldset",{className:"sellLine",disabled:p,children:[L.length>1&&(0,K.jsxs)("div",{className:"split",children:[(0,K.jsxs)("b",{children:["Item ",ne+1]}),(0,K.jsxs)("button",{className:"link remove",type:"button","aria-label":"Remove item "+(ne+1),onClick:()=>M(L.filter((he,Vt)=>Vt!==ne)),children:[(0,K.jsx)(yd,{size:16}),"Remove"]})]}),(0,K.jsxs)("label",{children:["Product line",(0,K.jsxs)($t,{required:!0,value:j.brand,onChange:he=>Kt(ne,{...H1(),brand:he.target.value}),children:[(0,K.jsx)("option",{value:"",children:"Choose a brand or model"}),Va]})]}),(0,K.jsxs)("label",{children:["Product or flavor",(0,K.jsxs)($t,{value:j.id,disabled:!j.brand,required:!0,onChange:he=>{let Vt=Je.find(gn=>gn.id===he.target.value);Kt(ne,{id:he.target.value,amount:Vt?.unitPrice?.toString()??"",qty:"1"})},children:[(0,K.jsx)("option",{value:"",children:"Select an item"}),Je.filter(he=>he.brand===j.brand).map(he=>(0,K.jsxs)("option",{value:he.id,disabled:L.some((Vt,gn)=>gn!==ne&&Vt.id===he.id),children:[[he.name,he.variant].filter(Boolean).join(" \xB7 ")," (",he.stock,")"]},he.id))]})]}),(0,K.jsxs)("div",{className:"pair",children:[(0,K.jsxs)("label",{children:["Quantity",(0,K.jsx)("input",{type:"number",required:!0,min:"1",max:Be?.stock??999999,step:"1",inputMode:"numeric",value:j.qty,onFocus:he=>he.target.select(),onChange:he=>Kt(ne,{qty:he.target.value})})]}),(0,K.jsxs)("label",{children:["Price each (\u20B1)",(0,K.jsx)("input",{type:"number",required:!0,step:".01",min:".01",max:"999999.99",inputMode:"decimal",placeholder:"0.00",value:j.amount,onFocus:he=>he.target.select(),onChange:he=>Kt(ne,{amount:he.target.value})})]})]}),Be&&(0,K.jsxs)("div",{className:"sellHint",children:[Number(j.qty)>Be.stock?(0,K.jsxs)("span",{className:"negative",children:["Only ",Be.stock," in stock"]}):(0,K.jsxs)("span",{children:[Be.stock," on hand \xB7 ",Math.max(0,Be.stock-Number(j.qty))," left"]}),(0,K.jsx)("b",{children:$e[ne].valid?We($e[ne].quantity*$e[ne].price):"\u2014"})]})]},ne)}),(0,K.jsxs)("button",{type:"button",className:"link addLine",disabled:p||L.length>=Math.min(40,Je.length)||!$e.every(j=>j.valid),onClick:()=>M([...L,H1()]),children:[(0,K.jsx)(hn,{size:17}),"Add another item"]})]}),T&&(0,K.jsxs)("div",{className:"priceSummary",children:[(0,K.jsx)("strong",{children:T.label}),(0,K.jsxs)("span",{children:[Ni(T.day)," \xB7 ",T.quantity," \xD7 ",We(T.price),(0,K.jsx)("b",{children:We(T.quantity*T.price)})]})]}),b&&(0,K.jsxs)("div",{className:"priceSummary",children:[(0,K.jsx)("strong",{children:b.label}),(0,K.jsxs)("span",{children:[Ni(b.day),(0,K.jsx)("b",{children:We(b.amount)})]})]}),Fe&&(0,K.jsxs)("p",{className:"smallNote",children:[T?"Return "+T.quantity+" unit"+(T.quantity===1?"":"s")+" to this item and remove this line from sales totals? Other items on this receipt will stay recorded.":"Exclude this expense from the report?"," The original entry stays in the activity log."]}),Le&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)("label",{children:["Product line",(0,K.jsxs)($t,{value:y,onChange:j=>{w(j.target.value),E(""),_(""),ae(!1)},required:!0,children:[(0,K.jsx)("option",{value:"",children:"Choose a brand or model"}),Va]})]}),(0,K.jsxs)("label",{children:["Apply to",(0,K.jsxs)($t,{disabled:!y,value:C,onChange:j=>{E(j.target.value);let ne=r.items.find(Be=>Be.id===j.target.value);_(ne?.cost!=null?String(ne.cost/100):""),ae(!1)},children:[(0,K.jsxs)("option",{value:"",children:["All entries in this line (",r.items.filter(j=>j.brand===y).length,")"]}),r.items.filter(j=>j.brand===y).map(j=>(0,K.jsxs)("option",{value:j.id,children:[j.name," \xB7 ",j.cost==null?"No cost":We(j.cost)]},j.id))]})]})]}),ot&&(0,K.jsxs)("label",{children:["Expense description",(0,K.jsx)("input",{required:!0,value:z,onChange:j=>x(j.target.value),maxLength:160,placeholder:"Rent, utilities, delivery\u2026"})]}),(Le||ot||we)&&(0,K.jsxs)("label",{children:[ot?"Amount (\u20B1)":we?"Unit cost for this sale (\u20B1)":"Purchase cost per unit (\u20B1)",(0,K.jsx)("input",{type:"number",min:ot?".01":"0",max:"999999.99",step:".01",required:!we,value:R,onChange:j=>_(j.target.value),inputMode:"decimal",placeholder:we?"Unknown":"0.00"})]}),Le&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)("p",{className:"smallNote",children:[W.length?"Update "+W.length+" inventory entries. ":"","This sets the cost for future sales. Saved costs on previous sales stay unchanged."]}),ie.length>0&&(0,K.jsxs)("label",{className:"fillCosts",children:[(0,K.jsx)("input",{type:"checkbox",checked:re,onChange:j=>ae(j.target.checked)}),"Also fill ",ie.length," past sale ",ie.length===1?"line":"lines"," with missing costs"]})]}),ot&&(0,K.jsx)("p",{className:"smallNote",children:"Enter operating expenses only. Inventory cost is already deducted when calculating profit on sold units."}),(xe||ot||we)&&(0,K.jsxs)("div",{className:we?"":"pair",children:[(0,K.jsxs)("label",{children:["Payment method",(0,K.jsx)($t,{disabled:p,value:v,onChange:j=>S(j.target.value),children:pn.map(j=>(0,K.jsx)("option",{children:j},j))})]}),!we&&(0,K.jsxs)("label",{children:["Date (PHT)",(0,K.jsx)("input",{type:"date",disabled:p,value:u,onChange:j=>c(j.target.value),required:!0,min:"2000-01-01",max:l})]})]}),xe&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)("label",{children:["Note",(0,K.jsx)("input",{disabled:p,value:z,onChange:j=>x(j.target.value),maxLength:160,placeholder:"Optional reference"})]}),(0,K.jsxs)("div",{className:"sellTotal","aria-live":"polite",children:[(0,K.jsx)("span",{children:"Total sale"}),(0,K.jsx)("strong",{children:We(Oa)})]})]}),m&&(0,K.jsxs)("div",{className:"error",role:"alert",children:[m,xe&&t.canRestore&&(0,K.jsx)("span",{className:"receiptHelp",children:"Draft kept in this tab for 24 hours."}),k&&(0,K.jsx)("a",{className:"link reconnectAdmin",href:"./admin.html",children:"Reopen Admin"})]}),(0,K.jsxs)("div",{className:"actions",children:[(0,K.jsx)("button",{type:"button",className:"button",onClick:e,disabled:p,children:xe&&t.pending?"Close":"Cancel"}),(0,K.jsxs)("button",{type:"submit",className:"button "+(Fe?"reverseButton":"primary"),disabled:!sn||p,"aria-live":"polite",children:[Fe?(0,K.jsx)(Us,{size:16}):(0,K.jsx)(en,{size:16}),p?A:xe&&t.pending?"Retry sale":we?"Save details":Le?"Save costs":Me]})]})]})})}Mi();var $A=De(sa(),1);mn();Mi();var G=De(Gt(),1),q3=["Day","Week","Month"];function H3({sales:t,expenses:e,open:a,mode:n,set:r}){let[i,s]=(0,$A.useState)(10),l=n==="Sales"?t:e;return(0,G.jsxs)("section",{className:"reportPanel activity",children:[(0,G.jsxs)("div",{className:"split logHeader",children:[(0,G.jsx)("h2",{children:"Transactions"}),(0,G.jsx)("div",{className:"seg",children:["Sales","Expenses"].map(u=>(0,G.jsx)("button",{"aria-pressed":u===n,onClick:()=>{r(u),s(10)},children:u},u))})]}),!l.length&&(0,G.jsx)(Lr,{title:"No "+n.toLowerCase()+" for this period",info:"Recorded entries appear here.",action:n==="Sales"?"Record sale":"Add expense",run:()=>a({kind:n==="Sales"?"sale":"expense"})}),l.slice(0,i).map(u=>{let c="quantity"in u;return(0,G.jsxs)("article",{className:"logItem"+(u.voided?" reversed":""),children:[(0,G.jsx)("div",{className:"txIcon "+(c?"":"debit"),children:c?(0,G.jsx)(Zc,{size:19}):(0,G.jsx)(Qc,{size:19})}),(0,G.jsxs)("div",{className:"txText",children:[(0,G.jsx)("strong",{children:u.label}),(0,G.jsxs)("span",{children:[Ni(u.day,!1)," \xB7 ",u.tender,c?" \xB7 "+u.quantity+" \xD7 "+We(u.price):""]}),c&&u.note&&(0,G.jsx)("span",{children:u.note}),u.voided?(0,G.jsxs)("small",{children:["Reversed \xB7 ",Na(u.voided)]}):c?(0,G.jsx)("small",{className:u.cost==null?"costUnknown":"",children:u.cost==null?"Unit cost missing":"Unit cost "+We(u.cost)}):null]}),(0,G.jsx)("b",{className:"txAmount",children:c?We(u.price*u.quantity):"\u2212"+We(u.amount)}),!u.voided&&(0,G.jsxs)("div",{className:"txActions",children:[c&&(0,G.jsxs)("button",{className:"link",title:"Edit payment or unit cost","aria-label":"Edit details for "+u.label,onClick:()=>a({kind:"saleInfo",sale:u}),children:[(0,G.jsx)(Ai,{size:15}),"Details"]}),(0,G.jsxs)("button",{className:"link","aria-label":"Undo "+u.label,onClick:()=>a(c?{kind:"undo",sale:u}:{kind:"voidExpense",expense:u}),children:[(0,G.jsx)(Us,{size:15}),"Undo"]})]})]},u.id)}),l.length>i&&(0,G.jsx)("button",{className:"link",onClick:()=>s(i+20),children:"Show more"})]})}function ek({data:t,day:e,period:a,pick:n,open:r,stock:i,activity:s,onActivity:l}){let u=nn(t.now),c=tm(t,e,a),f=S=>S.day>=c.start&&S.day<=c.end,p=t.sales.filter(f).sort((S,L)=>L.day.localeCompare(S.day)||L.stamp-S.stamp),m=t.expenses.filter(f).sort((S,L)=>L.day.localeCompare(S.day)||L.stamp-S.stamp),g=t.items.reduce((S,L)=>S+L.stock,0),A=t.items.filter(S=>S.status===Nt[1]),k=t.items.filter(S=>S.status===Nt[2]),T=S=>S===null?"Pending":We(S),b=[["Sales",c.revenue],["Cost of goods sold",c.cost],["Expenses",c.outgoing],["Net profit",c.profit]],v=e===u;return(0,G.jsxs)("div",{className:"reports",children:[(0,G.jsxs)("div",{className:"periodBar",children:[(0,G.jsx)("div",{className:"seg","aria-label":"Report period",children:q3.map(S=>(0,G.jsx)("button",{"aria-pressed":S===a,onClick:()=>n(e,S),children:S},S))}),(0,G.jsxs)("div",{className:"dates",children:[(0,G.jsx)("button",{type:"button",className:"icon","aria-label":"Previous period",onClick:()=>n(bd(c.start,-1),a),children:(0,G.jsx)(nd,{size:18})}),(0,G.jsxs)("label",{className:"datePicker",children:[(0,G.jsx)(td,{size:16}),c.label,(0,G.jsx)("input",{type:"date","aria-label":"Report date",max:u,min:"2000-01-01",value:e,onClick:S=>{try{S.currentTarget.showPicker()}catch{}},onChange:S=>{let L=S.target.value;L&&L<=u&&L>="2000-01-01"&&n(L,a)}})]}),(0,G.jsx)("button",{type:"button",className:"icon","aria-label":"Next period",disabled:c.end>=u,onClick:()=>n(bd(c.end,1),a),children:(0,G.jsx)(rd,{size:18})}),!v&&(0,G.jsx)("button",{className:"link",onClick:()=>n(u,a),children:"Today"})]})]}),(0,G.jsxs)("div",{className:"summaryGrid",children:[(0,G.jsxs)("div",{className:"salesHero",children:[(0,G.jsxs)("span",{children:[(0,G.jsx)(Bs,{size:19}),a==="Day"&&v?"Sales today":a==="Week"&&v?"Sales this week":a==="Month"&&v?"Sales this month":"Total sales"]}),(0,G.jsx)("strong",{children:We(c.revenue)}),(0,G.jsxs)("small",{children:[c.units.toLocaleString()," ",c.units===1?"unit":"units"," sold \xB7 ",c.sales.length," sale ",c.sales.length===1?"entry":"entries"]})]}),(0,G.jsxs)("div",{children:[(0,G.jsxs)("span",{children:[(0,G.jsx)(Id,{size:18}),"Expenses"]}),(0,G.jsx)("strong",{children:We(c.outgoing)}),(0,G.jsx)("button",{className:"link",onClick:()=>r({kind:"expense"}),children:"Add expense"})]}),(0,G.jsxs)("div",{children:[(0,G.jsxs)("span",{children:[(0,G.jsx)(El,{size:18}),"Net profit"]}),(0,G.jsx)("strong",{className:c.profit==null?"costUnknown":c.profit<0?"negative":"",children:T(c.profit)}),c.missing?(0,G.jsxs)("button",{className:"link",onClick:()=>r({kind:"costs"}),children:["Set costs \xB7 ",c.missing," ",c.missing===1?"unit":"units"]}):(0,G.jsx)("small",{children:"After costs and expenses"})]})]}),(0,G.jsxs)("div",{className:"reportColumns",children:[(0,G.jsxs)("section",{className:"reportPanel",children:[(0,G.jsxs)("h2",{children:[(0,G.jsx)(Jc,{size:19}),"Payment breakdown"]}),(0,G.jsx)("div",{className:"tenderList",children:c.channels.map(({name:S,total:L})=>(0,G.jsxs)("div",{children:[(0,G.jsxs)("div",{className:"split",children:[(0,G.jsx)("span",{children:S}),(0,G.jsx)("b",{children:We(L)})]}),(0,G.jsx)("div",{className:"track",children:(0,G.jsx)("i",{style:{width:(c.revenue?100*L/c.revenue:0)+"%"}})})]},S))}),c.channels[3].total>0&&(0,G.jsx)("p",{className:"smallNote",children:"Choose Details on a sale below to set its payment method."})]}),(0,G.jsxs)("section",{className:"reportPanel",children:[(0,G.jsxs)("h2",{children:[(0,G.jsx)(El,{size:19}),"Profit summary"]}),(0,G.jsx)("div",{className:"costLines",children:b.map(([S,L])=>(0,G.jsxs)("div",{className:"split",children:[(0,G.jsx)("span",{children:S}),(0,G.jsx)("b",{children:T(L)})]},S))}),c.missing>0&&(0,G.jsxs)("p",{className:"smallNote",children:["Enter the purchase cost for ",c.missing," ",c.missing===1?"sold unit":"sold units"," to calculate net profit."]})]}),(0,G.jsxs)("section",{className:"reportPanel currentStock",children:[(0,G.jsxs)("h2",{children:[(0,G.jsx)(br,{size:19}),"Inventory now"]}),(0,G.jsxs)("div",{className:"retail",children:[(0,G.jsx)("b",{children:T(c.retail)}),(0,G.jsxs)("span",{children:["Retail value \xB7 ",g.toLocaleString("en-PH")," units"]})]}),(0,G.jsxs)("div",{className:"split",children:[(0,G.jsx)("span",{children:"At cost"}),(0,G.jsx)("b",{children:T(c.inventoryCost)})]}),(0,G.jsxs)("div",{className:"stockLinks",children:[(0,G.jsxs)("button",{onClick:()=>i(1),children:[(0,G.jsx)(Bn,{size:15}),A.length," low"]}),(0,G.jsxs)("button",{onClick:()=>i(2),children:[(0,G.jsx)(Os,{size:16}),k.length," out"]})]}),(0,G.jsxs)("button",{className:"link",onClick:()=>r({kind:"costs"}),children:[(0,G.jsx)(gd,{size:15}),"Set unit costs"]})]})]}),(0,G.jsx)(H3,{mode:s,set:l,sales:p,expenses:m,open:r},c.start+a),(0,G.jsx)("p",{className:"smallNote timeNote",children:"Philippine time \xB7 Weeks start on Monday. The previous sales sheet is kept separately under Inventory."})]})}Mi();var V=De(Gt(),1);function iV(t){let a=[["Brand","Product","Category","Variant","Unit price PHP","Current stock","Dec 20 physical count","Count status","Low stock limit","Working status","Visibility setting","Source name","Original unit price","Qty in hand","Qty sold","Inventory value","Sales value","Available per list","Balance value"],...t.items.map(i=>[i.brand,i.name,i.category,i.variant,i.unitPrice??"",i.stock,i.counted??"",i.pending?(i.source?.actual??0)<0?"For checking":"Pending":"Confirmed",i.minimum,i.status,i.visible?"Visible":"Hidden",i.source?.product??"",i.source?.price??"",i.source?.start??"",i.source?.sold??"",i.source?(i.source.start??0)*i.source.price:"",i.source?i.source.sold*i.source.price:"",i.source?.actual??"",i.source?i.source.actual*i.source.price:""])].map(i=>i.map(s=>typeof s=="number"?String(s):'"'+String(s).replace(/^[=+@\-\t\r]/,"'$&").replace(/"/g,'""')+'"').join(",")).join(`\r
`),n=URL.createObjectURL(new Blob(["\uFEFF"+a],{type:"text/csv;charset=utf-8"})),r=document.createElement("a");r.download="Dispo-Bar-"+(t.sample?"sample-":"")+new Date().toISOString().slice(0,10)+".csv",r.href=n,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),4e3)}function bk({initial:t,account:e}){let a=t,[n,r]=(0,Ct.useState)(-1),[i,s]=(0,Ct.useState)(""),[l,u]=(0,Ct.useState)(""),[c,f]=(0,Ct.useState)("Reports"),p=c==="History",[m,g]=(0,Ct.useState)(null),[A,k]=(0,Ct.useState)(""),[T,b]=(0,Ct.useState)("Day"),[v,S]=(0,Ct.useState)(""),L=v||nn(a.now),[M,z]=(0,Ct.useState)("Sales"),[x,y]=(0,Ct.useState)(!1);async function w(){y(!0);try{let{downloadWorkbook:O}=await Promise.resolve().then(()=>(xk(),Ik));O(a,L,T)}catch{re("Export failed. Please try again.")}finally{y(!1)}}function C(O){f(O),yn(),window.scrollTo(0,0)}let[E,R]=(0,Ct.useState)(null),[_,re]=(0,Ct.useState)("");(0,Ct.useEffect)(()=>{if(!_)return;let O=setTimeout(()=>re(""),3500);return()=>clearTimeout(O)},[_]);let[ae,Me]=(0,Ct.useState)(null),[xe,Le]=(0,Ct.useState)(!1);function we(O){Le(sm(e,O)),Me(O)}(0,Ct.useEffect)(()=>{let O=KA(e);Me(O),Le(!!O)},[e]),(0,Ct.useEffect)(()=>{if(!ae||m?.kind==="sale")return;let O=q1(ae,a.sales);O!=="missing"&&(sm(e,null),Me(null),O==="saved"?(b("Day"),S(ae.day),z("Sales"),f("Reports"),re("Sale already recorded \xB7 "+We(ae.lines.reduce((fe,In)=>fe+In.quantity*In.price,0)))):re("Receipt already used. Check Sales for details."))},[e,ae,a.sales,m]);let ot=a.items.reduce((O,fe)=>O+fe.stock,0),Fe=O=>O.pending&&(O.source?.actual??0)<0,Je=a.items.filter(Fe),lt=a.items.filter(O=>O.pending),W=a.items.flatMap(O=>O.source?[O.source]:[]),ie=W.reduce((O,fe)=>O+(fe.start??0)*fe.price,0),Ze=W.reduce((O,fe)=>O+fe.sold*fe.price,0),$e=W.reduce((O,fe)=>O+fe.actual,0),Oa=W.reduce((O,fe)=>O+fe.sold,0),sn=a.items.filter(O=>O.counted!==void 0),Kt=new Map,qn=0;for(let O of a.items){let fe=Pl(O);if(!fe)continue;let In=Kt.get(fe)??{units:0,count:0};In.units+=O.stock,In.count++,qn+=O.stock,Kt.set(fe,In)}let Va=a.items.filter(O=>Pl(O)!==null),j=Hs(Va),ne=a.items.filter(O=>(!l||(l===_t?!!Pl(O):O.brand===l))&&Jp(O,i,kA(O))&&(n===3?Fe(O):n===4?O.pending:n<0||O.status===Nt[n])),Be=Pi(a.items);function he(O){C("Inventory"),r(c==="Inventory"&&n===O?-1:O)}let Vt=a.history.filter(O=>(!A||O.action===A)&&(O.label+" "+O.note+" "+O.action).toLowerCase().includes(i.trim().toLowerCase()));function gn(){R(null)}function yn(){s(""),k(""),r(-1),u("")}function Tt(O,fe){m?.kind==="sale"&&we(null),(m?.kind==="sale"||m?.kind==="expense")&&(C("Reports"),b("Day"),S(fe&&fe!==nn(a.now)?fe:""),z(m.kind==="sale"?"Sales":"Expenses")),g(null),E?.mode==="item"&&!E.item?yn():(n===3&&Je.length<=1||n===4&&lt.length<=1)&&r(-1),gn(),re(O)}let Bt=[{label:"Stock entries",amount:a.items.length,icon:Vs,filter:-1},{label:lt.length?"Working units":"Units in stock",amount:ot,icon:br,filter:-1},{label:"Low stock",amount:a.items.filter(O=>O.status===Nt[1]).length,icon:Bn,filter:1},{label:"Out of stock",amount:a.items.filter(O=>O.status===Nt[2]).length,icon:Os,filter:2}],vn={close:gn,done:Tt,sample:a.sample};return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(rm,{active:"admin"}),(0,V.jsxs)("main",{className:"wrap dashboard",children:[(0,V.jsxs)("div",{className:"bizHeader",children:[(0,V.jsxs)("div",{children:[(0,V.jsx)("div",{className:"eyebrow",children:"Admin dashboard"}),(0,V.jsx)("h1",{children:c==="Reports"?"Sales & profit":c==="History"?"Stock history":"Inventory"})]}),(0,V.jsxs)("div",{className:"bizActions",children:[(0,V.jsxs)("button",{type:"button",className:"button",onClick:w,disabled:x,"aria-label":"Export Excel workbook",children:[(0,V.jsx)(ud,{size:18}),x?"Preparing\u2026":"Excel"]}),(0,V.jsxs)("button",{type:"button",className:"button primary",onClick:()=>g({kind:"sale"}),children:[(0,V.jsx)(Bs,{size:18}),ae?"Resume sale":"Record sale"]})]})]}),ae&&(0,V.jsxs)("div",{className:"pendingSale",role:"status",children:[(0,V.jsxs)("div",{children:[(0,V.jsxs)("b",{children:["Unconfirmed sale \xB7 ",We(ae.lines.reduce((O,fe)=>O+fe.quantity*fe.price,0))]}),(0,V.jsxs)("span",{children:[ae.day," \xB7 ",ae.tender,". Resume to check and retry this receipt."]})]}),(0,V.jsx)("button",{className:"link",type:"button",onClick:()=>we(null),children:"Discard draft"})]}),(0,V.jsx)("nav",{className:"bizTabs","aria-label":"Admin sections",children:["Reports","Inventory","History"].map((O,fe)=>{let In=[ad,Ms,ki][fe];return(0,V.jsxs)("button",{type:"button","aria-pressed":c===O,onClick:()=>C(O),children:[(0,V.jsx)(In,{size:17}),O]},O)})}),c==="Reports"?(0,V.jsx)(ek,{activity:M,onActivity:z,data:a,period:T,day:L,open:g,stock:he,pick:(O,fe)=>{b(fe),S(O===nn(a.now)?"":O)}}):(0,V.jsxs)(V.Fragment,{children:[!p&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)("div",{className:"dashActions invControls",children:[(0,V.jsxs)("button",{className:"button",type:"button",onClick:()=>iV(a),"aria-label":"Export CSV",children:[(0,V.jsx)(od,{size:18}),(0,V.jsx)("span",{children:"CSV"})]}),Be.length>0&&(0,V.jsxs)("button",{className:"button lineBtn",onClick:()=>R({mode:"line"}),children:[(0,V.jsx)(cd,{size:17}),"Line photo"]}),(0,V.jsx)("button",{className:"button",type:"button",onClick:()=>g({kind:"costs"}),children:"Unit costs"}),(0,V.jsxs)("button",{className:"button primary",onClick:()=>R({mode:"item"}),children:[(0,V.jsx)(hn,{size:17}),"Add product"]})]}),W.length>0&&(0,V.jsxs)("section",{className:"reviewBox",children:[lt.length>0&&(0,V.jsxs)("div",{className:"reviewTop",children:[(0,V.jsx)(Tl,{size:24}),(0,V.jsxs)("div",{children:[(0,V.jsx)("h2",{children:"Stock check"}),(0,V.jsxs)("p",{children:[lt.length," pending \xB7 Only admins can preview draft items."]})]}),(0,V.jsxs)("div",{className:"reviewButtons",children:[(0,V.jsxs)("button",{className:"button","aria-pressed":n===4,onClick:()=>he(4),children:["Pending (",lt.length,")"]}),Je.length>0&&(0,V.jsxs)("button",{className:"button flag","aria-pressed":n===3,onClick:()=>he(3),children:["For checking (",Je.length,")"]})]})]}),sn.length>0&&(0,V.jsxs)("div",{className:"countHeadline",children:[(0,V.jsx)(Tl,{size:22}),(0,V.jsxs)("div",{children:[(0,V.jsx)("strong",{children:"Stock count \xB7 Dec 20, 2026"}),(0,V.jsxs)("span",{children:[sn.length," entries \xB7 ",sn.reduce((O,fe)=>O+(fe.counted??0),0).toLocaleString("en-PH")," units at count"]})]}),(0,V.jsxs)("button",{type:"button",className:"button comboFilter","aria-pressed":l===_t,onClick:()=>{yn(),f("Inventory"),u(l===_t?"":_t)},children:["Mentholated pods \xB7 ",qn," units"]})]}),Va.length>0&&(0,V.jsxs)("div",{className:"priceRow",children:[(0,V.jsxs)("div",{children:[(0,V.jsx)("strong",{children:_t}),(0,V.jsxs)("div",{children:[(0,V.jsx)("b",{children:j.label}),j.common!==null?" each \xB7 ":" \xB7 ",Kt.size," flavors"]})]}),(0,V.jsxs)("button",{className:"button",type:"button",onClick:()=>R({mode:"price",items:Va}),children:[(0,V.jsx)(Ai,{size:16}),"Edit group price"]})]}),(0,V.jsxs)("details",{className:"sourceInfo",children:[(0,V.jsxs)("summary",{children:["Previous sales sheet \xB7 ",W.length," entries ",(0,V.jsx)(wr,{size:17})]}),(0,V.jsxs)("div",{className:"sourceNums",children:[(0,V.jsxs)("div",{children:["Inventory value",(0,V.jsx)("b",{children:Mt(ie)})]}),(0,V.jsxs)("div",{children:["Sales value",(0,V.jsx)("b",{children:Mt(Ze)})]}),(0,V.jsxs)("div",{children:["Balance value",(0,V.jsx)("b",{children:Mt(ie-Ze)})]}),(0,V.jsxs)("div",{children:["Qty sold",(0,V.jsx)("b",{children:Oa.toLocaleString()})]})]}),(0,V.jsxs)("p",{children:["The previous balance was ",$e.toLocaleString()," units, including negative entries. These figures are kept for reference. The new stock count does not change the sales record."]})]})]}),(0,V.jsx)("div",{className:"stats",children:Bt.map(O=>(0,V.jsxs)("button",{onClick:()=>he(O.filter),className:!p&&O.filter>=0&&n===O.filter?"on":"",children:[(0,V.jsxs)("span",{children:[(0,V.jsx)(O.icon,{size:19}),O.label]}),(0,V.jsx)("b",{children:O.amount.toLocaleString("en-PH")})]},O.label))})]}),(0,V.jsxs)("div",{className:"tableTools",children:[p&&(0,V.jsxs)($t,{"aria-label":"Filter stock history",value:A,onChange:O=>k(O.target.value),children:[(0,V.jsx)("option",{value:"",children:"All changes"}),Array.from(new Set(a.history.map(O=>O.action))).map(O=>(0,V.jsx)("option",{children:O},O))]}),!p&&(0,V.jsxs)($t,{"aria-label":"Product line",value:l,onChange:O=>u(O.target.value),children:[(0,V.jsx)("option",{value:"",children:"All product lines"}),Kt.size>0&&(0,V.jsx)("option",{value:_t,children:_t}),Be.map(([O,fe])=>(0,V.jsxs)("option",{value:O,children:[O," (",fe.length,")"]},O))]}),(0,V.jsx)(im,{placeholder:p?"Search history":"Search inventory",q:i,set:s})]}),(n>=0||i||l||A)&&(0,V.jsxs)("div",{className:"results",children:[(n<0?"":(n===3?"For checking":n===4?"Pending":Nt[n])+" \xB7 ")+(p?Vt.length:ne.length)," results",(0,V.jsx)("button",{className:"link",onClick:yn,children:"Clear all"})]}),p?(0,V.jsxs)("section",{className:"history",children:[(0,V.jsx)("p",{className:"smallNote",children:"Latest 200 changes \xB7 Philippine time"}),Vt.map(O=>(0,V.jsxs)("article",{children:[(0,V.jsxs)("div",{children:[(0,V.jsx)("strong",{children:O.label}),(0,V.jsxs)("span",{children:[O.action," \xB7 ",Na(O.stamp)]}),O.note&&(0,V.jsx)("p",{children:O.note})]}),O.action==="Group price"||O.action==="Cost updated"?null:(0,V.jsxs)("div",{children:[(0,V.jsxs)("b",{className:O.delta<0?"negative":O.delta>0?"positive":"",children:[O.delta>0?"+":"",O.delta||"\u2014"]}),(0,V.jsxs)("span",{children:["Balance ",O.balance]})]})]},O.id)),!Vt.length&&(0,V.jsx)(Lr,{title:i?"No matches":"No changes yet",info:i?"Try a different search.":"Stock updates and product edits appear here.",action:i?"Clear search":"View products",run:()=>{i||C("Inventory"),yn()}})]}):(0,V.jsxs)("section",{className:"table","aria-label":"Inventory",children:[(0,V.jsxs)("div",{className:"tableRow tHead",children:[(0,V.jsx)("span",{children:"Product"}),(0,V.jsx)("span",{children:"Unit price"}),(0,V.jsx)("span",{children:"On hand"}),(0,V.jsx)("span",{children:"Status"}),(0,V.jsx)("span",{children:"Actions"})]}),ne.map(O=>{let fe=Kt.get(Pl(O)??"");return(0,V.jsxs)("article",{className:"tableRow tData",children:[(0,V.jsxs)("div",{className:"productCell",children:[(O.photo||O.linePhoto)&&(0,V.jsx)(Oi,{small:!0,art:O.art,photo:O.photo||O.linePhoto}),(0,V.jsxs)("div",{children:[(0,V.jsxs)("strong",{children:[O.brand," ",O.name]}),(0,V.jsxs)("span",{children:[O.variant||O.category,(0,V.jsx)("span",{className:"miniPrice",children:O.unitPrice!==null&&" \xB7 "+Mt(O.unitPrice)}),!O.visible&&(0,V.jsxs)("em",{children:[(0,V.jsx)(Ds,{size:14}),"Hidden"]})]}),O.cost!=null&&(0,V.jsxs)("span",{children:["Unit cost \xB7 \u20B1",(O.cost/100).toLocaleString("en-PH")]}),fe&&fe.count>1&&(0,V.jsxs)("span",{className:"comboText",children:[Dl(O)?.[0]," \xB7 ",fe.units," across labels"]}),Fe(O)?(0,V.jsxs)("span",{className:"issue",children:["For checking \xB7 List balance ",O.source?.actual]}):O.pending?(0,V.jsx)("span",{className:"checkState",children:"Pending count"}):null]})]}),(0,V.jsx)("div",{className:"typeCell",children:O.unitPrice!==null?Mt(O.unitPrice):"\u2014"}),(0,V.jsxs)("div",{className:"countCell",children:[O.stock.toLocaleString("en-PH"),(0,V.jsx)("span",{children:" units"})]}),(0,V.jsx)("div",{className:"statusCell",children:(0,V.jsx)(_d,{value:O.status})}),(0,V.jsxs)("div",{className:"actionCell",children:[(0,V.jsxs)("button",{className:"button",onClick:()=>R({mode:"move",item:O}),"aria-label":"Adjust stock for "+an(O),children:[(0,V.jsx)(Fs,{size:16}),"Adjust",(0,V.jsx)("span",{children:" stock"})]}),(0,V.jsx)("button",{"aria-label":"Edit "+an(O),className:"button",onClick:()=>R({mode:"item",item:O}),children:(0,V.jsx)(Ai,{size:16})})]})]},O.id)}),!ne.length&&(0,V.jsx)(Lr,{title:"No matches",info:"Try another name or stock status.",action:"Clear filters",run:yn})]})]})]}),m&&(0,V.jsx)(JA,{...vn,data:a,panel:m,pending:ae,remember:we,canRestore:xe,close:()=>g(null)}),E?.mode==="price"&&(0,V.jsx)(XA,{...vn,items:E.items}),E?.mode==="line"&&(0,V.jsx)(ZA,{...vn,items:a.items}),E?.mode==="move"&&(0,V.jsx)(YA,{item:E.item,...vn}),E?.mode==="item"&&(0,V.jsx)(QA,{item:E.item,podPrice:j.common,...vn}),_&&(0,V.jsxs)("div",{className:"toast",role:"status",children:[(0,V.jsx)(Ti,{size:18}),_]})]})}var vt=De(sa(),1);mn();var D=De(Gt(),1);function tx({denied:t=!1,choose:e}){let[a,n]=(0,vt.useState)(!1),r=t||a,[i,s]=(0,vt.useState)(!1),[l,u]=(0,vt.useState)("");async function c(f){if(!(i||r)){u(""),s(!0),f||n(!0);try{await e(f)}catch(p){f&&u(zs(p))}finally{s(!1)}}}return(0,D.jsx)("main",{className:"gate ageGate",children:(0,D.jsxs)("section",{children:[(0,D.jsxs)("div",{className:"ageBrand",children:[(0,D.jsx)(wd,{}),(0,D.jsx)("span",{className:"age",children:"18+"})]}),(0,D.jsx)("h1",{children:r?"Adults only":"Are you 18 or older?"}),r?(0,D.jsx)("p",{role:"status",children:"This catalog is unavailable to anyone under 18. You can close this tab."}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("p",{children:"This catalog is for adults aged 18 and over."}),(0,D.jsx)("button",{type:"button",className:"button primary",onClick:()=>c(!0),disabled:i,children:i?"Please wait\u2026":"Yes, I\u2019m 18 or older"}),(0,D.jsx)("button",{type:"button",className:"button",onClick:()=>c(!1),disabled:i,children:"I\u2019m under 18"}),l&&(0,D.jsx)("div",{className:"error",role:"alert",children:l})]}),(0,D.jsx)("div",{className:"ageLegal",children:F1})]})})}function sV({close:t,saved:e,view:a}){return(0,D.jsx)(Ma,{title:"How to buy",onClose:t,children:(0,D.jsxs)("div",{className:"form customerGuide",children:[(0,D.jsxs)("div",{children:[(0,D.jsx)("div",{className:"eyebrow",children:"Dispo Bar \xB7 18+"}),(0,D.jsx)("h2",{children:"How to buy"})]}),(0,D.jsxs)("ol",{children:[(0,D.jsxs)("li",{children:[(0,D.jsx)(Di,{}),(0,D.jsxs)("div",{children:[(0,D.jsx)("strong",{children:"1. Check availability"}),(0,D.jsx)("p",{children:"Search by brand or flavor. Tap an item to see the price per unit and stock status."})]})]}),(0,D.jsxs)("li",{children:[(0,D.jsx)(fn,{}),(0,D.jsxs)("div",{children:[(0,D.jsx)("strong",{children:"2. Save your choices"}),(0,D.jsx)("p",{children:"Tap the heart beside each item. Your Saved list stays on this device. It doesn\u2019t reserve stock."})]})]}),(0,D.jsxs)("li",{children:[(0,D.jsx)(kl,{}),(0,D.jsxs)("div",{children:[(0,D.jsx)("strong",{children:"3. Confirm in person"}),(0,D.jsx)("p",{children:"Show your list to staff. Confirm availability, quantity and the final price before paying at the counter."})]})]})]}),(0,D.jsx)("div",{className:"guideNote",children:"For adults only. This site does not take orders or payments."}),(0,D.jsx)("button",{type:"button",className:"button primary",onClick:()=>a(e>0),children:e?"View saved items ("+e+")":"Browse catalog"})]})})}var Ks=["Default order","Name A\u2013Z","Recently updated","Availability"],ex={brand:"",status:"",order:Ks[0]};function oV({brands:t,initial:e,apply:a,close:n}){let[r,i]=(0,vt.useState)(e);return(0,D.jsx)(Ma,{title:"Filters",onClose:n,children:(0,D.jsxs)("div",{className:"form",children:[(0,D.jsx)("h2",{children:"Filters"}),(0,D.jsxs)("label",{children:["Brand",(0,D.jsxs)($t,{value:r.brand,onChange:s=>i({...r,brand:s.target.value}),children:[(0,D.jsx)("option",{value:"",children:"All brands"}),t.map(s=>(0,D.jsx)("option",{children:s},s))]})]}),(0,D.jsxs)("label",{children:["Availability",(0,D.jsxs)($t,{value:r.status,onChange:s=>i({...r,status:s.target.value}),children:[(0,D.jsx)("option",{value:"",children:"Any status"}),Nt.map(s=>(0,D.jsx)("option",{children:s},s))]})]}),(0,D.jsxs)("label",{children:["Sort by",(0,D.jsx)($t,{value:r.order,onChange:s=>i({...r,order:s.target.value}),children:Ks.map(s=>(0,D.jsx)("option",{children:s},s))})]}),(0,D.jsxs)("div",{className:"actions",children:[(0,D.jsx)("button",{className:"button",onClick:()=>a(ex),children:"Reset"}),(0,D.jsxs)("button",{className:"button primary",onClick:()=>a(r),children:[(0,D.jsx)(en,{size:18}),"Apply filters"]})]})]})})}function lV({p:t,saved:e,close:a,toggle:n}){let r=t.brand===_t;return(0,D.jsx)(Ma,{title:t.name,onClose:a,children:(0,D.jsxs)("div",{className:"detail",children:[(t.photo||t.linePhoto)&&(0,D.jsxs)("div",{className:"detailImage",children:[(0,D.jsx)(Oi,{art:-1,photo:t.photo||t.linePhoto}),!t.photo&&t.linePhoto&&(0,D.jsx)("small",{children:"Product line photo"})]}),(0,D.jsxs)("div",{className:"detailBody",children:[(0,D.jsxs)("div",{className:"split",children:[(0,D.jsx)("div",{className:"label",children:t.brand}),(0,D.jsx)(_d,{value:t.status})]}),(0,D.jsx)("h2",{children:t.name}),r&&(0,D.jsx)("p",{className:"podNotice",children:"Black, XBlack and Smug Pod Formula share one listing per mentholated flavor. Packaging may vary."}),(0,D.jsxs)("dl",{children:[t.price!=null&&(0,D.jsxs)("div",{children:[(0,D.jsx)("dt",{children:"Price per unit"}),(0,D.jsx)("dd",{className:"catalogPrice",children:$p(t)})]}),(0,D.jsxs)("div",{children:[(0,D.jsx)("dt",{children:"Category"}),(0,D.jsx)("dd",{children:t.category})]}),t.variant&&(0,D.jsxs)("div",{children:[(0,D.jsx)("dt",{children:r?"Also labeled":TA(t.category)}),(0,D.jsx)("dd",{children:t.variant})]}),t.pending?(0,D.jsxs)("div",{children:[(0,D.jsx)("dt",{children:"Inventory"}),(0,D.jsx)("dd",{children:"Pending stock check"})]}):(0,D.jsxs)("div",{children:[(0,D.jsx)("dt",{children:"Updated (PHT)"}),(0,D.jsx)("dd",{children:Na(t.updated)})]})]}),(0,D.jsx)("p",{className:"detailWarning",children:Sd}),(0,D.jsxs)("button",{className:"button saveFull "+(e?"selected":""),"aria-pressed":e,onClick:n,children:[(0,D.jsx)(fn,{size:20,fill:e?"currentColor":"none"}),e?"Saved":"Save product"]})]})]})})}function wk({item:t,showBrand:e=!1,open:a,saved:n,toggle:r}){let i=n.includes(t.id),s=t.photo||(e?t.linePhoto:"");return(0,D.jsxs)("article",{className:"flavorRow",children:[(0,D.jsxs)("button",{className:"openFlavor",onClick:()=>a(t.id),"aria-label":"View "+an(t)+(t.price!=null?", "+$p(t):"")+", "+t.status,children:[s&&(0,D.jsx)(Oi,{small:!0,art:-1,photo:s}),(0,D.jsxs)("div",{className:"flavorName",children:[e&&(0,D.jsx)("small",{children:t.brand}),(0,D.jsx)("strong",{children:t.name}),t.variant&&(0,D.jsx)("span",{children:t.variant})]}),(0,D.jsxs)("div",{className:"priceStatus",children:[t.price!=null&&(0,D.jsx)("b",{className:"catalogPrice",children:$p(t)}),(0,D.jsx)(_d,{value:t.status})]})]}),(0,D.jsx)("button",{className:"icon rowSave","aria-label":(i?"Unsave ":"Save ")+an(t),"aria-pressed":i,onClick:()=>r(t.id),children:(0,D.jsx)(fn,{size:18,fill:i?"currentColor":"none"})})]})}function uV({list:t,brand:e,expand:a,...n}){let[r,i]=(0,vt.useState)(!1),[s,l]=(0,vt.useState)(!1),{linePhoto:u,category:c}=t[0],f=e===_t,p=c==="Cartridges"?sd:c==="Accessories"?$c:c==="Pods"?br:Ms,m=a||r,g=t.length>1;return(0,D.jsxs)("section",{className:"lineCard","aria-label":e,children:[s&&u&&(0,D.jsx)(Ma,{wide:!0,title:e+" line photo",onClose:()=>l(!1),children:(0,D.jsxs)("div",{className:"form",children:[(0,D.jsx)("h2",{children:e}),(0,D.jsx)("img",{src:u,alt:e+" product line",className:"lineZoom"}),(0,D.jsxs)("p",{className:"smallNote",children:["Check the catalog for current prices and availability. ",Sd]})]})}),(0,D.jsxs)("div",{className:"lineTop",children:[u&&(0,D.jsxs)("button",{type:"button",className:"photoThumb",onClick:()=>l(!0),"aria-label":"View "+e+" photo",children:[(0,D.jsx)("img",{src:u,alt:e+" product line",loading:"lazy"}),(0,D.jsx)(xd,{size:19})]}),(0,D.jsxs)("div",{className:"lineInfo",children:[(0,D.jsxs)("span",{className:"lineMeta",children:[(0,D.jsx)(p,{size:16}),f?"Mentholated pods":c]}),(0,D.jsx)("h2",{children:e}),(0,D.jsxs)("span",{className:"lineCount",children:[t.length," ",f?g?"flavors":"flavor":g?"items":"item"]})]})]}),f&&(0,D.jsx)("p",{className:"podCaption",children:"Matching flavors share one listing. Packaging may vary."}),(0,D.jsx)("div",{className:"flavors",children:(m?t:t.slice(0,4)).map(A=>(0,D.jsx)(wk,{item:A,...n},A.id))}),t.length>4&&!a&&(0,D.jsxs)("button",{className:"moreLine",onClick:()=>i(!r),"aria-expanded":r,children:[r?"Show fewer":"Show all "+t.length,r?(0,D.jsx)(id,{size:16}):(0,D.jsx)(wr,{size:16})]})]})}function Sk({initial:t,account:e}){let a="dispo-bar-saved-v1:"+e,n=t,[r,i]=(0,vt.useState)([]),[s,l]=(0,vt.useState)(!1),[u,c]=(0,vt.useState)(""),[f,p]=(0,vt.useState)(""),[m,g]=(0,vt.useState)(ex),[A,k]=(0,vt.useState)(!1),[T,b]=(0,vt.useState)(!1),[v,S]=(0,vt.useState)(!1),[L,M]=(0,vt.useState)(""),[z,x]=(0,vt.useState)(!1),y=n.items,w=y.find(W=>W.id===L),C=Array.from(new Set(y.map(W=>W.brand))).sort(),E=qs.filter(W=>y.some(ie=>ie.category===W)),R=y.filter(W=>r.includes(W.id)||W.sources?.some(ie=>r.includes(ie))),_=R.map(W=>W.id),ae=(s?R:y).filter(W=>(!f||W.category===f)&&(!A||W.status!==Nt[2])&&(!m.brand||W.brand===m.brand)&&(!m.status||W.status===m.status)&&Jp(W,u,AA(W)));m.order===Ks[1]&&ae.sort((W,ie)=>W.name.localeCompare(ie.name)),m.order===Ks[2]&&ae.sort((W,ie)=>ie.updated-W.updated),m.order===Ks[3]&&ae.sort((W,ie)=>Nt.indexOf(W.status)-Nt.indexOf(ie.status));let Me=Pi(ae);m.order===Ks[0]&&Me.sort((W,ie)=>+(W[1].length===1)-+(ie[1].length===1));let[xe,Le]=(0,vt.useState)(!1),we=+!!m.brand+ +!!m.status+ +(m.order!==Ks[0]);function ot(){g(ex),c(""),p(""),k(!1)}function Fe(W){Le(!1),l(W),ot(),M(""),window.history.pushState(null,"",W?"./#saved":"./"),window.scrollTo(0,0)}(0,vt.useEffect)(()=>{function W(){try{let Ze=JSON.parse(localStorage.getItem(a)??"[]");Array.isArray(Ze)&&i(Ze.filter($e=>typeof $e=="string"))}catch{x(!0)}}function ie(){l(location.hash==="#saved"),Le(location.hash==="#guide"),ot(),M("")}return W(),ie(),window.addEventListener("storage",W),window.addEventListener("popstate",ie),window.addEventListener("hashchange",ie),()=>{window.removeEventListener("storage",W),window.removeEventListener("popstate",ie),window.removeEventListener("hashchange",ie)}},[]);function Je(W){let ie=new Set([W,...y.find($e=>$e.id===W)?.sources??[]]),Ze=_.includes(W)?r.filter($e=>!ie.has($e)):[...r,W];i(Ze);try{localStorage.setItem(a,JSON.stringify(Ze))}catch{x(!0)}}let lt={saved:_,toggle:Je,open:M};return(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(rm,{active:s?"saved":"shop",guide:()=>Le(!0),saved:R.length,navigate:Fe}),(0,D.jsxs)("main",{children:[(0,D.jsx)("div",{className:"hero",children:(0,D.jsxs)("div",{className:"wrap heroInside",children:[(0,D.jsx)("div",{className:"eyebrow",children:s?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(fn,{size:16}),"Saved on this device"]}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(hd,{size:17}),"Stock availability"]})}),(0,D.jsxs)("h1",{children:[s?"Saved products":"Stock finder",(0,D.jsx)("span",{children:"."})]}),(0,D.jsx)(im,{q:u,set:c,placeholder:"Search by brand, product, or flavor",hero:!0})]})}),(0,D.jsxs)("section",{className:"wrap listing","aria-label":"Product availability",children:[z&&(0,D.jsx)("div",{className:"stale",children:"Saved products are available only until you close this tab."}),(0,D.jsxs)("div",{className:"catalogWarning",children:[(0,D.jsx)("strong",{children:"18+"}),(0,D.jsx)("span",{children:Sd})]}),s&&R.length>0&&(0,D.jsxs)("div",{className:"savedHint",children:[(0,D.jsx)(kl,{size:19}),(0,D.jsx)("span",{children:"Show this list to staff to check availability. Saving items does not reserve them."})]}),(0,D.jsxs)("div",{className:"controls",children:[(0,D.jsx)("div",{className:"categories","aria-label":"Product categories",children:["",...E].map(W=>(0,D.jsx)("button",{"aria-pressed":f===W,onClick:ie=>{p(W),window.innerWidth<760&&ie.currentTarget.scrollIntoView({block:"nearest",inline:"center"})},children:W||"All products"},W))}),(0,D.jsxs)("div",{className:"tools",children:[(0,D.jsxs)("button",{className:"switchWrap",role:"switch","aria-checked":A,onClick:()=>{k(!A),!A&&m.status===Nt[2]&&g({...m,status:""})},children:[(0,D.jsx)("span",{className:"switch"}),(0,D.jsx)("span",{children:"In stock only"})]}),(0,D.jsxs)("button",{className:"button filters "+(we?"applied":""),onClick:()=>b(!0),children:[(0,D.jsx)(Fs,{size:17}),"Filters ",we||""]}),(0,D.jsxs)("div",{className:"view",children:[(0,D.jsx)("button",{"aria-pressed":!v,"aria-label":"Grid view",onClick:()=>S(!1),children:(0,D.jsx)(Ei,{size:18})}),(0,D.jsx)("button",{"aria-pressed":v,"aria-label":"List view",onClick:()=>S(!0),children:(0,D.jsx)(Ri,{size:18})})]})]})]}),(u||f||A||we>0)&&(0,D.jsxs)("div",{className:"results",children:[(0,D.jsxs)("span",{role:"status",children:[ae.length," ",ae.length===1?"product":"products",m.brand&&" \xB7 "+m.brand,m.status&&" \xB7 "+m.status]}),(0,D.jsxs)("button",{className:"link",onClick:ot,children:[(0,D.jsx)(Un,{size:15}),"Clear all"]})]}),ae.length>0&&(v?(0,D.jsx)("div",{className:"flatList",children:ae.map(W=>(0,D.jsx)(wk,{item:W,showBrand:!0,...lt},W.id))}):(0,D.jsx)("div",{className:"lineGrid",children:Me.map(([W,ie])=>(0,D.jsx)(uV,{brand:W,list:ie,expand:!!(u||s||m.brand||Me.length===1),...lt},W))})),!ae.length&&(s&&!R.length?(0,D.jsx)(Lr,{saved:!0,title:"No saved products",info:"Tap the heart on a product to save it on this device.",action:"View catalog",run:()=>Fe(!1)}):y.length?(0,D.jsx)(Lr,{title:"No matches",info:"Try a different brand, product, or flavor.",action:"Clear filters",run:ot}):(0,D.jsx)(Lr,{title:"No products listed",info:"There are no visible products in this catalog yet.",action:"Refresh",run:()=>location.reload()}))]})]}),(0,D.jsx)(GA,{}),xe&&(0,D.jsx)(sV,{close:()=>{Le(!1),location.hash==="#guide"&&window.history.replaceState(null,"","./")},saved:R.length,view:Fe}),T&&(0,D.jsx)(oV,{initial:m,brands:C,apply:W=>{g(W),W.status===Nt[2]&&k(!1),b(!1)},close:()=>b(!1)}),w&&(0,D.jsx)(lV,{p:w,saved:_.includes(w.id),toggle:()=>Je(w.id),close:()=>M("")})]})}var Ar=De(sa(),1);var rx=De(Gt(),1),nx=1440*60*1e3,ix="dispo-bar-catalog:declined-until:v1";function ax(){try{let t=Number(localStorage.getItem(ix));if(Number.isFinite(t)&&t>Date.now())return t}catch{}return 0}function cV(t){try{localStorage.setItem(ix,String(t))}catch{}}function dV(t,e=Date.now()){let a=t?.at?.toMillis?.();return typeof a=="number"&&typeof t?.adult=="boolean"&&a+nx>e?{adult:t.adult,expires:a+nx}:null}function _k({content:t,checking:e,failed:a}){let[n,r]=(0,Ar.useState)(()=>Pa.currentUser?.isAnonymous?Pa.currentUser.uid:""),[i,s]=(0,Ar.useState)(n?void 0:null),[l,u]=(0,Ar.useState)(ax),[c,f]=(0,Ar.useState)("");(0,Ar.useEffect)(()=>{let m=g=>{g.key===ix&&u(A=>Math.max(A,ax()))};return window.addEventListener("storage",m),()=>window.removeEventListener("storage",m)},[]),(0,Ar.useEffect)(()=>{if(n)return Rs(dn(tn,"dispoAge",n),{includeMetadataChanges:!0},m=>{m.metadata.fromCache||m.metadata.hasPendingWrites||s(dV(m.data()))},m=>f(zs(m)))},[n]),(0,Ar.useEffect)(()=>{let m=()=>{let k=Date.now();l&&l<=k&&u(0),i&&i.expires<=k&&s(null)},g=Math.min(l||1/0,i?.expires||1/0);if(!Number.isFinite(g))return;let A=window.setTimeout(m,Math.max(0,g-Date.now()+5));return document.addEventListener("visibilitychange",m),window.addEventListener("pageshow",m),()=>{clearTimeout(A),document.removeEventListener("visibilitychange",m),window.removeEventListener("pageshow",m)}},[l,i]);async function p(m){if(!m){let k=Date.now()+nx;u(k),cV(k),n&&await U1(tn,n,!1);return}if(l>Date.now()||ax()||i?.adult===!1)return;let g=Pa.currentUser,A=g?.isAnonymous?g:(await oI(Pa)).user;if(!A.isAnonymous)throw new Error("Guest access unavailable");await U1(tn,A.uid,!0),A.uid!==n&&(s(void 0),r(A.uid))}return l||i?.adult===!1?(0,rx.jsx)(tx,{denied:!0,choose:p},"declined"):c?a(c):i===void 0?e:!n||!i?.adult||i.expires<=Date.now()?(0,rx.jsx)(tx,{choose:p},"prompt"):t(n)}Mi();var Y=De(Gt(),1),zn=document.body.dataset.view==="admin";function kr({title:t,children:e,logout:a=!1}){return(0,Y.jsx)("main",{className:"gate ageGate",children:(0,Y.jsxs)("section",{className:"accessBox",children:[(0,Y.jsxs)("div",{className:"ageBrand",children:[(0,Y.jsx)(wd,{}),(0,Y.jsx)("span",{className:"age",children:"18+"})]}),(0,Y.jsx)("h1",{children:t}),e,zn&&a&&(0,Y.jsxs)("button",{type:"button",className:"link exit",onClick:()=>{Zp()},children:[(0,Y.jsx)(Ps,{size:17}),"Sign out"]})]})})}function Ad({message:t}){return(0,Y.jsxs)(kr,{title:"Unable to connect",logout:!!Pa?.currentUser,children:[(0,Y.jsx)("p",{role:"alert",children:t}),(0,Y.jsxs)("button",{className:"button primary",onClick:()=>location.reload(),children:[(0,Y.jsx)(pd,{size:17}),"Try again"]})]})}function fV(){let[t,e]=(0,Lt.useState)(!1),[a,n]=(0,Lt.useState)("");async function r(i){if(i.preventDefault(),t)return;let s=new FormData(i.currentTarget);e(!0),n("");try{await lI(Pa,String(s.get("email")).trim(),String(s.get("password")))}catch(l){n(Sr(l))}finally{e(!1)}}return(0,Y.jsxs)(kr,{title:"Admin sign in",children:[(0,Y.jsx)("p",{children:"Use the account authorized to manage stock."}),(0,Y.jsxs)("form",{className:"form account",onSubmit:r,children:[(0,Y.jsxs)("label",{children:["Email",(0,Y.jsx)("input",{name:"email",type:"email",autoComplete:"username",required:!0,placeholder:"Email address"})]}),(0,Y.jsxs)("label",{children:["Password",(0,Y.jsx)("input",{name:"password",type:"password",autoComplete:"current-password",required:!0,placeholder:"Password"})]}),a&&(0,Y.jsx)("div",{className:"error",role:"alert",children:a}),(0,Y.jsxs)("button",{type:"submit",className:"button primary",disabled:t,children:[(0,Y.jsx)(fd,{size:17}),t?"Signing in\u2026":"Sign in",(0,Y.jsx)(Yc,{size:17})]})]})]})}function hV(){let[t,e]=(0,Lt.useState)(null),[a,n]=(0,Lt.useState)(""),[r,i]=(0,Lt.useState)(!1);async function s(c){if(c){e(null),n(""),i(!0);try{if(c.size>75e5)throw Error();e(B1(JSON.parse(await c.text())))}catch(f){n(f instanceof _r?f.message:"Choose the private Dispo Bar JSON backup.")}finally{i(!1)}}}async function l(){if(!(r||!t)){i(!0),n("");try{await VA(tn,t)}catch(c){n(c instanceof _r?c.message:Sr(c))}finally{i(!1)}}}let u=t?.events.flatMap(c=>c.sale&&!c.sale.voided?[c.sale]:[])||[];return(0,Y.jsxs)(kr,{title:"Set up inventory",logout:!0,children:[(0,Y.jsx)("p",{children:"Import your private backup once. Review the counts before saving."}),(0,Y.jsxs)("label",{className:"button chooseFile",children:[(0,Y.jsx)(vd,{size:18}),"Choose backup",(0,Y.jsx)("input",{hidden:!0,disabled:r,type:"file",accept:".json,application/json",onChange:c=>{s(c.target.files?.[0])}})]}),t&&(0,Y.jsxs)("div",{className:"summaryBox",children:[(0,Y.jsxs)("b",{children:[t.stock.rows.length," stock entries \xB7 ",t.stock.rows.reduce((c,f)=>c+f.stock,0).toLocaleString("en-PH")," units"]}),(0,Y.jsxs)("span",{children:[u.length," sales entries \xB7 ",We(u.reduce((c,f)=>c+f.quantity*f.price,0))]}),(0,Y.jsxs)("span",{children:[t.photos.length," photos \xB7 ",t.events.filter(c=>!!c.expense).length," expenses"]}),(0,Y.jsxs)("span",{children:["Snapshot taken ",new Date(t.snapshot).toLocaleString("en-PH",{timeZone:"Asia/Manila"})," PHT"]})]}),a&&(0,Y.jsx)("div",{role:"alert",className:"error",children:a}),t&&(0,Y.jsx)("button",{type:"button",className:"button primary",onClick:()=>{l()},disabled:r,children:r?"Importing\u2026":"Import inventory"})]})}function Lk({uid:t}){let[e,a]=(0,Lt.useState)(Date.now);(0,Lt.useEffect)(()=>{if(!zn)return;let c=window.setInterval(()=>a(Date.now()),3e4);return()=>clearInterval(c)},[]);let[n,r]=(0,Lt.useState)(),[i,s]=(0,Lt.useState)(""),[l,u]=(0,Lt.useState)(!1);return(0,Lt.useEffect)(()=>FA(tn,zn,r,c=>s(zn?Sr(c):zs(c)),u),[]),i?(0,Y.jsx)(Ad,{message:i}):n===void 0?(0,Y.jsxs)(kr,{title:l?"Connecting\u2026":"Opening store\u2026",logout:!0,children:[(0,Y.jsx)("p",{children:"Checking the latest records."}),l&&(0,Y.jsx)("button",{className:"button",onClick:()=>location.reload(),children:"Reconnect"})]}):n===null?zn?(0,Y.jsx)(hV,{}):(0,Y.jsx)(kr,{title:"Catalog coming soon",children:(0,Y.jsx)("p",{children:"The product list is being prepared. It will appear here automatically when ready."})}):(0,Y.jsxs)(Y.Fragment,{children:[l&&(0,Y.jsx)("div",{role:"alert",className:"offlineNotice",children:"Reconnecting. Stock may be out of date."}),zn?(0,Y.jsx)(bk,{initial:{...n,now:Math.max(n.now,e)},account:t}):(0,Y.jsx)(Sk,{initial:n,account:t})]})}function pV({user:t}){let[e,a]=(0,Lt.useState)(),[n,r]=(0,Lt.useState)("");return(0,Lt.useEffect)(()=>Rs(dn(tn,"dispoAccess",t.uid),{includeMetadataChanges:!0},i=>{i.metadata.fromCache||a(i.data()?.role||"none")},i=>r(Sr(i))),[t.uid]),n?(0,Y.jsx)(Ad,{message:n}):e?e!=="admin"?(0,Y.jsx)(kr,{title:"Access required",logout:!0,children:(0,Y.jsx)("p",{children:"This account has no access to this page. Contact the store owner."})}):(0,Y.jsx)(Lk,{uid:t.uid}):(0,Y.jsx)(kr,{title:"Checking access\u2026",logout:!0,children:(0,Y.jsx)("p",{children:"Connecting to the store."})})}function mV(){let[t,e]=(0,Lt.useState)(()=>Pa.currentUser),[a,n]=(0,Lt.useState)("");return(0,Lt.useEffect)(()=>uI(Pa,e,r=>n(Sr(r))),[]),a?(0,Y.jsx)(Ad,{message:a}):t&&!t.isAnonymous?(0,Y.jsx)(pV,{user:t},t.uid):(0,Y.jsx)(fV,{})}var sx=(0,Ck.createRoot)(document.getElementById("app"));CA()?LA(zn).then(()=>sx.render(zn?(0,Y.jsx)(mV,{}):(0,Y.jsx)(_k,{checking:(0,Y.jsx)(kr,{title:"Opening catalog\u2026",children:(0,Y.jsx)("p",{children:"Checking availability."})}),failed:t=>(0,Y.jsx)(Ad,{message:t}),content:t=>(0,Y.jsx)(Lk,{uid:t},t)}))).catch(t=>sx.render((0,Y.jsx)(Ad,{message:zn?Sr(t):zs(t)}))):sx.render((0,Y.jsxs)(kr,{title:"Firebase setup required",children:[(0,Y.jsx)("p",{children:"The store is not connected yet."}),zn&&(0,Y.jsx)("p",{children:"Paste the Web app settings into firebase-config.js, then refresh this page."})]}));})();
