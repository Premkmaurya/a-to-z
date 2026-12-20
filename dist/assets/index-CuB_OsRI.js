(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function a(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=a(u);fetch(u.href,f)}})();var kh={exports:{}},el={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ov;function rE(){if(ov)return el;ov=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function a(s,u,f){var d=null;if(f!==void 0&&(d=""+f),u.key!==void 0&&(d=""+u.key),"key"in u){f={};for(var h in u)h!=="key"&&(f[h]=u[h])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:d,ref:u!==void 0?u:null,props:f}}return el.Fragment=n,el.jsx=a,el.jsxs=a,el}var lv;function sE(){return lv||(lv=1,kh.exports=rE()),kh.exports}var V=sE(),Yh={exports:{}},le={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var uv;function oE(){if(uv)return le;uv=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),_=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),E=Symbol.iterator;function A(D){return D===null||typeof D!="object"?null:(D=E&&D[E]||D["@@iterator"],typeof D=="function"?D:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,S={};function z(D,Q,St){this.props=D,this.context=Q,this.refs=S,this.updater=St||T}z.prototype.isReactComponent={},z.prototype.setState=function(D,Q){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,Q,"setState")},z.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function w(){}w.prototype=z.prototype;function U(D,Q,St){this.props=D,this.context=Q,this.refs=S,this.updater=St||T}var q=U.prototype=new w;q.constructor=U,y(q,z.prototype),q.isPureReactComponent=!0;var B=Array.isArray;function O(){}var at={H:null,A:null,T:null,S:null},R=Object.prototype.hasOwnProperty;function N(D,Q,St){var vt=St.ref;return{$$typeof:o,type:D,key:Q,ref:vt!==void 0?vt:null,props:St}}function ot(D,Q){return N(D.type,Q,D.props)}function lt(D){return typeof D=="object"&&D!==null&&D.$$typeof===o}function _t(D){var Q={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(St){return Q[St]})}var H=/\/+/g;function K(D,Q){return typeof D=="object"&&D!==null&&D.key!=null?_t(""+D.key):Q.toString(36)}function F(D){switch(D.status){case"fulfilled":return D.value;case"rejected":throw D.reason;default:switch(typeof D.status=="string"?D.then(O,O):(D.status="pending",D.then(function(Q){D.status==="pending"&&(D.status="fulfilled",D.value=Q)},function(Q){D.status==="pending"&&(D.status="rejected",D.reason=Q)})),D.status){case"fulfilled":return D.value;case"rejected":throw D.reason}}throw D}function it(D,Q,St,vt,Ot){var Pt=typeof D;(Pt==="undefined"||Pt==="boolean")&&(D=null);var wt=!1;if(D===null)wt=!0;else switch(Pt){case"bigint":case"string":case"number":wt=!0;break;case"object":switch(D.$$typeof){case o:case n:wt=!0;break;case v:return wt=D._init,it(wt(D._payload),Q,St,vt,Ot)}}if(wt)return Ot=Ot(D),wt=vt===""?"."+K(D,0):vt,B(Ot)?(St="",wt!=null&&(St=wt.replace(H,"$&/")+"/"),it(Ot,Q,St,"",function(je){return je})):Ot!=null&&(lt(Ot)&&(Ot=ot(Ot,St+(Ot.key==null||D&&D.key===Ot.key?"":(""+Ot.key).replace(H,"$&/")+"/")+wt)),Q.push(Ot)),1;wt=0;var Tt=vt===""?".":vt+":";if(B(D))for(var X=0;X<D.length;X++)vt=D[X],Pt=Tt+K(vt,X),wt+=it(vt,Q,St,Pt,Ot);else if(X=A(D),typeof X=="function")for(D=X.call(D),X=0;!(vt=D.next()).done;)vt=vt.value,Pt=Tt+K(vt,X++),wt+=it(vt,Q,St,Pt,Ot);else if(Pt==="object"){if(typeof D.then=="function")return it(F(D),Q,St,vt,Ot);throw Q=String(D),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.")}return wt}function tt(D,Q,St){if(D==null)return D;var vt=[],Ot=0;return it(D,vt,"","",function(Pt){return Q.call(St,Pt,Ot++)}),vt}function ft(D){if(D._status===-1){var Q=D._result,St=Q();St.then(function(vt){(D._status===0||D._status===-1)&&(D._status=1,D._result=vt,St.status===void 0&&(St.status="fulfilled",St.value=vt))},function(vt){(D._status===0||D._status===-1)&&(D._status=2,D._result=vt,St.status===void 0&&(St.status="rejected",St.reason=vt))}),D._status===-1&&(D._status=0,D._result=St)}if(D._status===1)return D._result.default;throw D._result}var ht=typeof reportError=="function"?reportError:function(D){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof D=="object"&&D!==null&&typeof D.message=="string"?String(D.message):String(D),error:D});if(!window.dispatchEvent(Q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",D);return}console.error(D)};function Mt(D){var Q=at.T,St={};St.types=Q!==null?Q.types:null,at.T=St;try{var vt=D(),Ot=at.S;Ot!==null&&Ot(St,vt),typeof vt=="object"&&vt!==null&&typeof vt.then=="function"&&vt.then(O,ht)}catch(Pt){ht(Pt)}finally{Q!==null&&St.types!==null&&(Q.types=St.types),at.T=Q}}function bt(D){var Q=at.T;if(Q!==null){var St=Q.types;St===null?Q.types=[D]:St.indexOf(D)===-1&&St.push(D)}else Mt(bt.bind(null,D))}var ct={map:tt,forEach:function(D,Q,St){tt(D,function(){Q.apply(this,arguments)},St)},count:function(D){var Q=0;return tt(D,function(){Q++}),Q},toArray:function(D){return tt(D,function(Q){return Q})||[]},only:function(D){if(!lt(D))throw Error("React.Children.only expected to receive a single React element child.");return D}};return le.Activity=m,le.Children=ct,le.Component=z,le.Fragment=a,le.Profiler=u,le.PureComponent=U,le.StrictMode=s,le.Suspense=p,le.ViewTransition=x,le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=at,le.__COMPILER_RUNTIME={__proto__:null,c:function(D){return at.H.useMemoCache(D)}},le.addTransitionType=bt,le.cache=function(D){return function(){return D.apply(null,arguments)}},le.cacheSignal=function(){return null},le.cloneElement=function(D,Q,St){if(D==null)throw Error("The argument must be a React element, but you passed "+D+".");var vt=y({},D.props),Ot=D.key;if(Q!=null)for(Pt in Q.key!==void 0&&(Ot=""+Q.key),Q)!R.call(Q,Pt)||Pt==="key"||Pt==="__self"||Pt==="__source"||Pt==="ref"&&Q.ref===void 0||(vt[Pt]=Q[Pt]);var Pt=arguments.length-2;if(Pt===1)vt.children=St;else if(1<Pt){for(var wt=Array(Pt),Tt=0;Tt<Pt;Tt++)wt[Tt]=arguments[Tt+2];vt.children=wt}return N(D.type,Ot,vt)},le.createContext=function(D){return D={$$typeof:d,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null},D.Provider=D,D.Consumer={$$typeof:f,_context:D},D},le.createElement=function(D,Q,St){var vt,Ot={},Pt=null;if(Q!=null)for(vt in Q.key!==void 0&&(Pt=""+Q.key),Q)R.call(Q,vt)&&vt!=="key"&&vt!=="__self"&&vt!=="__source"&&(Ot[vt]=Q[vt]);var wt=arguments.length-2;if(wt===1)Ot.children=St;else if(1<wt){for(var Tt=Array(wt),X=0;X<wt;X++)Tt[X]=arguments[X+2];Ot.children=Tt}if(D&&D.defaultProps)for(vt in wt=D.defaultProps,wt)Ot[vt]===void 0&&(Ot[vt]=wt[vt]);return N(D,Pt,Ot)},le.createRef=function(){return{current:null}},le.forwardRef=function(D){return{$$typeof:h,render:D}},le.isValidElement=lt,le.lazy=function(D){return{$$typeof:v,_payload:{_status:-1,_result:D},_init:ft}},le.memo=function(D,Q){return{$$typeof:_,type:D,compare:Q===void 0?null:Q}},le.startTransition=Mt,le.unstable_useCacheRefresh=function(){return at.H.useCacheRefresh()},le.use=function(D){return at.H.use(D)},le.useActionState=function(D,Q,St){return at.H.useActionState(D,Q,St)},le.useCallback=function(D,Q){return at.H.useCallback(D,Q)},le.useContext=function(D){return at.H.useContext(D)},le.useDebugValue=function(){},le.useDeferredValue=function(D,Q){return at.H.useDeferredValue(D,Q)},le.useEffect=function(D,Q){return at.H.useEffect(D,Q)},le.useEffectEvent=function(D){return at.H.useEffectEvent(D)},le.useId=function(){return at.H.useId()},le.useImperativeHandle=function(D,Q,St){return at.H.useImperativeHandle(D,Q,St)},le.useInsertionEffect=function(D,Q){return at.H.useInsertionEffect(D,Q)},le.useLayoutEffect=function(D,Q){return at.H.useLayoutEffect(D,Q)},le.useMemo=function(D,Q){return at.H.useMemo(D,Q)},le.useOptimistic=function(D,Q){return at.H.useOptimistic(D,Q)},le.useReducer=function(D,Q,St){return at.H.useReducer(D,Q,St)},le.useRef=function(D){return at.H.useRef(D)},le.useState=function(D){return at.H.useState(D)},le.useSyncExternalStore=function(D,Q,St){return at.H.useSyncExternalStore(D,Q,St)},le.useTransition=function(){return at.H.useTransition()},le.version="19.3.1",le}var cv;function qd(){return cv||(cv=1,Yh.exports=oE()),Yh.exports}var ce=qd(),jh={exports:{}},nl={},Zh={exports:{}},Kh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fv;function lE(){return fv||(fv=1,(function(o){function n(F,it){var tt=F.length;F.push(it);t:for(;0<tt;){var ft=tt-1>>>1,ht=F[ft];if(0<u(ht,it))F[ft]=it,F[tt]=ht,tt=ft;else break t}}function a(F){return F.length===0?null:F[0]}function s(F){if(F.length===0)return null;var it=F[0],tt=F.pop();if(tt!==it){F[0]=tt;t:for(var ft=0,ht=F.length,Mt=ht>>>1;ft<Mt;){var bt=2*(ft+1)-1,ct=F[bt],D=bt+1,Q=F[D];if(0>u(ct,tt))D<ht&&0>u(Q,ct)?(F[ft]=Q,F[D]=tt,ft=D):(F[ft]=ct,F[bt]=tt,ft=bt);else if(D<ht&&0>u(Q,tt))F[ft]=Q,F[D]=tt,ft=D;else break t}}return it}function u(F,it){var tt=F.sortIndex-it.sortIndex;return tt!==0?tt:F.id-it.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var p=[],_=[],v=1,m=null,x=3,E=!1,A=!1,T=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,z=typeof clearTimeout=="function"?clearTimeout:null,w=typeof setImmediate<"u"?setImmediate:null;function U(F){for(var it=a(_);it!==null;){if(it.callback===null)s(_);else if(it.startTime<=F)s(_),it.sortIndex=it.expirationTime,n(p,it);else break;it=a(_)}}function q(F){if(T=!1,U(F),!A)if(a(p)!==null)A=!0,B||(B=!0,lt());else{var it=a(_);it!==null&&K(q,it.startTime-F)}}var B=!1,O=-1,at=5,R=-1;function N(){return y?!0:!(o.unstable_now()-R<at)}function ot(){if(y=!1,B){var F=o.unstable_now();R=F;var it=!0;try{t:{A=!1,T&&(T=!1,z(O),O=-1),E=!0;var tt=x;try{e:{for(U(F),m=a(p);m!==null&&!(m.expirationTime>F&&N());){var ft=m.callback;if(typeof ft=="function"){m.callback=null,x=m.priorityLevel;var ht=ft(m.expirationTime<=F);if(F=o.unstable_now(),typeof ht=="function"){m.callback=ht,U(F),it=!0;break e}m===a(p)&&s(p),U(F)}else s(p);m=a(p)}if(m!==null)it=!0;else{var Mt=a(_);Mt!==null&&K(q,Mt.startTime-F),it=!1}}break t}finally{m=null,x=tt,E=!1}it=void 0}}finally{it?lt():B=!1}}}var lt;if(typeof w=="function")lt=function(){w(ot)};else if(typeof MessageChannel<"u"){var _t=new MessageChannel,H=_t.port2;_t.port1.onmessage=ot,lt=function(){H.postMessage(null)}}else lt=function(){S(ot,0)};function K(F,it){O=S(function(){F(o.unstable_now())},it)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(F){F.callback=null},o.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):at=0<F?Math.floor(1e3/F):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(F){switch(x){case 1:case 2:case 3:var it=3;break;default:it=x}var tt=x;x=it;try{return F()}finally{x=tt}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(F,it){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var tt=x;x=F;try{return it()}finally{x=tt}},o.unstable_scheduleCallback=function(F,it,tt){var ft=o.unstable_now();switch(typeof tt=="object"&&tt!==null?(tt=tt.delay,tt=typeof tt=="number"&&0<tt?ft+tt:ft):tt=ft,F){case 1:var ht=-1;break;case 2:ht=250;break;case 5:ht=1073741823;break;case 4:ht=1e4;break;default:ht=5e3}return ht=tt+ht,F={id:v++,callback:it,priorityLevel:F,startTime:tt,expirationTime:ht,sortIndex:-1},tt>ft?(F.sortIndex=tt,n(_,F),a(p)===null&&F===a(_)&&(T?(z(O),O=-1):T=!0,K(q,tt-ft))):(F.sortIndex=ht,n(p,F),A||E||(A=!0,B||(B=!0,lt()))),F},o.unstable_shouldYield=N,o.unstable_wrapCallback=function(F){var it=x;return function(){var tt=x;x=it;try{return F.apply(this,arguments)}finally{x=tt}}}})(Kh)),Kh}var hv;function uE(){return hv||(hv=1,Zh.exports=lE()),Zh.exports}var Qh={exports:{}},wn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dv;function cE(){if(dv)return wn;dv=1;var o=qd();function n(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)m+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(n(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,m,x){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:E==null?null:E===d?d:""+E,children:v,containerInfo:m,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function _(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return wn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,wn.browser=function(v){return{$$typeof:f,_reason:v}},wn.createPortal=function(v,m){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(n(299));return h(v,m,null,x)},wn.flushSync=function(v){var m=p.T,x=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=m,s.p=x,s.d.f()}},wn.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(v,m))},wn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},wn.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var x=m.as,E=_(x,m.crossOrigin),A=typeof m.integrity=="string"?m.integrity:void 0,T=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;x==="style"?s.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:E,integrity:A,fetchPriority:T}):x==="script"&&s.d.X(v,{crossOrigin:E,integrity:A,fetchPriority:T,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},wn.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var x=_(m.as,m.crossOrigin);s.d.M(v,{crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(v)},wn.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var x=m.as,E=_(x,m.crossOrigin);s.d.L(v,x,{crossOrigin:E,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},wn.preloadModule=function(v,m){if(typeof v=="string")if(m){var x=_(m.as,m.crossOrigin);s.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(v)},wn.requestFormReset=function(v){s.d.r(v)},wn.unstable_batchedUpdates=function(v,m){return v(m)},wn.useFormState=function(v,m,x){return p.H.useFormState(v,m,x)},wn.useFormStatus=function(){return p.H.useHostTransitionStatus()},wn.version="19.3.1",wn}var pv;function fE(){if(pv)return Qh.exports;pv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),Qh.exports=cE(),Qh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mv;function hE(){if(mv)return nl;mv=1;var o=uE(),n=qd(),a=fE();function s(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)e+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var e=t,i=e;i&&!i.alternate;)e=i,(e.flags&4098)!==0&&(t=e.return),i=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function d(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function h(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(s(188))}function _(t){var e=t.alternate;if(!e){if(e=f(t),e===null)throw Error(s(188));return e!==t?null:t}for(var i=t,r=e;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return p(l),t;if(c===r)return p(l),e;c=c.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=c;else{for(var g=!1,M=l.child;M;){if(M===i){g=!0,i=l,r=c;break}if(M===r){g=!0,r=l,i=c;break}M=M.sibling}if(!g){for(M=c.child;M;){if(M===i){g=!0,i=c,r=l;break}if(M===r){g=!0,r=c,i=l;break}M=M.sibling}if(!g)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:e}function v(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=v(t),e!==null)return e;t=t.sibling}return null}function m(t,e,i,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&m(t.child,e,i,r,l,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function E(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function A(t){var e=[null,null],i=x(t);return i===null||T(e,t,i.child,{foundSelf:!1}),e}function T(t,e,i,r){for(;i!==null;){if(i===e)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&T(t,e,i.child,r))return!0;i=i.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,z=null;function w(t,e,i){return t===i?!0:t===e?(S=t,!0):!1}function U(t,e,i){return t===i?(z=t,!1):t===e?(z!==null&&(S=t),!0):!1}function q(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function B(t,e,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var c=e;c;c=i(c))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)e=i(e),l--;for(;r--;){if(t===e||e!==null&&t===e.alternate)return t;t=i(t),e=i(e)}return null}var O=Object.assign,at=Symbol.for("react.element"),R=Symbol.for("react.transitional.element"),N=Symbol.for("react.portal"),ot=Symbol.for("react.fragment"),lt=Symbol.for("react.strict_mode"),_t=Symbol.for("react.profiler"),H=Symbol.for("react.consumer"),K=Symbol.for("react.context"),F=Symbol.for("react.forward_ref"),it=Symbol.for("react.suspense"),tt=Symbol.for("react.suspense_list"),ft=Symbol.for("react.memo"),ht=Symbol.for("react.lazy"),Mt=Symbol.for("react.activity"),bt=Symbol.for("react.legacy_hidden"),ct=Symbol.for("react.memo_cache_sentinel"),D=Symbol.for("react.view_transition"),Q=Symbol.for("react.recoverable"),St=Symbol.iterator;function vt(t){return t===null||typeof t!="object"?null:(t=St&&t[St]||t["@@iterator"],typeof t=="function"?t:null)}var Ot=Symbol.for("react.client.reference");function Pt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Ot?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ot:return"Fragment";case _t:return"Profiler";case lt:return"StrictMode";case it:return"Suspense";case tt:return"SuspenseList";case Mt:return"Activity";case D:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case N:return"Portal";case K:return t.displayName||"Context";case H:return(t._context.displayName||"Context")+".Consumer";case F:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ft:return e=t.displayName||null,e!==null?e:Pt(t.type)||"Memo";case ht:e=t._payload,t=t._init;try{return Pt(t(e))}catch{}}return null}var wt=Array.isArray,Tt=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,je={pending:!1,data:null,method:null,action:null},Zt=[],Qt=-1;function It(t){return{current:t}}function fe(t){0>Qt||(t.current=Zt[Qt],Zt[Qt]=null,Qt--)}function Ft(t,e){Qt++,Zt[Qt]=t.current,t.current=e}var L=It(null),b=It(null),Z=It(null),xt=It(null);function gt(t,e){switch(Ft(Z,e),Ft(b,t),Ft(L,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?g_(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=g_(e),t=__(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}fe(L),Ft(L,t)}function mt(){fe(L),fe(b),fe(Z)}function Bt(t){var e=t.memoizedState;e!==null&&(zs._currentValue=e.memoizedState,Ft(xt,t)),e=L.current;var i=__(e,t.type);e!==i&&(Ft(b,t),Ft(L,i))}function Lt(t){b.current===t&&(fe(L),fe(b)),xt.current===t&&(fe(xt),zs._currentValue=je)}var Gt,Jt;function ie(t){if(Gt===void 0)try{throw Error()}catch(i){var e=i.stack.trim().match(/\n( *(at )?)/);Gt=e&&e[1]||"",Jt=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Gt+t+Jt}var Et=!1;function ve(t,e){if(!t||Et)return"";Et=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(e){var pt=function(){throw Error()};if(Object.defineProperty(pt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(pt,[])}catch(Dt){var W=Dt}Reflect.construct(t,[],pt)}else{try{pt.call()}catch(Dt){W=Dt}pt=!1;try{var $=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),pt=!0,new t}finally{pt&&($!==void 0?Object.defineProperty(t.prototype,"props",$):delete t.prototype.props)}}}else{try{throw Error()}catch(Dt){W=Dt}(pt=t())&&typeof pt.catch=="function"&&pt.catch(function(){})}}catch(Dt){if(Dt&&W&&typeof Dt.stack=="string")return[Dt.stack,W.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),g=c[0],M=c[1];if(g&&M){var P=g.split(`
`),Y=M.split(`
`);for(l=r=0;r<P.length&&!P[r].includes("DetermineComponentFrameRoot");)r++;for(;l<Y.length&&!Y[l].includes("DetermineComponentFrameRoot");)l++;if(r===P.length||l===Y.length)for(r=P.length-1,l=Y.length-1;1<=r&&0<=l&&P[r]!==Y[l];)l--;for(;1<=r&&0<=l;r--,l--)if(P[r]!==Y[l]){if(r!==1||l!==1)do if(r--,l--,0>l||P[r]!==Y[l]){var et=`
`+P[r].replace(" at new "," at ");return t.displayName&&et.includes("<anonymous>")&&(et=et.replace("<anonymous>",t.displayName)),et}while(1<=r&&0<=l);break}}}finally{Et=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?ie(i):""}function he(t,e){switch(t.tag){case 26:case 27:case 5:return ie(t.type);case 16:return ie("Lazy");case 13:return t.child!==e&&e!==null?ie("Suspense Fallback"):ie("Suspense");case 19:return ie("SuspenseList");case 0:case 15:return ve(t.type,!1);case 11:return ve(t.type.render,!1);case 1:return ve(t.type,!0);case 31:return ie("Activity");case 30:return ie("ViewTransition");default:return""}}function $t(t){try{var e="",i=null;do e+=he(t,i),i=t,t=t.return;while(t);return e}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var qt=Object.prototype.hasOwnProperty,Vt=o.unstable_scheduleCallback,oe=o.unstable_cancelCallback,we=o.unstable_shouldYield,Se=o.unstable_requestPaint,Kt=o.unstable_now,At=o.unstable_getCurrentPriorityLevel,G=o.unstable_ImmediatePriority,Nt=o.unstable_UserBlockingPriority,Rt=o.unstable_NormalPriority,te=o.unstable_LowPriority,Yt=o.unstable_IdlePriority,Pe=o.log,Ne=o.unstable_setDisableYieldValue,Ze=null,Le=null;function Te(t){if(typeof Pe=="function"&&Ne(t),Le&&typeof Le.setStrictMode=="function")try{Le.setStrictMode(Ze,t)}catch{}}var ze=Math.clz32?Math.clz32:Kr,Un=Math.log,dr=Math.LN2;function Kr(t){return t>>>=0,t===0?32:31-(Un(t)/dr|0)|0}var yt=256,zt=262144,Ct=4194304;function ee(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function xe(t,e,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var M=r&134217727;return M!==0?(r=M&~c,r!==0?l=ee(r):(g&=M,g!==0?l=ee(g):i||(i=M&~t,i!==0&&(l=ee(i))))):(M=r&~c,M!==0?l=ee(M):g!==0?l=ee(g):i||(i=r&~t,i!==0&&(l=ee(i)))),l===0?0:e!==0&&e!==l&&(e&c)===0&&(c=l&-l,i=e&-e,c>=i||c===32&&(i&4194048)!==0)?e:l}function Xe(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function fn(t,e){(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var r=31-ze(i),l=1<<r;e|=t[r],i&=~l}return e}function On(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function C(){var t=Ct;return Ct<<=1,(Ct&62914560)===0&&(Ct=4194304),t}function j(t){for(var e=[],i=0;31>i;i++)e.push(t);return e}function nt(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ut(t,e,i,r,l,c){var g=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var M=t.entanglements,P=t.expirationTimes,Y=t.hiddenUpdates;for(i=g&~i;0<i;){var et=31-ze(i),pt=1<<et;M[et]=0,P[et]=-1;var W=Y[et];if(W!==null)for(Y[et]=null,et=0;et<W.length;et++){var $=W[et];$!==null&&($.lane&=-536870913)}i&=~pt}r!==0&&rt(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(g&~e))}function rt(t,e,i){t.pendingLanes|=e,t.suspendedLanes&=~e;var r=31-ze(e);t.entangledLanes|=e,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function Ht(t,e){var i=t.entangledLanes|=e;for(t=t.entanglements;i;){var r=31-ze(i),l=1<<r;l&e|t[r]&e&&(t[r]|=e),i&=~l}}function kt(t,e){var i=e&-e;return i=(i&42)!==0?1:ne(i),(i&(t.suspendedLanes|e))!==0?0:i}function ne(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function se(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function de(){var t=X.p;return t!==0?t:(t=window.event,t===void 0?32:tv(t.type))}function ue(t,e){var i=X.p;try{return X.p=t,e()}finally{X.p=i}}var ae=Math.random().toString(36).slice(2),ye="__reactFiber$"+ae,We="__reactProps$"+ae,$e="__reactContainer$"+ae,mi="__reactEvents$"+ae,tn="__reactListeners$"+ae,ge="__reactHandles$"+ae,Qr="__reactResources$"+ae,qe="__reactMarker$"+ae,gi="__reactLoad$"+ae;function pr(t){delete t[ye],delete t[We],delete t[tn],delete t[ge]}function ni(t){var e;if(e=t[ye])return e;for(var i=t.parentNode;i;){if(e=i[$e]||i[ye]){if(i=e.alternate,e.child!==null||i!==null&&i.child!==null)for(t=O_(t);t!==null;){if(i=t[ye])return i;t=O_(t)}return e}t=i,i=t.parentNode}return null}function Xi(t){if(t=t[ye]||t[$e]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function sn(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(s(33))}function jn(t){var e=t[Qr];return e||(e=t[Qr]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function on(t){t[qe]=!0}function Hn(t){t[gi]=void 0}var Jr=new Set,Sl={};function Wi(t,e){$r(t,e),$r(t+"Capture",e)}function $r(t,e){for(Sl[t]=e,t=0;t<e.length;t++)Jr.add(e[t])}var MS=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),tp={},ep={};function TS(t){return qt.call(ep,t)?!0:qt.call(tp,t)?!1:MS.test(t)?ep[t]=!0:(tp[t]=!0,!1)}var Ue=!1;function np(){var t=Ue;return Ue=!1,t}function xl(t,e,i){if(TS(e))if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var r=e.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,i)}}function yl(t,e,i){if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,i)}}function aa(t,e,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(e,i,r)}}function ii(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function ip(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function bS(t,e,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(g){i=""+g,c.call(this,g)}}),Object.defineProperty(t,e,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(g){i=""+g},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function yc(t){if(!t._valueTracker){var e=ip(t)?"checked":"value";t._valueTracker=bS(t,e,""+t[e])}}function ap(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var i=e.getValue(),r="";return t&&(r=ip(t)?t.checked?"true":"false":t.value),t=r,t!==i?(e.setValue(t),!0):!1}var AS=/[\n"\\]/g;function _i(t){return t.replace(AS,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Ec(t,e,i,r,l,c,g,M){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),e!=null?g==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+ii(e)):t.value!==""+ii(e)&&(t.value=""+ii(e)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),e!=null?g==="number"&&t.value==e?Mc(t,ii(t.value)):Mc(t,ii(e)):i!=null?Mc(t,ii(i)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"?t.name=""+ii(M):t.removeAttribute("name")}function rp(t,e,i,r,l,c,g,M){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),e!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){yc(t);return}i=i!=null?""+ii(i):"",e=e!=null?""+ii(e):i,M||e===t.value||(t.value=e),t.defaultValue=e}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=M?t.checked:!!r,t.defaultChecked=!!r,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),yc(t)}function Mc(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function ts(t,e,i,r){if(t=t.options,e){e={};for(var l=0;l<i.length;l++)e["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=e.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+ii(i),e=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function sp(t,e,i){if(e!=null&&(e=""+ii(e),e!==t.value&&(t.value=e),i==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=i!=null?""+ii(i):""}function op(t,e,i,r){if(e==null){if(r!=null){if(i!=null)throw Error(s(92));if(wt(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),e=i}i=ii(e),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),yc(t)}function es(t,e){if(e){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=e;return}}t.textContent=e}var RS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function lp(t,e,i){var r=e.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":r?t.setProperty(e,i):typeof i!="number"||i===0||RS.has(e)?e==="float"?t.cssFloat=i:t[e]=(""+i).trim():t[e]=i+"px"}function up(t,e,i){if(e!=null&&typeof e!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||e!=null&&e.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ue=!0);for(var l in e)r=e[l],e.hasOwnProperty(l)&&i[l]!==r&&(lp(t,l,r),Ue=!0)}else for(var c in e)e.hasOwnProperty(c)&&lp(t,c,e[c])}function Tc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var CS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),wS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function El(t){return wS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function qi(){}var bc=null;function Ac(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ns=null,is=null;function cp(t){var e=Xi(t);if(e&&(t=e.stateNode)){var i=t[We]||null;t:switch(t=e.stateNode,e.type){case"input":if(Ec(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),e=i.name,i.type==="radio"&&e!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+_i(""+e)+'"][type="radio"]'),e=0;e<i.length;e++){var r=i[e];if(r!==t&&r.form===t.form){var l=r[We]||null;if(!l)throw Error(s(90));Ec(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<i.length;e++)r=i[e],r.form===t.form&&ap(r)}break t;case"textarea":sp(t,i.value,i.defaultValue);break t;case"select":e=i.value,e!=null&&ts(t,!!i.multiple,e,!1)}}}var Rc=!1;function fp(t,e,i){if(Rc)return t(e,i);Rc=!0;try{var r=t(e);return r}finally{if(Rc=!1,(ns!==null||is!==null)&&(Eu(),ns&&(e=ns,t=is,is=ns=null,cp(e),t)))for(e=0;e<t.length;e++)cp(t[e])}}function ho(t,e){var i=t.stateNode;if(i===null)return null;var r=i[We]||null;if(r===null)return null;i=r[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,e,typeof i));return i}var ra=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Cc=!1;if(ra)try{var po={};Object.defineProperty(po,"passive",{get:function(){Cc=!0}}),window.addEventListener("test",po,po),window.removeEventListener("test",po,po)}catch{Cc=!1}var La=null,wc=null,Ml=null;function hp(){if(Ml)return Ml;var t,e=wc,i=e.length,r,l="value"in La?La.value:La.textContent,c=l.length;for(t=0;t<i&&e[t]===l[t];t++);var g=i-t;for(r=1;r<=g&&e[i-r]===l[c-r];r++);return Ml=l.slice(t,1<r?1-r:void 0)}function Tl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function bl(){return!0}function dp(){return!1}function Fn(t){function e(i,r,l,c,g){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=g,this.currentTarget=null;for(var M in t)t.hasOwnProperty(M)&&(i=t[M],this[M]=i?i(c):c[M]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?bl:dp,this.isPropagationStopped=dp,this}return O(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=bl)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=bl)},persist:function(){},isPersistent:bl}),e}var Na={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Al=Fn(Na),mo=O({},Na,{view:0,detail:0}),DS=Fn(mo),Dc,Lc,go,Rl=O({},mo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Uc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==go&&(go&&t.type==="mousemove"?(Dc=t.screenX-go.screenX,Lc=t.screenY-go.screenY):Lc=Dc=0,go=t),Dc)},movementY:function(t){return"movementY"in t?t.movementY:Lc}}),pp=Fn(Rl),LS=O({},Rl,{dataTransfer:0}),NS=Fn(LS),US=O({},mo,{relatedTarget:0}),Nc=Fn(US),OS=O({},Na,{animationName:0,elapsedTime:0,pseudoElement:0}),PS=Fn(OS),zS=O({},Na,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),BS=Fn(zS),IS=O({},Na,{data:0}),mp=Fn(IS),HS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},FS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},GS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function VS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=GS[t])?!!e[t]:!1}function Uc(){return VS}var XS=O({},mo,{key:function(t){if(t.key){var e=HS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Tl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?FS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Uc,charCode:function(t){return t.type==="keypress"?Tl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Tl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),WS=Fn(XS),qS=O({},Rl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gp=Fn(qS),kS=O({},Na,{submitter:0}),YS=Fn(kS),jS=O({},mo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Uc}),ZS=Fn(jS),KS=O({},Na,{propertyName:0,elapsedTime:0,pseudoElement:0}),QS=Fn(KS),JS=O({},Rl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),$S=Fn(JS),tx=O({},Na,{newState:0,oldState:0,source:0}),ex=Fn(tx),nx=[9,13,27,32],Oc=ra&&"CompositionEvent"in window,_o=null;ra&&"documentMode"in document&&(_o=document.documentMode);var ix=ra&&"TextEvent"in window&&!_o,_p=ra&&(!Oc||_o&&8<_o&&11>=_o),vp=" ",Sp=!1;function xp(t,e){switch(t){case"keyup":return nx.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function yp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var as=!1;function ax(t,e){switch(t){case"compositionend":return yp(e);case"keypress":return e.which!==32?null:(Sp=!0,vp);case"textInput":return t=e.data,t===vp&&Sp?null:t;default:return null}}function rx(t,e){if(as)return t==="compositionend"||!Oc&&xp(t,e)?(t=hp(),Ml=wc=La=null,as=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return _p&&e.locale!=="ko"?null:e.data;default:return null}}var sx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ep(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!sx[t.type]:e==="textarea"}function Mp(t,e,i,r){ns?is?is.push(r):is=[r]:ns=r,e=Cu(e,"onChange"),0<e.length&&(i=new Al("onChange","change",null,i,r),t.push({event:i,listeners:e}))}var vo=null,So=null;function ox(t){c_(t,0)}function Cl(t){var e=sn(t);if(ap(e))return t}function Tp(t,e){if(t==="change")return e}var bp=!1;if(ra){var Pc;if(ra){var zc="oninput"in document;if(!zc){var Ap=document.createElement("div");Ap.setAttribute("oninput","return;"),zc=typeof Ap.oninput=="function"}Pc=zc}else Pc=!1;bp=Pc&&(!document.documentMode||9<document.documentMode)}function Rp(){vo&&(vo.detachEvent("onpropertychange",Cp),So=vo=null)}function Cp(t){if(t.propertyName==="value"&&Cl(So)){var e=[];Mp(e,So,t,Ac(t)),fp(ox,e)}}function lx(t,e,i){t==="focusin"?(Rp(),vo=e,So=i,vo.attachEvent("onpropertychange",Cp)):t==="focusout"&&Rp()}function ux(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Cl(So)}function cx(t,e){if(t==="click")return Cl(e)}function fx(t,e){if(t==="input"||t==="change")return Cl(e)}function hx(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ai=typeof Object.is=="function"?Object.is:hx;function xo(t,e){if(ai(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var i=Object.keys(t),r=Object.keys(e);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!qt.call(e,l)||!ai(t[l],e[l]))return!1}return!0}function Bc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function wp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Dp(t,e){var i=wp(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=e&&r>=e)return{node:i,offset:e-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=wp(i)}}function Lp(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Lp(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Np(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Bc(t.document);e instanceof t.HTMLIFrameElement;){try{var i=typeof e.contentWindow.location.href=="string"}catch{i=!1}if(i)t=e.contentWindow;else break;e=Bc(t.document)}return e}function Ic(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var dx=ra&&"documentMode"in document&&11>=document.documentMode,rs=null,Hc=null,yo=null,Fc=!1;function Up(t,e,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Fc||rs==null||rs!==Bc(r)||(r=rs,"selectionStart"in r&&Ic(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),yo&&xo(yo,r)||(yo=r,r=Cu(Hc,"onSelect"),0<r.length&&(e=new Al("onSelect","select",null,e,i),t.push({event:e,listeners:r}),e.target=rs)))}function mr(t,e){var i={};return i[t.toLowerCase()]=e.toLowerCase(),i["Webkit"+t]="webkit"+e,i["Moz"+t]="moz"+e,i}var ss={animationend:mr("Animation","AnimationEnd"),animationiteration:mr("Animation","AnimationIteration"),animationstart:mr("Animation","AnimationStart"),transitionrun:mr("Transition","TransitionRun"),transitionstart:mr("Transition","TransitionStart"),transitioncancel:mr("Transition","TransitionCancel"),transitionend:mr("Transition","TransitionEnd")},Gc={},Op={};ra&&(Op=document.createElement("div").style,"AnimationEvent"in window||(delete ss.animationend.animation,delete ss.animationiteration.animation,delete ss.animationstart.animation),"TransitionEvent"in window||delete ss.transitionend.transition);function gr(t){if(Gc[t])return Gc[t];if(!ss[t])return t;var e=ss[t],i;for(i in e)if(e.hasOwnProperty(i)&&i in Op)return Gc[t]=e[i];return t}var Pp=gr("animationend"),zp=gr("animationiteration"),Bp=gr("animationstart"),px=gr("transitionrun"),mx=gr("transitionstart"),gx=gr("transitioncancel"),Ip=gr("transitionend"),Hp=new Map,Vc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Vc.push("scrollEnd");function Di(t,e){Hp.set(t,e),Wi(e,[t])}var _x=0;function sa(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Oi.identifierPrefix;var i=_x++;return t="_"+t+"t_"+i.toString(32)+"_",e.autoName=t}function Fp(t){if(t==null||typeof t=="string")return t;var e=null,i=As;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function oa(t,e){return t=Fp(t),e=Fp(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var wl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},vi=[],os=0,Xc=0;function Dl(){for(var t=os,e=Xc=os=0;e<t;){var i=vi[e];vi[e++]=null;var r=vi[e];vi[e++]=null;var l=vi[e];vi[e++]=null;var c=vi[e];if(vi[e++]=null,r!==null&&l!==null){var g=r.pending;g===null?l.next=l:(l.next=g.next,g.next=l),r.pending=l}c!==0&&Gp(i,l,c)}}function Ll(t,e,i,r){vi[os++]=t,vi[os++]=e,vi[os++]=i,vi[os++]=r,Xc|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Wc(t,e,i,r){return Ll(t,e,i,r),Nl(t)}function _r(t,e){return Ll(t,null,null,e),Nl(t)}function Gp(t,e,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,r=c.alternate,r!==null&&(r.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&e!==null&&(l=31-ze(i),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[e]:r.push(e),e.lane=i|536870912),c):null}function Nl(t){if(50<Xo)throw Xo=0,yu=null,Error(s(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var ls={};function vx(t,e,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,e,i,r){return new vx(t,e,i,r)}function qc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function la(t,e){var i=t.alternate;return i===null?(i=Zn(t.tag,e,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=e,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,e=t.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function Vp(t,e){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,e=i.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Ul(t,e,i,r,l,c){var g=0;if(r=t,typeof r=="function")qc(r)&&(g=1);else if(typeof r=="string")g=ky(t,i,L.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Mt:return t=Zn(31,i,e,l),t.elementType=Mt,t.lanes=c,t;case ot:return vr(i.children,l,c,e);case lt:g=8,l|=24;break;case _t:return t=Zn(12,i,e,l|2),t.elementType=_t,t.lanes=c,t;case it:return t=Zn(13,i,e,l),t.elementType=it,t.lanes=c,t;case tt:return t=Zn(19,i,e,l),t.elementType=tt,t.lanes=c,t;case bt:case D:return t=l|32,t=Zn(30,i,e,t),t.elementType=D,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case K:g=10;break t;case H:g=9;break t;case F:g=11;break t;case ft:g=14;break t;case ht:g=16,r=null;break t}g=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return e=Zn(g,i,e,l),e.elementType=t,e.type=r,e.lanes=c,e}function vr(t,e,i,r){return t=Zn(7,t,r,e),t.lanes=i,t}function kc(t,e,i){return t=Zn(6,t,null,e),t.lanes=i,t}function Xp(t){var e=Zn(18,null,null,0);return e.stateNode=t,e}function Yc(t,e,i){return e=Zn(4,t.children!==null?t.children:[],t.key,e),e.lanes=i,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Wp=new WeakMap;function Si(t,e){if(typeof t=="object"&&t!==null){var i=Wp.get(t);return i!==void 0?i:(e={value:t,source:e,stack:$t(e)},Wp.set(t,e),e)}return{value:t,source:e,stack:$t(e)}}var us=[],cs=0,Ol=null,Eo=0,xi=[],yi=0,Ua=null,ki=1,Yi="";function ua(t,e){us[cs++]=Eo,us[cs++]=Ol,Ol=t,Eo=e}function qp(t,e,i){xi[yi++]=ki,xi[yi++]=Yi,xi[yi++]=Ua,Ua=t;var r=ki;t=Yi;var l=32-ze(r)-1;r&=~(1<<l),i+=1;var c=32-ze(e)+l;if(30<c){var g=l-l%5;c=(r&(1<<g)-1).toString(32),r>>=g,l-=g,ki=1<<32-ze(e)+l|i<<l|r,Yi=c+t}else ki=1<<c|i<<l|r,Yi=t}function Pl(t){t.return!==null&&(ua(t,1),qp(t,1,0))}function jc(t){for(;t===Ol;)Ol=us[--cs],us[cs]=null,Eo=us[--cs],us[cs]=null;for(;t===Ua;)Ua=xi[--yi],xi[yi]=null,Yi=xi[--yi],xi[yi]=null,ki=xi[--yi],xi[yi]=null}function kp(t,e){xi[yi++]=ki,xi[yi++]=Yi,xi[yi++]=Ua,ki=e.id,Yi=e.overflow,Ua=t}var xn=null,Qe=null,Ee=!1,Oa=null,Ei=!1,Zc=Error(s(519));function Pa(t){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Mo(Si(e,t)),Zc}function Yp(t){var e=t.stateNode,i=t.type,r=t.memoizedProps;switch(e[ye]=t,e[We]=r,i){case"dialog":Ae("cancel",e),Ae("close",e);break;case"iframe":case"object":case"embed":Ae("load",e);break;case"video":case"audio":for(i=0;i<qo.length;i++)Ae(qo[i],e);break;case"source":Ae("error",e);break;case"img":case"image":case"link":Ae("error",e),Ae("load",e);break;case"details":Ae("toggle",e);break;case"input":Ae("invalid",e),rp(e,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Ae("invalid",e);break;case"textarea":Ae("invalid",e),op(e,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||e.textContent===""+i||r.suppressHydrationWarning===!0||p_(e.textContent,i)?(r.popover!=null&&(Ae("beforetoggle",e),Ae("toggle",e)),r.onScroll!=null&&Ae("scroll",e),r.onScrollEnd!=null&&Ae("scrollend",e),r.onClick!=null&&(e.onclick=qi),e=!0):e=!1,e||Pa(t,!0)}function zl(t){for(xn=t.return;xn;)switch(xn.tag){case 5:case 31:case 13:Ei=!1;return;case 27:case 3:Ei=!0;return;default:xn=xn.return}}function fs(t){if(t!==xn)return!1;if(!Ee)return zl(t),Ee=!0,!1;var e=t.tag,i;if((i=e!==3&&e!==27)&&((i=e===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Ah(t.type,t.memoizedProps)),i=!i),i&&Qe&&Pa(t),zl(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qe=U_(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qe=U_(t)}else e===27?(e=Qe,Qa(t.type)?(t=Ph,Ph=null,Qe=t):Qe=e):Qe=xn?Ti(t.stateNode.nextSibling):null;return!0}function Sr(){Qe=xn=null,Ee=!1}function Kc(){var t=Oa;return t!==null&&(Jn===null?Jn=t:Jn.push.apply(Jn,t),Oa=null),t}function Mo(t){Oa===null?Oa=[t]:Oa.push(t)}var Qc=It(null),xr=null,ca=null;function za(t,e,i){Ft(Qc,e._currentValue),e._currentValue=i}function fa(t){t._currentValue=Qc.current,fe(Qc)}function Bl(t,e,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===i)break;t=t.return}}function Jc(t,e,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var g=l.child;c=c.firstContext;t:for(;c!==null;){var M=c;c=l;for(var P=0;P<e.length;P++)if(M.context===e[P]){c.lanes|=i,M=c.alternate,M!==null&&(M.lanes|=i),Bl(c.return,i,t),r||(g=null);break t}c=M.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(s(341));g.lanes|=i,c=g.alternate,c!==null&&(c.lanes|=i),Bl(g,i,t),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,g=l.alternate,g!==null&&(g.lanes|=i),Bl(l.return,i,t),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===t){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function yr(t,e,i,r){t=null;for(var l=e,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(s(387));if(g=g.memoizedProps,g!==null){var M=l.type;ai(l.pendingProps.value,g.value)||(t!==null?t.push(M):t=[M])}}else if(l===xt.current){if(g=l.alternate,g===null)throw Error(s(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(zs):t=[zs])}l=l.return}return t!==null&&Jc(e,t,i,r),e.flags|=262144,t!==null}function Il(t){for(t=t.firstContext;t!==null;){if(!ai(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Er(t){xr=t,ca=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Tn(t){return jp(xr,t)}function Hl(t,e){return xr===null&&Er(t),jp(t,e)}function jp(t,e){var i=e._currentValue;if(e={context:e,memoizedValue:i,next:null},ca===null){if(t===null)throw Error(s(308));ca=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else ca=ca.next=e;return i}var Sx=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){e.aborted=!0,t.forEach(function(i){return i()})}},xx=o.unstable_scheduleCallback,yx=o.unstable_NormalPriority,hn={$$typeof:K,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function $c(){return{controller:new Sx,data:new Map,refCount:0}}function To(t){t.refCount--,t.refCount===0&&xx(yx,function(){t.controller.abort()})}function Zp(t,e){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<e.length;t++){var r=e[t];i.indexOf(r)===-1&&i.push(r)}}}var bo=null;function Ex(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Ao=null,tf=0,Mr=0,hs=null;function Mx(t,e){if(Ao===null){var i=Ao=[];tf=0,Mr=_h(),hs={status:"pending",value:void 0,then:function(r){i.push(r)}}}return tf++,e.then(Kp,Kp),e}function Kp(){if(--tf===0&&(bo=null,Ao!==null)){hs!==null&&(hs.status="fulfilled");var t=Ao;Ao=null,Mr=0,hs=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function Tx(t,e){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=e;for(var l=0;l<i.length;l++)(0,i[l])(e)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var Qp=Tt.S;Tt.S=function(t,e){if(Xg=Kt(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&Mx(t,e),bo!==null)for(var i=Ds;i!==null;)Zp(i,bo),i=i.next;if(i=t.types,i!==null){for(var r=Ds;r!==null;)Zp(r,i),r=r.next;if(Mr!==0){r=bo,r===null&&(r=bo=[]);for(var l=0;l<i.length;l++){var c=i[l];r.indexOf(c)===-1&&r.push(c)}}}Qp!==null&&Qp(t,e)};var Tr=It(null);function ef(){var t=Tr.current;return t!==null?t:Ke.pooledCache}function Fl(t,e){e===null?Ft(Tr,Tr.current):Ft(Tr,e.pool)}function Jp(){var t=ef();return t===null?null:{parent:hn._currentValue,pool:t}}var ds=Error(s(460)),nf=Error(s(474)),Gl=Error(s(542)),Vl={then:function(){}};function $p(t){return t=t.status,t==="fulfilled"||t==="rejected"}function tm(t,e,i){switch(i=t[i],i===void 0?t.push(e):i!==e&&(e.then(qi,qi),e=i),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,nm(t),t===void 0&&!("reason"in e)?Error(s(600)):t;default:if(typeof e.status=="string")e.then(qi,qi);else{if(t=Ke,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=e,t.status="pending",t.then(function(r){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=r}},function(r){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=r}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,nm(t),t}throw Ar=e,ds}}function br(t){try{var e=t._init;return e(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Ar=i,ds):i}}var Ar=null;function em(){if(Ar===null)throw Error(s(459));var t=Ar;return Ar=null,t}function nm(t){if(t===ds||t===Gl)throw Error(s(483))}var ps=null,Ro=0;function Xl(t){var e=Ro;return Ro+=1,ps===null&&(ps=[]),tm(ps,t,e)}function Ba(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Wl(t,e){throw e.$$typeof===at?Error(s(525)):(t=Object.prototype.toString.call(e),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function im(t){function e(k,I){if(t){var J=k.deletions;J===null?(k.deletions=[I],k.flags|=16):J.push(I)}}function i(k,I){if(!t)return null;for(;I!==null;)e(k,I),I=I.sibling;return null}function r(k){for(var I=new Map;k!==null;)k.key===null?I.set(k.index,k):I.set(k.key,k),k=k.sibling;return I}function l(k,I){return k=la(k,I),k.index=0,k.sibling=null,k}function c(k,I,J){return k.index=J,t?(J=k.alternate,J!==null?(J=J.index,J<I?(k.flags|=2,I):J):(k.flags|=134217730,I)):(k.flags|=1048576,I)}function g(k){return t&&k.alternate===null&&(k.flags|=134217730),k}function M(k,I,J,dt){return I===null||I.tag!==6?(I=kc(J,k.mode,dt),I.return=k,I):(I=l(I,J),I.return=k,I)}function P(k,I,J,dt){var Xt=J.type;return Xt===ot?(k=et(k,I,J.props.children,dt,J.key),Ba(k,J),k):I!==null&&(I.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===ht&&br(Xt)===I.type)?(I=l(I,J.props),Ba(I,J),I.return=k,I):(I=Ul(J.type,J.key,J.props,null,k.mode,dt),Ba(I,J),I.return=k,I)}function Y(k,I,J,dt){return I===null||I.tag!==4||I.stateNode.containerInfo!==J.containerInfo||I.stateNode.implementation!==J.implementation?(I=Yc(J,k.mode,dt),I.return=k,I):(I=l(I,J.children||[]),I.return=k,I)}function et(k,I,J,dt,Xt){return I===null||I.tag!==7?(I=vr(J,k.mode,dt,Xt),I.return=k,I):(I=l(I,J),I.return=k,I)}function pt(k,I,J){if(typeof I=="string"&&I!==""||typeof I=="number"||typeof I=="bigint")return I=kc(""+I,k.mode,J),I.return=k,I;if(typeof I=="object"&&I!==null){switch(I.$$typeof){case R:return J=Ul(I.type,I.key,I.props,null,k.mode,J),Ba(J,I),J.return=k,J;case N:return I=Yc(I,k.mode,J),I.return=k,I;case ht:return I=br(I),pt(k,I,J)}if(wt(I)||vt(I))return I=vr(I,k.mode,J,null),I.return=k,I;if(typeof I.then=="function")return pt(k,Xl(I),J);if(I.$$typeof===K)return pt(k,Hl(k,I),J);Wl(k,I)}return null}function W(k,I,J,dt){var Xt=I!==null?I.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Xt!==null?null:M(k,I,""+J,dt);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case R:return J.key===Xt?P(k,I,J,dt):null;case N:return J.key===Xt?Y(k,I,J,dt):null;case ht:return J=br(J),W(k,I,J,dt)}if(wt(J)||vt(J))return Xt!==null?null:et(k,I,J,dt,null);if(typeof J.then=="function")return W(k,I,Xl(J),dt);if(J.$$typeof===K)return W(k,I,Hl(k,J),dt);Wl(k,J)}return null}function $(k,I,J,dt,Xt){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return k=k.get(J)||null,M(I,k,""+dt,Xt);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case R:return k=k.get(dt.key===null?J:dt.key)||null,P(I,k,dt,Xt);case N:return k=k.get(dt.key===null?J:dt.key)||null,Y(I,k,dt,Xt);case ht:return dt=br(dt),$(k,I,J,dt,Xt)}if(wt(dt)||vt(dt))return k=k.get(J)||null,et(I,k,dt,Xt,null);if(typeof dt.then=="function")return $(k,I,J,Xl(dt),Xt);if(dt.$$typeof===K)return $(k,I,J,Hl(I,dt),Xt);Wl(I,dt)}return null}function Dt(k,I,J,dt){for(var Xt=null,Ce=null,jt=I,re=I=0,mn=null;jt!==null&&re<J.length;re++){jt.index>re?(mn=jt,jt=null):mn=jt.sibling;var De=W(k,jt,J[re],dt);if(De===null){jt===null&&(jt=mn);break}t&&jt&&De.alternate===null&&e(k,jt),I=c(De,I,re),Ce===null?Xt=De:Ce.sibling=De,Ce=De,jt=mn}if(re===J.length)return i(k,jt),Ee&&ua(k,re),Xt;if(jt===null){for(;re<J.length;re++)jt=pt(k,J[re],dt),jt!==null&&(I=c(jt,I,re),Ce===null?Xt=jt:Ce.sibling=jt,Ce=jt);return Ee&&ua(k,re),Xt}for(jt=r(jt);re<J.length;re++)mn=$(jt,k,re,J[re],dt),mn!==null&&(t&&(De=mn.alternate,De!==null&&jt.delete(De.key===null?re:De.key)),I=c(mn,I,re),Ce===null?Xt=mn:Ce.sibling=mn,Ce=mn);return t&&jt.forEach(function(nr){return e(k,nr)}),Ee&&ua(k,re),Xt}function Wt(k,I,J,dt){if(J==null)throw Error(s(151));for(var Xt=null,Ce=null,jt=I,re=I=0,mn=null,De=J.next();jt!==null&&!De.done;re++,De=J.next()){jt.index>re?(mn=jt,jt=null):mn=jt.sibling;var nr=W(k,jt,De.value,dt);if(nr===null){jt===null&&(jt=mn);break}t&&jt&&nr.alternate===null&&e(k,jt),I=c(nr,I,re),Ce===null?Xt=nr:Ce.sibling=nr,Ce=nr,jt=mn}if(De.done)return i(k,jt),Ee&&ua(k,re),Xt;if(jt===null){for(;!De.done;re++,De=J.next())De=pt(k,De.value,dt),De!==null&&(I=c(De,I,re),Ce===null?Xt=De:Ce.sibling=De,Ce=De);return Ee&&ua(k,re),Xt}for(jt=r(jt);!De.done;re++,De=J.next())De=$(jt,k,re,De.value,dt),De!==null&&(t&&(mn=De.alternate,mn!==null&&jt.delete(mn.key===null?re:mn.key)),I=c(De,I,re),Ce===null?Xt=De:Ce.sibling=De,Ce=De);return t&&jt.forEach(function(aE){return e(k,aE)}),Ee&&ua(k,re),Xt}function me(k,I,J,dt){if(typeof J=="object"&&J!==null&&J.type===ot&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case R:t:{for(var Xt=J.key;I!==null;){if(I.key===Xt){if(Xt=J.type,Xt===ot){if(I.tag===7){i(k,I.sibling),dt=l(I,J.props.children),Ba(dt,J),dt.return=k,k=dt;break t}}else if(I.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===ht&&br(Xt)===I.type){i(k,I.sibling),dt=l(I,J.props),Ba(dt,J),dt.return=k,k=dt;break t}i(k,I);break}else e(k,I);I=I.sibling}J.type===ot?(dt=vr(J.props.children,k.mode,dt,J.key),Ba(dt,J),dt.return=k,k=dt):(dt=Ul(J.type,J.key,J.props,null,k.mode,dt),Ba(dt,J),dt.return=k,k=dt)}return g(k);case N:t:{for(Xt=J.key;I!==null;){if(I.key===Xt)if(I.tag===4&&I.stateNode.containerInfo===J.containerInfo&&I.stateNode.implementation===J.implementation){i(k,I.sibling),dt=l(I,J.children||[]),dt.return=k,k=dt;break t}else{i(k,I);break}else e(k,I);I=I.sibling}dt=Yc(J,k.mode,dt),dt.return=k,k=dt}return g(k);case ht:return J=br(J),me(k,I,J,dt)}if(wt(J))return Dt(k,I,J,dt);if(vt(J)){if(Xt=vt(J),typeof Xt!="function")throw Error(s(150));return J=Xt.call(J),Wt(k,I,J,dt)}if(typeof J.then=="function")return me(k,I,Xl(J),dt);if(J.$$typeof===K)return me(k,I,Hl(k,J),dt);Wl(k,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,I!==null&&I.tag===6?(i(k,I.sibling),dt=l(I,J),dt.return=k,k=dt):(i(k,I),dt=kc(J,k.mode,dt),dt.return=k,k=dt),g(k)):i(k,I)}return function(k,I,J,dt){try{Ro=0;var Xt=me(k,I,J,dt);return ps=null,Xt}catch(jt){if(jt===ds||jt===Gl)throw jt;var Ce=Zn(29,jt,null,k.mode);return Ce.lanes=dt,Ce.return=k,Ce}finally{}}}var Rr=im(!0),am=im(!1),Ia=!1;function af(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function rf(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ha(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Fa(t,e,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Be&2)!==0){var l=r.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),r.pending=e,e=Nl(t),Gp(t,null,i),e}return Ll(t,r,e,i),Nl(t)}function Co(t,e,i){if(e=e.updateQueue,e!==null&&(e=e.shared,(i&4194048)!==0)){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,Ht(t,i)}}function sf(t,e){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var g={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=g:c=c.next=g,i=i.next}while(i!==null);c===null?l=c=e:c=c.next=e}else l=c=e;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=e:t.next=e,i.lastBaseUpdate=e}var of=!1;function wo(){if(of){var t=hs;if(t!==null)throw t}}function Do(t,e,i,r){of=!1;var l=t.updateQueue;Ia=!1;var c=l.firstBaseUpdate,g=l.lastBaseUpdate,M=l.shared.pending;if(M!==null){l.shared.pending=null;var P=M,Y=P.next;P.next=null,g===null?c=Y:g.next=Y,g=P;var et=t.alternate;et!==null&&(et=et.updateQueue,M=et.lastBaseUpdate,M!==g&&(M===null?et.firstBaseUpdate=Y:M.next=Y,et.lastBaseUpdate=P))}if(c!==null){var pt=l.baseState;g=0,et=Y=P=null,M=c;do{var W=M.lane&-536870913,$=W!==M.lane;if($?(Re&W)===W:(r&W)===W){W!==0&&W===Mr&&(of=!0),et!==null&&(et=et.next={lane:0,tag:M.tag,payload:M.payload,callback:null,next:null});t:{var Dt=t,Wt=M;W=e;var me=i;switch(Wt.tag){case 1:if(Dt=Wt.payload,typeof Dt=="function"){pt=Dt.call(me,pt,W);break t}pt=Dt;break t;case 3:Dt.flags=Dt.flags&-65537|128;case 0:if(Dt=Wt.payload,W=typeof Dt=="function"?Dt.call(me,pt,W):Dt,W==null)break t;pt=O({},pt,W);break t;case 2:Ia=!0}}W=M.callback,W!==null&&(t.flags|=64,$&&(t.flags|=8192),$=l.callbacks,$===null?l.callbacks=[W]:$.push(W))}else $={lane:W,tag:M.tag,payload:M.payload,callback:M.callback,next:null},et===null?(Y=et=$,P=pt):et=et.next=$,g|=W;if(M=M.next,M===null){if(M=l.shared.pending,M===null)break;$=M,M=$.next,$.next=null,l.lastBaseUpdate=$,l.shared.pending=null}}while(!0);et===null&&(P=pt),l.baseState=P,l.firstBaseUpdate=Y,l.lastBaseUpdate=et,c===null&&(l.shared.lanes=0),Ya|=g,t.lanes=g,t.memoizedState=pt}}function rm(t,e){if(typeof t!="function")throw Error(s(191,t));t.call(e)}function sm(t,e){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)rm(i[t],e)}var Ga=It(null),ql=It(0);function om(t,e){t=ga,Ft(ql,t),Ft(Ga,e),ga=t|e.baseLanes}function lf(){Ft(ql,ga),Ft(Ga,Ga.current)}function uf(){ga=ql.current,fe(Ga),fe(ql)}var bn=It(null),Pn=null;function Va(t){var e=t.alternate;Ft(An,An.current&1),Ft(bn,t),Pn===null&&(e===null||Ga.current!==null||e.memoizedState!==null)&&(Pn=t)}function cf(t){Ft(An,An.current),Ft(bn,t),Pn===null&&(Pn=t)}function lm(t){t.tag===22?(Ft(An,An.current),Ft(bn,t),Pn===null&&(Pn=t)):Xa()}function Xa(){Ft(An,An.current),Ft(bn,bn.current)}function ri(t){fe(bn),Pn===t&&(Pn=null),fe(An)}var An=It(0);function Lo(t,e){Ft(bn,bn.current),Ft(An,e)}function ff(t){fe(An),fe(bn),Pn===t&&(Pn=null)}function kl(t){for(var e=t;e!==null;){if(e.tag===13){var i=e.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||Uh(i)||Oh(i)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ha=0,pe=null,ke=null,dn=null,Yl=!1,ms=!1,Cr=!1,jl=0,No=0,gs=null,bx=0;function ln(){throw Error(s(321))}function hf(t,e){if(e===null)return!1;for(var i=0;i<e.length&&i<t.length;i++)if(!ai(t[i],e[i]))return!1;return!0}function df(t,e,i,r,l,c){return ha=c,pe=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Tt.H=t===null||t.memoizedState===null?qm:km,Cr=!1,c=i(r,l),Cr=!1,ms&&(c=cm(e,i,r,l)),um(t),c}function um(t){Tt.H=eu;var e=ke!==null&&ke.next!==null;if(ha=0,dn=ke=pe=null,Yl=!1,No=0,gs=null,e)throw Error(s(300));t===null||pn||(t=t.dependencies,t!==null&&Il(t)&&(pn=!0))}function cm(t,e,i,r){pe=t;var l=0;do{if(ms&&(gs=null),No=0,ms=!1,25<=l)throw Error(s(301));if(l+=1,dn=ke=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Tt.H=Ux,c=e(i,r)}while(ms);return c}function Ax(){var t=Tt.H,e=t.useState()[0];return e=typeof e.then=="function"?Uo(e):e,t=t.useState()[0],(ke!==null?ke.memoizedState:null)!==t&&(pe.flags|=1024),e}function pf(){var t=jl!==0;return jl=0,t}function mf(t,e,i){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i}function gf(t){if(Yl){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Yl=!1}ha=0,dn=ke=pe=null,ms=!1,No=jl=0,gs=null}function Gn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?pe.memoizedState=dn=t:dn=dn.next=t,dn}function cn(){if(ke===null){var t=pe.alternate;t=t!==null?t.memoizedState:null}else t=ke.next;var e=dn===null?pe.memoizedState:dn.next;if(e!==null)dn=e,ke=t;else{if(t===null)throw pe.alternate===null?Error(s(467)):Error(s(310));ke=t,t={memoizedState:ke.memoizedState,baseState:ke.baseState,baseQueue:ke.baseQueue,queue:ke.queue,next:null},dn===null?pe.memoizedState=dn=t:dn=dn.next=t}return dn}function Zl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Uo(t){var e=No;return No+=1,gs===null&&(gs=[]),t=tm(gs,t,e),e=pe,(dn===null?e.memoizedState:dn.next)===null&&(e=e.alternate,Tt.H=e===null||e.memoizedState===null?qm:km),t}function Kl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Uo(t);if(t.$$typeof===Q)return;if(t.$$typeof===K)return Tn(t)}throw Error(s(438,String(t)))}function _f(t){var e=null,i=pe.updateQueue;if(i!==null&&(e=i.memoCache),e==null){var r=pe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(e={data:r.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),i===null&&(i=Zl(),pe.updateQueue=i),i.memoCache=e,i=e.data[e.index],i===void 0)for(i=e.data[e.index]=Array(t),r=0;r<t;r++)i[r]=ct;return e.index++,i}function da(t,e){return typeof e=="function"?e(t):e}function Ql(t){var e=cn();return vf(e,ke,t)}function vf(t,e,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var g=l.next;l.next=c.next,c.next=g}e.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{e=l.next;var M=g=null,P=null,Y=e,et=!1;do{var pt=Y.lane&-536870913;if(pt!==Y.lane?(Re&pt)===pt:(ha&pt)===pt){var W=Y.revertLane;if(W===0)P!==null&&(P=P.next={lane:0,revertLane:0,gesture:null,action:Y.action,hasEagerState:Y.hasEagerState,eagerState:Y.eagerState,next:null}),pt===Mr&&(et=!0);else if((ha&W)===W){Y=Y.next,W===Mr&&(et=!0);continue}else pt={lane:0,revertLane:Y.revertLane,gesture:null,action:Y.action,hasEagerState:Y.hasEagerState,eagerState:Y.eagerState,next:null},P===null?(M=P=pt,g=c):P=P.next=pt,pe.lanes|=W,Ya|=W;pt=Y.action,Cr&&i(c,pt),c=Y.hasEagerState?Y.eagerState:i(c,pt)}else W={lane:pt,revertLane:Y.revertLane,gesture:Y.gesture,action:Y.action,hasEagerState:Y.hasEagerState,eagerState:Y.eagerState,next:null},P===null?(M=P=W,g=c):P=P.next=W,pe.lanes|=pt,Ya|=pt;Y=Y.next}while(Y!==null&&Y!==e);if(P===null?g=c:P.next=M,!ai(c,t.memoizedState)&&(pn=!0,et&&(i=hs,i!==null)))throw i;t.memoizedState=c,t.baseState=g,t.baseQueue=P,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Sf(t){var e=cn(),i=e.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,c=e.memoizedState;if(l!==null){i.pending=null;var g=l=l.next;do c=t(c,g.action),g=g.next;while(g!==l);ai(c,e.memoizedState)||(pn=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),i.lastRenderedState=c}return[c,r]}function fm(t,e,i){var r=pe,l=cn(),c=Ee;if(c){if(i===void 0)throw Error(s(407));i=i()}else i=e();var g=!ai((ke||l).memoizedState,i);if(g&&(l.memoizedState=i,pn=!0),l=l.queue,Ef(pm.bind(null,r,l,t),[t]),t=l.getSnapshot!==e||g||dn!==null&&(dn.memoizedState.tag&1)!==0,_s(t?9:8,{destroy:void 0},dm.bind(null,r,l,i,e),null),t){if(r.flags|=2048,Ke===null)throw Error(s(349));c||(ha&127)!==0||hm(r,e,i)}return i}function hm(t,e,i){t.flags|=16384,t={getSnapshot:e,value:i},e=pe.updateQueue,e===null?(e=Zl(),pe.updateQueue=e,e.stores=[t]):(i=e.stores,i===null?e.stores=[t]:i.push(t))}function dm(t,e,i,r){e.value=i,e.getSnapshot=r,mm(e)&&gm(t)}function pm(t,e,i){return i(function(){mm(e)&&gm(t)})}function mm(t){var e=t.getSnapshot;t=t.value;try{var i=e();return!ai(t,i)}catch{return!0}}function gm(t){var e=_r(t,2);e!==null&&$n(e,t,2)}function xf(t){var e=Gn();if(typeof t=="function"){var i=t;if(t=i(),Cr){Te(!0);try{i()}finally{Te(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:t},e}function _m(t,e,i,r){return t.baseState=i,vf(t,ke,typeof r=="function"?r:da)}function Rx(t,e,i,r,l){if(tu(t))throw Error(s(485));if(t=e.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){c.listeners.push(g)}};Tt.T!==null?i(!0):c.isTransition=!1,r(c),i=e.pending,i===null?(c.next=e.pending=c,vm(e,c)):(c.next=i.next,e.pending=i.next=c)}}function vm(t,e){var i=e.action,r=e.payload,l=t.state;if(e.isTransition){var c=Tt.T,g={};g.types=c!==null?c.types:null,Tt.T=g;try{var M=i(l,r),P=Tt.S;P!==null&&P(g,M),Sm(t,e,M)}catch(Y){yf(t,e,Y)}finally{c!==null&&g.types!==null&&(c.types=g.types),Tt.T=c}}else try{c=i(l,r),Sm(t,e,c)}catch(Y){yf(t,e,Y)}}function Sm(t,e,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){xm(t,e,r)},function(r){return yf(t,e,r)}):xm(t,e,i)}function xm(t,e,i){e.status="fulfilled",e.value=i,ym(e),t.state=i,e=t.pending,e!==null&&(i=e.next,i===e?t.pending=null:(i=i.next,e.next=i,vm(t,i)))}function yf(t,e,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do e.status="rejected",e.reason=i,ym(e),e=e.next;while(e!==r)}t.action=null}function ym(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function Em(t,e){return e}function Mm(t,e){if(Ee){var i=Ke.formState;if(i!==null){t:{var r=pe;if(Ee){if(Qe){e:{for(var l=Qe,c=Ei;l.nodeType!==8;){if(!c){l=null;break e}if(l=Ti(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Qe=Ti(l.nextSibling),r=l.data==="F!";break t}}Pa(r)}r=!1}r&&(e=i[0])}}return i=Gn(),i.memoizedState=i.baseState=e,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Em,lastRenderedState:e},i.queue=r,i=Vm.bind(null,pe,r),r.dispatch=i,r=xf(!1),c=Rf.bind(null,pe,!1,r.queue),r=Gn(),l={state:e,dispatch:null,action:t,pending:null},r.queue=l,i=Rx.bind(null,pe,l,c,i),l.dispatch=i,r.memoizedState=t,[e,i,!1]}function Tm(t){var e=cn();return bm(e,ke,t)}function bm(t,e,i){if(e=vf(t,e,Em)[0],t=Ql(da)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var r=Uo(e)}catch(g){throw g===ds?Gl:g}else r=e;e=cn();var l=e.queue,c=l.dispatch;return i!==e.memoizedState&&(pe.flags|=2048,_s(9,{destroy:void 0},Cx.bind(null,l,i),null)),[r,c,t]}function Cx(t,e){t.action=e}function Am(t){var e=cn(),i=ke;if(i!==null)return bm(e,i,t);cn(),e=e.memoizedState,i=cn();var r=i.queue.dispatch;return i.memoizedState=t,[e,r,!1]}function _s(t,e,i,r){return t={tag:t,create:i,deps:r,inst:e,next:null},e=pe.updateQueue,e===null&&(e=Zl(),pe.updateQueue=e),i=e.lastEffect,i===null?e.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,e.lastEffect=t),t}function Rm(){return cn().memoizedState}function Jl(t,e,i,r){var l=Gn();pe.flags|=t,l.memoizedState=_s(1|e,{destroy:void 0},i,r===void 0?null:r)}function $l(t,e,i,r){var l=cn();r=r===void 0?null:r;var c=l.memoizedState.inst;ke!==null&&r!==null&&hf(r,ke.memoizedState.deps)?l.memoizedState=_s(e,c,i,r):(pe.flags|=t,l.memoizedState=_s(1|e,c,i,r))}function Cm(t,e){Jl(8390656,8,t,e)}function Ef(t,e){$l(2048,8,t,e)}function wx(t){pe.flags|=4;var e=pe.updateQueue;if(e===null)e=Zl(),pe.updateQueue=e,e.events=[t];else{var i=e.events;i===null?e.events=[t]:i.push(t)}}function wm(t){var e=cn().memoizedState;return wx({ref:e,nextImpl:t}),function(){if((Be&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function Dm(t,e){return $l(4,2,t,e)}function Lm(t,e){return $l(4,4,t,e)}function Nm(t,e){if(typeof e=="function"){t=t();var i=e(t);return function(){typeof i=="function"?i():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Um(t,e,i){i=i!=null?i.concat([t]):null,$l(4,4,Nm.bind(null,e,t),i)}function Mf(){}function Om(t,e){var i=cn();e=e===void 0?null:e;var r=i.memoizedState;return e!==null&&hf(e,r[1])?r[0]:(i.memoizedState=[t,e],t)}function Pm(t,e){var i=cn();e=e===void 0?null:e;var r=i.memoizedState;if(e!==null&&hf(e,r[1]))return r[0];if(r=t(),Cr){Te(!0);try{t()}finally{Te(!1)}}return i.memoizedState=[r,e],r}function Tf(t,e,i){return i===void 0||(ha&1073741824)!==0&&(Re&261930)===0?t.memoizedState=e:(t.memoizedState=i,t=qg(),pe.lanes|=t,Ya|=t,i)}function zm(t,e,i,r){return ai(i,e)?i:Ga.current!==null?(t=Tf(t,i,r),ai(t,e)||(pn=!0),t):(ha&106)===0||(ha&1073741824)!==0&&(Re&261930)===0?(pn=!0,t.memoizedState=i):(t=qg(),pe.lanes|=t,Ya|=t,e)}function Bm(t,e,i,r,l){var c=X.p;X.p=c!==0&&8>c?c:8;var g=Tt.T,M={};M.types=g!==null?g.types:null,Tt.T=M,Rf(t,!1,e,i);try{var P=l(),Y=Tt.S;if(Y!==null&&Y(M,P),P!==null&&typeof P=="object"&&typeof P.then=="function"){var et=Tx(P,r);Oo(t,e,et,ui(t))}else Oo(t,e,r,ui(t))}catch(pt){Oo(t,e,{then:function(){},status:"rejected",reason:pt},ui())}finally{X.p=c,g!==null&&M.types!==null&&(g.types=M.types),Tt.T=g}}function Dx(){}function bf(t,e,i,r){if(t.tag!==5)throw Error(s(476));var l=Im(t).queue;Bm(t,l,e,je,i===null?Dx:function(){return Hm(t),i(r)})}function Im(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:je,baseState:je,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:je},next:null};var i={};return e.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:i},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Hm(t){var e=Im(t);e.next===null&&(e=t.alternate.memoizedState),Oo(t,e.next.queue,{},ui())}function Af(){return Tn(zs)}function Fm(){return cn().memoizedState}function Gm(){return cn().memoizedState}function Lx(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var i=ui();t=Ha(i);var r=Fa(e,t,i);r!==null&&($n(r,e,i),Co(r,e,i)),e={cache:$c()},t.payload=e;return}e=e.return}}function Nx(t,e,i){var r=ui();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},tu(t)?Xm(e,i):(i=Wc(t,e,i,r),i!==null&&($n(i,t,r),Wm(i,e,r)))}function Vm(t,e,i){var r=ui();Oo(t,e,i,r)}function Oo(t,e,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(tu(t))Xm(e,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var g=e.lastRenderedState,M=c(g,i);if(l.hasEagerState=!0,l.eagerState=M,ai(M,g))return Ll(t,e,l,0),Ke===null&&Dl(),!1}catch{}finally{}if(i=Wc(t,e,l,r),i!==null)return $n(i,t,r),Wm(i,e,r),!0}return!1}function Rf(t,e,i,r){if(r={lane:2,revertLane:_h(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},tu(t)){if(e)throw Error(s(479))}else e=Wc(t,i,r,2),e!==null&&$n(e,t,2)}function tu(t){var e=t.alternate;return t===pe||e!==null&&e===pe}function Xm(t,e){ms=Yl=!0;var i=t.pending;i===null?e.next=e:(e.next=i.next,i.next=e),t.pending=e}function Wm(t,e,i){if((i&4194048)!==0){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,Ht(t,i)}}var eu={readContext:Tn,use:Kl,useCallback:ln,useContext:ln,useEffect:ln,useImperativeHandle:ln,useLayoutEffect:ln,useInsertionEffect:ln,useMemo:ln,useReducer:ln,useRef:ln,useState:ln,useDebugValue:ln,useDeferredValue:ln,useTransition:ln,useSyncExternalStore:ln,useId:ln,useHostTransitionStatus:ln,useFormState:ln,useActionState:ln,useOptimistic:ln,useMemoCache:ln,useCacheRefresh:ln,useEffectEvent:ln},qm={readContext:Tn,use:Kl,useCallback:function(t,e){return Gn().memoizedState=[t,e===void 0?null:e],t},useContext:Tn,useEffect:Cm,useImperativeHandle:function(t,e,i){i=i!=null?i.concat([t]):null,Jl(4194308,4,Nm.bind(null,e,t),i)},useLayoutEffect:function(t,e){return Jl(4194308,4,t,e)},useInsertionEffect:function(t,e){Jl(4,2,t,e)},useMemo:function(t,e){var i=Gn();e=e===void 0?null:e;var r=t();if(Cr){Te(!0);try{t()}finally{Te(!1)}}return i.memoizedState=[r,e],r},useReducer:function(t,e,i){var r=Gn();if(i!==void 0){var l=i(e);if(Cr){Te(!0);try{i(e)}finally{Te(!1)}}}else l=e;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=Nx.bind(null,pe,t),[r.memoizedState,t]},useRef:function(t){var e=Gn();return t={current:t},e.memoizedState=t},useState:function(t){t=xf(t);var e=t.queue,i=Vm.bind(null,pe,e);return e.dispatch=i,[t.memoizedState,i]},useDebugValue:Mf,useDeferredValue:function(t,e){var i=Gn();return Tf(i,t,e)},useTransition:function(){var t=xf(!1);return t=Bm.bind(null,pe,t.queue,!0,!1),Gn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,i){var r=pe,l=Gn();if(Ee){if(i===void 0)throw Error(s(407));i=i()}else{if(i=e(),Ke===null)throw Error(s(349));(Re&127)!==0||hm(r,e,i)}l.memoizedState=i;var c={value:i,getSnapshot:e};return l.queue=c,Cm(pm.bind(null,r,c,t),[t]),r.flags|=2048,_s(9,{destroy:void 0},dm.bind(null,r,c,i,e),null),i},useId:function(){var t=Gn(),e=Ke.identifierPrefix;if(Ee){var i=Yi,r=ki;i=(r&~(1<<32-ze(r)-1)).toString(32)+i,e="_"+e+"R_"+i,i=jl++,0<i&&(e+="H"+i.toString(32)),e+="_"}else i=bx++,e="_"+e+"r_"+i.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Af,useFormState:Mm,useActionState:Mm,useOptimistic:function(t){var e=Gn();e.memoizedState=e.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=i,e=Rf.bind(null,pe,!0,i),i.dispatch=e,[t,e]},useMemoCache:_f,useCacheRefresh:function(){return Gn().memoizedState=Lx.bind(null,pe)},useEffectEvent:function(t){var e=Gn(),i={impl:t};return e.memoizedState=i,function(){if((Be&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},km={readContext:Tn,use:Kl,useCallback:Om,useContext:Tn,useEffect:Ef,useImperativeHandle:Um,useInsertionEffect:Dm,useLayoutEffect:Lm,useMemo:Pm,useReducer:Ql,useRef:Rm,useState:function(){return Ql(da)},useDebugValue:Mf,useDeferredValue:function(t,e){var i=cn();return zm(i,ke.memoizedState,t,e)},useTransition:function(){var t=Ql(da)[0],e=cn().memoizedState;return[typeof t=="boolean"?t:Uo(t),e]},useSyncExternalStore:fm,useId:Fm,useHostTransitionStatus:Af,useFormState:Tm,useActionState:Tm,useOptimistic:function(t,e){var i=cn();return _m(i,ke,t,e)},useMemoCache:_f,useCacheRefresh:Gm,useEffectEvent:wm},Ux={readContext:Tn,use:Kl,useCallback:Om,useContext:Tn,useEffect:Ef,useImperativeHandle:Um,useInsertionEffect:Dm,useLayoutEffect:Lm,useMemo:Pm,useReducer:Sf,useRef:Rm,useState:function(){return Sf(da)},useDebugValue:Mf,useDeferredValue:function(t,e){var i=cn();return ke===null?Tf(i,t,e):zm(i,ke.memoizedState,t,e)},useTransition:function(){var t=Sf(da)[0],e=cn().memoizedState;return[typeof t=="boolean"?t:Uo(t),e]},useSyncExternalStore:fm,useId:Fm,useHostTransitionStatus:Af,useFormState:Am,useActionState:Am,useOptimistic:function(t,e){var i=cn();return ke!==null?_m(i,ke,t,e):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:_f,useCacheRefresh:Gm,useEffectEvent:wm};function Cf(t,e,i,r){e=t.memoizedState,i=i(r,e),i=i==null?e:O({},e,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var wf={enqueueSetState:function(t,e,i){t=t._reactInternals;var r=ui(),l=Ha(r);l.payload=e,i!=null&&(l.callback=i),e=Fa(t,l,r),e!==null&&($n(e,t,r),Co(e,t,r))},enqueueReplaceState:function(t,e,i){t=t._reactInternals;var r=ui(),l=Ha(r);l.tag=1,l.payload=e,i!=null&&(l.callback=i),e=Fa(t,l,r),e!==null&&($n(e,t,r),Co(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var i=ui(),r=Ha(i);r.tag=2,e!=null&&(r.callback=e),e=Fa(t,r,i),e!==null&&($n(e,t,i),Co(e,t,i))}};function Ym(t,e,i,r,l,c,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,g):e.prototype&&e.prototype.isPureReactComponent?!xo(i,r)||!xo(l,c):!0}function jm(t,e,i,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(i,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(i,r),e.state!==t&&wf.enqueueReplaceState(e,e.state,null)}function wr(t,e){var i=e;if("ref"in e){i={};for(var r in e)r!=="ref"&&(i[r]=e[r])}if(t=t.defaultProps){i===e&&(i=O({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function Zm(t){wl(t)}function Km(t){console.error(t)}function Qm(t){wl(t)}function nu(t,e){try{var i=t.onUncaughtError;i(e.value,{componentStack:e.stack})}catch(r){setTimeout(function(){throw r})}}function Jm(t,e,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Df(t,e,i){return i=Ha(i),i.tag=3,i.payload={element:null},i.callback=function(){nu(t,e)},i}function $m(t){return t=Ha(t),t.tag=3,t}function tg(t,e,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){Jm(e,i,r)}}var g=i.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){Jm(e,i,r),typeof l!="function"&&(ja===null?ja=new Set([this]):ja.add(this));var M=r.stack;this.componentDidCatch(r.value,{componentStack:M!==null?M:""})})}function Ox(t,e,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(e=i.alternate,e!==null&&yr(e,i,l,!0),i=bn.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Pn===null?Mu():i.alternate===null&&un===0&&(un=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===Vl?i.flags|=16384:(e=i.updateQueue,e===null?i.updateQueue=new Set([r]):e.add(r),ph(t,r,l)),!1;case 22:return i.flags|=65536,r===Vl?i.flags|=16384:(e=i.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=e):(i=e.retryQueue,i===null?e.retryQueue=new Set([r]):i.add(r)),ph(t,r,l)),!1}throw Error(s(435,i.tag))}return ph(t,r,l),Mu(),!1}if(Ee)return e=bn.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,r!==Zc&&(t=Error(s(422),{cause:r}),Mo(Si(t,i)))):(r!==Zc&&(e=Error(s(423),{cause:r}),Mo(Si(e,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=Si(r,i),l=Df(t.stateNode,r,l),sf(t,l),un!==4&&(un=2)),!1;var c=Error(s(520),{cause:r});if(c=Si(c,i),Vo===null?Vo=[c]:Vo.push(c),un!==4&&(un=2),e===null)return!0;r=Si(r,i),i=e;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=Df(i.stateNode,r,t),sf(i,t),!1;case 1:if(e=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(ja===null||!ja.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=$m(l),tg(l,t,i,r),sf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Lf=Error(s(461)),pn=!1;function _n(t,e,i,r){e.child=t===null?am(e,null,i,r):Rr(e,t.child,i,r)}function eg(t,e,i,r,l){i=i.render;var c=e.ref;if("ref"in r){var g={};for(var M in r)M!=="ref"&&(g[M]=r[M])}else g=r;return Er(e),r=df(t,e,i,g,c,l),M=pf(),t!==null&&!pn?(mf(t,e,l),pa(t,e,l)):(Ee&&M&&Pl(e),e.flags|=1,_n(t,e,r,l),e.child)}function ng(t,e,i,r,l){if(t===null){var c=i.type;return typeof c=="function"&&!qc(c)&&c.defaultProps===void 0&&i.compare===null?(e.tag=15,e.type=c,ig(t,e,c,r,l)):(t=Ul(i.type,null,r,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(c=t.child,!Hf(t,l)){var g=c.memoizedProps;if(i=i.compare,i=i!==null?i:xo,i(g,r)&&t.ref===e.ref)return pa(t,e,l)}return e.flags|=1,t=la(c,r),t.ref=e.ref,t.return=e,e.child=t}function ig(t,e,i,r,l){if(t!==null){var c=t.memoizedProps;if(xo(c,r)&&t.ref===e.ref)if(pn=!1,e.pendingProps=r=c,Hf(t,l))(t.flags&131072)!==0&&(pn=!0);else return e.lanes=t.lanes,pa(t,e,l)}return Nf(t,e,i,r,l)}function ag(t,e,i,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(r=e.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,e.child=null;return rg(t,e,c,i,r)}if((i&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Fl(e,c!==null?c.cachePool:null),c!==null?om(e,c):lf(),lm(e);else return r=e.lanes=536870912,rg(t,e,c!==null?c.baseLanes|i:i,i,r)}else c!==null?(Fl(e,c.cachePool),om(e,c),Xa(),e.memoizedState=null):(t!==null&&Fl(e,null),lf(),Xa());return _n(t,e,l,i),e.child}function Po(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function rg(t,e,i,r,l){var c=ef();return c=c===null?null:{parent:hn._currentValue,pool:c},e.memoizedState={baseLanes:i,cachePool:c},t!==null&&Fl(e,null),lf(),lm(e),t!==null&&yr(t,e,r,!0),e.childLanes=l,null}function iu(t,e){return e=au({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function sg(t,e,i){return Rr(e,t.child,null,i),t=iu(e,e.pendingProps),t.flags|=2,ri(e),e.memoizedState=null,t}function Px(t,e,i){var r=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(Ee){if(r.mode==="hidden")return t=iu(e,r),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Po(null,t);if(cf(e),(t=Qe)?(t=N_(t,Ei),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:ki,overflow:Yi}:null,retryLane:536870912,hydrationErrors:null},i=Xp(t),i.return=e,e.child=i,xn=e,Qe=null)):t=null,t===null)throw Pa(e);return e.lanes=536870912,null}return iu(e,r)}var c=t.memoizedState;if(c!==null){var g=c.dehydrated;if(cf(e),l)if(e.flags&256)e.flags&=-257,e=sg(t,e,i);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(s(558));else if(pn||yr(t,e,i,!1),l=(i&t.childLanes)!==0,pn||l){if(Ga.current===null){if(r=Ke,r!==null&&(g=kt(r,i),g!==0&&g!==c.retryLane))throw c.retryLane=g,_r(t,g),$n(r,t,g),Lf;Mu()}e=sg(t,e,i)}else t=c.treeContext,Qe=Ti(g.nextSibling),xn=e,Ee=!0,Oa=null,Ei=!1,t!==null&&kp(e,t),e=iu(e,r),e.flags|=134221824;return e}return t=la(t.child,{mode:r.mode,children:r.children}),t.ref=e.ref,e.child=t,t.return=e,t}function vs(t,e){var i=e.ref;if(i===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(e.flags|=4194816)}}function Nf(t,e,i,r,l){return Er(e),i=df(t,e,i,r,void 0,l),r=pf(),t!==null&&!pn?(mf(t,e,l),pa(t,e,l)):(Ee&&r&&Pl(e),e.flags|=1,_n(t,e,i,l),e.child)}function og(t,e,i,r,l,c){return Er(e),e.updateQueue=null,i=cm(e,r,i,l),um(t),r=pf(),t!==null&&!pn?(mf(t,e,c),pa(t,e,c)):(Ee&&r&&Pl(e),e.flags|=1,_n(t,e,i,c),e.child)}function lg(t,e,i,r,l){if(Er(e),e.stateNode===null){var c=ls,g=i.contextType;typeof g=="object"&&g!==null&&(c=Tn(g)),c=new i(r,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=wf,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=r,c.state=e.memoizedState,c.refs={},af(e),g=i.contextType,c.context=typeof g=="object"&&g!==null?Tn(g):ls,c.state=e.memoizedState,g=i.getDerivedStateFromProps,typeof g=="function"&&(Cf(e,i,g,r),c.state=e.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(g=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),g!==c.state&&wf.enqueueReplaceState(c,c.state,null),Do(e,r,c,l),wo(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!0}else if(t===null){c=e.stateNode;var M=e.memoizedProps,P=wr(i,M);c.props=P;var Y=c.context,et=i.contextType;g=ls,typeof et=="object"&&et!==null&&(g=Tn(et));var pt=i.getDerivedStateFromProps;et=typeof pt=="function"||typeof c.getSnapshotBeforeUpdate=="function",M=e.pendingProps!==M,et||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(M||Y!==g)&&jm(e,c,r,g),Ia=!1;var W=e.memoizedState;c.state=W,Do(e,r,c,l),wo(),Y=e.memoizedState,M||W!==Y||Ia?(typeof pt=="function"&&(Cf(e,i,pt,r),Y=e.memoizedState),(P=Ia||Ym(e,i,P,r,W,Y,g))?(et||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=Y),c.props=r,c.state=Y,c.context=g,r=P):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{c=e.stateNode,rf(t,e),g=e.memoizedProps,et=wr(i,g),c.props=et,pt=e.pendingProps,W=c.context,Y=i.contextType,P=ls,typeof Y=="object"&&Y!==null&&(P=Tn(Y)),M=i.getDerivedStateFromProps,(Y=typeof M=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(g!==pt||W!==P)&&jm(e,c,r,P),Ia=!1,W=e.memoizedState,c.state=W,Do(e,r,c,l),wo();var $=e.memoizedState;g!==pt||W!==$||Ia||t!==null&&t.dependencies!==null&&Il(t.dependencies)?(typeof M=="function"&&(Cf(e,i,M,r),$=e.memoizedState),(et=Ia||Ym(e,i,et,r,W,$,P)||t!==null&&t.dependencies!==null&&Il(t.dependencies))?(Y||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,$,P),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,$,P)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=$),c.props=r,c.state=$,c.context=P,r=et):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(e.flags|=1024),r=!1)}return c=r,vs(t,e),r=(e.flags&128)!==0,c||r?(c=e.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,t!==null&&r?(e.child=Rr(e,t.child,null,l),e.child=Rr(e,null,i,l)):_n(t,e,i,l),e.memoizedState=c.state,t=e.child):t=pa(t,e,l),t}function ug(t,e,i,r){return Sr(),e.flags|=256,_n(t,e,i,r),e.child}var Uf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Of(t){return{baseLanes:t,cachePool:Jp()}}function Pf(t,e,i){return t=t!==null?t.childLanes&~i:0,e&&(t|=li),t}function cg(t,e,i){var r=e.pendingProps,l=!1,c=(e.flags&128)!==0,g;if((g=c)||(g=t!==null&&t.memoizedState===null?!1:(An.current&2)!==0),g&&(l=!0,e.flags&=-129),g=(e.flags&32)!==0,e.flags&=-33,t===null){if(Ee){if(l?Va(e):Xa(),(t=Qe)?(t=N_(t,Ei),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:ki,overflow:Yi}:null,retryLane:536870912,hydrationErrors:null},i=Xp(t),i.return=e,e.child=i,xn=e,Qe=null)):t=null,t===null)throw Pa(e);return Oh(t)?e.lanes=32:e.lanes=536870912,null}return c=r.children,r=r.fallback,l?(Xa(),l=e.mode,c=au({mode:"hidden",children:c},l),r=vr(r,l,i,null),c.return=e,r.return=e,c.sibling=r,e.child=c,r=e.child,r.memoizedState=Of(i),r.childLanes=Pf(t,g,i),e.memoizedState=Uf,Po(null,r)):(Va(e),zf(e,c))}var M=t.memoizedState;if(M!==null){var P=M.dehydrated;if(P!==null)return zx(t,e,c,g,r,P,M,i)}return l?(Xa(),l=r.fallback,c=e.mode,M=t.child,P=M.sibling,r=la(M,{mode:"hidden",children:r.children}),r.subtreeFlags=M.subtreeFlags&1206910976,P!==null?l=la(P,l):(l=vr(l,c,i,null),l.flags|=2),l.return=e,r.return=e,r.sibling=l,e.child=r,Po(null,r),r=e.child,l=t.child.memoizedState,l===null?l=Of(i):(c=l.cachePool,c!==null?(M=hn._currentValue,c=c.parent!==M?{parent:M,pool:M}:c):c=Jp(),l={baseLanes:l.baseLanes|i,cachePool:c}),r.memoizedState=l,r.childLanes=Pf(t,g,i),e.memoizedState=Uf,Po(t.child,r)):(Va(e),i=t.child,t=i.sibling,i=la(i,{mode:"visible",children:r.children}),i.return=e,i.sibling=null,t!==null&&(g=e.deletions,g===null?(e.deletions=[t],e.flags|=16):g.push(t)),e.child=i,e.memoizedState=null,i)}function zf(t,e){return e=au({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function au(t,e){return t=Zn(22,t,null,e),t.lanes=0,t}function ru(t,e,i){return Rr(e,t.child,null,i),t=zf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function zx(t,e,i,r,l,c,g,M){if(i)return e.flags&256?(Va(e),e.flags&=-257,ru(t,e,M)):e.memoizedState!==null?(Xa(),e.child=t.child,e.flags|=128,null):(Xa(),c=l.fallback,g=e.mode,l=au({mode:"visible",children:l.children},g),c=vr(c,g,M,null),c.flags|=2,l.return=e,c.return=e,l.sibling=c,e.child=l,Rr(e,t.child,null,M),l=e.child,l.memoizedState=Of(M),l.childLanes=Pf(t,r,M),e.memoizedState=Uf,Po(null,l));if(Va(e),Oh(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var P=r.dgst;return r=P,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,Mo({value:l,source:null,stack:null})),ru(t,e,M)}if(pn||yr(t,e,M,!1),r=(M&t.childLanes)!==0,pn||r){if(Ga.current!==null)return ru(t,e,M);if(r=Ke,r!==null&&(l=kt(r,M),l!==0&&l!==g.retryLane))throw g.retryLane=l,_r(t,l),$n(r,t,l),Lf;return Uh(c)||Mu(),ru(t,e,M)}return Uh(c)?(e.flags|=192,e.child=t.child,null):(t=g.treeContext,Qe=Ti(c.nextSibling),xn=e,Ee=!0,Oa=null,Ei=!1,t!==null&&kp(e,t),e=zf(e,l.children),e.flags|=134221824,e)}function fg(t,e,i){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Bl(t.return,e,i)}function hg(t){for(var e=null;t!==null;){var i=t.alternate;i!==null&&kl(i)===null&&(e=t),t=t.sibling}return e}function su(t,e,i,r,l,c){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:c}:(g.isBackwards=e,g.rendering=null,g.renderingStartTime=0,g.last=r,g.tail=i,g.tailMode=l,g.treeForkCount=c)}function Bf(t){var e=t.child;for(t.child=null;e!==null;){var i=e.sibling;e.sibling=t.child,t.child=e,e=i}}function If(t,e,i){var r=e.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var g=An.current;if(e.flags&128)return Lo(e,g),null;var M=(g&2)!==0;if(M?(g=g&1|2,e.flags|=128):g&=1,Lo(e,g),l==="backwards"&&t!==null?(Bf(t),_n(t,e,r,i),Bf(t)):_n(t,e,r,i),r=Ee?Eo:0,!M&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&fg(t,i,e);else if(t.tag===19)fg(t,i,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=hg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null,Bf(e)),su(e,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(i=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&kl(t)===null){e.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}su(e,!0,i,null,c,r);break;case"together":su(e,!1,null,null,void 0,r);break;case"independent":e.memoizedState=null;break;default:i=hg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null),su(e,!1,l,i,c,r)}return e.child}function dg(t,e,i){var r=e.pendingProps;return za(e,e.type,r.value),_n(t,e,r.children,i),e.child}function pa(t,e,i){if(t!==null&&(e.dependencies=t.dependencies),Ya|=e.lanes,(i&e.childLanes)===0)if(t!==null){if(yr(t,e,i,!1),(i&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(s(153));if(e.child!==null){for(t=e.child,i=la(t,t.pendingProps),e.child=i,i.return=e;t.sibling!==null;)t=t.sibling,i=i.sibling=la(t,t.pendingProps),i.return=e;i.sibling=null}return e.child}function Hf(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Il(t)))}function Bx(t,e,i){switch(e.tag){case 3:gt(e,e.stateNode.containerInfo),za(e,hn,t.memoizedState.cache),Sr();break;case 27:case 5:Bt(e);break;case 4:gt(e,e.stateNode.containerInfo);break;case 10:za(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,cf(e),null;break;case 13:var r=e.memoizedState;if(r!==null){if(r.dehydrated!==null)return Va(e),e.flags|=128,null;r=yr(t,e,i,!1);var l=e.child.childLanes;return r||(i&l)!==0?cg(t,e,i):(Va(e),t=pa(t,e,i),t!==null?t.sibling:null)}Va(e);break;case 19:if(e.flags&128)return If(t,e,i);if(l=(t.flags&128)!==0,r=(i&e.childLanes)!==0,r||(yr(t,e,i,!1),r=(i&e.childLanes)!==0),l){if(r)return If(t,e,i);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Lo(e,An.current),r)break;return null;case 22:return e.lanes=0,ag(t,e,i,e.pendingProps);case 24:za(e,hn,t.memoizedState.cache)}return pa(t,e,i)}function pg(t,e,i){if(t!==null)if(t.memoizedProps!==e.pendingProps)pn=!0;else{if(!Hf(t,i)&&(e.flags&128)===0)return pn=!1,Bx(t,e,i);pn=(t.flags&131072)!==0}else pn=!1,Ee&&(e.flags&1048576)!==0&&qp(e,Eo,e.index);switch(e.lanes=0,e.tag){case 16:t:{var r=e.pendingProps;if(t=br(e.elementType),e.type=t,typeof t=="function")qc(t)?(r=wr(t,r),e.tag=1,e=lg(null,e,t,r,i)):(e.tag=0,e=Nf(null,e,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===F){e.tag=11,e=eg(null,e,t,r,i);break t}else if(l===ft){e.tag=14,e=ng(null,e,t,r,i);break t}else if(l===K){e.tag=10,e.type=t,e=dg(null,e,i);break t}}throw e=Pt(t)||t,Error(s(306,e,""))}}return e;case 0:return Nf(t,e,e.type,e.pendingProps,i);case 1:return r=e.type,l=wr(r,e.pendingProps),lg(t,e,r,l,i);case 3:t:{if(gt(e,e.stateNode.containerInfo),t===null)throw Error(s(387));r=e.pendingProps;var c=e.memoizedState;l=c.element,rf(t,e),Do(e,r,null,i);var g=e.memoizedState;if(r=g.cache,za(e,hn,r),r!==c.cache&&Jc(e,[hn],i,!0),wo(),r=g.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:g.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=ug(t,e,r,i);break t}else if(r!==l){l=Si(Error(s(424)),e),Mo(l),e=ug(t,e,r,i);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Qe=Ti(t.firstChild),xn=e,Ee=!0,Oa=null,Ei=!0,i=am(e,null,r,i),e.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling}else{if(Sr(),r===l){e=pa(t,e,i);break t}_n(t,e,r,i)}e=e.child}return e;case 26:return vs(t,e),t===null?(i=H_(e.type,null,e.pendingProps,null))?e.memoizedState=i:Ee||(e.stateNode=v_(e.type,e.pendingProps,Z.current,e)):e.memoizedState=H_(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Bt(e),t===null&&Ee&&(r=e.stateNode=P_(e.type,e.pendingProps,Z.current),xn=e,Ei=!0,l=Qe,Qa(e.type)?(Ph=l,Qe=Ti(r.firstChild)):Qe=l),_n(t,e,e.pendingProps.children,i),vs(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&Ee&&((l=r=Qe)&&(r=Ly(r,e.type,e.pendingProps,Ei),r!==null?(e.stateNode=r,xn=e,Qe=Ti(r.firstChild),Ei=!1,l=!0):l=!1),l||Pa(e)),Bt(e),l=e.type,c=e.pendingProps,g=t!==null?t.memoizedProps:null,r=c.children,Ah(l,c)?r=null:g!==null&&Ah(l,g)&&(e.flags|=32),e.memoizedState!==null&&(l=df(t,e,Ax,null,null,i),zs._currentValue=l),vs(t,e),_n(t,e,r,i),e.child;case 6:return t===null&&Ee&&((t=i=Qe)&&(i=Ny(i,e.pendingProps,Ei),i!==null?(e.stateNode=i,xn=e,Qe=null,t=!0):t=!1),t||Pa(e)),null;case 13:return cg(t,e,i);case 4:return gt(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Rr(e,null,r,i):_n(t,e,r,i),e.child;case 11:return eg(t,e,e.type,e.pendingProps,i);case 7:return r=e.pendingProps,vs(t,e),_n(t,e,r,i),e.child;case 8:return _n(t,e,e.pendingProps.children,i),e.child;case 12:return _n(t,e,e.pendingProps.children,i),e.child;case 10:return dg(t,e,i);case 9:return l=e.type._context,r=e.pendingProps.children,Er(e),l=Tn(l),r=r(l),e.flags|=1,_n(t,e,r,i),e.child;case 14:return ng(t,e,e.type,e.pendingProps,i);case 15:return ig(t,e,e.type,e.pendingProps,i);case 19:return If(t,e,i);case 31:return Px(t,e,i);case 22:return ag(t,e,i,e.pendingProps);case 24:return Er(e),r=Tn(hn),t===null?(l=ef(),l===null&&(l=Ke,c=$c(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),e.memoizedState={parent:r,cache:l},af(e),za(e,hn,l)):((t.lanes&i)!==0&&(rf(t,e),Do(e,null,null,i),wo()),l=t.memoizedState,c=e.memoizedState,l.parent!==r?(l={parent:r,cache:r},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),za(e,hn,r)):(r=c.cache,za(e,hn,r),r!==l.cache&&Jc(e,[hn],i,!0))),_n(t,e,e.pendingProps.children,i),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=e.pendingProps,r.name!=null&&r.name!=="auto"?e.flags|=t===null?18882560:18874368:Ee&&Pl(e),t!==null&&t.memoizedProps.name!==r.name?e.flags|=4194816:vs(t,e),_n(t,e,r.children,i),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function ma(t){t.flags|=4}function Ff(t,e,i,r,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?X_(e,r):X_(e,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(Zg())t.flags|=8192;else throw Ar=Vl,nf}else t.flags&=-16777217}function mg(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!W_(e))if(Zg())t.flags|=8192;else throw Ar=Vl,nf}function ou(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?C():536870912,t.lanes|=e,Ms|=e)}function zo(t,e){if(!Ee)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(e=t.tail,i=null;e!==null;)e.alternate!==null&&(i=e),e=e.sibling;i===null?t.tail=null:i.sibling=null}}function Je(t){var e=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(e)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,e}function Ix(t,e,i){var r=e.pendingProps;switch(jc(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(e),null;case 1:return Je(e),null;case 3:return i=e.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),e.memoizedState.cache!==r&&(e.flags|=2048),fa(hn),mt(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(fs(e)?ma(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Kc())),Je(e),null;case 26:var l=e.type,c=e.memoizedState;return t===null?(ma(e),c!==null?(Je(e),mg(e,c)):(Je(e),Ff(e,l,null,r,i))):c?c!==t.memoizedState?(ma(e),Je(e),mg(e,c)):(Je(e),e.flags&=-16777217):(t=t.memoizedProps,t!==r&&ma(e),Je(e),Ff(e,l,t,r,i)),null;case 27:if(Lt(e),i=Z.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&ma(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return Je(e),e.subtreeFlags&=-33554433,null}t=L.current,fs(e)?Yp(e):(t=P_(l,r,i),e.stateNode=t,ma(e))}return Je(e),e.subtreeFlags&=-33554433,null;case 5:if(Lt(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&ma(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return Je(e),e.subtreeFlags&=-33554433,null}if(c=L.current,fs(e))Yp(e);else{var g=Yo(Z.current);switch(c){case 1:c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=g.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?g.createElement("select",{is:r.is}):g.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?g.createElement(l,{is:r.is}):g.createElement(l)}}c[ye]=e,c[We]=r;t:for(g=e.child;g!==null;){if(g.tag===5||g.tag===6)c.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===e)break t;for(;g.sibling===null;){if(g.return===null||g.return===e)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}e.stateNode=c;t:switch(Cn(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ma(e)}}return Je(e),e.subtreeFlags&=-33554433,Ff(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,i),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==r&&ma(e);else{if(typeof r!="string"&&e.stateNode===null)throw Error(s(166));if(t=Z.current,fs(e)){if(t=e.stateNode,i=e.memoizedProps,r=null,l=xn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[ye]=e,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||p_(t.nodeValue,i)),t||Pa(e,!0)}else t=Yo(t).createTextNode(r),t[ye]=e,e.stateNode=t}return Je(e),null;case 31:if(i=e.memoizedState,t===null||t.memoizedState!==null){if(r=fs(e),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[ye]=e}else Sr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Je(e),t=!1}else i=Kc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return e.flags&256?(ri(e),e):(ri(e),null);if((e.flags&128)!==0)throw Error(s(558))}return Je(e),null;case 13:if(r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=fs(e),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[ye]=e}else Sr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Je(e),l=!1}else l=Kc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(ri(e),e):(ri(e),null)}return ri(e),(e.flags&128)!==0?(e.lanes=i,e):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=e.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),i!==t&&i&&(e.child.flags|=8192),ou(e,e.updateQueue),Je(e),null);case 4:return mt(),t===null&&yh(e.stateNode.containerInfo),e.flags|=67108864,Je(e),null;case 10:return fa(e.type),Je(e),null;case 19:if(ff(e),r=e.memoizedState,r===null)return Je(e),null;if(l=(e.flags&128)!==0,c=r.rendering,c===null)if(l)zo(r,!1);else{if(un!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(c=kl(t),c!==null){for(e.flags|=128,zo(r,!1),t=c.updateQueue,e.updateQueue=t,ou(e,t),e.subtreeFlags=0,t=i,i=e.child;i!==null;)Vp(i,t),i=i.sibling;return Lo(e,An.current&1|2),Ee&&ua(e,r.treeForkCount),e.child}t=t.sibling}r.tail!==null&&Kt()>Su&&(e.flags|=128,l=!0,zo(r,!1),e.lanes=4194304)}else{if(!l)if(t=kl(c),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,ou(e,t),zo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!Ee)return Je(e),null}else 2*Kt()-r.renderingStartTime>Su&&i!==536870912&&(e.flags|=128,l=!0,zo(r,!1),e.lanes=4194304);r.isBackwards?(c.sibling=e.child,e.child=c):(t=r.last,t!==null?t.sibling=c:e.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=Kt(),t.sibling=null,c=An.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||Ee?Lo(e,c):(i=c,Ft(bn,e),Ft(An,i),Pn===null&&(Pn=e)),Ee&&ua(e,r.treeForkCount),t}return Je(e),null;case 22:case 23:return ri(e),uf(),r=e.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(e.flags|=8192):r&&(e.flags|=8192),r?(i&536870912)!==0&&(e.flags&128)===0&&(Je(e),e.subtreeFlags&6&&(e.flags|=8192)):Je(e),i=e.updateQueue,i!==null&&ou(e,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),r!==i&&(e.flags|=2048),t!==null&&fe(Tr),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),fa(hn),Je(e),null;case 25:return null;case 30:return e.flags|=33554432,Je(e),null}throw Error(s(156,e.tag))}function Hx(t,e){switch(jc(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return fa(hn),mt(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Lt(e),null;case 31:if(e.memoizedState!==null){if(ri(e),e.alternate===null)throw Error(s(340));Sr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(ri(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(s(340));Sr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return ff(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return mt(),null;case 10:return fa(e.type),null;case 22:case 23:return ri(e),uf(),t!==null&&fe(Tr),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return fa(hn),null;case 25:return null;default:return null}}function gg(t,e){switch(jc(e),e.tag){case 3:fa(hn),mt();break;case 26:case 27:case 5:Lt(e);break;case 4:mt();break;case 31:e.memoizedState!==null&&ri(e);break;case 13:ri(e);break;case 19:ff(e);break;case 10:fa(e.type);break;case 22:case 23:ri(e),uf(),t!==null&&fe(Tr);break;case 24:fa(hn)}}function Bo(t,e){try{var i=e.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var c=i.create,g=i.inst;r=c(),g.destroy=r}i=i.next}while(i!==l)}}catch(M){Ge(e,e.return,M)}}function Wa(t,e,i){try{var r=e.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var g=r.inst,M=g.destroy;if(M!==void 0){g.destroy=void 0,l=e;var P=i,Y=M;try{Y()}catch(et){Ge(l,P,et)}}}r=r.next}while(r!==c)}}catch(et){Ge(e,e.return,et)}}function _g(t){var e=t.updateQueue;if(e!==null){var i=t.stateNode;try{sm(e,i)}catch(r){Ge(t,t.return,r)}}}function vg(t,e,i){i.props=wr(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){Ge(t,e,r)}}function ji(t,e){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=sa(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=b_(c)),r=l.ref;break;case 7:if(t.stateNode===null){var g=new ci(t);m(t.child,!1,wy,g,void 0,void 0),t.stateNode=g}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(M){Ge(t,e,M)}}function Rn(t,e){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){Ge(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){Ge(t,e,l)}else i.current=null}function lu(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var i=0;i<e.length;i++)L_(t.stateNode,e[i])}function Sg(t){for(var e=t.return;e!==null&&(Vf(e)&&L_(t.stateNode,e.stateNode),!Gf(e));)e=e.return}function Io(t){for(var e=t.return;e!==null&&(Vf(e)&&Dy(t.stateNode,e.stateNode),!Gf(e));)e=e.return}function Gf(t){return t.tag===5||t.tag===3||t.tag===27}function Vf(t){return t&&t.tag===7&&t.stateNode!==null}function Xf(t){var e=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){Ge(t,t.return,l)}}function Wf(t,e,i){try{var r=t.stateNode;fy(r,t.type,i,e),r[We]=e}catch(l){Ge(t,t.return,l)}}function xg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Qa(t.type)||t.tag===4}function qf(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||xg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Qa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function kf(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,e):(e=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,e.appendChild(l),i=i._reactRootContainer,i!=null||e.onclick!==null||(e.onclick=qi)),lu(t,r),Ue=!0;else if(l!==4&&(l===27&&(lu(t,r),r=null,Qa(t.type)&&(i=t.stateNode,e=null)),t=t.child,t!==null))for(kf(t,e,i,r),t=t.sibling;t!==null;)kf(t,e,i,r),t=t.sibling}function uu(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?i.insertBefore(l,e):i.appendChild(l),lu(t,r),Ue=!0;else if(l!==4&&(l===27&&(lu(t,r),r=null,Qa(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(uu(t,e,i,r),t=t.sibling;t!==null;)uu(t,e,i,r),t=t.sibling}function yg(t){var e=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);Cn(e,r,i),e[ye]=t,e[We]=i}catch(c){Ge(t,t.return,c)}}var cu=!1,si=null;function Eg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(cu=!0)}var Zi=null;function Mg(){var t=Zi;return Zi=null,t}var Kn=0;function Ss(t,e,i,r,l){return Kn=0,Tg(t.child,e,i,r,l)}function Tg(t,e,i,r,l){for(var c=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(r!==null){var M=wh(g);r.push(M),M.view&&(c=!0)}else c||wh(g).view&&(c=!0);cu=!0,M_(g,Kn===0?e:e+"_"+Kn,i),Kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||Tg(t.child,e,i,r,l)&&(c=!0));t=t.sibling}return c}function Ki(t,e){for(;t!==null;)t.tag===5?T_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||Ki(t.child,e)),t=t.sibling}function fu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(fu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(s(544));var i=e.name;e=oa(e.default,e.share),e!=="none"&&(Ss(t,i,e,null,!1)||Ki(t.child,!1))}t=t.sibling}}function Yf(t,e){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=sa(r,i),c=oa(r.default,i.paired?r.share:r.enter);c!=="none"?Ss(t,l,c,null,!1)?(fu(t),i.paired||e||Rs(t,r.onEnter)):Ki(t.child,!1):fu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Yf(t,e),t=t.sibling;else fu(t)}function jf(t){if(si!==null&&si.size!==0){var e=si;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=e.get(r);if(l!==void 0){var c=oa(i.default,i.share);if(c!=="none"&&(Ss(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Rs(t,i.onShare)):Ki(t.child,!1)),e.delete(r),e.size===0)break}}}jf(t)}t=t.sibling}}}function Zf(t){if(t.tag===30){var e=t.memoizedProps,i=sa(e,t.stateNode),r=si!==null?si.get(i):void 0,l=oa(e.default,r!==void 0?e.share:e.exit);l!=="none"&&(Ss(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,si.delete(i),Rs(t,e.onShare)):Rs(t,e.onExit):Ki(t.child,!1)),si!==null&&jf(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Zf(t),t=t.sibling;else si!==null&&jf(t)}function bg(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,i=sa(e,t.stateNode);e=oa(e.default,e.update),t.flags&=-5,e!=="none"&&Ss(t,i,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&bg(t);t=t.sibling}}function Kf(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,Ki(t.child,!1))}Kf(t)}t=t.sibling}}function hu(t){if(t.tag===30)t.stateNode.paired=null,Ki(t.child,!1),Kf(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)hu(t),t=t.sibling;else Kf(t)}function Ag(t){for(t=t.child;t!==null;)t.tag===30?Ki(t.child,!1):(t.subtreeFlags&33554432)!==0&&Ag(t),t=t.sibling}function Qf(t,e,i,r,l,c,g){for(var M=!1;e!==null;){if(e.tag===5){var P=e.stateNode;if(c!==null&&Kn<c.length){var Y=c[Kn],et=wh(P);(Y.view||et.view)&&(M=!0);var pt;if(pt=(t.flags&4)===0)if(et.clip)pt=!0;else{pt=Y.rect;var W=et.rect;pt=pt.y!==W.y||pt.x!==W.x||pt.height!==W.height||pt.width!==W.width}pt&&(t.flags|=4),et.abs?et=!Y.abs:(Y=Y.rect,et=et.rect,et=Y.height!==et.height||Y.width!==et.width),et&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&M_(P,Kn===0?i:i+"_"+Kn,l),M&&(t.flags&4)!==0||(Zi===null&&(Zi=[]),Zi.push(P,Kn===0?r:r+"_"+Kn,e.memoizedProps)),Kn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&g?t.flags|=e.flags&32:Qf(t,e.child,i,r,l,c,g)&&(M=!0));e=e.sibling}return M}function Rg(t,e){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=sa(i,r),c=oa(i.default,i.update),g;g=t.memoizedState,t.memoizedState=null,r=t;var M=t.child;Kn=0,l=Qf(r,M,l,l,c,g,!1),(t.flags&4)!==0&&l&&Rs(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Rg(t);t=t.sibling}}var yn=!1,He=!1,Qi=!1,Jf=!1,Cg=typeof WeakSet=="function"?WeakSet:Set,En=null,Ji=!1,Ho=!1,du=!1,$f=!1;function Fx(t,e,i){if(t=t.containerInfo,Th=Bs,t=Np(t),Ic(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{r.nodeType,g.nodeType}catch{r=null;break t}var M=0,P=-1,Y=-1,et=0,pt=0,W=t,$=null;e:for(;;){for(var Dt;W!==r||c!==0&&W.nodeType!==3||(P=M+c),W!==g||l!==0&&W.nodeType!==3||(Y=M+l),W.nodeType===3&&(M+=W.nodeValue.length),(Dt=W.firstChild)!==null;)$=W,W=Dt;for(;;){if(W===t)break e;if($===r&&++et===c&&(P=M),$===g&&++pt===l&&(Y=M),(Dt=W.nextSibling)!==null)break;W=$,$=W.parentNode}W=Dt}r=P===-1||Y===-1?null:{start:P,end:Y}}else r=null}r=r||{start:0,end:0}}else r=null;for(bh={focusedElem:t,selectionRange:r},Bs=!1,i=(i&335544064)===i,En=e,e=i?9270:1024;En!==null;){if(t=En,i&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)i&&Zf(r[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&Eg(t),pu(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&Zf(r),pu(i);continue}else if(r!==null&&r.memoizedState!==null){i&&Eg(t),pu(i);continue}}r=t.child,(t.subtreeFlags&e)!==0&&r!==null?(r.return=t,En=r):(i&&bg(t),pu(i))}}si=null}function pu(t){for(;En!==null;){var e=En,i=t,r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var c=e.stateNode;try{var g=wr(e.type,l);i=c.getSnapshotBeforeUpdate(g,r),c.__reactInternalSnapshotBeforeUpdate=i}catch(M){Ge(e,e.return,M)}}break;case 3:if((l&1024)!==0){if(r=e.stateNode.containerInfo,i=r.nodeType,i===9)Nh(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Nh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=sa(r.memoizedProps,r.stateNode),l=e.memoizedProps,l=oa(l.default,l.update),l!=="none"&&Ss(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=e.sibling,r!==null){r.return=e.return,En=r;break}En=e.return}}function wg(t,e,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:$i(t,i),r&4&&Bo(5,i);break;case 1:if($i(t,i),r&4)if(t=i.stateNode,e===null)try{t.componentDidMount()}catch(g){Ge(i,i.return,g)}else{var l=wr(i.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Ge(i,i.return,g)}}r&64&&_g(i),r&512&&ji(i,i.return);break;case 3:if($i(t,i),r&64&&(t=i.updateQueue,t!==null)){if(e=null,i.child!==null)switch(i.child.tag){case 27:case 5:e=i.child.stateNode;break;case 1:e=i.child.stateNode}try{sm(t,e)}catch(g){Ge(i,i.return,g)}}break;case 27:e===null&&r&4&&yg(i);case 26:case 5:$i(t,i),e===null&&r&4&&Xf(i),r&512&&ji(i,i.return);break;case 12:$i(t,i);break;case 31:$i(t,i),r&4&&Ug(t,i);break;case 13:$i(t,i),r&4&&Og(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=Jx.bind(null,i),Uy(t,i))));break;case 22:if(r=i.memoizedState!==null||yn,!r){var c=e!==null&&e.memoizedState!==null||He;e=yn,l=He,yn=r,(He=c)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Ui(t,i,r)):$i(t,i),yn=e,He=l}break;case 30:$i(t,i),r&512&&ji(i,i.return);break;case 7:r&512&&ji(i,i.return);default:$i(t,i)}}function th(t,e){for(t=t.child;t!==null;)Dg(t,e),t=t.sibling}function Dg(t,e){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(e){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,g=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(P){Ge(t,t.return,P)}eh(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,Ue=!0}catch(P){Ge(t,t.return,P)}break;case 18:try{var M=t.stateNode;e?E_(M,!0):E_(t.stateNode,!1)}catch(P){Ge(t,t.return,P)}break;case 22:case 23:t.memoizedState===null&&th(t,e);break;default:th(t,e)}}function eh(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=e;switch(i.tag){case 4:Dg(i,r);break t;case 22:i.memoizedState===null&&eh(i,r);break t;default:eh(i,r)}}t=t.sibling}}function Lg(t){var e=t.alternate;e!==null&&(t.alternate=null,Lg(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&pr(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var nn=null,Qn=!1;function Li(t,e,i){for(i=i.child;i!==null;)Ng(t,e,i),i=i.sibling}function Ng(t,e,i){if(Le&&typeof Le.onCommitFiberUnmount=="function")try{Le.onCommitFiberUnmount(Ze,i)}catch{}switch(i.tag){case 26:He||Rn(i,e),Li(t,e,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!He&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:He||Rn(i,e),Io(i);var r=nn,l=Qn;Qa(i.type)&&(nn=i.stateNode,Qn=!1),Li(t,e,i),z_(i.stateNode,i.type,i.memoizedProps),nn=r,Qn=l;break;case 5:He||Rn(i,e),Io(i);case 6:if(i.tag===6&&Io(i),r=nn,l=Qn,nn=null,Li(t,e,i),nn=r,Qn=l,nn!==null)if(Qn)try{(nn.nodeType===9?nn.body:nn.nodeName==="HTML"?nn.ownerDocument.body:nn).removeChild(i.stateNode),Ue=!0}catch(c){Ge(i,e,c)}else try{nn.removeChild(i.stateNode),Ue=!0}catch(c){Ge(i,e,c)}break;case 18:nn!==null&&(Qn?(t=nn,y_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Is(t)):y_(nn,i.stateNode));break;case 4:r=nn,l=Qn,nn=i.stateNode.containerInfo,Qn=!0,Li(t,e,i),nn=r,Qn=l;break;case 0:case 11:case 14:case 15:Wa(2,i,e),He||Wa(4,i,e),Li(t,e,i);break;case 1:He||(Rn(i,e),r=i.stateNode,typeof r.componentWillUnmount=="function"&&vg(i,e,r)),Li(t,e,i);break;case 21:Li(t,e,i);break;case 22:He=(r=He)||i.memoizedState!==null,Li(t,e,i),He=r;break;case 30:Rn(i,e),Li(t,e,i);break;case 7:He||Rn(i,e),Li(t,e,i);break;default:Li(t,e,i)}}function Ug(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Is(t)}catch(i){Ge(e,e.return,i)}}}function Og(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Is(t)}catch(i){Ge(e,e.return,i)}}function Gx(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Cg),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Cg),e;default:throw Error(s(435,t.tag))}}function mu(t,e){var i=Gx(t);e.forEach(function(r){if(!i.has(r)){i.add(r);var l=$x.bind(null,t,r);r.then(l,l)}})}function Vn(t,e,i){var r=e.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],g=t,M=e,P=M;t:for(;P!==null;){switch(P.tag){case 27:if(Qa(P.type)){nn=P.stateNode,Qn=!1;break t}break;case 5:nn=P.stateNode,Qn=!1;break t;case 3:case 4:nn=P.stateNode.containerInfo,Qn=!0;break t}P=P.return}if(nn===null)throw Error(s(160));Ng(g,M,c),nn=null,Qn=!1,g=c.alternate,g!==null&&(g.return=null),c.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)Pg(e,t,i),e=e.sibling}var Ni=null;function Pg(t,e,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var g=r[c];g.ref.impl=g.nextImpl}Vn(e,t,i),Xn(t),l&4&&(Wa(3,t,t.return),Bo(3,t),Wa(5,t,t.return));break;case 1:Vn(e,t,i),Xn(t),l&512&&(He||r===null||Rn(r,r.return)),l&64&&yn&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?e:i.concat(e))));break;case 26:if(c=Ni,Vn(e,t,i),Xn(t),l&512&&(He||r===null||Rn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(yn)t.stateNode=v_(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(e){case"title":r=l.getElementsByTagName("title")[0],(!r||r[qe]||r[ye]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(e),l.head.insertBefore(r,l.querySelector("head > title"))),Cn(r,e,i),r[ye]=t,on(r),e=r;break t;case"link":if(c=V_("link","href",l).get(e+(i.href||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(g,1);break e}}r=l.createElement(e),Cn(r,e,i),l.head.appendChild(r);break;case"meta":if(c=V_("meta","content",l).get(e+(i.content||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(g,1);break e}}r=l.createElement(e),Cn(r,e,i),l.head.appendChild(r);break;default:throw Error(s(468,e))}r[ye]=t,on(r),e=r}t.stateNode=e}else yn||Hh(c,t.type,t.stateNode);else t.stateNode=G_(c,i,t.memoizedProps);else l!==i?(l===null?(e=r.stateNode,e===null||He||e.parentNode.removeChild(e)):l.count--,i===null?yn||Hh(c,t.type,t.stateNode):G_(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&Wf(t,t.memoizedProps,r.memoizedProps);break;case 27:Vn(e,t,i),Xn(t),l&512&&(He||r===null||Rn(r,r.return)),r!==null&&l&4&&Wf(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=Qi,Qi=!1,Vn(e,t,i),Qi=c,Xn(t),l&512&&(He||r===null||Rn(r,r.return)),t.flags&32){e=t.stateNode;try{es(e,""),Ue=!0}catch(et){Ge(t,t.return,et)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,Wf(t,e,r!==null?r.memoizedProps:e)),l&1024&&(Jf=!0);break;case 6:if(Vn(e,t,i),Xn(t),l&4){if(t.stateNode===null)throw Error(s(162));e=t.memoizedProps,i=t.stateNode;try{i.nodeValue=e,Ue=!0}catch(et){Ge(t,t.return,et)}}break;case 3:if(Ue=!1,Du=null,c=Ni,Ni=jo(e.containerInfo),Vn(e,t,i),Ni=c,Xn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Is(e.containerInfo)}catch(et){Ge(t,t.return,et)}Jf&&(Jf=!1,zg(t)),Ue=!1;break;case 4:l=Qi,Qi=yn,r=np(),c=Ni,Ni=jo(t.stateNode.containerInfo),Vn(e,t,i),Xn(t),Ni=c,Ue&&Ho&&(du=!0),Ue=r,Qi=l;break;case 12:Vn(e,t,i),Xn(t);break;case 31:Vn(e,t,i),Xn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,mu(t,e)));break;case 13:Vn(e,t,i),Xn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(vu=Kt()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,mu(t,e)));break;case 22:c=t.memoizedState!==null,g=r!==null&&r.memoizedState!==null;var M=yn,P=He,Y=Qi;yn=M||c,Qi=Y||c,He=P||g,Vn(e,t,i),He=P,Qi=Y,yn=M,Xn(t),l&8192&&(e=t.stateNode,e._visibility=c?e._visibility&-2:e._visibility|1,!c||r===null||g||yn||He||(e=g||He,i=yn,r=He,yn=c||yn,He=e,qa(t,2),yn=i,He=r),!c&&Qi||th(t,c)),l&4&&(e=t.updateQueue,e!==null&&(i=e.retryQueue,i!==null&&(e.retryQueue=null,mu(t,i))));break;case 19:Vn(e,t,i),Xn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,mu(t,e)));break;case 30:l&512&&(He||r===null||Rn(r,r.return)),l=np(),c=Ho,g=(i&335544064)===i,M=t.memoizedProps,Ho=g&&oa(M.default,M.update)!=="none",Vn(e,t,i),Xn(t),g&&r!==null&&Ue&&(t.flags|=4),Ho=c,Ue=l;break;case 21:break;case 7:l&512&&(He||r===null||Rn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Vn(e,t,i),Xn(t)}}function Xn(t){var e=t.flags;if(e&2){try{for(var i,r=t.return;r!==null;){if(xg(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(Vf(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(Gf(l))break;l=l.return}var g=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var M=i.stateNode,P=qf(t);uu(t,P,M,g);break;case 5:var Y=i.stateNode;i.flags&32&&(es(Y,""),i.flags&=-33);var et=qf(t);uu(t,et,Y,g);break;case 3:case 4:var pt=i.stateNode.containerInfo,W=qf(t);kf(t,W,pt,g);break;default:throw Error(s(161))}}catch($){Ge(t,t.return,$)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function zg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;zg(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Bs=!0,e.reset(),Bs=!1),t=t.sibling}}function xs(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)Bg(e,t),e=e.sibling;else Rg(e)}function Bg(t,e){var i=t.alternate;if(i===null)Yf(t,!1);else switch(t.tag){case 3:if($f=Ji=!1,Mg(),xs(e,t),!Ji&&!du){if(t=Zi,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];T_(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),$f=!0}Zi=null;break;case 5:xs(e,t);break;case 4:r=Ji,Ji=!1,xs(e,t),Ji&&(du=!0),Ji=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?Yf(t,!1):xs(e,t));break;case 30:r=Ji,l=Mg(),Ji=!1,xs(e,t),Ji&&(t.flags|=4);var c=t.memoizedProps,g=t.stateNode;e=sa(c,g),g=sa(i.memoizedProps,g);var M=oa(c.default,c.update);M==="none"?e=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,Kn=0,e=Qf(t,i,e,g,M,c,!0),Kn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(Rs(t,t.memoizedProps.onUpdate),Zi=l):l!==null&&(l.push.apply(l,Zi),Zi=l),Ji=(t.flags&32)!==0?!0:r;break;default:xs(e,t)}}function $i(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)wg(t,e.alternate,e),e=e.sibling}function qa(t,e){for(t=t.child;t!==null;){var i=t,r=e;switch(i.tag){case 0:case 11:case 14:case 15:Wa(4,i,i.return),qa(i,r);break;case 1:Rn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&vg(i,i.return,l),qa(i,r);break;case 27:(r&2)!==0&&z_(i.stateNode,i.type,i.memoizedProps);case 5:Rn(i,i.return),i.tag!==5&&i.tag!==27||Io(i),qa(i,r);break;case 6:Io(i);break;case 26:Rn(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||He||l.parentNode.removeChild(l),qa(i,r);break;case 22:i.memoizedState===null&&qa(i,r);break;case 30:Rn(i,i.return),qa(i,r);break;case 7:Rn(i,i.return);default:qa(i,r)}t=t.sibling}}function Ui(t,e,i){for(i=(e.subtreeFlags&8772)!==0?i:i&-2,e=e.child;e!==null;){var r=e.alternate,l=t,c=e,g=c.flags,M=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:Ui(l,c,i),Bo(4,c);break;case 1:if(Ui(l,c,i),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(et){Ge(r,r.return,et)}if(r=c,l=r.updateQueue,l!==null){var P=r.stateNode;try{var Y=l.shared.hiddenCallbacks;if(Y!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Y.length;l++)rm(Y[l],P)}catch(et){Ge(r,r.return,et)}}M&&g&64&&_g(c),ji(c,c.return);break;case 27:(i&2)!==0&&yg(c);case 5:c.tag!==5&&c.tag!==27||Sg(c),Ui(l,c,i),M&&r===null&&g&4&&Xf(c),ji(c,c.return);break;case 6:Sg(c);break;case 26:P=c.stateNode,c.memoizedState!==null||P===null||yn||Hh(jo(P.ownerDocument),c.type,P),Ui(l,c,i),M&&r===null&&g&4&&Xf(c),ji(c,c.return);break;case 12:Ui(l,c,i);break;case 31:Ui(l,c,i),M&&g&4&&Ug(l,c);break;case 13:Ui(l,c,i),M&&g&4&&Og(l,c);break;case 22:c.memoizedState===null&&Ui(l,c,i),ji(c,c.return);break;case 30:Ui(l,c,i),ji(c,c.return);break;case 7:ji(c,c.return);default:Ui(l,c,i)}e=e.sibling}}function nh(t,e){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&To(i))}function ih(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&To(t))}function Mi(t,e,i,r){var l=(i&335544064)===i;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)Ig(t,e,i,r),e=e.sibling;else l&&Ag(e)}function Ig(t,e,i,r){var l=(i&335544064)===i;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&hu(e);var c=e.flags;switch(e.tag){case 0:case 11:case 15:Mi(t,e,i,r),c&2048&&Bo(9,e);break;case 1:Mi(t,e,i,r);break;case 3:Mi(t,e,i,r),l&&$f&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,e.alternate!==null&&(c=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==c&&(e.refCount++,c!=null&&To(c)));break;case 12:if(c&2048){Mi(t,e,i,r),c=e.stateNode;try{var g=e.memoizedProps,M=g.id,P=g.onPostCommit;typeof P=="function"&&P(M,e.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(Y){Ge(e,e.return,Y)}}else Mi(t,e,i,r);break;case 31:Mi(t,e,i,r);break;case 13:Mi(t,e,i,r);break;case 23:break;case 22:g=e.stateNode,M=e.alternate,e.memoizedState!==null?(l&&M!==null&&M.memoizedState===null&&hu(M),g._visibility&2?Mi(t,e,i,r):Fo(t,e)):(l&&M!==null&&M.memoizedState!==null&&hu(e),g._visibility&2?Mi(t,e,i,r):(g._visibility|=2,ys(t,e,i,r,(e.subtreeFlags&10256)!==0||!1))),c&2048&&nh(M,e);break;case 24:Mi(t,e,i,r),c&2048&&ih(e.alternate,e);break;case 30:l&&(c=e.alternate,c!==null&&(Ki(c.child,!0),Ki(e.child,!0))),Mi(t,e,i,r);break;default:Mi(t,e,i,r)}}function ys(t,e,i,r,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=t,g=e,M=i,P=r,Y=g.flags;switch(g.tag){case 0:case 11:case 15:ys(c,g,M,P,l),Bo(8,g);break;case 23:break;case 22:var et=g.stateNode;g.memoizedState!==null?et._visibility&2?ys(c,g,M,P,l):Fo(c,g):(et._visibility|=2,ys(c,g,M,P,l)),l&&Y&2048&&nh(g.alternate,g);break;case 24:ys(c,g,M,P,l),l&&Y&2048&&ih(g.alternate,g);break;default:ys(c,g,M,P,l)}e=e.sibling}}function Fo(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var i=t,r=e,l=r.flags;switch(r.tag){case 22:Fo(i,r),l&2048&&nh(r.alternate,r);break;case 24:Fo(i,r),l&2048&&ih(r.alternate,r);break;default:Fo(i,r)}e=e.sibling}}var Dr=8192;function Lr(t,e,i){if(t.subtreeFlags&Dr)for(t=t.child;t!==null;)Hg(t,e,i),t=t.sibling}function Hg(t,e,i){switch(t.tag){case 26:Lr(t,e,i),t.flags&Dr&&(t.memoizedState!==null?Yy(i,Ni,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&k_(i,t)));break;case 5:Lr(t,e,i),t.flags&Dr&&(t=t.stateNode,(e&335544128)===e&&k_(i,t));break;case 3:case 4:var r=Ni;Ni=jo(t.stateNode.containerInfo),Lr(t,e,i),Ni=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Dr,Dr=16777216,Lr(t,e,i),Dr=r):Lr(t,e,i));break;case 30:if((t.flags&Dr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,si===null&&(si=new Map),si.set(r,l)}Lr(t,e,i);break;default:Lr(t,e,i)}}function Fg(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Go(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];En=r,Vg(r,t)}Fg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Gg(t),t=t.sibling}function Gg(t){switch(t.tag){case 0:case 11:case 15:Go(t),t.flags&2048&&Wa(9,t,t.return);break;case 3:Go(t);break;case 12:Go(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,gu(t)):Go(t);break;default:Go(t)}}function gu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];En=r,Vg(r,t)}Fg(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Wa(8,e,e.return),gu(e);break;case 22:i=e.stateNode,i._visibility&2&&(i._visibility&=-3,gu(e));break;default:gu(e)}t=t.sibling}}function Vg(t,e){for(;En!==null;){var i=En;switch(i.tag){case 0:case 11:case 15:Wa(8,i,e);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:To(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,En=r;else t:for(i=t;En!==null;){r=En;var l=r.sibling,c=r.return;if(Lg(r),r===i){En=null;break t}if(l!==null){l.return=c,En=l;break t}En=c}}}var Vx={getCacheForType:function(t){var e=Tn(hn),i=e.data.get(t);return i===void 0&&(i=t(),e.data.set(t,i)),i},cacheSignal:function(){return Tn(hn).controller.signal}},Xx=typeof WeakMap=="function"?WeakMap:Map,Be=0,Ke=null,be=null,Re=0,Fe=0,oi=null,ka=!1,Es=!1,ah=!1,ga=0,un=0,Ya=0,Nr=0,_u=0,li=0,Ms=0,Vo=null,Jn=null,rh=!1,vu=0,Xg=0,Su=1/0,xu=null,ja=null,rn=0,Oi=null,Ur=null,ta=0,sh=0,oh=null,Wg=null,Ts=null,bs=null,As=null,Xo=0,yu=null;function ui(){return(Be&2)!==0&&Re!==0?Re&-Re:Tt.T!==null?_h():de()}function qg(){if(li===0)if((Re&536870912)===0||Ee){var t=zt;zt<<=1,(zt&3932160)===0&&(zt=262144),li=t}else li=536870912;return t=bn.current,t!==null&&(t.flags|=32),li}function Rs(t,e){if(e!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=b_(sa(t.memoizedProps,i))),bs===null&&(bs=[]),bs.push(e.bind(null,r))}}function $n(t,e,i){(t===Ke&&(Fe===2||Fe===9)||t.cancelPendingCommit!==null)&&(Cs(t,0),Za(t,Re,li,!1)),nt(t,i),((Be&2)===0||t!==Ke)&&(t===Ke&&((Be&2)===0&&(Nr|=i),un===4&&Za(t,Re,li,!1)),ea(t))}function kg(t,e,i){if((Be&6)!==0)throw Error(s(327));var r=!i&&(e&127)===0&&(e&t.expiredLanes)===0||Xe(t,e),l=r?kx(t,e):uh(t,e,!0),c=r;do{if(l===0){Es&&!r&&Za(t,e,0,!1);break}else{if(i=t.current.alternate,c&&!Wx(i)){l=uh(t,e,!1),c=!1;continue}if(l===2){if(c=e,t.errorRecoveryDisabledLanes&c)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){e=g;t:{var M=t;l=Vo;var P=M.current.memoizedState.isDehydrated;if(P&&(Cs(M,g).flags|=256),g=uh(M,g,!1),g!==2&&g!==6){if(ah&&!P){M.errorRecoveryDisabledLanes|=c,Nr|=c,l=4;break t}c=Jn,Jn=l,c!==null&&(Jn===null?Jn=c:Jn.push.apply(Jn,c))}l=g}if(c=!1,l!==2)continue}}if(l===1){Cs(t,0),Za(t,e,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Za(r,e,li,!ka);break t;case 2:Jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(l=vu+300-Kt(),10<l)){if(Za(r,e,li,!ka),xe(r,0,!0)!==0)break t;ta=e,r.timeoutHandle=Ch(Yg.bind(null,r,i,Jn,xu,rh,e,li,Nr,Ms,ka,c,"Throttled",-0,0),l);break t}Yg(r,i,Jn,xu,rh,e,li,Nr,Ms,ka,c,null,-0,0)}}break}while(!0);ea(t)}function Yg(t,e,i,r,l,c,g,M,P,Y,et,pt,W,$){t.timeoutHandle=-1;var Dt=e.subtreeFlags,Wt=(c&335544064)===c;if(pt=null,(Wt||Dt&8192||(Dt&16785408)===16785408)&&(pt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:qi},si=null,Hg(e,c,pt),Wt&&(Dt=pt,Wt=t.containerInfo,Wt=(Wt.nodeType===9?Wt:Wt.ownerDocument).__reactViewTransition,Wt!=null&&(Dt.count++,Dt.waitingForViewTransition=!0,Dt=Qo.bind(Dt),Wt.finished.then(Dt,Dt))),Dt=(c&62914560)===c?vu-Kt():(c&4194048)===c?Xg-Kt():0,Dt=jy(pt,Dt),Dt!==null)){ta=c,t.cancelPendingCommit=Dt(e_.bind(null,t,e,c,i,r,l,g,M,P,Y,et,pt,null,W,$)),Za(t,c,g,!Y);return}e_(t,e,c,i,r,l,g,M,P,Y,et,pt)}function Wx(t){for(var e=t;;){var i=e.tag;if((i===0||i===11||i===15)&&e.flags&16384&&(i=e.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],c=l.getSnapshot;l=l.value;try{if(!ai(c(),l))return!1}catch{return!1}}if(i=e.child,e.subtreeFlags&16384&&i!==null)i.return=e,e=i;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Za(t,e,i,r){e=fn(t,e),e&=~_u,e&=~Nr,t.suspendedLanes|=e,t.pingedLanes&=~e,r&&(t.warmLanes|=e),r=t.expirationTimes;for(var l=e;0<l;){var c=31-ze(l),g=1<<c;r[c]=-1,l&=~g}i!==0&&rt(t,i,e)}function Eu(){return(Be&6)===0?(Wo(0),!1):!0}function lh(){if(be!==null){if(Fe===0)var t=be.return;else t=be,ca=xr=null,gf(t),ps=null,Ro=0,t=be;for(;t!==null;)gg(t.alternate,t),t=t.return;be=null}}function Cs(t,e){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,py(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),ta=0,lh(),Ke=t,be=i=la(t.current,null),Re=e,Fe=0,oi=null,ka=!1,Es=Xe(t,e),ah=!1,Ms=li=_u=Nr=Ya=un=0,Jn=Vo=null,rh=!1,ga=fn(t,e),Dl(),i}function jg(t,e){pe=null,Tt.H=eu,e===ds||e===Gl?(e=em(),Fe=3):e===nf?(e=em(),Fe=4):Fe=e===Lf?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,oi=e,be===null&&(un=1,nu(t,Si(e,t.current)))}function Zg(){var t=bn.current;return t===null?!0:(Re&4194048)===Re?Pn===null:(Re&62914560)===Re||(Re&536870912)!==0?t===Pn:!1}function Kg(){var t=Tt.H;return Tt.H=eu,t===null?eu:t}function Qg(){var t=Tt.A;return Tt.A=Vx,t}function Mu(){un=4,ka||(Re&4194048)!==Re&&bn.current!==null||(Es=!0),(Ya&134217727)===0&&(Nr&134217727)===0||Ke===null||Za(Ke,Re,li,!1)}function uh(t,e,i){var r=Be;Be|=2;var l=Kg(),c=Qg();(Ke!==t||Re!==e)&&(xu=null,Cs(t,e)),e=!1;var g=un;t:do try{if(Fe!==0&&be!==null){var M=be,P=oi;switch(Fe){case 8:lh(),g=6;break t;case 3:case 2:case 9:case 6:bn.current===null&&(e=!0);var Y=Fe;if(Fe=0,oi=null,ws(t,M,P,Y),i&&Es){g=0;break t}break;default:Y=Fe,Fe=0,oi=null,ws(t,M,P,Y)}}qx(),g=un;break}catch(et){jg(t,et)}while(!0);return e&&t.shellSuspendCounter++,ca=xr=null,Be=r,Tt.H=l,Tt.A=c,be===null&&(Ke=null,Re=0,Dl()),g}function qx(){for(;be!==null;)Jg(be)}function kx(t,e){var i=Be;Be|=2;var r=Kg(),l=Qg();Ke!==t||Re!==e?(xu=null,Su=Kt()+500,Cs(t,e)):Es=Xe(t,e);t:do try{if(Fe!==0&&be!==null){e=be;var c=oi;e:switch(Fe){case 1:Fe=0,oi=null,ws(t,e,c,1);break;case 2:case 9:if($p(c)){Fe=0,oi=null,$g(e);break}e=function(){Fe!==2&&Fe!==9||Ke!==t||(Fe=7),ea(t)},c.then(e,e);break t;case 3:Fe=7;break t;case 4:Fe=5;break t;case 7:$p(c)?(Fe=0,oi=null,$g(e)):(Fe=0,oi=null,ws(t,e,c,7));break;case 5:var g=null;switch(be.tag){case 26:g=be.memoizedState;case 5:case 27:var M=be;if(g?W_(g):M.stateNode.complete){Fe=0,oi=null;var P=M.sibling;if(P!==null)be=P;else{var Y=M.return;Y!==null?(be=Y,Tu(Y)):be=null}break e}}Fe=0,oi=null,ws(t,e,c,5);break;case 6:Fe=0,oi=null,ws(t,e,c,6);break;case 8:lh(),un=6;break t;default:throw Error(s(462))}}Yx();break}catch(et){jg(t,et)}while(!0);return ca=xr=null,Tt.H=r,Tt.A=l,Be=i,be!==null?0:(Ke=null,Re=0,Dl(),un)}function Yx(){for(;be!==null&&!we();)Jg(be)}function Jg(t){var e=pg(t.alternate,t,ga);t.memoizedProps=t.pendingProps,e===null?Tu(t):be=e}function $g(t){var e=t,i=e.alternate;switch(e.tag){case 15:case 0:e=og(i,e,e.pendingProps,e.type,void 0,Re);break;case 11:e=og(i,e,e.pendingProps,e.type.render,e.ref,Re);break;case 5:gf(e);var r=e;r===xn&&(Ee?(zl(r),r.tag===5&&r.stateNode!=null&&(Qe=r.stateNode)):(zl(r),Ee=!0));default:gg(i,e),e=be=Vp(e,ga),e=pg(i,e,ga)}t.memoizedProps=t.pendingProps,e===null?Tu(t):be=e}function ws(t,e,i,r){ca=xr=null,gf(e),ps=null,Ro=0;var l=e.return;try{if(Ox(t,l,e,i,Re)){un=1,nu(t,Si(i,t.current)),be=null;return}}catch(c){if(l!==null)throw be=l,c;un=1,nu(t,Si(i,t.current)),be=null;return}e.flags&32768?(Ee||r===1?t=!0:Es||(Re&536870912)!==0?t=!1:(ka=t=!0,(r===2||r===9||r===3||r===6)&&(r=bn.current,r!==null&&r.tag===13&&(r.flags|=16384))),t_(e,t)):Tu(e)}function Tu(t){var e=t;do{if((e.flags&32768)!==0){t_(e,ka);return}t=e.return;var i=Ix(e.alternate,e,ga);if(i!==null){be=i;return}if(e=e.sibling,e!==null){be=e;return}be=e=t}while(e!==null);un===0&&(un=5)}function t_(t,e){do{var i=Hx(t.alternate,t);if(i!==null){i.flags&=32767,be=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!e&&(t=t.sibling,t!==null)){be=t;return}be=t=i}while(t!==null);un=6,be=null}function e_(t,e,i,r,l,c,g,M,P,Y,et,pt){t.cancelPendingCommit=null;do bu();while(rn!==0);if((Be&6)!==0)throw Error(s(327));if(e!==null){if(e===t.current)throw Error(s(177));t===Ke&&(be=Ke=null,Re=0),Ur=e,Oi=t,ta=i,oh=l,Wg=r,jx(t,e,i,g,M,P,pt)}}function jx(t,e,i,r,l,c,g){var M=e.lanes|e.childLanes;if(sh=M,M|=Xc,ut(t,i,M,r,l,c),bs=null,(i&335544064)===i?(As=Ex(t),r=10262):(As=null,r=10256),(e.subtreeFlags&r)!==0||(e.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,ty(Rt,function(){return dh(),null})):(t.callbackNode=null,t.callbackPriority=0),cu=!1,r=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||r){r=Tt.T,Tt.T=null,l=X.p,X.p=2,c=Be,Be|=4;try{Fx(t,e,i)}finally{Be=c,X.p=l,Tt.T=r}}rn=1,cu?Ts=xy(g,t.containerInfo,As,ch,fh,Kx,hh,dh,Zx):(ch(),fh(),hh())}function Zx(t){if(rn!==0){var e=Oi.onRecoverableError;e(t,{componentStack:null})}}function Kx(){rn===3&&(rn=0,Bg(Ur,Oi),rn=4)}function ch(){if(rn===1){rn=0;var t=Oi,e=Ur,i=ta,r=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||r){r=Tt.T,Tt.T=null;var l=X.p;X.p=2;var c=Be;Be|=4;try{Ho=du=!1,Pg(e,t,i),i=bh;var g=Np(t.containerInfo),M=i.focusedElem,P=i.selectionRange;if(g!==M&&M&&M.ownerDocument&&Lp(M.ownerDocument.documentElement,M)){if(P!==null&&Ic(M)){var Y=P.start,et=P.end;if(et===void 0&&(et=Y),"selectionStart"in M)M.selectionStart=Y,M.selectionEnd=Math.min(et,M.value.length);else{var pt=M.ownerDocument||document,W=pt&&pt.defaultView||window;if(W.getSelection){var $=W.getSelection(),Dt=M.textContent.length,Wt=Math.min(P.start,Dt),me=P.end===void 0?Wt:Math.min(P.end,Dt);!$.extend&&Wt>me&&(g=me,me=Wt,Wt=g);var k=Dp(M,Wt),I=Dp(M,me);if(k&&I&&($.rangeCount!==1||$.anchorNode!==k.node||$.anchorOffset!==k.offset||$.focusNode!==I.node||$.focusOffset!==I.offset)){var J=pt.createRange();J.setStart(k.node,k.offset),$.removeAllRanges(),Wt>me?($.addRange(J),$.extend(I.node,I.offset)):(J.setEnd(I.node,I.offset),$.addRange(J))}}}}for(pt=[],$=M;$=$.parentNode;)$.nodeType===1&&pt.push({element:$,left:$.scrollLeft,top:$.scrollTop});for(typeof M.focus=="function"&&M.focus(),M=0;M<pt.length;M++){var dt=pt[M];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}Bs=!!Th,bh=Th=null}finally{Be=c,X.p=l,Tt.T=r}}t.current=e,rn=2}}function fh(){if(rn===2){rn=0;var t=Oi,e=Ur,i=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||i){i=Tt.T,Tt.T=null;var r=X.p;X.p=2;var l=Be;Be|=4;try{wg(t,e.alternate,e)}finally{Be=l,X.p=r,Tt.T=i}}rn=3}}function hh(){if(rn===4||rn===3){rn=0;var t=Ts;Ts=null,Se();var e=Oi,i=Ur,r=ta,l=Wg,c=(r&335544064)===r?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?rn=5:(rn=0,Ur=Oi=null,n_(e,e.pendingLanes)),c=e.pendingLanes,c===0&&(ja=null),se(r),i=i.stateNode,Le&&typeof Le.onCommitFiberRoot=="function")try{Le.onCommitFiberRoot(Ze,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Tt.T,c=X.p,X.p=2,Tt.T=null;try{for(var g=e.onRecoverableError,M=0;M<l.length;M++){var P=l[M];g(P.value,{componentStack:P.stack})}}finally{Tt.T=i,X.p=c}}if(l=bs,g=As,As=null,l!==null&&(bs=null,g===null&&(g=[]),t!==null))for(P=0;P<l.length;P++)i=(0,l[P])(g),i!==void 0&&t.finished.finally(i);(ta&3)!==0&&bu(),ea(e),c=e.pendingLanes,(r&261930)!==0&&(c&42)!==0?e===yu?Xo++:(Xo=0,yu=e):(Xo=0,yu=null),Wo(0)}}function n_(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,To(e)))}function bu(){return Ts!==null&&(Ts.skipTransition(),Ts=null),ch(),fh(),hh(),dh()}function dh(){if(rn!==5)return!1;var t=Oi,e=sh;sh=0;var i=se(ta),r=Tt.T,l=X.p;try{X.p=32>i?32:i,Tt.T=null,i=oh,oh=null;var c=Oi,g=ta;if(rn=0,Ur=Oi=null,ta=0,(Be&6)!==0)throw Error(s(331));var M=Be;if(Be|=4,Gg(c.current),Ig(c,c.current,g,i),Be=M,Wo(0,!1),Le&&typeof Le.onPostCommitFiberRoot=="function")try{Le.onPostCommitFiberRoot(Ze,c)}catch{}return!0}finally{X.p=l,Tt.T=r,n_(t,e)}}function i_(t,e,i){e=Si(i,e),e=Df(t.stateNode,e,2),t=Fa(t,e,2),t!==null&&(nt(t,2),ea(t))}function Ge(t,e,i){if(t.tag===3)i_(t,t,i);else for(;e!==null;){if(e.tag===3){i_(e,t,i);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ja===null||!ja.has(r))){t=Si(i,t),i=$m(2),r=Fa(e,i,2),r!==null&&(tg(i,r,e,t),nt(r,2),ea(r));break}}e=e.return}}function ph(t,e,i){var r=t.pingCache;if(r===null){r=t.pingCache=new Xx;var l=new Set;r.set(e,l)}else l=r.get(e),l===void 0&&(l=new Set,r.set(e,l));l.has(i)||(ah=!0,l.add(i),t=Qx.bind(null,t,e,i),e.then(t,t))}function Qx(t,e,i){var r=t.pingCache;r!==null&&r.delete(e),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,Ke===t&&(Re&i)===i&&((un===4||un===3&&(Re&62914560)===Re&&300>Kt()-vu)&&(Be&2)===0?Cs(t,0):_u|=i,Ms===Re&&(Ms=0)),ea(t)}function a_(t,e){e===0&&(e=C()),t=_r(t,e),t!==null&&(nt(t,e),ea(t))}function Jx(t){var e=t.memoizedState,i=0;e!==null&&(i=e.retryLane),a_(t,i)}function $x(t,e){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(e),a_(t,i)}function ty(t,e){return Vt(t,e)}var Ds=null,Ls=null,mh=!1,Au=!1,gh=!1,Ka=0;function ea(t){t!==Ls&&t.next===null&&(Ls===null?Ds=Ls=t:Ls=Ls.next=t),Au=!0,mh||(mh=!0,ny())}function Wo(t,e){if(!gh&&Au){gh=!0;do for(var i=!1,r=Ds;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var g=r.suspendedLanes,M=r.pingedLanes;c=(1<<31-ze(42|t)+1)-1,c&=l&~(g&~M),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,l_(r,c))}else c=Re,c=xe(r,r===Ke?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Xe(r,c)||(i=!0,l_(r,c));r=r.next}while(i);gh=!1}}function ey(){r_()}function r_(){Au=mh=!1;var t=0;Ka!==0&&dy()&&(t=Ka);for(var e=Kt(),i=null,r=Ds;r!==null;){var l=r.next,c=s_(r,e);c===0?(r.next=null,i===null?Ds=l:i.next=l,l===null&&(Ls=i)):(i=r,(t!==0||(c&3)!==0)&&(Au=!0)),r=l}rn!==0&&rn!==5||Wo(t),Ka!==0&&(Ka=0)}function s_(t,e){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var g=31-ze(c),M=1<<g,P=l[g];P===-1?((M&i)===0||(M&r)!==0)&&(l[g]=On(M,e)):P<=e&&(t.expiredLanes|=M),c&=~M}if(e=Ke,i=Re,i=xe(t,t===e?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===e&&(Fe===2||Fe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&oe(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||Xe(t,i)){if(e=i&-i,e===t.callbackPriority)return e;switch(r!==null&&oe(r),se(i)){case 2:case 8:i=Nt;break;case 32:i=Rt;break;case 268435456:i=Yt;break;default:i=Rt}return r=o_.bind(null,t),i=Vt(i,r),t.callbackPriority=e,t.callbackNode=i,e}return r!==null&&r!==null&&oe(r),t.callbackPriority=2,t.callbackNode=null,2}function o_(t,e){if(rn!==0&&rn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(bu()&&t.callbackNode!==i)return null;var r=Re;return r=xe(t,t===Ke?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(kg(t,r,e),s_(t,Kt()),t.callbackNode!=null&&t.callbackNode===i?o_.bind(null,t):null)}function l_(t,e){if(bu())return null;kg(t,e,!0)}function ny(){my(function(){(Be&6)!==0?Vt(G,ey):r_()})}function _h(){if(Ka===0){var t=Mr;t===0&&(t=yt,yt<<=1,(yt&261888)===0&&(yt=256)),Ka=t}return Ka}function u_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:El(t)}function iy(t,e,i,r,l){if(e==="submit"&&i&&i.stateNode===l){var c=u_((l[We]||null).action),g=r.submitter;g&&(e=(e=g[We]||null)?u_(e.formAction):g.getAttribute("formAction"),e!==null&&(c=e,g=null));var M=new Al("action","action",null,r,l);t.push({event:M,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Ka!==0){var P=new FormData(l,g);bf(i,{pending:!0,data:P,method:l.method,action:c},null,P)}}else typeof c=="function"&&(M.preventDefault(),P=new FormData(l,g),bf(i,{pending:!0,data:P,method:l.method,action:c},c,P))},currentTarget:l}]})}}for(var vh=0;vh<Vc.length;vh++){var Sh=Vc[vh],ay=Sh.toLowerCase(),ry=Sh[0].toUpperCase()+Sh.slice(1);Di(ay,"on"+ry)}Di(Pp,"onAnimationEnd"),Di(zp,"onAnimationIteration"),Di(Bp,"onAnimationStart"),Di("dblclick","onDoubleClick"),Di("focusin","onFocus"),Di("focusout","onBlur"),Di(px,"onTransitionRun"),Di(mx,"onTransitionStart"),Di(gx,"onTransitionCancel"),Di(Ip,"onTransitionEnd"),$r("onMouseEnter",["mouseout","mouseover"]),$r("onMouseLeave",["mouseout","mouseover"]),$r("onPointerEnter",["pointerout","pointerover"]),$r("onPointerLeave",["pointerout","pointerover"]),Wi("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Wi("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Wi("onBeforeInput",["compositionend","keypress","textInput","paste"]),Wi("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Wi("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Wi("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),sy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(qo));function c_(t,e){e=(e&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var c=void 0;if(e)for(var g=r.length-1;0<=g;g--){var M=r[g],P=M.instance,Y=M.currentTarget;if(M=M.listener,P!==c&&l.isPropagationStopped())break t;c=M,l.currentTarget=Y;try{c(l)}catch(et){wl(et)}l.currentTarget=null,c=P}else for(g=0;g<r.length;g++){if(M=r[g],P=M.instance,Y=M.currentTarget,M=M.listener,P!==c&&l.isPropagationStopped())break t;c=M,l.currentTarget=Y;try{c(l)}catch(et){wl(et)}l.currentTarget=null,c=P}}}}function Ae(t,e){var i=e[mi];i===void 0&&(i=e[mi]=new Set);var r=t+"__bubble";i.has(r)||(f_(e,t,2,!1),i.add(r))}function xh(t,e,i){var r=0;e&&(r|=4),f_(i,t,r,e)}var Ru="_reactListening"+Math.random().toString(36).slice(2);function yh(t){if(!t[Ru]){t[Ru]=!0,Jr.forEach(function(i){i!=="selectionchange"&&(sy.has(i)||xh(i,!1,t),xh(i,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Ru]||(e[Ru]=!0,xh("selectionchange",!1,e))}}function f_(t,e,i,r){switch(tv(e)){case 2:var l=Jy;break;case 8:l=$y;break;default:l=Gh}i=l.bind(null,e,i,t),l=void 0,!Cc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(e,i,{capture:!0,passive:l}):t.addEventListener(e,i,!0):l!==void 0?t.addEventListener(e,i,{passive:l}):t.addEventListener(e,i,!1)}function Eh(t,e,i,r,l){var c=r;if((e&1)===0&&(e&2)===0&&r!==null)t:for(;;){if(r===null)return;var g=r.tag;if(g===3||g===4){var M=r.stateNode.containerInfo;if(M===l)break;if(g===4)for(g=r.return;g!==null;){var P=g.tag;if((P===3||P===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;M!==null;){if(g=ni(M),g===null)return;if(P=g.tag,P===5||P===6||P===26||P===27){r=c=g;continue t}M=M.parentNode}}r=r.return}fp(function(){var Y=c,et=Ac(i),pt=[];t:{var W=Hp.get(t);if(W!==void 0){var $=Al,Dt=t;switch(t){case"keypress":if(Tl(i)===0)break t;case"keydown":case"keyup":$=WS;break;case"focusin":Dt="focus",$=Nc;break;case"focusout":Dt="blur",$=Nc;break;case"beforeblur":case"afterblur":$=Nc;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":$=pp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":$=NS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":$=ZS;break;case Pp:case zp:case Bp:$=PS;break;case Ip:$=QS;break;case"scroll":case"scrollend":$=DS;break;case"wheel":$=$S;break;case"copy":case"cut":case"paste":$=BS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":$=gp;break;case"submit":$=YS;break;case"toggle":case"beforetoggle":$=ex}var Wt=(e&4)!==0,me=!Wt&&(t==="scroll"||t==="scrollend"),k=Wt?W!==null?W+"Capture":null:W;Wt=[];for(var I=Y,J;I!==null;){var dt=I;if(J=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||J===null||k===null||(dt=ho(I,k),dt!=null&&Wt.push(ko(I,dt,J))),me)break;I=I.return}0<Wt.length&&(W=new $(W,Dt,null,i,et),pt.push({event:W,listeners:Wt}))}}if((e&7)===0){t:{if($=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",$&&i!==bc&&(Dt=i.relatedTarget||i.fromElement)&&(ni(Dt)||Dt[$e]))break t;(W||$)&&(Dt=et.window===et?et:($=et.ownerDocument)?$.defaultView||$.parentWindow:window,W?($=i.relatedTarget||i.toElement,W=Y,$=$?ni($):null,$!==null&&(me=f($),Wt=$.tag,$!==me||Wt!==5&&Wt!==27&&Wt!==6)&&($=null)):(W=null,$=Y),W!==$&&(Wt=pp,dt="onMouseLeave",k="onMouseEnter",I="mouse",(t==="pointerout"||t==="pointerover")&&(Wt=gp,dt="onPointerLeave",k="onPointerEnter",I="pointer"),me=W==null?Dt:sn(W),J=$==null?Dt:sn($),Dt=new Wt(dt,I+"leave",W,i,et),Dt.target=me,Dt.relatedTarget=J,dt=null,ni(et)===Y&&(Wt=new Wt(k,I+"enter",$,i,et),Wt.target=J,Wt.relatedTarget=me,dt=Wt),me=dt,Wt=W&&$?B(W,$,oy):null,W!==null&&h_(pt,Dt,W,Wt,!1),$!==null&&me!==null&&h_(pt,me,$,Wt,!0)))}t:{if(W=Y?sn(Y):window,$=W.nodeName&&W.nodeName.toLowerCase(),$==="select"||$==="input"&&W.type==="file")var Xt=Tp;else if(Ep(W))if(bp)Xt=fx;else{Xt=ux;var Ce=lx}else $=W.nodeName,!$||$.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?Y&&Tc(Y.elementType)&&(Xt=Tp):Xt=cx;if(Xt&&(Xt=Xt(t,Y))){Mp(pt,Xt,i,et);break t}Ce&&Ce(t,W,Y)}switch(Ce=Y?sn(Y):window,t){case"focusin":(Ep(Ce)||Ce.contentEditable==="true")&&(rs=Ce,Hc=Y,yo=null);break;case"focusout":yo=Hc=rs=null;break;case"mousedown":Fc=!0;break;case"contextmenu":case"mouseup":case"dragend":Fc=!1,Up(pt,i,et);break;case"selectionchange":if(dx)break;case"keydown":case"keyup":Up(pt,i,et)}var jt;if(Oc)t:{switch(t){case"compositionstart":var re="onCompositionStart";break t;case"compositionend":re="onCompositionEnd";break t;case"compositionupdate":re="onCompositionUpdate";break t}re=void 0}else as?xp(t,i)&&(re="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(re="onCompositionStart");re&&(_p&&i.locale!=="ko"&&(as||re!=="onCompositionStart"?re==="onCompositionEnd"&&as&&(jt=hp()):(La=et,wc="value"in La?La.value:La.textContent,as=!0)),Ce=Cu(Y,re),0<Ce.length&&(re=new mp(re,t,null,i,et),pt.push({event:re,listeners:Ce}),jt?re.data=jt:(jt=yp(i),jt!==null&&(re.data=jt)))),(jt=ix?ax(t,i):rx(t,i))&&(re=Cu(Y,"onBeforeInput"),0<re.length&&(Ce=new mp("onBeforeInput","beforeinput",null,i,et),pt.push({event:Ce,listeners:re}),Ce.data=jt)),iy(pt,t,Y,i,et)}c_(pt,e)})}function ko(t,e,i){return{instance:t,listener:e,currentTarget:i}}function Cu(t,e){for(var i=e+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=ho(t,i),l!=null&&r.unshift(ko(t,l,c)),l=ho(t,e),l!=null&&r.push(ko(t,l,c))),t.tag===3)return r;t=t.return}return[]}function oy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function h_(t,e,i,r,l){for(var c=e._reactName,g=[];i!==null&&i!==r;){var M=i,P=M.alternate,Y=M.stateNode;if(M=M.tag,P!==null&&P===r)break;M!==5&&M!==26&&M!==27||Y===null||(P=Y,l?(Y=ho(i,c),Y!=null&&g.unshift(ko(i,Y,P))):l||(Y=ho(i,c),Y!=null&&g.push(ko(i,Y,P)))),i=i.return}g.length!==0&&t.push({event:e,listeners:g})}var ly=/\r\n?/g,uy=/\u0000|\uFFFD/g;function d_(t){return(typeof t=="string"?t:""+t).replace(ly,`
`).replace(uy,"")}function p_(t,e){return e=d_(e),d_(t)===e}function Ve(t,e,i,r,l,c){switch(i){case"children":if(typeof r=="string")e==="body"||e==="textarea"&&r===""||es(t,r);else if(typeof r=="number"||typeof r=="bigint")e!=="body"&&es(t,""+r);else return;break;case"className":yl(t,"class",r);break;case"tabIndex":yl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":yl(t,i,r);break;case"style":up(t,r,c);return;case"data":if(e!=="object"){yl(t,"data",r);break}case"src":case"href":if(r===""&&(e!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=El(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(e!=="input"&&Ve(t,e,"name",l.name,l,null),Ve(t,e,"formEncType",l.formEncType,l,null),Ve(t,e,"formMethod",l.formMethod,l,null),Ve(t,e,"formTarget",l.formTarget,l,null)):(Ve(t,e,"encType",l.encType,l,null),Ve(t,e,"method",l.method,l,null),Ve(t,e,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=El(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=qi);return;case"onScroll":r!=null&&Ae("scroll",t);return;case"onScrollEnd":r!=null&&Ae("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=El(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":Ae("beforetoggle",t),Ae("toggle",t),xl(t,"popover",r);break;case"xlinkActuate":aa(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":aa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":aa(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":aa(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":aa(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":aa(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":aa(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":aa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":aa(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":xl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=CS.get(i)||i,xl(t,i,r);else return}Ue=!0}function Mh(t,e,i,r,l,c){switch(i){case"style":up(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")es(t,r);else if(typeof r=="number"||typeof r=="bigint")es(t,""+r);else return;break;case"onScroll":r!=null&&Ae("scroll",t);return;case"onScrollEnd":r!=null&&Ae("scrollend",t);return;case"onClick":r!=null&&(t.onclick=qi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Sl.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),e=t[We]||null,e=e!=null?e[i]:null,typeof e=="function"&&t.removeEventListener(c,e,l),typeof r=="function")){typeof e!="function"&&e!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,r,l);break t}Ue=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):xl(t,i,r)}return}Ue=!0}function Cn(t,e,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ae("error",t),Ae("load",t);var r=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var g=i[c];if(g!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ve(t,e,c,g,i,null)}}l&&Ve(t,e,"srcSet",i.srcSet,i,null),r&&Ve(t,e,"src",i.src,i,null);return;case"input":Ae("invalid",t);var M=c=g=l=null,P=null,Y=null;for(r in i)if(i.hasOwnProperty(r)){var et=i[r];if(et!=null)switch(r){case"name":l=et;break;case"type":g=et;break;case"checked":P=et;break;case"defaultChecked":Y=et;break;case"value":c=et;break;case"defaultValue":M=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(s(137,e));break;default:Ve(t,e,r,et,i,null)}}rp(t,c,M,P,Y,g,l,!1);return;case"select":Ae("invalid",t),r=g=c=null;for(l in i)if(i.hasOwnProperty(l)&&(M=i[l],M!=null))switch(l){case"value":c=M;break;case"defaultValue":g=M;break;case"multiple":r=M;default:Ve(t,e,l,M,i,null)}e=c,i=g,t.multiple=!!r,e!=null?ts(t,!!r,e,!1):i!=null&&ts(t,!!r,i,!0);return;case"textarea":Ae("invalid",t),c=l=r=null;for(g in i)if(i.hasOwnProperty(g)&&(M=i[g],M!=null))switch(g){case"value":r=M;break;case"defaultValue":l=M;break;case"children":c=M;break;case"dangerouslySetInnerHTML":if(M!=null)throw Error(s(91));break;default:Ve(t,e,g,M,i,null)}op(t,r,l,c);return;case"option":for(P in i)if(i.hasOwnProperty(P)&&(r=i[P],r!=null))switch(P){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ve(t,e,P,r,i,null)}return;case"dialog":Ae("beforetoggle",t),Ae("toggle",t),Ae("cancel",t),Ae("close",t);break;case"iframe":case"object":Ae("load",t);break;case"video":case"audio":for(r=0;r<qo.length;r++)Ae(qo[r],t);break;case"image":Ae("error",t),Ae("load",t);break;case"details":Ae("toggle",t);break;case"embed":case"source":case"link":Ae("error",t),Ae("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Y in i)if(i.hasOwnProperty(Y)&&(r=i[Y],r!=null))switch(Y){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ve(t,e,Y,r,i,null)}return;default:if(Tc(e)){for(et in i)i.hasOwnProperty(et)&&(r=i[et],r!==void 0&&Mh(t,e,et,r,i,void 0));return}}for(M in i)i.hasOwnProperty(M)&&(r=i[M],r!=null&&Ve(t,e,M,r,i,null))}var cy={};function fy(t,e,i,r){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,g=null,M=null,P=null,Y=null,et=null;for($ in i){var pt=i[$];if(i.hasOwnProperty($)&&pt!=null)switch($){case"checked":break;case"value":break;case"defaultValue":P=pt;default:r.hasOwnProperty($)||Ve(t,e,$,null,r,pt)}}for(var W in r){var $=r[W];if(pt=i[W],r.hasOwnProperty(W)&&($!=null||pt!=null))switch(W){case"type":$!==pt&&(Ue=!0),c=$;break;case"name":$!==pt&&(Ue=!0),l=$;break;case"checked":$!==pt&&(Ue=!0),Y=$;break;case"defaultChecked":$!==pt&&(Ue=!0),et=$;break;case"value":$!==pt&&(Ue=!0),g=$;break;case"defaultValue":$!==pt&&(Ue=!0),M=$;break;case"children":case"dangerouslySetInnerHTML":if($!=null)throw Error(s(137,e));break;default:$!==pt&&Ve(t,e,W,$,r,pt)}}Ec(t,g,M,P,Y,et,c,l);return;case"select":$=g=M=W=null;for(c in i)if(P=i[c],i.hasOwnProperty(c)&&P!=null)switch(c){case"value":break;case"multiple":$=P;default:r.hasOwnProperty(c)||Ve(t,e,c,null,r,P)}for(l in r)if(c=r[l],P=i[l],r.hasOwnProperty(l)&&(c!=null||P!=null))switch(l){case"value":c!==P&&(Ue=!0),W=c;break;case"defaultValue":c!==P&&(Ue=!0),M=c;break;case"multiple":c!==P&&(Ue=!0),g=c;default:c!==P&&Ve(t,e,l,c,r,P)}e=M,i=g,r=$,W!=null?ts(t,!!i,W,!1):!!r!=!!i&&(e!=null?ts(t,!!i,e,!0):ts(t,!!i,i?[]:"",!1));return;case"textarea":$=W=null;for(M in i)if(l=i[M],i.hasOwnProperty(M)&&l!=null&&!r.hasOwnProperty(M))switch(M){case"value":break;case"children":break;default:Ve(t,e,M,null,r,l)}for(g in r)if(l=r[g],c=i[g],r.hasOwnProperty(g)&&(l!=null||c!=null))switch(g){case"value":l!==c&&(Ue=!0),W=l;break;case"defaultValue":l!==c&&(Ue=!0),$=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Ve(t,e,g,l,r,c)}sp(t,W,$);return;case"option":for(var Dt in i)if(W=i[Dt],i.hasOwnProperty(Dt)&&W!=null&&!r.hasOwnProperty(Dt))switch(Dt){case"selected":t.selected=!1;break;default:Ve(t,e,Dt,null,r,W)}for(P in r)if(W=r[P],$=i[P],r.hasOwnProperty(P)&&W!==$&&(W!=null||$!=null))switch(P){case"selected":W!==$&&(Ue=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol";break;default:Ve(t,e,P,W,r,$)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Wt in i)W=i[Wt],i.hasOwnProperty(Wt)&&W!=null&&!r.hasOwnProperty(Wt)&&Ve(t,e,Wt,null,r,W);for(Y in r)if(W=r[Y],$=i[Y],r.hasOwnProperty(Y)&&W!==$&&(W!=null||$!=null))switch(Y){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(s(137,e));break;default:Ve(t,e,Y,W,r,$)}return;default:if(Tc(e)){for(var me in i)W=i[me],i.hasOwnProperty(me)&&W!==void 0&&!r.hasOwnProperty(me)&&Mh(t,e,me,void 0,r,W);for(et in r)W=r[et],$=i[et],!r.hasOwnProperty(et)||W===$||W===void 0&&$===void 0||Mh(t,e,et,W,r,$);return}}for(var k in i)W=i[k],i.hasOwnProperty(k)&&W!=null&&!r.hasOwnProperty(k)&&Ve(t,e,k,null,r,W);for(pt in r)W=r[pt],$=i[pt],!r.hasOwnProperty(pt)||W===$||W==null&&$==null||Ve(t,e,pt,W,r,$)}function m_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function hy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],c=l.transferSize,g=l.initiatorType,M=l.duration;if(c&&M&&m_(g)){for(g=0,M=l.responseEnd,r+=1;r<i.length;r++){var P=i[r],Y=P.startTime;if(Y>M)break;var et=P.transferSize,pt=P.initiatorType;et&&m_(pt)&&(P=P.responseEnd,g+=et*(P<M?1:(M-Y)/(P-Y)))}if(--r,e+=8*(c+g)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Th=null,bh=null;function Yo(t){return t.nodeType===9?t:t.ownerDocument}function g_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function __(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function v_(t,e,i,r){return i=Yo(i).createElement(t),i[ye]=r,i[We]=e,Cn(i,t,e),on(i),i}function Ah(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Rh=null;function dy(){var t=window.event;return t&&t.type==="popstate"?t===Rh?!1:(Rh=t,!0):(Rh=null,!1)}var Ch=typeof setTimeout=="function"?setTimeout:void 0,py=typeof clearTimeout=="function"?clearTimeout:void 0,S_=typeof Promise=="function"?Promise:void 0,x_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ch,my=typeof queueMicrotask=="function"?queueMicrotask:typeof S_<"u"?function(t){return S_.resolve(null).then(t).catch(gy)}:Ch;function gy(t){setTimeout(function(){throw t})}function Qa(t){return t==="head"}function y_(t,e){var i=e,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),Is(e);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")zh(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,zh(i);for(var c=i.firstChild;c;){var g=c.nextSibling,M=c.nodeName;c[qe]||M==="SCRIPT"||M==="STYLE"||M==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=g}}else i==="body"&&zh(t.ownerDocument.body);i=l}while(i);Is(e)}function E_(t,e){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?e?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(e?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function M_(t,e,i){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(e=t.getClientRects(),e.length===1)var r=1;else for(var l=r=0;l<e.length;l++){var c=e[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function T_(t,e){t=t.style,e=e.style;var i=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(i=e.display,t.display=i==null||typeof i=="boolean"?"":i,i=e.margin,i!=null?t.margin=i:(i=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function _y(t,e,i){return i=i.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function wh(t){var e=t.getBoundingClientRect(),i=getComputedStyle(t);return _y(e,i,t)}function vy(t){return t.documentElement.clientHeight}function Sy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function xy(t,e,i,r,l,c,g,M,P){var Y=e.nodeType===9?e:e.ownerDocument;try{var et=Y.startViewTransition({update:function(){var W=Y.defaultView,$=W.navigation&&W.navigation.transition,Dt=Y.fonts.status;r();var Wt=[];if(Dt==="loaded"&&(vy(Y),Y.fonts.status==="loading"&&Wt.push(Y.fonts.ready)),Dt=Wt.length,t!==null)for(var me=t.suspenseyImages,k=0,I=0;I<me.length;I++){var J=me[I];if(!J.complete){var dt=J.getBoundingClientRect();if(0<dt.bottom&&0<dt.right&&dt.top<W.innerHeight&&dt.left<W.innerWidth){if(k+=q_(J),k>Lu){Wt.length=Dt;break}J=new Promise(Sy.bind(J)),Wt.push(J)}}}if(0<Wt.length)return W=Promise.race([Promise.all(Wt),new Promise(function(Xt){return setTimeout(Xt,500)})]).then(l,l),($?Promise.allSettled([$.finished,W]):W).then(c,c);if(l(),$)return $.finished.then(c,c);c()},types:i});Y.__reactViewTransition=et;var pt=[];return et.ready.then(function(){for(var W=Y.documentElement.getAnimations({subtree:!0}),$=0;$<W.length;$++){var Dt=W[$],Wt=Dt.effect,me=Wt.pseudoElement;if(me!=null&&me.startsWith("::view-transition")){pt.push(Dt),Dt=Wt.getKeyframes();for(var k=me=void 0,I=!0,J=0;J<Dt.length;J++){var dt=Dt[J],Xt=dt.width;if(me===void 0)me=Xt;else if(me!==Xt){I=!1;break}if(Xt=dt.height,k===void 0)k=Xt;else if(k!==Xt){I=!1;break}delete dt.width,delete dt.height,dt.transform==="none"&&delete dt.transform}I&&me!==void 0&&k!==void 0&&(Wt.setKeyframes(Dt),I=getComputedStyle(Wt.target,Wt.pseudoElement),I.width!==me||I.height!==k)&&(I=Dt[0],I.width=me,I.height=k,I=Dt[Dt.length-1],I.width=me,I.height=k,Wt.setKeyframes(Dt))}}g()},function(W){Y.__reactViewTransition===et&&(Y.__reactViewTransition=null);try{if(typeof W=="object"&&W!==null)switch(W.name){case"InvalidStateError":(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null)}W!==null&&P(W)}finally{r(),l(),g()}}),et.finished.finally(function(){for(var W=0;W<pt.length;W++)pt[W].cancel();Y.__reactViewTransition===et&&(Y.__reactViewTransition=null),M()}),et}catch{return r(),l(),g(),null}}function Or(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Or.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:O({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},Or.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===e&&r.push(i[l])}return r},Or.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function b_(t){return{name:t,group:new Or("group",t),imagePair:new Or("image-pair",t),old:new Or("old",t),new:new Or("new",t)}}function ci(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ci.prototype.addEventListener=function(t,e,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(R_(c,t,e,i)===-1){var g=this,M=e;i!=null&&typeof i!="boolean"&&i.once===!0&&(M=function(P){g.removeEventListener(t,e,i),typeof e=="function"?e.call(this,P):e.handleEvent(P)}),r!==null&&(l=g.removeEventListener.bind(g,t,e,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Ns(i),c.push({type:t,listener:e,optionsOrUseCapture:i,attachedListener:M,cleanup:l}),m(this._fragmentFiber.child,!1,yy,t,M,r)}this._eventListeners=c}};function yy(t,e,i,r){return y(t).addEventListener(e,i,r),!1}ci.prototype.removeEventListener=function(t,e,i){var r=this._eventListeners;if(r!==null&&(e=R_(r,t,e,i),e!==-1)){var l=r[e];i=l.attachedListener;var c=l.cleanup;l=Ns(l.optionsOrUseCapture),m(this._fragmentFiber.child,!1,Ey,t,i,l),r.splice(e,1),c!==null&&c()}};function Ey(t,e,i,r){return y(t).removeEventListener(e,i,r),!1}function Ns(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function A_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function R_(t,e,i,r){if(t.length===0)return-1;r=A_(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===e&&c.listener===i&&A_(c.optionsOrUseCapture)===r)return l}return-1}ci.prototype.dispatchEvent=function(t){var e=x(this._fragmentFiber);if(e===null)return!0;e=y(e);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=e.nodeType===9?e.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];r.addEventListener(c.type,c.attachedListener,Ns(c.optionsOrUseCapture))}if(e.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],r.removeEventListener(c.type,c.attachedListener,Ns(c.optionsOrUseCapture));return e.removeChild(r),t}return e.dispatchEvent(t)},ci.prototype.focus=function(t){m(this._fragmentFiber.child,!0,C_,t,void 0,void 0)};function C_(t,e){return t.tag===6?!1:(t=y(t),Oy(t,e))}ci.prototype.focusLast=function(t){var e=[];m(this._fragmentFiber.child,!0,Dh,e,void 0,void 0);for(var i=e.length-1;0<=i&&!C_(e[i],t);i--);};function Dh(t,e){return e.push(t),!1}ci.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=y(t),t=Yo(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,My,t,void 0,void 0))};function My(t,e){return t.tag===6?!1:(t=y(t),t===e||t.contains(e)?(e.blur(),!0):!1)}ci.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,Ty,t,void 0,void 0)};function Ty(t,e){return t.tag===6||(t=y(t),e.observe(t)),!1}ci.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),m(this._fragmentFiber.child,!1,by,t,void 0,void 0);for(var i=e=0;i<Pi.length;i++){var r=Pi[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Pi[e++]=r}Pi.length=e}};function by(t,e){return t.tag===6||(t=y(t),e.unobserve(t)),!1}var Pi=[],Lh=!1;function Ay(t,e,i){Pi.push({fragmentInstance:t,observer:e,instance:i}),Lh||(Lh=!0,Py(function(){Lh=!1;var r=Pi;Pi=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}ci.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,Ry,t,void 0,void 0),t};function Ry(t,e){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),e.push.apply(e,i.getClientRects())}else t=y(t),e.push.apply(e,t.getClientRects());return!1}ci.prototype.getRootNode=function(t){var e=x(this._fragmentFiber);return e===null?this:y(e).getRootNode(t)},ci.prototype.compareDocumentPosition=function(t){var e=x(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];m(this._fragmentFiber.child,!1,Dh,i,void 0,void 0);var r=y(e);if(i.length===0){if(i=r,E(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(i=e)}e=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=A(e)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=y(i[0]),l=y(i[i.length-1]);var c=E(this._fragmentFiber)?e.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=e.compareDocumentPosition(t),M=l.compareDocumentPosition(t),P=g&Node.DOCUMENT_POSITION_CONTAINED_BY||M&Node.DOCUMENT_POSITION_CONTAINED_BY;return M=r&&c&&g&Node.DOCUMENT_POSITION_FOLLOWING&&M&Node.DOCUMENT_POSITION_PRECEDING,e=r&&e===t||c&&l===t||P||M?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&e===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Cy(e,this._fragmentFiber,i[0],i[i.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Cy(t,e,i,r,l){var c=ni(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===e||c.alternate===e)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=e,e=x(e);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==e&&c.alternate!==e)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!c)&&!(e=c===i)&&(e=B(i,c,q),e===null?e=!1:(m(e,!0,w,c,i),c=S,S=null,e=c!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!c)&&!(e=c===r)&&(e=B(r,c,q),e===null?e=!1:(m(e,!0,U,c,r),c=S,z=S=null,e=c!==null)),e):!1}function w_(t,e){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ci.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var e=[];m(this._fragmentFiber.child,!1,Dh,e,void 0,void 0);var i=t!==!1;if(e.length===0){var r=A(this._fragmentFiber);if(r=i?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),w_(t,i);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?e.length-1:0;r!==(i?-1:e.length);){var l=e[r];l.tag===6?(l=y(l),w_(l,i)):y(l).scrollIntoView(t),r+=i?-1:1}};function wy(t,e){return t=y(t),D_(t,e),!1}function D_(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function L_(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,Ns(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){for(var g=0,M=0;M<Pi.length;M++){var P=Pi[M];(P.fragmentInstance!==e||P.observer!==c||P.instance!==t)&&(Pi[g++]=P)}Pi.length=g,c.observe(t)}),D_(t,e))}function Dy(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,Ns(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?Ay(e,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function Nh(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var i=e;switch(e=e.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Nh(i),pr(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function Ly(t,e,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[qe])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Ti(t.nextSibling),t===null)break}return null}function Ny(t,e,i){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=Ti(t.nextSibling),t===null))return null;return t}function N_(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Ti(t.nextSibling),t===null))return null;return t}function Uh(t){return t.data==="$?"||t.data==="$~"}function Oh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Uy(t,e){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||i.readyState!=="loading")e();else{var r=function(){e(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Ti(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Ph=null;function U_(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(e===0)return Ti(t.nextSibling);e--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||e++}t=t.nextSibling}return null}function O_(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(e===0)return t;e--}else i!=="/$"&&i!=="/&"||e++}t=t.previousSibling}return null}function Oy(t,e){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function Py(t){x_(function(){x_(function(e){return t(e)})})}function P_(t,e,i){switch(e=Yo(i),t){case"html":if(t=e.documentElement,!t)throw Error(s(452));return t;case"head":if(t=e.head,!t)throw Error(s(453));return t;case"body":if(t=e.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function z_(t,e,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Ve(t,e,r,null,cy,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===qi&&(t.onclick=null),pr(t)}function zh(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);pr(t)}var bi=new Map,B_=new Set;function jo(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var _a=X.d;X.d={f:zy,r:By,D:Iy,C:Hy,L:Fy,m:Gy,X:Xy,S:Vy,M:Wy};function zy(){var t=_a.f(),e=Eu();return t||e}function By(t){var e=Xi(t);e!==null&&e.tag===5&&e.type==="form"?Hm(e):_a.r(t)}var Us=typeof document>"u"?null:document;function I_(t,e,i){var r=Us;if(r&&typeof e=="string"&&e){var l=_i(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),B_.has(l)||(B_.add(l),t={rel:t,crossOrigin:i,href:e},r.querySelector(l)===null&&(e=r.createElement("link"),Cn(e,"link",t),on(e),r.head.appendChild(e)))}}function Iy(t){_a.D(t),I_("dns-prefetch",t,null)}function Hy(t,e){_a.C(t,e),I_("preconnect",t,e)}function Fy(t,e,i){_a.L(t,e,i);var r=Us;if(r&&t&&e){var l='link[rel="preload"][as="'+_i(e)+'"]';e==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+_i(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+_i(i.imageSizes)+'"]')):l+='[href="'+_i(t)+'"]';var c=l;switch(e){case"style":c=Os(t);break;case"script":c=Ps(t)}if(!(bi.has(c)||(t=O({rel:"preload",href:e==="image"&&i&&i.imageSrcSet?void 0:t,as:e},i),bi.set(c,t),r.querySelector(l)!==null||e==="style"&&r.querySelector(Zo(c))||e==="script"&&r.querySelector(Ko(c))))){var g=r.createElement("link");Cn(g,"link",t),e==="style"&&(g[gi]=!0,g.onload=g.onerror=function(){Hn(g)}),on(g),r.head.appendChild(g)}}}function Gy(t,e){_a.m(t,e);var i=Us;if(i&&t){var r=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+_i(r)+'"][href="'+_i(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Ps(t)}if(!bi.has(c)&&(t=O({rel:"modulepreload",href:t},e),bi.set(c,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(Ko(c)))return}r=i.createElement("link"),Cn(r,"link",t),on(r),i.head.appendChild(r)}}}function Vy(t,e,i){_a.S(t,e,i);var r=Us;if(r&&t){var l=jn(r).hoistableStyles,c=Os(t);e=e||"default";var g=l.get(c);if(!g){var M={loading:0,preload:null};if(g=r.querySelector(Zo(c)))M.loading=5;else{t=O({rel:"stylesheet",href:t,"data-precedence":e},i),(i=bi.get(c))&&Bh(t,i);var P=g=r.createElement("link");on(P),Cn(P,"link",t),P._p=new Promise(function(Y,et){P.onload=Y,P.onerror=et}),P.addEventListener("load",function(){M.loading|=1}),P.addEventListener("error",function(){M.loading|=2}),M.loading|=4,wu(g,e,r)}g={type:"stylesheet",instance:g,count:1,state:M},l.set(c,g)}}}function Xy(t,e){_a.X(t,e);var i=Us;if(i&&t){var r=jn(i).hoistableScripts,l=Ps(t),c=r.get(l);c||(c=i.querySelector(Ko(l)),c||(t=O({src:t,async:!0},e),(e=bi.get(l))&&Ih(t,e),c=i.createElement("script"),on(c),Cn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function Wy(t,e){_a.M(t,e);var i=Us;if(i&&t){var r=jn(i).hoistableScripts,l=Ps(t),c=r.get(l);c||(c=i.querySelector(Ko(l)),c||(t=O({src:t,async:!0,type:"module"},e),(e=bi.get(l))&&Ih(t,e),c=i.createElement("script"),on(c),Cn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function H_(t,e,i,r){var l=(l=Z.current)?jo(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Os(i.href),e=jn(l).hoistableStyles,r=e.get(i),r||(r={type:"style",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=Os(i.href);var c=jn(l).hoistableStyles,g=c.get(t);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,g),(c=l.querySelector(Zo(t)))?c._p||(g.instance=c,g.state.loading=5):(c=bi.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},bi.set(t,c)),qy(l,t,c,g.state))),e&&r===null)throw Error(s(528,""));return g}if(e&&r!==null)throw Error(s(529,""));return null;case"script":return e=i.async,i=i.src,typeof i=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(i=Ps(i),e=jn(l).hoistableScripts,r=e.get(i),r||(r={type:"script",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Os(t){return'href="'+_i(t)+'"'}function Zo(t){return'link[rel="stylesheet"]['+t+"]"}function F_(t){return O({},t,{"data-precedence":t.precedence,precedence:null})}function qy(t,e,i,r){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[gi]!==!0){r.loading=1;return}}else e=t.createElement("link"),e[gi]=!0,e.onload=e.onerror=Hn.bind(null,e),Cn(e,"link",i),on(e),t.head.appendChild(e);r.preload=e,e.addEventListener("load",function(){return r.loading|=1}),e.addEventListener("error",function(){return r.loading|=2})}function Ps(t){return'[src="'+_i(t)+'"]'}function Ko(t){return"script[async]"+t}function G_(t,e,i){if(e.count++,e.instance===null)switch(e.type){case"style":var r=t.querySelector('style[data-href~="'+_i(i.href)+'"]');if(r)return e.instance=r,on(r),r;var l=O({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),on(r),Cn(r,"style",l),wu(r,i.precedence,t),e.instance=r;case"stylesheet":l=Os(i.href);var c=t.querySelector(Zo(l));if(c)return e.state.loading|=4,e.instance=c,on(c),c;r=F_(i),(l=bi.get(l))&&Bh(r,l),c=(t.ownerDocument||t).createElement("link"),on(c);var g=c;return g._p=new Promise(function(M,P){g.onload=M,g.onerror=P}),Cn(c,"link",r),e.state.loading|=4,wu(c,i.precedence,t),e.instance=c;case"script":return c=Ps(i.src),(l=t.querySelector(Ko(c)))?(e.instance=l,on(l),l):(r=i,(l=bi.get(c))&&(r=O({},i),Ih(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),on(l),Cn(l,"link",r),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(r=e.instance,e.state.loading|=4,wu(r,i.precedence,t));return e.instance}function wu(t,e,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,g=0;g<r.length;g++){var M=r[g];if(M.dataset.precedence===e)c=M;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(e=i.nodeType===9?i.head:i,e.insertBefore(t,e.firstChild))}function Bh(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Ih(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Du=null;function V_(t,e,i){if(Du===null){var r=new Map,l=Du=new Map;l.set(i,r)}else l=Du,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[qe]||c[ye]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var g=c.getAttribute(e)||"";g=t+g;var M=r.get(g);M?M.push(c):r.set(g,[c])}}return r}function Hh(t,e,i){t=t.ownerDocument||t,t.head.insertBefore(i,e==="title"?t.querySelector("head > title"):null)}function ky(t,e,i){if(i===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function X_(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function W_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function q_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function k_(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=q_(e),t.suspenseyImages.push(e)),t=Zy.bind(t),e.decode().then(t,t))}function Yy(t,e,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Os(r.href),c=e.querySelector(Zo(l));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Qo.bind(t),e.then(t,t)),i.state.loading|=4,i.instance=c,on(c);return}c=e.ownerDocument||e,r=F_(r),(l=bi.get(l))&&Bh(r,l),c=c.createElement("link"),on(c);var g=c;g._p=new Promise(function(M,P){g.onload=M,g.onerror=P}),Cn(c,"link",r),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=Qo.bind(t),e.addEventListener("load",i),e.addEventListener("error",i))}}var Lu=0;function jy(t,e){return t.stylesheets&&t.count===0&&Uu(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&Uu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+e);0<t.imgBytes&&Lu===0&&(Lu=62500*hy());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Uu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Lu?50:800)+e);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function Y_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Uu(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function Qo(){this.count--,Y_(this)}function Zy(){this.imgCount--,Y_(this)}var Nu=null;function Uu(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Nu=new Map,e.forEach(Ky,t),Nu=null,Qo.call(t))}function Ky(t,e){if(!(e.state.loading&4)){var i=Nu.get(t);if(i)var r=i.get(null);else{i=new Map,Nu.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var g=l[c];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(i.set(g.dataset.precedence,g),r=g)}r&&i.set(null,r)}l=e.instance,g=l.getAttribute("data-precedence"),c=i.get(g)||r,c===r&&i.set(null,l),i.set(g,l),this.count++,r=Qo.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var zs={$$typeof:K,Provider:null,Consumer:null,_currentValue:je,_currentValue2:je,_threadCount:0};function Qy(t,e,i,r,l,c,g,M,P){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=j(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=j(0),this.hiddenUpdates=j(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=P,this.transitionTypes=null,this.incompleteTransitions=new Map}function j_(t,e,i,r,l,c,g,M,P,Y,et,pt){return t=new Qy(t,e,i,g,P,Y,et,pt,M),e=1,c===!0&&(e|=24),c=Zn(3,null,null,e),t.current=c,c.stateNode=t,e=$c(),e.refCount++,t.pooledCache=e,e.refCount++,c.memoizedState={element:r,isDehydrated:i,cache:e},af(c),t}function Z_(t){return t?(t=ls,t):ls}function K_(t,e,i,r,l,c){l=Z_(l),r.context===null?r.context=l:r.pendingContext=l,r=Ha(e),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=Fa(t,r,e),i!==null&&($n(i,t,e),Co(i,t,e))}function Q_(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<e?i:e}}function Fh(t,e){Q_(t,e),(t=t.alternate)&&Q_(t,e)}function J_(t){if(t.tag===13||t.tag===31){var e=_r(t,67108864);e!==null&&$n(e,t,67108864),Fh(t,67108864)}}function $_(t){if(t.tag===13||t.tag===31){var e=ui();e=ne(e);var i=_r(t,e);i!==null&&$n(i,t,e),Fh(t,e)}}var Bs=!0;function Jy(t,e,i,r){var l=Tt.T;Tt.T=null;var c=X.p;try{X.p=2,Gh(t,e,i,r)}finally{X.p=c,Tt.T=l}}function $y(t,e,i,r){var l=Tt.T;Tt.T=null;var c=X.p;try{X.p=8,Gh(t,e,i,r)}finally{X.p=c,Tt.T=l}}function Gh(t,e,i,r){if(Bs){var l=Vh(r);if(l===null)Eh(t,e,r,Ou,i),ev(t,r);else if(eE(l,t,e,i,r))r.stopPropagation();else if(ev(t,r),e&4&&-1<tE.indexOf(t)){for(;l!==null;){var c=Xi(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var g=ee(c.pendingLanes);if(g!==0){var M=c;for(M.pendingLanes|=2,M.entangledLanes|=2;g;){var P=1<<31-ze(g);M.entanglements[1]|=P,g&=~P}ea(c),(Be&6)===0&&(Su=Kt()+500,Wo(0))}}break;case 31:case 13:M=_r(c,2),M!==null&&$n(M,c,2),Eu(),Fh(c,2)}if(c=Vh(r),c===null&&Eh(t,e,r,Ou,i),c===l)break;l=c}l!==null&&r.stopPropagation()}else Eh(t,e,r,null,i)}}function Vh(t){return t=Ac(t),Xh(t)}var Ou=null;function Xh(t){if(Ou=null,t=ni(t),t!==null){var e=f(t);if(e===null)t=null;else{var i=e.tag;if(i===13){if(t=d(e),t!==null)return t;t=null}else if(i===31){if(t=h(e),t!==null)return t;t=null}else if(i===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Ou=t,null}function tv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(At()){case G:return 2;case Nt:return 8;case Rt:case te:return 32;case Yt:return 268435456;default:return 32}default:return 32}}var Wh=!1,Ja=null,$a=null,tr=null,Jo=new Map,$o=new Map,er=[],tE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function ev(t,e){switch(t){case"focusin":case"focusout":Ja=null;break;case"dragenter":case"dragleave":$a=null;break;case"mouseover":case"mouseout":tr=null;break;case"pointerover":case"pointerout":Jo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":$o.delete(e.pointerId)}}function tl(t,e,i,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:e,domEventName:i,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},e!==null&&(e=Xi(e),e!==null&&J_(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function eE(t,e,i,r,l){switch(e){case"focusin":return Ja=tl(Ja,t,e,i,r,l),!0;case"dragenter":return $a=tl($a,t,e,i,r,l),!0;case"mouseover":return tr=tl(tr,t,e,i,r,l),!0;case"pointerover":var c=l.pointerId;return Jo.set(c,tl(Jo.get(c)||null,t,e,i,r,l)),!0;case"gotpointercapture":return c=l.pointerId,$o.set(c,tl($o.get(c)||null,t,e,i,r,l)),!0}return!1}function nv(t){var e=ni(t.target);if(e!==null){var i=f(e);if(i!==null){if(e=i.tag,e===13){if(e=d(i),e!==null){t.blockedOn=e,ue(t.priority,function(){$_(i)});return}}else if(e===31){if(e=h(i),e!==null){t.blockedOn=e,ue(t.priority,function(){$_(i)});return}}else if(e===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Pu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var i=Vh(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);bc=r,i.target.dispatchEvent(r),bc=null}else return e=Xi(i),e!==null&&J_(e),t.blockedOn=i,!1;e.shift()}return!0}function iv(t,e,i){Pu(t)&&i.delete(e)}function nE(){Wh=!1,Ja!==null&&Pu(Ja)&&(Ja=null),$a!==null&&Pu($a)&&($a=null),tr!==null&&Pu(tr)&&(tr=null),Jo.forEach(iv),$o.forEach(iv)}function zu(t,e){t.blockedOn===e&&(t.blockedOn=null,Wh||(Wh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,nE)))}var Bu=null;function av(t){Bu!==t&&(Bu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Bu===t&&(Bu=null);for(var e=0;e<t.length;e+=3){var i=t[e],r=t[e+1],l=t[e+2];if(typeof r!="function"){if(Xh(r||i)===null)continue;break}var c=Xi(i);c!==null&&(t.splice(e,3),e-=3,bf(c,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Is(t){function e(P){return zu(P,t)}Ja!==null&&zu(Ja,t),$a!==null&&zu($a,t),tr!==null&&zu(tr,t),Jo.forEach(e),$o.forEach(e);for(var i=0;i<er.length;i++){var r=er[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<er.length&&(i=er[0],i.blockedOn===null);)nv(i),i.blockedOn===null&&er.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],c=i[r+1],g=l[We]||null;if(typeof c=="function")g||av(i);else if(g){var M=null;if(c&&c.hasAttribute("formAction")){if(l=c,g=c[We]||null)M=g.formAction;else if(Xh(l)!==null)continue}else M=g.action;typeof M=="function"?i[r+1]=M:(i.splice(r,3),r-=3),av(i)}}}function rv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function qh(t){this._internalRoot=t}Iu.prototype.render=qh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(s(409));var i=e.current,r=ui();K_(i,r,t,e,null,null)},Iu.prototype.unmount=qh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;K_(t.current,2,null,t,null,null),Eu(),e[$e]=null}};function Iu(t){this._internalRoot=t}Iu.prototype.unstable_scheduleHydration=function(t){if(t){var e=de();t={blockedOn:null,target:t,priority:e};for(var i=0;i<er.length&&e!==0&&e<er[i].priority;i++);er.splice(i,0,t),i===0&&nv(t)}};var sv=n.version;if(sv!=="19.3.1")throw Error(s(527,sv,"19.3.1"));X.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=_(e),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var iE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Tt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Hu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Hu.isDisabled&&Hu.supportsFiber)try{Ze=Hu.inject(iE),Le=Hu}catch{}}return nl.createRoot=function(t,e){if(!u(t))throw Error(s(299));var i=!1,r="",l=Zm,c=Km,g=Qm;return e!=null&&(e.unstable_strictMode===!0&&(i=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(g=e.onRecoverableError)),e=j_(t,1,!1,null,null,i,r,null,l,c,g,rv),t[$e]=e.current,yh(t),new qh(e)},nl.hydrateRoot=function(t,e,i){if(!u(t))throw Error(s(299));var r=!1,l="",c=Zm,g=Km,M=Qm,P=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(g=i.onCaughtError),i.onRecoverableError!==void 0&&(M=i.onRecoverableError),i.formState!==void 0&&(P=i.formState)),e=j_(t,1,!0,e,i??null,r,l,P,c,g,M,rv),e.context=Z_(null),i=e.current,r=ui(),r=ne(r),l=Ha(r),l.callback=null,Fa(i,l,r),i=r,e.current.lanes=i,nt(e,i),ea(e),t[$e]=e.current,yh(t),new Iu(e)},nl.version="19.3.1",nl}var gv;function dE(){if(gv)return jh.exports;gv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),jh.exports=hE(),jh.exports}var pE=dE();function mE({isOverlayOpen:o,introDone:n,onBackToGallery:a,onOpenPortfolio:s,onOpenBooking:u}){const f=`nav-item-anim${n?" shown":""}`;return V.jsxs("header",{className:`nav${o?" is-page":""}`,id:"nav",children:[V.jsxs("a",{href:"#",className:`nav-logo ${f}`,onClick:d=>{d.preventDefault(),a()},children:[V.jsx("img",{src:"/assets/profile.jpg",alt:"A To Z Film & Photography",className:"nav-avatar"}),V.jsx("span",{children:"A To Z Film & Photography"})]}),V.jsxs("nav",{className:"nav-links","aria-label":"Primary",children:[V.jsx("a",{href:"#",className:f,onClick:d=>{d.preventDefault(),a()},children:"3D Hall"}),V.jsx("a",{href:"#",className:f,onClick:d=>{d.preventDefault(),s("sec-portfolio")},children:"Portfolio"}),V.jsx("a",{href:"#",className:f,onClick:d=>{d.preventDefault(),s("sec-services")},children:"Services"}),V.jsx("a",{href:"#",className:f,onClick:d=>{d.preventDefault(),s("sec-process")},children:"Process"})]}),V.jsxs("div",{className:"nav-right",children:[V.jsx("a",{href:"https://www.instagram.com/atozfilmphotography/",target:"_blank",rel:"noopener noreferrer",className:`nav-ig-btn ${f}`,children:"@atozfilmphotography"}),V.jsx("button",{type:"button",className:`nav-cta-btn ${f}`,onClick:()=>u(),children:"Book a Shoot →"})]})]})}/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const kd="160",gE=0,_v=1,_E=2,W0=1,vE=2,Ta=3,Ca=0,In=1,ba=2,fr=0,io=1,vv=2,Sv=3,xv=4,SE=5,Gr=100,xE=101,yE=102,yv=103,Ev=104,EE=200,ME=201,TE=202,bE=203,Od=204,Pd=205,AE=206,RE=207,CE=208,wE=209,DE=210,LE=211,NE=212,UE=213,OE=214,PE=0,zE=1,BE=2,uc=3,IE=4,HE=5,FE=6,GE=7,q0=0,VE=1,XE=2,Ra=0,WE=1,qE=2,kE=3,YE=4,jE=5,ZE=6,k0=300,ro=301,so=302,zd=303,Bd=304,gc=306,Id=1e3,Gi=1001,Hd=1002,qn=1003,Mv=1004,Jh=1005,Ri=1006,KE=1007,fl=1008,hr=1009,QE=1010,JE=1011,Yd=1012,Y0=1013,ur=1014,cr=1015,hl=1016,j0=1017,Z0=1018,Wr=1020,$E=1021,Vi=1023,tM=1024,eM=1025,qr=1026,oo=1027,nM=1028,K0=1029,iM=1030,Q0=1031,J0=1033,$h=33776,td=33777,ed=33778,nd=33779,Tv=35840,bv=35841,Av=35842,Rv=35843,$0=36196,Cv=37492,wv=37496,Dv=37808,Lv=37809,Nv=37810,Uv=37811,Ov=37812,Pv=37813,zv=37814,Bv=37815,Iv=37816,Hv=37817,Fv=37818,Gv=37819,Vv=37820,Xv=37821,id=36492,Wv=36494,qv=36495,aM=36283,kv=36284,Yv=36285,jv=36286,tS=3e3,kr=3001,rM=3200,sM=3201,oM=0,lM=1,wi="",an="srgb",wa="srgb-linear",jd="display-p3",_c="display-p3-linear",cc="linear",en="srgb",fc="rec709",hc="p3",Hs=7680,Zv=519,uM=512,cM=513,fM=514,eS=515,hM=516,dM=517,pM=518,mM=519,Kv=35044,Qv="300 es",Fd=1035,Aa=2e3,dc=2001;class uo{addEventListener(n,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[n]===void 0&&(s[n]=[]),s[n].indexOf(a)===-1&&s[n].push(a)}hasEventListener(n,a){if(this._listeners===void 0)return!1;const s=this._listeners;return s[n]!==void 0&&s[n].indexOf(a)!==-1}removeEventListener(n,a){if(this._listeners===void 0)return;const u=this._listeners[n];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(n){if(this._listeners===void 0)return;const s=this._listeners[n.type];if(s!==void 0){n.target=this;const u=s.slice(0);for(let f=0,d=u.length;f<d;f++)u[f].call(this,n);n.target=null}}}const zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ad=Math.PI/180,Gd=180/Math.PI;function gl(){const o=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(zn[o&255]+zn[o>>8&255]+zn[o>>16&255]+zn[o>>24&255]+"-"+zn[n&255]+zn[n>>8&255]+"-"+zn[n>>16&15|64]+zn[n>>24&255]+"-"+zn[a&63|128]+zn[a>>8&255]+"-"+zn[a>>16&255]+zn[a>>24&255]+zn[s&255]+zn[s>>8&255]+zn[s>>16&255]+zn[s>>24&255]).toLowerCase()}function ei(o,n,a){return Math.max(n,Math.min(a,o))}function gM(o,n){return(o%n+n)%n}function rd(o,n,a){return(1-a)*o+a*n}function Jv(o){return(o&o-1)===0&&o!==0}function Vd(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function il(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ti(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Ie{constructor(n=0,a=0){Ie.prototype.isVector2=!0,this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){const a=this.x,s=this.y,u=n.elements;return this.x=u[0]*a+u[3]*s+u[6],this.y=u[1]*a+u[4]*s+u[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=Math.max(n.x,Math.min(a.x,this.x)),this.y=Math.max(n.y,Math.min(a.y,this.y)),this}clampScalar(n,a){return this.x=Math.max(n,Math.min(a,this.x)),this.y=Math.max(n,Math.min(a,this.y)),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(n,Math.min(a,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(ei(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y;return a*a+s*s}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){const s=Math.cos(a),u=Math.sin(a),f=this.x-n.x,d=this.y-n.y;return this.x=f*s-d*u+n.x,this.y=f*u+d*s+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Me{constructor(n,a,s,u,f,d,h,p,_){Me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,d,h,p,_)}set(n,a,s,u,f,d,h,p,_){const v=this.elements;return v[0]=n,v[1]=u,v[2]=h,v[3]=a,v[4]=f,v[5]=p,v[6]=s,v[7]=d,v[8]=_,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(n,a,s){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(n){const a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,d=s[0],h=s[3],p=s[6],_=s[1],v=s[4],m=s[7],x=s[2],E=s[5],A=s[8],T=u[0],y=u[3],S=u[6],z=u[1],w=u[4],U=u[7],q=u[2],B=u[5],O=u[8];return f[0]=d*T+h*z+p*q,f[3]=d*y+h*w+p*B,f[6]=d*S+h*U+p*O,f[1]=_*T+v*z+m*q,f[4]=_*y+v*w+m*B,f[7]=_*S+v*U+m*O,f[2]=x*T+E*z+A*q,f[5]=x*y+E*w+A*B,f[8]=x*S+E*U+A*O,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],p=n[6],_=n[7],v=n[8];return a*d*v-a*h*_-s*f*v+s*h*p+u*f*_-u*d*p}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],p=n[6],_=n[7],v=n[8],m=v*d-h*_,x=h*p-v*f,E=_*f-d*p,A=a*m+s*x+u*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/A;return n[0]=m*T,n[1]=(u*_-v*s)*T,n[2]=(h*s-u*d)*T,n[3]=x*T,n[4]=(v*a-u*p)*T,n[5]=(u*f-h*a)*T,n[6]=E*T,n[7]=(s*p-_*a)*T,n[8]=(d*a-s*f)*T,this}transpose(){let n;const a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){const a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,s,u,f,d,h){const p=Math.cos(f),_=Math.sin(f);return this.set(s*p,s*_,-s*(p*d+_*h)+d+n,-u*_,u*p,-u*(-_*d+p*h)+h+a,0,0,1),this}scale(n,a){return this.premultiply(sd.makeScale(n,a)),this}rotate(n){return this.premultiply(sd.makeRotation(-n)),this}translate(n,a){return this.premultiply(sd.makeTranslation(n,a)),this}makeTranslation(n,a){return n.isVector2?this.set(1,0,n.x,0,1,n.y,0,0,1):this.set(1,0,n,0,1,a,0,0,1),this}makeRotation(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<9;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<9;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n}clone(){return new this.constructor().fromArray(this.elements)}}const sd=new Me;function nS(o){for(let n=o.length-1;n>=0;--n)if(o[n]>=65535)return!0;return!1}function dl(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function _M(){const o=dl("canvas");return o.style.display="block",o}const $v={};function cl(o){o in $v||($v[o]=!0,console.warn(o))}const t0=new Me().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),e0=new Me().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Fu={[wa]:{transfer:cc,primaries:fc,toReference:o=>o,fromReference:o=>o},[an]:{transfer:en,primaries:fc,toReference:o=>o.convertSRGBToLinear(),fromReference:o=>o.convertLinearToSRGB()},[_c]:{transfer:cc,primaries:hc,toReference:o=>o.applyMatrix3(e0),fromReference:o=>o.applyMatrix3(t0)},[jd]:{transfer:en,primaries:hc,toReference:o=>o.convertSRGBToLinear().applyMatrix3(e0),fromReference:o=>o.applyMatrix3(t0).convertLinearToSRGB()}},vM=new Set([wa,_c]),Ye={enabled:!0,_workingColorSpace:wa,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(o){if(!vM.has(o))throw new Error(`Unsupported working color space, "${o}".`);this._workingColorSpace=o},convert:function(o,n,a){if(this.enabled===!1||n===a||!n||!a)return o;const s=Fu[n].toReference,u=Fu[a].fromReference;return u(s(o))},fromWorkingColorSpace:function(o,n){return this.convert(o,this._workingColorSpace,n)},toWorkingColorSpace:function(o,n){return this.convert(o,n,this._workingColorSpace)},getPrimaries:function(o){return Fu[o].primaries},getTransfer:function(o){return o===wi?cc:Fu[o].transfer}};function ao(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function od(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Fs;class iS{static getDataURL(n){if(/^data:/i.test(n.src)||typeof HTMLCanvasElement>"u")return n.src;let a;if(n instanceof HTMLCanvasElement)a=n;else{Fs===void 0&&(Fs=dl("canvas")),Fs.width=n.width,Fs.height=n.height;const s=Fs.getContext("2d");n instanceof ImageData?s.putImageData(n,0,0):s.drawImage(n,0,0,n.width,n.height),a=Fs}return a.width>2048||a.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",n),a.toDataURL("image/jpeg",.6)):a.toDataURL("image/png")}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){const a=dl("canvas");a.width=n.width,a.height=n.height;const s=a.getContext("2d");s.drawImage(n,0,0,n.width,n.height);const u=s.getImageData(0,0,n.width,n.height),f=u.data;for(let d=0;d<f.length;d++)f[d]=ao(f[d]/255)*255;return s.putImageData(u,0,0),a}else if(n.data){const a=n.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(ao(a[s]/255)*255):a[s]=ao(a[s]);return{data:a,width:n.width,height:n.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}let SM=0;class aS{constructor(n=null){this.isSource=!0,Object.defineProperty(this,"id",{value:SM++}),this.uuid=gl(),this.data=n,this.version=0}set needsUpdate(n){n===!0&&this.version++}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let d=0,h=u.length;d<h;d++)u[d].isDataTexture?f.push(ld(u[d].image)):f.push(ld(u[d]))}else f=ld(u);s.url=f}return a||(n.images[this.uuid]=s),s}}function ld(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?iS.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xM=0;class kn extends uo{constructor(n=kn.DEFAULT_IMAGE,a=kn.DEFAULT_MAPPING,s=Gi,u=Gi,f=Ri,d=fl,h=Vi,p=hr,_=kn.DEFAULT_ANISOTROPY,v=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xM++}),this.uuid=gl(),this.name="",this.source=new aS(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=d,this.anisotropy=_,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof v=="string"?this.colorSpace=v:(cl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=v===kr?an:wi),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(n=null){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(n.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==k0)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case Id:n.x=n.x-Math.floor(n.x);break;case Gi:n.x=n.x<0?0:1;break;case Hd:Math.abs(Math.floor(n.x)%2)===1?n.x=Math.ceil(n.x)-n.x:n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case Id:n.y=n.y-Math.floor(n.y);break;case Gi:n.y=n.y<0?0:1;break;case Hd:Math.abs(Math.floor(n.y)%2)===1?n.y=Math.ceil(n.y)-n.y:n.y=n.y-Math.floor(n.y);break}return this.flipY&&(n.y=1-n.y),n}set needsUpdate(n){n===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return cl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===an?kr:tS}set encoding(n){cl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=n===kr?an:wi}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=k0;kn.DEFAULT_ANISOTROPY=1;class Ln{constructor(n=0,a=0,s=0,u=1){Ln.prototype.isVector4=!0,this.x=n,this.y=a,this.z=s,this.w=u}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,s,u){return this.x=n,this.y=a,this.z=s,this.w=u,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=this.w,d=n.elements;return this.x=d[0]*a+d[4]*s+d[8]*u+d[12]*f,this.y=d[1]*a+d[5]*s+d[9]*u+d[13]*f,this.z=d[2]*a+d[6]*s+d[10]*u+d[14]*f,this.w=d[3]*a+d[7]*s+d[11]*u+d[15]*f,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);const a=Math.sqrt(1-n.w*n.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=n.x/a,this.y=n.y/a,this.z=n.z/a),this}setAxisAngleFromRotationMatrix(n){let a,s,u,f;const p=n.elements,_=p[0],v=p[4],m=p[8],x=p[1],E=p[5],A=p[9],T=p[2],y=p[6],S=p[10];if(Math.abs(v-x)<.01&&Math.abs(m-T)<.01&&Math.abs(A-y)<.01){if(Math.abs(v+x)<.1&&Math.abs(m+T)<.1&&Math.abs(A+y)<.1&&Math.abs(_+E+S-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const w=(_+1)/2,U=(E+1)/2,q=(S+1)/2,B=(v+x)/4,O=(m+T)/4,at=(A+y)/4;return w>U&&w>q?w<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(w),u=B/s,f=O/s):U>q?U<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(U),s=B/u,f=at/u):q<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(q),s=O/f,u=at/f),this.set(s,u,f,a),this}let z=Math.sqrt((y-A)*(y-A)+(m-T)*(m-T)+(x-v)*(x-v));return Math.abs(z)<.001&&(z=1),this.x=(y-A)/z,this.y=(m-T)/z,this.z=(x-v)/z,this.w=Math.acos((_+E+S-1)/2),this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=Math.max(n.x,Math.min(a.x,this.x)),this.y=Math.max(n.y,Math.min(a.y,this.y)),this.z=Math.max(n.z,Math.min(a.z,this.z)),this.w=Math.max(n.w,Math.min(a.w,this.w)),this}clampScalar(n,a){return this.x=Math.max(n,Math.min(a,this.x)),this.y=Math.max(n,Math.min(a,this.y)),this.z=Math.max(n,Math.min(a,this.z)),this.w=Math.max(n,Math.min(a,this.w)),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(n,Math.min(a,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this.w=n.w+(a.w-n.w)*s,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yM extends uo{constructor(n=1,a=1,s={}){super(),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=1,this.scissor=new Ln(0,0,n,a),this.scissorTest=!1,this.viewport=new Ln(0,0,n,a);const u={width:n,height:a,depth:1};s.encoding!==void 0&&(cl("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),s.colorSpace=s.encoding===kr?an:wi),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ri,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},s),this.texture=new kn(u,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=s.generateMipmaps,this.texture.internalFormat=s.internalFormat,this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}setSize(n,a,s=1){(this.width!==n||this.height!==a||this.depth!==s)&&(this.width=n,this.height=a,this.depth=s,this.texture.image.width=n,this.texture.image.height=a,this.texture.image.depth=s,this.dispose()),this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.texture=n.texture.clone(),this.texture.isRenderTargetTexture=!0;const a=Object.assign({},n.texture.image);return this.texture.source=new aS(a),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,n.depthTexture!==null&&(this.depthTexture=n.depthTexture.clone()),this.samples=n.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jr extends yM{constructor(n=1,a=1,s={}){super(n,a,s),this.isWebGLRenderTarget=!0}}class rS extends kn{constructor(n=null,a=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=qn,this.minFilter=qn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class EM extends kn{constructor(n=null,a=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=qn,this.minFilter=qn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _l{constructor(n=0,a=0,s=0,u=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=s,this._w=u}static slerpFlat(n,a,s,u,f,d,h){let p=s[u+0],_=s[u+1],v=s[u+2],m=s[u+3];const x=f[d+0],E=f[d+1],A=f[d+2],T=f[d+3];if(h===0){n[a+0]=p,n[a+1]=_,n[a+2]=v,n[a+3]=m;return}if(h===1){n[a+0]=x,n[a+1]=E,n[a+2]=A,n[a+3]=T;return}if(m!==T||p!==x||_!==E||v!==A){let y=1-h;const S=p*x+_*E+v*A+m*T,z=S>=0?1:-1,w=1-S*S;if(w>Number.EPSILON){const q=Math.sqrt(w),B=Math.atan2(q,S*z);y=Math.sin(y*B)/q,h=Math.sin(h*B)/q}const U=h*z;if(p=p*y+x*U,_=_*y+E*U,v=v*y+A*U,m=m*y+T*U,y===1-h){const q=1/Math.sqrt(p*p+_*_+v*v+m*m);p*=q,_*=q,v*=q,m*=q}}n[a]=p,n[a+1]=_,n[a+2]=v,n[a+3]=m}static multiplyQuaternionsFlat(n,a,s,u,f,d){const h=s[u],p=s[u+1],_=s[u+2],v=s[u+3],m=f[d],x=f[d+1],E=f[d+2],A=f[d+3];return n[a]=h*A+v*m+p*E-_*x,n[a+1]=p*A+v*x+_*m-h*E,n[a+2]=_*A+v*E+h*x-p*m,n[a+3]=v*A-h*m-p*x-_*E,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,s,u){return this._x=n,this._y=a,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){const s=n._x,u=n._y,f=n._z,d=n._order,h=Math.cos,p=Math.sin,_=h(s/2),v=h(u/2),m=h(f/2),x=p(s/2),E=p(u/2),A=p(f/2);switch(d){case"XYZ":this._x=x*v*m+_*E*A,this._y=_*E*m-x*v*A,this._z=_*v*A+x*E*m,this._w=_*v*m-x*E*A;break;case"YXZ":this._x=x*v*m+_*E*A,this._y=_*E*m-x*v*A,this._z=_*v*A-x*E*m,this._w=_*v*m+x*E*A;break;case"ZXY":this._x=x*v*m-_*E*A,this._y=_*E*m+x*v*A,this._z=_*v*A+x*E*m,this._w=_*v*m-x*E*A;break;case"ZYX":this._x=x*v*m-_*E*A,this._y=_*E*m+x*v*A,this._z=_*v*A-x*E*m,this._w=_*v*m+x*E*A;break;case"YZX":this._x=x*v*m+_*E*A,this._y=_*E*m+x*v*A,this._z=_*v*A-x*E*m,this._w=_*v*m-x*E*A;break;case"XZY":this._x=x*v*m-_*E*A,this._y=_*E*m-x*v*A,this._z=_*v*A+x*E*m,this._w=_*v*m+x*E*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(n,a){const s=a/2,u=Math.sin(s);return this._x=n.x*u,this._y=n.y*u,this._z=n.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(n){const a=n.elements,s=a[0],u=a[4],f=a[8],d=a[1],h=a[5],p=a[9],_=a[2],v=a[6],m=a[10],x=s+h+m;if(x>0){const E=.5/Math.sqrt(x+1);this._w=.25/E,this._x=(v-p)*E,this._y=(f-_)*E,this._z=(d-u)*E}else if(s>h&&s>m){const E=2*Math.sqrt(1+s-h-m);this._w=(v-p)/E,this._x=.25*E,this._y=(u+d)/E,this._z=(f+_)/E}else if(h>m){const E=2*Math.sqrt(1+h-s-m);this._w=(f-_)/E,this._x=(u+d)/E,this._y=.25*E,this._z=(p+v)/E}else{const E=2*Math.sqrt(1+m-s-h);this._w=(d-u)/E,this._x=(f+_)/E,this._y=(p+v)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let s=n.dot(a)+1;return s<Number.EPSILON?(s=0,Math.abs(n.x)>Math.abs(n.z)?(this._x=-n.y,this._y=n.x,this._z=0,this._w=s):(this._x=0,this._y=-n.z,this._z=n.y,this._w=s)):(this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=s),this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(ei(this.dot(n),-1,1)))}rotateTowards(n,a){const s=this.angleTo(n);if(s===0)return this;const u=Math.min(1,a/s);return this.slerp(n,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();return n===0?(this._x=0,this._y=0,this._z=0,this._w=1):(n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n),this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){const s=n._x,u=n._y,f=n._z,d=n._w,h=a._x,p=a._y,_=a._z,v=a._w;return this._x=s*v+d*h+u*_-f*p,this._y=u*v+d*p+f*h-s*_,this._z=f*v+d*_+s*p-u*h,this._w=d*v-s*h-u*p-f*_,this._onChangeCallback(),this}slerp(n,a){if(a===0)return this;if(a===1)return this.copy(n);const s=this._x,u=this._y,f=this._z,d=this._w;let h=d*n._w+s*n._x+u*n._y+f*n._z;if(h<0?(this._w=-n._w,this._x=-n._x,this._y=-n._y,this._z=-n._z,h=-h):this.copy(n),h>=1)return this._w=d,this._x=s,this._y=u,this._z=f,this;const p=1-h*h;if(p<=Number.EPSILON){const E=1-a;return this._w=E*d+a*this._w,this._x=E*s+a*this._x,this._y=E*u+a*this._y,this._z=E*f+a*this._z,this.normalize(),this}const _=Math.sqrt(p),v=Math.atan2(_,h),m=Math.sin((1-a)*v)/_,x=Math.sin(a*v)/_;return this._w=d*m+this._w*x,this._x=s*m+this._x*x,this._y=u*m+this._y*x,this._z=f*m+this._z*x,this._onChangeCallback(),this}slerpQuaternions(n,a,s){return this.copy(n).slerp(a,s)}random(){const n=Math.random(),a=Math.sqrt(1-n),s=Math.sqrt(n),u=2*Math.PI*Math.random(),f=2*Math.PI*Math.random();return this.set(a*Math.cos(u),s*Math.sin(f),s*Math.cos(f),a*Math.sin(u))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class st{constructor(n=0,a=0,s=0){st.prototype.isVector3=!0,this.x=n,this.y=a,this.z=s}set(n,a,s){return s===void 0&&(s=this.z),this.x=n,this.y=a,this.z=s,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(n0.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(n0.setFromAxisAngle(n,a))}applyMatrix3(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[3]*s+f[6]*u,this.y=f[1]*a+f[4]*s+f[7]*u,this.z=f[2]*a+f[5]*s+f[8]*u,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=n.elements,d=1/(f[3]*a+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*u+f[12])*d,this.y=(f[1]*a+f[5]*s+f[9]*u+f[13])*d,this.z=(f[2]*a+f[6]*s+f[10]*u+f[14])*d,this}applyQuaternion(n){const a=this.x,s=this.y,u=this.z,f=n.x,d=n.y,h=n.z,p=n.w,_=2*(d*u-h*s),v=2*(h*a-f*u),m=2*(f*s-d*a);return this.x=a+p*_+d*m-h*v,this.y=s+p*v+h*_-f*m,this.z=u+p*m+f*v-d*_,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[4]*s+f[8]*u,this.y=f[1]*a+f[5]*s+f[9]*u,this.z=f[2]*a+f[6]*s+f[10]*u,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=Math.max(n.x,Math.min(a.x,this.x)),this.y=Math.max(n.y,Math.min(a.y,this.y)),this.z=Math.max(n.z,Math.min(a.z,this.z)),this}clampScalar(n,a){return this.x=Math.max(n,Math.min(a,this.x)),this.y=Math.max(n,Math.min(a,this.y)),this.z=Math.max(n,Math.min(a,this.z)),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(n,Math.min(a,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){const s=n.x,u=n.y,f=n.z,d=a.x,h=a.y,p=a.z;return this.x=u*p-f*h,this.y=f*d-s*p,this.z=s*h-u*d,this}projectOnVector(n){const a=n.lengthSq();if(a===0)return this.set(0,0,0);const s=n.dot(this)/a;return this.copy(n).multiplyScalar(s)}projectOnPlane(n){return ud.copy(this).projectOnVector(n),this.sub(ud)}reflect(n){return this.sub(ud.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(ei(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y,u=this.z-n.z;return a*a+s*s+u*u}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,s){const u=Math.sin(a)*n;return this.x=u*Math.sin(s),this.y=Math.cos(a)*n,this.z=u*Math.cos(s),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,s){return this.x=n*Math.sin(a),this.y=s,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){const a=this.setFromMatrixColumn(n,0).length(),s=this.setFromMatrixColumn(n,1).length(),u=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=s,this.z=u,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const n=(Math.random()-.5)*2,a=Math.random()*Math.PI*2,s=Math.sqrt(1-n**2);return this.x=s*Math.cos(a),this.y=s*Math.sin(a),this.z=n,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ud=new st,n0=new _l;class vl{constructor(n=new st(1/0,1/0,1/0),a=new st(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a+=3)this.expandByPoint(zi.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,s=n.count;a<s;a++)this.expandByPoint(zi.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){const s=zi.copy(a).multiplyScalar(.5);return this.min.copy(n).sub(s),this.max.copy(n).add(s),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);const s=n.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&n.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)n.isMesh===!0?n.getVertexPosition(d,zi):zi.fromBufferAttribute(f,d),zi.applyMatrix4(n.matrixWorld),this.expandByPoint(zi);else n.boundingBox!==void 0?(n.boundingBox===null&&n.computeBoundingBox(),Gu.copy(n.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Gu.copy(s.boundingBox)),Gu.applyMatrix4(n.matrixWorld),this.union(Gu)}const u=n.children;for(let f=0,d=u.length;f<d;f++)this.expandByObject(u[f],a);return this}containsPoint(n){return!(n.x<this.min.x||n.x>this.max.x||n.y<this.min.y||n.y>this.max.y||n.z<this.min.z||n.z>this.max.z)}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return!(n.max.x<this.min.x||n.min.x>this.max.x||n.max.y<this.min.y||n.min.y>this.max.y||n.max.z<this.min.z||n.min.z>this.max.z)}intersectsSphere(n){return this.clampPoint(n.center,zi),zi.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,s;return n.normal.x>0?(a=n.normal.x*this.min.x,s=n.normal.x*this.max.x):(a=n.normal.x*this.max.x,s=n.normal.x*this.min.x),n.normal.y>0?(a+=n.normal.y*this.min.y,s+=n.normal.y*this.max.y):(a+=n.normal.y*this.max.y,s+=n.normal.y*this.min.y),n.normal.z>0?(a+=n.normal.z*this.min.z,s+=n.normal.z*this.max.z):(a+=n.normal.z*this.max.z,s+=n.normal.z*this.min.z),a<=-n.constant&&s>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter(al),Vu.subVectors(this.max,al),Gs.subVectors(n.a,al),Vs.subVectors(n.b,al),Xs.subVectors(n.c,al),ir.subVectors(Vs,Gs),ar.subVectors(Xs,Vs),Pr.subVectors(Gs,Xs);let a=[0,-ir.z,ir.y,0,-ar.z,ar.y,0,-Pr.z,Pr.y,ir.z,0,-ir.x,ar.z,0,-ar.x,Pr.z,0,-Pr.x,-ir.y,ir.x,0,-ar.y,ar.x,0,-Pr.y,Pr.x,0];return!cd(a,Gs,Vs,Xs,Vu)||(a=[1,0,0,0,1,0,0,0,1],!cd(a,Gs,Vs,Xs,Vu))?!1:(Xu.crossVectors(ir,ar),a=[Xu.x,Xu.y,Xu.z],cd(a,Gs,Vs,Xs,Vu))}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,zi).distanceTo(n)}getBoundingSphere(n){return this.isEmpty()?n.makeEmpty():(this.getCenter(n.center),n.radius=this.getSize(zi).length()*.5),n}intersect(n){return this.min.max(n.min),this.max.min(n.max),this.isEmpty()&&this.makeEmpty(),this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){return this.isEmpty()?this:(va[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),va[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),va[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),va[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),va[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),va[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),va[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),va[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(va),this)}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}}const va=[new st,new st,new st,new st,new st,new st,new st,new st],zi=new st,Gu=new vl,Gs=new st,Vs=new st,Xs=new st,ir=new st,ar=new st,Pr=new st,al=new st,Vu=new st,Xu=new st,zr=new st;function cd(o,n,a,s,u){for(let f=0,d=o.length-3;f<=d;f+=3){zr.fromArray(o,f);const h=u.x*Math.abs(zr.x)+u.y*Math.abs(zr.y)+u.z*Math.abs(zr.z),p=n.dot(zr),_=a.dot(zr),v=s.dot(zr);if(Math.max(-Math.max(p,_,v),Math.min(p,_,v))>h)return!1}return!0}const MM=new vl,rl=new st,fd=new st;class Zd{constructor(n=new st,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){const s=this.center;a!==void 0?s.copy(a):MM.setFromPoints(n).getCenter(s);let u=0;for(let f=0,d=n.length;f<d;f++)u=Math.max(u,s.distanceToSquared(n[f]));return this.radius=Math.sqrt(u),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){const a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){const s=this.center.distanceToSquared(n);return a.copy(n),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(n){return this.isEmpty()?(n.makeEmpty(),n):(n.set(this.center,this.center),n.expandByScalar(this.radius),n)}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;rl.subVectors(n,this.center);const a=rl.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),u=(s-this.radius)*.5;this.center.addScaledVector(rl,u/s),this.radius+=u}return this}union(n){return n.isEmpty()?this:this.isEmpty()?(this.copy(n),this):(this.center.equals(n.center)===!0?this.radius=Math.max(this.radius,n.radius):(fd.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint(rl.copy(n.center).add(fd)),this.expandByPoint(rl.copy(n.center).sub(fd))),this)}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sa=new st,hd=new st,Wu=new st,rr=new st,dd=new st,qu=new st,pd=new st;class sS{constructor(n=new st,a=new st(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,Sa)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){const a=Sa.subVectors(n,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(n):(Sa.copy(this.origin).addScaledVector(this.direction,a),Sa.distanceToSquared(n))}distanceSqToSegment(n,a,s,u){hd.copy(n).add(a).multiplyScalar(.5),Wu.copy(a).sub(n).normalize(),rr.copy(this.origin).sub(hd);const f=n.distanceTo(a)*.5,d=-this.direction.dot(Wu),h=rr.dot(this.direction),p=-rr.dot(Wu),_=rr.lengthSq(),v=Math.abs(1-d*d);let m,x,E,A;if(v>0)if(m=d*p-h,x=d*h-p,A=f*v,m>=0)if(x>=-A)if(x<=A){const T=1/v;m*=T,x*=T,E=m*(m+d*x+2*h)+x*(d*m+x+2*p)+_}else x=f,m=Math.max(0,-(d*x+h)),E=-m*m+x*(x+2*p)+_;else x=-f,m=Math.max(0,-(d*x+h)),E=-m*m+x*(x+2*p)+_;else x<=-A?(m=Math.max(0,-(-d*f+h)),x=m>0?-f:Math.min(Math.max(-f,-p),f),E=-m*m+x*(x+2*p)+_):x<=A?(m=0,x=Math.min(Math.max(-f,-p),f),E=x*(x+2*p)+_):(m=Math.max(0,-(d*f+h)),x=m>0?f:Math.min(Math.max(-f,-p),f),E=-m*m+x*(x+2*p)+_);else x=d>0?-f:f,m=Math.max(0,-(d*x+h)),E=-m*m+x*(x+2*p)+_;return s&&s.copy(this.origin).addScaledVector(this.direction,m),u&&u.copy(hd).addScaledVector(Wu,x),E}intersectSphere(n,a){Sa.subVectors(n.center,this.origin);const s=Sa.dot(this.direction),u=Sa.dot(Sa)-s*s,f=n.radius*n.radius;if(u>f)return null;const d=Math.sqrt(f-u),h=s-d,p=s+d;return p<0?null:h<0?this.at(p,a):this.at(h,a)}intersectsSphere(n){return this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){const a=n.normal.dot(this.direction);if(a===0)return n.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(n.normal)+n.constant)/a;return s>=0?s:null}intersectPlane(n,a){const s=this.distanceToPlane(n);return s===null?null:this.at(s,a)}intersectsPlane(n){const a=n.distanceToPoint(this.origin);return a===0||n.normal.dot(this.direction)*a<0}intersectBox(n,a){let s,u,f,d,h,p;const _=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,x=this.origin;return _>=0?(s=(n.min.x-x.x)*_,u=(n.max.x-x.x)*_):(s=(n.max.x-x.x)*_,u=(n.min.x-x.x)*_),v>=0?(f=(n.min.y-x.y)*v,d=(n.max.y-x.y)*v):(f=(n.max.y-x.y)*v,d=(n.min.y-x.y)*v),s>d||f>u||((f>s||isNaN(s))&&(s=f),(d<u||isNaN(u))&&(u=d),m>=0?(h=(n.min.z-x.z)*m,p=(n.max.z-x.z)*m):(h=(n.max.z-x.z)*m,p=(n.min.z-x.z)*m),s>p||h>u)||((h>s||s!==s)&&(s=h),(p<u||u!==u)&&(u=p),u<0)?null:this.at(s>=0?s:u,a)}intersectsBox(n){return this.intersectBox(n,Sa)!==null}intersectTriangle(n,a,s,u,f){dd.subVectors(a,n),qu.subVectors(s,n),pd.crossVectors(dd,qu);let d=this.direction.dot(pd),h;if(d>0){if(u)return null;h=1}else if(d<0)h=-1,d=-d;else return null;rr.subVectors(this.origin,n);const p=h*this.direction.dot(qu.crossVectors(rr,qu));if(p<0)return null;const _=h*this.direction.dot(dd.cross(rr));if(_<0||p+_>d)return null;const v=-h*rr.dot(pd);return v<0?null:this.at(v/d,f)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Nn{constructor(n,a,s,u,f,d,h,p,_,v,m,x,E,A,T,y){Nn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,d,h,p,_,v,m,x,E,A,T,y)}set(n,a,s,u,f,d,h,p,_,v,m,x,E,A,T,y){const S=this.elements;return S[0]=n,S[4]=a,S[8]=s,S[12]=u,S[1]=f,S[5]=d,S[9]=h,S[13]=p,S[2]=_,S[6]=v,S[10]=m,S[14]=x,S[3]=E,S[7]=A,S[11]=T,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nn().fromArray(this.elements)}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(n){const a=this.elements,s=n.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(n){const a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,s){return n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(n,a,s){return this.set(n.x,a.x,s.x,0,n.y,a.y,s.y,0,n.z,a.z,s.z,0,0,0,0,1),this}extractRotation(n){const a=this.elements,s=n.elements,u=1/Ws.setFromMatrixColumn(n,0).length(),f=1/Ws.setFromMatrixColumn(n,1).length(),d=1/Ws.setFromMatrixColumn(n,2).length();return a[0]=s[0]*u,a[1]=s[1]*u,a[2]=s[2]*u,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*d,a[9]=s[9]*d,a[10]=s[10]*d,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){const a=this.elements,s=n.x,u=n.y,f=n.z,d=Math.cos(s),h=Math.sin(s),p=Math.cos(u),_=Math.sin(u),v=Math.cos(f),m=Math.sin(f);if(n.order==="XYZ"){const x=d*v,E=d*m,A=h*v,T=h*m;a[0]=p*v,a[4]=-p*m,a[8]=_,a[1]=E+A*_,a[5]=x-T*_,a[9]=-h*p,a[2]=T-x*_,a[6]=A+E*_,a[10]=d*p}else if(n.order==="YXZ"){const x=p*v,E=p*m,A=_*v,T=_*m;a[0]=x+T*h,a[4]=A*h-E,a[8]=d*_,a[1]=d*m,a[5]=d*v,a[9]=-h,a[2]=E*h-A,a[6]=T+x*h,a[10]=d*p}else if(n.order==="ZXY"){const x=p*v,E=p*m,A=_*v,T=_*m;a[0]=x-T*h,a[4]=-d*m,a[8]=A+E*h,a[1]=E+A*h,a[5]=d*v,a[9]=T-x*h,a[2]=-d*_,a[6]=h,a[10]=d*p}else if(n.order==="ZYX"){const x=d*v,E=d*m,A=h*v,T=h*m;a[0]=p*v,a[4]=A*_-E,a[8]=x*_+T,a[1]=p*m,a[5]=T*_+x,a[9]=E*_-A,a[2]=-_,a[6]=h*p,a[10]=d*p}else if(n.order==="YZX"){const x=d*p,E=d*_,A=h*p,T=h*_;a[0]=p*v,a[4]=T-x*m,a[8]=A*m+E,a[1]=m,a[5]=d*v,a[9]=-h*v,a[2]=-_*v,a[6]=E*m+A,a[10]=x-T*m}else if(n.order==="XZY"){const x=d*p,E=d*_,A=h*p,T=h*_;a[0]=p*v,a[4]=-m,a[8]=_*v,a[1]=x*m+T,a[5]=d*v,a[9]=E*m-A,a[2]=A*m-E,a[6]=h*v,a[10]=T*m+x}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(TM,n,bM)}lookAt(n,a,s){const u=this.elements;return fi.subVectors(n,a),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),sr.crossVectors(s,fi),sr.lengthSq()===0&&(Math.abs(s.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),sr.crossVectors(s,fi)),sr.normalize(),ku.crossVectors(fi,sr),u[0]=sr.x,u[4]=ku.x,u[8]=fi.x,u[1]=sr.y,u[5]=ku.y,u[9]=fi.y,u[2]=sr.z,u[6]=ku.z,u[10]=fi.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,d=s[0],h=s[4],p=s[8],_=s[12],v=s[1],m=s[5],x=s[9],E=s[13],A=s[2],T=s[6],y=s[10],S=s[14],z=s[3],w=s[7],U=s[11],q=s[15],B=u[0],O=u[4],at=u[8],R=u[12],N=u[1],ot=u[5],lt=u[9],_t=u[13],H=u[2],K=u[6],F=u[10],it=u[14],tt=u[3],ft=u[7],ht=u[11],Mt=u[15];return f[0]=d*B+h*N+p*H+_*tt,f[4]=d*O+h*ot+p*K+_*ft,f[8]=d*at+h*lt+p*F+_*ht,f[12]=d*R+h*_t+p*it+_*Mt,f[1]=v*B+m*N+x*H+E*tt,f[5]=v*O+m*ot+x*K+E*ft,f[9]=v*at+m*lt+x*F+E*ht,f[13]=v*R+m*_t+x*it+E*Mt,f[2]=A*B+T*N+y*H+S*tt,f[6]=A*O+T*ot+y*K+S*ft,f[10]=A*at+T*lt+y*F+S*ht,f[14]=A*R+T*_t+y*it+S*Mt,f[3]=z*B+w*N+U*H+q*tt,f[7]=z*O+w*ot+U*K+q*ft,f[11]=z*at+w*lt+U*F+q*ht,f[15]=z*R+w*_t+U*it+q*Mt,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[4],u=n[8],f=n[12],d=n[1],h=n[5],p=n[9],_=n[13],v=n[2],m=n[6],x=n[10],E=n[14],A=n[3],T=n[7],y=n[11],S=n[15];return A*(+f*p*m-u*_*m-f*h*x+s*_*x+u*h*E-s*p*E)+T*(+a*p*E-a*_*x+f*d*x-u*d*E+u*_*v-f*p*v)+y*(+a*_*m-a*h*E-f*d*m+s*d*E+f*h*v-s*_*v)+S*(-u*h*v-a*p*m+a*h*x+u*d*m-s*d*x+s*p*v)}transpose(){const n=this.elements;let a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,s){const u=this.elements;return n.isVector3?(u[12]=n.x,u[13]=n.y,u[14]=n.z):(u[12]=n,u[13]=a,u[14]=s),this}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],p=n[6],_=n[7],v=n[8],m=n[9],x=n[10],E=n[11],A=n[12],T=n[13],y=n[14],S=n[15],z=m*y*_-T*x*_+T*p*E-h*y*E-m*p*S+h*x*S,w=A*x*_-v*y*_-A*p*E+d*y*E+v*p*S-d*x*S,U=v*T*_-A*m*_+A*h*E-d*T*E-v*h*S+d*m*S,q=A*m*p-v*T*p-A*h*x+d*T*x+v*h*y-d*m*y,B=a*z+s*w+u*U+f*q;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/B;return n[0]=z*O,n[1]=(T*x*f-m*y*f-T*u*E+s*y*E+m*u*S-s*x*S)*O,n[2]=(h*y*f-T*p*f+T*u*_-s*y*_-h*u*S+s*p*S)*O,n[3]=(m*p*f-h*x*f-m*u*_+s*x*_+h*u*E-s*p*E)*O,n[4]=w*O,n[5]=(v*y*f-A*x*f+A*u*E-a*y*E-v*u*S+a*x*S)*O,n[6]=(A*p*f-d*y*f-A*u*_+a*y*_+d*u*S-a*p*S)*O,n[7]=(d*x*f-v*p*f+v*u*_-a*x*_-d*u*E+a*p*E)*O,n[8]=U*O,n[9]=(A*m*f-v*T*f-A*s*E+a*T*E+v*s*S-a*m*S)*O,n[10]=(d*T*f-A*h*f+A*s*_-a*T*_-d*s*S+a*h*S)*O,n[11]=(v*h*f-d*m*f-v*s*_+a*m*_+d*s*E-a*h*E)*O,n[12]=q*O,n[13]=(v*T*u-A*m*u+A*s*x-a*T*x-v*s*y+a*m*y)*O,n[14]=(A*h*u-d*T*u-A*s*p+a*T*p+d*s*y-a*h*y)*O,n[15]=(d*m*u-v*h*u+v*s*p-a*m*p-d*s*x+a*h*x)*O,this}scale(n){const a=this.elements,s=n.x,u=n.y,f=n.z;return a[0]*=s,a[4]*=u,a[8]*=f,a[1]*=s,a[5]*=u,a[9]*=f,a[2]*=s,a[6]*=u,a[10]*=f,a[3]*=s,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],s=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],u=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,s,u))}makeTranslation(n,a,s){return n.isVector3?this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1):this.set(1,0,0,n,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(n){const a=Math.cos(n),s=Math.sin(n);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){const s=Math.cos(a),u=Math.sin(a),f=1-s,d=n.x,h=n.y,p=n.z,_=f*d,v=f*h;return this.set(_*d+s,_*h-u*p,_*p+u*h,0,_*h+u*p,v*h+s,v*p-u*d,0,_*p-u*h,v*p+u*d,f*p*p+s,0,0,0,0,1),this}makeScale(n,a,s){return this.set(n,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(n,a,s,u,f,d){return this.set(1,s,f,0,n,1,d,0,a,u,1,0,0,0,0,1),this}compose(n,a,s){const u=this.elements,f=a._x,d=a._y,h=a._z,p=a._w,_=f+f,v=d+d,m=h+h,x=f*_,E=f*v,A=f*m,T=d*v,y=d*m,S=h*m,z=p*_,w=p*v,U=p*m,q=s.x,B=s.y,O=s.z;return u[0]=(1-(T+S))*q,u[1]=(E+U)*q,u[2]=(A-w)*q,u[3]=0,u[4]=(E-U)*B,u[5]=(1-(x+S))*B,u[6]=(y+z)*B,u[7]=0,u[8]=(A+w)*O,u[9]=(y-z)*O,u[10]=(1-(x+T))*O,u[11]=0,u[12]=n.x,u[13]=n.y,u[14]=n.z,u[15]=1,this}decompose(n,a,s){const u=this.elements;let f=Ws.set(u[0],u[1],u[2]).length();const d=Ws.set(u[4],u[5],u[6]).length(),h=Ws.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),n.x=u[12],n.y=u[13],n.z=u[14],Bi.copy(this);const _=1/f,v=1/d,m=1/h;return Bi.elements[0]*=_,Bi.elements[1]*=_,Bi.elements[2]*=_,Bi.elements[4]*=v,Bi.elements[5]*=v,Bi.elements[6]*=v,Bi.elements[8]*=m,Bi.elements[9]*=m,Bi.elements[10]*=m,a.setFromRotationMatrix(Bi),s.x=f,s.y=d,s.z=h,this}makePerspective(n,a,s,u,f,d,h=Aa){const p=this.elements,_=2*f/(a-n),v=2*f/(s-u),m=(a+n)/(a-n),x=(s+u)/(s-u);let E,A;if(h===Aa)E=-(d+f)/(d-f),A=-2*d*f/(d-f);else if(h===dc)E=-d/(d-f),A=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=_,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=v,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=A,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(n,a,s,u,f,d,h=Aa){const p=this.elements,_=1/(a-n),v=1/(s-u),m=1/(d-f),x=(a+n)*_,E=(s+u)*v;let A,T;if(h===Aa)A=(d+f)*m,T=-2*m;else if(h===dc)A=f*m,T=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*_,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-E,p[2]=0,p[6]=0,p[10]=T,p[14]=-A,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<16;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<16;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n[a+9]=s[9],n[a+10]=s[10],n[a+11]=s[11],n[a+12]=s[12],n[a+13]=s[13],n[a+14]=s[14],n[a+15]=s[15],n}}const Ws=new st,Bi=new Nn,TM=new st(0,0,0),bM=new st(1,1,1),sr=new st,ku=new st,fi=new st,i0=new Nn,a0=new _l;class vc{constructor(n=0,a=0,s=0,u=vc.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=s,this._order=u}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,s,u=this._order){return this._x=n,this._y=a,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,s=!0){const u=n.elements,f=u[0],d=u[4],h=u[8],p=u[1],_=u[5],v=u[9],m=u[2],x=u[6],E=u[10];switch(a){case"XYZ":this._y=Math.asin(ei(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,E),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(x,_),this._z=0);break;case"YXZ":this._x=Math.asin(-ei(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(p,_)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(ei(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,E),this._z=Math.atan2(-d,_)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-ei(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,E),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-d,_));break;case"YZX":this._z=Math.asin(ei(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,_),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-ei(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,_),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-v,E),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(n,a,s){return i0.makeRotationFromQuaternion(n),this.setFromRotationMatrix(i0,a,s)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return a0.setFromEuler(this),this.setFromQuaternion(a0,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){return this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0&&(this._order=n[3]),this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vc.DEFAULT_ORDER="XYZ";class Kd{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}let AM=0;const r0=new st,qs=new _l,xa=new Nn,Yu=new st,sl=new st,RM=new st,CM=new _l,s0=new st(1,0,0),o0=new st(0,1,0),l0=new st(0,0,1),wM={type:"added"},DM={type:"removed"};class Yn extends uo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:AM++}),this.uuid=gl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Yn.DEFAULT_UP.clone();const n=new st,a=new vc,s=new _l,u=new st(1,1,1);function f(){s.setFromEuler(a,!1)}function d(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new Nn},normalMatrix:{value:new Me}}),this.matrix=new Nn,this.matrixWorld=new Nn,this.matrixAutoUpdate=Yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return qs.setFromAxisAngle(n,a),this.quaternion.multiply(qs),this}rotateOnWorldAxis(n,a){return qs.setFromAxisAngle(n,a),this.quaternion.premultiply(qs),this}rotateX(n){return this.rotateOnAxis(s0,n)}rotateY(n){return this.rotateOnAxis(o0,n)}rotateZ(n){return this.rotateOnAxis(l0,n)}translateOnAxis(n,a){return r0.copy(n).applyQuaternion(this.quaternion),this.position.add(r0.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(s0,n)}translateY(n){return this.translateOnAxis(o0,n)}translateZ(n){return this.translateOnAxis(l0,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(xa.copy(this.matrixWorld).invert())}lookAt(n,a,s){n.isVector3?Yu.copy(n):Yu.set(n,a,s);const u=this.parent;this.updateWorldMatrix(!0,!1),sl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xa.lookAt(sl,Yu,this.up):xa.lookAt(Yu,sl,this.up),this.quaternion.setFromRotationMatrix(xa),u&&(xa.extractRotation(u.matrixWorld),qs.setFromRotationMatrix(xa),this.quaternion.premultiply(qs.invert()))}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return n===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",n),this):(n&&n.isObject3D?(n.parent!==null&&n.parent.remove(n),n.parent=this,this.children.push(n),n.dispatchEvent(wM)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",n),this)}remove(n){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(n);return a!==-1&&(n.parent=null,this.children.splice(a,1),n.dispatchEvent(DM)),this}removeFromParent(){const n=this.parent;return n!==null&&n.remove(this),this}clear(){return this.remove(...this.children)}attach(n){return this.updateWorldMatrix(!0,!1),xa.copy(this.matrixWorld).invert(),n.parent!==null&&(n.parent.updateWorldMatrix(!0,!1),xa.multiply(n.parent.matrixWorld)),n.applyMatrix4(xa),this.add(n),n.updateWorldMatrix(!1,!0),this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let s=0,u=this.children.length;s<u;s++){const d=this.children[s].getObjectByProperty(n,a);if(d!==void 0)return d}}getObjectsByProperty(n,a,s=[]){this[n]===a&&s.push(this);const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].getObjectsByProperty(n,a,s);return s}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sl,n,RM),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sl,CM,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(n){n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverseVisible(n)}traverseAncestors(n){const a=this.parent;a!==null&&(n(a),a.traverseAncestors(n))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,n=!0);const a=this.children;for(let s=0,u=a.length;s<u;s++){const f=a[s];(f.matrixWorldAutoUpdate===!0||n===!0)&&f.updateMatrixWorld(n)}}updateWorldMatrix(n,a){const s=this.parent;if(n===!0&&s!==null&&s.matrixWorldAutoUpdate===!0&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),a===!0){const u=this.children;for(let f=0,d=u.length;f<d;f++){const h=u[f];h.matrixWorldAutoUpdate===!0&&h.updateWorldMatrix(!1,!0)}}}toJSON(n){const a=n===void 0||typeof n=="string",s={};a&&(n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.visibility=this._visibility,u.active=this._active,u.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),u.maxGeometryCount=this._maxGeometryCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.geometryCount=this._geometryCount,u.matricesTexture=this._matricesTexture.toJSON(n),this.boundingSphere!==null&&(u.boundingSphere={center:u.boundingSphere.center.toArray(),radius:u.boundingSphere.radius}),this.boundingBox!==null&&(u.boundingBox={min:u.boundingBox.min.toArray(),max:u.boundingBox.max.toArray()}));function f(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(n)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(n).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(n).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(n.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let _=0,v=p.length;_<v;_++){const m=p[_];f(n.shapes,m)}else f(n.shapes,p)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(n.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,_=this.material.length;p<_;p++)h.push(f(n.materials,this.material[p]));u.material=h}else u.material=f(n.materials,this.material);if(this.children.length>0){u.children=[];for(let h=0;h<this.children.length;h++)u.children.push(this.children[h].toJSON(n).object)}if(this.animations.length>0){u.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];u.animations.push(f(n.animations,p))}}if(a){const h=d(n.geometries),p=d(n.materials),_=d(n.textures),v=d(n.images),m=d(n.shapes),x=d(n.skeletons),E=d(n.animations),A=d(n.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),_.length>0&&(s.textures=_),v.length>0&&(s.images=v),m.length>0&&(s.shapes=m),x.length>0&&(s.skeletons=x),E.length>0&&(s.animations=E),A.length>0&&(s.nodes=A)}return s.object=u,s;function d(h){const p=[];for(const _ in h){const v=h[_];delete v.metadata,p.push(v)}return p}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let s=0;s<n.children.length;s++){const u=n.children[s];this.add(u.clone())}return this}}Yn.DEFAULT_UP=new st(0,1,0);Yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ii=new st,ya=new st,md=new st,Ea=new st,ks=new st,Ys=new st,u0=new st,gd=new st,_d=new st,vd=new st;let ju=!1;class Fi{constructor(n=new st,a=new st,s=new st){this.a=n,this.b=a,this.c=s}static getNormal(n,a,s,u){u.subVectors(s,a),Ii.subVectors(n,a),u.cross(Ii);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(n,a,s,u,f){Ii.subVectors(u,a),ya.subVectors(s,a),md.subVectors(n,a);const d=Ii.dot(Ii),h=Ii.dot(ya),p=Ii.dot(md),_=ya.dot(ya),v=ya.dot(md),m=d*_-h*h;if(m===0)return f.set(0,0,0),null;const x=1/m,E=(_*p-h*v)*x,A=(d*v-h*p)*x;return f.set(1-E-A,A,E)}static containsPoint(n,a,s,u){return this.getBarycoord(n,a,s,u,Ea)===null?!1:Ea.x>=0&&Ea.y>=0&&Ea.x+Ea.y<=1}static getUV(n,a,s,u,f,d,h,p){return ju===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ju=!0),this.getInterpolation(n,a,s,u,f,d,h,p)}static getInterpolation(n,a,s,u,f,d,h,p){return this.getBarycoord(n,a,s,u,Ea)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,Ea.x),p.addScaledVector(d,Ea.y),p.addScaledVector(h,Ea.z),p)}static isFrontFacing(n,a,s,u){return Ii.subVectors(s,a),ya.subVectors(n,a),Ii.cross(ya).dot(u)<0}set(n,a,s){return this.a.copy(n),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(n,a,s,u){return this.a.copy(n[a]),this.b.copy(n[s]),this.c.copy(n[u]),this}setFromAttributeAndIndices(n,a,s,u){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,s),this.c.fromBufferAttribute(n,u),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return Ii.subVectors(this.c,this.b),ya.subVectors(this.a,this.b),Ii.cross(ya).length()*.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return Fi.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return Fi.getBarycoord(n,this.a,this.b,this.c,a)}getUV(n,a,s,u,f){return ju===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ju=!0),Fi.getInterpolation(n,this.a,this.b,this.c,a,s,u,f)}getInterpolation(n,a,s,u,f){return Fi.getInterpolation(n,this.a,this.b,this.c,a,s,u,f)}containsPoint(n){return Fi.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return Fi.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){const s=this.a,u=this.b,f=this.c;let d,h;ks.subVectors(u,s),Ys.subVectors(f,s),gd.subVectors(n,s);const p=ks.dot(gd),_=Ys.dot(gd);if(p<=0&&_<=0)return a.copy(s);_d.subVectors(n,u);const v=ks.dot(_d),m=Ys.dot(_d);if(v>=0&&m<=v)return a.copy(u);const x=p*m-v*_;if(x<=0&&p>=0&&v<=0)return d=p/(p-v),a.copy(s).addScaledVector(ks,d);vd.subVectors(n,f);const E=ks.dot(vd),A=Ys.dot(vd);if(A>=0&&E<=A)return a.copy(f);const T=E*_-p*A;if(T<=0&&_>=0&&A<=0)return h=_/(_-A),a.copy(s).addScaledVector(Ys,h);const y=v*A-E*m;if(y<=0&&m-v>=0&&E-A>=0)return u0.subVectors(f,u),h=(m-v)/(m-v+(E-A)),a.copy(u).addScaledVector(u0,h);const S=1/(y+T+x);return d=T*S,h=x*S,a.copy(s).addScaledVector(ks,d).addScaledVector(Ys,h)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}const oS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},or={h:0,s:0,l:0},Zu={h:0,s:0,l:0};function Sd(o,n,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(n-o)*6*a:a<1/2?n:a<2/3?o+(n-o)*6*(2/3-a):o}class Oe{constructor(n,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,s)}set(n,a,s){if(a===void 0&&s===void 0){const u=n;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(n,a,s);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a=an){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,Ye.toWorkingColorSpace(this,a),this}setRGB(n,a,s,u=Ye.workingColorSpace){return this.r=n,this.g=a,this.b=s,Ye.toWorkingColorSpace(this,u),this}setHSL(n,a,s,u=Ye.workingColorSpace){if(n=gM(n,1),a=ei(a,0,1),s=ei(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,d=2*s-f;this.r=Sd(d,f,n+1/3),this.g=Sd(d,f,n),this.b=Sd(d,f,n-1/3)}return Ye.toWorkingColorSpace(this,u),this}setStyle(n,a=an){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+n+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(n)){let f;const d=u[1],h=u[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+n)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(n)){const f=u[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(d===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a=an){const s=oS[n.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=ao(n.r),this.g=ao(n.g),this.b=ao(n.b),this}copyLinearToSRGB(n){return this.r=od(n.r),this.g=od(n.g),this.b=od(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n=an){return Ye.fromWorkingColorSpace(Bn.copy(this),n),Math.round(ei(Bn.r*255,0,255))*65536+Math.round(ei(Bn.g*255,0,255))*256+Math.round(ei(Bn.b*255,0,255))}getHexString(n=an){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=Ye.workingColorSpace){Ye.fromWorkingColorSpace(Bn.copy(this),a);const s=Bn.r,u=Bn.g,f=Bn.b,d=Math.max(s,u,f),h=Math.min(s,u,f);let p,_;const v=(h+d)/2;if(h===d)p=0,_=0;else{const m=d-h;switch(_=v<=.5?m/(d+h):m/(2-d-h),d){case s:p=(u-f)/m+(u<f?6:0);break;case u:p=(f-s)/m+2;break;case f:p=(s-u)/m+4;break}p/=6}return n.h=p,n.s=_,n.l=v,n}getRGB(n,a=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(Bn.copy(this),a),n.r=Bn.r,n.g=Bn.g,n.b=Bn.b,n}getStyle(n=an){Ye.fromWorkingColorSpace(Bn.copy(this),n);const a=Bn.r,s=Bn.g,u=Bn.b;return n!==an?`color(${n} ${a.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(n,a,s){return this.getHSL(or),this.setHSL(or.h+n,or.s+a,or.l+s)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,s){return this.r=n.r+(a.r-n.r)*s,this.g=n.g+(a.g-n.g)*s,this.b=n.b+(a.b-n.b)*s,this}lerpHSL(n,a){this.getHSL(or),n.getHSL(Zu);const s=rd(or.h,Zu.h,a),u=rd(or.s,Zu.s,a),f=rd(or.l,Zu.l,a);return this.setHSL(s,u,f),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){const a=this.r,s=this.g,u=this.b,f=n.elements;return this.r=f[0]*a+f[3]*s+f[6]*u,this.g=f[1]*a+f[4]*s+f[7]*u,this.b=f[2]*a+f[5]*s+f[8]*u,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new Oe;Oe.NAMES=oS;let LM=0;class Sc extends uo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:LM++}),this.uuid=gl(),this.name="",this.type="Material",this.blending=io,this.side=Ca,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Od,this.blendDst=Pd,this.blendEquation=Gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=uc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){this._alphaTest>0!=n>0&&this.version++,this._alphaTest=n}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n!==void 0)for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";a&&(n={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(n).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(n).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(n).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(n).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(n).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(n).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(n).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(n).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(n).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(n).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(n).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(n).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(n).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(n).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(n).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(n).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(n).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(n).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(n).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==io&&(s.blending=this.blending),this.side!==Ca&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Od&&(s.blendSrc=this.blendSrc),this.blendDst!==Pd&&(s.blendDst=this.blendDst),this.blendEquation!==Gr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==uc&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const d=[];for(const h in f){const p=f[h];delete p.metadata,d.push(p)}return d}if(a){const f=u(n.textures),d=u(n.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;const a=n.clippingPlanes;let s=null;if(a!==null){const u=a.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){n===!0&&this.version++}}class Hi extends Sc{constructor(n){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=q0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}const gn=new st,Ku=new Ie;class ia{constructor(n,a,s=!1){if(Array.isArray(n))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=s,this.usage=Kv,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=cr,this.version=0}onUploadCallback(){}set needsUpdate(n){n===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this}copyAt(n,a,s){n*=this.itemSize,s*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[n+u]=a.array[s+u];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)Ku.fromBufferAttribute(this,a),Ku.applyMatrix3(n),this.setXY(a,Ku.x,Ku.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)gn.fromBufferAttribute(this,a),gn.applyMatrix3(n),this.setXYZ(a,gn.x,gn.y,gn.z);return this}applyMatrix4(n){for(let a=0,s=this.count;a<s;a++)gn.fromBufferAttribute(this,a),gn.applyMatrix4(n),this.setXYZ(a,gn.x,gn.y,gn.z);return this}applyNormalMatrix(n){for(let a=0,s=this.count;a<s;a++)gn.fromBufferAttribute(this,a),gn.applyNormalMatrix(n),this.setXYZ(a,gn.x,gn.y,gn.z);return this}transformDirection(n){for(let a=0,s=this.count;a<s;a++)gn.fromBufferAttribute(this,a),gn.transformDirection(n),this.setXYZ(a,gn.x,gn.y,gn.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let s=this.array[n*this.itemSize+a];return this.normalized&&(s=il(s,this.array)),s}setComponent(n,a,s){return this.normalized&&(s=ti(s,this.array)),this.array[n*this.itemSize+a]=s,this}getX(n){let a=this.array[n*this.itemSize];return this.normalized&&(a=il(a,this.array)),a}setX(n,a){return this.normalized&&(a=ti(a,this.array)),this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];return this.normalized&&(a=il(a,this.array)),a}setY(n,a){return this.normalized&&(a=ti(a,this.array)),this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];return this.normalized&&(a=il(a,this.array)),a}setZ(n,a){return this.normalized&&(a=ti(a,this.array)),this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];return this.normalized&&(a=il(a,this.array)),a}setW(n,a){return this.normalized&&(a=ti(a,this.array)),this.array[n*this.itemSize+3]=a,this}setXY(n,a,s){return n*=this.itemSize,this.normalized&&(a=ti(a,this.array),s=ti(s,this.array)),this.array[n+0]=a,this.array[n+1]=s,this}setXYZ(n,a,s,u){return n*=this.itemSize,this.normalized&&(a=ti(a,this.array),s=ti(s,this.array),u=ti(u,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this}setXYZW(n,a,s,u,f){return n*=this.itemSize,this.normalized&&(a=ti(a,this.array),s=ti(s,this.array),u=ti(u,this.array),f=ti(f,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this.array[n+3]=f,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(n.name=this.name),this.usage!==Kv&&(n.usage=this.usage),n}}class lS extends ia{constructor(n,a,s){super(new Uint16Array(n),a,s)}}class uS extends ia{constructor(n,a,s){super(new Uint32Array(n),a,s)}}class pi extends ia{constructor(n,a,s){super(new Float32Array(n),a,s)}}let NM=0;const Ai=new Nn,xd=new Yn,js=new st,hi=new vl,ol=new vl,Mn=new st;class Da extends uo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:NM++}),this.uuid=gl(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(n){return Array.isArray(n)?this.index=new(nS(n)?uS:lS)(n,1):this.index=n,this}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,s=0){this.groups.push({start:n,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(n),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new Me().getNormalMatrix(n);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(n),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(n){return Ai.makeRotationFromQuaternion(n),this.applyMatrix4(Ai),this}rotateX(n){return Ai.makeRotationX(n),this.applyMatrix4(Ai),this}rotateY(n){return Ai.makeRotationY(n),this.applyMatrix4(Ai),this}rotateZ(n){return Ai.makeRotationZ(n),this.applyMatrix4(Ai),this}translate(n,a,s){return Ai.makeTranslation(n,a,s),this.applyMatrix4(Ai),this}scale(n,a,s){return Ai.makeScale(n,a,s),this.applyMatrix4(Ai),this}lookAt(n){return xd.lookAt(n),xd.updateMatrix(),this.applyMatrix4(xd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(n){const a=[];for(let s=0,u=n.length;s<u;s++){const f=n[s];a.push(f.x,f.y,f.z||0)}return this.setAttribute("position",new pi(a,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vl);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new st(-1/0,-1/0,-1/0),new st(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let s=0,u=a.length;s<u;s++){const f=a[s];hi.setFromBufferAttribute(f),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zd);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new st,1/0);return}if(n){const s=this.boundingSphere.center;if(hi.setFromBufferAttribute(n),a)for(let f=0,d=a.length;f<d;f++){const h=a[f];ol.setFromBufferAttribute(h),this.morphTargetsRelative?(Mn.addVectors(hi.min,ol.min),hi.expandByPoint(Mn),Mn.addVectors(hi.max,ol.max),hi.expandByPoint(Mn)):(hi.expandByPoint(ol.min),hi.expandByPoint(ol.max))}hi.getCenter(s);let u=0;for(let f=0,d=n.count;f<d;f++)Mn.fromBufferAttribute(n,f),u=Math.max(u,s.distanceToSquared(Mn));if(a)for(let f=0,d=a.length;f<d;f++){const h=a[f],p=this.morphTargetsRelative;for(let _=0,v=h.count;_<v;_++)Mn.fromBufferAttribute(h,_),p&&(js.fromBufferAttribute(n,_),Mn.add(js)),u=Math.max(u,s.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=n.array,u=a.position.array,f=a.normal.array,d=a.uv.array,h=u.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ia(new Float32Array(4*h),4));const p=this.getAttribute("tangent").array,_=[],v=[];for(let N=0;N<h;N++)_[N]=new st,v[N]=new st;const m=new st,x=new st,E=new st,A=new Ie,T=new Ie,y=new Ie,S=new st,z=new st;function w(N,ot,lt){m.fromArray(u,N*3),x.fromArray(u,ot*3),E.fromArray(u,lt*3),A.fromArray(d,N*2),T.fromArray(d,ot*2),y.fromArray(d,lt*2),x.sub(m),E.sub(m),T.sub(A),y.sub(A);const _t=1/(T.x*y.y-y.x*T.y);isFinite(_t)&&(S.copy(x).multiplyScalar(y.y).addScaledVector(E,-T.y).multiplyScalar(_t),z.copy(E).multiplyScalar(T.x).addScaledVector(x,-y.x).multiplyScalar(_t),_[N].add(S),_[ot].add(S),_[lt].add(S),v[N].add(z),v[ot].add(z),v[lt].add(z))}let U=this.groups;U.length===0&&(U=[{start:0,count:s.length}]);for(let N=0,ot=U.length;N<ot;++N){const lt=U[N],_t=lt.start,H=lt.count;for(let K=_t,F=_t+H;K<F;K+=3)w(s[K+0],s[K+1],s[K+2])}const q=new st,B=new st,O=new st,at=new st;function R(N){O.fromArray(f,N*3),at.copy(O);const ot=_[N];q.copy(ot),q.sub(O.multiplyScalar(O.dot(ot))).normalize(),B.crossVectors(at,ot);const _t=B.dot(v[N])<0?-1:1;p[N*4]=q.x,p[N*4+1]=q.y,p[N*4+2]=q.z,p[N*4+3]=_t}for(let N=0,ot=U.length;N<ot;++N){const lt=U[N],_t=lt.start,H=lt.count;for(let K=_t,F=_t+H;K<F;K+=3)R(s[K+0]),R(s[K+1]),R(s[K+2])}}computeVertexNormals(){const n=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ia(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let x=0,E=s.count;x<E;x++)s.setXYZ(x,0,0,0);const u=new st,f=new st,d=new st,h=new st,p=new st,_=new st,v=new st,m=new st;if(n)for(let x=0,E=n.count;x<E;x+=3){const A=n.getX(x+0),T=n.getX(x+1),y=n.getX(x+2);u.fromBufferAttribute(a,A),f.fromBufferAttribute(a,T),d.fromBufferAttribute(a,y),v.subVectors(d,f),m.subVectors(u,f),v.cross(m),h.fromBufferAttribute(s,A),p.fromBufferAttribute(s,T),_.fromBufferAttribute(s,y),h.add(v),p.add(v),_.add(v),s.setXYZ(A,h.x,h.y,h.z),s.setXYZ(T,p.x,p.y,p.z),s.setXYZ(y,_.x,_.y,_.z)}else for(let x=0,E=a.count;x<E;x+=3)u.fromBufferAttribute(a,x+0),f.fromBufferAttribute(a,x+1),d.fromBufferAttribute(a,x+2),v.subVectors(d,f),m.subVectors(u,f),v.cross(m),s.setXYZ(x+0,v.x,v.y,v.z),s.setXYZ(x+1,v.x,v.y,v.z),s.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const n=this.attributes.normal;for(let a=0,s=n.count;a<s;a++)Mn.fromBufferAttribute(n,a),Mn.normalize(),n.setXYZ(a,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function n(h,p){const _=h.array,v=h.itemSize,m=h.normalized,x=new _.constructor(p.length*v);let E=0,A=0;for(let T=0,y=p.length;T<y;T++){h.isInterleavedBufferAttribute?E=p[T]*h.data.stride+h.offset:E=p[T]*v;for(let S=0;S<v;S++)x[A++]=_[E++]}return new ia(x,v,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new Da,s=this.index.array,u=this.attributes;for(const h in u){const p=u[h],_=n(p,s);a.setAttribute(h,_)}const f=this.morphAttributes;for(const h in f){const p=[],_=f[h];for(let v=0,m=_.length;v<m;v++){const x=_[v],E=n(x,s);p.push(E)}a.morphAttributes[h]=p}a.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const _=d[h];a.addGroup(_.start,_.count,_.materialIndex)}return a}toJSON(){const n={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),Object.keys(this.userData).length>0&&(n.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const _ in p)p[_]!==void 0&&(n[_]=p[_]);return n}n.data={attributes:{}};const a=this.index;a!==null&&(n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const p in s){const _=s[p];n.data.attributes[p]=_.toJSON(n.data)}const u={};let f=!1;for(const p in this.morphAttributes){const _=this.morphAttributes[p],v=[];for(let m=0,x=_.length;m<x;m++){const E=_[m];v.push(E.toJSON(n.data))}v.length>0&&(u[p]=v,f=!0)}f&&(n.data.morphAttributes=u,n.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(n.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(n.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=n.name;const s=n.index;s!==null&&this.setIndex(s.clone(a));const u=n.attributes;for(const _ in u){const v=u[_];this.setAttribute(_,v.clone(a))}const f=n.morphAttributes;for(const _ in f){const v=[],m=f[_];for(let x=0,E=m.length;x<E;x++)v.push(m[x].clone(a));this.morphAttributes[_]=v}this.morphTargetsRelative=n.morphTargetsRelative;const d=n.groups;for(let _=0,v=d.length;_<v;_++){const m=d[_];this.addGroup(m.start,m.count,m.materialIndex)}const h=n.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=n.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const c0=new Nn,Br=new sS,Qu=new Zd,f0=new st,Zs=new st,Ks=new st,Qs=new st,yd=new st,Ju=new st,$u=new Ie,tc=new Ie,ec=new Ie,h0=new st,d0=new st,p0=new st,nc=new st,ic=new st;class Dn extends Yn{constructor(n=new Da,a=new Hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),n.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=n.morphTargetInfluences.slice()),n.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary)),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=u.length;f<d;f++){const h=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(n,a){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;a.fromBufferAttribute(u,n);const h=this.morphTargetInfluences;if(f&&h){Ju.set(0,0,0);for(let p=0,_=f.length;p<_;p++){const v=h[p],m=f[p];v!==0&&(yd.fromBufferAttribute(m,n),d?Ju.addScaledVector(yd,v):Ju.addScaledVector(yd.sub(a),v))}a.add(Ju)}return a}raycast(n,a){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Qu.copy(s.boundingSphere),Qu.applyMatrix4(f),Br.copy(n.ray).recast(n.near),!(Qu.containsPoint(Br.origin)===!1&&(Br.intersectSphere(Qu,f0)===null||Br.origin.distanceToSquared(f0)>(n.far-n.near)**2))&&(c0.copy(f).invert(),Br.copy(n.ray).applyMatrix4(c0),!(s.boundingBox!==null&&Br.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(n,a,Br)))}_computeIntersections(n,a,s){let u;const f=this.geometry,d=this.material,h=f.index,p=f.attributes.position,_=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,x=f.groups,E=f.drawRange;if(h!==null)if(Array.isArray(d))for(let A=0,T=x.length;A<T;A++){const y=x[A],S=d[y.materialIndex],z=Math.max(y.start,E.start),w=Math.min(h.count,Math.min(y.start+y.count,E.start+E.count));for(let U=z,q=w;U<q;U+=3){const B=h.getX(U),O=h.getX(U+1),at=h.getX(U+2);u=ac(this,S,n,s,_,v,m,B,O,at),u&&(u.faceIndex=Math.floor(U/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const A=Math.max(0,E.start),T=Math.min(h.count,E.start+E.count);for(let y=A,S=T;y<S;y+=3){const z=h.getX(y),w=h.getX(y+1),U=h.getX(y+2);u=ac(this,d,n,s,_,v,m,z,w,U),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}else if(p!==void 0)if(Array.isArray(d))for(let A=0,T=x.length;A<T;A++){const y=x[A],S=d[y.materialIndex],z=Math.max(y.start,E.start),w=Math.min(p.count,Math.min(y.start+y.count,E.start+E.count));for(let U=z,q=w;U<q;U+=3){const B=U,O=U+1,at=U+2;u=ac(this,S,n,s,_,v,m,B,O,at),u&&(u.faceIndex=Math.floor(U/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const A=Math.max(0,E.start),T=Math.min(p.count,E.start+E.count);for(let y=A,S=T;y<S;y+=3){const z=y,w=y+1,U=y+2;u=ac(this,d,n,s,_,v,m,z,w,U),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}}}function UM(o,n,a,s,u,f,d,h){let p;if(n.side===In?p=s.intersectTriangle(d,f,u,!0,h):p=s.intersectTriangle(u,f,d,n.side===Ca,h),p===null)return null;ic.copy(h),ic.applyMatrix4(o.matrixWorld);const _=a.ray.origin.distanceTo(ic);return _<a.near||_>a.far?null:{distance:_,point:ic.clone(),object:o}}function ac(o,n,a,s,u,f,d,h,p,_){o.getVertexPosition(h,Zs),o.getVertexPosition(p,Ks),o.getVertexPosition(_,Qs);const v=UM(o,n,a,s,Zs,Ks,Qs,nc);if(v){u&&($u.fromBufferAttribute(u,h),tc.fromBufferAttribute(u,p),ec.fromBufferAttribute(u,_),v.uv=Fi.getInterpolation(nc,Zs,Ks,Qs,$u,tc,ec,new Ie)),f&&($u.fromBufferAttribute(f,h),tc.fromBufferAttribute(f,p),ec.fromBufferAttribute(f,_),v.uv1=Fi.getInterpolation(nc,Zs,Ks,Qs,$u,tc,ec,new Ie),v.uv2=v.uv1),d&&(h0.fromBufferAttribute(d,h),d0.fromBufferAttribute(d,p),p0.fromBufferAttribute(d,_),v.normal=Fi.getInterpolation(nc,Zs,Ks,Qs,h0,d0,p0,new st),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const m={a:h,b:p,c:_,normal:new st,materialIndex:0};Fi.getNormal(Zs,Ks,Qs,m.normal),v.face=m}return v}class co extends Da{constructor(n=1,a=1,s=1,u=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:n,height:a,depth:s,widthSegments:u,heightSegments:f,depthSegments:d};const h=this;u=Math.floor(u),f=Math.floor(f),d=Math.floor(d);const p=[],_=[],v=[],m=[];let x=0,E=0;A("z","y","x",-1,-1,s,a,n,d,f,0),A("z","y","x",1,-1,s,a,-n,d,f,1),A("x","z","y",1,1,n,s,a,u,d,2),A("x","z","y",1,-1,n,s,-a,u,d,3),A("x","y","z",1,-1,n,a,s,u,f,4),A("x","y","z",-1,-1,n,a,-s,u,f,5),this.setIndex(p),this.setAttribute("position",new pi(_,3)),this.setAttribute("normal",new pi(v,3)),this.setAttribute("uv",new pi(m,2));function A(T,y,S,z,w,U,q,B,O,at,R){const N=U/O,ot=q/at,lt=U/2,_t=q/2,H=B/2,K=O+1,F=at+1;let it=0,tt=0;const ft=new st;for(let ht=0;ht<F;ht++){const Mt=ht*ot-_t;for(let bt=0;bt<K;bt++){const ct=bt*N-lt;ft[T]=ct*z,ft[y]=Mt*w,ft[S]=H,_.push(ft.x,ft.y,ft.z),ft[T]=0,ft[y]=0,ft[S]=B>0?1:-1,v.push(ft.x,ft.y,ft.z),m.push(bt/O),m.push(1-ht/at),it+=1}}for(let ht=0;ht<at;ht++)for(let Mt=0;Mt<O;Mt++){const bt=x+Mt+K*ht,ct=x+Mt+K*(ht+1),D=x+(Mt+1)+K*(ht+1),Q=x+(Mt+1)+K*ht;p.push(bt,ct,Q),p.push(ct,D,Q),tt+=6}h.addGroup(E,tt,R),E+=tt,x+=it}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new co(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}function lo(o){const n={};for(const a in o){n[a]={};for(const s in o[a]){const u=o[a][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[a][s]=null):n[a][s]=u.clone():Array.isArray(u)?n[a][s]=u.slice():n[a][s]=u}}return n}function Wn(o){const n={};for(let a=0;a<o.length;a++){const s=lo(o[a]);for(const u in s)n[u]=s[u]}return n}function OM(o){const n=[];for(let a=0;a<o.length;a++)n.push(o[a].clone());return n}function cS(o){return o.getRenderTarget()===null?o.outputColorSpace:Ye.workingColorSpace}const PM={clone:lo,merge:Wn};var zM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,BM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zr extends Sc{constructor(n){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zM,this.fragmentShader=BM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0&&this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=lo(n.uniforms),this.uniformsGroups=OM(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this}toJSON(n){const a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const d=this.uniforms[u].value;d&&d.isTexture?a.uniforms[u]={type:"t",value:d.toJSON(n).uuid}:d&&d.isColor?a.uniforms[u]={type:"c",value:d.getHex()}:d&&d.isVector2?a.uniforms[u]={type:"v2",value:d.toArray()}:d&&d.isVector3?a.uniforms[u]={type:"v3",value:d.toArray()}:d&&d.isVector4?a.uniforms[u]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?a.uniforms[u]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?a.uniforms[u]={type:"m4",value:d.toArray()}:a.uniforms[u]={value:d}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class fS extends Yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nn,this.projectionMatrix=new Nn,this.projectionMatrixInverse=new Nn,this.coordinateSystem=Aa}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){super.updateMatrixWorld(n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(n,a){super.updateWorldMatrix(n,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Ci extends fS{constructor(n=50,a=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){const a=.5*this.getFilmHeight()/n;this.fov=Gd*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const n=Math.tan(ad*.5*this.fov);return .5*this.getFilmHeight()/n}getEffectiveFOV(){return Gd*2*Math.atan(Math.tan(ad*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(n,a,s,u,f,d){this.aspect=n/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=this.near;let a=n*Math.tan(ad*.5*this.fov)/this.zoom,s=2*a,u=this.aspect*s,f=-.5*u;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,_=d.fullHeight;f+=d.offsetX*u/p,a-=d.offsetY*s/_,u*=d.width/p,s*=d.height/_}const h=this.filmOffset;h!==0&&(f+=n*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-s,n,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const Js=-90,$s=1;class IM extends Yn{constructor(n,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Ci(Js,$s,n,a);u.layers=this.layers,this.add(u);const f=new Ci(Js,$s,n,a);f.layers=this.layers,this.add(f);const d=new Ci(Js,$s,n,a);d.layers=this.layers,this.add(d);const h=new Ci(Js,$s,n,a);h.layers=this.layers,this.add(h);const p=new Ci(Js,$s,n,a);p.layers=this.layers,this.add(p);const _=new Ci(Js,$s,n,a);_.layers=this.layers,this.add(_)}updateCoordinateSystem(){const n=this.coordinateSystem,a=this.children.concat(),[s,u,f,d,h,p]=a;for(const _ of a)this.remove(_);if(n===Aa)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(n===dc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(const _ of a)this.add(_),_.updateMatrixWorld()}update(n,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==n.coordinateSystem&&(this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,p,_,v]=this.children,m=n.getRenderTarget(),x=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),A=n.xr.enabled;n.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,n.setRenderTarget(s,0,u),n.render(a,f),n.setRenderTarget(s,1,u),n.render(a,d),n.setRenderTarget(s,2,u),n.render(a,h),n.setRenderTarget(s,3,u),n.render(a,p),n.setRenderTarget(s,4,u),n.render(a,_),s.texture.generateMipmaps=T,n.setRenderTarget(s,5,u),n.render(a,v),n.setRenderTarget(m,x,E),n.xr.enabled=A,s.texture.needsPMREMUpdate=!0}}class hS extends kn{constructor(n,a,s,u,f,d,h,p,_,v){n=n!==void 0?n:[],a=a!==void 0?a:ro,super(n,a,s,u,f,d,h,p,_,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class HM extends jr{constructor(n=1,a={}){super(n,n,a),this.isWebGLCubeRenderTarget=!0;const s={width:n,height:n,depth:1},u=[s,s,s,s,s,s];a.encoding!==void 0&&(cl("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),a.colorSpace=a.encoding===kr?an:wi),this.texture=new hS(u,a.mapping,a.wrapS,a.wrapT,a.magFilter,a.minFilter,a.format,a.type,a.anisotropy,a.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=a.generateMipmaps!==void 0?a.generateMipmaps:!1,this.texture.minFilter=a.minFilter!==void 0?a.minFilter:Ri}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new co(5,5,5),f=new Zr({name:"CubemapFromEquirect",uniforms:lo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:In,blending:fr});f.uniforms.tEquirect.value=a;const d=new Dn(u,f),h=a.minFilter;return a.minFilter===fl&&(a.minFilter=Ri),new IM(1,10,this).update(n,d),a.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(n,a,s,u){const f=n.getRenderTarget();for(let d=0;d<6;d++)n.setRenderTarget(this,d),n.clear(a,s,u);n.setRenderTarget(f)}}const Ed=new st,FM=new st,GM=new Me;class Hr{constructor(n=new st(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,s,u){return this.normal.set(n,a,s),this.constant=u,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,s){const u=Ed.subVectors(s,a).cross(FM.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){const n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a){const s=n.delta(Ed),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):null;const f=-(n.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:a.copy(n.start).addScaledVector(s,f)}intersectsLine(n){const a=this.distanceToPoint(n.start),s=this.distanceToPoint(n.end);return a<0&&s>0||s<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){const s=a||GM.getNormalMatrix(n),u=this.coplanarPoint(Ed).applyMatrix4(n),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ir=new Zd,rc=new st;class dS{constructor(n=new Hr,a=new Hr,s=new Hr,u=new Hr,f=new Hr,d=new Hr){this.planes=[n,a,s,u,f,d]}set(n,a,s,u,f,d){const h=this.planes;return h[0].copy(n),h[1].copy(a),h[2].copy(s),h[3].copy(u),h[4].copy(f),h[5].copy(d),this}copy(n){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(n.planes[s]);return this}setFromProjectionMatrix(n,a=Aa){const s=this.planes,u=n.elements,f=u[0],d=u[1],h=u[2],p=u[3],_=u[4],v=u[5],m=u[6],x=u[7],E=u[8],A=u[9],T=u[10],y=u[11],S=u[12],z=u[13],w=u[14],U=u[15];if(s[0].setComponents(p-f,x-_,y-E,U-S).normalize(),s[1].setComponents(p+f,x+_,y+E,U+S).normalize(),s[2].setComponents(p+d,x+v,y+A,U+z).normalize(),s[3].setComponents(p-d,x-v,y-A,U-z).normalize(),s[4].setComponents(p-h,x-m,y-T,U-w).normalize(),a===Aa)s[5].setComponents(p+h,x+m,y+T,U+w).normalize();else if(a===dc)s[5].setComponents(h,m,T,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0)n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere).applyMatrix4(n.matrixWorld);else{const a=n.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Ir.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere(Ir)}intersectsSprite(n){return Ir.center.set(0,0,0),Ir.radius=.7071067811865476,Ir.applyMatrix4(n.matrixWorld),this.intersectsSphere(Ir)}intersectsSphere(n){const a=this.planes,s=n.center,u=-n.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(n){const a=this.planes;for(let s=0;s<6;s++){const u=a[s];if(rc.x=u.normal.x>0?n.max.x:n.min.x,rc.y=u.normal.y>0?n.max.y:n.min.y,rc.z=u.normal.z>0?n.max.z:n.min.z,u.distanceToPoint(rc)<0)return!1}return!0}containsPoint(n){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function pS(){let o=null,n=!1,a=null,s=null;function u(f,d){a(f,d),s=o.requestAnimationFrame(u)}return{start:function(){n!==!0&&a!==null&&(s=o.requestAnimationFrame(u),n=!0)},stop:function(){o.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function VM(o,n){const a=n.isWebGL2,s=new WeakMap;function u(_,v){const m=_.array,x=_.usage,E=m.byteLength,A=o.createBuffer();o.bindBuffer(v,A),o.bufferData(v,m,x),_.onUploadCallback();let T;if(m instanceof Float32Array)T=o.FLOAT;else if(m instanceof Uint16Array)if(_.isFloat16BufferAttribute)if(a)T=o.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else T=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)T=o.SHORT;else if(m instanceof Uint32Array)T=o.UNSIGNED_INT;else if(m instanceof Int32Array)T=o.INT;else if(m instanceof Int8Array)T=o.BYTE;else if(m instanceof Uint8Array)T=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)T=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:A,type:T,bytesPerElement:m.BYTES_PER_ELEMENT,version:_.version,size:E}}function f(_,v,m){const x=v.array,E=v._updateRange,A=v.updateRanges;if(o.bindBuffer(m,_),E.count===-1&&A.length===0&&o.bufferSubData(m,0,x),A.length!==0){for(let T=0,y=A.length;T<y;T++){const S=A[T];a?o.bufferSubData(m,S.start*x.BYTES_PER_ELEMENT,x,S.start,S.count):o.bufferSubData(m,S.start*x.BYTES_PER_ELEMENT,x.subarray(S.start,S.start+S.count))}v.clearUpdateRanges()}E.count!==-1&&(a?o.bufferSubData(m,E.offset*x.BYTES_PER_ELEMENT,x,E.offset,E.count):o.bufferSubData(m,E.offset*x.BYTES_PER_ELEMENT,x.subarray(E.offset,E.offset+E.count)),E.count=-1),v.onUploadCallback()}function d(_){return _.isInterleavedBufferAttribute&&(_=_.data),s.get(_)}function h(_){_.isInterleavedBufferAttribute&&(_=_.data);const v=s.get(_);v&&(o.deleteBuffer(v.buffer),s.delete(_))}function p(_,v){if(_.isGLBufferAttribute){const x=s.get(_);(!x||x.version<_.version)&&s.set(_,{buffer:_.buffer,type:_.type,bytesPerElement:_.elementSize,version:_.version});return}_.isInterleavedBufferAttribute&&(_=_.data);const m=s.get(_);if(m===void 0)s.set(_,u(_,v));else if(m.version<_.version){if(m.size!==_.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");f(m.buffer,_,v),m.version=_.version}}return{get:d,remove:h,update:p}}class Yr extends Da{constructor(n=1,a=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:s,heightSegments:u};const f=n/2,d=a/2,h=Math.floor(s),p=Math.floor(u),_=h+1,v=p+1,m=n/h,x=a/p,E=[],A=[],T=[],y=[];for(let S=0;S<v;S++){const z=S*x-d;for(let w=0;w<_;w++){const U=w*m-f;A.push(U,-z,0),T.push(0,0,1),y.push(w/h),y.push(1-S/p)}}for(let S=0;S<p;S++)for(let z=0;z<h;z++){const w=z+_*S,U=z+_*(S+1),q=z+1+_*(S+1),B=z+1+_*S;E.push(w,U,B),E.push(U,q,B)}this.setIndex(E),this.setAttribute("position",new pi(A,3)),this.setAttribute("normal",new pi(T,3)),this.setAttribute("uv",new pi(y,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Yr(n.width,n.height,n.widthSegments,n.heightSegments)}}var XM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,WM=`#ifdef USE_ALPHAHASH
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
#endif`,qM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,YM=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,jM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ZM=`#ifdef USE_AOMAP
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
#endif`,KM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,QM=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,JM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,$M=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nT=`#ifdef USE_IRIDESCENCE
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
#endif`,iT=`#ifdef USE_BUMPMAP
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
#endif`,aT=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,rT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,oT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,uT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,fT=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,hT=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,dT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pT=`vec3 transformedNormal = objectNormal;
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
#endif`,mT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_T=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ST="gl_FragColor = linearToOutputTexel( gl_FragColor );",xT=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,yT=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,ET=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,MT=`#ifdef USE_ENVMAP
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
#endif`,TT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bT=`#ifdef USE_ENVMAP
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
#endif`,AT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,RT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,CT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,DT=`#ifdef USE_GRADIENTMAP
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
}`,LT=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,NT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,UT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,OT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,PT=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,zT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,BT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,IT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,HT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,FT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,GT=`PhysicalMaterial material;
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
#endif`,VT=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,XT=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,WT=`#if defined( RE_IndirectDiffuse )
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
#endif`,qT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kT=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,YT=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jT=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,ZT=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,KT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,QT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,JT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$T=`#if defined( USE_POINTS_UV )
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
#endif`,tb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nb=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ib=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,ab=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,rb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,sb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ob=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ub=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fb=`#ifdef USE_NORMALMAP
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
#endif`,hb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,db=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_b=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,vb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Eb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,bb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ab=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Cb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wb=`#ifdef USE_SKINNING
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
#endif`,Db=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lb=`#ifdef USE_SKINNING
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
#endif`,Nb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ub=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ob=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pb=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,zb=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bb=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xb=`uniform sampler2D t2D;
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
}`,Wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jb=`#include <common>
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
}`,Zb=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,Kb=`#define DISTANCE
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
}`,Qb=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$b=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,e1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,n1=`#include <common>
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
}`,i1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,a1=`#define LAMBERT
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
}`,r1=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,s1=`#define MATCAP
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
}`,o1=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,l1=`#define NORMAL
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
}`,u1=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,c1=`#define PHONG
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
}`,f1=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,h1=`#define STANDARD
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
}`,d1=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,p1=`#define TOON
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
}`,m1=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,g1=`uniform float size;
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
}`,_1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,v1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,S1=`uniform vec3 color;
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
}`,x1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,y1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,_e={alphahash_fragment:XM,alphahash_pars_fragment:WM,alphamap_fragment:qM,alphamap_pars_fragment:kM,alphatest_fragment:YM,alphatest_pars_fragment:jM,aomap_fragment:ZM,aomap_pars_fragment:KM,batching_pars_vertex:QM,batching_vertex:JM,begin_vertex:$M,beginnormal_vertex:tT,bsdfs:eT,iridescence_fragment:nT,bumpmap_pars_fragment:iT,clipping_planes_fragment:aT,clipping_planes_pars_fragment:rT,clipping_planes_pars_vertex:sT,clipping_planes_vertex:oT,color_fragment:lT,color_pars_fragment:uT,color_pars_vertex:cT,color_vertex:fT,common:hT,cube_uv_reflection_fragment:dT,defaultnormal_vertex:pT,displacementmap_pars_vertex:mT,displacementmap_vertex:gT,emissivemap_fragment:_T,emissivemap_pars_fragment:vT,colorspace_fragment:ST,colorspace_pars_fragment:xT,envmap_fragment:yT,envmap_common_pars_fragment:ET,envmap_pars_fragment:MT,envmap_pars_vertex:TT,envmap_physical_pars_fragment:zT,envmap_vertex:bT,fog_vertex:AT,fog_pars_vertex:RT,fog_fragment:CT,fog_pars_fragment:wT,gradientmap_pars_fragment:DT,lightmap_fragment:LT,lightmap_pars_fragment:NT,lights_lambert_fragment:UT,lights_lambert_pars_fragment:OT,lights_pars_begin:PT,lights_toon_fragment:BT,lights_toon_pars_fragment:IT,lights_phong_fragment:HT,lights_phong_pars_fragment:FT,lights_physical_fragment:GT,lights_physical_pars_fragment:VT,lights_fragment_begin:XT,lights_fragment_maps:WT,lights_fragment_end:qT,logdepthbuf_fragment:kT,logdepthbuf_pars_fragment:YT,logdepthbuf_pars_vertex:jT,logdepthbuf_vertex:ZT,map_fragment:KT,map_pars_fragment:QT,map_particle_fragment:JT,map_particle_pars_fragment:$T,metalnessmap_fragment:tb,metalnessmap_pars_fragment:eb,morphcolor_vertex:nb,morphnormal_vertex:ib,morphtarget_pars_vertex:ab,morphtarget_vertex:rb,normal_fragment_begin:sb,normal_fragment_maps:ob,normal_pars_fragment:lb,normal_pars_vertex:ub,normal_vertex:cb,normalmap_pars_fragment:fb,clearcoat_normal_fragment_begin:hb,clearcoat_normal_fragment_maps:db,clearcoat_pars_fragment:pb,iridescence_pars_fragment:mb,opaque_fragment:gb,packing:_b,premultiplied_alpha_fragment:vb,project_vertex:Sb,dithering_fragment:xb,dithering_pars_fragment:yb,roughnessmap_fragment:Eb,roughnessmap_pars_fragment:Mb,shadowmap_pars_fragment:Tb,shadowmap_pars_vertex:bb,shadowmap_vertex:Ab,shadowmask_pars_fragment:Rb,skinbase_vertex:Cb,skinning_pars_vertex:wb,skinning_vertex:Db,skinnormal_vertex:Lb,specularmap_fragment:Nb,specularmap_pars_fragment:Ub,tonemapping_fragment:Ob,tonemapping_pars_fragment:Pb,transmission_fragment:zb,transmission_pars_fragment:Bb,uv_pars_fragment:Ib,uv_pars_vertex:Hb,uv_vertex:Fb,worldpos_vertex:Gb,background_vert:Vb,background_frag:Xb,backgroundCube_vert:Wb,backgroundCube_frag:qb,cube_vert:kb,cube_frag:Yb,depth_vert:jb,depth_frag:Zb,distanceRGBA_vert:Kb,distanceRGBA_frag:Qb,equirect_vert:Jb,equirect_frag:$b,linedashed_vert:t1,linedashed_frag:e1,meshbasic_vert:n1,meshbasic_frag:i1,meshlambert_vert:a1,meshlambert_frag:r1,meshmatcap_vert:s1,meshmatcap_frag:o1,meshnormal_vert:l1,meshnormal_frag:u1,meshphong_vert:c1,meshphong_frag:f1,meshphysical_vert:h1,meshphysical_frag:d1,meshtoon_vert:p1,meshtoon_frag:m1,points_vert:g1,points_frag:_1,shadow_vert:v1,shadow_frag:S1,sprite_vert:x1,sprite_frag:y1},Ut={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},na={basic:{uniforms:Wn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Wn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Oe(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Wn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Wn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Wn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Oe(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Wn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Wn([Ut.points,Ut.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Wn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Wn([Ut.common,Ut.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Wn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Wn([Ut.sprite,Ut.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Wn([Ut.common,Ut.displacementmap,{referencePosition:{value:new st},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Wn([Ut.lights,Ut.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};na.physical={uniforms:Wn([na.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const sc={r:0,b:0,g:0};function E1(o,n,a,s,u,f,d){const h=new Oe(0);let p=f===!0?0:1,_,v,m=null,x=0,E=null;function A(y,S){let z=!1,w=S.isScene===!0?S.background:null;w&&w.isTexture&&(w=(S.backgroundBlurriness>0?a:n).get(w)),w===null?T(h,p):w&&w.isColor&&(T(w,1),z=!0);const U=o.xr.getEnvironmentBlendMode();U==="additive"?s.buffers.color.setClear(0,0,0,1,d):U==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||z)&&o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil),w&&(w.isCubeTexture||w.mapping===gc)?(v===void 0&&(v=new Dn(new co(1,1,1),new Zr({name:"BackgroundCubeMaterial",uniforms:lo(na.backgroundCube.uniforms),vertexShader:na.backgroundCube.vertexShader,fragmentShader:na.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(q,B,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(v)),v.material.uniforms.envMap.value=w,v.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,v.material.toneMapped=Ye.getTransfer(w.colorSpace)!==en,(m!==w||x!==w.version||E!==o.toneMapping)&&(v.material.needsUpdate=!0,m=w,x=w.version,E=o.toneMapping),v.layers.enableAll(),y.unshift(v,v.geometry,v.material,0,0,null)):w&&w.isTexture&&(_===void 0&&(_=new Dn(new Yr(2,2),new Zr({name:"BackgroundMaterial",uniforms:lo(na.background.uniforms),vertexShader:na.background.vertexShader,fragmentShader:na.background.fragmentShader,side:Ca,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),Object.defineProperty(_.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(_)),_.material.uniforms.t2D.value=w,_.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,_.material.toneMapped=Ye.getTransfer(w.colorSpace)!==en,w.matrixAutoUpdate===!0&&w.updateMatrix(),_.material.uniforms.uvTransform.value.copy(w.matrix),(m!==w||x!==w.version||E!==o.toneMapping)&&(_.material.needsUpdate=!0,m=w,x=w.version,E=o.toneMapping),_.layers.enableAll(),y.unshift(_,_.geometry,_.material,0,0,null))}function T(y,S){y.getRGB(sc,cS(o)),s.buffers.color.setClear(sc.r,sc.g,sc.b,S,d)}return{getClearColor:function(){return h},setClearColor:function(y,S=1){h.set(y),p=S,T(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(y){p=y,T(h,p)},render:A}}function M1(o,n,a,s){const u=o.getParameter(o.MAX_VERTEX_ATTRIBS),f=s.isWebGL2?null:n.get("OES_vertex_array_object"),d=s.isWebGL2||f!==null,h={},p=y(null);let _=p,v=!1;function m(H,K,F,it,tt){let ft=!1;if(d){const ht=T(it,F,K);_!==ht&&(_=ht,E(_.object)),ft=S(H,it,F,tt),ft&&z(H,it,F,tt)}else{const ht=K.wireframe===!0;(_.geometry!==it.id||_.program!==F.id||_.wireframe!==ht)&&(_.geometry=it.id,_.program=F.id,_.wireframe=ht,ft=!0)}tt!==null&&a.update(tt,o.ELEMENT_ARRAY_BUFFER),(ft||v)&&(v=!1,at(H,K,F,it),tt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,a.get(tt).buffer))}function x(){return s.isWebGL2?o.createVertexArray():f.createVertexArrayOES()}function E(H){return s.isWebGL2?o.bindVertexArray(H):f.bindVertexArrayOES(H)}function A(H){return s.isWebGL2?o.deleteVertexArray(H):f.deleteVertexArrayOES(H)}function T(H,K,F){const it=F.wireframe===!0;let tt=h[H.id];tt===void 0&&(tt={},h[H.id]=tt);let ft=tt[K.id];ft===void 0&&(ft={},tt[K.id]=ft);let ht=ft[it];return ht===void 0&&(ht=y(x()),ft[it]=ht),ht}function y(H){const K=[],F=[],it=[];for(let tt=0;tt<u;tt++)K[tt]=0,F[tt]=0,it[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:F,attributeDivisors:it,object:H,attributes:{},index:null}}function S(H,K,F,it){const tt=_.attributes,ft=K.attributes;let ht=0;const Mt=F.getAttributes();for(const bt in Mt)if(Mt[bt].location>=0){const D=tt[bt];let Q=ft[bt];if(Q===void 0&&(bt==="instanceMatrix"&&H.instanceMatrix&&(Q=H.instanceMatrix),bt==="instanceColor"&&H.instanceColor&&(Q=H.instanceColor)),D===void 0||D.attribute!==Q||Q&&D.data!==Q.data)return!0;ht++}return _.attributesNum!==ht||_.index!==it}function z(H,K,F,it){const tt={},ft=K.attributes;let ht=0;const Mt=F.getAttributes();for(const bt in Mt)if(Mt[bt].location>=0){let D=ft[bt];D===void 0&&(bt==="instanceMatrix"&&H.instanceMatrix&&(D=H.instanceMatrix),bt==="instanceColor"&&H.instanceColor&&(D=H.instanceColor));const Q={};Q.attribute=D,D&&D.data&&(Q.data=D.data),tt[bt]=Q,ht++}_.attributes=tt,_.attributesNum=ht,_.index=it}function w(){const H=_.newAttributes;for(let K=0,F=H.length;K<F;K++)H[K]=0}function U(H){q(H,0)}function q(H,K){const F=_.newAttributes,it=_.enabledAttributes,tt=_.attributeDivisors;F[H]=1,it[H]===0&&(o.enableVertexAttribArray(H),it[H]=1),tt[H]!==K&&((s.isWebGL2?o:n.get("ANGLE_instanced_arrays"))[s.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](H,K),tt[H]=K)}function B(){const H=_.newAttributes,K=_.enabledAttributes;for(let F=0,it=K.length;F<it;F++)K[F]!==H[F]&&(o.disableVertexAttribArray(F),K[F]=0)}function O(H,K,F,it,tt,ft,ht){ht===!0?o.vertexAttribIPointer(H,K,F,tt,ft):o.vertexAttribPointer(H,K,F,it,tt,ft)}function at(H,K,F,it){if(s.isWebGL2===!1&&(H.isInstancedMesh||it.isInstancedBufferGeometry)&&n.get("ANGLE_instanced_arrays")===null)return;w();const tt=it.attributes,ft=F.getAttributes(),ht=K.defaultAttributeValues;for(const Mt in ft){const bt=ft[Mt];if(bt.location>=0){let ct=tt[Mt];if(ct===void 0&&(Mt==="instanceMatrix"&&H.instanceMatrix&&(ct=H.instanceMatrix),Mt==="instanceColor"&&H.instanceColor&&(ct=H.instanceColor)),ct!==void 0){const D=ct.normalized,Q=ct.itemSize,St=a.get(ct);if(St===void 0)continue;const vt=St.buffer,Ot=St.type,Pt=St.bytesPerElement,wt=s.isWebGL2===!0&&(Ot===o.INT||Ot===o.UNSIGNED_INT||ct.gpuType===Y0);if(ct.isInterleavedBufferAttribute){const Tt=ct.data,X=Tt.stride,je=ct.offset;if(Tt.isInstancedInterleavedBuffer){for(let Zt=0;Zt<bt.locationSize;Zt++)q(bt.location+Zt,Tt.meshPerAttribute);H.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Zt=0;Zt<bt.locationSize;Zt++)U(bt.location+Zt);o.bindBuffer(o.ARRAY_BUFFER,vt);for(let Zt=0;Zt<bt.locationSize;Zt++)O(bt.location+Zt,Q/bt.locationSize,Ot,D,X*Pt,(je+Q/bt.locationSize*Zt)*Pt,wt)}else{if(ct.isInstancedBufferAttribute){for(let Tt=0;Tt<bt.locationSize;Tt++)q(bt.location+Tt,ct.meshPerAttribute);H.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Tt=0;Tt<bt.locationSize;Tt++)U(bt.location+Tt);o.bindBuffer(o.ARRAY_BUFFER,vt);for(let Tt=0;Tt<bt.locationSize;Tt++)O(bt.location+Tt,Q/bt.locationSize,Ot,D,Q*Pt,Q/bt.locationSize*Tt*Pt,wt)}}else if(ht!==void 0){const D=ht[Mt];if(D!==void 0)switch(D.length){case 2:o.vertexAttrib2fv(bt.location,D);break;case 3:o.vertexAttrib3fv(bt.location,D);break;case 4:o.vertexAttrib4fv(bt.location,D);break;default:o.vertexAttrib1fv(bt.location,D)}}}}B()}function R(){lt();for(const H in h){const K=h[H];for(const F in K){const it=K[F];for(const tt in it)A(it[tt].object),delete it[tt];delete K[F]}delete h[H]}}function N(H){if(h[H.id]===void 0)return;const K=h[H.id];for(const F in K){const it=K[F];for(const tt in it)A(it[tt].object),delete it[tt];delete K[F]}delete h[H.id]}function ot(H){for(const K in h){const F=h[K];if(F[H.id]===void 0)continue;const it=F[H.id];for(const tt in it)A(it[tt].object),delete it[tt];delete F[H.id]}}function lt(){_t(),v=!0,_!==p&&(_=p,E(_.object))}function _t(){p.geometry=null,p.program=null,p.wireframe=!1}return{setup:m,reset:lt,resetDefaultState:_t,dispose:R,releaseStatesOfGeometry:N,releaseStatesOfProgram:ot,initAttributes:w,enableAttribute:U,disableUnusedAttributes:B}}function T1(o,n,a,s){const u=s.isWebGL2;let f;function d(v){f=v}function h(v,m){o.drawArrays(f,v,m),a.update(m,f,1)}function p(v,m,x){if(x===0)return;let E,A;if(u)E=o,A="drawArraysInstanced";else if(E=n.get("ANGLE_instanced_arrays"),A="drawArraysInstancedANGLE",E===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}E[A](f,v,m,x),a.update(m,f,x)}function _(v,m,x){if(x===0)return;const E=n.get("WEBGL_multi_draw");if(E===null)for(let A=0;A<x;A++)this.render(v[A],m[A]);else{E.multiDrawArraysWEBGL(f,v,0,m,0,x);let A=0;for(let T=0;T<x;T++)A+=m[T];a.update(A,f,1)}}this.setMode=d,this.render=h,this.renderInstances=p,this.renderMultiDraw=_}function b1(o,n,a){let s;function u(){if(s!==void 0)return s;if(n.has("EXT_texture_filter_anisotropic")===!0){const O=n.get("EXT_texture_filter_anisotropic");s=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function f(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const d=typeof WebGL2RenderingContext<"u"&&o.constructor.name==="WebGL2RenderingContext";let h=a.precision!==void 0?a.precision:"highp";const p=f(h);p!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);const _=d||n.has("WEBGL_draw_buffers"),v=a.logarithmicDepthBuffer===!0,m=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),x=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_TEXTURE_SIZE),A=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),T=o.getParameter(o.MAX_VERTEX_ATTRIBS),y=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),S=o.getParameter(o.MAX_VARYING_VECTORS),z=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),w=x>0,U=d||n.has("OES_texture_float"),q=w&&U,B=d?o.getParameter(o.MAX_SAMPLES):0;return{isWebGL2:d,drawBuffers:_,getMaxAnisotropy:u,getMaxPrecision:f,precision:h,logarithmicDepthBuffer:v,maxTextures:m,maxVertexTextures:x,maxTextureSize:E,maxCubemapSize:A,maxAttributes:T,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:z,vertexTextures:w,floatFragmentTextures:U,floatVertexTextures:q,maxSamples:B}}function A1(o){const n=this;let a=null,s=0,u=!1,f=!1;const d=new Hr,h=new Me,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){const E=m.length!==0||x||s!==0||u;return u=x,s=m.length,E},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,x){a=v(m,x,0)},this.setState=function(m,x,E){const A=m.clippingPlanes,T=m.clipIntersection,y=m.clipShadows,S=o.get(m);if(!u||A===null||A.length===0||f&&!y)f?v(null):_();else{const z=f?0:s,w=z*4;let U=S.clippingState||null;p.value=U,U=v(A,x,w,E);for(let q=0;q!==w;++q)U[q]=a[q];S.clippingState=U,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=z}};function _(){p.value!==a&&(p.value=a,p.needsUpdate=s>0),n.numPlanes=s,n.numIntersection=0}function v(m,x,E,A){const T=m!==null?m.length:0;let y=null;if(T!==0){if(y=p.value,A!==!0||y===null){const S=E+T*4,z=x.matrixWorldInverse;h.getNormalMatrix(z),(y===null||y.length<S)&&(y=new Float32Array(S));for(let w=0,U=E;w!==T;++w,U+=4)d.copy(m[w]).applyMatrix4(z,h),d.normal.toArray(y,U),y[U+3]=d.constant}p.value=y,p.needsUpdate=!0}return n.numPlanes=T,n.numIntersection=0,y}}function R1(o){let n=new WeakMap;function a(d,h){return h===zd?d.mapping=ro:h===Bd&&(d.mapping=so),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===zd||h===Bd)if(n.has(d)){const p=n.get(d).texture;return a(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const _=new HM(p.height/2);return _.fromEquirectangularTexture(o,d),n.set(d,_),d.addEventListener("dispose",u),a(_.texture,d.mapping)}else return null}}return d}function u(d){const h=d.target;h.removeEventListener("dispose",u);const p=n.get(h);p!==void 0&&(n.delete(h),p.dispose())}function f(){n=new WeakMap}return{get:s,dispose:f}}class C1 extends fS{constructor(n=-1,a=1,s=1,u=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=s,this.bottom=u,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,s,u,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-n,d=s+n,h=u+a,p=u-a;if(this.view!==null&&this.view.enabled){const _=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=_*this.view.offsetX,d=f+_*this.view.width,h-=v*this.view.offsetY,p=h-v*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}const eo=4,m0=[.125,.215,.35,.446,.526,.582],Vr=20,Md=new C1,g0=new Oe;let Td=null,bd=0,Ad=0;const Fr=(1+Math.sqrt(5))/2,to=1/Fr,_0=[new st(1,1,1),new st(-1,1,1),new st(1,1,-1),new st(-1,1,-1),new st(0,Fr,to),new st(0,Fr,-to),new st(to,0,Fr),new st(-to,0,Fr),new st(Fr,to,0),new st(-Fr,to,0)];class v0{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,a=0,s=.1,u=100){Td=this._renderer.getRenderTarget(),bd=this._renderer.getActiveCubeFace(),Ad=this._renderer.getActiveMipmapLevel(),this._setSize(256);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(n,s,u,f),a>0&&this._blur(f,0,0,a),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=y0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=x0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Td,bd,Ad),n.scissorTest=!1,oc(n,0,0,n.width,n.height)}_fromTexture(n,a){n.mapping===ro||n.mapping===so?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Td=this._renderer.getRenderTarget(),bd=this._renderer.getActiveCubeFace(),Ad=this._renderer.getActiveMipmapLevel();const s=a||this._allocateTargets();return this._textureToCubeUV(n,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:Ri,minFilter:Ri,generateMipmaps:!1,type:hl,format:Vi,colorSpace:wa,depthBuffer:!1},u=S0(n,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=S0(n,a,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=w1(f)),this._blurMaterial=D1(f,n,a)}return u}_compileMaterial(n){const a=new Dn(this._lodPlanes[0],n);this._renderer.compile(a,Md)}_sceneToCubeUV(n,a,s,u){const h=new Ci(90,1,a,s),p=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],v=this._renderer,m=v.autoClear,x=v.toneMapping;v.getClearColor(g0),v.toneMapping=Ra,v.autoClear=!1;const E=new Hi({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),A=new Dn(new co,E);let T=!1;const y=n.background;y?y.isColor&&(E.color.copy(y),n.background=null,T=!0):(E.color.copy(g0),T=!0);for(let S=0;S<6;S++){const z=S%3;z===0?(h.up.set(0,p[S],0),h.lookAt(_[S],0,0)):z===1?(h.up.set(0,0,p[S]),h.lookAt(0,_[S],0)):(h.up.set(0,p[S],0),h.lookAt(0,0,_[S]));const w=this._cubeSize;oc(u,z*w,S>2?w:0,w,w),v.setRenderTarget(u),T&&v.render(A,h),v.render(n,h)}A.geometry.dispose(),A.material.dispose(),v.toneMapping=x,v.autoClear=m,n.background=y}_textureToCubeUV(n,a){const s=this._renderer,u=n.mapping===ro||n.mapping===so;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=y0()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=x0());const f=u?this._cubemapMaterial:this._equirectMaterial,d=new Dn(this._lodPlanes[0],f),h=f.uniforms;h.envMap.value=n;const p=this._cubeSize;oc(a,0,0,3*p,2*p),s.setRenderTarget(a),s.render(d,Md)}_applyPMREM(n){const a=this._renderer,s=a.autoClear;a.autoClear=!1;for(let u=1;u<this._lodPlanes.length;u++){const f=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),d=_0[(u-1)%_0.length];this._blur(n,u-1,u,f,d)}a.autoClear=s}_blur(n,a,s,u,f){const d=this._pingPongRenderTarget;this._halfBlur(n,d,a,s,u,"latitudinal",f),this._halfBlur(d,n,s,s,u,"longitudinal",f)}_halfBlur(n,a,s,u,f,d,h){const p=this._renderer,_=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,m=new Dn(this._lodPlanes[u],_),x=_.uniforms,E=this._sizeLods[s]-1,A=isFinite(f)?Math.PI/(2*E):2*Math.PI/(2*Vr-1),T=f/A,y=isFinite(f)?1+Math.floor(v*T):Vr;y>Vr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Vr}`);const S=[];let z=0;for(let O=0;O<Vr;++O){const at=O/T,R=Math.exp(-at*at/2);S.push(R),O===0?z+=R:O<y&&(z+=2*R)}for(let O=0;O<S.length;O++)S[O]=S[O]/z;x.envMap.value=n.texture,x.samples.value=y,x.weights.value=S,x.latitudinal.value=d==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:w}=this;x.dTheta.value=A,x.mipInt.value=w-s;const U=this._sizeLods[u],q=3*U*(u>w-eo?u-w+eo:0),B=4*(this._cubeSize-U);oc(a,q,B,3*U,2*U),p.setRenderTarget(a),p.render(m,Md)}}function w1(o){const n=[],a=[],s=[];let u=o;const f=o-eo+1+m0.length;for(let d=0;d<f;d++){const h=Math.pow(2,u);a.push(h);let p=1/h;d>o-eo?p=m0[d-o+eo-1]:d===0&&(p=0),s.push(p);const _=1/(h-2),v=-_,m=1+_,x=[v,v,m,v,m,m,v,v,m,m,v,m],E=6,A=6,T=3,y=2,S=1,z=new Float32Array(T*A*E),w=new Float32Array(y*A*E),U=new Float32Array(S*A*E);for(let B=0;B<E;B++){const O=B%3*2/3-1,at=B>2?0:-1,R=[O,at,0,O+2/3,at,0,O+2/3,at+1,0,O,at,0,O+2/3,at+1,0,O,at+1,0];z.set(R,T*A*B),w.set(x,y*A*B);const N=[B,B,B,B,B,B];U.set(N,S*A*B)}const q=new Da;q.setAttribute("position",new ia(z,T)),q.setAttribute("uv",new ia(w,y)),q.setAttribute("faceIndex",new ia(U,S)),n.push(q),u>eo&&u--}return{lodPlanes:n,sizeLods:a,sigmas:s}}function S0(o,n,a){const s=new jr(o,n,a);return s.texture.mapping=gc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function oc(o,n,a,s,u){o.viewport.set(n,a,s,u),o.scissor.set(n,a,s,u)}function D1(o,n,a){const s=new Float32Array(Vr),u=new st(0,1,0);return new Zr({name:"SphericalGaussianBlur",defines:{n:Vr,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:Qd(),fragmentShader:`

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
		`,blending:fr,depthTest:!1,depthWrite:!1})}function x0(){return new Zr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qd(),fragmentShader:`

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
		`,blending:fr,depthTest:!1,depthWrite:!1})}function y0(){return new Zr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fr,depthTest:!1,depthWrite:!1})}function Qd(){return`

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
	`}function L1(o){let n=new WeakMap,a=null;function s(h){if(h&&h.isTexture){const p=h.mapping,_=p===zd||p===Bd,v=p===ro||p===so;if(_||v)if(h.isRenderTargetTexture&&h.needsPMREMUpdate===!0){h.needsPMREMUpdate=!1;let m=n.get(h);return a===null&&(a=new v0(o)),m=_?a.fromEquirectangular(h,m):a.fromCubemap(h,m),n.set(h,m),m.texture}else{if(n.has(h))return n.get(h).texture;{const m=h.image;if(_&&m&&m.height>0||v&&m&&u(m)){a===null&&(a=new v0(o));const x=_?a.fromEquirectangular(h):a.fromCubemap(h);return n.set(h,x),h.addEventListener("dispose",f),x.texture}else return null}}}return h}function u(h){let p=0;const _=6;for(let v=0;v<_;v++)h[v]!==void 0&&p++;return p===_}function f(h){const p=h.target;p.removeEventListener("dispose",f);const _=n.get(p);_!==void 0&&(n.delete(p),_.dispose())}function d(){n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:d}}function N1(o){const n={};function a(s){if(n[s]!==void 0)return n[s];let u;switch(s){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(s)}return n[s]=u,u}return{has:function(s){return a(s)!==null},init:function(s){s.isWebGL2?(a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance")):(a("WEBGL_depth_texture"),a("OES_texture_float"),a("OES_texture_half_float"),a("OES_texture_half_float_linear"),a("OES_standard_derivatives"),a("OES_element_index_uint"),a("OES_vertex_array_object"),a("ANGLE_instanced_arrays")),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture")},get:function(s){const u=a(s);return u===null&&console.warn("THREE.WebGLRenderer: "+s+" extension not supported."),u}}}function U1(o,n,a,s){const u={},f=new WeakMap;function d(m){const x=m.target;x.index!==null&&n.remove(x.index);for(const A in x.attributes)n.remove(x.attributes[A]);for(const A in x.morphAttributes){const T=x.morphAttributes[A];for(let y=0,S=T.length;y<S;y++)n.remove(T[y])}x.removeEventListener("dispose",d),delete u[x.id];const E=f.get(x);E&&(n.remove(E),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,a.memory.geometries--}function h(m,x){return u[x.id]===!0||(x.addEventListener("dispose",d),u[x.id]=!0,a.memory.geometries++),x}function p(m){const x=m.attributes;for(const A in x)n.update(x[A],o.ARRAY_BUFFER);const E=m.morphAttributes;for(const A in E){const T=E[A];for(let y=0,S=T.length;y<S;y++)n.update(T[y],o.ARRAY_BUFFER)}}function _(m){const x=[],E=m.index,A=m.attributes.position;let T=0;if(E!==null){const z=E.array;T=E.version;for(let w=0,U=z.length;w<U;w+=3){const q=z[w+0],B=z[w+1],O=z[w+2];x.push(q,B,B,O,O,q)}}else if(A!==void 0){const z=A.array;T=A.version;for(let w=0,U=z.length/3-1;w<U;w+=3){const q=w+0,B=w+1,O=w+2;x.push(q,B,B,O,O,q)}}else return;const y=new(nS(x)?uS:lS)(x,1);y.version=T;const S=f.get(m);S&&n.remove(S),f.set(m,y)}function v(m){const x=f.get(m);if(x){const E=m.index;E!==null&&x.version<E.version&&_(m)}else _(m);return f.get(m)}return{get:h,update:p,getWireframeAttribute:v}}function O1(o,n,a,s){const u=s.isWebGL2;let f;function d(E){f=E}let h,p;function _(E){h=E.type,p=E.bytesPerElement}function v(E,A){o.drawElements(f,A,h,E*p),a.update(A,f,1)}function m(E,A,T){if(T===0)return;let y,S;if(u)y=o,S="drawElementsInstanced";else if(y=n.get("ANGLE_instanced_arrays"),S="drawElementsInstancedANGLE",y===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[S](f,A,h,E*p,T),a.update(A,f,T)}function x(E,A,T){if(T===0)return;const y=n.get("WEBGL_multi_draw");if(y===null)for(let S=0;S<T;S++)this.render(E[S]/p,A[S]);else{y.multiDrawElementsWEBGL(f,A,0,h,E,0,T);let S=0;for(let z=0;z<T;z++)S+=A[z];a.update(S,f,1)}}this.setMode=d,this.setIndex=_,this.render=v,this.renderInstances=m,this.renderMultiDraw=x}function P1(o){const n={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(a.calls++,d){case o.TRIANGLES:a.triangles+=h*(f/3);break;case o.LINES:a.lines+=h*(f/2);break;case o.LINE_STRIP:a.lines+=h*(f-1);break;case o.LINE_LOOP:a.lines+=h*f;break;case o.POINTS:a.points+=h*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:n,render:a,programs:null,autoReset:!0,reset:u,update:s}}function z1(o,n){return o[0]-n[0]}function B1(o,n){return Math.abs(n[1])-Math.abs(o[1])}function I1(o,n,a){const s={},u=new Float32Array(8),f=new WeakMap,d=new Ln,h=[];for(let _=0;_<8;_++)h[_]=[_,0];function p(_,v,m){const x=_.morphTargetInfluences;if(n.isWebGL2===!0){const A=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=A!==void 0?A.length:0;let y=f.get(v);if(y===void 0||y.count!==T){let K=function(){_t.dispose(),f.delete(v),v.removeEventListener("dispose",K)};var E=K;y!==void 0&&y.texture.dispose();const w=v.morphAttributes.position!==void 0,U=v.morphAttributes.normal!==void 0,q=v.morphAttributes.color!==void 0,B=v.morphAttributes.position||[],O=v.morphAttributes.normal||[],at=v.morphAttributes.color||[];let R=0;w===!0&&(R=1),U===!0&&(R=2),q===!0&&(R=3);let N=v.attributes.position.count*R,ot=1;N>n.maxTextureSize&&(ot=Math.ceil(N/n.maxTextureSize),N=n.maxTextureSize);const lt=new Float32Array(N*ot*4*T),_t=new rS(lt,N,ot,T);_t.type=cr,_t.needsUpdate=!0;const H=R*4;for(let F=0;F<T;F++){const it=B[F],tt=O[F],ft=at[F],ht=N*ot*4*F;for(let Mt=0;Mt<it.count;Mt++){const bt=Mt*H;w===!0&&(d.fromBufferAttribute(it,Mt),lt[ht+bt+0]=d.x,lt[ht+bt+1]=d.y,lt[ht+bt+2]=d.z,lt[ht+bt+3]=0),U===!0&&(d.fromBufferAttribute(tt,Mt),lt[ht+bt+4]=d.x,lt[ht+bt+5]=d.y,lt[ht+bt+6]=d.z,lt[ht+bt+7]=0),q===!0&&(d.fromBufferAttribute(ft,Mt),lt[ht+bt+8]=d.x,lt[ht+bt+9]=d.y,lt[ht+bt+10]=d.z,lt[ht+bt+11]=ft.itemSize===4?d.w:1)}}y={count:T,texture:_t,size:new Ie(N,ot)},f.set(v,y),v.addEventListener("dispose",K)}let S=0;for(let w=0;w<x.length;w++)S+=x[w];const z=v.morphTargetsRelative?1:1-S;m.getUniforms().setValue(o,"morphTargetBaseInfluence",z),m.getUniforms().setValue(o,"morphTargetInfluences",x),m.getUniforms().setValue(o,"morphTargetsTexture",y.texture,a),m.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}else{const A=x===void 0?0:x.length;let T=s[v.id];if(T===void 0||T.length!==A){T=[];for(let U=0;U<A;U++)T[U]=[U,0];s[v.id]=T}for(let U=0;U<A;U++){const q=T[U];q[0]=U,q[1]=x[U]}T.sort(B1);for(let U=0;U<8;U++)U<A&&T[U][1]?(h[U][0]=T[U][0],h[U][1]=T[U][1]):(h[U][0]=Number.MAX_SAFE_INTEGER,h[U][1]=0);h.sort(z1);const y=v.morphAttributes.position,S=v.morphAttributes.normal;let z=0;for(let U=0;U<8;U++){const q=h[U],B=q[0],O=q[1];B!==Number.MAX_SAFE_INTEGER&&O?(y&&v.getAttribute("morphTarget"+U)!==y[B]&&v.setAttribute("morphTarget"+U,y[B]),S&&v.getAttribute("morphNormal"+U)!==S[B]&&v.setAttribute("morphNormal"+U,S[B]),u[U]=O,z+=O):(y&&v.hasAttribute("morphTarget"+U)===!0&&v.deleteAttribute("morphTarget"+U),S&&v.hasAttribute("morphNormal"+U)===!0&&v.deleteAttribute("morphNormal"+U),u[U]=0)}const w=v.morphTargetsRelative?1:1-z;m.getUniforms().setValue(o,"morphTargetBaseInfluence",w),m.getUniforms().setValue(o,"morphTargetInfluences",u)}}return{update:p}}function H1(o,n,a,s){let u=new WeakMap;function f(p){const _=s.render.frame,v=p.geometry,m=n.get(p,v);if(u.get(m)!==_&&(n.update(m),u.set(m,_)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),u.get(p)!==_&&(a.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&a.update(p.instanceColor,o.ARRAY_BUFFER),u.set(p,_))),p.isSkinnedMesh){const x=p.skeleton;u.get(x)!==_&&(x.update(),u.set(x,_))}return m}function d(){u=new WeakMap}function h(p){const _=p.target;_.removeEventListener("dispose",h),a.remove(_.instanceMatrix),_.instanceColor!==null&&a.remove(_.instanceColor)}return{update:f,dispose:d}}class mS extends kn{constructor(n,a,s,u,f,d,h,p,_,v){if(v=v!==void 0?v:qr,v!==qr&&v!==oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===qr&&(s=ur),s===void 0&&v===oo&&(s=Wr),super(null,u,f,d,h,p,v,s,_),this.isDepthTexture=!0,this.image={width:n,height:a},this.magFilter=h!==void 0?h:qn,this.minFilter=p!==void 0?p:qn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.compareFunction=n.compareFunction,this}toJSON(n){const a=super.toJSON(n);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}const gS=new kn,_S=new mS(1,1);_S.compareFunction=eS;const vS=new rS,SS=new EM,xS=new hS,E0=[],M0=[],T0=new Float32Array(16),b0=new Float32Array(9),A0=new Float32Array(4);function fo(o,n,a){const s=o[0];if(s<=0||s>0)return o;const u=n*a;let f=E0[u];if(f===void 0&&(f=new Float32Array(u),E0[u]=f),n!==0){s.toArray(f,0);for(let d=1,h=0;d!==n;++d)h+=a,o[d].toArray(f,h)}return f}function vn(o,n){if(o.length!==n.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==n[a])return!1;return!0}function Sn(o,n){for(let a=0,s=n.length;a<s;a++)o[a]=n[a]}function xc(o,n){let a=M0[n];a===void 0&&(a=new Int32Array(n),M0[n]=a);for(let s=0;s!==n;++s)a[s]=o.allocateTextureUnit();return a}function F1(o,n){const a=this.cache;a[0]!==n&&(o.uniform1f(this.addr,n),a[0]=n)}function G1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2f(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(vn(a,n))return;o.uniform2fv(this.addr,n),Sn(a,n)}}function V1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3f(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else if(n.r!==void 0)(a[0]!==n.r||a[1]!==n.g||a[2]!==n.b)&&(o.uniform3f(this.addr,n.r,n.g,n.b),a[0]=n.r,a[1]=n.g,a[2]=n.b);else{if(vn(a,n))return;o.uniform3fv(this.addr,n),Sn(a,n)}}function X1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4f(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(vn(a,n))return;o.uniform4fv(this.addr,n),Sn(a,n)}}function W1(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(vn(a,n))return;o.uniformMatrix2fv(this.addr,!1,n),Sn(a,n)}else{if(vn(a,s))return;A0.set(s),o.uniformMatrix2fv(this.addr,!1,A0),Sn(a,s)}}function q1(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(vn(a,n))return;o.uniformMatrix3fv(this.addr,!1,n),Sn(a,n)}else{if(vn(a,s))return;b0.set(s),o.uniformMatrix3fv(this.addr,!1,b0),Sn(a,s)}}function k1(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(vn(a,n))return;o.uniformMatrix4fv(this.addr,!1,n),Sn(a,n)}else{if(vn(a,s))return;T0.set(s),o.uniformMatrix4fv(this.addr,!1,T0),Sn(a,s)}}function Y1(o,n){const a=this.cache;a[0]!==n&&(o.uniform1i(this.addr,n),a[0]=n)}function j1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2i(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(vn(a,n))return;o.uniform2iv(this.addr,n),Sn(a,n)}}function Z1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3i(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(vn(a,n))return;o.uniform3iv(this.addr,n),Sn(a,n)}}function K1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4i(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(vn(a,n))return;o.uniform4iv(this.addr,n),Sn(a,n)}}function Q1(o,n){const a=this.cache;a[0]!==n&&(o.uniform1ui(this.addr,n),a[0]=n)}function J1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2ui(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(vn(a,n))return;o.uniform2uiv(this.addr,n),Sn(a,n)}}function $1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3ui(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(vn(a,n))return;o.uniform3uiv(this.addr,n),Sn(a,n)}}function tA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4ui(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(vn(a,n))return;o.uniform4uiv(this.addr,n),Sn(a,n)}}function eA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);const f=this.type===o.SAMPLER_2D_SHADOW?_S:gS;a.setTexture2D(n||f,u)}function nA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture3D(n||SS,u)}function iA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTextureCube(n||xS,u)}function aA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture2DArray(n||vS,u)}function rA(o){switch(o){case 5126:return F1;case 35664:return G1;case 35665:return V1;case 35666:return X1;case 35674:return W1;case 35675:return q1;case 35676:return k1;case 5124:case 35670:return Y1;case 35667:case 35671:return j1;case 35668:case 35672:return Z1;case 35669:case 35673:return K1;case 5125:return Q1;case 36294:return J1;case 36295:return $1;case 36296:return tA;case 35678:case 36198:case 36298:case 36306:case 35682:return eA;case 35679:case 36299:case 36307:return nA;case 35680:case 36300:case 36308:case 36293:return iA;case 36289:case 36303:case 36311:case 36292:return aA}}function sA(o,n){o.uniform1fv(this.addr,n)}function oA(o,n){const a=fo(n,this.size,2);o.uniform2fv(this.addr,a)}function lA(o,n){const a=fo(n,this.size,3);o.uniform3fv(this.addr,a)}function uA(o,n){const a=fo(n,this.size,4);o.uniform4fv(this.addr,a)}function cA(o,n){const a=fo(n,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function fA(o,n){const a=fo(n,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function hA(o,n){const a=fo(n,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function dA(o,n){o.uniform1iv(this.addr,n)}function pA(o,n){o.uniform2iv(this.addr,n)}function mA(o,n){o.uniform3iv(this.addr,n)}function gA(o,n){o.uniform4iv(this.addr,n)}function _A(o,n){o.uniform1uiv(this.addr,n)}function vA(o,n){o.uniform2uiv(this.addr,n)}function SA(o,n){o.uniform3uiv(this.addr,n)}function xA(o,n){o.uniform4uiv(this.addr,n)}function yA(o,n,a){const s=this.cache,u=n.length,f=xc(a,u);vn(s,f)||(o.uniform1iv(this.addr,f),Sn(s,f));for(let d=0;d!==u;++d)a.setTexture2D(n[d]||gS,f[d])}function EA(o,n,a){const s=this.cache,u=n.length,f=xc(a,u);vn(s,f)||(o.uniform1iv(this.addr,f),Sn(s,f));for(let d=0;d!==u;++d)a.setTexture3D(n[d]||SS,f[d])}function MA(o,n,a){const s=this.cache,u=n.length,f=xc(a,u);vn(s,f)||(o.uniform1iv(this.addr,f),Sn(s,f));for(let d=0;d!==u;++d)a.setTextureCube(n[d]||xS,f[d])}function TA(o,n,a){const s=this.cache,u=n.length,f=xc(a,u);vn(s,f)||(o.uniform1iv(this.addr,f),Sn(s,f));for(let d=0;d!==u;++d)a.setTexture2DArray(n[d]||vS,f[d])}function bA(o){switch(o){case 5126:return sA;case 35664:return oA;case 35665:return lA;case 35666:return uA;case 35674:return cA;case 35675:return fA;case 35676:return hA;case 5124:case 35670:return dA;case 35667:case 35671:return pA;case 35668:case 35672:return mA;case 35669:case 35673:return gA;case 5125:return _A;case 36294:return vA;case 36295:return SA;case 36296:return xA;case 35678:case 36198:case 36298:case 36306:case 35682:return yA;case 35679:case 36299:case 36307:return EA;case 35680:case 36300:case 36308:case 36293:return MA;case 36289:case 36303:case 36311:case 36292:return TA}}class AA{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.setValue=rA(a.type)}}class RA{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=bA(a.type)}}class CA{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,s){const u=this.seq;for(let f=0,d=u.length;f!==d;++f){const h=u[f];h.setValue(n,a[h.id],s)}}}const Rd=/(\w+)(\])?(\[|\.)?/g;function R0(o,n){o.seq.push(n),o.map[n.id]=n}function wA(o,n,a){const s=o.name,u=s.length;for(Rd.lastIndex=0;;){const f=Rd.exec(s),d=Rd.lastIndex;let h=f[1];const p=f[2]==="]",_=f[3];if(p&&(h=h|0),_===void 0||_==="["&&d+2===u){R0(a,_===void 0?new AA(h,o,n):new RA(h,o,n));break}else{let m=a.map[h];m===void 0&&(m=new CA(h),R0(a,m)),a=m}}}class lc{constructor(n,a){this.seq=[],this.map={};const s=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=n.getActiveUniform(a,u),d=n.getUniformLocation(a,f.name);wA(f,d,this)}}setValue(n,a,s,u){const f=this.map[a];f!==void 0&&f.setValue(n,s,u)}setOptional(n,a,s){const u=a[s];u!==void 0&&this.setValue(n,s,u)}static upload(n,a,s,u){for(let f=0,d=a.length;f!==d;++f){const h=a[f],p=s[h.id];p.needsUpdate!==!1&&h.setValue(n,p.value,u)}}static seqWithValue(n,a){const s=[];for(let u=0,f=n.length;u!==f;++u){const d=n[u];d.id in a&&s.push(d)}return s}}function C0(o,n,a){const s=o.createShader(n);return o.shaderSource(s,a),o.compileShader(s),s}const DA=37297;let LA=0;function NA(o,n){const a=o.split(`
`),s=[],u=Math.max(n-6,0),f=Math.min(n+6,a.length);for(let d=u;d<f;d++){const h=d+1;s.push(`${h===n?">":" "} ${h}: ${a[d]}`)}return s.join(`
`)}function UA(o){const n=Ye.getPrimaries(Ye.workingColorSpace),a=Ye.getPrimaries(o);let s;switch(n===a?s="":n===hc&&a===fc?s="LinearDisplayP3ToLinearSRGB":n===fc&&a===hc&&(s="LinearSRGBToLinearDisplayP3"),o){case wa:case _c:return[s,"LinearTransferOETF"];case an:case jd:return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",o),[s,"LinearTransferOETF"]}}function w0(o,n,a){const s=o.getShaderParameter(n,o.COMPILE_STATUS),u=o.getShaderInfoLog(n).trim();if(s&&u==="")return"";const f=/ERROR: 0:(\d+)/.exec(u);if(f){const d=parseInt(f[1]);return a.toUpperCase()+`

`+u+`

`+NA(o.getShaderSource(n),d)}else return u}function OA(o,n){const a=UA(n);return`vec4 ${o}( vec4 value ) { return ${a[0]}( ${a[1]}( value ) ); }`}function PA(o,n){let a;switch(n){case WE:a="Linear";break;case qE:a="Reinhard";break;case kE:a="OptimizedCineon";break;case YE:a="ACESFilmic";break;case ZE:a="AgX";break;case jE:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}function zA(o){return[o.extensionDerivatives||o.envMapCubeUVHeight||o.bumpMap||o.normalMapTangentSpace||o.clearcoatNormalMap||o.flatShading||o.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(o.extensionFragDepth||o.logarithmicDepthBuffer)&&o.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",o.extensionDrawBuffers&&o.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(o.extensionShaderTextureLOD||o.envMap||o.transmission)&&o.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(no).join(`
`)}function BA(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(no).join(`
`)}function IA(o){const n=[];for(const a in o){const s=o[a];s!==!1&&n.push("#define "+a+" "+s)}return n.join(`
`)}function HA(o,n){const a={},s=o.getProgramParameter(n,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(n,u),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),a[d]={type:f.type,location:o.getAttribLocation(n,d),locationSize:h}}return a}function no(o){return o!==""}function D0(o,n){const a=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function L0(o,n){return o.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const FA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xd(o){return o.replace(FA,VA)}const GA=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function VA(o,n){let a=_e[n];if(a===void 0){const s=GA.get(n);if(s!==void 0)a=_e[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw new Error("Can not resolve #include <"+n+">")}return Xd(a)}const XA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function N0(o){return o.replace(XA,WA)}function WA(o,n,a,s){let u="";for(let f=parseInt(n);f<parseInt(a);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function U0(o){let n="precision "+o.precision+` float;
precision `+o.precision+" int;";return o.precision==="highp"?n+=`
#define HIGH_PRECISION`:o.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function qA(o){let n="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===W0?n="SHADOWMAP_TYPE_PCF":o.shadowMapType===vE?n="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ta&&(n="SHADOWMAP_TYPE_VSM"),n}function kA(o){let n="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ro:case so:n="ENVMAP_TYPE_CUBE";break;case gc:n="ENVMAP_TYPE_CUBE_UV";break}return n}function YA(o){let n="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case so:n="ENVMAP_MODE_REFRACTION";break}return n}function jA(o){let n="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case q0:n="ENVMAP_BLENDING_MULTIPLY";break;case VE:n="ENVMAP_BLENDING_MIX";break;case XE:n="ENVMAP_BLENDING_ADD";break}return n}function ZA(o){const n=o.envMapCubeUVHeight;if(n===null)return null;const a=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function KA(o,n,a,s){const u=o.getContext(),f=a.defines;let d=a.vertexShader,h=a.fragmentShader;const p=qA(a),_=kA(a),v=YA(a),m=jA(a),x=ZA(a),E=a.isWebGL2?"":zA(a),A=BA(a),T=IA(f),y=u.createProgram();let S,z,w=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T].filter(no).join(`
`),S.length>0&&(S+=`
`),z=[E,"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T].filter(no).join(`
`),z.length>0&&(z+=`
`)):(S=[U0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+v:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors&&a.isWebGL2?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0&&a.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",a.morphTargetsCount>0&&a.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0&&a.isWebGL2?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+p:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.useLegacyLights?"#define LEGACY_LIGHTS":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.logarithmicDepthBuffer&&a.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),z=[E,U0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+_:"",a.envMap?"#define "+v:"",a.envMap?"#define "+m:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+p:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.useLegacyLights?"#define LEGACY_LIGHTS":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.logarithmicDepthBuffer&&a.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==Ra?"#define TONE_MAPPING":"",a.toneMapping!==Ra?_e.tonemapping_pars_fragment:"",a.toneMapping!==Ra?PA("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,OA("linearToOutputTexel",a.outputColorSpace),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(no).join(`
`)),d=Xd(d),d=D0(d,a),d=L0(d,a),h=Xd(h),h=D0(h,a),h=L0(h,a),d=N0(d),h=N0(h),a.isWebGL2&&a.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,S=[A,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,z=["precision mediump sampler2DArray;","#define varying in",a.glslVersion===Qv?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===Qv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+z);const U=w+S+d,q=w+z+h,B=C0(u,u.VERTEX_SHADER,U),O=C0(u,u.FRAGMENT_SHADER,q);u.attachShader(y,B),u.attachShader(y,O),a.index0AttributeName!==void 0?u.bindAttribLocation(y,0,a.index0AttributeName):a.morphTargets===!0&&u.bindAttribLocation(y,0,"position"),u.linkProgram(y);function at(lt){if(o.debug.checkShaderErrors){const _t=u.getProgramInfoLog(y).trim(),H=u.getShaderInfoLog(B).trim(),K=u.getShaderInfoLog(O).trim();let F=!0,it=!0;if(u.getProgramParameter(y,u.LINK_STATUS)===!1)if(F=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,y,B,O);else{const tt=w0(u,B,"vertex"),ft=w0(u,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(y,u.VALIDATE_STATUS)+`

Program Info Log: `+_t+`
`+tt+`
`+ft)}else _t!==""?console.warn("THREE.WebGLProgram: Program Info Log:",_t):(H===""||K==="")&&(it=!1);it&&(lt.diagnostics={runnable:F,programLog:_t,vertexShader:{log:H,prefix:S},fragmentShader:{log:K,prefix:z}})}u.deleteShader(B),u.deleteShader(O),R=new lc(u,y),N=HA(u,y)}let R;this.getUniforms=function(){return R===void 0&&at(this),R};let N;this.getAttributes=function(){return N===void 0&&at(this),N};let ot=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ot===!1&&(ot=u.getProgramParameter(y,DA)),ot},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(y),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=LA++,this.cacheKey=n,this.usedTimes=1,this.program=y,this.vertexShader=B,this.fragmentShader=O,this}let QA=0;class JA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const a=n.vertexShader,s=n.fragmentShader,u=this._getShaderStage(a),f=this._getShaderStage(s),d=this._getShaderCacheForMaterial(n);return d.has(u)===!1&&(d.add(u),u.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(n){const a=this.materialCache.get(n);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const a=this.materialCache;let s=a.get(n);return s===void 0&&(s=new Set,a.set(n,s)),s}_getShaderStage(n){const a=this.shaderCache;let s=a.get(n);return s===void 0&&(s=new $A(n),a.set(n,s)),s}}class $A{constructor(n){this.id=QA++,this.code=n,this.usedTimes=0}}function t2(o,n,a,s,u,f,d){const h=new Kd,p=new JA,_=[],v=u.isWebGL2,m=u.logarithmicDepthBuffer,x=u.vertexTextures;let E=u.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(R){return R===0?"uv":`uv${R}`}function y(R,N,ot,lt,_t){const H=lt.fog,K=_t.geometry,F=R.isMeshStandardMaterial?lt.environment:null,it=(R.isMeshStandardMaterial?a:n).get(R.envMap||F),tt=it&&it.mapping===gc?it.image.height:null,ft=A[R.type];R.precision!==null&&(E=u.getMaxPrecision(R.precision),E!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",E,"instead."));const ht=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Mt=ht!==void 0?ht.length:0;let bt=0;K.morphAttributes.position!==void 0&&(bt=1),K.morphAttributes.normal!==void 0&&(bt=2),K.morphAttributes.color!==void 0&&(bt=3);let ct,D,Q,St;if(ft){const Le=na[ft];ct=Le.vertexShader,D=Le.fragmentShader}else ct=R.vertexShader,D=R.fragmentShader,p.update(R),Q=p.getVertexShaderID(R),St=p.getFragmentShaderID(R);const vt=o.getRenderTarget(),Ot=_t.isInstancedMesh===!0,Pt=_t.isBatchedMesh===!0,wt=!!R.map,Tt=!!R.matcap,X=!!it,je=!!R.aoMap,Zt=!!R.lightMap,Qt=!!R.bumpMap,It=!!R.normalMap,fe=!!R.displacementMap,Ft=!!R.emissiveMap,L=!!R.metalnessMap,b=!!R.roughnessMap,Z=R.anisotropy>0,xt=R.clearcoat>0,gt=R.iridescence>0,mt=R.sheen>0,Bt=R.transmission>0,Lt=Z&&!!R.anisotropyMap,Gt=xt&&!!R.clearcoatMap,Jt=xt&&!!R.clearcoatNormalMap,ie=xt&&!!R.clearcoatRoughnessMap,Et=gt&&!!R.iridescenceMap,ve=gt&&!!R.iridescenceThicknessMap,he=mt&&!!R.sheenColorMap,$t=mt&&!!R.sheenRoughnessMap,qt=!!R.specularMap,Vt=!!R.specularColorMap,oe=!!R.specularIntensityMap,we=Bt&&!!R.transmissionMap,Se=Bt&&!!R.thicknessMap,Kt=!!R.gradientMap,At=!!R.alphaMap,G=R.alphaTest>0,Nt=!!R.alphaHash,Rt=!!R.extensions,te=!!K.attributes.uv1,Yt=!!K.attributes.uv2,Pe=!!K.attributes.uv3;let Ne=Ra;return R.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(Ne=o.toneMapping),{isWebGL2:v,shaderID:ft,shaderType:R.type,shaderName:R.name,vertexShader:ct,fragmentShader:D,defines:R.defines,customVertexShaderID:Q,customFragmentShaderID:St,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:E,batching:Pt,instancing:Ot,instancingColor:Ot&&_t.instanceColor!==null,supportsVertexTextures:x,outputColorSpace:vt===null?o.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:wa,map:wt,matcap:Tt,envMap:X,envMapMode:X&&it.mapping,envMapCubeUVHeight:tt,aoMap:je,lightMap:Zt,bumpMap:Qt,normalMap:It,displacementMap:x&&fe,emissiveMap:Ft,normalMapObjectSpace:It&&R.normalMapType===lM,normalMapTangentSpace:It&&R.normalMapType===oM,metalnessMap:L,roughnessMap:b,anisotropy:Z,anisotropyMap:Lt,clearcoat:xt,clearcoatMap:Gt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:ie,iridescence:gt,iridescenceMap:Et,iridescenceThicknessMap:ve,sheen:mt,sheenColorMap:he,sheenRoughnessMap:$t,specularMap:qt,specularColorMap:Vt,specularIntensityMap:oe,transmission:Bt,transmissionMap:we,thicknessMap:Se,gradientMap:Kt,opaque:R.transparent===!1&&R.blending===io,alphaMap:At,alphaTest:G,alphaHash:Nt,combine:R.combine,mapUv:wt&&T(R.map.channel),aoMapUv:je&&T(R.aoMap.channel),lightMapUv:Zt&&T(R.lightMap.channel),bumpMapUv:Qt&&T(R.bumpMap.channel),normalMapUv:It&&T(R.normalMap.channel),displacementMapUv:fe&&T(R.displacementMap.channel),emissiveMapUv:Ft&&T(R.emissiveMap.channel),metalnessMapUv:L&&T(R.metalnessMap.channel),roughnessMapUv:b&&T(R.roughnessMap.channel),anisotropyMapUv:Lt&&T(R.anisotropyMap.channel),clearcoatMapUv:Gt&&T(R.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&T(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&T(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&T(R.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&T(R.iridescenceThicknessMap.channel),sheenColorMapUv:he&&T(R.sheenColorMap.channel),sheenRoughnessMapUv:$t&&T(R.sheenRoughnessMap.channel),specularMapUv:qt&&T(R.specularMap.channel),specularColorMapUv:Vt&&T(R.specularColorMap.channel),specularIntensityMapUv:oe&&T(R.specularIntensityMap.channel),transmissionMapUv:we&&T(R.transmissionMap.channel),thicknessMapUv:Se&&T(R.thicknessMap.channel),alphaMapUv:At&&T(R.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(It||Z),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,vertexUv1s:te,vertexUv2s:Yt,vertexUv3s:Pe,pointsUvs:_t.isPoints===!0&&!!K.attributes.uv&&(wt||At),fog:!!H,useFog:R.fog===!0,fogExp2:H&&H.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:m,skinning:_t.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:bt,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:R.dithering,shadowMapEnabled:o.shadowMap.enabled&&ot.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ne,useLegacyLights:o._useLegacyLights,decodeVideoTexture:wt&&R.map.isVideoTexture===!0&&Ye.getTransfer(R.map.colorSpace)===en,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===ba,flipSided:R.side===In,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionDerivatives:Rt&&R.extensions.derivatives===!0,extensionFragDepth:Rt&&R.extensions.fragDepth===!0,extensionDrawBuffers:Rt&&R.extensions.drawBuffers===!0,extensionShaderTextureLOD:Rt&&R.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Rt&&R.extensions.clipCullDistance&&s.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:v||s.has("EXT_frag_depth"),rendererExtensionDrawBuffers:v||s.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:v||s.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()}}function S(R){const N=[];if(R.shaderID?N.push(R.shaderID):(N.push(R.customVertexShaderID),N.push(R.customFragmentShaderID)),R.defines!==void 0)for(const ot in R.defines)N.push(ot),N.push(R.defines[ot]);return R.isRawShaderMaterial===!1&&(z(N,R),w(N,R),N.push(o.outputColorSpace)),N.push(R.customProgramCacheKey),N.join()}function z(R,N){R.push(N.precision),R.push(N.outputColorSpace),R.push(N.envMapMode),R.push(N.envMapCubeUVHeight),R.push(N.mapUv),R.push(N.alphaMapUv),R.push(N.lightMapUv),R.push(N.aoMapUv),R.push(N.bumpMapUv),R.push(N.normalMapUv),R.push(N.displacementMapUv),R.push(N.emissiveMapUv),R.push(N.metalnessMapUv),R.push(N.roughnessMapUv),R.push(N.anisotropyMapUv),R.push(N.clearcoatMapUv),R.push(N.clearcoatNormalMapUv),R.push(N.clearcoatRoughnessMapUv),R.push(N.iridescenceMapUv),R.push(N.iridescenceThicknessMapUv),R.push(N.sheenColorMapUv),R.push(N.sheenRoughnessMapUv),R.push(N.specularMapUv),R.push(N.specularColorMapUv),R.push(N.specularIntensityMapUv),R.push(N.transmissionMapUv),R.push(N.thicknessMapUv),R.push(N.combine),R.push(N.fogExp2),R.push(N.sizeAttenuation),R.push(N.morphTargetsCount),R.push(N.morphAttributeCount),R.push(N.numDirLights),R.push(N.numPointLights),R.push(N.numSpotLights),R.push(N.numSpotLightMaps),R.push(N.numHemiLights),R.push(N.numRectAreaLights),R.push(N.numDirLightShadows),R.push(N.numPointLightShadows),R.push(N.numSpotLightShadows),R.push(N.numSpotLightShadowsWithMaps),R.push(N.numLightProbes),R.push(N.shadowMapType),R.push(N.toneMapping),R.push(N.numClippingPlanes),R.push(N.numClipIntersection),R.push(N.depthPacking)}function w(R,N){h.disableAll(),N.isWebGL2&&h.enable(0),N.supportsVertexTextures&&h.enable(1),N.instancing&&h.enable(2),N.instancingColor&&h.enable(3),N.matcap&&h.enable(4),N.envMap&&h.enable(5),N.normalMapObjectSpace&&h.enable(6),N.normalMapTangentSpace&&h.enable(7),N.clearcoat&&h.enable(8),N.iridescence&&h.enable(9),N.alphaTest&&h.enable(10),N.vertexColors&&h.enable(11),N.vertexAlphas&&h.enable(12),N.vertexUv1s&&h.enable(13),N.vertexUv2s&&h.enable(14),N.vertexUv3s&&h.enable(15),N.vertexTangents&&h.enable(16),N.anisotropy&&h.enable(17),N.alphaHash&&h.enable(18),N.batching&&h.enable(19),R.push(h.mask),h.disableAll(),N.fog&&h.enable(0),N.useFog&&h.enable(1),N.flatShading&&h.enable(2),N.logarithmicDepthBuffer&&h.enable(3),N.skinning&&h.enable(4),N.morphTargets&&h.enable(5),N.morphNormals&&h.enable(6),N.morphColors&&h.enable(7),N.premultipliedAlpha&&h.enable(8),N.shadowMapEnabled&&h.enable(9),N.useLegacyLights&&h.enable(10),N.doubleSided&&h.enable(11),N.flipSided&&h.enable(12),N.useDepthPacking&&h.enable(13),N.dithering&&h.enable(14),N.transmission&&h.enable(15),N.sheen&&h.enable(16),N.opaque&&h.enable(17),N.pointsUvs&&h.enable(18),N.decodeVideoTexture&&h.enable(19),R.push(h.mask)}function U(R){const N=A[R.type];let ot;if(N){const lt=na[N];ot=PM.clone(lt.uniforms)}else ot=R.uniforms;return ot}function q(R,N){let ot;for(let lt=0,_t=_.length;lt<_t;lt++){const H=_[lt];if(H.cacheKey===N){ot=H,++ot.usedTimes;break}}return ot===void 0&&(ot=new KA(o,N,R,f),_.push(ot)),ot}function B(R){if(--R.usedTimes===0){const N=_.indexOf(R);_[N]=_[_.length-1],_.pop(),R.destroy()}}function O(R){p.remove(R)}function at(){p.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:U,acquireProgram:q,releaseProgram:B,releaseShaderCache:O,programs:_,dispose:at}}function e2(){let o=new WeakMap;function n(f){let d=o.get(f);return d===void 0&&(d={},o.set(f,d)),d}function a(f){o.delete(f)}function s(f,d,h){o.get(f)[d]=h}function u(){o=new WeakMap}return{get:n,remove:a,update:s,dispose:u}}function n2(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.material.id!==n.material.id?o.material.id-n.material.id:o.z!==n.z?o.z-n.z:o.id-n.id}function O0(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.z!==n.z?n.z-o.z:o.id-n.id}function P0(){const o=[];let n=0;const a=[],s=[],u=[];function f(){n=0,a.length=0,s.length=0,u.length=0}function d(m,x,E,A,T,y){let S=o[n];return S===void 0?(S={id:m.id,object:m,geometry:x,material:E,groupOrder:A,renderOrder:m.renderOrder,z:T,group:y},o[n]=S):(S.id=m.id,S.object=m,S.geometry=x,S.material=E,S.groupOrder=A,S.renderOrder=m.renderOrder,S.z=T,S.group=y),n++,S}function h(m,x,E,A,T,y){const S=d(m,x,E,A,T,y);E.transmission>0?s.push(S):E.transparent===!0?u.push(S):a.push(S)}function p(m,x,E,A,T,y){const S=d(m,x,E,A,T,y);E.transmission>0?s.unshift(S):E.transparent===!0?u.unshift(S):a.unshift(S)}function _(m,x){a.length>1&&a.sort(m||n2),s.length>1&&s.sort(x||O0),u.length>1&&u.sort(x||O0)}function v(){for(let m=n,x=o.length;m<x;m++){const E=o[m];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:a,transmissive:s,transparent:u,init:f,push:h,unshift:p,finish:v,sort:_}}function i2(){let o=new WeakMap;function n(s,u){const f=o.get(s);let d;return f===void 0?(d=new P0,o.set(s,[d])):u>=f.length?(d=new P0,f.push(d)):d=f[u],d}function a(){o=new WeakMap}return{get:n,dispose:a}}function a2(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={direction:new st,color:new Oe};break;case"SpotLight":a={position:new st,direction:new st,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new st,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":a={direction:new st,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":a={color:new Oe,position:new st,halfWidth:new st,halfHeight:new st};break}return o[n.id]=a,a}}}function r2(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":a={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":a={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[n.id]=a,a}}}let s2=0;function o2(o,n){return(n.castShadow?2:0)-(o.castShadow?2:0)+(n.map?1:0)-(o.map?1:0)}function l2(o,n){const a=new a2,s=r2(),u={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let v=0;v<9;v++)u.probe.push(new st);const f=new st,d=new Nn,h=new Nn;function p(v,m){let x=0,E=0,A=0;for(let lt=0;lt<9;lt++)u.probe[lt].set(0,0,0);let T=0,y=0,S=0,z=0,w=0,U=0,q=0,B=0,O=0,at=0,R=0;v.sort(o2);const N=m===!0?Math.PI:1;for(let lt=0,_t=v.length;lt<_t;lt++){const H=v[lt],K=H.color,F=H.intensity,it=H.distance,tt=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)x+=K.r*F*N,E+=K.g*F*N,A+=K.b*F*N;else if(H.isLightProbe){for(let ft=0;ft<9;ft++)u.probe[ft].addScaledVector(H.sh.coefficients[ft],F);R++}else if(H.isDirectionalLight){const ft=a.get(H);if(ft.color.copy(H.color).multiplyScalar(H.intensity*N),H.castShadow){const ht=H.shadow,Mt=s.get(H);Mt.shadowBias=ht.bias,Mt.shadowNormalBias=ht.normalBias,Mt.shadowRadius=ht.radius,Mt.shadowMapSize=ht.mapSize,u.directionalShadow[T]=Mt,u.directionalShadowMap[T]=tt,u.directionalShadowMatrix[T]=H.shadow.matrix,U++}u.directional[T]=ft,T++}else if(H.isSpotLight){const ft=a.get(H);ft.position.setFromMatrixPosition(H.matrixWorld),ft.color.copy(K).multiplyScalar(F*N),ft.distance=it,ft.coneCos=Math.cos(H.angle),ft.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),ft.decay=H.decay,u.spot[S]=ft;const ht=H.shadow;if(H.map&&(u.spotLightMap[O]=H.map,O++,ht.updateMatrices(H),H.castShadow&&at++),u.spotLightMatrix[S]=ht.matrix,H.castShadow){const Mt=s.get(H);Mt.shadowBias=ht.bias,Mt.shadowNormalBias=ht.normalBias,Mt.shadowRadius=ht.radius,Mt.shadowMapSize=ht.mapSize,u.spotShadow[S]=Mt,u.spotShadowMap[S]=tt,B++}S++}else if(H.isRectAreaLight){const ft=a.get(H);ft.color.copy(K).multiplyScalar(F),ft.halfWidth.set(H.width*.5,0,0),ft.halfHeight.set(0,H.height*.5,0),u.rectArea[z]=ft,z++}else if(H.isPointLight){const ft=a.get(H);if(ft.color.copy(H.color).multiplyScalar(H.intensity*N),ft.distance=H.distance,ft.decay=H.decay,H.castShadow){const ht=H.shadow,Mt=s.get(H);Mt.shadowBias=ht.bias,Mt.shadowNormalBias=ht.normalBias,Mt.shadowRadius=ht.radius,Mt.shadowMapSize=ht.mapSize,Mt.shadowCameraNear=ht.camera.near,Mt.shadowCameraFar=ht.camera.far,u.pointShadow[y]=Mt,u.pointShadowMap[y]=tt,u.pointShadowMatrix[y]=H.shadow.matrix,q++}u.point[y]=ft,y++}else if(H.isHemisphereLight){const ft=a.get(H);ft.skyColor.copy(H.color).multiplyScalar(F*N),ft.groundColor.copy(H.groundColor).multiplyScalar(F*N),u.hemi[w]=ft,w++}}z>0&&(n.isWebGL2?o.has("OES_texture_float_linear")===!0?(u.rectAreaLTC1=Ut.LTC_FLOAT_1,u.rectAreaLTC2=Ut.LTC_FLOAT_2):(u.rectAreaLTC1=Ut.LTC_HALF_1,u.rectAreaLTC2=Ut.LTC_HALF_2):o.has("OES_texture_float_linear")===!0?(u.rectAreaLTC1=Ut.LTC_FLOAT_1,u.rectAreaLTC2=Ut.LTC_FLOAT_2):o.has("OES_texture_half_float_linear")===!0?(u.rectAreaLTC1=Ut.LTC_HALF_1,u.rectAreaLTC2=Ut.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),u.ambient[0]=x,u.ambient[1]=E,u.ambient[2]=A;const ot=u.hash;(ot.directionalLength!==T||ot.pointLength!==y||ot.spotLength!==S||ot.rectAreaLength!==z||ot.hemiLength!==w||ot.numDirectionalShadows!==U||ot.numPointShadows!==q||ot.numSpotShadows!==B||ot.numSpotMaps!==O||ot.numLightProbes!==R)&&(u.directional.length=T,u.spot.length=S,u.rectArea.length=z,u.point.length=y,u.hemi.length=w,u.directionalShadow.length=U,u.directionalShadowMap.length=U,u.pointShadow.length=q,u.pointShadowMap.length=q,u.spotShadow.length=B,u.spotShadowMap.length=B,u.directionalShadowMatrix.length=U,u.pointShadowMatrix.length=q,u.spotLightMatrix.length=B+O-at,u.spotLightMap.length=O,u.numSpotLightShadowsWithMaps=at,u.numLightProbes=R,ot.directionalLength=T,ot.pointLength=y,ot.spotLength=S,ot.rectAreaLength=z,ot.hemiLength=w,ot.numDirectionalShadows=U,ot.numPointShadows=q,ot.numSpotShadows=B,ot.numSpotMaps=O,ot.numLightProbes=R,u.version=s2++)}function _(v,m){let x=0,E=0,A=0,T=0,y=0;const S=m.matrixWorldInverse;for(let z=0,w=v.length;z<w;z++){const U=v[z];if(U.isDirectionalLight){const q=u.directional[x];q.direction.setFromMatrixPosition(U.matrixWorld),f.setFromMatrixPosition(U.target.matrixWorld),q.direction.sub(f),q.direction.transformDirection(S),x++}else if(U.isSpotLight){const q=u.spot[A];q.position.setFromMatrixPosition(U.matrixWorld),q.position.applyMatrix4(S),q.direction.setFromMatrixPosition(U.matrixWorld),f.setFromMatrixPosition(U.target.matrixWorld),q.direction.sub(f),q.direction.transformDirection(S),A++}else if(U.isRectAreaLight){const q=u.rectArea[T];q.position.setFromMatrixPosition(U.matrixWorld),q.position.applyMatrix4(S),h.identity(),d.copy(U.matrixWorld),d.premultiply(S),h.extractRotation(d),q.halfWidth.set(U.width*.5,0,0),q.halfHeight.set(0,U.height*.5,0),q.halfWidth.applyMatrix4(h),q.halfHeight.applyMatrix4(h),T++}else if(U.isPointLight){const q=u.point[E];q.position.setFromMatrixPosition(U.matrixWorld),q.position.applyMatrix4(S),E++}else if(U.isHemisphereLight){const q=u.hemi[y];q.direction.setFromMatrixPosition(U.matrixWorld),q.direction.transformDirection(S),y++}}}return{setup:p,setupView:_,state:u}}function z0(o,n){const a=new l2(o,n),s=[],u=[];function f(){s.length=0,u.length=0}function d(m){s.push(m)}function h(m){u.push(m)}function p(m){a.setup(s,m)}function _(m){a.setupView(s,m)}return{init:f,state:{lightsArray:s,shadowsArray:u,lights:a},setupLights:p,setupLightsView:_,pushLight:d,pushShadow:h}}function u2(o,n){let a=new WeakMap;function s(f,d=0){const h=a.get(f);let p;return h===void 0?(p=new z0(o,n),a.set(f,[p])):d>=h.length?(p=new z0(o,n),h.push(p)):p=h[d],p}function u(){a=new WeakMap}return{get:s,dispose:u}}class c2 extends Sc{constructor(n){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class f2 extends Sc{constructor(n){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}const h2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d2=`uniform sampler2D shadow_pass;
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
}`;function p2(o,n,a){let s=new dS;const u=new Ie,f=new Ie,d=new Ln,h=new c2({depthPacking:sM}),p=new f2,_={},v=a.maxTextureSize,m={[Ca]:In,[In]:Ca,[ba]:ba},x=new Zr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:h2,fragmentShader:d2}),E=x.clone();E.defines.HORIZONTAL_PASS=1;const A=new Da;A.setAttribute("position",new ia(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Dn(A,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=W0;let S=this.type;this.render=function(B,O,at){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||B.length===0)return;const R=o.getRenderTarget(),N=o.getActiveCubeFace(),ot=o.getActiveMipmapLevel(),lt=o.state;lt.setBlending(fr),lt.buffers.color.setClear(1,1,1,1),lt.buffers.depth.setTest(!0),lt.setScissorTest(!1);const _t=S!==Ta&&this.type===Ta,H=S===Ta&&this.type!==Ta;for(let K=0,F=B.length;K<F;K++){const it=B[K],tt=it.shadow;if(tt===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;u.copy(tt.mapSize);const ft=tt.getFrameExtents();if(u.multiply(ft),f.copy(tt.mapSize),(u.x>v||u.y>v)&&(u.x>v&&(f.x=Math.floor(v/ft.x),u.x=f.x*ft.x,tt.mapSize.x=f.x),u.y>v&&(f.y=Math.floor(v/ft.y),u.y=f.y*ft.y,tt.mapSize.y=f.y)),tt.map===null||_t===!0||H===!0){const Mt=this.type!==Ta?{minFilter:qn,magFilter:qn}:{};tt.map!==null&&tt.map.dispose(),tt.map=new jr(u.x,u.y,Mt),tt.map.texture.name=it.name+".shadowMap",tt.camera.updateProjectionMatrix()}o.setRenderTarget(tt.map),o.clear();const ht=tt.getViewportCount();for(let Mt=0;Mt<ht;Mt++){const bt=tt.getViewport(Mt);d.set(f.x*bt.x,f.y*bt.y,f.x*bt.z,f.y*bt.w),lt.viewport(d),tt.updateMatrices(it,Mt),s=tt.getFrustum(),U(O,at,tt.camera,it,this.type)}tt.isPointLightShadow!==!0&&this.type===Ta&&z(tt,at),tt.needsUpdate=!1}S=this.type,y.needsUpdate=!1,o.setRenderTarget(R,N,ot)};function z(B,O){const at=n.update(T);x.defines.VSM_SAMPLES!==B.blurSamples&&(x.defines.VSM_SAMPLES=B.blurSamples,E.defines.VSM_SAMPLES=B.blurSamples,x.needsUpdate=!0,E.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new jr(u.x,u.y)),x.uniforms.shadow_pass.value=B.map.texture,x.uniforms.resolution.value=B.mapSize,x.uniforms.radius.value=B.radius,o.setRenderTarget(B.mapPass),o.clear(),o.renderBufferDirect(O,null,at,x,T,null),E.uniforms.shadow_pass.value=B.mapPass.texture,E.uniforms.resolution.value=B.mapSize,E.uniforms.radius.value=B.radius,o.setRenderTarget(B.map),o.clear(),o.renderBufferDirect(O,null,at,E,T,null)}function w(B,O,at,R){let N=null;const ot=at.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(ot!==void 0)N=ot;else if(N=at.isPointLight===!0?p:h,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){const lt=N.uuid,_t=O.uuid;let H=_[lt];H===void 0&&(H={},_[lt]=H);let K=H[_t];K===void 0&&(K=N.clone(),H[_t]=K,O.addEventListener("dispose",q)),N=K}if(N.visible=O.visible,N.wireframe=O.wireframe,R===Ta?N.side=O.shadowSide!==null?O.shadowSide:O.side:N.side=O.shadowSide!==null?O.shadowSide:m[O.side],N.alphaMap=O.alphaMap,N.alphaTest=O.alphaTest,N.map=O.map,N.clipShadows=O.clipShadows,N.clippingPlanes=O.clippingPlanes,N.clipIntersection=O.clipIntersection,N.displacementMap=O.displacementMap,N.displacementScale=O.displacementScale,N.displacementBias=O.displacementBias,N.wireframeLinewidth=O.wireframeLinewidth,N.linewidth=O.linewidth,at.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const lt=o.properties.get(N);lt.light=at}return N}function U(B,O,at,R,N){if(B.visible===!1)return;if(B.layers.test(O.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&N===Ta)&&(!B.frustumCulled||s.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,B.matrixWorld);const _t=n.update(B),H=B.material;if(Array.isArray(H)){const K=_t.groups;for(let F=0,it=K.length;F<it;F++){const tt=K[F],ft=H[tt.materialIndex];if(ft&&ft.visible){const ht=w(B,ft,R,N);B.onBeforeShadow(o,B,O,at,_t,ht,tt),o.renderBufferDirect(at,null,_t,ht,B,tt),B.onAfterShadow(o,B,O,at,_t,ht,tt)}}}else if(H.visible){const K=w(B,H,R,N);B.onBeforeShadow(o,B,O,at,_t,K,null),o.renderBufferDirect(at,null,_t,K,B,null),B.onAfterShadow(o,B,O,at,_t,K,null)}}const lt=B.children;for(let _t=0,H=lt.length;_t<H;_t++)U(lt[_t],O,at,R,N)}function q(B){B.target.removeEventListener("dispose",q);for(const at in _){const R=_[at],N=B.target.uuid;N in R&&(R[N].dispose(),delete R[N])}}}function m2(o,n,a){const s=a.isWebGL2;function u(){let G=!1;const Nt=new Ln;let Rt=null;const te=new Ln(0,0,0,0);return{setMask:function(Yt){Rt!==Yt&&!G&&(o.colorMask(Yt,Yt,Yt,Yt),Rt=Yt)},setLocked:function(Yt){G=Yt},setClear:function(Yt,Pe,Ne,Ze,Le){Le===!0&&(Yt*=Ze,Pe*=Ze,Ne*=Ze),Nt.set(Yt,Pe,Ne,Ze),te.equals(Nt)===!1&&(o.clearColor(Yt,Pe,Ne,Ze),te.copy(Nt))},reset:function(){G=!1,Rt=null,te.set(-1,0,0,0)}}}function f(){let G=!1,Nt=null,Rt=null,te=null;return{setTest:function(Yt){Yt?Pt(o.DEPTH_TEST):wt(o.DEPTH_TEST)},setMask:function(Yt){Nt!==Yt&&!G&&(o.depthMask(Yt),Nt=Yt)},setFunc:function(Yt){if(Rt!==Yt){switch(Yt){case PE:o.depthFunc(o.NEVER);break;case zE:o.depthFunc(o.ALWAYS);break;case BE:o.depthFunc(o.LESS);break;case uc:o.depthFunc(o.LEQUAL);break;case IE:o.depthFunc(o.EQUAL);break;case HE:o.depthFunc(o.GEQUAL);break;case FE:o.depthFunc(o.GREATER);break;case GE:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Rt=Yt}},setLocked:function(Yt){G=Yt},setClear:function(Yt){te!==Yt&&(o.clearDepth(Yt),te=Yt)},reset:function(){G=!1,Nt=null,Rt=null,te=null}}}function d(){let G=!1,Nt=null,Rt=null,te=null,Yt=null,Pe=null,Ne=null,Ze=null,Le=null;return{setTest:function(Te){G||(Te?Pt(o.STENCIL_TEST):wt(o.STENCIL_TEST))},setMask:function(Te){Nt!==Te&&!G&&(o.stencilMask(Te),Nt=Te)},setFunc:function(Te,ze,Un){(Rt!==Te||te!==ze||Yt!==Un)&&(o.stencilFunc(Te,ze,Un),Rt=Te,te=ze,Yt=Un)},setOp:function(Te,ze,Un){(Pe!==Te||Ne!==ze||Ze!==Un)&&(o.stencilOp(Te,ze,Un),Pe=Te,Ne=ze,Ze=Un)},setLocked:function(Te){G=Te},setClear:function(Te){Le!==Te&&(o.clearStencil(Te),Le=Te)},reset:function(){G=!1,Nt=null,Rt=null,te=null,Yt=null,Pe=null,Ne=null,Ze=null,Le=null}}}const h=new u,p=new f,_=new d,v=new WeakMap,m=new WeakMap;let x={},E={},A=new WeakMap,T=[],y=null,S=!1,z=null,w=null,U=null,q=null,B=null,O=null,at=null,R=new Oe(0,0,0),N=0,ot=!1,lt=null,_t=null,H=null,K=null,F=null;const it=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let tt=!1,ft=0;const ht=o.getParameter(o.VERSION);ht.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(ht)[1]),tt=ft>=1):ht.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(ht)[1]),tt=ft>=2);let Mt=null,bt={};const ct=o.getParameter(o.SCISSOR_BOX),D=o.getParameter(o.VIEWPORT),Q=new Ln().fromArray(ct),St=new Ln().fromArray(D);function vt(G,Nt,Rt,te){const Yt=new Uint8Array(4),Pe=o.createTexture();o.bindTexture(G,Pe),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Ne=0;Ne<Rt;Ne++)s&&(G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY)?o.texImage3D(Nt,0,o.RGBA,1,1,te,0,o.RGBA,o.UNSIGNED_BYTE,Yt):o.texImage2D(Nt+Ne,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Yt);return Pe}const Ot={};Ot[o.TEXTURE_2D]=vt(o.TEXTURE_2D,o.TEXTURE_2D,1),Ot[o.TEXTURE_CUBE_MAP]=vt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),s&&(Ot[o.TEXTURE_2D_ARRAY]=vt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Ot[o.TEXTURE_3D]=vt(o.TEXTURE_3D,o.TEXTURE_3D,1,1)),h.setClear(0,0,0,1),p.setClear(1),_.setClear(0),Pt(o.DEPTH_TEST),p.setFunc(uc),Ft(!1),L(_v),Pt(o.CULL_FACE),It(fr);function Pt(G){x[G]!==!0&&(o.enable(G),x[G]=!0)}function wt(G){x[G]!==!1&&(o.disable(G),x[G]=!1)}function Tt(G,Nt){return E[G]!==Nt?(o.bindFramebuffer(G,Nt),E[G]=Nt,s&&(G===o.DRAW_FRAMEBUFFER&&(E[o.FRAMEBUFFER]=Nt),G===o.FRAMEBUFFER&&(E[o.DRAW_FRAMEBUFFER]=Nt)),!0):!1}function X(G,Nt){let Rt=T,te=!1;if(G)if(Rt=A.get(Nt),Rt===void 0&&(Rt=[],A.set(Nt,Rt)),G.isWebGLMultipleRenderTargets){const Yt=G.texture;if(Rt.length!==Yt.length||Rt[0]!==o.COLOR_ATTACHMENT0){for(let Pe=0,Ne=Yt.length;Pe<Ne;Pe++)Rt[Pe]=o.COLOR_ATTACHMENT0+Pe;Rt.length=Yt.length,te=!0}}else Rt[0]!==o.COLOR_ATTACHMENT0&&(Rt[0]=o.COLOR_ATTACHMENT0,te=!0);else Rt[0]!==o.BACK&&(Rt[0]=o.BACK,te=!0);te&&(a.isWebGL2?o.drawBuffers(Rt):n.get("WEBGL_draw_buffers").drawBuffersWEBGL(Rt))}function je(G){return y!==G?(o.useProgram(G),y=G,!0):!1}const Zt={[Gr]:o.FUNC_ADD,[xE]:o.FUNC_SUBTRACT,[yE]:o.FUNC_REVERSE_SUBTRACT};if(s)Zt[yv]=o.MIN,Zt[Ev]=o.MAX;else{const G=n.get("EXT_blend_minmax");G!==null&&(Zt[yv]=G.MIN_EXT,Zt[Ev]=G.MAX_EXT)}const Qt={[EE]:o.ZERO,[ME]:o.ONE,[TE]:o.SRC_COLOR,[Od]:o.SRC_ALPHA,[DE]:o.SRC_ALPHA_SATURATE,[CE]:o.DST_COLOR,[AE]:o.DST_ALPHA,[bE]:o.ONE_MINUS_SRC_COLOR,[Pd]:o.ONE_MINUS_SRC_ALPHA,[wE]:o.ONE_MINUS_DST_COLOR,[RE]:o.ONE_MINUS_DST_ALPHA,[LE]:o.CONSTANT_COLOR,[NE]:o.ONE_MINUS_CONSTANT_COLOR,[UE]:o.CONSTANT_ALPHA,[OE]:o.ONE_MINUS_CONSTANT_ALPHA};function It(G,Nt,Rt,te,Yt,Pe,Ne,Ze,Le,Te){if(G===fr){S===!0&&(wt(o.BLEND),S=!1);return}if(S===!1&&(Pt(o.BLEND),S=!0),G!==SE){if(G!==z||Te!==ot){if((w!==Gr||B!==Gr)&&(o.blendEquation(o.FUNC_ADD),w=Gr,B=Gr),Te)switch(G){case io:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case vv:o.blendFunc(o.ONE,o.ONE);break;case Sv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case xv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case io:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case vv:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Sv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case xv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}U=null,q=null,O=null,at=null,R.set(0,0,0),N=0,z=G,ot=Te}return}Yt=Yt||Nt,Pe=Pe||Rt,Ne=Ne||te,(Nt!==w||Yt!==B)&&(o.blendEquationSeparate(Zt[Nt],Zt[Yt]),w=Nt,B=Yt),(Rt!==U||te!==q||Pe!==O||Ne!==at)&&(o.blendFuncSeparate(Qt[Rt],Qt[te],Qt[Pe],Qt[Ne]),U=Rt,q=te,O=Pe,at=Ne),(Ze.equals(R)===!1||Le!==N)&&(o.blendColor(Ze.r,Ze.g,Ze.b,Le),R.copy(Ze),N=Le),z=G,ot=!1}function fe(G,Nt){G.side===ba?wt(o.CULL_FACE):Pt(o.CULL_FACE);let Rt=G.side===In;Nt&&(Rt=!Rt),Ft(Rt),G.blending===io&&G.transparent===!1?It(fr):It(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),p.setFunc(G.depthFunc),p.setTest(G.depthTest),p.setMask(G.depthWrite),h.setMask(G.colorWrite);const te=G.stencilWrite;_.setTest(te),te&&(_.setMask(G.stencilWriteMask),_.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),_.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Z(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Pt(o.SAMPLE_ALPHA_TO_COVERAGE):wt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(G){lt!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),lt=G)}function L(G){G!==gE?(Pt(o.CULL_FACE),G!==_t&&(G===_v?o.cullFace(o.BACK):G===_E?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):wt(o.CULL_FACE),_t=G}function b(G){G!==H&&(tt&&o.lineWidth(G),H=G)}function Z(G,Nt,Rt){G?(Pt(o.POLYGON_OFFSET_FILL),(K!==Nt||F!==Rt)&&(o.polygonOffset(Nt,Rt),K=Nt,F=Rt)):wt(o.POLYGON_OFFSET_FILL)}function xt(G){G?Pt(o.SCISSOR_TEST):wt(o.SCISSOR_TEST)}function gt(G){G===void 0&&(G=o.TEXTURE0+it-1),Mt!==G&&(o.activeTexture(G),Mt=G)}function mt(G,Nt,Rt){Rt===void 0&&(Mt===null?Rt=o.TEXTURE0+it-1:Rt=Mt);let te=bt[Rt];te===void 0&&(te={type:void 0,texture:void 0},bt[Rt]=te),(te.type!==G||te.texture!==Nt)&&(Mt!==Rt&&(o.activeTexture(Rt),Mt=Rt),o.bindTexture(G,Nt||Ot[G]),te.type=G,te.texture=Nt)}function Bt(){const G=bt[Mt];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Lt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Gt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Jt(){try{o.texSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ie(){try{o.texSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Et(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ve(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function he(){try{o.texStorage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $t(){try{o.texStorage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qt(){try{o.texImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Vt(){try{o.texImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function oe(G){Q.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),Q.copy(G))}function we(G){St.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),St.copy(G))}function Se(G,Nt){let Rt=m.get(Nt);Rt===void 0&&(Rt=new WeakMap,m.set(Nt,Rt));let te=Rt.get(G);te===void 0&&(te=o.getUniformBlockIndex(Nt,G.name),Rt.set(G,te))}function Kt(G,Nt){const te=m.get(Nt).get(G);v.get(Nt)!==te&&(o.uniformBlockBinding(Nt,te,G.__bindingPointIndex),v.set(Nt,te))}function At(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),s===!0&&(o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null)),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),x={},Mt=null,bt={},E={},A=new WeakMap,T=[],y=null,S=!1,z=null,w=null,U=null,q=null,B=null,O=null,at=null,R=new Oe(0,0,0),N=0,ot=!1,lt=null,_t=null,H=null,K=null,F=null,Q.set(0,0,o.canvas.width,o.canvas.height),St.set(0,0,o.canvas.width,o.canvas.height),h.reset(),p.reset(),_.reset()}return{buffers:{color:h,depth:p,stencil:_},enable:Pt,disable:wt,bindFramebuffer:Tt,drawBuffers:X,useProgram:je,setBlending:It,setMaterial:fe,setFlipSided:Ft,setCullFace:L,setLineWidth:b,setPolygonOffset:Z,setScissorTest:xt,activeTexture:gt,bindTexture:mt,unbindTexture:Bt,compressedTexImage2D:Lt,compressedTexImage3D:Gt,texImage2D:qt,texImage3D:Vt,updateUBOMapping:Se,uniformBlockBinding:Kt,texStorage2D:he,texStorage3D:$t,texSubImage2D:Jt,texSubImage3D:ie,compressedTexSubImage2D:Et,compressedTexSubImage3D:ve,scissor:oe,viewport:we,reset:At}}function g2(o,n,a,s,u,f,d){const h=u.isWebGL2,p=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,_=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),v=new WeakMap;let m;const x=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(L,b){return E?new OffscreenCanvas(L,b):dl("canvas")}function T(L,b,Z,xt){let gt=1;if((L.width>xt||L.height>xt)&&(gt=xt/Math.max(L.width,L.height)),gt<1||b===!0)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap){const mt=b?Vd:Math.floor,Bt=mt(gt*L.width),Lt=mt(gt*L.height);m===void 0&&(m=A(Bt,Lt));const Gt=Z?A(Bt,Lt):m;return Gt.width=Bt,Gt.height=Lt,Gt.getContext("2d").drawImage(L,0,0,Bt,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+Bt+"x"+Lt+")."),Gt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),L;return L}function y(L){return Jv(L.width)&&Jv(L.height)}function S(L){return h?!1:L.wrapS!==Gi||L.wrapT!==Gi||L.minFilter!==qn&&L.minFilter!==Ri}function z(L,b){return L.generateMipmaps&&b&&L.minFilter!==qn&&L.minFilter!==Ri}function w(L){o.generateMipmap(L)}function U(L,b,Z,xt,gt=!1){if(h===!1)return b;if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let mt=b;if(b===o.RED&&(Z===o.FLOAT&&(mt=o.R32F),Z===o.HALF_FLOAT&&(mt=o.R16F),Z===o.UNSIGNED_BYTE&&(mt=o.R8)),b===o.RED_INTEGER&&(Z===o.UNSIGNED_BYTE&&(mt=o.R8UI),Z===o.UNSIGNED_SHORT&&(mt=o.R16UI),Z===o.UNSIGNED_INT&&(mt=o.R32UI),Z===o.BYTE&&(mt=o.R8I),Z===o.SHORT&&(mt=o.R16I),Z===o.INT&&(mt=o.R32I)),b===o.RG&&(Z===o.FLOAT&&(mt=o.RG32F),Z===o.HALF_FLOAT&&(mt=o.RG16F),Z===o.UNSIGNED_BYTE&&(mt=o.RG8)),b===o.RGBA){const Bt=gt?cc:Ye.getTransfer(xt);Z===o.FLOAT&&(mt=o.RGBA32F),Z===o.HALF_FLOAT&&(mt=o.RGBA16F),Z===o.UNSIGNED_BYTE&&(mt=Bt===en?o.SRGB8_ALPHA8:o.RGBA8),Z===o.UNSIGNED_SHORT_4_4_4_4&&(mt=o.RGBA4),Z===o.UNSIGNED_SHORT_5_5_5_1&&(mt=o.RGB5_A1)}return(mt===o.R16F||mt===o.R32F||mt===o.RG16F||mt===o.RG32F||mt===o.RGBA16F||mt===o.RGBA32F)&&n.get("EXT_color_buffer_float"),mt}function q(L,b,Z){return z(L,Z)===!0||L.isFramebufferTexture&&L.minFilter!==qn&&L.minFilter!==Ri?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function B(L){return L===qn||L===Mv||L===Jh?o.NEAREST:o.LINEAR}function O(L){const b=L.target;b.removeEventListener("dispose",O),R(b),b.isVideoTexture&&v.delete(b)}function at(L){const b=L.target;b.removeEventListener("dispose",at),ot(b)}function R(L){const b=s.get(L);if(b.__webglInit===void 0)return;const Z=L.source,xt=x.get(Z);if(xt){const gt=xt[b.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&N(L),Object.keys(xt).length===0&&x.delete(Z)}s.remove(L)}function N(L){const b=s.get(L);o.deleteTexture(b.__webglTexture);const Z=L.source,xt=x.get(Z);delete xt[b.__cacheKey],d.memory.textures--}function ot(L){const b=L.texture,Z=s.get(L),xt=s.get(b);if(xt.__webglTexture!==void 0&&(o.deleteTexture(xt.__webglTexture),d.memory.textures--),L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(Z.__webglFramebuffer[gt]))for(let mt=0;mt<Z.__webglFramebuffer[gt].length;mt++)o.deleteFramebuffer(Z.__webglFramebuffer[gt][mt]);else o.deleteFramebuffer(Z.__webglFramebuffer[gt]);Z.__webglDepthbuffer&&o.deleteRenderbuffer(Z.__webglDepthbuffer[gt])}else{if(Array.isArray(Z.__webglFramebuffer))for(let gt=0;gt<Z.__webglFramebuffer.length;gt++)o.deleteFramebuffer(Z.__webglFramebuffer[gt]);else o.deleteFramebuffer(Z.__webglFramebuffer);if(Z.__webglDepthbuffer&&o.deleteRenderbuffer(Z.__webglDepthbuffer),Z.__webglMultisampledFramebuffer&&o.deleteFramebuffer(Z.__webglMultisampledFramebuffer),Z.__webglColorRenderbuffer)for(let gt=0;gt<Z.__webglColorRenderbuffer.length;gt++)Z.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(Z.__webglColorRenderbuffer[gt]);Z.__webglDepthRenderbuffer&&o.deleteRenderbuffer(Z.__webglDepthRenderbuffer)}if(L.isWebGLMultipleRenderTargets)for(let gt=0,mt=b.length;gt<mt;gt++){const Bt=s.get(b[gt]);Bt.__webglTexture&&(o.deleteTexture(Bt.__webglTexture),d.memory.textures--),s.remove(b[gt])}s.remove(b),s.remove(L)}let lt=0;function _t(){lt=0}function H(){const L=lt;return L>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+u.maxTextures),lt+=1,L}function K(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function F(L,b){const Z=s.get(L);if(L.isVideoTexture&&fe(L),L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){const xt=L.image;if(xt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(Z,L,b);return}}a.bindTexture(o.TEXTURE_2D,Z.__webglTexture,o.TEXTURE0+b)}function it(L,b){const Z=s.get(L);if(L.version>0&&Z.__version!==L.version){Q(Z,L,b);return}a.bindTexture(o.TEXTURE_2D_ARRAY,Z.__webglTexture,o.TEXTURE0+b)}function tt(L,b){const Z=s.get(L);if(L.version>0&&Z.__version!==L.version){Q(Z,L,b);return}a.bindTexture(o.TEXTURE_3D,Z.__webglTexture,o.TEXTURE0+b)}function ft(L,b){const Z=s.get(L);if(L.version>0&&Z.__version!==L.version){St(Z,L,b);return}a.bindTexture(o.TEXTURE_CUBE_MAP,Z.__webglTexture,o.TEXTURE0+b)}const ht={[Id]:o.REPEAT,[Gi]:o.CLAMP_TO_EDGE,[Hd]:o.MIRRORED_REPEAT},Mt={[qn]:o.NEAREST,[Mv]:o.NEAREST_MIPMAP_NEAREST,[Jh]:o.NEAREST_MIPMAP_LINEAR,[Ri]:o.LINEAR,[KE]:o.LINEAR_MIPMAP_NEAREST,[fl]:o.LINEAR_MIPMAP_LINEAR},bt={[uM]:o.NEVER,[mM]:o.ALWAYS,[cM]:o.LESS,[eS]:o.LEQUAL,[fM]:o.EQUAL,[pM]:o.GEQUAL,[hM]:o.GREATER,[dM]:o.NOTEQUAL};function ct(L,b,Z){if(Z?(o.texParameteri(L,o.TEXTURE_WRAP_S,ht[b.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,ht[b.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,ht[b.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,Mt[b.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,Mt[b.minFilter])):(o.texParameteri(L,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(L,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,o.CLAMP_TO_EDGE),(b.wrapS!==Gi||b.wrapT!==Gi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),o.texParameteri(L,o.TEXTURE_MAG_FILTER,B(b.magFilter)),o.texParameteri(L,o.TEXTURE_MIN_FILTER,B(b.minFilter)),b.minFilter!==qn&&b.minFilter!==Ri&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,bt[b.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){const xt=n.get("EXT_texture_filter_anisotropic");if(b.magFilter===qn||b.minFilter!==Jh&&b.minFilter!==fl||b.type===cr&&n.has("OES_texture_float_linear")===!1||h===!1&&b.type===hl&&n.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||s.get(b).__currentAnisotropy)&&(o.texParameterf(L,xt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,u.getMaxAnisotropy())),s.get(b).__currentAnisotropy=b.anisotropy)}}function D(L,b){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",O));const xt=b.source;let gt=x.get(xt);gt===void 0&&(gt={},x.set(xt,gt));const mt=K(b);if(mt!==L.__cacheKey){gt[mt]===void 0&&(gt[mt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,Z=!0),gt[mt].usedTimes++;const Bt=gt[L.__cacheKey];Bt!==void 0&&(gt[L.__cacheKey].usedTimes--,Bt.usedTimes===0&&N(b)),L.__cacheKey=mt,L.__webglTexture=gt[mt].texture}return Z}function Q(L,b,Z){let xt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(xt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(xt=o.TEXTURE_3D);const gt=D(L,b),mt=b.source;a.bindTexture(xt,L.__webglTexture,o.TEXTURE0+Z);const Bt=s.get(mt);if(mt.version!==Bt.__version||gt===!0){a.activeTexture(o.TEXTURE0+Z);const Lt=Ye.getPrimaries(Ye.workingColorSpace),Gt=b.colorSpace===wi?null:Ye.getPrimaries(b.colorSpace),Jt=b.colorSpace===wi||Lt===Gt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);const ie=S(b)&&y(b.image)===!1;let Et=T(b.image,ie,!1,u.maxTextureSize);Et=Ft(b,Et);const ve=y(Et)||h,he=f.convert(b.format,b.colorSpace);let $t=f.convert(b.type),qt=U(b.internalFormat,he,$t,b.colorSpace,b.isVideoTexture);ct(xt,b,ve);let Vt;const oe=b.mipmaps,we=h&&b.isVideoTexture!==!0&&qt!==$0,Se=Bt.__version===void 0||gt===!0,Kt=q(b,Et,ve);if(b.isDepthTexture)qt=o.DEPTH_COMPONENT,h?b.type===cr?qt=o.DEPTH_COMPONENT32F:b.type===ur?qt=o.DEPTH_COMPONENT24:b.type===Wr?qt=o.DEPTH24_STENCIL8:qt=o.DEPTH_COMPONENT16:b.type===cr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===qr&&qt===o.DEPTH_COMPONENT&&b.type!==Yd&&b.type!==ur&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=ur,$t=f.convert(b.type)),b.format===oo&&qt===o.DEPTH_COMPONENT&&(qt=o.DEPTH_STENCIL,b.type!==Wr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Wr,$t=f.convert(b.type))),Se&&(we?a.texStorage2D(o.TEXTURE_2D,1,qt,Et.width,Et.height):a.texImage2D(o.TEXTURE_2D,0,qt,Et.width,Et.height,0,he,$t,null));else if(b.isDataTexture)if(oe.length>0&&ve){we&&Se&&a.texStorage2D(o.TEXTURE_2D,Kt,qt,oe[0].width,oe[0].height);for(let At=0,G=oe.length;At<G;At++)Vt=oe[At],we?a.texSubImage2D(o.TEXTURE_2D,At,0,0,Vt.width,Vt.height,he,$t,Vt.data):a.texImage2D(o.TEXTURE_2D,At,qt,Vt.width,Vt.height,0,he,$t,Vt.data);b.generateMipmaps=!1}else we?(Se&&a.texStorage2D(o.TEXTURE_2D,Kt,qt,Et.width,Et.height),a.texSubImage2D(o.TEXTURE_2D,0,0,0,Et.width,Et.height,he,$t,Et.data)):a.texImage2D(o.TEXTURE_2D,0,qt,Et.width,Et.height,0,he,$t,Et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){we&&Se&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Kt,qt,oe[0].width,oe[0].height,Et.depth);for(let At=0,G=oe.length;At<G;At++)Vt=oe[At],b.format!==Vi?he!==null?we?a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,0,Vt.width,Vt.height,Et.depth,he,Vt.data,0,0):a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,At,qt,Vt.width,Vt.height,Et.depth,0,Vt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?a.texSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,0,Vt.width,Vt.height,Et.depth,he,$t,Vt.data):a.texImage3D(o.TEXTURE_2D_ARRAY,At,qt,Vt.width,Vt.height,Et.depth,0,he,$t,Vt.data)}else{we&&Se&&a.texStorage2D(o.TEXTURE_2D,Kt,qt,oe[0].width,oe[0].height);for(let At=0,G=oe.length;At<G;At++)Vt=oe[At],b.format!==Vi?he!==null?we?a.compressedTexSubImage2D(o.TEXTURE_2D,At,0,0,Vt.width,Vt.height,he,Vt.data):a.compressedTexImage2D(o.TEXTURE_2D,At,qt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?a.texSubImage2D(o.TEXTURE_2D,At,0,0,Vt.width,Vt.height,he,$t,Vt.data):a.texImage2D(o.TEXTURE_2D,At,qt,Vt.width,Vt.height,0,he,$t,Vt.data)}else if(b.isDataArrayTexture)we?(Se&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Kt,qt,Et.width,Et.height,Et.depth),a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,he,$t,Et.data)):a.texImage3D(o.TEXTURE_2D_ARRAY,0,qt,Et.width,Et.height,Et.depth,0,he,$t,Et.data);else if(b.isData3DTexture)we?(Se&&a.texStorage3D(o.TEXTURE_3D,Kt,qt,Et.width,Et.height,Et.depth),a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,he,$t,Et.data)):a.texImage3D(o.TEXTURE_3D,0,qt,Et.width,Et.height,Et.depth,0,he,$t,Et.data);else if(b.isFramebufferTexture){if(Se)if(we)a.texStorage2D(o.TEXTURE_2D,Kt,qt,Et.width,Et.height);else{let At=Et.width,G=Et.height;for(let Nt=0;Nt<Kt;Nt++)a.texImage2D(o.TEXTURE_2D,Nt,qt,At,G,0,he,$t,null),At>>=1,G>>=1}}else if(oe.length>0&&ve){we&&Se&&a.texStorage2D(o.TEXTURE_2D,Kt,qt,oe[0].width,oe[0].height);for(let At=0,G=oe.length;At<G;At++)Vt=oe[At],we?a.texSubImage2D(o.TEXTURE_2D,At,0,0,he,$t,Vt):a.texImage2D(o.TEXTURE_2D,At,qt,he,$t,Vt);b.generateMipmaps=!1}else we?(Se&&a.texStorage2D(o.TEXTURE_2D,Kt,qt,Et.width,Et.height),a.texSubImage2D(o.TEXTURE_2D,0,0,0,he,$t,Et)):a.texImage2D(o.TEXTURE_2D,0,qt,he,$t,Et);z(b,ve)&&w(xt),Bt.__version=mt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function St(L,b,Z){if(b.image.length!==6)return;const xt=D(L,b),gt=b.source;a.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+Z);const mt=s.get(gt);if(gt.version!==mt.__version||xt===!0){a.activeTexture(o.TEXTURE0+Z);const Bt=Ye.getPrimaries(Ye.workingColorSpace),Lt=b.colorSpace===wi?null:Ye.getPrimaries(b.colorSpace),Gt=b.colorSpace===wi||Bt===Lt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);const Jt=b.isCompressedTexture||b.image[0].isCompressedTexture,ie=b.image[0]&&b.image[0].isDataTexture,Et=[];for(let At=0;At<6;At++)!Jt&&!ie?Et[At]=T(b.image[At],!1,!0,u.maxCubemapSize):Et[At]=ie?b.image[At].image:b.image[At],Et[At]=Ft(b,Et[At]);const ve=Et[0],he=y(ve)||h,$t=f.convert(b.format,b.colorSpace),qt=f.convert(b.type),Vt=U(b.internalFormat,$t,qt,b.colorSpace),oe=h&&b.isVideoTexture!==!0,we=mt.__version===void 0||xt===!0;let Se=q(b,ve,he);ct(o.TEXTURE_CUBE_MAP,b,he);let Kt;if(Jt){oe&&we&&a.texStorage2D(o.TEXTURE_CUBE_MAP,Se,Vt,ve.width,ve.height);for(let At=0;At<6;At++){Kt=Et[At].mipmaps;for(let G=0;G<Kt.length;G++){const Nt=Kt[G];b.format!==Vi?$t!==null?oe?a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,G,0,0,Nt.width,Nt.height,$t,Nt.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,G,Vt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,G,0,0,Nt.width,Nt.height,$t,qt,Nt.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,G,Vt,Nt.width,Nt.height,0,$t,qt,Nt.data)}}}else{Kt=b.mipmaps,oe&&we&&(Kt.length>0&&Se++,a.texStorage2D(o.TEXTURE_CUBE_MAP,Se,Vt,Et[0].width,Et[0].height));for(let At=0;At<6;At++)if(ie){oe?a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Et[At].width,Et[At].height,$t,qt,Et[At].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Vt,Et[At].width,Et[At].height,0,$t,qt,Et[At].data);for(let G=0;G<Kt.length;G++){const Rt=Kt[G].image[At].image;oe?a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,G+1,0,0,Rt.width,Rt.height,$t,qt,Rt.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,G+1,Vt,Rt.width,Rt.height,0,$t,qt,Rt.data)}}else{oe?a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,$t,qt,Et[At]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Vt,$t,qt,Et[At]);for(let G=0;G<Kt.length;G++){const Nt=Kt[G];oe?a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,G+1,0,0,$t,qt,Nt.image[At]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,G+1,Vt,$t,qt,Nt.image[At])}}}z(b,he)&&w(o.TEXTURE_CUBE_MAP),mt.__version=gt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function vt(L,b,Z,xt,gt,mt){const Bt=f.convert(Z.format,Z.colorSpace),Lt=f.convert(Z.type),Gt=U(Z.internalFormat,Bt,Lt,Z.colorSpace);if(!s.get(b).__hasExternalTextures){const ie=Math.max(1,b.width>>mt),Et=Math.max(1,b.height>>mt);gt===o.TEXTURE_3D||gt===o.TEXTURE_2D_ARRAY?a.texImage3D(gt,mt,Gt,ie,Et,b.depth,0,Bt,Lt,null):a.texImage2D(gt,mt,Gt,ie,Et,0,Bt,Lt,null)}a.bindFramebuffer(o.FRAMEBUFFER,L),It(b)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,xt,gt,s.get(Z).__webglTexture,0,Qt(b)):(gt===o.TEXTURE_2D||gt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,xt,gt,s.get(Z).__webglTexture,mt),a.bindFramebuffer(o.FRAMEBUFFER,null)}function Ot(L,b,Z){if(o.bindRenderbuffer(o.RENDERBUFFER,L),b.depthBuffer&&!b.stencilBuffer){let xt=h===!0?o.DEPTH_COMPONENT24:o.DEPTH_COMPONENT16;if(Z||It(b)){const gt=b.depthTexture;gt&&gt.isDepthTexture&&(gt.type===cr?xt=o.DEPTH_COMPONENT32F:gt.type===ur&&(xt=o.DEPTH_COMPONENT24));const mt=Qt(b);It(b)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,mt,xt,b.width,b.height):o.renderbufferStorageMultisample(o.RENDERBUFFER,mt,xt,b.width,b.height)}else o.renderbufferStorage(o.RENDERBUFFER,xt,b.width,b.height);o.framebufferRenderbuffer(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.RENDERBUFFER,L)}else if(b.depthBuffer&&b.stencilBuffer){const xt=Qt(b);Z&&It(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,xt,o.DEPTH24_STENCIL8,b.width,b.height):It(b)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,xt,o.DEPTH24_STENCIL8,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,o.DEPTH_STENCIL,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.RENDERBUFFER,L)}else{const xt=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let gt=0;gt<xt.length;gt++){const mt=xt[gt],Bt=f.convert(mt.format,mt.colorSpace),Lt=f.convert(mt.type),Gt=U(mt.internalFormat,Bt,Lt,mt.colorSpace),Jt=Qt(b);Z&&It(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Jt,Gt,b.width,b.height):It(b)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Jt,Gt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Gt,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Pt(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!s.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),F(b.depthTexture,0);const xt=s.get(b.depthTexture).__webglTexture,gt=Qt(b);if(b.depthTexture.format===qr)It(b)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0);else if(b.depthTexture.format===oo)It(b)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function wt(L){const b=s.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Pt(b.__webglFramebuffer,L)}else if(Z){b.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)a.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[xt]),b.__webglDepthbuffer[xt]=o.createRenderbuffer(),Ot(b.__webglDepthbuffer[xt],L,!1)}else a.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=o.createRenderbuffer(),Ot(b.__webglDepthbuffer,L,!1);a.bindFramebuffer(o.FRAMEBUFFER,null)}function Tt(L,b,Z){const xt=s.get(L);b!==void 0&&vt(xt.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),Z!==void 0&&wt(L)}function X(L){const b=L.texture,Z=s.get(L),xt=s.get(b);L.addEventListener("dispose",at),L.isWebGLMultipleRenderTargets!==!0&&(xt.__webglTexture===void 0&&(xt.__webglTexture=o.createTexture()),xt.__version=b.version,d.memory.textures++);const gt=L.isWebGLCubeRenderTarget===!0,mt=L.isWebGLMultipleRenderTargets===!0,Bt=y(L)||h;if(gt){Z.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(h&&b.mipmaps&&b.mipmaps.length>0){Z.__webglFramebuffer[Lt]=[];for(let Gt=0;Gt<b.mipmaps.length;Gt++)Z.__webglFramebuffer[Lt][Gt]=o.createFramebuffer()}else Z.__webglFramebuffer[Lt]=o.createFramebuffer()}else{if(h&&b.mipmaps&&b.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Lt=0;Lt<b.mipmaps.length;Lt++)Z.__webglFramebuffer[Lt]=o.createFramebuffer()}else Z.__webglFramebuffer=o.createFramebuffer();if(mt)if(u.drawBuffers){const Lt=L.texture;for(let Gt=0,Jt=Lt.length;Gt<Jt;Gt++){const ie=s.get(Lt[Gt]);ie.__webglTexture===void 0&&(ie.__webglTexture=o.createTexture(),d.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(h&&L.samples>0&&It(L)===!1){const Lt=mt?b:[b];Z.__webglMultisampledFramebuffer=o.createFramebuffer(),Z.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Gt=0;Gt<Lt.length;Gt++){const Jt=Lt[Gt];Z.__webglColorRenderbuffer[Gt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,Z.__webglColorRenderbuffer[Gt]);const ie=f.convert(Jt.format,Jt.colorSpace),Et=f.convert(Jt.type),ve=U(Jt.internalFormat,ie,Et,Jt.colorSpace,L.isXRRenderTarget===!0),he=Qt(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,he,ve,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Gt,o.RENDERBUFFER,Z.__webglColorRenderbuffer[Gt])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=o.createRenderbuffer(),Ot(Z.__webglDepthRenderbuffer,L,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(gt){a.bindTexture(o.TEXTURE_CUBE_MAP,xt.__webglTexture),ct(o.TEXTURE_CUBE_MAP,b,Bt);for(let Lt=0;Lt<6;Lt++)if(h&&b.mipmaps&&b.mipmaps.length>0)for(let Gt=0;Gt<b.mipmaps.length;Gt++)vt(Z.__webglFramebuffer[Lt][Gt],L,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Gt);else vt(Z.__webglFramebuffer[Lt],L,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);z(b,Bt)&&w(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(mt){const Lt=L.texture;for(let Gt=0,Jt=Lt.length;Gt<Jt;Gt++){const ie=Lt[Gt],Et=s.get(ie);a.bindTexture(o.TEXTURE_2D,Et.__webglTexture),ct(o.TEXTURE_2D,ie,Bt),vt(Z.__webglFramebuffer,L,ie,o.COLOR_ATTACHMENT0+Gt,o.TEXTURE_2D,0),z(ie,Bt)&&w(o.TEXTURE_2D)}a.unbindTexture()}else{let Lt=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(h?Lt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),a.bindTexture(Lt,xt.__webglTexture),ct(Lt,b,Bt),h&&b.mipmaps&&b.mipmaps.length>0)for(let Gt=0;Gt<b.mipmaps.length;Gt++)vt(Z.__webglFramebuffer[Gt],L,b,o.COLOR_ATTACHMENT0,Lt,Gt);else vt(Z.__webglFramebuffer,L,b,o.COLOR_ATTACHMENT0,Lt,0);z(b,Bt)&&w(Lt),a.unbindTexture()}L.depthBuffer&&wt(L)}function je(L){const b=y(L)||h,Z=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let xt=0,gt=Z.length;xt<gt;xt++){const mt=Z[xt];if(z(mt,b)){const Bt=L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:o.TEXTURE_2D,Lt=s.get(mt).__webglTexture;a.bindTexture(Bt,Lt),w(Bt),a.unbindTexture()}}}function Zt(L){if(h&&L.samples>0&&It(L)===!1){const b=L.isWebGLMultipleRenderTargets?L.texture:[L.texture],Z=L.width,xt=L.height;let gt=o.COLOR_BUFFER_BIT;const mt=[],Bt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Lt=s.get(L),Gt=L.isWebGLMultipleRenderTargets===!0;if(Gt)for(let Jt=0;Jt<b.length;Jt++)a.bindFramebuffer(o.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,Lt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Jt=0;Jt<b.length;Jt++){mt.push(o.COLOR_ATTACHMENT0+Jt),L.depthBuffer&&mt.push(Bt);const ie=Lt.__ignoreDepthValues!==void 0?Lt.__ignoreDepthValues:!1;if(ie===!1&&(L.depthBuffer&&(gt|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&(gt|=o.STENCIL_BUFFER_BIT)),Gt&&o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Lt.__webglColorRenderbuffer[Jt]),ie===!0&&(o.invalidateFramebuffer(o.READ_FRAMEBUFFER,[Bt]),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[Bt])),Gt){const Et=s.get(b[Jt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Et,0)}o.blitFramebuffer(0,0,Z,xt,0,0,Z,xt,gt,o.NEAREST),_&&o.invalidateFramebuffer(o.READ_FRAMEBUFFER,mt)}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Gt)for(let Jt=0;Jt<b.length;Jt++){a.bindFramebuffer(o.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.RENDERBUFFER,Lt.__webglColorRenderbuffer[Jt]);const ie=s.get(b[Jt]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,Lt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.TEXTURE_2D,ie,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}}function Qt(L){return Math.min(u.maxSamples,L.samples)}function It(L){const b=s.get(L);return h&&L.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function fe(L){const b=d.render.frame;v.get(L)!==b&&(v.set(L,b),L.update())}function Ft(L,b){const Z=L.colorSpace,xt=L.format,gt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===Fd||Z!==wa&&Z!==wi&&(Ye.getTransfer(Z)===en?h===!1?n.has("EXT_sRGB")===!0&&xt===Vi?(L.format=Fd,L.minFilter=Ri,L.generateMipmaps=!1):b=iS.sRGBToLinear(b):(xt!==Vi||gt!==hr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),b}this.allocateTextureUnit=H,this.resetTextureUnits=_t,this.setTexture2D=F,this.setTexture2DArray=it,this.setTexture3D=tt,this.setTextureCube=ft,this.rebindTextures=Tt,this.setupRenderTarget=X,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=It}function _2(o,n,a){const s=a.isWebGL2;function u(f,d=wi){let h;const p=Ye.getTransfer(d);if(f===hr)return o.UNSIGNED_BYTE;if(f===j0)return o.UNSIGNED_SHORT_4_4_4_4;if(f===Z0)return o.UNSIGNED_SHORT_5_5_5_1;if(f===QE)return o.BYTE;if(f===JE)return o.SHORT;if(f===Yd)return o.UNSIGNED_SHORT;if(f===Y0)return o.INT;if(f===ur)return o.UNSIGNED_INT;if(f===cr)return o.FLOAT;if(f===hl)return s?o.HALF_FLOAT:(h=n.get("OES_texture_half_float"),h!==null?h.HALF_FLOAT_OES:null);if(f===$E)return o.ALPHA;if(f===Vi)return o.RGBA;if(f===tM)return o.LUMINANCE;if(f===eM)return o.LUMINANCE_ALPHA;if(f===qr)return o.DEPTH_COMPONENT;if(f===oo)return o.DEPTH_STENCIL;if(f===Fd)return h=n.get("EXT_sRGB"),h!==null?h.SRGB_ALPHA_EXT:null;if(f===nM)return o.RED;if(f===K0)return o.RED_INTEGER;if(f===iM)return o.RG;if(f===Q0)return o.RG_INTEGER;if(f===J0)return o.RGBA_INTEGER;if(f===$h||f===td||f===ed||f===nd)if(p===en)if(h=n.get("WEBGL_compressed_texture_s3tc_srgb"),h!==null){if(f===$h)return h.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(f===td)return h.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(f===ed)return h.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(f===nd)return h.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(h=n.get("WEBGL_compressed_texture_s3tc"),h!==null){if(f===$h)return h.COMPRESSED_RGB_S3TC_DXT1_EXT;if(f===td)return h.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(f===ed)return h.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(f===nd)return h.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(f===Tv||f===bv||f===Av||f===Rv)if(h=n.get("WEBGL_compressed_texture_pvrtc"),h!==null){if(f===Tv)return h.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(f===bv)return h.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(f===Av)return h.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(f===Rv)return h.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(f===$0)return h=n.get("WEBGL_compressed_texture_etc1"),h!==null?h.COMPRESSED_RGB_ETC1_WEBGL:null;if(f===Cv||f===wv)if(h=n.get("WEBGL_compressed_texture_etc"),h!==null){if(f===Cv)return p===en?h.COMPRESSED_SRGB8_ETC2:h.COMPRESSED_RGB8_ETC2;if(f===wv)return p===en?h.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:h.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(f===Dv||f===Lv||f===Nv||f===Uv||f===Ov||f===Pv||f===zv||f===Bv||f===Iv||f===Hv||f===Fv||f===Gv||f===Vv||f===Xv)if(h=n.get("WEBGL_compressed_texture_astc"),h!==null){if(f===Dv)return p===en?h.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:h.COMPRESSED_RGBA_ASTC_4x4_KHR;if(f===Lv)return p===en?h.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:h.COMPRESSED_RGBA_ASTC_5x4_KHR;if(f===Nv)return p===en?h.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:h.COMPRESSED_RGBA_ASTC_5x5_KHR;if(f===Uv)return p===en?h.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:h.COMPRESSED_RGBA_ASTC_6x5_KHR;if(f===Ov)return p===en?h.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:h.COMPRESSED_RGBA_ASTC_6x6_KHR;if(f===Pv)return p===en?h.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:h.COMPRESSED_RGBA_ASTC_8x5_KHR;if(f===zv)return p===en?h.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:h.COMPRESSED_RGBA_ASTC_8x6_KHR;if(f===Bv)return p===en?h.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:h.COMPRESSED_RGBA_ASTC_8x8_KHR;if(f===Iv)return p===en?h.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:h.COMPRESSED_RGBA_ASTC_10x5_KHR;if(f===Hv)return p===en?h.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:h.COMPRESSED_RGBA_ASTC_10x6_KHR;if(f===Fv)return p===en?h.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:h.COMPRESSED_RGBA_ASTC_10x8_KHR;if(f===Gv)return p===en?h.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:h.COMPRESSED_RGBA_ASTC_10x10_KHR;if(f===Vv)return p===en?h.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:h.COMPRESSED_RGBA_ASTC_12x10_KHR;if(f===Xv)return p===en?h.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:h.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(f===id||f===Wv||f===qv)if(h=n.get("EXT_texture_compression_bptc"),h!==null){if(f===id)return p===en?h.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:h.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(f===Wv)return h.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(f===qv)return h.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(f===aM||f===kv||f===Yv||f===jv)if(h=n.get("EXT_texture_compression_rgtc"),h!==null){if(f===id)return h.COMPRESSED_RED_RGTC1_EXT;if(f===kv)return h.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(f===Yv)return h.COMPRESSED_RED_GREEN_RGTC2_EXT;if(f===jv)return h.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return f===Wr?s?o.UNSIGNED_INT_24_8:(h=n.get("WEBGL_depth_texture"),h!==null?h.UNSIGNED_INT_24_8_WEBGL:null):o[f]!==void 0?o[f]:null}return{convert:u}}class v2 extends Ci{constructor(n=[]){super(),this.isArrayCamera=!0,this.cameras=n}}class ul extends Yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const S2={type:"move"};class Cd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ul,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ul,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new st,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new st),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ul,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new st,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new st),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const a=this._hand;if(a)for(const s of n.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,a,s){let u=null,f=null,d=null;const h=this._targetRay,p=this._grip,_=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(_&&n.hand){d=!0;for(const T of n.hand.values()){const y=a.getJointPose(T,s),S=this._getHandJoint(_,T);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const v=_.joints["index-finger-tip"],m=_.joints["thumb-tip"],x=v.position.distanceTo(m.position),E=.02,A=.005;_.inputState.pinching&&x>E+A?(_.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!_.inputState.pinching&&x<=E-A&&(_.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else p!==null&&n.gripSpace&&(f=a.getPose(n.gripSpace,s),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(u=a.getPose(n.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,u.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(u.linearVelocity)):h.hasLinearVelocity=!1,u.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(u.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(S2)))}return h!==null&&(h.visible=u!==null),p!==null&&(p.visible=f!==null),_!==null&&(_.visible=d!==null),this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){const s=new ul;s.matrixAutoUpdate=!1,s.visible=!1,n.joints[a.jointName]=s,n.add(s)}return n.joints[a.jointName]}}class x2 extends uo{constructor(n,a){super();const s=this;let u=null,f=1,d=null,h="local-floor",p=1,_=null,v=null,m=null,x=null,E=null,A=null;const T=a.getContextAttributes();let y=null,S=null;const z=[],w=[],U=new Ie;let q=null;const B=new Ci;B.layers.enable(1),B.viewport=new Ln;const O=new Ci;O.layers.enable(2),O.viewport=new Ln;const at=[B,O],R=new v2;R.layers.enable(1),R.layers.enable(2);let N=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let D=z[ct];return D===void 0&&(D=new Cd,z[ct]=D),D.getTargetRaySpace()},this.getControllerGrip=function(ct){let D=z[ct];return D===void 0&&(D=new Cd,z[ct]=D),D.getGripSpace()},this.getHand=function(ct){let D=z[ct];return D===void 0&&(D=new Cd,z[ct]=D),D.getHandSpace()};function lt(ct){const D=w.indexOf(ct.inputSource);if(D===-1)return;const Q=z[D];Q!==void 0&&(Q.update(ct.inputSource,ct.frame,_||d),Q.dispatchEvent({type:ct.type,data:ct.inputSource}))}function _t(){u.removeEventListener("select",lt),u.removeEventListener("selectstart",lt),u.removeEventListener("selectend",lt),u.removeEventListener("squeeze",lt),u.removeEventListener("squeezestart",lt),u.removeEventListener("squeezeend",lt),u.removeEventListener("end",_t),u.removeEventListener("inputsourceschange",H);for(let ct=0;ct<z.length;ct++){const D=w[ct];D!==null&&(w[ct]=null,z[ct].disconnect(D))}N=null,ot=null,n.setRenderTarget(y),E=null,x=null,m=null,u=null,S=null,bt.stop(),s.isPresenting=!1,n.setPixelRatio(q),n.setSize(U.width,U.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){f=ct,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){h=ct,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return _||d},this.setReferenceSpace=function(ct){_=ct},this.getBaseLayer=function(){return x!==null?x:E},this.getBinding=function(){return m},this.getFrame=function(){return A},this.getSession=function(){return u},this.setSession=async function(ct){if(u=ct,u!==null){if(y=n.getRenderTarget(),u.addEventListener("select",lt),u.addEventListener("selectstart",lt),u.addEventListener("selectend",lt),u.addEventListener("squeeze",lt),u.addEventListener("squeezestart",lt),u.addEventListener("squeezeend",lt),u.addEventListener("end",_t),u.addEventListener("inputsourceschange",H),T.xrCompatible!==!0&&await a.makeXRCompatible(),q=n.getPixelRatio(),n.getSize(U),u.renderState.layers===void 0||n.capabilities.isWebGL2===!1){const D={antialias:u.renderState.layers===void 0?T.antialias:!0,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:f};E=new XRWebGLLayer(u,a,D),u.updateRenderState({baseLayer:E}),n.setPixelRatio(1),n.setSize(E.framebufferWidth,E.framebufferHeight,!1),S=new jr(E.framebufferWidth,E.framebufferHeight,{format:Vi,type:hr,colorSpace:n.outputColorSpace,stencilBuffer:T.stencil})}else{let D=null,Q=null,St=null;T.depth&&(St=T.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,D=T.stencil?oo:qr,Q=T.stencil?Wr:ur);const vt={colorFormat:a.RGBA8,depthFormat:St,scaleFactor:f};m=new XRWebGLBinding(u,a),x=m.createProjectionLayer(vt),u.updateRenderState({layers:[x]}),n.setPixelRatio(1),n.setSize(x.textureWidth,x.textureHeight,!1),S=new jr(x.textureWidth,x.textureHeight,{format:Vi,type:hr,depthTexture:new mS(x.textureWidth,x.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:T.stencil,colorSpace:n.outputColorSpace,samples:T.antialias?4:0});const Ot=n.properties.get(S);Ot.__ignoreDepthValues=x.ignoreDepthValues}S.isXRRenderTarget=!0,this.setFoveation(p),_=null,d=await u.requestReferenceSpace(h),bt.setContext(u),bt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode};function H(ct){for(let D=0;D<ct.removed.length;D++){const Q=ct.removed[D],St=w.indexOf(Q);St>=0&&(w[St]=null,z[St].disconnect(Q))}for(let D=0;D<ct.added.length;D++){const Q=ct.added[D];let St=w.indexOf(Q);if(St===-1){for(let Ot=0;Ot<z.length;Ot++)if(Ot>=w.length){w.push(Q),St=Ot;break}else if(w[Ot]===null){w[Ot]=Q,St=Ot;break}if(St===-1)break}const vt=z[St];vt&&vt.connect(Q)}}const K=new st,F=new st;function it(ct,D,Q){K.setFromMatrixPosition(D.matrixWorld),F.setFromMatrixPosition(Q.matrixWorld);const St=K.distanceTo(F),vt=D.projectionMatrix.elements,Ot=Q.projectionMatrix.elements,Pt=vt[14]/(vt[10]-1),wt=vt[14]/(vt[10]+1),Tt=(vt[9]+1)/vt[5],X=(vt[9]-1)/vt[5],je=(vt[8]-1)/vt[0],Zt=(Ot[8]+1)/Ot[0],Qt=Pt*je,It=Pt*Zt,fe=St/(-je+Zt),Ft=fe*-je;D.matrixWorld.decompose(ct.position,ct.quaternion,ct.scale),ct.translateX(Ft),ct.translateZ(fe),ct.matrixWorld.compose(ct.position,ct.quaternion,ct.scale),ct.matrixWorldInverse.copy(ct.matrixWorld).invert();const L=Pt+fe,b=wt+fe,Z=Qt-Ft,xt=It+(St-Ft),gt=Tt*wt/b*L,mt=X*wt/b*L;ct.projectionMatrix.makePerspective(Z,xt,gt,mt,L,b),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert()}function tt(ct,D){D===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(D.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(u===null)return;R.near=O.near=B.near=ct.near,R.far=O.far=B.far=ct.far,(N!==R.near||ot!==R.far)&&(u.updateRenderState({depthNear:R.near,depthFar:R.far}),N=R.near,ot=R.far);const D=ct.parent,Q=R.cameras;tt(R,D);for(let St=0;St<Q.length;St++)tt(Q[St],D);Q.length===2?it(R,B,O):R.projectionMatrix.copy(B.projectionMatrix),ft(ct,R,D)};function ft(ct,D,Q){Q===null?ct.matrix.copy(D.matrixWorld):(ct.matrix.copy(Q.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(D.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(D.projectionMatrix),ct.projectionMatrixInverse.copy(D.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=Gd*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(x===null&&E===null))return p},this.setFoveation=function(ct){p=ct,x!==null&&(x.fixedFoveation=ct),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=ct)};let ht=null;function Mt(ct,D){if(v=D.getViewerPose(_||d),A=D,v!==null){const Q=v.views;E!==null&&(n.setRenderTargetFramebuffer(S,E.framebuffer),n.setRenderTarget(S));let St=!1;Q.length!==R.cameras.length&&(R.cameras.length=0,St=!0);for(let vt=0;vt<Q.length;vt++){const Ot=Q[vt];let Pt=null;if(E!==null)Pt=E.getViewport(Ot);else{const Tt=m.getViewSubImage(x,Ot);Pt=Tt.viewport,vt===0&&(n.setRenderTargetTextures(S,Tt.colorTexture,x.ignoreDepthValues?void 0:Tt.depthStencilTexture),n.setRenderTarget(S))}let wt=at[vt];wt===void 0&&(wt=new Ci,wt.layers.enable(vt),wt.viewport=new Ln,at[vt]=wt),wt.matrix.fromArray(Ot.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(Ot.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),vt===0&&(R.matrix.copy(wt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),St===!0&&R.cameras.push(wt)}}for(let Q=0;Q<z.length;Q++){const St=w[Q],vt=z[Q];St!==null&&vt!==void 0&&vt.update(St,D,_||d)}ht&&ht(ct,D),D.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:D}),A=null}const bt=new pS;bt.setAnimationLoop(Mt),this.setAnimationLoop=function(ct){ht=ct},this.dispose=function(){}}}function y2(o,n){function a(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function s(y,S){S.color.getRGB(y.fogColor.value,cS(o)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function u(y,S,z,w,U){S.isMeshBasicMaterial||S.isMeshLambertMaterial?f(y,S):S.isMeshToonMaterial?(f(y,S),m(y,S)):S.isMeshPhongMaterial?(f(y,S),v(y,S)):S.isMeshStandardMaterial?(f(y,S),x(y,S),S.isMeshPhysicalMaterial&&E(y,S,U)):S.isMeshMatcapMaterial?(f(y,S),A(y,S)):S.isMeshDepthMaterial?f(y,S):S.isMeshDistanceMaterial?(f(y,S),T(y,S)):S.isMeshNormalMaterial?f(y,S):S.isLineBasicMaterial?(d(y,S),S.isLineDashedMaterial&&h(y,S)):S.isPointsMaterial?p(y,S,z,w):S.isSpriteMaterial?_(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function f(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,a(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===In&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,a(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===In&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,a(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,a(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,a(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const z=n.get(S).envMap;if(z&&(y.envMap.value=z,y.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap){y.lightMap.value=S.lightMap;const w=o._useLegacyLights===!0?Math.PI:1;y.lightMapIntensity.value=S.lightMapIntensity*w,a(S.lightMap,y.lightMapTransform)}S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,a(S.aoMap,y.aoMapTransform))}function d(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform))}function h(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function p(y,S,z,w){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*z,y.scale.value=w*.5,S.map&&(y.map.value=S.map,a(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function _(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function v(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function m(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function x(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,a(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,a(S.roughnessMap,y.roughnessMapTransform)),n.get(S).envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function E(y,S,z){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,a(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,a(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,a(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,a(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,a(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===In&&y.clearcoatNormalScale.value.negate())),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,a(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,a(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=z.texture,y.transmissionSamplerSize.value.set(z.width,z.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,a(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,a(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,a(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,a(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,a(S.specularIntensityMap,y.specularIntensityMapTransform))}function A(y,S){S.matcap&&(y.matcap.value=S.matcap)}function T(y,S){const z=n.get(S).light;y.referencePosition.value.setFromMatrixPosition(z.matrixWorld),y.nearDistance.value=z.shadow.camera.near,y.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function E2(o,n,a,s){let u={},f={},d=[];const h=a.isWebGL2?o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS):0;function p(z,w){const U=w.program;s.uniformBlockBinding(z,U)}function _(z,w){let U=u[z.id];U===void 0&&(A(z),U=v(z),u[z.id]=U,z.addEventListener("dispose",y));const q=w.program;s.updateUBOMapping(z,q);const B=n.render.frame;f[z.id]!==B&&(x(z),f[z.id]=B)}function v(z){const w=m();z.__bindingPointIndex=w;const U=o.createBuffer(),q=z.__size,B=z.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,q,B),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,w,U),U}function m(){for(let z=0;z<h;z++)if(d.indexOf(z)===-1)return d.push(z),z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(z){const w=u[z.id],U=z.uniforms,q=z.__cache;o.bindBuffer(o.UNIFORM_BUFFER,w);for(let B=0,O=U.length;B<O;B++){const at=Array.isArray(U[B])?U[B]:[U[B]];for(let R=0,N=at.length;R<N;R++){const ot=at[R];if(E(ot,B,R,q)===!0){const lt=ot.__offset,_t=Array.isArray(ot.value)?ot.value:[ot.value];let H=0;for(let K=0;K<_t.length;K++){const F=_t[K],it=T(F);typeof F=="number"||typeof F=="boolean"?(ot.__data[0]=F,o.bufferSubData(o.UNIFORM_BUFFER,lt+H,ot.__data)):F.isMatrix3?(ot.__data[0]=F.elements[0],ot.__data[1]=F.elements[1],ot.__data[2]=F.elements[2],ot.__data[3]=0,ot.__data[4]=F.elements[3],ot.__data[5]=F.elements[4],ot.__data[6]=F.elements[5],ot.__data[7]=0,ot.__data[8]=F.elements[6],ot.__data[9]=F.elements[7],ot.__data[10]=F.elements[8],ot.__data[11]=0):(F.toArray(ot.__data,H),H+=it.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,lt,ot.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function E(z,w,U,q){const B=z.value,O=w+"_"+U;if(q[O]===void 0)return typeof B=="number"||typeof B=="boolean"?q[O]=B:q[O]=B.clone(),!0;{const at=q[O];if(typeof B=="number"||typeof B=="boolean"){if(at!==B)return q[O]=B,!0}else if(at.equals(B)===!1)return at.copy(B),!0}return!1}function A(z){const w=z.uniforms;let U=0;const q=16;for(let O=0,at=w.length;O<at;O++){const R=Array.isArray(w[O])?w[O]:[w[O]];for(let N=0,ot=R.length;N<ot;N++){const lt=R[N],_t=Array.isArray(lt.value)?lt.value:[lt.value];for(let H=0,K=_t.length;H<K;H++){const F=_t[H],it=T(F),tt=U%q;tt!==0&&q-tt<it.boundary&&(U+=q-tt),lt.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),lt.__offset=U,U+=it.storage}}}const B=U%q;return B>0&&(U+=q-B),z.__size=U,z.__cache={},this}function T(z){const w={boundary:0,storage:0};return typeof z=="number"||typeof z=="boolean"?(w.boundary=4,w.storage=4):z.isVector2?(w.boundary=8,w.storage=8):z.isVector3||z.isColor?(w.boundary=16,w.storage=12):z.isVector4?(w.boundary=16,w.storage=16):z.isMatrix3?(w.boundary=48,w.storage=48):z.isMatrix4?(w.boundary=64,w.storage=64):z.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",z),w}function y(z){const w=z.target;w.removeEventListener("dispose",y);const U=d.indexOf(w.__bindingPointIndex);d.splice(U,1),o.deleteBuffer(u[w.id]),delete u[w.id],delete f[w.id]}function S(){for(const z in u)o.deleteBuffer(u[z]);d=[],u={},f={}}return{bind:p,update:_,dispose:S}}class yS{constructor(n={}){const{canvas:a=_M(),context:s=null,depth:u=!0,stencil:f=!0,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:_=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1}=n;this.isWebGLRenderer=!0;let x;s!==null?x=s.getContextAttributes().alpha:x=d;const E=new Uint32Array(4),A=new Int32Array(4);let T=null,y=null;const S=[],z=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this._useLegacyLights=!1,this.toneMapping=Ra,this.toneMappingExposure=1;const w=this;let U=!1,q=0,B=0,O=null,at=-1,R=null;const N=new Ln,ot=new Ln;let lt=null;const _t=new Oe(0);let H=0,K=a.width,F=a.height,it=1,tt=null,ft=null;const ht=new Ln(0,0,K,F),Mt=new Ln(0,0,K,F);let bt=!1;const ct=new dS;let D=!1,Q=!1,St=null;const vt=new Nn,Ot=new Ie,Pt=new st,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Tt(){return O===null?it:1}let X=s;function je(C,j){for(let nt=0;nt<C.length;nt++){const ut=C[nt],rt=a.getContext(ut,j);if(rt!==null)return rt}return null}try{const C={alpha:!0,depth:u,stencil:f,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:_,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${kd}`),a.addEventListener("webglcontextlost",At,!1),a.addEventListener("webglcontextrestored",G,!1),a.addEventListener("webglcontextcreationerror",Nt,!1),X===null){const j=["webgl2","webgl","experimental-webgl"];if(w.isWebGL1Renderer===!0&&j.shift(),X=je(j,C),X===null)throw je(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&X instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),X.getShaderPrecisionFormat===void 0&&(X.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Zt,Qt,It,fe,Ft,L,b,Z,xt,gt,mt,Bt,Lt,Gt,Jt,ie,Et,ve,he,$t,qt,Vt,oe,we;function Se(){Zt=new N1(X),Qt=new b1(X,Zt,n),Zt.init(Qt),Vt=new _2(X,Zt,Qt),It=new m2(X,Zt,Qt),fe=new P1(X),Ft=new e2,L=new g2(X,Zt,It,Ft,Qt,Vt,fe),b=new R1(w),Z=new L1(w),xt=new VM(X,Qt),oe=new M1(X,Zt,xt,Qt),gt=new U1(X,xt,fe,oe),mt=new H1(X,gt,xt,fe),he=new I1(X,Qt,L),ie=new A1(Ft),Bt=new t2(w,b,Z,Zt,Qt,oe,ie),Lt=new y2(w,Ft),Gt=new i2,Jt=new u2(Zt,Qt),ve=new E1(w,b,Z,It,mt,x,p),Et=new p2(w,mt,Qt),we=new E2(X,fe,Qt,It),$t=new T1(X,Zt,fe,Qt),qt=new O1(X,Zt,fe,Qt),fe.programs=Bt.programs,w.capabilities=Qt,w.extensions=Zt,w.properties=Ft,w.renderLists=Gt,w.shadowMap=Et,w.state=It,w.info=fe}Se();const Kt=new x2(w,X);this.xr=Kt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const C=Zt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Zt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(C){C!==void 0&&(it=C,this.setSize(K,F,!1))},this.getSize=function(C){return C.set(K,F)},this.setSize=function(C,j,nt=!0){if(Kt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=C,F=j,a.width=Math.floor(C*it),a.height=Math.floor(j*it),nt===!0&&(a.style.width=C+"px",a.style.height=j+"px"),this.setViewport(0,0,C,j)},this.getDrawingBufferSize=function(C){return C.set(K*it,F*it).floor()},this.setDrawingBufferSize=function(C,j,nt){K=C,F=j,it=nt,a.width=Math.floor(C*nt),a.height=Math.floor(j*nt),this.setViewport(0,0,C,j)},this.getCurrentViewport=function(C){return C.copy(N)},this.getViewport=function(C){return C.copy(ht)},this.setViewport=function(C,j,nt,ut){C.isVector4?ht.set(C.x,C.y,C.z,C.w):ht.set(C,j,nt,ut),It.viewport(N.copy(ht).multiplyScalar(it).floor())},this.getScissor=function(C){return C.copy(Mt)},this.setScissor=function(C,j,nt,ut){C.isVector4?Mt.set(C.x,C.y,C.z,C.w):Mt.set(C,j,nt,ut),It.scissor(ot.copy(Mt).multiplyScalar(it).floor())},this.getScissorTest=function(){return bt},this.setScissorTest=function(C){It.setScissorTest(bt=C)},this.setOpaqueSort=function(C){tt=C},this.setTransparentSort=function(C){ft=C},this.getClearColor=function(C){return C.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor.apply(ve,arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha.apply(ve,arguments)},this.clear=function(C=!0,j=!0,nt=!0){let ut=0;if(C){let rt=!1;if(O!==null){const Ht=O.texture.format;rt=Ht===J0||Ht===Q0||Ht===K0}if(rt){const Ht=O.texture.type,kt=Ht===hr||Ht===ur||Ht===Yd||Ht===Wr||Ht===j0||Ht===Z0,ne=ve.getClearColor(),se=ve.getClearAlpha(),de=ne.r,ue=ne.g,ae=ne.b;kt?(E[0]=de,E[1]=ue,E[2]=ae,E[3]=se,X.clearBufferuiv(X.COLOR,0,E)):(A[0]=de,A[1]=ue,A[2]=ae,A[3]=se,X.clearBufferiv(X.COLOR,0,A))}else ut|=X.COLOR_BUFFER_BIT}j&&(ut|=X.DEPTH_BUFFER_BIT),nt&&(ut|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",At,!1),a.removeEventListener("webglcontextrestored",G,!1),a.removeEventListener("webglcontextcreationerror",Nt,!1),Gt.dispose(),Jt.dispose(),Ft.dispose(),b.dispose(),Z.dispose(),mt.dispose(),oe.dispose(),we.dispose(),Bt.dispose(),Kt.dispose(),Kt.removeEventListener("sessionstart",Le),Kt.removeEventListener("sessionend",Te),St&&(St.dispose(),St=null),ze.stop()};function At(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const C=fe.autoReset,j=Et.enabled,nt=Et.autoUpdate,ut=Et.needsUpdate,rt=Et.type;Se(),fe.autoReset=C,Et.enabled=j,Et.autoUpdate=nt,Et.needsUpdate=ut,Et.type=rt}function Nt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Rt(C){const j=C.target;j.removeEventListener("dispose",Rt),te(j)}function te(C){Yt(C),Ft.remove(C)}function Yt(C){const j=Ft.get(C).programs;j!==void 0&&(j.forEach(function(nt){Bt.releaseProgram(nt)}),C.isShaderMaterial&&Bt.releaseShaderCache(C))}this.renderBufferDirect=function(C,j,nt,ut,rt,Ht){j===null&&(j=wt);const kt=rt.isMesh&&rt.matrixWorld.determinant()<0,ne=Xe(C,j,nt,ut,rt);It.setMaterial(ut,kt);let se=nt.index,de=1;if(ut.wireframe===!0){if(se=gt.getWireframeAttribute(nt),se===void 0)return;de=2}const ue=nt.drawRange,ae=nt.attributes.position;let ye=ue.start*de,We=(ue.start+ue.count)*de;Ht!==null&&(ye=Math.max(ye,Ht.start*de),We=Math.min(We,(Ht.start+Ht.count)*de)),se!==null?(ye=Math.max(ye,0),We=Math.min(We,se.count)):ae!=null&&(ye=Math.max(ye,0),We=Math.min(We,ae.count));const $e=We-ye;if($e<0||$e===1/0)return;oe.setup(rt,ut,ne,nt,se);let mi,tn=$t;if(se!==null&&(mi=xt.get(se),tn=qt,tn.setIndex(mi)),rt.isMesh)ut.wireframe===!0?(It.setLineWidth(ut.wireframeLinewidth*Tt()),tn.setMode(X.LINES)):tn.setMode(X.TRIANGLES);else if(rt.isLine){let ge=ut.linewidth;ge===void 0&&(ge=1),It.setLineWidth(ge*Tt()),rt.isLineSegments?tn.setMode(X.LINES):rt.isLineLoop?tn.setMode(X.LINE_LOOP):tn.setMode(X.LINE_STRIP)}else rt.isPoints?tn.setMode(X.POINTS):rt.isSprite&&tn.setMode(X.TRIANGLES);if(rt.isBatchedMesh)tn.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else if(rt.isInstancedMesh)tn.renderInstances(ye,$e,rt.count);else if(nt.isInstancedBufferGeometry){const ge=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Qr=Math.min(nt.instanceCount,ge);tn.renderInstances(ye,$e,Qr)}else tn.render(ye,$e)};function Pe(C,j,nt){C.transparent===!0&&C.side===ba&&C.forceSinglePass===!1?(C.side=In,C.needsUpdate=!0,Ct(C,j,nt),C.side=Ca,C.needsUpdate=!0,Ct(C,j,nt),C.side=ba):Ct(C,j,nt)}this.compile=function(C,j,nt=null){nt===null&&(nt=C),y=Jt.get(nt),y.init(),z.push(y),nt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(j.layers)&&(y.pushLight(rt),rt.castShadow&&y.pushShadow(rt))}),C!==nt&&C.traverseVisible(function(rt){rt.isLight&&rt.layers.test(j.layers)&&(y.pushLight(rt),rt.castShadow&&y.pushShadow(rt))}),y.setupLights(w._useLegacyLights);const ut=new Set;return C.traverse(function(rt){const Ht=rt.material;if(Ht)if(Array.isArray(Ht))for(let kt=0;kt<Ht.length;kt++){const ne=Ht[kt];Pe(ne,nt,rt),ut.add(ne)}else Pe(Ht,nt,rt),ut.add(Ht)}),z.pop(),y=null,ut},this.compileAsync=function(C,j,nt=null){const ut=this.compile(C,j,nt);return new Promise(rt=>{function Ht(){if(ut.forEach(function(kt){Ft.get(kt).currentProgram.isReady()&&ut.delete(kt)}),ut.size===0){rt(C);return}setTimeout(Ht,10)}Zt.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let Ne=null;function Ze(C){Ne&&Ne(C)}function Le(){ze.stop()}function Te(){ze.start()}const ze=new pS;ze.setAnimationLoop(Ze),typeof self<"u"&&ze.setContext(self),this.setAnimationLoop=function(C){Ne=C,Kt.setAnimationLoop(C),C===null?ze.stop():ze.start()},Kt.addEventListener("sessionstart",Le),Kt.addEventListener("sessionend",Te),this.render=function(C,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Kt.enabled===!0&&Kt.isPresenting===!0&&(Kt.cameraAutoUpdate===!0&&Kt.updateCamera(j),j=Kt.getCamera()),C.isScene===!0&&C.onBeforeRender(w,C,j,O),y=Jt.get(C,z.length),y.init(),z.push(y),vt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),ct.setFromProjectionMatrix(vt),Q=this.localClippingEnabled,D=ie.init(this.clippingPlanes,Q),T=Gt.get(C,S.length),T.init(),S.push(T),Un(C,j,0,w.sortObjects),T.finish(),w.sortObjects===!0&&T.sort(tt,ft),this.info.render.frame++,D===!0&&ie.beginShadows();const nt=y.state.shadowsArray;if(Et.render(nt,C,j),D===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset(),ve.render(T,C),y.setupLights(w._useLegacyLights),j.isArrayCamera){const ut=j.cameras;for(let rt=0,Ht=ut.length;rt<Ht;rt++){const kt=ut[rt];dr(T,C,kt,kt.viewport)}}else dr(T,C,j);O!==null&&(L.updateMultisampleRenderTarget(O),L.updateRenderTargetMipmap(O)),C.isScene===!0&&C.onAfterRender(w,C,j),oe.resetDefaultState(),at=-1,R=null,z.pop(),z.length>0?y=z[z.length-1]:y=null,S.pop(),S.length>0?T=S[S.length-1]:T=null};function Un(C,j,nt,ut){if(C.visible===!1)return;if(C.layers.test(j.layers)){if(C.isGroup)nt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(j);else if(C.isLight)y.pushLight(C),C.castShadow&&y.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ct.intersectsSprite(C)){ut&&Pt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(vt);const kt=mt.update(C),ne=C.material;ne.visible&&T.push(C,kt,ne,nt,Pt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ct.intersectsObject(C))){const kt=mt.update(C),ne=C.material;if(ut&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Pt.copy(C.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),Pt.copy(kt.boundingSphere.center)),Pt.applyMatrix4(C.matrixWorld).applyMatrix4(vt)),Array.isArray(ne)){const se=kt.groups;for(let de=0,ue=se.length;de<ue;de++){const ae=se[de],ye=ne[ae.materialIndex];ye&&ye.visible&&T.push(C,kt,ye,nt,Pt.z,ae)}}else ne.visible&&T.push(C,kt,ne,nt,Pt.z,null)}}const Ht=C.children;for(let kt=0,ne=Ht.length;kt<ne;kt++)Un(Ht[kt],j,nt,ut)}function dr(C,j,nt,ut){const rt=C.opaque,Ht=C.transmissive,kt=C.transparent;y.setupLightsView(nt),D===!0&&ie.setGlobalState(w.clippingPlanes,nt),Ht.length>0&&Kr(rt,Ht,j,nt),ut&&It.viewport(N.copy(ut)),rt.length>0&&yt(rt,j,nt),Ht.length>0&&yt(Ht,j,nt),kt.length>0&&yt(kt,j,nt),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Kr(C,j,nt,ut){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;const Ht=Qt.isWebGL2;St===null&&(St=new jr(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")?hl:hr,minFilter:fl,samples:Ht?4:0})),w.getDrawingBufferSize(Ot),Ht?St.setSize(Ot.x,Ot.y):St.setSize(Vd(Ot.x),Vd(Ot.y));const kt=w.getRenderTarget();w.setRenderTarget(St),w.getClearColor(_t),H=w.getClearAlpha(),H<1&&w.setClearColor(16777215,.5),w.clear();const ne=w.toneMapping;w.toneMapping=Ra,yt(C,nt,ut),L.updateMultisampleRenderTarget(St),L.updateRenderTargetMipmap(St);let se=!1;for(let de=0,ue=j.length;de<ue;de++){const ae=j[de],ye=ae.object,We=ae.geometry,$e=ae.material,mi=ae.group;if($e.side===ba&&ye.layers.test(ut.layers)){const tn=$e.side;$e.side=In,$e.needsUpdate=!0,zt(ye,nt,ut,We,$e,mi),$e.side=tn,$e.needsUpdate=!0,se=!0}}se===!0&&(L.updateMultisampleRenderTarget(St),L.updateRenderTargetMipmap(St)),w.setRenderTarget(kt),w.setClearColor(_t,H),w.toneMapping=ne}function yt(C,j,nt){const ut=j.isScene===!0?j.overrideMaterial:null;for(let rt=0,Ht=C.length;rt<Ht;rt++){const kt=C[rt],ne=kt.object,se=kt.geometry,de=ut===null?kt.material:ut,ue=kt.group;ne.layers.test(nt.layers)&&zt(ne,j,nt,se,de,ue)}}function zt(C,j,nt,ut,rt,Ht){C.onBeforeRender(w,j,nt,ut,rt,Ht),C.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),rt.onBeforeRender(w,j,nt,ut,C,Ht),rt.transparent===!0&&rt.side===ba&&rt.forceSinglePass===!1?(rt.side=In,rt.needsUpdate=!0,w.renderBufferDirect(nt,j,ut,rt,C,Ht),rt.side=Ca,rt.needsUpdate=!0,w.renderBufferDirect(nt,j,ut,rt,C,Ht),rt.side=ba):w.renderBufferDirect(nt,j,ut,rt,C,Ht),C.onAfterRender(w,j,nt,ut,rt,Ht)}function Ct(C,j,nt){j.isScene!==!0&&(j=wt);const ut=Ft.get(C),rt=y.state.lights,Ht=y.state.shadowsArray,kt=rt.state.version,ne=Bt.getParameters(C,rt.state,Ht,j,nt),se=Bt.getProgramCacheKey(ne);let de=ut.programs;ut.environment=C.isMeshStandardMaterial?j.environment:null,ut.fog=j.fog,ut.envMap=(C.isMeshStandardMaterial?Z:b).get(C.envMap||ut.environment),de===void 0&&(C.addEventListener("dispose",Rt),de=new Map,ut.programs=de);let ue=de.get(se);if(ue!==void 0){if(ut.currentProgram===ue&&ut.lightsStateVersion===kt)return xe(C,ne),ue}else ne.uniforms=Bt.getUniforms(C),C.onBuild(nt,ne,w),C.onBeforeCompile(ne,w),ue=Bt.acquireProgram(ne,se),de.set(se,ue),ut.uniforms=ne.uniforms;const ae=ut.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ae.clippingPlanes=ie.uniform),xe(C,ne),ut.needsLights=On(C),ut.lightsStateVersion=kt,ut.needsLights&&(ae.ambientLightColor.value=rt.state.ambient,ae.lightProbe.value=rt.state.probe,ae.directionalLights.value=rt.state.directional,ae.directionalLightShadows.value=rt.state.directionalShadow,ae.spotLights.value=rt.state.spot,ae.spotLightShadows.value=rt.state.spotShadow,ae.rectAreaLights.value=rt.state.rectArea,ae.ltc_1.value=rt.state.rectAreaLTC1,ae.ltc_2.value=rt.state.rectAreaLTC2,ae.pointLights.value=rt.state.point,ae.pointLightShadows.value=rt.state.pointShadow,ae.hemisphereLights.value=rt.state.hemi,ae.directionalShadowMap.value=rt.state.directionalShadowMap,ae.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,ae.spotShadowMap.value=rt.state.spotShadowMap,ae.spotLightMatrix.value=rt.state.spotLightMatrix,ae.spotLightMap.value=rt.state.spotLightMap,ae.pointShadowMap.value=rt.state.pointShadowMap,ae.pointShadowMatrix.value=rt.state.pointShadowMatrix),ut.currentProgram=ue,ut.uniformsList=null,ue}function ee(C){if(C.uniformsList===null){const j=C.currentProgram.getUniforms();C.uniformsList=lc.seqWithValue(j.seq,C.uniforms)}return C.uniformsList}function xe(C,j){const nt=Ft.get(C);nt.outputColorSpace=j.outputColorSpace,nt.batching=j.batching,nt.instancing=j.instancing,nt.instancingColor=j.instancingColor,nt.skinning=j.skinning,nt.morphTargets=j.morphTargets,nt.morphNormals=j.morphNormals,nt.morphColors=j.morphColors,nt.morphTargetsCount=j.morphTargetsCount,nt.numClippingPlanes=j.numClippingPlanes,nt.numIntersection=j.numClipIntersection,nt.vertexAlphas=j.vertexAlphas,nt.vertexTangents=j.vertexTangents,nt.toneMapping=j.toneMapping}function Xe(C,j,nt,ut,rt){j.isScene!==!0&&(j=wt),L.resetTextureUnits();const Ht=j.fog,kt=ut.isMeshStandardMaterial?j.environment:null,ne=O===null?w.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:wa,se=(ut.isMeshStandardMaterial?Z:b).get(ut.envMap||kt),de=ut.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ue=!!nt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),ae=!!nt.morphAttributes.position,ye=!!nt.morphAttributes.normal,We=!!nt.morphAttributes.color;let $e=Ra;ut.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&($e=w.toneMapping);const mi=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,tn=mi!==void 0?mi.length:0,ge=Ft.get(ut),Qr=y.state.lights;if(D===!0&&(Q===!0||C!==R)){const Hn=C===R&&ut.id===at;ie.setState(ut,C,Hn)}let qe=!1;ut.version===ge.__version?(ge.needsLights&&ge.lightsStateVersion!==Qr.state.version||ge.outputColorSpace!==ne||rt.isBatchedMesh&&ge.batching===!1||!rt.isBatchedMesh&&ge.batching===!0||rt.isInstancedMesh&&ge.instancing===!1||!rt.isInstancedMesh&&ge.instancing===!0||rt.isSkinnedMesh&&ge.skinning===!1||!rt.isSkinnedMesh&&ge.skinning===!0||rt.isInstancedMesh&&ge.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&ge.instancingColor===!1&&rt.instanceColor!==null||ge.envMap!==se||ut.fog===!0&&ge.fog!==Ht||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==ie.numPlanes||ge.numIntersection!==ie.numIntersection)||ge.vertexAlphas!==de||ge.vertexTangents!==ue||ge.morphTargets!==ae||ge.morphNormals!==ye||ge.morphColors!==We||ge.toneMapping!==$e||Qt.isWebGL2===!0&&ge.morphTargetsCount!==tn)&&(qe=!0):(qe=!0,ge.__version=ut.version);let gi=ge.currentProgram;qe===!0&&(gi=Ct(ut,j,rt));let pr=!1,ni=!1,Xi=!1;const sn=gi.getUniforms(),jn=ge.uniforms;if(It.useProgram(gi.program)&&(pr=!0,ni=!0,Xi=!0),ut.id!==at&&(at=ut.id,ni=!0),pr||R!==C){sn.setValue(X,"projectionMatrix",C.projectionMatrix),sn.setValue(X,"viewMatrix",C.matrixWorldInverse);const Hn=sn.map.cameraPosition;Hn!==void 0&&Hn.setValue(X,Pt.setFromMatrixPosition(C.matrixWorld)),Qt.logarithmicDepthBuffer&&sn.setValue(X,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&sn.setValue(X,"isOrthographic",C.isOrthographicCamera===!0),R!==C&&(R=C,ni=!0,Xi=!0)}if(rt.isSkinnedMesh){sn.setOptional(X,rt,"bindMatrix"),sn.setOptional(X,rt,"bindMatrixInverse");const Hn=rt.skeleton;Hn&&(Qt.floatVertexTextures?(Hn.boneTexture===null&&Hn.computeBoneTexture(),sn.setValue(X,"boneTexture",Hn.boneTexture,L)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}rt.isBatchedMesh&&(sn.setOptional(X,rt,"batchingTexture"),sn.setValue(X,"batchingTexture",rt._matricesTexture,L));const on=nt.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0&&Qt.isWebGL2===!0)&&he.update(rt,nt,gi),(ni||ge.receiveShadow!==rt.receiveShadow)&&(ge.receiveShadow=rt.receiveShadow,sn.setValue(X,"receiveShadow",rt.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(jn.envMap.value=se,jn.flipEnvMap.value=se.isCubeTexture&&se.isRenderTargetTexture===!1?-1:1),ni&&(sn.setValue(X,"toneMappingExposure",w.toneMappingExposure),ge.needsLights&&fn(jn,Xi),Ht&&ut.fog===!0&&Lt.refreshFogUniforms(jn,Ht),Lt.refreshMaterialUniforms(jn,ut,it,F,St),lc.upload(X,ee(ge),jn,L)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(lc.upload(X,ee(ge),jn,L),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&sn.setValue(X,"center",rt.center),sn.setValue(X,"modelViewMatrix",rt.modelViewMatrix),sn.setValue(X,"normalMatrix",rt.normalMatrix),sn.setValue(X,"modelMatrix",rt.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const Hn=ut.uniformsGroups;for(let Jr=0,Sl=Hn.length;Jr<Sl;Jr++)if(Qt.isWebGL2){const Wi=Hn[Jr];we.update(Wi,gi),we.bind(Wi,gi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return gi}function fn(C,j){C.ambientLightColor.needsUpdate=j,C.lightProbe.needsUpdate=j,C.directionalLights.needsUpdate=j,C.directionalLightShadows.needsUpdate=j,C.pointLights.needsUpdate=j,C.pointLightShadows.needsUpdate=j,C.spotLights.needsUpdate=j,C.spotLightShadows.needsUpdate=j,C.rectAreaLights.needsUpdate=j,C.hemisphereLights.needsUpdate=j}function On(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(C,j,nt){Ft.get(C.texture).__webglTexture=j,Ft.get(C.depthTexture).__webglTexture=nt;const ut=Ft.get(C);ut.__hasExternalTextures=!0,ut.__hasExternalTextures&&(ut.__autoAllocateDepthBuffer=nt===void 0,ut.__autoAllocateDepthBuffer||Zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ut.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,j){const nt=Ft.get(C);nt.__webglFramebuffer=j,nt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(C,j=0,nt=0){O=C,q=j,B=nt;let ut=!0,rt=null,Ht=!1,kt=!1;if(C){const se=Ft.get(C);se.__useDefaultFramebuffer!==void 0?(It.bindFramebuffer(X.FRAMEBUFFER,null),ut=!1):se.__webglFramebuffer===void 0?L.setupRenderTarget(C):se.__hasExternalTextures&&L.rebindTextures(C,Ft.get(C.texture).__webglTexture,Ft.get(C.depthTexture).__webglTexture);const de=C.texture;(de.isData3DTexture||de.isDataArrayTexture||de.isCompressedArrayTexture)&&(kt=!0);const ue=Ft.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ue[j])?rt=ue[j][nt]:rt=ue[j],Ht=!0):Qt.isWebGL2&&C.samples>0&&L.useMultisampledRTT(C)===!1?rt=Ft.get(C).__webglMultisampledFramebuffer:Array.isArray(ue)?rt=ue[nt]:rt=ue,N.copy(C.viewport),ot.copy(C.scissor),lt=C.scissorTest}else N.copy(ht).multiplyScalar(it).floor(),ot.copy(Mt).multiplyScalar(it).floor(),lt=bt;if(It.bindFramebuffer(X.FRAMEBUFFER,rt)&&Qt.drawBuffers&&ut&&It.drawBuffers(C,rt),It.viewport(N),It.scissor(ot),It.setScissorTest(lt),Ht){const se=Ft.get(C.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+j,se.__webglTexture,nt)}else if(kt){const se=Ft.get(C.texture),de=j||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,se.__webglTexture,nt||0,de)}at=-1},this.readRenderTargetPixels=function(C,j,nt,ut,rt,Ht,kt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ne=Ft.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&kt!==void 0&&(ne=ne[kt]),ne){It.bindFramebuffer(X.FRAMEBUFFER,ne);try{const se=C.texture,de=se.format,ue=se.type;if(de!==Vi&&Vt.convert(de)!==X.getParameter(X.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const ae=ue===hl&&(Zt.has("EXT_color_buffer_half_float")||Qt.isWebGL2&&Zt.has("EXT_color_buffer_float"));if(ue!==hr&&Vt.convert(ue)!==X.getParameter(X.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ue===cr&&(Qt.isWebGL2||Zt.has("OES_texture_float")||Zt.has("WEBGL_color_buffer_float")))&&!ae){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=C.width-ut&&nt>=0&&nt<=C.height-rt&&X.readPixels(j,nt,ut,rt,Vt.convert(de),Vt.convert(ue),Ht)}finally{const se=O!==null?Ft.get(O).__webglFramebuffer:null;It.bindFramebuffer(X.FRAMEBUFFER,se)}}},this.copyFramebufferToTexture=function(C,j,nt=0){const ut=Math.pow(2,-nt),rt=Math.floor(j.image.width*ut),Ht=Math.floor(j.image.height*ut);L.setTexture2D(j,0),X.copyTexSubImage2D(X.TEXTURE_2D,nt,0,0,C.x,C.y,rt,Ht),It.unbindTexture()},this.copyTextureToTexture=function(C,j,nt,ut=0){const rt=j.image.width,Ht=j.image.height,kt=Vt.convert(nt.format),ne=Vt.convert(nt.type);L.setTexture2D(nt,0),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,nt.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,nt.unpackAlignment),j.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,ut,C.x,C.y,rt,Ht,kt,ne,j.image.data):j.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,ut,C.x,C.y,j.mipmaps[0].width,j.mipmaps[0].height,kt,j.mipmaps[0].data):X.texSubImage2D(X.TEXTURE_2D,ut,C.x,C.y,kt,ne,j.image),ut===0&&nt.generateMipmaps&&X.generateMipmap(X.TEXTURE_2D),It.unbindTexture()},this.copyTextureToTexture3D=function(C,j,nt,ut,rt=0){if(w.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Ht=C.max.x-C.min.x+1,kt=C.max.y-C.min.y+1,ne=C.max.z-C.min.z+1,se=Vt.convert(ut.format),de=Vt.convert(ut.type);let ue;if(ut.isData3DTexture)L.setTexture3D(ut,0),ue=X.TEXTURE_3D;else if(ut.isDataArrayTexture||ut.isCompressedArrayTexture)L.setTexture2DArray(ut,0),ue=X.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,ut.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ut.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,ut.unpackAlignment);const ae=X.getParameter(X.UNPACK_ROW_LENGTH),ye=X.getParameter(X.UNPACK_IMAGE_HEIGHT),We=X.getParameter(X.UNPACK_SKIP_PIXELS),$e=X.getParameter(X.UNPACK_SKIP_ROWS),mi=X.getParameter(X.UNPACK_SKIP_IMAGES),tn=nt.isCompressedTexture?nt.mipmaps[rt]:nt.image;X.pixelStorei(X.UNPACK_ROW_LENGTH,tn.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,tn.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,C.min.x),X.pixelStorei(X.UNPACK_SKIP_ROWS,C.min.y),X.pixelStorei(X.UNPACK_SKIP_IMAGES,C.min.z),nt.isDataTexture||nt.isData3DTexture?X.texSubImage3D(ue,rt,j.x,j.y,j.z,Ht,kt,ne,se,de,tn.data):nt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),X.compressedTexSubImage3D(ue,rt,j.x,j.y,j.z,Ht,kt,ne,se,tn.data)):X.texSubImage3D(ue,rt,j.x,j.y,j.z,Ht,kt,ne,se,de,tn),X.pixelStorei(X.UNPACK_ROW_LENGTH,ae),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,ye),X.pixelStorei(X.UNPACK_SKIP_PIXELS,We),X.pixelStorei(X.UNPACK_SKIP_ROWS,$e),X.pixelStorei(X.UNPACK_SKIP_IMAGES,mi),rt===0&&ut.generateMipmaps&&X.generateMipmap(ue),It.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),It.unbindTexture()},this.resetState=function(){q=0,B=0,O=null,It.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Aa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const a=this.getContext();a.drawingBufferColorSpace=n===jd?"display-p3":"srgb",a.unpackColorSpace=Ye.workingColorSpace===_c?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===an?kr:tS}set outputEncoding(n){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=n===kr?an:wa}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(n){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=n}}class M2 extends yS{}M2.prototype.isWebGL1Renderer=!0;class Jd{constructor(n,a=1,s=1e3){this.isFog=!0,this.name="",this.color=new Oe(n),this.near=a,this.far=s}clone(){return new Jd(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class T2 extends Yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),n.background!==null&&(this.background=n.background.clone()),n.environment!==null&&(this.environment=n.environment.clone()),n.fog!==null&&(this.fog=n.fog.clone()),this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,n.overrideMaterial!==null&&(this.overrideMaterial=n.overrideMaterial.clone()),this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){const a=super.toJSON(n);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a}}class pl extends kn{constructor(n,a,s,u,f,d,h,p,_){super(n,a,s,u,f,d,h,p,_),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pc extends Da{constructor(n=1,a=32,s=0,u=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:n,segments:a,thetaStart:s,thetaLength:u},a=Math.max(3,a);const f=[],d=[],h=[],p=[],_=new st,v=new Ie;d.push(0,0,0),h.push(0,0,1),p.push(.5,.5);for(let m=0,x=3;m<=a;m++,x+=3){const E=s+m/a*u;_.x=n*Math.cos(E),_.y=n*Math.sin(E),d.push(_.x,_.y,_.z),h.push(0,0,1),v.x=(d[x]/n+1)/2,v.y=(d[x+1]/n+1)/2,p.push(v.x,v.y)}for(let m=1;m<=a;m++)f.push(m,m+1,0);this.setIndex(f),this.setAttribute("position",new pi(d,3)),this.setAttribute("normal",new pi(h,3)),this.setAttribute("uv",new pi(p,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new pc(n.radius,n.segments,n.thetaStart,n.thetaLength)}}class mc extends Da{constructor(n=1,a=1,s=1,u=32,f=1,d=!1,h=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:n,radiusBottom:a,height:s,radialSegments:u,heightSegments:f,openEnded:d,thetaStart:h,thetaLength:p};const _=this;u=Math.floor(u),f=Math.floor(f);const v=[],m=[],x=[],E=[];let A=0;const T=[],y=s/2;let S=0;z(),d===!1&&(n>0&&w(!0),a>0&&w(!1)),this.setIndex(v),this.setAttribute("position",new pi(m,3)),this.setAttribute("normal",new pi(x,3)),this.setAttribute("uv",new pi(E,2));function z(){const U=new st,q=new st;let B=0;const O=(a-n)/s;for(let at=0;at<=f;at++){const R=[],N=at/f,ot=N*(a-n)+n;for(let lt=0;lt<=u;lt++){const _t=lt/u,H=_t*p+h,K=Math.sin(H),F=Math.cos(H);q.x=ot*K,q.y=-N*s+y,q.z=ot*F,m.push(q.x,q.y,q.z),U.set(K,O,F).normalize(),x.push(U.x,U.y,U.z),E.push(_t,1-N),R.push(A++)}T.push(R)}for(let at=0;at<u;at++)for(let R=0;R<f;R++){const N=T[R][at],ot=T[R+1][at],lt=T[R+1][at+1],_t=T[R][at+1];v.push(N,ot,_t),v.push(ot,lt,_t),B+=6}_.addGroup(S,B,0),S+=B}function w(U){const q=A,B=new Ie,O=new st;let at=0;const R=U===!0?n:a,N=U===!0?1:-1;for(let lt=1;lt<=u;lt++)m.push(0,y*N,0),x.push(0,N,0),E.push(.5,.5),A++;const ot=A;for(let lt=0;lt<=u;lt++){const H=lt/u*p+h,K=Math.cos(H),F=Math.sin(H);O.x=R*F,O.y=y*N,O.z=R*K,m.push(O.x,O.y,O.z),x.push(0,N,0),B.x=K*.5+.5,B.y=F*.5*N+.5,E.push(B.x,B.y),A++}for(let lt=0;lt<u;lt++){const _t=q+lt,H=ot+lt;U===!0?v.push(H,H+1,_t):v.push(H+1,H,_t),at+=3}_.addGroup(S,at,U===!0?1:2),S+=at}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new mc(n.radiusTop,n.radiusBottom,n.height,n.radialSegments,n.heightSegments,n.openEnded,n.thetaStart,n.thetaLength)}}const B0={enabled:!1,files:{},add:function(o,n){this.enabled!==!1&&(this.files[o]=n)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class b2{constructor(n,a,s){const u=this;let f=!1,d=0,h=0,p;const _=[];this.onStart=void 0,this.onLoad=n,this.onProgress=a,this.onError=s,this.itemStart=function(v){h++,f===!1&&u.onStart!==void 0&&u.onStart(v,d,h),f=!0},this.itemEnd=function(v){d++,u.onProgress!==void 0&&u.onProgress(v,d,h),d===h&&(f=!1,u.onLoad!==void 0&&u.onLoad())},this.itemError=function(v){u.onError!==void 0&&u.onError(v)},this.resolveURL=function(v){return p?p(v):v},this.setURLModifier=function(v){return p=v,this},this.addHandler=function(v,m){return _.push(v,m),this},this.removeHandler=function(v){const m=_.indexOf(v);return m!==-1&&_.splice(m,2),this},this.getHandler=function(v){for(let m=0,x=_.length;m<x;m+=2){const E=_[m],A=_[m+1];if(E.global&&(E.lastIndex=0),E.test(v))return A}return null}}}const A2=new b2;class $d{constructor(n){this.manager=n!==void 0?n:A2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(n,a){const s=this;return new Promise(function(u,f){s.load(n,u,a,f)})}parse(){}setCrossOrigin(n){return this.crossOrigin=n,this}setWithCredentials(n){return this.withCredentials=n,this}setPath(n){return this.path=n,this}setResourcePath(n){return this.resourcePath=n,this}setRequestHeader(n){return this.requestHeader=n,this}}$d.DEFAULT_MATERIAL_NAME="__DEFAULT";class R2 extends $d{constructor(n){super(n)}load(n,a,s,u){this.path!==void 0&&(n=this.path+n),n=this.manager.resolveURL(n);const f=this,d=B0.get(n);if(d!==void 0)return f.manager.itemStart(n),setTimeout(function(){a&&a(d),f.manager.itemEnd(n)},0),d;const h=dl("img");function p(){v(),B0.add(n,this),a&&a(this),f.manager.itemEnd(n)}function _(m){v(),u&&u(m),f.manager.itemError(n),f.manager.itemEnd(n)}function v(){h.removeEventListener("load",p,!1),h.removeEventListener("error",_,!1)}return h.addEventListener("load",p,!1),h.addEventListener("error",_,!1),n.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),f.manager.itemStart(n),h.src=n,h}}class C2 extends $d{constructor(n){super(n)}load(n,a,s,u){const f=new kn,d=new R2(this.manager);return d.setCrossOrigin(this.crossOrigin),d.setPath(this.path),d.load(n,function(h){f.image=h,f.needsUpdate=!0,a!==void 0&&a(f)},s,u),f}}class ES extends Yn{constructor(n,a=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(n),this.intensity=a}dispose(){}copy(n,a){return super.copy(n,a),this.color.copy(n.color),this.intensity=n.intensity,this}toJSON(n){const a=super.toJSON(n);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,this.groundColor!==void 0&&(a.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(a.object.distance=this.distance),this.angle!==void 0&&(a.object.angle=this.angle),this.decay!==void 0&&(a.object.decay=this.decay),this.penumbra!==void 0&&(a.object.penumbra=this.penumbra),this.shadow!==void 0&&(a.object.shadow=this.shadow.toJSON()),a}}class w2 extends ES{constructor(n,a,s){super(n,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(a)}copy(n,a){return super.copy(n,a),this.groundColor.copy(n.groundColor),this}}class D2 extends ES{constructor(n,a){super(n,a),this.isAmbientLight=!0,this.type="AmbientLight"}}class L2{constructor(n,a,s=0,u=1/0){this.ray=new sS(n,a),this.near=s,this.far=u,this.camera=null,this.layers=new Kd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(n,a){this.ray.set(n,a)}setFromCamera(n,a){a.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(a.matrixWorld),this.ray.direction.set(n.x,n.y,.5).unproject(a).sub(this.ray.origin).normalize(),this.camera=a):a.isOrthographicCamera?(this.ray.origin.set(n.x,n.y,(a.near+a.far)/(a.near-a.far)).unproject(a),this.ray.direction.set(0,0,-1).transformDirection(a.matrixWorld),this.camera=a):console.error("THREE.Raycaster: Unsupported camera type: "+a.type)}intersectObject(n,a=!0,s=[]){return Wd(n,this,s,a),s.sort(I0),s}intersectObjects(n,a=!0,s=[]){for(let u=0,f=n.length;u<f;u++)Wd(n[u],this,s,a);return s.sort(I0),s}}function I0(o,n){return o.distance-n.distance}function Wd(o,n,a,s){if(o.layers.test(n.layers)&&o.raycast(n,a),s===!0){const u=o.children;for(let f=0,d=u.length;f<d;f++)Wd(u[f],n,a,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kd);const di=[{img:"/assets/photo-1.webp",title:"Golden Hour Vows",category:"Wedding",date:"Mar 2026",desc:"Intimate wedding portraiture captured in warm natural light with timeless editorial framing."},{img:"/assets/photo-2.webp",title:"Velvet & Gold",category:"Wedding",date:"Apr 2026",desc:"Bridal details and candid celebration moments from a classic North Indian wedding."},{img:"/assets/photo-3.jpg",title:"Behind The Lens",category:"Editorial & BTS",date:"Dec 2026",desc:"Studio moments and behind-the-scenes storytelling with the A To Z Film & Photography crew."},{img:"/assets/photo-4.jpg",title:"Royal Dais Cinema",category:"Drone & Cinema",date:"Dec 2026",desc:"Sweeping stage and mandap cinematography crafted for 4K wedding highlight films."},{img:"/assets/photo-5.jpg",title:"Autumn Reverie",category:"Pre-Wedding",date:"Dec 2026",desc:"Soft-lit pre-wedding editorial celebrating effortless chemistry and warm film tones."},{img:"/assets/photo-6.jpg",title:"Forever & Always",category:"Pre-Wedding",date:"Nov 2026",desc:"Romantic couple portrait session styled on location in Moradabad."},{img:"/assets/photo-7.jpg",title:"Heirloom Chronicles",category:"Editorial & BTS",date:"Nov 2026",desc:"Curated visual storytelling blending classic portraiture with modern cinema."},{img:"/assets/photo-8.jpg",title:"Twilight Promise",category:"Pre-Wedding",date:"Nov 2026",desc:"Dusk-lit pre-wedding frames with rich shadows and candle-warm highlights."},{img:"/assets/photo-9.webp",title:"Henna & Heritage",category:"Wedding",date:"Nov 2026",desc:"Editorial magazine-style wedding collaboration highlighting intricate mehendi artistry."},{img:"/assets/photo-10.jpg",title:"Midnight Waltz",category:"Drone & Cinema",date:"Nov 2026",desc:"Black-tie reception highlight reel with fluid gimbal motion and crisp audio."},{img:"/assets/photo-11.jpg",title:"Joy Unscripted",category:"Wedding",date:"Nov 2026",desc:"Pure, unscripted laughter and celebration captured candidly on the dance floor."}],N2=[{tag:"MOST POPULAR",title:"Signature Wedding",price:"Custom Quote · Full Coverage",items:["Candid + Traditional Photography","4K Cinematic Highlight Film","Aerial Drone Coverage","40-Sheet Heirloom Album"]},{tag:"COUPLE STORY",title:"Pre-Wedding Film",price:"Location & Studio",items:["Full-Day Location Shoot","2–3 Min Cinematic Teaser","60+ Retouched Portraits","Styling & Moodboard Guide"]},{tag:"AERIAL & REELS",title:"Drone & Highlights",price:"4K Stabilized Cinema",items:["Licensed Drone Pilot","Same-Day Instagram Reel","Gimbal Reception Coverage","Master Color Grading"]},{tag:"STUDIO",title:"Baby & Product",price:"Moradabad Studio",items:["Controlled Studio Lighting","Editorial Product Staging","Family & Milestone Portraits","48-Hour Preview Gallery"]}],U2=["All","Wedding","Pre-Wedding","Drone & Cinema","Editorial & BTS"],H0=["Full Day + Drone","Half Day Session","Multi-Day Wedding"],F0=["Photos + 4K Highlight Film","Editorial Stills Only","Heirloom Album + Film"],O2=[{num:"01 / CONSULTATION",title:"Vision & Moodboard",desc:"We plan locations, lighting, outfits, and shot lists around your story—whether an intimate ceremony or a multi-day celebration."},{num:"02 / CAPTURE",title:"Cinema, Candid & Drone",desc:"Our Moradabad crew captures natural emotion alongside 4K stabilized gimbal cinema and sweeping aerial drone perspectives."},{num:"03 / DELIVERY",title:"Color Grade & Heirloom",desc:"Every frame is hand-graded in warm film tones and delivered via private gallery, social reels, and archival print albums."}],P2="(max-width: 819px), (orientation: portrait) and (max-width: 1100px), (orientation: landscape) and (max-height: 500px)",ll=18,wd=12.2,Dd=6.2,Xr=1.36,lr=1.36*763/567,Ma=1.95,Ld=Xr/lr,Nd=Math.PI*2/36;function G0(o){const n=document.createElement("canvas");n.width=4,n.height=256;const a=n.getContext("2d"),s=a.createLinearGradient(0,0,0,256);for(const[f,d]of o)s.addColorStop(f,d);a.fillStyle=s,a.fillRect(0,0,4,256);const u=new pl(n);return u.colorSpace=an,u}function z2(){const o=document.createElement("canvas");o.width=256,o.height=512;const n=o.getContext("2d");n.save(),n.translate(128,186),n.scale(1,1.3);const a=n.createRadialGradient(0,0,0,0,0,128);a.addColorStop(0,"rgba(255,196,120,0.95)"),a.addColorStop(.32,"rgba(255,196,120,0.59)"),a.addColorStop(.66,"rgba(255,196,120,0.19)"),a.addColorStop(1,"rgba(255,196,120,0)"),n.fillStyle=a,n.fillRect(-128,-256,256,512),n.restore(),n.globalCompositeOperation="destination-in";const s=n.createLinearGradient(0,0,0,512);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.4,"rgba(255,255,255,1)"),s.addColorStop(.7,"rgba(255,255,255,0.16)"),s.addColorStop(.9,"rgba(255,255,255,0)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,256,512);const u=new pl(o);return u.colorSpace=an,u}function B2(){const o=document.createElement("canvas");o.width=128,o.height=128;const n=o.getContext("2d"),a=n.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,"rgba(0,0,0,0.5)"),a.addColorStop(.25,"rgba(0,0,0,0.5)"),a.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=a,n.fillRect(0,0,128,128);const s=new pl(o);return s.colorSpace=an,s}function V0(o,n){const a=new Yr(1.75*Xr,1.6*lr,32,1),s=a.attributes.position;for(let u=0;u<s.count;u++){const f=s.getX(u);s.setZ(u,n*(o-Math.sqrt(Math.max(0,o*o-f*f))))}return s.needsUpdate=!0,a}function X0(o,n){const a=Math.PI*2;let s=(o-n)%a;return s>Math.PI&&(s-=a),s<-Math.PI&&(s+=a),n+s}function I2({view:o,lastStoryIdx:n,focusTrigger:a,onIntroComplete:s,onOpenStory:u,onOpenPortfolio:f,onOpenBooking:d,onCloseTopModalOrDrawer:h}){const p=ce.useRef(null),_=ce.useRef(null),v=ce.useRef(null),m=ce.useRef(null),x=ce.useRef(null),E=ce.useRef(null),A=ce.useRef(null),[T,y]=ce.useState(!1),S=ce.useRef(o);S.current=o;const z=ce.useRef({onIntroComplete:s,onOpenStory:u,onCloseTopModalOrDrawer:h});z.current={onIntroComplete:s,onOpenStory:u,onCloseTopModalOrDrawer:h};const w=ce.useRef(null);return ce.useEffect(()=>{const U=window.matchMedia(P2),q=window.matchMedia("(prefers-reduced-motion: reduce)"),B=()=>U.matches,O=()=>B()&&window.innerHeight>window.innerWidth,at=()=>q.matches,R=()=>S.current!=="gallery",N=()=>O()?.14+.9*Nd:.14,ot=()=>O()?{r:15.4,yaw:-.42,y:1.9,pitch:-.1}:{r:15.6,yaw:-.3,y:1.92,pitch:-.12},lt=yt=>O()?yt==="outer"?{r:18-5.2,yaw:Math.PI/2,y:Ma-1.05,pitch:0}:{r:12.2+5.2,yaw:-Math.PI/2,y:Ma-1.05,pitch:0}:yt==="outer"?{r:18-4.26,yaw:Math.PI/2,y:Ma-.52,pitch:0}:{r:12.2+4.26,yaw:-Math.PI/2,y:Ma-.52,pitch:0},_t=p.current,H=new yS({antialias:!0});H.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),H.outputColorSpace=an,H.toneMapping=Ra,H.setSize(window.innerWidth,window.innerHeight),_t.appendChild(H.domElement);const K=new T2;K.background=new Oe("#26232C"),K.fog=new Jd("#26232C",10,46);const F=new Ci(window.innerWidth>=window.innerHeight?56:70,window.innerWidth/window.innerHeight,.05,100);K.add(new w2(16776694,15323046,1.55)),K.add(new D2(16774886,.55));const it=new Dn(new mc(ll,ll,Dd,160,1,!0),new Hi({map:G0([[0,"#1C1A21"],[.2,"#2A2730"],[.6,"#2A2730"],[.86,"#25222B"],[1,"#18161C"]]),side:In}));it.position.y=3.1,K.add(it);const tt=new Dn(new mc(wd,wd,Dd,120,1,!0),new Hi({map:G0([[0,"#1E1C23"],[.3,"#2E2B35"],[.8,"#2A2730"],[1,"#1A181F"]]),side:Ca}));tt.position.y=3.1,K.add(tt);const ft=document.createElement("canvas");ft.width=1024,ft.height=1024;const ht=ft.getContext("2d"),Mt=ht.createRadialGradient(512,512,512*wd/ll,512,512,512);Mt.addColorStop(0,"#16141A"),Mt.addColorStop(.55,"#1F1D24"),Mt.addColorStop(1,"#18161C"),ht.fillStyle=Mt,ht.fillRect(0,0,1024,1024);const bt=new pl(ft);bt.colorSpace=an;const ct=new Dn(new pc(ll,160),new Hi({map:bt}));ct.rotation.x=-Math.PI/2,K.add(ct);const D=new Dn(new pc(ll,160),new Hi({color:"#211E26",side:In}));D.rotation.x=-Math.PI/2,D.position.y=Dd,K.add(D);const Q=V0(17.98,1),St=V0(12.22,-1),vt=new Yr(1.25*Xr,1.18*lr),Ot=new co(Xr+.07,lr+.07,.06),Pt=new Yr(Xr,lr),wt=new Yr(.92,.92*260/640),Tt=new Hi({color:"#B8893E"}),X=new Hi({map:z2(),transparent:!0,depthWrite:!1,fog:!0}),je=new Hi({map:B2(),transparent:!0,depthWrite:!1,fog:!0}),Zt=H.capabilities.getMaxAnisotropy(),Qt=di.map(()=>new Hi({color:"#2a2730"})),It=di.map(()=>new Hi({transparent:!0,depthWrite:!1,fog:!0})),fe=()=>{di.forEach((yt,zt)=>{const Ct=document.createElement("canvas");Ct.width=640,Ct.height=260;const ee=Ct.getContext("2d");ee.clearRect(0,0,640,260),ee.fillStyle="#F2ECE2",ee.font='500 54px "Newsreader", Georgia, serif',ee.fillText(yt.category,30,82),ee.font='italic 400 50px "Newsreader", Georgia, serif',ee.fillText(yt.title,30,150),ee.fillStyle="rgba(242,236,226,0.7)",ee.font='400 28px "DM Mono", ui-monospace, monospace',ee.fillText(`${yt.date.toUpperCase()} · A TO Z`,30,215);const xe=new pl(Ct);xe.colorSpace=an,xe.anisotropy=Zt,It[zt].map=xe,It[zt].needsUpdate=!0})},Ft=[],L=[],b=(yt,zt,Ct)=>{const ee=new ul,xe=yt==="outer"?17.98:12.22;ee.position.set(xe*Math.cos(zt),0,xe*Math.sin(zt)),yt==="outer"?ee.lookAt(0,0,0):ee.lookAt(2*ee.position.x,0,2*ee.position.z);const Xe=new Dn(yt==="outer"?Q:St,X);Xe.position.set(0,Ma+.276*lr,.005),ee.add(Xe);const fn=new Dn(vt,je);fn.position.set(.05,Ma-.06,.01),ee.add(fn);const On=new Dn(Ot,Tt);On.position.set(0,Ma,.045),ee.add(On);const C=new Dn(Pt,Qt[Ct]);C.position.set(0,Ma,.077),C.userData={idx:Ct,wall:yt,angle:zt,mesh:C},ee.add(C),Ft.push(C);const j=new Dn(wt,It[Ct]);j.position.set(-Xr/2+.46,Ma-lr/2-.42,.02),ee.add(j),K.add(ee),yt==="outer"&&L.push(C.userData)};for(let yt=0;yt<36;yt++)b("outer",yt*(Math.PI*2/36),yt%di.length);for(let yt=0;yt<24;yt++)b("inner",(yt+.5)*(Math.PI*2/24),(yt+4)%di.length);let Z={th:N(),...ot()},xt=Z.th,gt=null,mt=null,Bt=null,Lt=!1;const Gt=()=>{const{th:yt,r:zt,yaw:Ct,y:ee,pitch:xe}=Z,Xe=zt*Math.cos(yt),fn=zt*Math.sin(yt),On=Math.sin(yt),C=-Math.cos(yt),j=Math.cos(yt),nt=Math.sin(yt),ut=Math.cos(Ct)*On+Math.sin(Ct)*j,rt=Math.cos(Ct)*C+Math.sin(Ct)*nt;F.position.set(Xe,ee,fn),F.lookAt(Xe+ut,ee+xe,fn+rt)},Jt=(yt,zt=.95)=>{if(at()){Z={...yt},xt=Z.th,mt=null,Gt();return}mt={from:{...Z},to:{...yt},t:0,dur:zt}},ie=yt=>{const zt=Xr/2,Ct=lr/2,ee=[new st(-zt,-Ct,0),new st(zt,-Ct,0),new st(-zt,Ct,0),new st(zt,Ct,0)];yt.updateWorldMatrix(!0,!1);let xe=1/0,Xe=1/0,fn=-1/0,On=-1/0;for(const C of ee){C.applyMatrix4(yt.matrixWorld).project(F);const j=(C.x*.5+.5)*window.innerWidth,nt=(-C.y*.5+.5)*window.innerHeight;j<xe&&(xe=j),j>fn&&(fn=j),nt<Xe&&(Xe=nt),nt>On&&(On=nt)}return{left:xe,top:Xe,width:fn-xe,height:On-Xe}};let Et={x:0,y:0};const ve=yt=>{const zt=v.current;if(zt){if(B()){if(gt&&!R()){const Ct=ie(gt.mesh);zt.style.left=`${Ct.left+Ct.width/2}px`,zt.style.top=`${Ct.top+Ct.height*.55}px`,zt.classList.add("visible")}else zt.classList.remove("visible");return}gt&&yt===gt&&!R()?(zt.style.left=`${Et.x}px`,zt.style.top=`${Et.y}px`,zt.classList.add("visible")):zt.classList.remove("visible")}},he=yt=>{gt=yt,y(!0);const zt=X0(yt.angle,Z.th),Ct=lt(yt.wall);xt=zt,Jt({th:zt,...Ct},.95),ve(null)},$t=()=>{if(!gt)return;gt=null,y(!1),ve(null);const yt=Z.th+N();xt=yt,Jt({th:yt,...ot()},.95)},qt=yt=>{if(R())return;gt&&$t();const zt=N();xt=(Math.round((xt-zt)/Nd)-yt)*Nd+zt};w.current={snapStep:qt,focusNearestOuter:yt=>{const zt=L.filter(xe=>xe.idx===yt);if(!zt.length)return;let Ct=zt[0],ee=1/0;for(const xe of zt){const Xe=Math.abs(X0(xe.angle,Z.th)-Z.th);Xe<ee&&(ee=Xe,Ct=xe)}he(Ct)},clearPill:()=>ve(null)};const Vt=new L2,oe=new Ie,we=(yt,zt)=>{oe.x=yt/window.innerWidth*2-1,oe.y=-(zt/window.innerHeight)*2+1,Vt.setFromCamera(oe,F);const Ct=Vt.intersectObjects(Ft,!1);return Ct.length?Ct[0].object.userData:null};let Se=null;const Kt=yt=>{if(R())return;yt.preventDefault(),gt&&$t();const zt=yt.deltaMode===1?yt.deltaY*33:yt.deltaY;xt+=-zt*.0016},At=yt=>{R()||yt.button!==0||(Se={x0:yt.clientX,y0:yt.clientY,th0:xt,moved:!1,id:yt.pointerId},_t.setPointerCapture(yt.pointerId))},G=yt=>{if(Et.x=yt.clientX,Et.y=yt.clientY,Se&&Se.id===yt.pointerId){const zt=yt.clientX-Se.x0,Ct=yt.clientY-Se.y0;if(!Se.moved&&Math.hypot(zt,Ct)>6&&(Se.moved=!0,_t.classList.add("grabbing"),gt&&($t(),Se.th0=xt)),Se.moved){const ee=B()?.0042:.0022,xe=Math.abs(zt)>Math.abs(Ct)?zt:Ct;xt=Se.th0+xe*ee}}else if(!R()){const zt=we(yt.clientX,yt.clientY);_t.classList.toggle("over-print",!!zt),ve(zt)}},Nt=yt=>{if(!Se||Se.id!==yt.pointerId)return;const zt=Se.moved;if(Se=null,_t.classList.remove("grabbing"),!zt&&!R()){const Ct=we(yt.clientX,yt.clientY);Ct?gt===Ct?z.current.onOpenStory(Ct.idx,ie(Ct.mesh)):he(Ct):gt&&$t()}},Rt=yt=>{if(yt.key==="Escape"){if(z.current.onCloseTopModalOrDrawer())return;gt&&!R()&&$t();return}R()||((yt.key==="ArrowRight"||yt.key==="ArrowDown")&&qt(1),(yt.key==="ArrowLeft"||yt.key==="ArrowUp")&&qt(-1))},te=()=>{if(!A.current||!x.current||!E.current)return;if(B()){A.current.style.left="";return}const yt=Math.min(window.innerWidth/1440,window.innerHeight/900),zt=x.current.getBoundingClientRect(),Ct=E.current.getBoundingClientRect();A.current.style.left=`${zt.right-Ct.left+26*yt}px`},Yt=()=>{const yt=window.innerWidth,zt=window.innerHeight;if(F.fov=yt>=zt?56:70,F.aspect=yt/zt,F.updateProjectionMatrix(),H.setSize(yt,zt),te(),!gt&&!mt&&!Bt){const Ct=ot();Z.r=Ct.r,Z.yaw=Ct.yaw,Z.y=Ct.y,Z.pitch=Ct.pitch}},Pe=()=>{var xe,Xe;if(Lt)return;if(Lt=!0,H.domElement.classList.add("ready"),te(),at()){_.current&&(_.current.style.display="none"),(xe=m.current)==null||xe.querySelectorAll(".mask-in").forEach(fn=>{fn.style.transform="translateY(0)"}),z.current.onIntroComplete();return}_.current&&(_.current.animate([{opacity:1},{opacity:0}],{duration:900,easing:"ease-out",fill:"forwards"}).onfinish=()=>{_.current&&(_.current.style.display="none")});const yt=ot(),zt=N();xt=zt,Bt={from:{th:zt+.16,r:yt.r-.35,yaw:yt.yaw,y:yt.y,pitch:yt.pitch},to:{th:zt,...yt},t:0,dur:1.4},Z={...Bt.from};const Ct=Array.from(((Xe=m.current)==null?void 0:Xe.querySelectorAll(".mask-in"))||[]);Ct.forEach((fn,On)=>{fn.animate([{transform:"translateY(105%)"},{transform:"translateY(0)"}],{duration:1e3,delay:250+On*60,easing:"cubic-bezier(.2,.7,.2,1)",fill:"both"})}),Array.from(document.querySelectorAll(".nav-item-anim")).forEach((fn,On)=>{fn.animate([{opacity:0},{opacity:1}],{duration:1e3,delay:250+(Ct.length+On)*60,easing:"cubic-bezier(.2,.7,.2,1)",fill:"both"})}),z.current.onIntroComplete()};let Ne=0,Ze=!1;const Le=()=>{Ne>=di.length&&Ze&&Pe()};Promise.all([document.fonts.load('500 54px "Newsreader"'),document.fonts.load('italic 400 50px "Newsreader"'),document.fonts.load('400 28px "DM Mono"'),document.fonts.ready]).then(()=>{fe(),te(),Ze=!0,Le()});const Te=new C2;di.forEach((yt,zt)=>{Te.load(yt.img,Ct=>{Ct.colorSpace=an,Ct.anisotropy=Zt;const ee=Ct.image.width/Ct.image.height;if(ee>Ld){const xe=Ld/ee;Ct.repeat.set(xe,1),Ct.offset.set((1-xe)/2,0)}else{const xe=ee/Ld;Ct.repeat.set(1,xe),Ct.offset.set(0,(1-xe)/2)}Ct.needsUpdate=!0,Qt[zt].color.setHex(16777215),Qt[zt].map=Ct,Qt[zt].needsUpdate=!0,Ne++,Le()},void 0,()=>{Ne++,Le()})});const ze=setTimeout(Pe,4e3);_t.addEventListener("wheel",Kt,{passive:!1}),_t.addEventListener("pointerdown",At),_t.addEventListener("pointermove",G),_t.addEventListener("pointerup",Nt),window.addEventListener("keydown",Rt),window.addEventListener("resize",Yt),U.addEventListener("change",Yt);let Un=0,dr=performance.now();const Kr=yt=>{const zt=Math.min(.05,(yt-dr)/1e3);if(dr=yt,Bt){Bt.t+=zt;const Ct=Math.min(1,Bt.t/Bt.dur),ee=Ct===1?1:1-Math.pow(2,-10*Ct);Z.th=Bt.from.th+(Bt.to.th-Bt.from.th)*ee,Z.r=Bt.from.r+(Bt.to.r-Bt.from.r)*ee,Ct>=1&&(Bt=null)}else if(mt){mt.t+=zt;const Ct=Math.min(1,mt.t/mt.dur),ee=1-Math.pow(1-Ct,4),xe=1-Math.pow(1-Ct,2),Xe=1-Math.pow(1-Ct,3);Z.th=mt.from.th+(mt.to.th-mt.from.th)*ee,Z.yaw=mt.from.yaw+(mt.to.yaw-mt.from.yaw)*xe,Z.r=mt.from.r+(mt.to.r-mt.from.r)*Xe,Z.y=mt.from.y+(mt.to.y-mt.from.y)*Xe,Z.pitch=mt.from.pitch+(mt.to.pitch-mt.from.pitch)*Xe,Ct>=1&&(mt=null,gt&&B()&&ve(gt))}else gt||(at()?Z.th=xt:Z.th+=(xt-Z.th)*(1-Math.exp(-zt/.36)));Gt(),gt&&!mt&&B()&&ve(gt),H.render(K,F),Un=requestAnimationFrame(Kr)};return Gt(),Un=requestAnimationFrame(Kr),()=>{cancelAnimationFrame(Un),clearTimeout(ze),_t.removeEventListener("wheel",Kt),_t.removeEventListener("pointerdown",At),_t.removeEventListener("pointermove",G),_t.removeEventListener("pointerup",Nt),window.removeEventListener("keydown",Rt),window.removeEventListener("resize",Yt),U.removeEventListener("change",Yt),H.dispose(),H.domElement.parentNode===_t&&_t.removeChild(H.domElement)}},[]),ce.useEffect(()=>{var U;o!=="gallery"&&((U=w.current)==null||U.clearPill())},[o]),ce.useEffect(()=>{var U;a>0&&((U=w.current)==null||U.focusNearestOuter(n))},[a,n]),V.jsxs(V.Fragment,{children:[V.jsx("main",{id:"gallery",ref:p}),V.jsx("div",{id:"veil",ref:_}),V.jsxs("div",{className:`gui${o!=="gallery"?" is-hidden":""}`,ref:m,children:[V.jsxs("div",{className:"gui-arrows",children:[V.jsx("button",{type:"button",className:"gui-arrow","aria-label":"Previous story",onClick:()=>{var U;return(U=w.current)==null?void 0:U.snapStep(-1)},children:V.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",children:V.jsx("path",{d:"M19 12H5m6-6-6 6 6 6"})})}),V.jsx("button",{type:"button",className:"gui-arrow","aria-label":"Next story",onClick:()=>{var U;return(U=w.current)==null?void 0:U.snapStep(1)},children:V.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",children:V.jsx("path",{d:"M5 12h14m-6-6 6 6-6 6"})})})]}),V.jsxs("div",{className:"gui-hint",children:[V.jsx("span",{className:"mask",children:V.jsx("span",{className:"mask-in",children:T?"Click the frame to view story":"Scroll or drag to walk the studio"})}),V.jsx("span",{className:"mask",children:V.jsx("span",{className:"mask-in",children:T?"Esc or click away to step back":"Click a frame to inspect story"})})]}),V.jsxs("div",{className:"gui-toggle",role:"group","aria-label":"View mode",children:[V.jsx("button",{type:"button",className:`gui-toggle-btn${o==="gallery"?" active":""}`,children:"3D HALL"}),V.jsx("button",{type:"button",className:`gui-toggle-btn${o==="portfolio"?" active":""}`,onClick:()=>f(),children:"PORTFOLIO"})]}),V.jsxs("div",{className:"gui-caption",children:[V.jsx("div",{className:"gui-kicker",children:V.jsx("span",{className:"mask",children:V.jsx("span",{className:"mask-in",children:"MORADABAD · WEDDING · PRE-WEDDING · DRONE"})})}),V.jsxs("div",{className:"gui-headline-row",ref:E,children:[V.jsx("div",{className:"gui-headline-wrap",children:V.jsx("span",{className:"mask-inline",children:V.jsx("span",{className:"mask-in",children:V.jsxs("h1",{className:"gui-headline",ref:x,children:["TIMELESS ",V.jsx("span",{className:"line-break",children:"STORIES"})]})})})}),V.jsxs("div",{className:"gui-actions",ref:A,children:[V.jsx("a",{href:"#",className:"gui-enter",onClick:U=>{U.preventDefault(),f()},children:V.jsx("span",{className:"mask-inline",children:V.jsx("span",{className:"mask-in",children:"EXPLORE PORTFOLIO →"})})}),V.jsx("button",{type:"button",className:"gui-book-cta",onClick:()=>d(),children:"BOOK A SESSION"})]})]})]})]}),V.jsx("div",{id:"pill",ref:v,children:"OPEN STORY"})]})}const H2="919639222441";function ml(o="Hi A To Z Film & Photography, I would like to inquire about booking a shoot."){return`https://wa.me/${H2}?text=${encodeURIComponent(o)}`}function F2({className:o}){return V.jsx("svg",{className:o,viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:V.jsx("path",{d:"M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.11.55 4.16 1.6 5.97L0 24l6.25-1.64a11.9 11.9 0 0 0 5.81 1.48h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.41ZM12.07 21.82h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.88 9.88 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.87-9.92 9.87Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"})})}function G2({introDone:o,hidden:n,storyTitle:a}){const s=a?`Hi A To Z Film & Photography, I loved "${a}" and would like to inquire about booking a similar shoot.`:"Hi A To Z Film & Photography, I would like to inquire about booking a shoot.",u=`wa-fab${o?" shown":""}${n?" is-hidden":""}`;return V.jsxs("a",{href:ml(s),target:"_blank",rel:"noopener noreferrer",className:u,"aria-label":"Chat on WhatsApp",title:"Chat on WhatsApp (+91 96392 22441)",children:[V.jsx(F2,{className:"wa-fab-icon"}),V.jsx("span",{className:"wa-fab-label",children:"WhatsApp"})]})}function V2({open:o,storyIdx:n,flyOrigin:a,onSelectStory:s,onBookStyle:u}){const f=ce.useRef(null),d=ce.useRef(null),[h,p]=ce.useState(H0[0]),[_,v]=ce.useState(F0[0]),[m,x]=ce.useState(!1),[E,A]=ce.useState(!1),[T,y]=ce.useState({}),S=di[n]||di[0];ce.useEffect(()=>{var O;if(!o){x(!1);return}const w=window.matchMedia("(prefers-reduced-motion: reduce)").matches;(O=f.current)==null||O.scrollTo({top:0,behavior:w?"auto":"smooth"}),x(!1);const U=setTimeout(()=>x(!0),w?0:1e3);let q=null;const B=requestAnimationFrame(()=>{const at=d.current;if(!at||!a||a.width<=0||w)return;const R=at.getBoundingClientRect();if(R.width<=0)return;A(!0);const N=document.createElement("div");N.className="flyer",N.style.left=`${R.left}px`,N.style.top=`${R.top}px`,N.style.width=`${R.width}px`,N.style.height=`${R.height}px`,N.style.backgroundImage=`url("${S.img}")`,document.body.appendChild(N);const ot=a.left-R.left,lt=a.top-R.top,_t=a.width/R.width,H=a.height/R.height;q=N.animate([{transform:`translate(${ot}px, ${lt}px) scale(${_t}, ${H})`},{transform:"translate(0, 0) scale(1, 1)"}],{duration:300,easing:"cubic-bezier(.25,.75,.25,1)"}),q.onfinish=()=>{N.remove(),A(!1)}});return()=>{clearTimeout(U),cancelAnimationFrame(B),q&&q.cancel(),document.querySelectorAll(".flyer").forEach(at=>at.remove()),A(!1)}},[o,n,a,S.img]);const z=[1,2,3,4].map(w=>(n+w)%di.length);return V.jsxs("section",{id:"page",ref:f,className:o?"open":"","aria-hidden":!o,children:[V.jsxs("div",{className:"page-wrap",children:[V.jsxs("div",{className:"page-left",children:[V.jsx("div",{ref:d,className:`page-art${E?" hidden-for-fly":""}`,style:{backgroundImage:`url("${S.img}")`}}),V.jsxs("div",{className:`page-meta-row page-details-fade${m?" shown":""}`,children:[V.jsx("span",{children:S.date}),V.jsxs("span",{className:"page-meta-room",children:[V.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",children:[V.jsx("path",{d:"M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"}),V.jsx("circle",{cx:"12",cy:"13",r:"4"})]}),"A To Z Moradabad"]}),V.jsx("a",{href:"https://www.instagram.com/atozfilmphotography/",target:"_blank",rel:"noopener noreferrer",children:"IG ↗"})]})]}),V.jsxs("div",{className:`page-right page-details-fade${m?" shown":""}`,children:[V.jsx("div",{className:"page-cat-badge",children:S.category}),V.jsx("h2",{className:"page-title",children:S.title}),V.jsx("div",{className:"page-artist",children:"A To Z Film & Photography · Moradabad"}),V.jsx("p",{className:"page-desc",children:S.desc}),V.jsxs("div",{className:"page-price",children:["Captured ",S.date," · @atozfilmphotography"]}),V.jsx("div",{className:"page-tax",children:"Available in Moradabad & destination shoots across India."}),V.jsxs("div",{className:"opt-groups",children:[V.jsxs("div",{children:[V.jsxs("div",{className:"opt-label",children:["COVERAGE ",V.jsx("span",{children:h})]}),V.jsx("div",{className:"opt-chips",children:H0.map(w=>V.jsx("button",{type:"button",className:`chip${h===w?" selected":""}`,onClick:()=>p(w),children:w},w))})]}),V.jsxs("div",{children:[V.jsxs("div",{className:"opt-label",children:["DELIVERABLES ",V.jsx("span",{children:_})]}),V.jsx("div",{className:"opt-chips",children:F0.map(w=>V.jsx("button",{type:"button",className:`chip${_===w?" selected":""}`,onClick:()=>v(w),children:w},w))})]})]}),V.jsx("div",{className:"buy-row",children:V.jsx("button",{type:"button",className:"book-style-btn",onClick:()=>u(S.category,`Inspired by "${S.title}" (${h}, ${_})`),children:"BOOK THIS STYLE →"})}),V.jsxs("div",{className:"quick-contact-row",children:[V.jsx("a",{href:"tel:+919639222441",children:"Call +91 96392 22441"}),V.jsx("a",{href:ml(`Hi A To Z Film & Photography, I'm interested in "${S.title}" (${h}, ${_}).`),target:"_blank",rel:"noopener noreferrer",children:"WhatsApp Us ↗"}),V.jsx("a",{href:"https://www.instagram.com/atozfilmphotography/",target:"_blank",rel:"noopener noreferrer",children:"DM @atozfilmphotography"})]}),V.jsx("div",{className:"accordions",children:[{title:"What’s Included in Coverage",body:"Candid & traditional photography, 4K cinematic highlight film, aerial drone coverage, and custom color grading tailored to your celebration."},{title:"Turnaround & Delivery",body:"Sneak-peek reels within 48 hours, full curated online gallery in 2–3 weeks, and handcrafted heirloom photo albums."},{title:"Booking & Travel",body:"Based in Moradabad and available for destination weddings, pre-wedding shoots, baby milestones, and commercial product shoots nationwide."}].map((w,U)=>{const q=!!T[U];return V.jsxs("div",{className:`acc-item${q?" open":""}`,children:[V.jsxs("button",{type:"button",className:"acc-head",onClick:()=>y(B=>({...B,[U]:!B[U]})),children:[V.jsx("span",{children:w.title}),V.jsx("span",{className:"acc-plus",children:"+"})]}),V.jsx("div",{className:"acc-body",style:{height:q?"auto":"0px"},children:V.jsx("div",{className:"acc-body-inner",children:w.body})})]},w.title)})})]})]}),V.jsxs("div",{className:`collection-band page-details-fade${m?" shown":""}`,children:[V.jsx("h3",{className:"collection-heading",children:"MORE FROM @ATOZFILMPHOTOGRAPHY"}),V.jsx("div",{className:"collection-row",children:z.map(w=>{const U=di[w];return V.jsxs("div",{className:"card",onClick:q=>{const O=q.currentTarget.querySelector(".card-img").getBoundingClientRect();s(w,{left:O.left,top:O.top,width:O.width,height:O.height})},children:[V.jsx("div",{className:"card-img",style:{backgroundImage:`url("${U.img}")`}}),V.jsx("div",{className:"card-title",children:U.title}),V.jsxs("div",{className:"card-artist",children:[U.category," · ",U.date]}),V.jsx("div",{className:"card-price",children:"View Story →"})]},w)})})]})]})}function X2({open:o,scrollTarget:n,onSelectStory:a,onOpenBooking:s}){const u=ce.useRef(null),[f,d]=ce.useState("All");ce.useEffect(()=>{if(!o)return;const p=window.matchMedia("(prefers-reduced-motion: reduce)").matches;n?requestAnimationFrame(()=>{const _=document.getElementById(n);_&&_.scrollIntoView({behavior:p?"auto":"smooth"})}):u.current&&(u.current.scrollTop=0)},[o,n]);const h=di.map((p,_)=>({...p,idx:_})).filter(p=>f==="All"||p.category===f);return V.jsxs("section",{id:"list",ref:u,className:o?"open":"","aria-hidden":!o,children:[V.jsxs("div",{className:"studio-hero",children:[V.jsxs("div",{className:"studio-profile",children:[V.jsx("img",{src:"/assets/profile.jpg",alt:"A To Z Film & Photography",className:"studio-avatar"}),V.jsxs("div",{children:[V.jsx("h2",{className:"studio-name",children:"A To Z Film & Photography"}),V.jsx("p",{className:"studio-bio",children:"Capturing Timeless Stories in Moradabad — Wedding, Pre-Wedding, Baby, Product, Drone & Cinematic Highlights."}),V.jsx("div",{className:"studio-stats",children:"139 STORIES · 399 FOLLOWERS · 📍 MORADABAD · ☎️ +91 96392 22441"})]})]}),V.jsxs("div",{className:"studio-ctas",children:[V.jsx("button",{type:"button",className:"btn-primary",onClick:()=>s(),children:"Book Your Date →"}),V.jsx("a",{href:"tel:+919639222441",className:"btn-outline",children:"Call 9639222441"}),V.jsx("a",{href:ml(),target:"_blank",rel:"noopener noreferrer",className:"btn-outline btn-wa",children:"WhatsApp ↗"}),V.jsx("a",{href:"https://www.instagram.com/atozfilmphotography/",target:"_blank",rel:"noopener noreferrer",className:"btn-outline",children:"Instagram ↗"})]})]}),V.jsxs("div",{className:"section-bar",id:"sec-portfolio",children:[V.jsx("h2",{className:"list-heading",children:"SELECTED PORTFOLIO"}),V.jsx("div",{className:"filter-pills",children:U2.map(p=>V.jsx("button",{type:"button",className:`filter-pill${f===p?" active":""}`,onClick:()=>d(p),children:p},p))})]}),V.jsx("div",{className:"list-grid",children:h.map(p=>V.jsxs("div",{className:"card",onClick:_=>{const m=_.currentTarget.querySelector(".card-img").getBoundingClientRect();a(p.idx,{left:m.left,top:m.top,width:m.width,height:m.height})},children:[V.jsx("div",{className:"card-img",style:{backgroundImage:`url("${p.img}")`}}),V.jsx("div",{className:"card-title",children:p.title}),V.jsxs("div",{className:"card-artist",children:[p.category," · ",p.date]}),V.jsx("div",{className:"card-price",children:"View Story →"})]},p.idx))}),V.jsxs("div",{className:"hub-section",id:"sec-services",children:[V.jsx("div",{className:"section-bar",children:V.jsx("h2",{className:"list-heading",children:"PACKAGES & SERVICES"})}),V.jsx("div",{className:"packages-grid",children:N2.map(p=>V.jsxs("div",{className:"pkg-card",children:[V.jsx("div",{className:"pkg-tag",children:p.tag}),V.jsx("h3",{className:"pkg-title",children:p.title}),V.jsx("div",{className:"pkg-price",children:p.price}),V.jsx("ul",{className:"pkg-list",children:p.items.map(_=>V.jsx("li",{children:_},_))}),V.jsx("button",{type:"button",className:"pkg-cta",onClick:()=>s(p.title),children:"Select & Book →"})]},p.title))})]}),V.jsxs("div",{className:"hub-section",id:"sec-process",children:[V.jsx("div",{className:"section-bar",children:V.jsx("h2",{className:"list-heading",children:"HOW WE WORK"})}),V.jsx("div",{className:"process-grid",children:O2.map(p=>V.jsxs("div",{className:"process-step",children:[V.jsx("div",{className:"process-num",children:p.num}),V.jsx("h3",{className:"process-title",children:p.title}),V.jsx("p",{className:"process-desc",children:p.desc})]},p.num))}),V.jsxs("div",{className:"cta-banner",children:[V.jsxs("div",{children:[V.jsx("h3",{className:"cta-banner-title",children:"READY TO CAPTURE YOUR STORY?"}),V.jsx("p",{className:"cta-banner-sub",children:"Reserve your 2026–2027 wedding, pre-wedding, or commercial shoot with A To Z Film & Photography."})]}),V.jsxs("div",{className:"studio-ctas",children:[V.jsx("button",{type:"button",className:"btn-primary",onClick:()=>s(),children:"Inquire Now →"}),V.jsx("a",{href:"tel:+919639222441",className:"btn-outline",children:"☎️ +91 96392 22441"}),V.jsx("a",{href:ml(),target:"_blank",rel:"noopener noreferrer",className:"btn-outline btn-wa",children:"WhatsApp ↗"})]})]})]})]})}const Ud=["Wedding Film & Photo","Pre-Wedding Story","Drone & Cinematic Highlights","Baby & Milestone","Product & Editorial"];function W2({open:o,presetType:n,presetNotes:a,onClose:s}){const[u,f]=ce.useState(""),[d,h]=ce.useState(""),[p,_]=ce.useState(Ud[0]),[v,m]=ce.useState(""),[x,E]=ce.useState(""),[A,T]=ce.useState(!1);ce.useEffect(()=>{if(o){if(T(!1),n){const S=Ud.find(z=>z.toLowerCase().includes(n.toLowerCase().split(" ")[0]));S&&_(S)}a&&E(a)}},[o,n,a]);const y=S=>{S.preventDefault(),u.trim()&&T(!0)};return V.jsx("div",{className:`modal-backdrop${o?" open":""}`,"aria-hidden":!o,onClick:S=>{S.target===S.currentTarget&&s()},children:V.jsxs("div",{className:"modal-card",children:[V.jsxs("div",{className:"modal-head",children:[V.jsx("h2",{className:"modal-title",children:"BOOK A SESSION"}),V.jsx("button",{type:"button",className:"drawer-close","aria-label":"Close booking form",onClick:s,children:"×"})]}),A?V.jsxs("div",{className:"booking-success",children:[V.jsxs("strong",{children:["Thank you, ",u.trim(),"!"]}),V.jsx("br",{}),V.jsx("br",{}),"Your inquiry for ",V.jsx("em",{children:p})," has been prepared for"," ",V.jsx("strong",{children:"A To Z Film & Photography (Moradabad)"}),".",V.jsx("br",{}),V.jsx("br",{}),"For immediate date confirmation,"," ",V.jsx("a",{href:ml(`Hi A To Z Film & Photography, I'm ${u.trim()}. I'd like to book ${p}${v.trim()?` for ${v.trim()}`:""}.${d.trim()?` Contact: ${d.trim()}.`:""}${x.trim()?` Notes: ${x.trim()}`:""}`),target:"_blank",rel:"noopener noreferrer",style:{textDecoration:"underline"},children:"message us on WhatsApp"}),", call"," ",V.jsx("a",{href:"tel:+919639222441",style:{textDecoration:"underline"},children:"+91 96392 22441"})," ","or DM"," ",V.jsx("a",{href:"https://www.instagram.com/atozfilmphotography/",target:"_blank",rel:"noopener noreferrer",style:{textDecoration:"underline"},children:"@atozfilmphotography"}),"."]}):V.jsxs("form",{className:"form-grid",onSubmit:y,children:[V.jsxs("div",{className:"form-field",children:[V.jsx("label",{htmlFor:"b-name",children:"Your Name"}),V.jsx("input",{id:"b-name",type:"text",required:!0,placeholder:"e.g. Aarav & Meera",value:u,onChange:S=>f(S.target.value)})]}),V.jsxs("div",{className:"form-field",children:[V.jsx("label",{htmlFor:"b-phone",children:"Phone / WhatsApp"}),V.jsx("input",{id:"b-phone",type:"tel",required:!0,placeholder:"+91 98XXX XXXXX",value:d,onChange:S=>h(S.target.value)})]}),V.jsxs("div",{className:"form-field",children:[V.jsx("label",{htmlFor:"b-type",children:"Shoot Category"}),V.jsx("select",{id:"b-type",value:p,onChange:S=>_(S.target.value),children:Ud.map(S=>V.jsx("option",{value:S,children:S},S))})]}),V.jsxs("div",{className:"form-field",children:[V.jsx("label",{htmlFor:"b-date",children:"Preferred Date & City"}),V.jsx("input",{id:"b-date",type:"text",placeholder:"e.g. Dec 2026 · Moradabad",value:v,onChange:S=>m(S.target.value)})]}),V.jsxs("div",{className:"form-field",children:[V.jsx("label",{htmlFor:"b-notes",children:"Tell Us About Your Vision"}),V.jsx("textarea",{id:"b-notes",rows:3,placeholder:"Events, venues, or shortlisted inspirations...",value:x,onChange:S=>E(S.target.value)})]}),V.jsx("button",{type:"submit",className:"form-submit",children:"SEND BOOKING REQUEST →"})]})]})})}function q2(){var w;const[o,n]=ce.useState("gallery"),[a,s]=ce.useState(null),[u,f]=ce.useState(0),[d,h]=ce.useState(null),[p,_]=ce.useState(0),[v,m]=ce.useState(!1),[x,E]=ce.useState({open:!1,presetType:null,presetNotes:""}),A=ce.useCallback((U,q)=>{f(U),h(q||null),n("detail")},[]),T=ce.useCallback(()=>{o!=="gallery"&&(n("gallery"),_(U=>U+1))},[o]),y=ce.useCallback((U=null)=>{s(U),n("portfolio")},[]),S=ce.useCallback((U=null,q="")=>{E({open:!0,presetType:U,presetNotes:q})},[]),z=ce.useCallback(()=>x.open?(E(U=>({...U,open:!1})),!0):!1,[x.open]);return V.jsxs(V.Fragment,{children:[V.jsx(mE,{isOverlayOpen:o!=="gallery",introDone:v,onBackToGallery:T,onOpenPortfolio:y,onOpenBooking:S}),V.jsx(I2,{view:o,lastStoryIdx:u,focusTrigger:p,onIntroComplete:()=>m(!0),onOpenStory:A,onOpenPortfolio:y,onOpenBooking:S,onCloseTopModalOrDrawer:z}),V.jsx(V2,{open:o==="detail",storyIdx:u,flyOrigin:d,onSelectStory:A,onBookStyle:(U,q)=>S(U,q)}),V.jsx(X2,{open:o==="portfolio",scrollTarget:a,onSelectStory:A,onOpenBooking:S}),V.jsx(W2,{open:x.open,presetType:x.presetType,presetNotes:x.presetNotes,onClose:()=>E(U=>({...U,open:!1}))}),V.jsx(G2,{introDone:v,hidden:x.open,storyTitle:o==="detail"?(w=di[u])==null?void 0:w.title:null})]})}pE.createRoot(document.getElementById("root")).render(V.jsx(ce.StrictMode,{children:V.jsx(q2,{})}));
