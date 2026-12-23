(self["webpackChunkfront_end"]=self["webpackChunkfront_end"]||[]).push([[998],{9662:function(e,t,n){var r=n(614),i=n(6330),o=TypeError;e.exports=function(e){if(r(e))return e;throw o(i(e)+" is not a function")}},6077:function(e,t,n){var r=n(614),i=String,o=TypeError;e.exports=function(e){if("object"==typeof e||r(e))return e;throw o("Can't set "+i(e)+" as a prototype")}},5787:function(e,t,n){var r=n(7976),i=TypeError;e.exports=function(e,t){if(r(t,e))return e;throw i("Incorrect invocation")}},9670:function(e,t,n){var r=n(111),i=String,o=TypeError;e.exports=function(e){if(r(e))return e;throw o(i(e)+" is not an object")}},1318:function(e,t,n){var r=n(5656),i=n(1400),o=n(6244),s=function(e){return function(t,n,s){var a,c=r(t),l=o(c),u=i(s,l);if(e&&n!=n){while(l>u)if(a=c[u++],a!=a)return!0}else for(;l>u;u++)if((e||u in c)&&c[u]===n)return e||u||0;return!e&&-1}};e.exports={includes:s(!0),indexOf:s(!1)}},3658:function(e,t,n){"use strict";var r=n(9781),i=n(3157),o=TypeError,s=Object.getOwnPropertyDescriptor,a=r&&!function(){if(void 0!==this)return!0;try{Object.defineProperty([],"length",{writable:!1}).length=1}catch(e){return e instanceof TypeError}}();e.exports=a?function(e,t){if(i(e)&&!s(e,"length").writable)throw o("Cannot set read only .length");return e.length=t}:function(e,t){return e.length=t}},206:function(e,t,n){var r=n(1702);e.exports=r([].slice)},4326:function(e,t,n){var r=n(1702),i=r({}.toString),o=r("".slice);e.exports=function(e){return o(i(e),8,-1)}},648:function(e,t,n){var r=n(1694),i=n(614),o=n(4326),s=n(5112),a=s("toStringTag"),c=Object,l="Arguments"==o(function(){return arguments}()),u=function(e,t){try{return e[t]}catch(n){}};e.exports=r?o:function(e){var t,n,r;return void 0===e?"Undefined":null===e?"Null":"string"==typeof(n=u(t=c(e),a))?n:l?o(t):"Object"==(r=o(t))&&i(t.callee)?"Arguments":r}},9920:function(e,t,n){var r=n(2597),i=n(3887),o=n(1236),s=n(3070);e.exports=function(e,t,n){for(var a=i(t),c=s.f,l=o.f,u=0;u<a.length;u++){var d=a[u];r(e,d)||n&&r(n,d)||c(e,d,l(t,d))}}},8880:function(e,t,n){var r=n(9781),i=n(3070),o=n(9114);e.exports=r?function(e,t,n){return i.f(e,t,o(1,n))}:function(e,t,n){return e[t]=n,e}},9114:function(e){e.exports=function(e,t){return{enumerable:!(1&e),configurable:!(2&e),writable:!(4&e),value:t}}},7045:function(e,t,n){var r=n(6339),i=n(3070);e.exports=function(e,t,n){return n.get&&r(n.get,t,{getter:!0}),n.set&&r(n.set,t,{setter:!0}),i.f(e,t,n)}},8052:function(e,t,n){var r=n(614),i=n(3070),o=n(6339),s=n(3072);e.exports=function(e,t,n,a){a||(a={});var c=a.enumerable,l=void 0!==a.name?a.name:t;if(r(n)&&o(n,l,a),a.global)c?e[t]=n:s(t,n);else{try{a.unsafe?e[t]&&(c=!0):delete e[t]}catch(u){}c?e[t]=n:i.f(e,t,{value:n,enumerable:!1,configurable:!a.nonConfigurable,writable:!a.nonWritable})}return e}},3072:function(e,t,n){var r=n(7854),i=Object.defineProperty;e.exports=function(e,t){try{i(r,e,{value:t,configurable:!0,writable:!0})}catch(n){r[e]=t}return t}},5117:function(e,t,n){"use strict";var r=n(6330),i=TypeError;e.exports=function(e,t){if(!delete e[t])throw i("Cannot delete property "+r(t)+" of "+r(e))}},9781:function(e,t,n){var r=n(7293);e.exports=!r((function(){return 7!=Object.defineProperty({},1,{get:function(){return 7}})[1]}))},4154:function(e){var t="object"==typeof document&&document.all,n="undefined"==typeof t&&void 0!==t;e.exports={all:t,IS_HTMLDDA:n}},317:function(e,t,n){var r=n(7854),i=n(111),o=r.document,s=i(o)&&i(o.createElement);e.exports=function(e){return s?o.createElement(e):{}}},7207:function(e){var t=TypeError,n=9007199254740991;e.exports=function(e){if(e>n)throw t("Maximum allowed index exceeded");return e}},3678:function(e){e.exports={IndexSizeError:{s:"INDEX_SIZE_ERR",c:1,m:1},DOMStringSizeError:{s:"DOMSTRING_SIZE_ERR",c:2,m:0},HierarchyRequestError:{s:"HIERARCHY_REQUEST_ERR",c:3,m:1},WrongDocumentError:{s:"WRONG_DOCUMENT_ERR",c:4,m:1},InvalidCharacterError:{s:"INVALID_CHARACTER_ERR",c:5,m:1},NoDataAllowedError:{s:"NO_DATA_ALLOWED_ERR",c:6,m:0},NoModificationAllowedError:{s:"NO_MODIFICATION_ALLOWED_ERR",c:7,m:1},NotFoundError:{s:"NOT_FOUND_ERR",c:8,m:1},NotSupportedError:{s:"NOT_SUPPORTED_ERR",c:9,m:1},InUseAttributeError:{s:"INUSE_ATTRIBUTE_ERR",c:10,m:1},InvalidStateError:{s:"INVALID_STATE_ERR",c:11,m:1},SyntaxError:{s:"SYNTAX_ERR",c:12,m:1},InvalidModificationError:{s:"INVALID_MODIFICATION_ERR",c:13,m:1},NamespaceError:{s:"NAMESPACE_ERR",c:14,m:1},InvalidAccessError:{s:"INVALID_ACCESS_ERR",c:15,m:1},ValidationError:{s:"VALIDATION_ERR",c:16,m:0},TypeMismatchError:{s:"TYPE_MISMATCH_ERR",c:17,m:1},SecurityError:{s:"SECURITY_ERR",c:18,m:1},NetworkError:{s:"NETWORK_ERR",c:19,m:1},AbortError:{s:"ABORT_ERR",c:20,m:1},URLMismatchError:{s:"URL_MISMATCH_ERR",c:21,m:1},QuotaExceededError:{s:"QUOTA_EXCEEDED_ERR",c:22,m:1},TimeoutError:{s:"TIMEOUT_ERR",c:23,m:1},InvalidNodeTypeError:{s:"INVALID_NODE_TYPE_ERR",c:24,m:1},DataCloneError:{s:"DATA_CLONE_ERR",c:25,m:1}}},9363:function(e){e.exports="function"==typeof Bun&&Bun&&"string"==typeof Bun.version},6833:function(e,t,n){var r=n(8113);e.exports=/(?:ipad|iphone|ipod).*applewebkit/i.test(r)},5268:function(e,t,n){var r=n(4326),i=n(7854);e.exports="process"==r(i.process)},8113:function(e,t,n){var r=n(5005);e.exports=r("navigator","userAgent")||""},7392:function(e,t,n){var r,i,o=n(7854),s=n(8113),a=o.process,c=o.Deno,l=a&&a.versions||c&&c.version,u=l&&l.v8;u&&(r=u.split("."),i=r[0]>0&&r[0]<4?1:+(r[0]+r[1])),!i&&s&&(r=s.match(/Edge\/(\d+)/),(!r||r[1]>=74)&&(r=s.match(/Chrome\/(\d+)/),r&&(i=+r[1]))),e.exports=i},748:function(e){e.exports=["constructor","hasOwnProperty","isPrototypeOf","propertyIsEnumerable","toLocaleString","toString","valueOf"]},1060:function(e,t,n){var r=n(1702),i=Error,o=r("".replace),s=function(e){return String(i(e).stack)}("zxcasd"),a=/\n\s*at [^:]*:[^\n]*/,c=a.test(s);e.exports=function(e,t){if(c&&"string"==typeof e&&!i.prepareStackTrace)while(t--)e=o(e,a,"");return e}},2109:function(e,t,n){var r=n(7854),i=n(1236).f,o=n(8880),s=n(8052),a=n(3072),c=n(9920),l=n(4705);e.exports=function(e,t){var n,u,d,f,h,p,m=e.target,g=e.global,v=e.stat;if(u=g?r:v?r[m]||a(m,{}):(r[m]||{}).prototype,u)for(d in t){if(h=t[d],e.dontCallGetSet?(p=i(u,d),f=p&&p.value):f=u[d],n=l(g?d:m+(v?".":"#")+d,e.forced),!n&&void 0!==f){if(typeof h==typeof f)continue;c(h,f)}(e.sham||f&&f.sham)&&o(h,"sham",!0),s(u,d,h,e)}}},7293:function(e){e.exports=function(e){try{return!!e()}catch(t){return!0}}},2104:function(e,t,n){var r=n(4374),i=Function.prototype,o=i.apply,s=i.call;e.exports="object"==typeof Reflect&&Reflect.apply||(r?s.bind(o):function(){return s.apply(o,arguments)})},9974:function(e,t,n){var r=n(1470),i=n(9662),o=n(4374),s=r(r.bind);e.exports=function(e,t){return i(e),void 0===t?e:o?s(e,t):function(){return e.apply(t,arguments)}}},4374:function(e,t,n){var r=n(7293);e.exports=!r((function(){var e=function(){}.bind();return"function"!=typeof e||e.hasOwnProperty("prototype")}))},6916:function(e,t,n){var r=n(4374),i=Function.prototype.call;e.exports=r?i.bind(i):function(){return i.apply(i,arguments)}},6530:function(e,t,n){var r=n(9781),i=n(2597),o=Function.prototype,s=r&&Object.getOwnPropertyDescriptor,a=i(o,"name"),c=a&&"something"===function(){}.name,l=a&&(!r||r&&s(o,"name").configurable);e.exports={EXISTS:a,PROPER:c,CONFIGURABLE:l}},1470:function(e,t,n){var r=n(4326),i=n(1702);e.exports=function(e){if("Function"===r(e))return i(e)}},1702:function(e,t,n){var r=n(4374),i=Function.prototype,o=i.call,s=r&&i.bind.bind(o,o);e.exports=r?s:function(e){return function(){return o.apply(e,arguments)}}},5005:function(e,t,n){var r=n(7854),i=n(614),o=function(e){return i(e)?e:void 0};e.exports=function(e,t){return arguments.length<2?o(r[e]):r[e]&&r[e][t]}},8173:function(e,t,n){var r=n(9662),i=n(8554);e.exports=function(e,t){var n=e[t];return i(n)?void 0:r(n)}},7854:function(e,t,n){var r=function(e){return e&&e.Math==Math&&e};e.exports=r("object"==typeof globalThis&&globalThis)||r("object"==typeof window&&window)||r("object"==typeof self&&self)||r("object"==typeof n.g&&n.g)||function(){return this}()||Function("return this")()},2597:function(e,t,n){var r=n(1702),i=n(7908),o=r({}.hasOwnProperty);e.exports=Object.hasOwn||function(e,t){return o(i(e),t)}},3501:function(e){e.exports={}},490:function(e,t,n){var r=n(5005);e.exports=r("document","documentElement")},4664:function(e,t,n){var r=n(9781),i=n(7293),o=n(317);e.exports=!r&&!i((function(){return 7!=Object.defineProperty(o("div"),"a",{get:function(){return 7}}).a}))},8361:function(e,t,n){var r=n(1702),i=n(7293),o=n(4326),s=Object,a=r("".split);e.exports=i((function(){return!s("z").propertyIsEnumerable(0)}))?function(e){return"String"==o(e)?a(e,""):s(e)}:s},9587:function(e,t,n){var r=n(614),i=n(111),o=n(7674);e.exports=function(e,t,n){var s,a;return o&&r(s=t.constructor)&&s!==n&&i(a=s.prototype)&&a!==n.prototype&&o(e,a),e}},2788:function(e,t,n){var r=n(1702),i=n(614),o=n(5465),s=r(Function.toString);i(o.inspectSource)||(o.inspectSource=function(e){return s(e)}),e.exports=o.inspectSource},9909:function(e,t,n){var r,i,o,s=n(4811),a=n(7854),c=n(111),l=n(8880),u=n(2597),d=n(5465),f=n(6200),h=n(3501),p="Object already initialized",m=a.TypeError,g=a.WeakMap,v=function(e){return o(e)?i(e):r(e,{})},y=function(e){return function(t){var n;if(!c(t)||(n=i(t)).type!==e)throw m("Incompatible receiver, "+e+" required");return n}};if(s||d.state){var b=d.state||(d.state=new g);b.get=b.get,b.has=b.has,b.set=b.set,r=function(e,t){if(b.has(e))throw m(p);return t.facade=e,b.set(e,t),t},i=function(e){return b.get(e)||{}},o=function(e){return b.has(e)}}else{var w=f("state");h[w]=!0,r=function(e,t){if(u(e,w))throw m(p);return t.facade=e,l(e,w,t),t},i=function(e){return u(e,w)?e[w]:{}},o=function(e){return u(e,w)}}e.exports={set:r,get:i,has:o,enforce:v,getterFor:y}},3157:function(e,t,n){var r=n(4326);e.exports=Array.isArray||function(e){return"Array"==r(e)}},614:function(e,t,n){var r=n(4154),i=r.all;e.exports=r.IS_HTMLDDA?function(e){return"function"==typeof e||e===i}:function(e){return"function"==typeof e}},4705:function(e,t,n){var r=n(7293),i=n(614),o=/#|\.prototype\./,s=function(e,t){var n=c[a(e)];return n==u||n!=l&&(i(t)?r(t):!!t)},a=s.normalize=function(e){return String(e).replace(o,".").toLowerCase()},c=s.data={},l=s.NATIVE="N",u=s.POLYFILL="P";e.exports=s},8554:function(e){e.exports=function(e){return null===e||void 0===e}},111:function(e,t,n){var r=n(614),i=n(4154),o=i.all;e.exports=i.IS_HTMLDDA?function(e){return"object"==typeof e?null!==e:r(e)||e===o}:function(e){return"object"==typeof e?null!==e:r(e)}},1913:function(e){e.exports=!1},2190:function(e,t,n){var r=n(5005),i=n(614),o=n(7976),s=n(3307),a=Object;e.exports=s?function(e){return"symbol"==typeof e}:function(e){var t=r("Symbol");return i(t)&&o(t.prototype,a(e))}},6244:function(e,t,n){var r=n(7466);e.exports=function(e){return r(e.length)}},6339:function(e,t,n){var r=n(7293),i=n(614),o=n(2597),s=n(9781),a=n(6530).CONFIGURABLE,c=n(2788),l=n(9909),u=l.enforce,d=l.get,f=Object.defineProperty,h=s&&!r((function(){return 8!==f((function(){}),"length",{value:8}).length})),p=String(String).split("String"),m=e.exports=function(e,t,n){"Symbol("===String(t).slice(0,7)&&(t="["+String(t).replace(/^Symbol\(([^)]*)\)/,"$1")+"]"),n&&n.getter&&(t="get "+t),n&&n.setter&&(t="set "+t),(!o(e,"name")||a&&e.name!==t)&&(s?f(e,"name",{value:t,configurable:!0}):e.name=t),h&&n&&o(n,"arity")&&e.length!==n.arity&&f(e,"length",{value:n.arity});try{n&&o(n,"constructor")&&n.constructor?s&&f(e,"prototype",{writable:!1}):e.prototype&&(e.prototype=void 0)}catch(i){}var r=u(e);return o(r,"source")||(r.source=p.join("string"==typeof t?t:"")),e};Function.prototype.toString=m((function(){return i(this)&&d(this).source||c(this)}),"toString")},4758:function(e){var t=Math.ceil,n=Math.floor;e.exports=Math.trunc||function(e){var r=+e;return(r>0?n:t)(r)}},6277:function(e,t,n){var r=n(1340);e.exports=function(e,t){return void 0===e?arguments.length<2?"":t:r(e)}},3070:function(e,t,n){var r=n(9781),i=n(4664),o=n(3353),s=n(9670),a=n(4948),c=TypeError,l=Object.defineProperty,u=Object.getOwnPropertyDescriptor,d="enumerable",f="configurable",h="writable";t.f=r?o?function(e,t,n){if(s(e),t=a(t),s(n),"function"===typeof e&&"prototype"===t&&"value"in n&&h in n&&!n[h]){var r=u(e,t);r&&r[h]&&(e[t]=n.value,n={configurable:f in n?n[f]:r[f],enumerable:d in n?n[d]:r[d],writable:!1})}return l(e,t,n)}:l:function(e,t,n){if(s(e),t=a(t),s(n),i)try{return l(e,t,n)}catch(r){}if("get"in n||"set"in n)throw c("Accessors not supported");return"value"in n&&(e[t]=n.value),e}},1236:function(e,t,n){var r=n(9781),i=n(6916),o=n(5296),s=n(9114),a=n(5656),c=n(4948),l=n(2597),u=n(4664),d=Object.getOwnPropertyDescriptor;t.f=r?d:function(e,t){if(e=a(e),t=c(t),u)try{return d(e,t)}catch(n){}if(l(e,t))return s(!i(o.f,e,t),e[t])}},8006:function(e,t,n){var r=n(6324),i=n(748),o=i.concat("length","prototype");t.f=Object.getOwnPropertyNames||function(e){return r(e,o)}},5181:function(e,t){t.f=Object.getOwnPropertySymbols},7976:function(e,t,n){var r=n(1702);e.exports=r({}.isPrototypeOf)},6324:function(e,t,n){var r=n(1702),i=n(2597),o=n(5656),s=n(1318).indexOf,a=n(3501),c=r([].push);e.exports=function(e,t){var n,r=o(e),l=0,u=[];for(n in r)!i(a,n)&&i(r,n)&&c(u,n);while(t.length>l)i(r,n=t[l++])&&(~s(u,n)||c(u,n));return u}},5296:function(e,t){"use strict";var n={}.propertyIsEnumerable,r=Object.getOwnPropertyDescriptor,i=r&&!n.call({1:2},1);t.f=i?function(e){var t=r(this,e);return!!t&&t.enumerable}:n},7674:function(e,t,n){var r=n(1702),i=n(9670),o=n(6077);e.exports=Object.setPrototypeOf||("__proto__"in{}?function(){var e,t=!1,n={};try{e=r(Object.getOwnPropertyDescriptor(Object.prototype,"__proto__").set),e(n,[]),t=n instanceof Array}catch(s){}return function(n,r){return i(n),o(r),t?e(n,r):n.__proto__=r,n}}():void 0)},2140:function(e,t,n){var r=n(6916),i=n(614),o=n(111),s=TypeError;e.exports=function(e,t){var n,a;if("string"===t&&i(n=e.toString)&&!o(a=r(n,e)))return a;if(i(n=e.valueOf)&&!o(a=r(n,e)))return a;if("string"!==t&&i(n=e.toString)&&!o(a=r(n,e)))return a;throw s("Can't convert object to primitive value")}},3887:function(e,t,n){var r=n(5005),i=n(1702),o=n(8006),s=n(5181),a=n(9670),c=i([].concat);e.exports=r("Reflect","ownKeys")||function(e){var t=o.f(a(e)),n=s.f;return n?c(t,n(e)):t}},7066:function(e,t,n){"use strict";var r=n(9670);e.exports=function(){var e=r(this),t="";return e.hasIndices&&(t+="d"),e.global&&(t+="g"),e.ignoreCase&&(t+="i"),e.multiline&&(t+="m"),e.dotAll&&(t+="s"),e.unicode&&(t+="u"),e.unicodeSets&&(t+="v"),e.sticky&&(t+="y"),t}},4488:function(e,t,n){var r=n(8554),i=TypeError;e.exports=function(e){if(r(e))throw i("Can't call method on "+e);return e}},7152:function(e,t,n){"use strict";var r=n(7854),i=n(2104),o=n(614),s=n(9363),a=n(8113),c=n(206),l=n(8053),u=r.Function,d=/MSIE .\./.test(a)||s&&function(){var e=r.Bun.version.split(".");return e.length<3||0==e[0]&&(e[1]<3||3==e[1]&&0==e[2])}();e.exports=function(e,t){var n=t?2:1;return d?function(r,s){var a=l(arguments.length,1)>n,d=o(r)?r:u(r),f=a?c(arguments,n):[],h=a?function(){i(d,this,f)}:d;return t?e(h,s):e(h)}:e}},6200:function(e,t,n){var r=n(2309),i=n(9711),o=r("keys");e.exports=function(e){return o[e]||(o[e]=i(e))}},5465:function(e,t,n){var r=n(7854),i=n(3072),o="__core-js_shared__",s=r[o]||i(o,{});e.exports=s},2309:function(e,t,n){var r=n(1913),i=n(5465);(e.exports=function(e,t){return i[e]||(i[e]=void 0!==t?t:{})})("versions",[]).push({version:"3.27.1",mode:r?"pure":"global",copyright:"© 2014-2022 Denis Pushkarev (zloirock.ru)",license:"https://github.com/zloirock/core-js/blob/v3.27.1/LICENSE",source:"https://github.com/zloirock/core-js"})},6293:function(e,t,n){var r=n(7392),i=n(7293);e.exports=!!Object.getOwnPropertySymbols&&!i((function(){var e=Symbol();return!String(e)||!(Object(e)instanceof Symbol)||!Symbol.sham&&r&&r<41}))},261:function(e,t,n){var r,i,o,s,a=n(7854),c=n(2104),l=n(9974),u=n(614),d=n(2597),f=n(7293),h=n(490),p=n(206),m=n(317),g=n(8053),v=n(6833),y=n(5268),b=a.setImmediate,w=a.clearImmediate,_=a.process,E=a.Dispatch,I=a.Function,S=a.MessageChannel,O=a.String,T=0,R={},k="onreadystatechange";try{r=a.location}catch(x){}var A=function(e){if(d(R,e)){var t=R[e];delete R[e],t()}},C=function(e){return function(){A(e)}},P=function(e){A(e.data)},N=function(e){a.postMessage(O(e),r.protocol+"//"+r.host)};b&&w||(b=function(e){g(arguments.length,1);var t=u(e)?e:I(e),n=p(arguments,1);return R[++T]=function(){c(t,void 0,n)},i(T),T},w=function(e){delete R[e]},y?i=function(e){_.nextTick(C(e))}:E&&E.now?i=function(e){E.now(C(e))}:S&&!v?(o=new S,s=o.port2,o.port1.onmessage=P,i=l(s.postMessage,s)):a.addEventListener&&u(a.postMessage)&&!a.importScripts&&r&&"file:"!==r.protocol&&!f(N)?(i=N,a.addEventListener("message",P,!1)):i=k in m("script")?function(e){h.appendChild(m("script"))[k]=function(){h.removeChild(this),A(e)}}:function(e){setTimeout(C(e),0)}),e.exports={set:b,clear:w}},1400:function(e,t,n){var r=n(9303),i=Math.max,o=Math.min;e.exports=function(e,t){var n=r(e);return n<0?i(n+t,0):o(n,t)}},5656:function(e,t,n){var r=n(8361),i=n(4488);e.exports=function(e){return r(i(e))}},9303:function(e,t,n){var r=n(4758);e.exports=function(e){var t=+e;return t!==t||0===t?0:r(t)}},7466:function(e,t,n){var r=n(9303),i=Math.min;e.exports=function(e){return e>0?i(r(e),9007199254740991):0}},7908:function(e,t,n){var r=n(4488),i=Object;e.exports=function(e){return i(r(e))}},7593:function(e,t,n){var r=n(6916),i=n(111),o=n(2190),s=n(8173),a=n(2140),c=n(5112),l=TypeError,u=c("toPrimitive");e.exports=function(e,t){if(!i(e)||o(e))return e;var n,c=s(e,u);if(c){if(void 0===t&&(t="default"),n=r(c,e,t),!i(n)||o(n))return n;throw l("Can't convert object to primitive value")}return void 0===t&&(t="number"),a(e,t)}},4948:function(e,t,n){var r=n(7593),i=n(2190);e.exports=function(e){var t=r(e,"string");return i(t)?t:t+""}},1694:function(e,t,n){var r=n(5112),i=r("toStringTag"),o={};o[i]="z",e.exports="[object z]"===String(o)},1340:function(e,t,n){var r=n(648),i=String;e.exports=function(e){if("Symbol"===r(e))throw TypeError("Cannot convert a Symbol value to a string");return i(e)}},6330:function(e){var t=String;e.exports=function(e){try{return t(e)}catch(n){return"Object"}}},9711:function(e,t,n){var r=n(1702),i=0,o=Math.random(),s=r(1..toString);e.exports=function(e){return"Symbol("+(void 0===e?"":e)+")_"+s(++i+o,36)}},3307:function(e,t,n){var r=n(6293);e.exports=r&&!Symbol.sham&&"symbol"==typeof Symbol.iterator},3353:function(e,t,n){var r=n(9781),i=n(7293);e.exports=r&&i((function(){return 42!=Object.defineProperty((function(){}),"prototype",{value:42,writable:!1}).prototype}))},8053:function(e){var t=TypeError;e.exports=function(e,n){if(e<n)throw t("Not enough arguments");return e}},4811:function(e,t,n){var r=n(7854),i=n(614),o=r.WeakMap;e.exports=i(o)&&/native code/.test(String(o))},5112:function(e,t,n){var r=n(7854),i=n(2309),o=n(2597),s=n(9711),a=n(6293),c=n(3307),l=i("wks"),u=r.Symbol,d=u&&u["for"],f=c?u:u&&u.withoutSetter||s;e.exports=function(e){if(!o(l,e)||!a&&"string"!=typeof l[e]){var t="Symbol."+e;a&&o(u,e)?l[e]=u[e]:l[e]=c&&d?d(t):f(t)}return l[e]}},7658:function(e,t,n){"use strict";var r=n(2109),i=n(7908),o=n(6244),s=n(3658),a=n(7207),c=n(7293),l=c((function(){return 4294967297!==[].push.call({length:4294967296},1)})),u=!function(){try{Object.defineProperty([],"length",{writable:!1}).push()}catch(e){return e instanceof TypeError}}();r({target:"Array",proto:!0,arity:1,forced:l||u},{push:function(e){var t=i(this),n=o(t),r=arguments.length;a(n+r);for(var c=0;c<r;c++)t[n]=arguments[c],n++;return s(t,n),n}})},541:function(e,t,n){"use strict";var r=n(2109),i=n(7908),o=n(6244),s=n(3658),a=n(5117),c=n(7207),l=1!==[].unshift(0),u=!function(){try{Object.defineProperty([],"length",{writable:!1}).unshift()}catch(e){return e instanceof TypeError}}();r({target:"Array",proto:!0,arity:1,forced:l||u},{unshift:function(e){var t=i(this),n=o(t),r=arguments.length;if(r){c(n+r);var l=n;while(l--){var u=l+r;l in t?t[u]=t[l]:a(t,u)}for(var d=0;d<r;d++)t[d]=arguments[d]}return s(t,n+r)}})},2087:function(e,t,n){var r=n(7854),i=n(9781),o=n(7045),s=n(7066),a=n(7293),c=r.RegExp,l=c.prototype,u=i&&a((function(){var e=!0;try{c(".","d")}catch(u){e=!1}var t={},n="",r=e?"dgimsy":"gimsy",i=function(e,r){Object.defineProperty(t,e,{get:function(){return n+=r,!0}})},o={dotAll:"s",global:"g",ignoreCase:"i",multiline:"m",sticky:"y"};for(var s in e&&(o.hasIndices="d"),o)i(s,o[s]);var a=Object.getOwnPropertyDescriptor(l,"flags").get.call(t);return a!==r||n!==r}));u&&o(l,"flags",{configurable:!0,get:s})},1091:function(e,t,n){var r=n(2109),i=n(7854),o=n(261).clear;r({global:!0,bind:!0,enumerable:!0,forced:i.clearImmediate!==o},{clearImmediate:o})},2801:function(e,t,n){"use strict";var r=n(2109),i=n(7854),o=n(5005),s=n(9114),a=n(3070).f,c=n(2597),l=n(5787),u=n(9587),d=n(6277),f=n(3678),h=n(1060),p=n(9781),m=n(1913),g="DOMException",v=o("Error"),y=o(g),b=function(){l(this,w);var e=arguments.length,t=d(e<1?void 0:arguments[0]),n=d(e<2?void 0:arguments[1],"Error"),r=new y(t,n),i=v(t);return i.name=g,a(r,"stack",s(1,h(i.stack,1))),u(r,this,b),r},w=b.prototype=y.prototype,_="stack"in v(g),E="stack"in new y(1,2),I=y&&p&&Object.getOwnPropertyDescriptor(i,g),S=!!I&&!(I.writable&&I.configurable),O=_&&!S&&!E;r({global:!0,constructor:!0,forced:m||O},{DOMException:O?b:y});var T=o(g),R=T.prototype;if(R.constructor!==T)for(var k in m||a(R,"constructor",s(1,T)),f)if(c(f,k)){var A=f[k],C=A.s;c(T,C)||a(T,C,s(6,A.c))}},4633:function(e,t,n){n(1091),n(2986)},2986:function(e,t,n){var r=n(2109),i=n(7854),o=n(261).set,s=n(7152),a=i.setImmediate?s(o,!1):o;r({global:!0,bind:!0,enumerable:!0,forced:i.setImmediate!==a},{setImmediate:a})},223:function(e,t,n){"use strict";n.d(t,{$s:function(){return q},BH:function(){return O},L:function(){return a},LL:function(){return k},Pz:function(){return S},ZR:function(){return R},aH:function(){return I},b$:function(){return f},eu:function(){return m},hl:function(){return p},m9:function(){return W},ne:function(){return M},pd:function(){return j},q4:function(){return E},ru:function(){return d},tV:function(){return c},uI:function(){return u},vZ:function(){return N},w1:function(){return h},xO:function(){return D},xb:function(){return P},z$:function(){return l},zI:function(){return g},zd:function(){return L}});n(2801),n(7658);
/**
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
 */
const r=function(e){const t=[];let n=0;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=63&i|128):55296===(64512&i)&&r+1<e.length&&56320===(64512&e.charCodeAt(r+1))?(i=65536+((1023&i)<<10)+(1023&e.charCodeAt(++r)),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=63&i|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=63&i|128)}return t},i=function(e){const t=[];let n=0,r=0;while(n<e.length){const i=e[n++];if(i<128)t[r++]=String.fromCharCode(i);else if(i>191&&i<224){const o=e[n++];t[r++]=String.fromCharCode((31&i)<<6|63&o)}else if(i>239&&i<365){const o=e[n++],s=e[n++],a=e[n++],c=((7&i)<<18|(63&o)<<12|(63&s)<<6|63&a)-65536;t[r++]=String.fromCharCode(55296+(c>>10)),t[r++]=String.fromCharCode(56320+(1023&c))}else{const o=e[n++],s=e[n++];t[r++]=String.fromCharCode((15&i)<<12|(63&o)<<6|63&s)}}return t.join("")},o={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:"function"===typeof atob,encodeByteArray(e,t){if(!Array.isArray(e))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<e.length;i+=3){const t=e[i],o=i+1<e.length,s=o?e[i+1]:0,a=i+2<e.length,c=a?e[i+2]:0,l=t>>2,u=(3&t)<<4|s>>4;let d=(15&s)<<2|c>>6,f=63&c;a||(f=64,o||(d=64)),r.push(n[l],n[u],n[d],n[f])}return r.join("")},encodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(e):this.encodeByteArray(r(e),t)},decodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(e):i(this.decodeStringToByteArray(e,t))},decodeStringToByteArray(e,t){this.init_();const n=t?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<e.length;){const t=n[e.charAt(i++)],o=i<e.length,s=o?n[e.charAt(i)]:0;++i;const a=i<e.length,c=a?n[e.charAt(i)]:64;++i;const l=i<e.length,u=l?n[e.charAt(i)]:64;if(++i,null==t||null==s||null==c||null==u)throw Error();const d=t<<2|s>>4;if(r.push(d),64!==c){const e=s<<4&240|c>>2;if(r.push(e),64!==u){const e=c<<6&192|u;r.push(e)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let e=0;e<this.ENCODED_VALS.length;e++)this.byteToCharMap_[e]=this.ENCODED_VALS.charAt(e),this.charToByteMap_[this.byteToCharMap_[e]]=e,this.byteToCharMapWebSafe_[e]=this.ENCODED_VALS_WEBSAFE.charAt(e),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]]=e,e>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)]=e,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)]=e)}}},s=function(e){const t=r(e);return o.encodeByteArray(t,!0)},a=function(e){return s(e).replace(/\./g,"")},c=function(e){try{return o.decodeString(e,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};
/**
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
 */
/**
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
 */
function l(){return"undefined"!==typeof navigator&&"string"===typeof navigator["userAgent"]?navigator["userAgent"]:""}function u(){return"undefined"!==typeof window&&!!(window["cordova"]||window["phonegap"]||window["PhoneGap"])&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(l())}function d(){const e="object"===typeof chrome?chrome.runtime:"object"===typeof browser?browser.runtime:void 0;return"object"===typeof e&&void 0!==e.id}function f(){return"object"===typeof navigator&&"ReactNative"===navigator["product"]}function h(){const e=l();return e.indexOf("MSIE ")>=0||e.indexOf("Trident/")>=0}function p(){try{return"object"===typeof indexedDB}catch(e){return!1}}function m(){return new Promise(((e,t)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(r),e(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var e;t((null===(e=i.error)||void 0===e?void 0:e.message)||"")}}catch(n){t(n)}}))}function g(){return!("undefined"===typeof navigator||!navigator.cookieEnabled)}function v(){if("undefined"!==typeof self)return self;if("undefined"!==typeof window)return window;if("undefined"!==typeof n.g)return n.g;throw new Error("Unable to locate global object.")}
/**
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
 */const y=()=>v().__FIREBASE_DEFAULTS__,b=()=>{if("undefined"===typeof process)return;const e={VUE_APP_ENV:"production",VUE_APP_FIREBASE_AUTH_REDIRECT_URL:"https://vuejs-fullstack-site-deployment.onrender.com",NODE_ENV:"production",BASE_URL:"/"}.__FIREBASE_DEFAULTS__;return e?JSON.parse(e):void 0},w=()=>{if("undefined"===typeof document)return;let e;try{e=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch(n){return}const t=e&&c(e[1]);return t&&JSON.parse(t)},_=()=>{try{return y()||b()||w()}catch(e){return void console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`)}},E=e=>{var t,n;return null===(n=null===(t=_())||void 0===t?void 0:t.emulatorHosts)||void 0===n?void 0:n[e]},I=()=>{var e;return null===(e=_())||void 0===e?void 0:e.config},S=e=>{var t;return null===(t=_())||void 0===t?void 0:t[`_${e}`]};
/**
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
 */
class O{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),"function"===typeof e&&(this.promise.catch((()=>{})),1===e.length?e(t):e(t,n))}}}
/**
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
 */
/**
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
 */
const T="FirebaseError";class R extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=T,Object.setPrototypeOf(this,R.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,k.prototype.create)}}class k{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){const n=t[0]||{},r=`${this.service}/${e}`,i=this.errors[e],o=i?A(i,n):"Error",s=`${this.serviceName}: ${o} (${r}).`,a=new R(r,s,n);return a}}function A(e,t){return e.replace(C,((e,n)=>{const r=t[n];return null!=r?String(r):`<${n}?>`}))}const C=/\{\$([^}]+)}/g;
/**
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
 */function P(e){for(const t in e)if(Object.prototype.hasOwnProperty.call(e,t))return!1;return!0}function N(e,t){if(e===t)return!0;const n=Object.keys(e),r=Object.keys(t);for(const i of n){if(!r.includes(i))return!1;const n=e[i],o=t[i];if(x(n)&&x(o)){if(!N(n,o))return!1}else if(n!==o)return!1}for(const i of r)if(!n.includes(i))return!1;return!0}function x(e){return null!==e&&"object"===typeof e}
/**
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
 */
/**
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
 */
function D(e){const t=[];for(const[n,r]of Object.entries(e))Array.isArray(r)?r.forEach((e=>{t.push(encodeURIComponent(n)+"="+encodeURIComponent(e))})):t.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return t.length?"&"+t.join("&"):""}function L(e){const t={},n=e.replace(/^\?/,"").split("&");return n.forEach((e=>{if(e){const[n,r]=e.split("=");t[decodeURIComponent(n)]=decodeURIComponent(r)}})),t}function j(e){const t=e.indexOf("?");if(!t)return"";const n=e.indexOf("#",t);return e.substring(t,n>0?n:void 0)}
/**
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
 */function M(e,t){const n=new U(e,t);return n.subscribe.bind(n)}class U{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then((()=>{e(this)})).catch((e=>{this.error(e)}))}next(e){this.forEachObserver((t=>{t.next(e)}))}error(e){this.forEachObserver((t=>{t.error(e)})),this.close(e)}complete(){this.forEachObserver((e=>{e.complete()})),this.close()}subscribe(e,t,n){let r;if(void 0===e&&void 0===t&&void 0===n)throw new Error("Missing Observer.");r=F(e,["next","error","complete"])?e:{next:e,error:t,complete:n},void 0===r.next&&(r.next=B),void 0===r.error&&(r.error=B),void 0===r.complete&&(r.complete=B);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then((()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch(e){}})),this.observers.push(r),i}unsubscribeOne(e){void 0!==this.observers&&void 0!==this.observers[e]&&(delete this.observers[e],this.observerCount-=1,0===this.observerCount&&void 0!==this.onNoObservers&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then((()=>{if(void 0!==this.observers&&void 0!==this.observers[e])try{t(this.observers[e])}catch(n){"undefined"!==typeof console&&console.error&&console.error(n)}}))}close(e){this.finalized||(this.finalized=!0,void 0!==e&&(this.finalError=e),this.task.then((()=>{this.observers=void 0,this.onNoObservers=void 0})))}}function F(e,t){if("object"!==typeof e||null===e)return!1;for(const n of t)if(n in e&&"function"===typeof e[n])return!0;return!1}function B(){}
/**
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
 */
/**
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
 */
const $=1e3,V=2,H=144e5,z=.5;function q(e,t=$,n=V){const r=t*Math.pow(n,e),i=Math.round(z*r*(Math.random()-.5)*2);return Math.min(H,r+i)}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
/**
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
 */
function W(e){return e&&e._delegate?e._delegate:e}},4870:function(e,t,n){"use strict";n.d(t,{$y:function(){return Ee},BX:function(){return ke},Bj:function(){return s},Fl:function(){return Ue},IU:function(){return Oe},Jd:function(){return S},PG:function(){return _e},SU:function(){return De},Um:function(){return ye},WL:function(){return je},X$:function(){return j},X3:function(){return Se},XB:function(){return U},XI:function(){return Pe},Xl:function(){return Te},YL:function(){return Re},YP:function(){return He},dq:function(){return Ae},iH:function(){return Ce},j:function(){return L},lk:function(){return O},qj:function(){return ve},qq:function(){return l},yT:function(){return Ie}});n(7658),n(2087);var r=n(7139);let i,o;class s{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&i&&(i.active?(this.parent=i,this.index=(i.scopes||(i.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){let e,t;if(this._isPaused=!0,this.scopes){const n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){let e,t;if(this._isPaused=!1,this.scopes){const n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}const n=this.effects.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}}run(e){if(this._active){const t=i;try{return i=this,e()}finally{i=t}}else 0}on(){1===++this._on&&(this.prevScope=i,i=this)}off(){if(this._on>0&&0===--this._on){if(i===this)i=this.prevScope;else{let e=i;while(e){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){let t,n;for(this._active=!1,t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){const e=this.scopes.slice();for(t=0,n=e.length;t<n;t++)e[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const e=this.parent.scopes.pop();e&&e!==this&&(this.parent.scopes[this.index]=e,e.index=this.index)}this.parent=void 0}}}function a(){return i}const c=new WeakSet;class l{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,i&&(i.active?i.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){64&this.flags&&(this.flags&=-65,c.has(this)&&(c.delete(this),this.trigger()))}notify(){2&this.flags&&!(32&this.flags)||8&this.flags||h(this)}run(){if(!(1&this.flags))return this.fn();this.flags|=2,T(this),g(this);const e=o,t=E;o=this,E=!0;try{return this.fn()}finally{0,v(this),o=e,E=t,this.flags&=-3}}stop(){if(1&this.flags){for(let e=this.deps;e;e=e.nextDep)w(e);this.deps=this.depsTail=void 0,T(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){64&this.flags?c.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){y(this)&&this.run()}get dirty(){return y(this)}}let u,d,f=0;function h(e,t=!1){if(e.flags|=8,t)return e.next=d,void(d=e);e.next=u,u=e}function p(){f++}function m(){if(--f>0)return;if(d){let e=d;d=void 0;while(e){const t=e.next;e.next=void 0,e.flags&=-9,e=t}}let e;while(u){let n=u;u=void 0;while(n){const r=n.next;if(n.next=void 0,n.flags&=-9,1&n.flags)try{n.trigger()}catch(t){e||(e=t)}n=r}}if(e)throw e}function g(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function v(e){let t,n=e.depsTail,r=n;while(r){const e=r.prevDep;-1===r.version?(r===n&&(n=e),w(r),_(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=e}e.deps=t,e.depsTail=n}function y(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(b(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function b(e){if(4&e.flags&&!(16&e.flags))return;if(e.flags&=-17,e.globalVersion===R)return;if(e.globalVersion=R,!e.isSSR&&128&e.flags&&(!e.deps&&!e._dirty||!y(e)))return;e.flags|=2;const t=e.dep,n=o,i=E;o=e,E=!0;try{g(e);const s=e.fn(e._value);(0===t.version||(0,r.aU)(s,e._value))&&(e.flags|=128,e._value=s,t.version++)}catch(s){throw t.version++,s}finally{o=n,E=i,v(e),e.flags&=-3}}function w(e,t=!1){const{dep:n,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let e=n.computed.deps;e;e=e.nextDep)w(e,!0)}t||--n.sc||!n.map||n.map.delete(n.key)}function _(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let E=!0;const I=[];function S(){I.push(E),E=!1}function O(){const e=I.pop();E=void 0===e||e}function T(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const e=o;o=void 0;try{t()}finally{o=e}}}let R=0;class k{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class A{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!o||!E||o===this.computed)return;let t=this.activeLink;if(void 0===t||t.sub!==o)t=this.activeLink=new k(o,this),o.deps?(t.prevDep=o.depsTail,o.depsTail.nextDep=t,o.depsTail=t):o.deps=o.depsTail=t,C(t);else if(-1===t.version&&(t.version=this.version,t.nextDep)){const e=t.nextDep;e.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=e),t.prevDep=o.depsTail,t.nextDep=void 0,o.depsTail.nextDep=t,o.depsTail=t,o.deps===t&&(o.deps=e)}return t}trigger(e){this.version++,R++,this.notify(e)}notify(e){p();try{0;for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{m()}}}function C(e){if(e.dep.sc++,4&e.sub.flags){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let e=t.deps;e;e=e.nextDep)C(e)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const P=new WeakMap,N=Symbol(""),x=Symbol(""),D=Symbol("");function L(e,t,n){if(E&&o){let t=P.get(e);t||P.set(e,t=new Map);let r=t.get(n);r||(t.set(n,r=new A),r.map=t,r.key=n),r.track()}}function j(e,t,n,i,o,s){const a=P.get(e);if(!a)return void R++;const c=e=>{e&&e.trigger()};if(p(),"clear"===t)a.forEach(c);else{const o=(0,r.kJ)(e),s=o&&(0,r.S0)(n);if(o&&"length"===n){const e=Number(i);a.forEach(((t,n)=>{("length"===n||n===D||!(0,r.yk)(n)&&n>=e)&&c(t)}))}else switch((void 0!==n||a.has(void 0))&&c(a.get(n)),s&&c(a.get(D)),t){case"add":o?s&&c(a.get("length")):(c(a.get(N)),(0,r._N)(e)&&c(a.get(x)));break;case"delete":o||(c(a.get(N)),(0,r._N)(e)&&c(a.get(x)));break;case"set":(0,r._N)(e)&&c(a.get(N));break}}m()}function M(e){const t=Oe(e);return t===e?t:(L(t,"iterate",D),Ie(e)?t:Ee(e)?_e(e)?t.map((e=>ke(Re(e)))):t.map(ke):t.map(Re))}function U(e){return L(e=Oe(e),"iterate",D),e}function F(e,t){return Ee(e)?_e(e)?ke(Re(t)):ke(t):Re(t)}const B={__proto__:null,[Symbol.iterator](){return $(this,Symbol.iterator,(e=>F(this,e)))},concat(...e){return M(this).concat(...e.map((e=>(0,r.kJ)(e)?M(e):e)))},entries(){return $(this,"entries",(e=>(e[1]=F(this,e[1]),e)))},every(e,t){return z(this,"every",e,t,void 0,arguments)},filter(e,t){return z(this,"filter",e,t,(e=>e.map((e=>F(this,e)))),arguments)},find(e,t){return z(this,"find",e,t,(e=>F(this,e)),arguments)},findIndex(e,t){return z(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return z(this,"findLast",e,t,(e=>F(this,e)),arguments)},findLastIndex(e,t){return z(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return z(this,"forEach",e,t,void 0,arguments)},includes(...e){return W(this,"includes",e)},indexOf(...e){return W(this,"indexOf",e)},join(e){return M(this).join(e)},lastIndexOf(...e){return W(this,"lastIndexOf",e)},map(e,t){return z(this,"map",e,t,void 0,arguments)},pop(){return J(this,"pop")},push(...e){return J(this,"push",e)},reduce(e,...t){return q(this,"reduce",e,t)},reduceRight(e,...t){return q(this,"reduceRight",e,t)},shift(){return J(this,"shift")},some(e,t){return z(this,"some",e,t,void 0,arguments)},splice(...e){return J(this,"splice",e)},toReversed(){return M(this).toReversed()},toSorted(e){return M(this).toSorted(e)},toSpliced(...e){return M(this).toSpliced(...e)},unshift(...e){return J(this,"unshift",e)},values(){return $(this,"values",(e=>F(this,e)))}};function $(e,t,n){const r=U(e),i=r[t],o=i.call(r);if(r!==e&&!Ie(e)){if("Array Iterator"===o[Symbol.toStringTag]){const e=Object.create(Object.getPrototypeOf(o));return e.next=()=>V(o.next(),n),i!==H[t]&&Object.defineProperties(e,{return:{get(){const e=o.return;return"function"===typeof e?e.bind(o):e}},throw:{get(){const e=o.throw;return"function"===typeof e?e.bind(o):e}}}),e}o._next=o.next,o.next=()=>V(o._next(),n)}return o}function V(e,t){return e.done||(e.value=t(e.value)),e}const H=Array.prototype;function z(e,t,n,r,i,o){const s=U(e),a=s!==e&&!Ie(e),c=s[t];if(c!==H[t]){const t=c.apply(e,o);return a?Re(t):t}let l=n;s!==e&&(a?l=function(t,r){return n.call(this,F(e,t),r,e)}:n.length>2&&(l=function(t,r){return n.call(this,t,r,e)}));const u=c.call(s,l,r);return a&&i?i(u):u}function q(e,t,n,r){const i=U(e),o=i!==e&&!Ie(e);let s=n,a=!1;i!==e&&(o?(a=0===r.length,s=function(t,r,i){return a&&(a=!1,t=F(e,t)),n.call(this,t,F(e,r),i,e)}):n.length>3&&(s=function(t,r,i){return n.call(this,t,r,i,e)}));const c=i[t](s,...r);return a?F(e,c):c}function W(e,t,n){const r=Oe(e);L(r,"iterate",D);const i=r[t](...n);return-1!==i&&!1!==i||!Se(n[0])?i:(n[0]=Oe(n[0]),r[t](...n))}function J(e,t,n=[]){S(),p();const r=Oe(e)[t].apply(e,n);return m(),O(),r}const G=(0,r.fY)("__proto__,__v_isRef,__isVue"),K=new Set(Object.getOwnPropertyNames(Symbol).filter((e=>"arguments"!==e&&"caller"!==e)).map((e=>Symbol[e])).filter(r.yk));function X(e){(0,r.yk)(e)||(e=String(e));const t=Oe(this);return L(t,"has",e),t.hasOwnProperty(e)}class Z{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if("__v_skip"===t)return e["__v_skip"];const i=this._isReadonly,o=this._isShallow;if("__v_isReactive"===t)return!i;if("__v_isReadonly"===t)return i;if("__v_isShallow"===t)return o;if("__v_raw"===t)return n===(i?o?me:pe:o?he:fe).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;const s=(0,r.kJ)(e);if(!i){let e;if(s&&(e=B[t]))return e;if("hasOwnProperty"===t)return X}const a=Reflect.get(e,t,Ae(e)?e:n);if((0,r.yk)(t)?K.has(t):G(t))return a;if(i||L(e,"get",t),o)return a;if(Ae(a)){const e=s&&(0,r.S0)(t)?a:a.value;return i&&(0,r.Kn)(e)?be(e):e}return(0,r.Kn)(a)?i?be(a):ve(a):a}}class Y extends Z{constructor(e=!1){super(!1,e)}set(e,t,n,i){let o=e[t];const s=(0,r.kJ)(e)&&(0,r.S0)(t);if(!this._isShallow){const e=Ee(o);if(Ie(n)||Ee(n)||(o=Oe(o),n=Oe(n)),!s&&Ae(o)&&!Ae(n))return e||(o.value=n),!0}const a=s?Number(t)<e.length:(0,r.RI)(e,t),c=Reflect.set(e,t,n,Ae(e)?e:i);return e===Oe(i)&&c&&(a?(0,r.aU)(n,o)&&j(e,"set",t,n,o):j(e,"add",t,n)),c}deleteProperty(e,t){const n=(0,r.RI)(e,t),i=e[t],o=Reflect.deleteProperty(e,t);return o&&n&&j(e,"delete",t,void 0,i),o}has(e,t){const n=Reflect.has(e,t);return(0,r.yk)(t)&&K.has(t)||L(e,"has",t),n}ownKeys(e){return L(e,"iterate",(0,r.kJ)(e)?"length":N),Reflect.ownKeys(e)}}class Q extends Z{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const ee=new Y,te=new Q,ne=new Y(!0),re=e=>e,ie=e=>Reflect.getPrototypeOf(e);function oe(e,t,n){return function(...i){const o=this["__v_raw"],s=Oe(o),a=(0,r._N)(s),c="entries"===e||e===Symbol.iterator&&a,l="keys"===e&&a,u=o[e](...i),d=n?re:t?ke:Re;return!t&&L(s,"iterate",l?x:N),(0,r.l7)(Object.create(u),{next(){const{value:e,done:t}=u.next();return t?{value:e,done:t}:{value:c?[d(e[0]),d(e[1])]:d(e),done:t}}})}}function se(e){return function(...t){return"delete"!==e&&("clear"===e?void 0:this)}}function ae(e,t){const n={get(n){const i=this["__v_raw"],o=Oe(i),s=Oe(n);e||((0,r.aU)(n,s)&&L(o,"get",n),L(o,"get",s));const{has:a}=ie(o),c=t?re:e?ke:Re;return a.call(o,n)?c(i.get(n)):a.call(o,s)?c(i.get(s)):void(i!==o&&i.get(n))},get size(){const t=this["__v_raw"];return!e&&L(Oe(t),"iterate",N),t.size},has(t){const n=this["__v_raw"],i=Oe(n),o=Oe(t);return e||((0,r.aU)(t,o)&&L(i,"has",t),L(i,"has",o)),t===o?n.has(t):n.has(t)||n.has(o)},forEach(n,r){const i=this,o=i["__v_raw"],s=Oe(o),a=t?re:e?ke:Re;return!e&&L(s,"iterate",N),o.forEach(((e,t)=>n.call(r,a(e),a(t),i)))}};(0,r.l7)(n,e?{add:se("add"),set:se("set"),delete:se("delete"),clear:se("clear")}:{add(e){const n=Oe(this),i=ie(n),o=Oe(e),s=t||Ie(e)||Ee(e)?e:o,a=i.has.call(n,s)||(0,r.aU)(e,s)&&i.has.call(n,e)||(0,r.aU)(o,s)&&i.has.call(n,o);return a||(n.add(s),j(n,"add",s,s)),this},set(e,n){t||Ie(n)||Ee(n)||(n=Oe(n));const i=Oe(this),{has:o,get:s}=ie(i);let a=o.call(i,e);a||(e=Oe(e),a=o.call(i,e));const c=s.call(i,e);return i.set(e,n),a?(0,r.aU)(n,c)&&j(i,"set",e,n,c):j(i,"add",e,n),this},delete(e){const t=Oe(this),{has:n,get:r}=ie(t);let i=n.call(t,e);i||(e=Oe(e),i=n.call(t,e));const o=r?r.call(t,e):void 0,s=t.delete(e);return i&&j(t,"delete",e,void 0,o),s},clear(){const e=Oe(this),t=0!==e.size,n=void 0,r=e.clear();return t&&j(e,"clear",void 0,void 0,n),r}});const i=["keys","values","entries",Symbol.iterator];return i.forEach((r=>{n[r]=oe(r,e,t)})),n}function ce(e,t){const n=ae(e,t);return(i,o,s)=>"__v_isReactive"===o?!e:"__v_isReadonly"===o?e:"__v_isShallow"===o?t:"__v_raw"===o?i:Reflect.get((0,r.RI)(n,o)&&o in i?n:i,o,s)}const le={get:ce(!1,!1)},ue={get:ce(!1,!0)},de={get:ce(!0,!1)};const fe=new WeakMap,he=new WeakMap,pe=new WeakMap,me=new WeakMap;function ge(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function ve(e){return Ee(e)?e:we(e,!1,ee,le,fe)}function ye(e){return we(e,!1,ne,ue,he)}function be(e){return we(e,!0,te,de,pe)}function we(e,t,n,i,o){if(!(0,r.Kn)(e))return e;if(e["__v_raw"]&&(!t||!e["__v_isReactive"]))return e;if(e["__v_skip"]||!Object.isExtensible(e))return e;const s=o.get(e);if(s)return s;const a=ge((0,r.W7)(e));if(0===a)return e;const c=new Proxy(e,2===a?i:n);return o.set(e,c),c}function _e(e){return Ee(e)?_e(e["__v_raw"]):!(!e||!e["__v_isReactive"])}function Ee(e){return!(!e||!e["__v_isReadonly"])}function Ie(e){return!(!e||!e["__v_isShallow"])}function Se(e){return!!e&&!!e["__v_raw"]}function Oe(e){const t=e&&e["__v_raw"];return t?Oe(t):e}function Te(e){return!(0,r.RI)(e,"__v_skip")&&Object.isExtensible(e)&&(0,r.Nj)(e,"__v_skip",!0),e}const Re=e=>(0,r.Kn)(e)?ve(e):e,ke=e=>(0,r.Kn)(e)?be(e):e;function Ae(e){return!!e&&!0===e["__v_isRef"]}function Ce(e){return Ne(e,!1)}function Pe(e){return Ne(e,!0)}function Ne(e,t){return Ae(e)?e:new xe(e,t)}class xe{constructor(e,t){this.dep=new A,this["__v_isRef"]=!0,this["__v_isShallow"]=!1,this._rawValue=t?e:Oe(e),this._value=t?e:Re(e),this["__v_isShallow"]=t}get value(){return this.dep.track(),this._value}set value(e){const t=this._rawValue,n=this["__v_isShallow"]||Ie(e)||Ee(e);e=n?e:Oe(e),(0,r.aU)(e,t)&&(this._rawValue=e,this._value=n?e:Re(e),this.dep.trigger())}}function De(e){return Ae(e)?e.value:e}const Le={get:(e,t,n)=>"__v_raw"===t?e:De(Reflect.get(e,t,n)),set:(e,t,n,r)=>{const i=e[t];return Ae(i)&&!Ae(n)?(i.value=n,!0):Reflect.set(e,t,n,r)}};function je(e){return _e(e)?e:new Proxy(e,Le)}class Me{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new A(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=R-1,this.next=void 0,this.effect=this,this["__v_isReadonly"]=!t,this.isSSR=n}notify(){if(this.flags|=16,!(8&this.flags||o===this))return h(this,!0),!0}get value(){const e=this.dep.track();return b(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function Ue(e,t,n=!1){let i,o;(0,r.mf)(e)?i=e:(i=e.get,o=e.set);const s=new Me(i,o,n);return s}const Fe={},Be=new WeakMap;let $e;function Ve(e,t=!1,n=$e){if(n){let t=Be.get(n);t||Be.set(n,t=[]),t.push(e)}else 0}function He(e,t,n=r.kT){const{immediate:i,deep:o,once:s,scheduler:c,augmentJob:u,call:d}=n,f=e=>o?e:Ie(e)||!1===o||0===o?ze(e,1):ze(e);let h,p,m,g,v=!1,y=!1;if(Ae(e)?(p=()=>e.value,v=Ie(e)):_e(e)?(p=()=>f(e),v=!0):(0,r.kJ)(e)?(y=!0,v=e.some((e=>_e(e)||Ie(e))),p=()=>e.map((e=>Ae(e)?e.value:_e(e)?f(e):(0,r.mf)(e)?d?d(e,2):e():void 0))):p=(0,r.mf)(e)?t?d?()=>d(e,2):e:()=>{if(m){S();try{m()}finally{O()}}const t=$e;$e=h;try{return d?d(e,3,[g]):e(g)}finally{$e=t}}:r.dG,t&&o){const e=p,t=!0===o?1/0:o;p=()=>ze(e(),t)}const b=a(),w=()=>{h.stop(),b&&b.active&&(0,r.Od)(b.effects,h)};if(s&&t){const e=t;t=(...t)=>{try{return e(...t)}finally{w()}}}let _=y?new Array(e.length).fill(Fe):Fe;const E=e=>{if(1&h.flags&&(h.dirty||e))if(t){const n=h.run();if(e||o||v||(y?n.some(((e,t)=>(0,r.aU)(e,_[t]))):(0,r.aU)(n,_))){const e=$e;S();try{m&&m(),$e=h;const r=[n,_===Fe?void 0:y&&_[0]===Fe?[]:_,g];_=n,d?d(t,3,r):t(...r)}finally{$e=e,O()}}}else h.run()};return u&&u(E),h=new l(p),h.scheduler=c?()=>c(E,!1):E,g=e=>Ve(e,!1,h),m=h.onStop=()=>{const e=Be.get(h);if(e){if(d)d(e,4);else for(const t of e)t();Be.delete(h)}},t?i?E(!0):_=h.run():c?c(E.bind(null,!0),!0):h.run(),w.pause=h.pause.bind(h),w.resume=h.resume.bind(h),w.stop=w,w}function ze(e,t=1/0,n){if(t<=0||!(0,r.Kn)(e)||e["__v_skip"])return e;if(n=n||new Map,(n.get(e)||0)>=t)return e;if(n.set(e,t),t--,Ae(e))ze(e.value,t,n);else if((0,r.kJ)(e))for(let r=0;r<e.length;r++)ze(e[r],t,n);else if((0,r.DM)(e)||(0,r._N)(e))e.forEach((e=>{ze(e,t,n)}));else if((0,r.PO)(e)){for(const r in e)ze(e[r],t,n);for(const r of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,r)&&ze(e[r],t,n)}return e}},3396:function(e,t,n){"use strict";n.d(t,{$d:function(){return s},FN:function(){return Cn},Fl:function(){return Gn},HY:function(){return Kt},JJ:function(){return x},Ko:function(){return xe},Q6:function(){return Q},U2:function(){return X},Us:function(){return Mt},Wm:function(){return pn},Y3:function(){return g},Y8:function(){return q},YP:function(){return M},_:function(){return hn},aZ:function(){return te},f3:function(){return D},h:function(){return Kn},iD:function(){return an},ic:function(){return _e},kq:function(){return bn},nJ:function(){return J},nK:function(){return Y},up:function(){return Ae},w5:function(){return P},wg:function(){return tn}});n(7658),n(2087),n(541);var r=n(4870),i=n(7139);function o(e,t,n,r){try{return r?e(...r):e()}catch(i){a(i,t,n)}}function s(e,t,n,r){if((0,i.mf)(e)){const s=o(e,t,n,r);return s&&(0,i.tI)(s)&&s.catch((e=>{a(e,t,n)})),s}if((0,i.kJ)(e)){const i=[];for(let o=0;o<e.length;o++)i.push(s(e[o],t,n,r));return i}}function a(e,t,n,s=!0){const a=t?t.vnode:null,{errorHandler:l,throwUnhandledErrorInProduction:u}=t&&t.appContext.config||i.kT;if(t){let i=t.parent;const s=t.proxy,a=`https://vuejs.org/error-reference/#runtime-${n}`;while(i){const t=i.ec;if(t)for(let n=0;n<t.length;n++)if(!1===t[n](e,s,a))return;i=i.parent}if(l)return(0,r.Jd)(),o(l,null,10,[e,s,a]),void(0,r.lk)()}c(e,n,a,s,u)}function c(e,t,n,r=!0,i=!1){if(i)throw e;console.error(e)}const l=[];let u=-1;const d=[];let f=null,h=0;const p=Promise.resolve();let m=null;function g(e){const t=m||p;return e?t.then(this?e.bind(this):e):t}function v(e){let t=u+1,n=l.length;while(t<n){const r=t+n>>>1,i=l[r],o=O(i);o<e||o===e&&2&i.flags?t=r+1:n=r}return t}function y(e){if(!(1&e.flags)){const t=O(e),n=l[l.length-1];!n||!(2&e.flags)&&t>=O(n)?l.push(e):l.splice(v(t),0,e),e.flags|=1,b()}}function b(){m||(m=p.then(T))}function w(e){if((0,i.kJ)(e))for(let t=0;t<e.length;t++)d.push(e[t]);else f&&-1===e.id?f.splice(h+1,0,e):1&e.flags||(d.push(e),e.flags|=1);b()}function _(e,t,n,r=u+1){for(0;r<l.length;r++){const n=l[r];if(n&&2&n.flags){if(e&&n.id!==e.uid||void 0!==t&&!(n.id>=t))continue;0,l.splice(r,1),r=e?r-1:u,4&n.flags&&(n.flags&=-2),n(),4&n.flags||(n.flags&=-2)}}}function E(e,t,n=0){if(d.length){let e=d,r=0;if(t){e=[];for(let i=0;i<d.length;i++){const o=d[i];(void 0!==o.i?!o.i||o.i.uid<n:t.has(o))?d[r++]=o:e.push(o)}}const i=[...new Set(e)].sort(((e,t)=>O(e)-O(t)));if(d.length=r,f){for(let e=0;e<i.length;e++)f.push(i[e]);return}for(f=i,h=0;h<f.length;h++){const e=f[h];0,4&e.flags&&(e.flags&=-2),8&e.flags||e(),e.flags&=-2}f=null,h=0}}let I=!1;function S(e,t){if(I)return void e();const n=void 0===t?void 0:new Set(d);e(),I=!0;try{_(void 0,t),E(void 0,n,t)}finally{I=!1}}const O=e=>null==e.id?2&e.flags?-1:1/0:e.id;function T(e){i.dG;try{for(u=0;u<l.length;u++){const e=l[u];!e||8&e.flags||(4&e.flags&&(e.flags&=-2),o(e,e.i,e.i?15:14),4&e.flags||(e.flags&=-2))}}finally{for(;u<l.length;u++){const e=l[u];e&&(e.flags&=-2)}u=-1,l.length=0,E(e),m=null,(l.length||d.length)&&T(e)}}let R=!1;let k=null,A=null;function C(e){const t=k;return k=e,A=e&&e.type.__scopeId||null,t}function P(e,t=k,n){if(!t)return e;if(e._n)return e;const r=(...n)=>{r._d&&on(-1);const i=C(t),o=Qt.length;let s;try{s=e(...n)}finally{for(let e=Qt.length;e>o;e--)nn();C(i),r._d&&on(1)}return s};return r._n=!0,r._c=!0,r._d=!0,r}function N(e,t,n,i){const o=e.dirs,a=t&&t.dirs;for(let c=0;c<o.length;c++){const l=o[c];a&&(l.oldValue=a[c].value);let u=l.dir[i];u&&((0,r.Jd)(),s(u,n,8,[e.el,l,e,t]),(0,r.lk)())}}function x(e,t){if(An){let n=An.provides;const r=An.parent&&An.parent.provides;r===n&&(n=An.provides=Object.create(r)),n[e]=t}}function D(e,t,n=!1){const r=Cn();if(r||rt){let o=rt?rt._context.provides:r?null==r.parent||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(o&&e in o)return o[e];if(arguments.length>1)return n&&(0,i.mf)(t)?t.call(r&&r.proxy):t}else 0}const L=Symbol.for("v-scx"),j=()=>{{const e=D(L);return e}};function M(e,t,n){return U(e,t,n)}function U(e,t,n=i.kT){const{immediate:o,deep:a,flush:c,once:l}=n;const u=(0,i.l7)({},n);const d=t&&o||!t&&"post"!==c;let f;if(Un)if("sync"===c){const e=j();f=e.__watcherHandles||(e.__watcherHandles=[])}else if(!d){const e=()=>{};return e.stop=i.dG,e.resume=i.dG,e.pause=i.dG,e}const h=An;u.call=(e,t,n)=>s(e,h,t,n);let p=!1;"post"===c?u.scheduler=e=>{e.i=h,jt(e,h&&h.suspense)}:"sync"!==c&&(p=!0,u.scheduler=(e,t)=>{t?e():y(e)}),u.augmentJob=e=>{t&&(e.flags|=4),p&&(e.flags|=2,h&&(e.id=h.uid,e.i=h))};const m=(0,r.YP)(e,t,u);return Un&&(f?f.push(m):d&&m()),m}function F(e,t,n){const r=this.proxy,o=(0,i.HD)(e)?e.includes(".")?B(r,e):()=>r[e]:e.bind(r,r);let s;(0,i.mf)(t)?s=t:(s=t.handler,n=t);const a=xn(this),c=U(o,s.bind(r),n);return a(),c}function B(e,t){const n=t.split(".");return()=>{let t=e;for(let e=0;e<n.length&&t;e++)t=t[n[e]];return t}}const $=Symbol("_vte"),V=e=>e.__isTeleport;const H=Symbol("_leaveCb"),z=Symbol("_enterCb");function q(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return be((()=>{e.isMounted=!0})),Ee((()=>{e.isUnmounting=!0})),e}const W=[Function,Array],J={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:W,onEnter:W,onAfterEnter:W,onEnterCancelled:W,onBeforeLeave:W,onLeave:W,onAfterLeave:W,onLeaveCancelled:W,onBeforeAppear:W,onAppear:W,onAfterAppear:W,onAppearCancelled:W};function G(e){let t=e[0];if(e.length>1){let n=!1;for(const r of e)if(r.type!==Zt){0,t=r,n=!0;break}}return t}function K(e,t){const{leavingVNodes:n}=e;let r=n.get(t.type);return r||(r=Object.create(null),n.set(t.type,r)),r}function X(e,t,n,r,o){const{appear:a,mode:c,persisted:l=!1,onBeforeEnter:u,onEnter:d,onAfterEnter:f,onEnterCancelled:h,onBeforeLeave:p,onLeave:m,onAfterLeave:g,onLeaveCancelled:v,onBeforeAppear:y,onAppear:b,onAfterAppear:w,onAppearCancelled:_}=t,E=String(e.key),I=K(n,e),S=(e,t)=>{e&&s(e,r,9,t)},O=(e,t)=>{const n=t[1];S(e,t),(0,i.kJ)(e)?e.every((e=>e.length<=1))&&n():e.length<=1&&n()},T={mode:c,persisted:l,beforeEnter(t){let r=u;if(!n.isMounted){if(!a)return;r=y||u}t[H]&&t[H](!0);const i=I[E];if(i&&un(e,i)){let e=i.el[H];if(!e){const t=ee(i);e=t&&t.el[H]}e&&e()}S(r,[t])},enter(t){if(!R&&I[E]===e)return;let r=d,i=f,o=h;if(!n.isMounted){if(!a)return;r=b||d,i=w||f,o=_||h}let s=!1;t[z]=e=>{s||(s=!0,S(e?o:i,[t]),T.delayedLeave&&T.delayedLeave(),t[z]=void 0)};const c=t[z].bind(null,!1);r?O(r,[t,c]):c()},leave(t,r){const i=String(e.key);if(t[z]&&t[z](!0),n.isUnmounting)return r();S(p,[t]);let o=!1;t[H]=n=>{o||(o=!0,r(),S(n?v:g,[t]),t[H]=void 0,I[i]===e&&delete I[i])};const s=t[H].bind(null,!1);I[i]=e,m?O(m,[t,s]):s()},clone(e){const i=X(e,t,n,r,o);return o&&o(i),i}};return T}function Z(e){if(!ce(e))return V(e.type)&&e.children?G(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:t,children:n}=e;if(n){if(16&t)return n[0];if(32&t&&(0,i.mf)(n.default))return n.default()}}function Y(e,t){if(6&e.shapeFlag&&e.component){e.transition=t;const n=e.component.subTree;Y(V(n.type)&&Z(n)||n,t)}else if(128&e.shapeFlag)e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback);else if(e.transition=t,e.type===Kt&&(0,i.kJ)(e.children)){const n=ut(e.children,!1);n&&Y(n,t)}}function Q(e,t=!1,n){let r=[],i=0;for(let o=0;o<e.length;o++){let s=e[o];const a=null==n?s.key:String(n)+String(null!=s.key?s.key:o);s.type===Kt?(128&s.patchFlag&&i++,r=r.concat(Q(s.children,t,a))):(t||s.type!==Zt)&&r.push(null!=a?vn(s,{key:a}):s)}if(i>1)for(let o=0;o<r.length;o++)r[o].patchFlag=-2;return r}function ee(e){if(e.component)return ee(e.component.subTree);if(e.type===Kt){const t=(0,i.kJ)(e.children)&&ut(e.children,!1);return t?ee(t):void 0}return e.type!==Zt?e:void 0}function te(e,t){return(0,i.mf)(e)?(()=>(0,i.l7)({name:e.name},t,{setup:e}))():e}function ne(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function re(e,t){let n;return!(!(n=Object.getOwnPropertyDescriptor(e,t))||n.configurable)}const ie=new WeakMap;function oe(e,t,n,s,a=!1){if((0,i.kJ)(e))return void e.forEach(((e,r)=>oe(e,t&&((0,i.kJ)(t)?t[r]:t),n,s,a)));if(ae(s)&&!a)return void(512&s.shapeFlag&&s.type.__asyncResolved&&s.component.subTree.component&&oe(e,t,n,s.component.subTree));const c=4&s.shapeFlag?qn(s.component):s.el,l=a?null:c,{i:u,r:d}=e;const f=t&&t.r,h=u.refs===i.kT?u.refs={}:u.refs,p=u.setupState,m=(0,r.IU)(p),g=p===i.kT?i.NO:e=>!re(h,e)&&(0,i.RI)(m,e),v=(e,t)=>!t||!re(h,t);if(null!=f&&f!==d)if(se(t),(0,i.HD)(f))h[f]=null,g(f)&&(p[f]=null);else if((0,r.dq)(f)){const e=t;v(f,e.k)&&(f.value=null),e.k&&(h[e.k]=null)}if((0,i.mf)(d))o(d,u,12,[l,h]);else{const t=(0,i.HD)(d),o=(0,r.dq)(d);if(t||o){const r=()=>{if(e.f){const n=t?g(d)?p[d]:h[d]:v(d)||!e.k?d.value:h[e.k];if(a)(0,i.kJ)(n)&&(0,i.Od)(n,c);else if((0,i.kJ)(n))n.includes(c)||n.push(c);else if(t)h[d]=[c],g(d)&&(p[d]=h[d]);else{const t=[c];v(d,e.k)&&(d.value=t),e.k&&(h[e.k]=t)}}else t?(h[d]=l,g(d)&&(p[d]=l)):o&&(v(d,e.k)&&(d.value=l),e.k&&(h[e.k]=l))};if(l){const t=()=>{r(),ie.delete(e)};t.id=-1,ie.set(e,t),jt(t,n)}else se(e),r()}else 0}}function se(e){const t=ie.get(e);t&&(t.flags|=8,ie.delete(e))}(0,i.E9)().requestIdleCallback,(0,i.E9)().cancelIdleCallback;const ae=e=>!!e.type.__asyncLoader;const ce=e=>e.type.__isKeepAlive;RegExp,RegExp;function le(e,t){return(0,i.kJ)(e)?e.some((e=>le(e,t))):(0,i.HD)(e)?e.split(",").includes(t):!!(0,i.Kj)(e)&&(e.lastIndex=0,e.test(t))}function ue(e,t){fe(e,"a",t)}function de(e,t){fe(e,"da",t)}function fe(e,t,n=An){const r=e.__wdc||(e.__wdc=()=>{let t=n;while(t){if(t.isDeactivated)return;t=t.parent}return e()});if(ge(t,r,n),n){let e=n.parent;while(e&&e.parent)ce(e.parent.vnode)&&he(r,t,n,e),e=e.parent}}function he(e,t,n,r){const o=ge(t,e,r,!0);Ie((()=>{(0,i.Od)(r[t],o)}),n)}function pe(e){e.shapeFlag&=-257,e.shapeFlag&=-513}function me(e){return 128&e.shapeFlag?e.ssContent:e}function ge(e,t,n=An,i=!1){if(n){const o=n[e]||(n[e]=[]),a=t.__weh||(t.__weh=(...i)=>{(0,r.Jd)();const o=xn(n),a=s(t,n,e,i);return o(),(0,r.lk)(),a});return i?o.unshift(a):o.push(a),a}}const ve=e=>(t,n=An)=>{Un&&"sp"!==e||ge(e,((...e)=>t(...e)),n)},ye=ve("bm"),be=ve("m"),we=ve("bu"),_e=ve("u"),Ee=ve("bum"),Ie=ve("um"),Se=ve("sp"),Oe=ve("rtg"),Te=ve("rtc");function Re(e,t=An){ge("ec",e,t)}const ke="components";function Ae(e,t){return Pe(ke,e,!0,t)||e}const Ce=Symbol.for("v-ndc");function Pe(e,t,n=!0,r=!1){const o=k||An;if(o){const n=o.type;if(e===ke){const e=Wn(n,!1);if(e&&(e===t||e===(0,i._A)(t)||e===(0,i.kC)((0,i._A)(t))))return n}const s=Ne(o[e]||n[e],t)||Ne(o.appContext[e],t);return!s&&r?n:s}}function Ne(e,t){return e&&(e[t]||e[(0,i._A)(t)]||e[(0,i.kC)((0,i._A)(t))])}function xe(e,t,n,o){let s;const a=n&&n[o],c=(0,i.kJ)(e);if(c||(0,i.HD)(e)){const n=c&&(0,r.PG)(e);let i=!1,o=!1;n&&(i=!(0,r.yT)(e),o=(0,r.$y)(e),e=(0,r.XB)(e)),s=new Array(e.length);for(let c=0,l=e.length;c<l;c++)s[c]=t(i?o?(0,r.BX)((0,r.YL)(e[c])):(0,r.YL)(e[c]):e[c],c,void 0,a&&a[c])}else if("number"===typeof e)if(!Number.isInteger(e)||e<0)s=[];else{s=new Array(e);for(let n=0;n<e;n++)s[n]=t(n+1,n,void 0,a&&a[n])}else if((0,i.Kn)(e))if(e[Symbol.iterator])s=Array.from(e,((e,n)=>t(e,n,void 0,a&&a[n])));else{const n=Object.keys(e);s=new Array(n.length);for(let r=0,i=n.length;r<i;r++){const i=n[r];s[r]=t(e[i],i,r,a&&a[r])}}else s=[];return n&&(n[o]=s),s}const De=e=>e?Ln(e)?qn(e):De(e.parent):null,Le=(0,i.l7)(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>De(e.parent),$root:e=>De(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>ze(e),$forceUpdate:e=>e.f||(e.f=()=>{y(e.update)}),$nextTick:e=>e.n||(e.n=g.bind(e.proxy)),$watch:e=>F.bind(e)}),je=(e,t)=>e!==i.kT&&!e.__isScriptSetup&&(0,i.RI)(e,t),Me={get({_:e},t){if("__v_skip"===t)return!0;const{ctx:n,setupState:o,data:s,props:a,accessCache:c,type:l,appContext:u}=e;if("$"!==t[0]){const e=c[t];if(void 0!==e)switch(e){case 1:return o[t];case 2:return s[t];case 4:return n[t];case 3:return a[t]}else{if(je(o,t))return c[t]=1,o[t];if(s!==i.kT&&(0,i.RI)(s,t))return c[t]=2,s[t];if((0,i.RI)(a,t))return c[t]=3,a[t];if(n!==i.kT&&(0,i.RI)(n,t))return c[t]=4,n[t];Fe&&(c[t]=0)}}const d=Le[t];let f,h;return d?("$attrs"===t&&(0,r.j)(e.attrs,"get",""),d(e)):(f=l.__cssModules)&&(f=f[t])?f:n!==i.kT&&(0,i.RI)(n,t)?(c[t]=4,n[t]):(h=u.config.globalProperties,(0,i.RI)(h,t)?h[t]:void 0)},set({_:e},t,n){const{data:r,setupState:o,ctx:s}=e;return je(o,t)?(o[t]=n,!0):r!==i.kT&&(0,i.RI)(r,t)?(r[t]=n,!0):!(0,i.RI)(e.props,t)&&(("$"!==t[0]||!(t.slice(1)in e))&&(s[t]=n,!0))},has({_:{data:e,setupState:t,accessCache:n,ctx:r,appContext:o,props:s,type:a}},c){let l;return!!(n[c]||e!==i.kT&&"$"!==c[0]&&(0,i.RI)(e,c)||je(t,c)||(0,i.RI)(s,c)||(0,i.RI)(r,c)||(0,i.RI)(Le,c)||(0,i.RI)(o.config.globalProperties,c)||(l=a.__cssModules)&&l[c])},defineProperty(e,t,n){return null!=n.get?e._.accessCache[t]=0:(0,i.RI)(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function Ue(e){return(0,i.kJ)(e)?e.reduce(((e,t)=>(e[t]=null,e)),{}):e}let Fe=!0;function Be(e){const t=ze(e),n=e.proxy,o=e.ctx;Fe=!1,t.beforeCreate&&Ve(t.beforeCreate,e,"bc");const{data:s,computed:a,methods:c,watch:l,provide:u,inject:d,created:f,beforeMount:h,mounted:p,beforeUpdate:m,updated:g,activated:v,deactivated:y,beforeDestroy:b,beforeUnmount:w,destroyed:_,unmounted:E,render:I,renderTracked:S,renderTriggered:O,errorCaptured:T,serverPrefetch:R,expose:k,inheritAttrs:A,components:C,directives:P,filters:N}=t,D=null;if(d&&$e(d,o,D),c)for(const r in c){const e=c[r];(0,i.mf)(e)&&(o[r]=e.bind(n))}if(s){0;const t=s.call(n,n);0,(0,i.Kn)(t)&&(e.data=(0,r.qj)(t))}if(Fe=!0,a)for(const r in a){const e=a[r],t=(0,i.mf)(e)?e.bind(n,n):(0,i.mf)(e.get)?e.get.bind(n,n):i.dG;0;const s=!(0,i.mf)(e)&&(0,i.mf)(e.set)?e.set.bind(n):i.dG,c=Gn({get:t,set:s});Object.defineProperty(o,r,{enumerable:!0,configurable:!0,get:()=>c.value,set:e=>c.value=e})}if(l)for(const r in l)He(l[r],o,n,r);if(u){const e=(0,i.mf)(u)?u.call(n):u;Reflect.ownKeys(e).forEach((t=>{x(t,e[t])}))}function L(e,t){(0,i.kJ)(t)?t.forEach((t=>e(t.bind(n)))):t&&e(t.bind(n))}if(f&&Ve(f,e,"c"),L(ye,h),L(be,p),L(we,m),L(_e,g),L(ue,v),L(de,y),L(Re,T),L(Te,S),L(Oe,O),L(Ee,w),L(Ie,E),L(Se,R),(0,i.kJ)(k))if(k.length){const t=e.exposed||(e.exposed={});k.forEach((e=>{Object.defineProperty(t,e,{get:()=>n[e],set:t=>n[e]=t,enumerable:!0})}))}else e.exposed||(e.exposed={});I&&e.render===i.dG&&(e.render=I),null!=A&&(e.inheritAttrs=A),C&&(e.components=C),P&&(e.directives=P),R&&ne(e)}function $e(e,t,n=i.dG){(0,i.kJ)(e)&&(e=Ke(e));for(const o in e){const n=e[o];let s;s=(0,i.Kn)(n)?"default"in n?D(n.from||o,n.default,!0):D(n.from||o):D(n),(0,r.dq)(s)?Object.defineProperty(t,o,{enumerable:!0,configurable:!0,get:()=>s.value,set:e=>s.value=e}):t[o]=s}}function Ve(e,t,n){s((0,i.kJ)(e)?e.map((e=>e.bind(t.proxy))):e.bind(t.proxy),t,n)}function He(e,t,n,r){let o=r.includes(".")?B(n,r):()=>n[r];if((0,i.HD)(e)){const n=t[e];(0,i.mf)(n)&&M(o,n)}else if((0,i.mf)(e))M(o,e.bind(n));else if((0,i.Kn)(e))if((0,i.kJ)(e))e.forEach((e=>He(e,t,n,r)));else{const r=(0,i.mf)(e.handler)?e.handler.bind(n):t[e.handler];(0,i.mf)(r)&&M(o,r,e)}else 0}function ze(e){const t=e.type,{mixins:n,extends:r}=t,{mixins:o,optionsCache:s,config:{optionMergeStrategies:a}}=e.appContext,c=s.get(t);let l;return c?l=c:o.length||n||r?(l={},o.length&&o.forEach((e=>qe(l,e,a,!0))),qe(l,t,a)):l=t,(0,i.Kn)(t)&&s.set(t,l),l}function qe(e,t,n,r=!1){const{mixins:i,extends:o}=t;o&&qe(e,o,n,!0),i&&i.forEach((t=>qe(e,t,n,!0)));for(const s in t)if(r&&"expose"===s);else{const r=We[s]||n&&n[s];e[s]=r?r(e[s],t[s]):t[s]}return e}const We={data:Je,props:Ye,emits:Ye,methods:Ze,computed:Ze,beforeCreate:Xe,created:Xe,beforeMount:Xe,mounted:Xe,beforeUpdate:Xe,updated:Xe,beforeDestroy:Xe,beforeUnmount:Xe,destroyed:Xe,unmounted:Xe,activated:Xe,deactivated:Xe,errorCaptured:Xe,serverPrefetch:Xe,components:Ze,directives:Ze,watch:Qe,provide:Je,inject:Ge};function Je(e,t){return t?e?function(){return(0,i.l7)((0,i.mf)(e)?e.call(this,this):e,(0,i.mf)(t)?t.call(this,this):t)}:t:e}function Ge(e,t){return Ze(Ke(e),Ke(t))}function Ke(e){if((0,i.kJ)(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function Xe(e,t){return e?[...new Set([].concat(e,t))]:t}function Ze(e,t){return e?(0,i.l7)(Object.create(null),e,t):t}function Ye(e,t){return e?(0,i.kJ)(e)&&(0,i.kJ)(t)?[...new Set([...e,...t])]:(0,i.l7)(Object.create(null),Ue(e),Ue(null!=t?t:{})):t}function Qe(e,t){if(!e)return t;if(!t)return e;const n=(0,i.l7)(Object.create(null),e);for(const r in t)n[r]=Xe(e[r],t[r]);return n}function et(){return{app:null,config:{isNativeTag:i.NO,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let tt=0;function nt(e,t){return function(n,r=null){(0,i.mf)(n)||(n=(0,i.l7)({},n)),null==r||(0,i.Kn)(r)||(r=null);const o=et(),a=new WeakSet,c=[];let l=!1;const u=o.app={_uid:tt++,_component:n,_props:r,_container:null,_context:o,_instance:null,version:Xn,get config(){return o.config},set config(e){0},use(e,...t){return a.has(e)||(e&&(0,i.mf)(e.install)?(a.add(e),e.install(u,...t)):(0,i.mf)(e)&&(a.add(e),e(u,...t))),u},mixin(e){return o.mixins.includes(e)||o.mixins.push(e),u},component(e,t){return t?(o.components[e]=t,u):o.components[e]},directive(e,t){return t?(o.directives[e]=t,u):o.directives[e]},mount(i,s,a){if(!l){0;const c=u._ceVNode||pn(n,r);return c.appContext=o,!0===a?a="svg":!1===a&&(a=void 0),s&&t?t(c,i):e(c,i,a),l=!0,u._container=i,i.__vue_app__=u,qn(c.component)}},onUnmount(e){c.push(e)},unmount(){l&&(s(c,u._instance,16),e(null,u._container),delete u._container.__vue_app__)},provide(e,t){return o.provides[e]=t,u},runWithContext(e){const t=rt;rt=u;try{return e()}finally{rt=t}}};return u}}let rt=null;const it=(e,t)=>"modelValue"===t||"model-value"===t?e.modelModifiers:e[`${t}Modifiers`]||e[`${(0,i._A)(t)}Modifiers`]||e[`${(0,i.rs)(t)}Modifiers`];function ot(e,t,...n){if(e.isUnmounted)return;const r=e.vnode.props||i.kT;let o=n;const a=t.startsWith("update:"),c=a&&it(r,t.slice(7));let l;c&&(c.trim&&(o=n.map((e=>(0,i.HD)(e)?e.trim():e))),c.number&&(o=o.map(i.h5)));let u=r[l=(0,i.hR)(t)]||r[l=(0,i.hR)((0,i._A)(t))];!u&&a&&(u=r[l=(0,i.hR)((0,i.rs)(t))]),u&&s(u,e,6,o);const d=r[l+"Once"];if(d){if(e.emitted){if(e.emitted[l])return}else e.emitted={};e.emitted[l]=!0,s(d,e,6,o)}}const st=new WeakMap;function at(e,t,n=!1){const r=n?st:t.emitsCache,o=r.get(e);if(void 0!==o)return o;const s=e.emits;let a={},c=!1;if(!(0,i.mf)(e)){const r=e=>{const n=at(e,t,!0);n&&(c=!0,(0,i.l7)(a,n))};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}return s||c?((0,i.kJ)(s)?s.forEach((e=>a[e]=null)):(0,i.l7)(a,s),(0,i.Kn)(e)&&r.set(e,a),a):((0,i.Kn)(e)&&r.set(e,null),null)}function ct(e,t){return!(!e||!(0,i.F7)(t))&&(t=t.slice(2),t="Once"===t?t:t.replace(/Once$/,""),(0,i.RI)(e,t[0].toLowerCase()+t.slice(1))||(0,i.RI)(e,(0,i.rs)(t))||(0,i.RI)(e,t))}function lt(e){const{type:t,vnode:n,proxy:r,withProxy:o,propsOptions:[s],slots:c,attrs:l,emit:u,render:d,renderCache:f,props:h,data:p,setupState:m,ctx:g,inheritAttrs:v}=e,y=C(e);let b,w;try{if(4&n.shapeFlag){const e=o||r,t=e;b=wn(d.call(t,e,f,h,m,p,g)),w=l}else{const e=t;0,b=wn(e.length>1?e(h,{attrs:l,slots:c,emit:u}):e(h,null)),w=t.props?l:dt(l)}}catch(E){Qt.length=0,a(E,e,1),b=pn(Zt)}let _=b;if(w&&!1!==v){const e=Object.keys(w),{shapeFlag:t}=_;e.length&&7&t&&(s&&e.some(i.tR)&&(w=ft(w,s)),_=vn(_,w,!1,!0))}if(n.dirs&&(_=vn(_,null,!1,!0),_.dirs=_.dirs?_.dirs.concat(n.dirs):n.dirs),n.transition){const e=V(_.type)&&Z(_)||_;0,Y(e,n.transition)}return b=_,C(y),b}function ut(e,t=!0){let n;for(let r=0;r<e.length;r++){const t=e[r];if(!ln(t))return;if(t.type!==Zt||"v-if"===t.children){if(n)return;n=t}}return n}const dt=e=>{let t;for(const n in e)("class"===n||"style"===n||(0,i.F7)(n))&&((t||(t={}))[n]=e[n]);return t},ft=(e,t)=>{const n={};for(const r in e)(0,i.tR)(r)&&r.slice(9)in t||(n[r]=e[r]);return n};function ht(e,t,n){const{props:r,children:i,component:o}=e,{props:s,children:a,patchFlag:c}=t,l=o.emitsOptions;if(t.dirs||t.transition)return!0;if(!(n&&c>=0))return!(!i&&!a||a&&a.$stable)||r!==s&&(r?!s||pt(r,s,l):!!s);if(1024&c)return!0;if(16&c)return r?pt(r,s,l):!!s;if(8&c){const e=t.dynamicProps;for(let t=0;t<e.length;t++){const n=e[t];if(mt(s,r,n)&&!ct(l,n))return!0}}return!1}function pt(e,t,n){const r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let o=0;o<r.length;o++){const s=r[o];if(!(0,i.RI)(e,s)||mt(t,e,s)&&!ct(n,s))return!0}return!1}function mt(e,t,n){const r=e[n],o=t[n];return"style"===n&&(0,i.Kn)(r)&&(0,i.Kn)(o)?!(0,i.WV)(r,o):r!==o}function gt({vnode:e,parent:t,suspense:n},r){while(t){const n=t.subTree;if(n.suspense&&n.suspense.activeBranch===e&&(n.suspense.vnode.el=n.el=r,e=n),n!==e)break;(e=t.vnode).el=r,t=t.parent}n&&n.activeBranch===e&&(n.vnode.el=r)}const vt={},yt=()=>Object.create(vt),bt=e=>Object.getPrototypeOf(e)===vt;function wt(e,t,n,i=!1){const o={},s=yt();e.propsDefaults=Object.create(null),Et(e,t,o,s);for(const r in e.propsOptions[0])r in o||(o[r]=void 0);n?e.props=i?o:(0,r.Um)(o):e.type.props?e.props=o:e.props=s,e.attrs=s}function _t(e,t,n,o){const{props:s,attrs:a,vnode:{patchFlag:c}}=e,l=(0,r.IU)(s),[u]=e.propsOptions;let d=!1;if(!(o||c>0)||16&c){let r;Et(e,t,s,a)&&(d=!0);for(const o in l)t&&((0,i.RI)(t,o)||(r=(0,i.rs)(o))!==o&&(0,i.RI)(t,r))||(u?!n||void 0===n[o]&&void 0===n[r]||(s[o]=It(u,l,o,void 0,e,!0)):delete s[o]);if(a!==l)for(const e in a)t&&(0,i.RI)(t,e)||(delete a[e],d=!0)}else if(8&c){const n=e.vnode.dynamicProps;for(let r=0;r<n.length;r++){let o=n[r];if(ct(e.emitsOptions,o))continue;const c=t[o];if(u)if((0,i.RI)(a,o))c!==a[o]&&(a[o]=c,d=!0);else{const t=(0,i._A)(o);s[t]=It(u,l,t,c,e,!1)}else c!==a[o]&&(a[o]=c,d=!0)}}d&&(0,r.X$)(e.attrs,"set","")}function Et(e,t,n,o){const[s,a]=e.propsOptions;let c,l=!1;if(t)for(let r in t){if((0,i.Gg)(r))continue;const u=t[r];let d;s&&(0,i.RI)(s,d=(0,i._A)(r))?a&&a.includes(d)?(c||(c={}))[d]=u:n[d]=u:ct(e.emitsOptions,r)||r in o&&u===o[r]||(o[r]=u,l=!0)}if(a){const t=(0,r.IU)(n),o=c||i.kT;for(let r=0;r<a.length;r++){const c=a[r];n[c]=It(s,t,c,o[c],e,!(0,i.RI)(o,c))}}return l}function It(e,t,n,r,o,s){const a=e[n];if(null!=a){const e=(0,i.RI)(a,"default");if(e&&void 0===r){const e=a.default;if(a.type!==Function&&!a.skipFactory&&(0,i.mf)(e)){const{propsDefaults:i}=o;if(n in i)r=i[n];else{const s=xn(o);r=i[n]=e.call(null,t),s()}}else r=e;o.ce&&o.ce._setProp(n,r)}a[0]&&(s&&!e?r=!1:!a[1]||""!==r&&r!==(0,i.rs)(n)||(r=!0))}return r}const St=new WeakMap;function Ot(e,t,n=!1){const r=n?St:t.propsCache,o=r.get(e);if(o)return o;const s=e.props,a={},c=[];let l=!1;if(!(0,i.mf)(e)){const r=e=>{l=!0;const[n,r]=Ot(e,t,!0);(0,i.l7)(a,n),r&&c.push(...r)};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}if(!s&&!l)return(0,i.Kn)(e)&&r.set(e,i.Z6),i.Z6;if((0,i.kJ)(s))for(let d=0;d<s.length;d++){0;const e=(0,i._A)(s[d]);Tt(e)&&(a[e]=i.kT)}else if(s){0;for(const e in s){const t=(0,i._A)(e);if(Tt(t)){const n=s[e],r=a[t]=(0,i.kJ)(n)||(0,i.mf)(n)?{type:n}:(0,i.l7)({},n),o=r.type;let l=!1,u=!0;if((0,i.kJ)(o))for(let e=0;e<o.length;++e){const t=o[e],n=(0,i.mf)(t)&&t.name;if("Boolean"===n){l=!0;break}"String"===n&&(u=!1)}else l=(0,i.mf)(o)&&"Boolean"===o.name;r[0]=l,r[1]=u,(l||(0,i.RI)(r,"default"))&&c.push(t)}}}const u=[a,c];return(0,i.Kn)(e)&&r.set(e,u),u}function Tt(e){return"$"!==e[0]&&!(0,i.Gg)(e)}const Rt=e=>"_"===e||"_ctx"===e||"$stable"===e,kt=e=>(0,i.kJ)(e)?e.map(wn):[wn(e)],At=(e,t,n)=>{if(t._n)return t;const r=P(((...e)=>kt(t(...e))),n);return r._c=!1,r},Ct=(e,t,n)=>{const r=e._ctx;for(const o in e){if(Rt(o))continue;const n=e[o];if((0,i.mf)(n))t[o]=At(o,n,r);else if(null!=n){0;const e=kt(n);t[o]=()=>e}}},Pt=(e,t)=>{const n=kt(t);e.slots.default=()=>n},Nt=(e,t,n)=>{for(const r in t)!n&&Rt(r)||(e[r]=t[r])},xt=(e,t,n)=>{const r=e.slots=yt();if(32&e.vnode.shapeFlag){const e=t._;e?(Nt(r,t,n),n&&(0,i.Nj)(r,"_",e,!0)):Ct(t,r)}else t&&Pt(e,t)},Dt=(e,t,n)=>{const{vnode:r,slots:o}=e;let s=!0,a=i.kT;if(32&r.shapeFlag){const e=t._;e?n&&1===e?s=!1:Nt(o,t,n):(s=!t.$stable,Ct(t,o)),a=t}else t&&(Pt(e,t),a={default:1});if(s)for(const i in o)Rt(i)||null!=a[i]||delete o[i]};function Lt(){"boolean"!==typeof __VUE_PROD_HYDRATION_MISMATCH_DETAILS__&&((0,i.E9)().__VUE_PROD_HYDRATION_MISMATCH_DETAILS__=!1)}const jt=Gt;function Mt(e){return Ut(e)}function Ut(e,t){Lt();const n=(0,i.E9)();n.__VUE__=!0;const{insert:o,remove:s,patchProp:a,createElement:c,createText:l,createComment:u,setText:d,setElementText:f,parentNode:h,nextSibling:p,setScopeId:m=i.dG,insertStaticContent:g}=e,v=(e,t,n,r=null,o=null,s=null,a,c=null,l=!!t.dynamicChildren)=>{if(e===t)return;e&&!un(e,t)&&(r=Z(e),W(e,o,s,!0),e=null),-2===t.patchFlag&&(l=!1,t.dynamicChildren=null),t.dynamicChildren&&e&&e.dynamicChildren&&e.dynamicChildren.hasOnce&&(t.dynamicChildren===i.Z6&&(t.dynamicChildren=[]),t.dynamicChildren.hasOnce=!0);const{type:u,ref:d,shapeFlag:f}=t;switch(u){case Xt:b(e,t,n,r);break;case Zt:w(e,t,n,r);break;case Yt:null==e&&E(t,n,r,a);break;case Kt:D(e,t,n,r,o,s,a,c,l);break;default:1&f?T(e,t,n,r,o,s,a,c,l):6&f?L(e,t,n,r,o,s,a,c,l):(64&f||128&f)&&u.process(e,t,n,r,o,s,a,c,l,Q)}null!=d&&o?oe(d,e&&e.ref,s,t||e,!t):null==d&&e&&null!=e.ref&&oe(e.ref,null,s,e,!0)},b=(e,t,n,r)=>{if(null==e)o(t.el=l(t.children),n,r);else{const n=t.el=e.el;t.children!==e.children&&d(n,t.children)}},w=(e,t,n,r)=>{null==e?o(t.el=u(t.children||""),n,r):t.el=e.el},E=(e,t,n,r)=>{[e.el,e.anchor]=g(e.children,t,n,r,e.el,e.anchor)},I=({el:e,anchor:t},n,r)=>{let i;while(e&&e!==t)i=p(e),o(e,n,r),e=i;o(t,n,r)},O=({el:e,anchor:t})=>{let n;while(e&&e!==t)n=p(e),s(e),e=n;s(t)},T=(e,t,n,r,i,o,s,a,c)=>{if("svg"===t.type?s="svg":"math"===t.type&&(s="mathml"),null==e)R(t,n,r,i,o,s,a,c);else{const n=e.el&&e.el._isVueCE?e.el:null;try{n&&n._beginPatch(),C(e,t,i,o,s,a,c)}finally{n&&n._endPatch()}}},R=(e,t,n,r,s,l,u,d)=>{let h,p;const{props:m,shapeFlag:g,transition:v,dirs:y}=e;if(h=e.el=c(e.type,l,m&&m.is,m),8&g?f(h,e.children):16&g&&A(e.children,h,null,r,s,Ft(e,l),u,d),y&&N(e,null,r,"created"),k(h,e,e.scopeId,u,r),m){for(const e in m)"value"===e||(0,i.Gg)(e)||a(h,e,null,m[e],l,r);"value"in m&&a(h,"value",null,m.value,l),(p=m.onVnodeBeforeMount)&&Sn(p,r,e)}y&&N(e,null,r,"beforeMount");const b=$t(s,v);if(b&&v.beforeEnter(h),o(h,t,n),(p=m&&m.onVnodeMounted)||b||y){jt((()=>{try{p&&Sn(p,r,e),b&&v.enter(h),y&&N(e,null,r,"mounted")}finally{0}}),s)}},k=(e,t,n,r,i)=>{if(n&&m(e,n),r)for(let o=0;o<r.length;o++)m(e,r[o]);if(i){let n=i.subTree;if(t===n||Jt(n.type)&&(n.ssContent===t||n.ssFallback===t)){const t=i.vnode;k(e,t,t.scopeId,t.slotScopeIds,i.parent)}}},A=(e,t,n,r,i,o,s,a,c=0)=>{for(let l=c;l<e.length;l++){const c=e[l]=a?_n(e[l]):wn(e[l]);v(null,c,t,n,r,i,o,s,a)}},C=(e,t,n,r,o,s,c)=>{const l=t.el=e.el;let{patchFlag:u,dynamicChildren:d,dirs:h}=t;u|=16&e.patchFlag;const p=e.props||i.kT,m=t.props||i.kT;let g;if(n&&Bt(n,!1),(g=m.onVnodeBeforeUpdate)&&Sn(g,n,t,e),h&&N(t,e,n,"beforeUpdate"),n&&Bt(n,!0),!d||e.dynamicChildren&&e.dynamicChildren.length===d.length||(u=0,c=!1,d=null),(p.innerHTML&&null==m.innerHTML||p.textContent&&null==m.textContent)&&f(l,""),d?P(e.dynamicChildren,d,l,n,r,Ft(t,o),s):c||B(e,t,l,null,n,r,Ft(t,o),s,!1),u>0){if(16&u)x(l,p,m,n,o);else if(2&u&&p.class!==m.class&&a(l,"class",null,m.class,o),4&u&&a(l,"style",p.style,m.style,o),8&u){const e=t.dynamicProps;for(let t=0;t<e.length;t++){const r=e[t],i=p[r],s=m[r];s===i&&"value"!==r||a(l,r,i,s,o,n)}}1&u&&e.children!==t.children&&f(l,t.children)}else c||null!=d||x(l,p,m,n,o);((g=m.onVnodeUpdated)||h)&&jt((()=>{g&&Sn(g,n,t,e),h&&N(t,e,n,"updated")}),r)},P=(e,t,n,r,i,o,s)=>{for(let a=0;a<t.length;a++){const c=e[a],l=t[a],u=c.el||Wt(c),d=u&&(c.type===Kt||!un(c,l)||198&c.shapeFlag)?h(u):n;v(c,l,d,null,r,i,o,s,!0)}},x=(e,t,n,r,o)=>{if(t!==n){if(t!==i.kT)for(const s in t)(0,i.Gg)(s)||s in n||a(e,s,t[s],null,o,r);for(const s in n){if((0,i.Gg)(s))continue;const c=n[s],l=t[s];c!==l&&"value"!==s&&a(e,s,l,c,o,r)}"value"in n&&a(e,"value",t.value,n.value,o)}},D=(e,t,n,r,i,s,a,c,u)=>{const d=t.el=e?e.el:l(""),f=t.anchor=e?e.anchor:l("");let{patchFlag:h,dynamicChildren:p,slotScopeIds:m}=t;m&&(c=c?c.concat(m):m),null==e?(o(d,n,r),o(f,n,r),A(t.children||[],n,f,i,s,a,c,u)):h>0&&64&h&&p&&e.dynamicChildren&&e.dynamicChildren.length===p.length?(P(e.dynamicChildren,p,n,i,s,a,c),(null!=t.key||i&&t===i.subTree)&&Vt(e,t,!0)):B(e,t,n,f,i,s,a,c,u)},L=(e,t,n,r,i,o,s,a,c)=>{t.slotScopeIds=a,null==e?512&t.shapeFlag?i.ctx.activate(t,n,r,s,c):j(t,n,r,i,o,s,c):M(e,t,c)},j=(e,t,n,r,i,o,s)=>{const a=e.component=kn(e,r,i);if(ce(e)&&(a.ctx.renderer=Q),Fn(a,!1,s),a.asyncDep){if(i&&i.registerDep(a,U,s,o),!e.el){const r=a.subTree=pn(Zt);w(null,r,t,n),e.placeholder=r.el}}else U(a,e,t,n,i,o,s)},M=(e,t,n)=>{const r=t.component=e.component;if(ht(e,t,n)){if(r.asyncDep&&!r.asyncResolved)return t.el=e.el,t.placeholder=e.placeholder,void F(r,t,n);r.next=t,r.update()}else t.el=e.el,t.placeholder=e.placeholder,r.vnode=t},U=(e,t,n,o,s,a,c)=>{const l=()=>{if(e.isMounted){let{next:t,bu:n,u:r,parent:o,vnode:l}=e;{const n=zt(e);if(n)return t&&(t.el=l.el,F(e,t,c)),void n.asyncDep.then((()=>{jt((()=>{e.isUnmounted||d()}),s)}))}let u,f=t;0,Bt(e,!1),t?(t.el=l.el,F(e,t,c)):t=l,n&&(0,i.ir)(n),(u=t.props&&t.props.onVnodeBeforeUpdate)&&Sn(u,o,t,l),Bt(e,!0);const p=lt(e);0;const m=e.subTree;e.subTree=p,v(m,p,h(m.el),Z(m),e,s,a),t.el=p.el,null===f&&gt(e,p.el),r&&jt(r,s),(u=t.props&&t.props.onVnodeUpdated)&&jt((()=>Sn(u,o,t,l)),s)}else{let r;const{el:c,props:l}=t,{bm:u,m:d,parent:f,root:h,type:p}=e,m=ae(t);if(Bt(e,!1),u&&(0,i.ir)(u),!m&&(r=l&&l.onVnodeBeforeMount)&&Sn(r,f,t),Bt(e,!0),c&&ne){const t=()=>{e.subTree=lt(e),ne(c,e.subTree,e,s,null)};m&&p.__asyncHydrate?p.__asyncHydrate(c,e,t):t()}else{h.ce&&h.ce._hasShadowRoot()&&h.ce._injectChildStyle(p,e.parent?e.parent.type:void 0);const r=e.subTree=lt(e);0,v(null,r,n,o,e,s,a),t.el=r.el}if(d&&jt(d,s),!m&&(r=l&&l.onVnodeMounted)){const e=t;jt((()=>Sn(r,f,e)),s)}(256&t.shapeFlag||f&&ae(f.vnode)&&256&f.vnode.shapeFlag)&&e.a&&jt(e.a,s),e.isMounted=!0,t=n=o=null}};e.scope.on();const u=e.effect=new r.qq(l);e.scope.off();const d=e.update=u.run.bind(u),f=e.job=u.runIfDirty.bind(u);f.i=e,f.id=e.uid,u.scheduler=()=>y(f),Bt(e,!0),d()},F=(e,t,n)=>{t.component=e;const i=e.vnode.props;e.vnode=t,e.next=null,_t(e,t.props,i,n),Dt(e,t.children,n),(0,r.Jd)(),_(e),(0,r.lk)()},B=(e,t,n,r,i,o,s,a,c=!1)=>{const l=e&&e.children,u=e?e.shapeFlag:0,d=t.children,{patchFlag:h,shapeFlag:p}=t;if(h>0){if(128&h)return void z(l,d,n,r,i,o,s,a,c);if(256&h)return void V(l,d,n,r,i,o,s,a,c)}8&p?(16&u&&X(l,i,o),d!==l&&f(n,d)):16&u?16&p?z(l,d,n,r,i,o,s,a,c):X(l,i,o,!0):(8&u&&f(n,""),16&p&&A(d,n,r,i,o,s,a,c))},V=(e,t,n,r,o,s,a,c,l)=>{e=e||i.Z6,t=t||i.Z6;const u=e.length,d=t.length,f=Math.min(u,d);let h;for(h=0;h<f;h++){const r=t[h]=l?_n(t[h]):wn(t[h]);v(e[h],r,n,null,o,s,a,c,l)}u>d?X(e,o,s,!0,!1,f):A(t,n,r,o,s,a,c,l,f)},z=(e,t,n,r,o,s,a,c,l)=>{let u=0;const d=t.length;let f=e.length-1,h=d-1;while(u<=f&&u<=h){const r=e[u],i=t[u]=l?_n(t[u]):wn(t[u]);if(!un(r,i))break;v(r,i,n,null,o,s,a,c,l),u++}while(u<=f&&u<=h){const r=e[f],i=t[h]=l?_n(t[h]):wn(t[h]);if(!un(r,i))break;v(r,i,n,null,o,s,a,c,l),f--,h--}if(u>f){if(u<=h){const e=h+1,i=e<d?t[e].el:r;while(u<=h)v(null,t[u]=l?_n(t[u]):wn(t[u]),n,i,o,s,a,c,l),u++}}else if(u>h)while(u<=f)W(e[u],o,s,!0),u++;else{const p=u,m=u,g=new Map;for(u=m;u<=h;u++){const e=t[u]=l?_n(t[u]):wn(t[u]);null!=e.key&&g.set(e.key,u)}let y,b=0;const w=h-m+1;let _=!1,E=0;const I=new Array(w);for(u=0;u<w;u++)I[u]=0;for(u=p;u<=f;u++){const r=e[u];if(b>=w){W(r,o,s,!0);continue}let i;if(null!=r.key)i=g.get(r.key);else for(y=m;y<=h;y++)if(0===I[y-m]&&un(r,t[y])){i=y;break}void 0===i?W(r,o,s,!0):(I[i-m]=u+1,i>=E?E=i:_=!0,v(r,t[i],n,null,o,s,a,c,l),b++)}const S=_?Ht(I):i.Z6;for(y=S.length-1,u=w-1;u>=0;u--){const e=m+u,i=t[e],f=t[e+1],h=e+1<d?f.el||Wt(f):r;0===I[u]?v(null,i,n,h,o,s,a,c,l):_&&(y<0||u!==S[y]?q(i,n,h,2):y--)}}},q=(e,t,n,r,i=null)=>{const{el:a,type:c,transition:l,children:u,shapeFlag:d}=e;if(6&d)return void q(e.component.subTree,t,n,r);if(128&d)return void e.suspense.move(t,n,r);if(64&d)return void c.move(e,t,n,Q);if(c===Kt){o(a,t,n);for(let e=0;e<u.length;e++)q(u[e],t,n,r);return void o(e.anchor,t,n)}if(c===Yt)return void I(e,t,n);const f=2!==r&&1&d&&l;if(f)if(0===r)l.persisted&&!a[H]?o(a,t,n):(l.beforeEnter(a),o(a,t,n),jt((()=>l.enter(a)),i));else{const{leave:r,delayLeave:i,afterLeave:c}=l,u=()=>{e.ctx.isUnmounted?s(a):o(a,t,n)},d=()=>{const e=a._isLeaving||!!a[H];a._isLeaving&&a[H](!0),l.persisted&&!e?u():r(a,(()=>{u(),c&&c()}))};i?i(a,u,d):d()}else o(a,t,n)},W=(e,t,n,i=!1,o=!1)=>{const{type:s,props:a,ref:c,children:l,dynamicChildren:u,shapeFlag:d,patchFlag:f,dirs:h,cacheIndex:p,memo:m}=e;if((-2===f||u&&u.hasOnce)&&(o=!1),null!=c&&((0,r.Jd)(),oe(c,null,n,e,!0),(0,r.lk)()),null==p||e.ctx&&e.ctx!==t||(t.renderCache[p]=void 0),256&d)return void t.ctx.deactivate(e);const g=1&d&&h,v=!ae(e);let y;if(v&&(y=a&&a.onVnodeBeforeUnmount)&&Sn(y,t,e),6&d)K(e.component,n,i);else{if(128&d)return void e.suspense.unmount(n,i);g&&N(e,null,t,"beforeUnmount"),64&d?e.type.remove(e,t,n,Q,i):u&&!u.hasOnce&&(s!==Kt||f>0&&64&f)?X(u,t,n,!1,!0):(s===Kt&&384&f||!o&&16&d)&&X(l,t,n),i&&J(e)}const b=null!=m&&null==p;(v&&(y=a&&a.onVnodeUnmounted)||g||b)&&jt((()=>{y&&Sn(y,t,e),g&&N(e,null,t,"unmounted"),b&&(e.el=null)}),n)},J=e=>{const{type:t,el:n,anchor:r,transition:i}=e,o=t===Kt;if(o&&!i)return void G(n,r);if(t===Yt)return O(e),void(i&&!i.persisted&&i.afterLeave&&i.afterLeave());const a=o?ee(e):e,c=()=>{o?h(n)&&G(n,r):s(n),i&&!i.persisted&&i.afterLeave&&i.afterLeave()};if(a&&1&a.shapeFlag&&i&&!i.persisted){const{leave:e,delayLeave:t}=i,n=a.el,r=()=>e(n,c);t?t(n,c,r):r()}else c()},G=(e,t)=>{let n;while(e!==t)n=p(e),s(e),e=n;s(t)},K=(e,t,n)=>{const{bum:r,scope:o,job:s,subTree:a,um:c,m:l,a:u}=e;qt(l),qt(u),r&&(0,i.ir)(r),o.stop(),s?(s.flags|=8,W(a,e,t,n)):e.vnode.el&&a&&(a.transition=e.vnode.transition,W(a,e,t,n)),c&&jt(c,t),jt((()=>{e.isUnmounted=!0}),t)},X=(e,t,n,r=!1,i=!1,o=0)=>{for(let s=o;s<e.length;s++)W(e[s],t,n,r,i)},Z=e=>{if(6&e.shapeFlag)return Z(e.component.subTree);if(128&e.shapeFlag)return e.suspense.next();const t=p(e.anchor||e.el),n=t&&t[$];return n?p(n):t},Y=(e,t,n)=>{const r=e&&t._vnode?void 0:e&&e.component?e.component.uid:Rn();S((()=>{null==e?t._vnode&&W(t._vnode,null,null,!0):v(t._vnode||null,e,t,null,null,null,n),t._vnode=e}),r)},Q={p:v,um:W,m:q,r:J,mt:j,mc:A,pc:B,pbc:P,n:Z,o:e};let te,ne;return t&&([te,ne]=t(Q)),{render:Y,hydrate:te,createApp:nt(Y,te)}}function Ft({type:e,props:t},n){return"svg"===n&&"foreignObject"===e||"mathml"===n&&"annotation-xml"===e&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function Bt({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function $t(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Vt(e,t,n=!1){const r=e.children,o=t.children;if((0,i.kJ)(r)&&(0,i.kJ)(o))for(let i=0;i<r.length;i++){const e=r[i];let t=o[i];1&t.shapeFlag&&!t.dynamicChildren&&((t.patchFlag<=0||32===t.patchFlag)&&(t=o[i]=_n(o[i]),t.el=e.el),n||-2===t.patchFlag||Vt(e,t)),t.type===Xt&&(-1===t.patchFlag&&(t=o[i]=_n(t)),t.el=e.el),t.type!==Zt||t.el||(t.el=e.el)}}function Ht(e){const t=e.slice(),n=[0];let r,i,o,s,a;const c=e.length;for(r=0;r<c;r++){const c=e[r];if(0!==c){if(i=n[n.length-1],e[i]<c){t[r]=i,n.push(r);continue}o=0,s=n.length-1;while(o<s)a=o+s>>1,e[n[a]]<c?o=a+1:s=a;c<e[n[o]]&&(o>0&&(t[r]=n[o-1]),n[o]=r)}}o=n.length,s=n[o-1];while(o-- >0)n[o]=s,s=t[s];return n}function zt(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:zt(t)}function qt(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Wt(e){if(e.placeholder)return e.placeholder;const t=e.component;return t?Wt(t.subTree):null}const Jt=e=>e.__isSuspense;function Gt(e,t){t&&t.pendingBranch?(0,i.kJ)(e)?t.effects.push(...e):t.effects.push(e):w(e)}const Kt=Symbol.for("v-fgt"),Xt=Symbol.for("v-txt"),Zt=Symbol.for("v-cmt"),Yt=Symbol.for("v-stc"),Qt=[];let en=null;function tn(e=!1){Qt.push(en=e?null:[])}function nn(){Qt.pop(),en=Qt[Qt.length-1]||null}let rn=1;function on(e,t=!1){rn+=e,e<0&&en&&t&&(en.hasOnce=!0)}function sn(e){return e.dynamicChildren=rn>0?en||i.Z6:null,nn(),rn>0&&en&&en.push(e),e}function an(e,t,n,r,i,o){return sn(hn(e,t,n,r,i,o,!0))}function cn(e,t,n,r,i){return sn(pn(e,t,n,r,i,!0))}function ln(e){return!!e&&!0===e.__v_isVNode}function un(e,t){return e.type===t.type&&e.key===t.key}const dn=({key:e})=>null!=e?e:null,fn=({ref:e,ref_key:t,ref_for:n})=>("number"===typeof e&&(e=""+e),null!=e?(0,i.HD)(e)||(0,r.dq)(e)||(0,i.mf)(e)?{i:k,r:e,k:t,f:!!n}:e:null);function hn(e,t=null,n=null,r=0,o=null,s=(e===Kt?0:1),a=!1,c=!1){const l={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&dn(t),ref:t&&fn(t),scopeId:A,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:r,dynamicProps:o,dynamicChildren:null,appContext:null,ctx:k};return c?(En(l,n),128&s&&e.normalize(l)):n&&(l.shapeFlag|=(0,i.HD)(n)?8:16),rn>0&&!a&&en&&(l.patchFlag>0||6&s)&&32!==l.patchFlag&&en.push(l),l}const pn=mn;function mn(e,t=null,n=null,o=0,s=null,a=!1){if(e&&e!==Ce||(e=Zt),ln(e)){const r=vn(e,t,!0);return n&&En(r,n),rn>0&&!a&&en&&(6&r.shapeFlag?en[en.indexOf(e)]=r:en.push(r)),r.patchFlag=-2,r}if(Jn(e)&&(e=e.__vccOpts),t){t=gn(t);let{class:e,style:n}=t;e&&!(0,i.HD)(e)&&(t.class=(0,i.C_)(e)),(0,i.Kn)(n)&&((0,r.X3)(n)&&!(0,i.kJ)(n)&&(n=(0,i.l7)({},n)),t.style=(0,i.j5)(n))}const c=(0,i.HD)(e)?1:Jt(e)?128:V(e)?64:(0,i.Kn)(e)?4:(0,i.mf)(e)?2:0;return hn(e,t,n,o,s,c,a,!0)}function gn(e){return e?(0,r.X3)(e)||bt(e)?(0,i.l7)({},e):e:null}function vn(e,t,n=!1,r=!1){const{props:o,ref:s,patchFlag:a,children:c,transition:l}=e,u=t?In(o||{},t):o,d={__v_isVNode:!0,__v_skip:!0,type:e.type,props:u,key:u&&dn(u),ref:t&&t.ref?n&&s?(0,i.kJ)(s)?s.concat(fn(t)):[s,fn(t)]:fn(t):s,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:c,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==Kt?-1===a?16:16|a:a,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&vn(e.ssContent),ssFallback:e.ssFallback&&vn(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return l&&r&&Y(d,l.clone(d)),d}function yn(e=" ",t=0){return pn(Xt,null,e,t)}function bn(e="",t=!1){return t?(tn(),cn(Zt,null,e)):pn(Zt,null,e)}function wn(e){return null==e||"boolean"===typeof e?pn(Zt):(0,i.kJ)(e)?pn(Kt,null,e.slice()):ln(e)?_n(e):pn(Xt,null,String(e))}function _n(e){return null===e.el&&-1!==e.patchFlag||e.memo?e:vn(e)}function En(e,t){let n=0;const{shapeFlag:r}=e;if(null==t)t=null;else if((0,i.kJ)(t))n=16;else if("object"===typeof t){if(65&r){const n=t.default;return void(n&&(n._c&&(n._d=!1),En(e,n()),n._c&&(n._d=!0)))}{n=32;const r=t._;r||bt(t)?3===r&&k&&(1===k.slots._?t._=1:(t._=2,e.patchFlag|=1024)):t._ctx=k}}else if((0,i.mf)(t)){if(65&r)return void En(e,{default:t});t={default:t,_ctx:k},n=32}else t=String(t),64&r?(n=16,t=[yn(t)]):n=8;e.children=t,e.shapeFlag|=n}function In(...e){const t={};for(let n=0;n<e.length;n++){const r=e[n];for(const e in r)if("class"===e)t.class!==r.class&&(t.class=(0,i.C_)([t.class,r.class]));else if("style"===e)t.style=(0,i.j5)([t.style,r.style]);else if((0,i.F7)(e)){const n=t[e],o=r[e];!o||n===o||(0,i.kJ)(n)&&n.includes(o)?null!=o||null!=n||(0,i.tR)(e)||(t[e]=o):t[e]=n?[].concat(n,o):o}else""!==e&&(t[e]=r[e])}return t}function Sn(e,t,n,r=null){s(e,t,7,[n,r])}const On=et();let Tn=0;function Rn(){return Tn}function kn(e,t,n){const o=e.type,s=(t?t.appContext:e.appContext)||On,a={uid:Tn++,vnode:e,type:o,parent:t,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new r.Bj(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(s.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Ot(o,s),emitsOptions:at(o,s),emit:null,emitted:null,propsDefaults:i.kT,inheritAttrs:o.inheritAttrs,ctx:i.kT,data:i.kT,props:i.kT,attrs:i.kT,slots:i.kT,refs:i.kT,setupState:i.kT,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return a.ctx={_:a},a.root=t?t.root:a,a.emit=ot.bind(null,a),e.ce&&e.ce(a),a}let An=null;const Cn=()=>An||k;let Pn,Nn;{const e=(0,i.E9)(),t=(t,n)=>{let r;return(r=e[t])||(r=e[t]=[]),r.push(n),e=>{r.length>1?r.forEach((t=>t(e))):r[0](e)}};Pn=t("__VUE_INSTANCE_SETTERS__",(e=>An=e)),Nn=t("__VUE_SSR_SETTERS__",(e=>Un=e))}const xn=e=>{const t=An;return Pn(e),e.scope.on(),()=>{e.scope.off(),Pn(t)}},Dn=()=>{An&&An.scope.off(),Pn(null)};function Ln(e){return 4&e.vnode.shapeFlag}let jn,Mn,Un=!1;function Fn(e,t=!1,n=!1){t&&Nn(t);const{props:r,children:i}=e.vnode,o=Ln(e);wt(e,r,o,t),xt(e,i,n||t);const s=o?Bn(e,t):void 0;return t&&Nn(!1),s}function Bn(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Me);const{setup:s}=n;if(s){(0,r.Jd)();const n=e.setupContext=s.length>1?zn(e):null,c=xn(e),l=o(s,e,0,[e.props,n]),u=(0,i.tI)(l);if((0,r.lk)(),c(),!u&&!e.sp||ae(e)||ne(e),u){if(l.then(Dn,Dn),t)return l.then((n=>{Nn(!0);try{$n(e,n,t)}finally{Nn(!1)}})).catch((t=>{a(t,e,0)}));e.asyncDep=l}else $n(e,l,t)}else Vn(e,t)}function $n(e,t,n){(0,i.mf)(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:(0,i.Kn)(t)&&(e.setupState=(0,r.WL)(t)),Vn(e,n)}function Vn(e,t,n){const o=e.type;if(!e.render){if(!t&&jn&&!o.render){const t=o.template||ze(e).template;if(t){0;const{isCustomElement:n,compilerOptions:r}=e.appContext.config,{delimiters:s,compilerOptions:a}=o,c=(0,i.l7)((0,i.l7)({isCustomElement:n,delimiters:s},r),a);o.render=jn(t,c)}}e.render=o.render||i.dG,Mn&&Mn(e)}{const t=xn(e);(0,r.Jd)();try{Be(e)}finally{(0,r.lk)(),t()}}}const Hn={get(e,t){return(0,r.j)(e,"get",""),e[t]}};function zn(e){const t=t=>{e.exposed=t||{}};return{attrs:new Proxy(e.attrs,Hn),slots:e.slots,emit:e.emit,expose:t}}function qn(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy((0,r.WL)((0,r.Xl)(e.exposed)),{get(t,n){return n in t?t[n]:n in Le?Le[n](e):void 0},has(e,t){return t in e||t in Le}})):e.proxy}function Wn(e,t=!0){return(0,i.mf)(e)?e.displayName||e.name:e.name||t&&e.__name}function Jn(e){return(0,i.mf)(e)&&"__vccOpts"in e}const Gn=(e,t)=>{const n=(0,r.Fl)(e,t,Un);return n};function Kn(e,t,n){try{on(-1);const r=arguments.length;return 2===r?(0,i.Kn)(t)&&!(0,i.kJ)(t)?ln(t)?pn(e,null,[t]):pn(e,t):pn(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):3===r&&ln(n)&&(n=[n]),pn(e,t,n))}finally{on(1)}}const Xn="3.5.44"},9242:function(e,t,n){"use strict";n.d(t,{ri:function(){return G}});n(7658);var r=n(3396),i=n(7139);n(4870);
/**
* @vue/runtime-dom v3.5.44
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let o;const s="undefined"!==typeof window&&window.trustedTypes;if(s)try{o=s.createPolicy("vue",{createHTML:e=>e})}catch(Z){}const a=o?e=>o.createHTML(e):e=>e,c="http://www.w3.org/2000/svg",l="http://www.w3.org/1998/Math/MathML",u="undefined"!==typeof document?document:null,d=u&&u.createElement("template"),f={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{const i="svg"===t?u.createElementNS(c,e):"mathml"===t?u.createElementNS(l,e):n?u.createElement(e,{is:n}):u.createElement(e);return"select"===e&&r&&null!=r.multiple&&i.setAttribute("multiple",r.multiple),i},createText:e=>u.createTextNode(e),createComment:e=>u.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>u.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,r,i,o){const s=n?n.previousSibling:t.lastChild;if(i&&(i===o||i.nextSibling)){while(1)if(t.insertBefore(i.cloneNode(!0),n),i===o||!(i=i.nextSibling))break}else{d.innerHTML=a("svg"===r?`<svg>${e}</svg>`:"mathml"===r?`<math>${e}</math>`:e);const i=d.content;if("svg"===r||"mathml"===r){const e=i.firstChild;while(e.firstChild)i.appendChild(e.firstChild);i.removeChild(e)}t.insertBefore(i,n)}return[s?s.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},h=Symbol("_vtc"),p={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String};r.nJ;function m(e,t,n){const r=e[h];r&&(t=(t?[t,...r]:[...r]).join(" ")),null==t?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const g=Symbol("_vod"),v=Symbol("_vsh");const y=Symbol("");const b=/(?:^|;)\s*display\s*:/;function w(e,t,n){const r=e.style,o=(0,i.HD)(n);let s=!1;if(n&&!o){if(t)if((0,i.HD)(t))for(const e of t.split(";")){const t=e.slice(0,e.indexOf(":")).trim();null==n[t]&&E(r,t,"")}else for(const e in t)null==n[e]&&E(r,e,"");for(const o in n){"display"===o&&(s=!0);const a=n[o];null!=a?T(e,o,!(0,i.HD)(t)&&t?t[o]:void 0,a)||E(r,o,a):E(r,o,"")}}else if(o){if(t!==n){const e=r[y];e&&(n+=";"+e),r.cssText=n,s=b.test(n)}}else t&&e.removeAttribute("style");g in e&&(o&&t===n||(e[g]=s?r.display:""),e[v]&&(r.display="none"))}const _=/\s*!important$/;function E(e,t,n){if((0,i.kJ)(n))n.forEach((n=>E(e,t,n)));else if(null==n&&(n=""),t.startsWith("--"))_.test(n)?e.setProperty(t,n.replace(_,""),"important"):e.setProperty(t,n);else{const r=O(e,t);_.test(n)?e.setProperty((0,i.rs)(r),n.replace(_,""),"important"):e[r]=n}}const I=["Webkit","Moz","ms"],S={};function O(e,t){const n=S[t];if(n)return n;let r=(0,i._A)(t);if("filter"!==r&&r in e)return S[t]=r;r=(0,i.kC)(r);for(let i=0;i<I.length;i++){const n=I[i]+r;if(n in e)return S[t]=n}return t}function T(e,t,n,r){return"TEXTAREA"===e.tagName&&("width"===t||"height"===t)&&(0,i.HD)(r)&&n===r}const R="http://www.w3.org/1999/xlink";function k(e,t,n,r,o,s=(0,i.Pq)(t)){r&&t.startsWith("xlink:")?null==n?e.removeAttributeNS(R,t.slice(6,t.length)):e.setAttributeNS(R,t,n):null==n||s&&!(0,i.yA)(n)?e.removeAttribute(t):e.setAttribute(t,s?"":(0,i.yk)(n)?String(n):n)}function A(e,t,n,r,o){if("innerHTML"===t||"textContent"===t)return void(null!=n&&(e[t]="innerHTML"===t?a(n):n));const s=e.tagName;if("value"===t&&"PROGRESS"!==s&&!s.includes("-")){const r="OPTION"===s?e.getAttribute("value")||"":e.value,i=null==n?"checkbox"===e.type?"on":"":String(n);return r===i&&"_value"in e||(e.value=i),null==n&&e.removeAttribute(t),void(e._value=n)}let c=!1;if(""===n||null==n){const r=typeof e[t];"boolean"===r?n=(0,i.yA)(n):null==n&&"string"===r?(n="",c=!0):"number"===r&&(n=0,c=!0)}try{e[t]=n}catch(Z){0}c&&e.removeAttribute(o||t)}function C(e,t,n,r){e.addEventListener(t,n,r)}function P(e,t,n,r){e.removeEventListener(t,n,r)}const N=Symbol("_vei");function x(e,t,n,r,i=null){const o=e[N]||(e[N]={}),s=o[t];if(r&&s)s.value=r;else{const[n,a]=j(t);if(r){const s=o[t]=B(r,i);C(e,n,s,a)}else s&&(P(e,n,s,a),o[t]=void 0)}}const D=/(Once|Passive|Capture)$/,L=/^on:?(?:Once|Passive|Capture)$/;function j(e){let t,n;while((n=e.match(D))&&!L.test(e))t||(t={}),e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;const r=":"===e[2]?e.slice(3):(0,i.rs)(e.slice(2));return[r,t]}let M=0;const U=Promise.resolve(),F=()=>M||(U.then((()=>M=0)),M=Date.now());function B(e,t){const n=e=>{if(e._vts){if(e._vts<=n.attached)return}else e._vts=Date.now();const o=n.value;if((0,i.kJ)(o)){const n=e.stopImmediatePropagation;e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0};const i=o.slice(),s=[e];for(let o=0;o<i.length;o++){if(e._stopped)break;const n=i[o];n&&(0,r.$d)(n,t,5,s)}}else(0,r.$d)(o,t,5,[e])};return n.value=e,n.attached=F(),n}const $=e=>111===e.charCodeAt(0)&&110===e.charCodeAt(1)&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,V=(e,t,n,r,o,s)=>{const a="svg"===o;"class"===t?m(e,r,a):"style"===t?w(e,n,r):(0,i.F7)(t)?(0,i.tR)(t)||x(e,t,n,r,s):("."===t[0]?(t=t.slice(1),1):"^"===t[0]?(t=t.slice(1),0):H(e,t,r,a))?(A(e,t,r),e.tagName.includes("-")||"value"!==t&&"checked"!==t&&"selected"!==t||k(e,t,r,a,s,"value"!==t)):e._isVueCE&&(z(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!(0,i.HD)(r)))?A(e,(0,i._A)(t),r,s,t):("true-value"===t?e._trueValue=r:"false-value"===t&&(e._falseValue=r),k(e,t,r,a))};function H(e,t,n,r){if(r)return"innerHTML"===t||"textContent"===t||!!(t in e&&$(t)&&(0,i.mf)(n));if("spellcheck"===t||"draggable"===t||"translate"===t||"autocorrect"===t)return!1;if("sandbox"===t&&"IFRAME"===e.tagName)return!1;if("form"===t)return!1;if("list"===t&&"INPUT"===e.tagName)return!1;if("type"===t&&"TEXTAREA"===e.tagName)return!1;if("width"===t||"height"===t){const t=e.tagName;if("IMG"===t||"VIDEO"===t||"CANVAS"===t||"SOURCE"===t)return!1}return(!$(t)||!(0,i.HD)(n))&&t in e}function z(e,t){const n=e._def.props;if(!n)return!1;const r=(0,i._A)(t);return Array.isArray(n)?n.some((e=>(0,i._A)(e)===r)):Object.keys(n).some((e=>(0,i._A)(e)===r))}"undefined"!==typeof HTMLElement&&HTMLElement;const q=(0,i.l7)({patchProp:V},f);let W;function J(){return W||(W=(0,r.Us)(q))}const G=(...e)=>{const t=J().createApp(...e);const{mount:n}=t;return t.mount=e=>{const r=X(e);if(!r)return;const o=t._component;(0,i.mf)(o)||o.render||o.template||(o.template=r.innerHTML),1===r.nodeType&&(r.textContent="");const s=n(r,!1,K(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),s},t};function K(e){return e instanceof SVGElement?"svg":"function"===typeof MathMLElement&&e instanceof MathMLElement?"mathml":void 0}function X(e){if((0,i.HD)(e)){const t=document.querySelector(e);return t}return e}},7139:function(e,t,n){"use strict";n.d(t,{C_:function(){return Z},DM:function(){return g},E9:function(){return H},F7:function(){return c},Gg:function(){return A},HD:function(){return w},He:function(){return $},Kj:function(){return y},Kn:function(){return E},NO:function(){return a},Nj:function(){return F},Od:function(){return d},PO:function(){return R},Pq:function(){return Q},RI:function(){return h},S0:function(){return k},W7:function(){return T},WV:function(){return oe},Z6:function(){return o},_A:function(){return N},_N:function(){return m},aU:function(){return M},dG:function(){return s},fY:function(){return r},h5:function(){return B},hR:function(){return j},hq:function(){return se},ir:function(){return U},j5:function(){return W},kC:function(){return L},kJ:function(){return p},kT:function(){return i},l7:function(){return u},mf:function(){return b},rs:function(){return D},tI:function(){return I},tR:function(){return l},yA:function(){return ee},yk:function(){return _},yl:function(){return q},zw:function(){return ce}});n(7658);
/**
* @vue/shared v3.5.44
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function r(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return e=>e in t}const i={},o=[],s=()=>{},a=()=>!1,c=e=>111===e.charCodeAt(0)&&110===e.charCodeAt(1)&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),l=e=>e.startsWith("onUpdate:"),u=Object.assign,d=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},f=Object.prototype.hasOwnProperty,h=(e,t)=>f.call(e,t),p=Array.isArray,m=e=>"[object Map]"===O(e),g=e=>"[object Set]"===O(e),v=e=>"[object Date]"===O(e),y=e=>"[object RegExp]"===O(e),b=e=>"function"===typeof e,w=e=>"string"===typeof e,_=e=>"symbol"===typeof e,E=e=>null!==e&&"object"===typeof e,I=e=>(E(e)||b(e))&&b(e.then)&&b(e.catch),S=Object.prototype.toString,O=e=>S.call(e),T=e=>O(e).slice(8,-1),R=e=>"[object Object]"===O(e),k=e=>w(e)&&"NaN"!==e&&"-"!==e[0]&&""+parseInt(e,10)===e,A=r(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),C=e=>{const t=Object.create(null);return n=>{const r=t[n];return r||(t[n]=e(n))}},P=/-\w/g,N=C((e=>e.replace(P,(e=>e.slice(1).toUpperCase())))),x=/\B([A-Z])/g,D=C((e=>e.replace(x,"-$1").toLowerCase())),L=C((e=>e.charAt(0).toUpperCase()+e.slice(1))),j=C((e=>{const t=e?`on${L(e)}`:"";return t})),M=(e,t)=>!Object.is(e,t),U=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},F=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},B=e=>{const t=parseFloat(e);return isNaN(t)?e:t},$=e=>{const t=w(e)?Number(e):NaN;return isNaN(t)?e:t};let V;const H=()=>V||(V="undefined"!==typeof globalThis?globalThis:"undefined"!==typeof self?self:"undefined"!==typeof window?window:"undefined"!==typeof n.g?n.g:{});const z="Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol",q=r(z);function W(e){if(p(e)){const t={};for(let n=0;n<e.length;n++){const r=e[n],i=w(r)?X(r):W(r);if(i)for(const e in i)t[e]=i[e]}return t}if(w(e)||E(e))return e}const J=/;(?![^(]*\))/g,G=/:([^]+)/,K=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function X(e){const t={};return e.replace(K,(e=>e.startsWith("/*")?"":e)).split(J).forEach((e=>{if(e){const n=e.split(G);n.length>1&&(t[n[0].trim()]=n[1].trim())}})),t}function Z(e){let t="";if(w(e))t=e;else if(p(e))for(let n=0;n<e.length;n++){const r=Z(e[n]);r&&(t+=r+" ")}else if(E(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}const Y="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",Q=r(Y);function ee(e){return!!e||""===e}function te(e,t,n){if(e.length!==t.length)return!1;let r=!0;for(let i=0;r&&i<e.length;i++)r=oe(e[i],t[i],n);return r}function ne(e,t,n){if(e.size!==t.size)return!1;const r=Array.from(t),i=new Uint8Array(r.length);for(const o of e){let e=-1;for(let t=0;t<r.length;t++)if(!i[t]&&oe(o,r[t],n)){e=t;break}if(e<0)return!1;i[e]=1}return!0}function re(e,t,n){let r=m(e),i=m(t);if(r||i)return!(!r||!i)&&ne(e,t,n);if(r=g(e),i=g(t),r||i)return!(!r||!i)&&ne(e,t,n);const o=Object.keys(e).length,s=Object.keys(t).length;if(o!==s)return!1;for(const a in e){const r=e.hasOwnProperty(a),i=t.hasOwnProperty(a);if(r&&!i||!r&&i||!oe(e[a],t[a],n))return!1}return String(e)===String(t)}function ie(e,t,n,r){n||(n=[new Map,new Map]);const[i,o]=n;if(i.has(e)||o.has(t))return i.get(e)===t&&o.get(t)===e;i.set(e,t),o.set(t,e);const s=r(e,t,n);return i.delete(e),o.delete(t),s}function oe(e,t,n){if(e===t)return!0;let r=v(e),i=v(t);return r||i?!(!r||!i)&&e.getTime()===t.getTime():(r=_(e),i=_(t),r||i?e===t:(r=p(e),i=p(t),r||i?!(!r||!i)&&ie(e,t,n,te):(r=E(e),i=E(t),r||i?!(!r||!i)&&ie(e,t,n,re):String(e)===String(t))))}function se(e,t){return e.findIndex((e=>oe(e,t)))}const ae=e=>!(!e||!0!==e["__v_isRef"]),ce=e=>w(e)?e:null==e?"":p(e)||E(e)&&(e.toString===S||!b(e.toString))?ae(e)?ce(e.value):JSON.stringify(e,le,2):String(e),le=(e,t)=>ae(t)?le(e,t.value):m(t)?{[`Map(${t.size})`]:[...t.entries()].reduce(((e,[t,n],r)=>(e[ue(t,r)+" =>"]=n,e)),{})}:g(t)?{[`Set(${t.size})`]:[...t.values()].map((e=>ue(e)))}:_(t)?ue(t):!E(t)||p(t)||R(t)?t:String(t),ue=(e,t="")=>{var n;return _(e)?`Symbol(${null!=(n=e.description)?n:t})`:e}},89:function(e,t){"use strict";t.Z=(e,t)=>{const n=e.__vccOpts||e;for(const[r,i]of t)n[r]=i;return n}},9684:function(e,t,n){"use strict";n.d(t,{Jn:function(){return J},KN:function(){return X},Mq:function(){return K},Xd:function(){return V},ZF:function(){return G},qX:function(){return H}});n(7658);var r=n(7142),i=n(5168),o=n(223),s=n(3831);
/**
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
 */
class a{constructor(e){this.container=e}getPlatformInfoString(){const e=this.container.getProviders();return e.map((e=>{if(c(e)){const t=e.getImmediate();return`${t.library}/${t.version}`}return null})).filter((e=>e)).join(" ")}}function c(e){const t=e.getComponent();return"VERSION"===(null===t||void 0===t?void 0:t.type)}const l="@firebase/app",u="0.9.0",d=new i.Yd("@firebase/app"),f="@firebase/app-compat",h="@firebase/analytics-compat",p="@firebase/analytics",m="@firebase/app-check-compat",g="@firebase/app-check",v="@firebase/auth",y="@firebase/auth-compat",b="@firebase/database",w="@firebase/database-compat",_="@firebase/functions",E="@firebase/functions-compat",I="@firebase/installations",S="@firebase/installations-compat",O="@firebase/messaging",T="@firebase/messaging-compat",R="@firebase/performance",k="@firebase/performance-compat",A="@firebase/remote-config",C="@firebase/remote-config-compat",P="@firebase/storage",N="@firebase/storage-compat",x="@firebase/firestore",D="@firebase/firestore-compat",L="firebase",j="9.15.0",M="[DEFAULT]",U={[l]:"fire-core",[f]:"fire-core-compat",[p]:"fire-analytics",[h]:"fire-analytics-compat",[g]:"fire-app-check",[m]:"fire-app-check-compat",[v]:"fire-auth",[y]:"fire-auth-compat",[b]:"fire-rtdb",[w]:"fire-rtdb-compat",[_]:"fire-fn",[E]:"fire-fn-compat",[I]:"fire-iid",[S]:"fire-iid-compat",[O]:"fire-fcm",[T]:"fire-fcm-compat",[R]:"fire-perf",[k]:"fire-perf-compat",[A]:"fire-rc",[C]:"fire-rc-compat",[P]:"fire-gcs",[N]:"fire-gcs-compat",[x]:"fire-fst",[D]:"fire-fst-compat","fire-js":"fire-js",[L]:"fire-js-all"},F=new Map,B=new Map;function $(e,t){try{e.container.addComponent(t)}catch(n){d.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`,n)}}function V(e){const t=e.name;if(B.has(t))return d.debug(`There were multiple attempts to register component ${t}.`),!1;B.set(t,e);for(const n of F.values())$(n,e);return!0}function H(e,t){const n=e.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),e.container.getProvider(t)}
/**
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
 */
const z={["no-app"]:"No Firebase App '{$appName}' has been created - call Firebase App.initializeApp()",["bad-app-name"]:"Illegal App name: '{$appName}",["duplicate-app"]:"Firebase App named '{$appName}' already exists with different options or config",["app-deleted"]:"Firebase App named '{$appName}' already deleted",["no-options"]:"Need to provide options, when not being deployed to hosting via source.",["invalid-app-argument"]:"firebase.{$appName}() takes either no argument or a Firebase App instance.",["invalid-log-argument"]:"First argument to `onLog` must be null or a function.",["idb-open"]:"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",["idb-get"]:"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",["idb-set"]:"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",["idb-delete"]:"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."},q=new o.LL("app","Firebase",z);
/**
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
 */
class W{constructor(e,t,n){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new r.wA("app",(()=>this),"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw q.create("app-deleted",{appName:this._name})}}
/**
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
 */const J=j;function G(e,t={}){let n=e;if("object"!==typeof t){const e=t;t={name:e}}const i=Object.assign({name:M,automaticDataCollectionEnabled:!1},t),s=i.name;if("string"!==typeof s||!s)throw q.create("bad-app-name",{appName:String(s)});if(n||(n=(0,o.aH)()),!n)throw q.create("no-options");const a=F.get(s);if(a){if((0,o.vZ)(n,a.options)&&(0,o.vZ)(i,a.config))return a;throw q.create("duplicate-app",{appName:s})}const c=new r.H0(s);for(const r of B.values())c.addComponent(r);const l=new W(n,i,c);return F.set(s,l),l}function K(e=M){const t=F.get(e);if(!t&&e===M)return G();if(!t)throw q.create("no-app",{appName:e});return t}function X(e,t,n){var i;let o=null!==(i=U[e])&&void 0!==i?i:e;n&&(o+=`-${n}`);const s=o.match(/\s|\//),a=t.match(/\s|\//);if(s||a){const e=[`Unable to register library "${o}" with version "${t}":`];return s&&e.push(`library name "${o}" contains illegal characters (whitespace or "/")`),s&&a&&e.push("and"),a&&e.push(`version name "${t}" contains illegal characters (whitespace or "/")`),void d.warn(e.join(" "))}V(new r.wA(`${o}-version`,(()=>({library:o,version:t})),"VERSION"))}
/**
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
 */
const Z="firebase-heartbeat-database",Y=1,Q="firebase-heartbeat-store";let ee=null;function te(){return ee||(ee=(0,s.X3)(Z,Y,{upgrade:(e,t)=>{switch(t){case 0:e.createObjectStore(Q)}}}).catch((e=>{throw q.create("idb-open",{originalErrorMessage:e.message})}))),ee}async function ne(e){try{const t=await te();return t.transaction(Q).objectStore(Q).get(ie(e))}catch(t){if(t instanceof o.ZR)d.warn(t.message);else{const e=q.create("idb-get",{originalErrorMessage:null===t||void 0===t?void 0:t.message});d.warn(e.message)}}}async function re(e,t){try{const n=await te(),r=n.transaction(Q,"readwrite"),i=r.objectStore(Q);return await i.put(t,ie(e)),r.done}catch(n){if(n instanceof o.ZR)d.warn(n.message);else{const e=q.create("idb-set",{originalErrorMessage:null===n||void 0===n?void 0:n.message});d.warn(e.message)}}}function ie(e){return`${e.name}!${e.options.appId}`}
/**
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
 */const oe=1024,se=2592e6;class ae{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new ue(t),this._heartbeatsCachePromise=this._storage.read().then((e=>(this._heartbeatsCache=e,e)))}async triggerHeartbeat(){const e=this.container.getProvider("platform-logger").getImmediate(),t=e.getPlatformInfoString(),n=ce();if(null===this._heartbeatsCache&&(this._heartbeatsCache=await this._heartbeatsCachePromise),this._heartbeatsCache.lastSentHeartbeatDate!==n&&!this._heartbeatsCache.heartbeats.some((e=>e.date===n)))return this._heartbeatsCache.heartbeats.push({date:n,agent:t}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter((e=>{const t=new Date(e.date).valueOf(),n=Date.now();return n-t<=se})),this._storage.overwrite(this._heartbeatsCache)}async getHeartbeatsHeader(){if(null===this._heartbeatsCache&&await this._heartbeatsCachePromise,null===this._heartbeatsCache||0===this._heartbeatsCache.heartbeats.length)return"";const e=ce(),{heartbeatsToSend:t,unsentEntries:n}=le(this._heartbeatsCache.heartbeats),r=(0,o.L)(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}}function ce(){const e=new Date;return e.toISOString().substring(0,10)}function le(e,t=oe){const n=[];let r=e.slice();for(const i of e){const e=n.find((e=>e.agent===i.agent));if(e){if(e.dates.push(i.date),de(n)>t){e.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),de(n)>t){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class ue{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return!!(0,o.hl)()&&(0,o.eu)().then((()=>!0)).catch((()=>!1))}async read(){const e=await this._canUseIndexedDBPromise;if(e){const e=await ne(this.app);return e||{heartbeats:[]}}return{heartbeats:[]}}async overwrite(e){var t;const n=await this._canUseIndexedDBPromise;if(n){const n=await this.read();return re(this.app,{lastSentHeartbeatDate:null!==(t=e.lastSentHeartbeatDate)&&void 0!==t?t:n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}}async add(e){var t;const n=await this._canUseIndexedDBPromise;if(n){const n=await this.read();return re(this.app,{lastSentHeartbeatDate:null!==(t=e.lastSentHeartbeatDate)&&void 0!==t?t:n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}}}function de(e){return(0,o.L)(JSON.stringify({version:2,heartbeats:e})).length}
/**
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
 */function fe(e){V(new r.wA("platform-logger",(e=>new a(e)),"PRIVATE")),V(new r.wA("heartbeat",(e=>new ae(e)),"PRIVATE")),X(l,u,e),X(l,u,"esm2017"),X("fire-js","")}fe("")},7142:function(e,t,n){"use strict";n.d(t,{H0:function(){return l},wA:function(){return i}});var r=n(223);class i{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}
/**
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
 */const o="[DEFAULT]";
/**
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
 */class s{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const e=new r.BH;if(this.instancesDeferred.set(t,e),this.isInitialized(t)||this.shouldAutoInitialize())try{const n=this.getOrInitializeService({instanceIdentifier:t});n&&e.resolve(n)}catch(n){}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const n=this.normalizeInstanceIdentifier(null===e||void 0===e?void 0:e.identifier),r=null!==(t=null===e||void 0===e?void 0:e.optional)&&void 0!==t&&t;if(!this.isInitialized(n)&&!this.shouldAutoInitialize()){if(r)return null;throw Error(`Service ${this.name} is not available`)}try{return this.getOrInitializeService({instanceIdentifier:n})}catch(i){if(r)return null;throw i}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,this.shouldAutoInitialize()){if(c(e))try{this.getOrInitializeService({instanceIdentifier:o})}catch(t){}for(const[e,n]of this.instancesDeferred.entries()){const r=this.normalizeInstanceIdentifier(e);try{const e=this.getOrInitializeService({instanceIdentifier:r});n.resolve(e)}catch(t){}}}}clearInstance(e=o){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter((e=>"INTERNAL"in e)).map((e=>e.INTERNAL.delete())),...e.filter((e=>"_delete"in e)).map((e=>e._delete()))])}isComponentSet(){return null!=this.component}isInitialized(e=o){return this.instances.has(e)}getOptions(e=o){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const r=this.getOrInitializeService({instanceIdentifier:n,options:t});for(const[i,o]of this.instancesDeferred.entries()){const e=this.normalizeInstanceIdentifier(i);n===e&&o.resolve(r)}return r}onInit(e,t){var n;const r=this.normalizeInstanceIdentifier(t),i=null!==(n=this.onInitCallbacks.get(r))&&void 0!==n?n:new Set;i.add(e),this.onInitCallbacks.set(r,i);const o=this.instances.get(r);return o&&e(o,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){const n=this.onInitCallbacks.get(t);if(n)for(const i of n)try{i(e,t)}catch(r){}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:a(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch(r){}return n||null}normalizeInstanceIdentifier(e=o){return this.component?this.component.multipleInstances?e:o:e}shouldAutoInitialize(){return!!this.component&&"EXPLICIT"!==this.component.instantiationMode}}function a(e){return e===o?void 0:e}function c(e){return"EAGER"===e.instantiationMode}
/**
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
 */class l{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){const t=this.getProvider(e.name);t.isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new s(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}},5168:function(e,t,n){"use strict";n.d(t,{Yd:function(){return l},in:function(){return i}});n(7658);
/**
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
 */const r=[];var i;(function(e){e[e["DEBUG"]=0]="DEBUG",e[e["VERBOSE"]=1]="VERBOSE",e[e["INFO"]=2]="INFO",e[e["WARN"]=3]="WARN",e[e["ERROR"]=4]="ERROR",e[e["SILENT"]=5]="SILENT"})(i||(i={}));const o={debug:i.DEBUG,verbose:i.VERBOSE,info:i.INFO,warn:i.WARN,error:i.ERROR,silent:i.SILENT},s=i.INFO,a={[i.DEBUG]:"log",[i.VERBOSE]:"log",[i.INFO]:"info",[i.WARN]:"warn",[i.ERROR]:"error"},c=(e,t,...n)=>{if(t<e.logLevel)return;const r=(new Date).toISOString(),i=a[t];if(!i)throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`);console[i](`[${r}]  ${e.name}:`,...n)};class l{constructor(e){this.name=e,this._logLevel=s,this._logHandler=c,this._userLogHandler=null,r.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in i))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel="string"===typeof e?o[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if("function"!==typeof e)throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,i.DEBUG,...e),this._logHandler(this,i.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,i.VERBOSE,...e),this._logHandler(this,i.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,i.INFO,...e),this._logHandler(this,i.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,i.WARN,...e),this._logHandler(this,i.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,i.ERROR,...e),this._logHandler(this,i.ERROR,...e)}}},4001:function(e,t,n){"use strict";n.d(t,{Z:function(){return ni}});var r={};n.r(r),n.d(r,{hasBrowserEnv:function(){return jt},hasStandardBrowserEnv:function(){return Ut},hasStandardBrowserWebWorkerEnv:function(){return Ft},navigator:function(){return Mt},origin:function(){return Bt}});n(7658),n(4633);function i(e,t){return function(){return e.apply(t,arguments)}}const{toString:o}=Object.prototype,{getPrototypeOf:s}=Object,{iterator:a,toStringTag:c}=Symbol,l=(({hasOwnProperty:e})=>(t,n)=>e.call(t,n))(Object.prototype),u=e=>"string"===typeof e&&("__proto__"===e||"constructor"===e||"prototype"===e),d=(e,t,n)=>e===Object.prototype||!n&&null===t,f=e=>{if(!Object.isExtensible(e))return!1;const t=Object.getOwnPropertyNames(e);return Object.getOwnPropertySymbols&&t.push(...Object.getOwnPropertySymbols(e)),t.every((t=>{if(u(t))return!1;const n=Object.getOwnPropertyDescriptor(e,t);return!!n&&n.configurable&&!0===n.writable}))},h=(e,t)=>{let n=e;const r=[];while(null!=n){if(-1!==r.indexOf(n))return!1;r.push(n);const i=s(n);if(d(n,i,n===e))return!1;if(l(n,t))return!0;n=i}return!1},p=(e,t)=>null!=e&&h(e,t)?e[t]:void 0,m=e=>{if(null==e||"object"!==typeof e&&"function"!==typeof e)return e;const t=s(e);if(null===t&&f(e))return e;const n=Object.create(null),r=Object.create(null),i=[];let o=e;while(null!=o){if(-1!==i.indexOf(o))break;i.push(o);const a=o===e?t:s(o);if(d(o,a,o===e))break;const c=Object.getOwnPropertyNames(o);Object.getOwnPropertySymbols&&c.push(...Object.getOwnPropertySymbols(o));for(const t of c)u(t)||l(r,t)||(n[t]=e[t],r[t]=!0);o=a}return n},g=(e=>t=>{const n=o.call(t);return e[n]||(e[n]=n.slice(8,-1).toLowerCase())})(Object.create(null)),v=e=>(e=e.toLowerCase(),t=>g(t)===e),y=e=>t=>typeof t===e,{isArray:b}=Array,w=y("undefined");function _(e){return null!==e&&!w(e)&&null!==e.constructor&&!w(e.constructor)&&O(e.constructor.isBuffer)&&e.constructor.isBuffer(e)}const E=v("ArrayBuffer");function I(e){let t;return t="undefined"!==typeof ArrayBuffer&&ArrayBuffer.isView?ArrayBuffer.isView(e):e&&e.buffer&&E(e.buffer),t}const S=y("string"),O=y("function"),T=y("number"),R=e=>null!==e&&"object"===typeof e,k=e=>!0===e||!1===e,A=e=>{if(!R(e))return!1;const t=s(e);return(null===t||t===Object.prototype||null===s(t))&&(d(e,t,!0)||!l(e,c)&&!l(e,a))},C=e=>{if(!R(e)||_(e))return!1;try{return 0===Object.keys(e).length&&Object.getPrototypeOf(e)===Object.prototype}catch(t){return!1}},P=v("Date"),N=v("File"),x=e=>!(!e||"undefined"===typeof e.uri),D=e=>e&&"undefined"!==typeof e.getParts,L=v("Blob"),j=v("FileList"),M=v("Set"),U=e=>R(e)&&O(e.pipe);function F(){return"undefined"!==typeof globalThis?globalThis:"undefined"!==typeof self?self:"undefined"!==typeof window?window:"undefined"!==typeof global?global:{}}const B=F(),$="undefined"!==typeof B.FormData?B.FormData:void 0,V=e=>{if(!e)return!1;if($&&e instanceof $)return!0;const t=s(e);if(!t||t===Object.prototype)return!1;if(!O(e.append))return!1;const n=g(e);return"formdata"===n||"object"===n&&O(e.toString)&&"[object FormData]"===e.toString()},H=v("URLSearchParams"),[z,q,W,J]=["ReadableStream","Request","Response","Headers"].map(v),G=e=>e.trim?e.trim():e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function K(e,t,{allOwnKeys:n=!1}={}){if(null===e||"undefined"===typeof e)return;let r,i;if("object"!==typeof e&&(e=[e]),b(e))for(r=0,i=e.length;r<i;r++)t.call(null,e[r],r,e);else{if(_(e))return;const i=n?Object.getOwnPropertyNames(e):Object.keys(e),o=i.length;let s;for(r=0;r<o;r++)s=i[r],t.call(null,e[s],s,e)}}function X(e,t){if(_(e))return null;t=t.toLowerCase();const n=Object.keys(e);let r,i=n.length;while(i-- >0)if(r=n[i],t===r.toLowerCase())return r;return null}const Z=(()=>"undefined"!==typeof globalThis?globalThis:"undefined"!==typeof self?self:"undefined"!==typeof window?window:global)(),Y=e=>!w(e)&&e!==Z;function Q(...e){const{caseless:t,skipUndefined:n}=Y(this)&&this||{},r={},i=t?Object.create(null):null,o=(e,t)=>{if("__proto__"===t||"constructor"===t||"prototype"===t)return;let o=t;if(i&&"string"===typeof t){const e=t.toLowerCase(),n=i[e];void 0!==n&&l(r,n)?o=n:i[e]=t}const s=l(r,o)?r[o]:void 0;A(s)&&A(e)?r[o]=Q(s,e):A(e)?r[o]=Q({},e):b(e)?r[o]=e.slice():n&&w(e)||(r[o]=e)};for(let s=0,a=e.length;s<a;s++){const t=e[s];if(!t||_(t))continue;if(K(t,o),"object"!==typeof t||b(t)||!Object.getOwnPropertySymbols)continue;const n=Object.getOwnPropertySymbols(t);for(let e=0;e<n.length;e++){const r=n[e];de.call(t,r)&&o(t[r],r)}}return r}const ee=(e,t,n,{allOwnKeys:r}={})=>(K(t,((t,r)=>{n&&O(t)?Object.defineProperty(e,r,{__proto__:null,value:i(t,n),writable:!0,enumerable:!0,configurable:!0}):Object.defineProperty(e,r,{__proto__:null,value:t,writable:!0,enumerable:!0,configurable:!0})}),{allOwnKeys:r}),e),te=e=>(65279===e.charCodeAt(0)&&(e=e.slice(1)),e),ne=(e,t,n,r)=>{e.prototype=Object.create(t.prototype,r),Object.defineProperty(e.prototype,"constructor",{__proto__:null,value:e,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(e,"super",{__proto__:null,value:t.prototype}),n&&Object.assign(e.prototype,n)},re=(e,t,n,r)=>{let i,o,a;const c={};if(t=t||{},null==e)return t;do{i=Object.getOwnPropertyNames(e),o=i.length;while(o-- >0)a=i[o],r&&!r(a,e,t)||c[a]||(t[a]=e[a],c[a]=!0);e=!1!==n&&s(e)}while(e&&(!n||n(e,t))&&e!==Object.prototype);return t},ie=(e,t,n)=>{e=String(e),(void 0===n||n>e.length)&&(n=e.length),n-=t.length;const r=e.indexOf(t,n);return-1!==r&&r===n},oe=e=>{if(!e)return null;if(b(e))return e;let t=e.length;if(!Number.isSafeInteger(t)||t<0||t>4294967295)return null;const n=new Set,r=new Set;let i=e;while(null!=i&&n.size<t){if(r.has(i))return null;r.add(i);const o=s(i);if(d(i,o,i===e))break;Object.getOwnPropertyNames(i).forEach((e=>{const r=+e;Number.isInteger(r)&&r>=0&&r<t&&String(r)===e&&l(i,e)&&n.add(r)})),i=o}if(n.size!==t)return null;const o=new Array(t);while(t-- >0)o[t]=e[t];return o},se=(e=>t=>e&&t instanceof e)("undefined"!==typeof Uint8Array&&s(Uint8Array)),ae=(e,t)=>{const n=e&&e[a],r=n.call(e);let i;while((i=r.next())&&!i.done){const n=i.value;t.call(e,n[0],n[1])}},ce=(e,t)=>{let n;const r=[];while(null!==(n=e.exec(t)))r.push(n);return r},le=v("HTMLFormElement"),ue=e=>e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,(function(e,t,n){return t.toUpperCase()+n})),{propertyIsEnumerable:de}=Object.prototype,fe=v("RegExp"),he=(e,t)=>{const n=Object.getOwnPropertyDescriptors(e),r={};K(n,((n,i)=>{let o;!1!==(o=t(n,i,e))&&(r[i]=o||n)})),Object.defineProperties(e,r)},pe=e=>{he(e,((t,n)=>{if(O(e)&&["arguments","caller","callee"].includes(n))return!1;const r=e[n];O(r)&&(t.enumerable=!1,"writable"in t?t.writable=!1:t.set||(t.set=()=>{throw Error("Can not rewrite read-only method '"+n+"'")}))}))},me=(e,t)=>{const n={},r=e=>{e.forEach((e=>{n[e]=!0}))};return b(e)?r(e):r(String(e).split(t)),n},ge=()=>{},ve=(e,t)=>null!=e&&Number.isFinite(e=+e)?e:t;function ye(e){return!!(e&&O(e.append)&&"FormData"===e[c]&&e[a])}const be=e=>{const t=new WeakSet,n=e=>{if(R(e)){if(t.has(e))return;if(_(e))return e;if(!("toJSON"in e)){let r;if(t.add(e),M(e)){r=[];for(const t of e){const e=n(t);!w(e)&&r.push(e)}}else r=b(e)?[]:{},K(e,((e,t)=>{const i=n(e);!w(i)&&(r[t]=i)}));return t.delete(e),r}}return e};return n(e)},we=v("AsyncFunction"),_e=e=>e&&(R(e)||O(e))&&O(e.then)&&O(e.catch),Ee=((e,t)=>e?setImmediate:t?((e,t)=>(Z.addEventListener("message",(({source:n,data:r})=>{n===Z&&r===e&&t.length&&t.shift()()}),!1),n=>{t.push(n),Z.postMessage(e,"*")}))(`axios@${Math.random()}`,[]):e=>setTimeout(e))("function"===typeof setImmediate,O(Z.postMessage)),Ie="undefined"!==typeof queueMicrotask?queueMicrotask.bind(Z):"undefined"!==typeof process&&process.nextTick||Ee,Se=e=>null!=e&&O(e[a]),Oe=e=>null!=e&&h(e,a)&&Se(e);var Te={isArray:b,isArrayBuffer:E,isBuffer:_,isFormData:V,isArrayBufferView:I,isString:S,isNumber:T,isBoolean:k,isObject:R,isPlainObject:A,isEmptyObject:C,isReadableStream:z,isRequest:q,isResponse:W,isHeaders:J,isUndefined:w,isDate:P,isFile:N,isReactNativeBlob:x,isReactNative:D,isBlob:L,isRegExp:fe,isFunction:O,isStream:U,isURLSearchParams:H,isTypedArray:se,isFileList:j,forEach:K,merge:Q,extend:ee,trim:G,stripBOM:te,inherits:ne,toFlatObject:re,kindOf:g,kindOfTest:v,endsWith:ie,toArray:oe,forEachEntry:ae,matchAll:ce,isHTMLForm:le,hasOwnProperty:l,hasOwnProp:l,hasOwnInPrototypeChain:h,getSafeProp:p,toSafeFlatObject:m,reduceDescriptors:he,freezeMethods:pe,toObjectSet:me,toCamelCase:ue,noop:ge,toFiniteNumber:ve,findKey:X,global:Z,isContextDefined:Y,isSpecCompliantForm:ye,toJSONObject:be,isAsyncFn:we,isThenable:_e,setImmediate:Ee,asap:Ie,isIterable:Se,isSafeIterable:Oe};n(541);const Re=Te.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]);var ke=e=>{const t=Object.create(null);let n,r,i;return e&&e.split("\n").forEach((function(e){i=e.indexOf(":"),n=e.substring(0,i).trim().toLowerCase(),r=e.substring(i+1).trim();const o=Te.hasOwnProp(t,n);!n||o&&Te.hasOwnProp(Re,n)||("set-cookie"===n?o?t[n].push(r):t[n]=[r]:t[n]=o?t[n]+", "+r:r)})),t};function Ae(e){let t=0,n=e.length;while(t<n){const n=e.charCodeAt(t);if(9!==n&&32!==n)break;t+=1}while(n>t){const t=e.charCodeAt(n-1);if(9!==t&&32!==t)break;n-=1}return 0===t&&n===e.length?e:e.slice(t,n)}const Ce=new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+","g"),Pe=new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+","g");function Ne(e,t){return Te.isArray(e)?e.map((e=>Ne(e,t))):Ae(String(e).replace(t,""))}const xe=e=>Ne(e,Ce),De=e=>Ne(e,Pe);function Le(e){const t=Object.create(null);return Te.forEach(e.toJSON(),((e,n)=>{t[n]=De(e)})),t}const je=Symbol("internals");function Me(e){return e&&String(e).trim().toLowerCase()}function Ue(e){return!1===e||null==e?e:Te.isArray(e)?e.map(Ue):xe(String(e))}function Fe(e){const t=Object.create(null),n=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let r;while(r=n.exec(e))t[r[1]]=r[2];return t}const Be=/^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;function $e(e){let t=0,n=e.length;while(t<n){const n=e.charCodeAt(t);if(9!==n&&32!==n)break;t+=1}while(n>t){const t=e.charCodeAt(n-1);if(9!==t&&32!==t)break;n-=1}return 0===t&&n===e.length?e:e.slice(t,n)}function Ve(e){const t=e.length-1;if(t<1||34!==e.charCodeAt(0)||34!==e.charCodeAt(t))return e;let n="";for(let r=1;r<t;r++){const i=e.charCodeAt(r);if(34===i)return e;if(92===i&&(r+=1,r>=t))return e;n+=e[r]}return n}function He(e){const t=Object.create(null),n=String(e);let r=0,i=!1,o=!1;function s(e){const i=$e(n.slice(r,e)),o=i.indexOf("=");if(o<1)return;const s=$e(i.slice(0,o));if(!Be.test(s))return;const a=s.toLowerCase();if("__proto__"===a||"constructor"===a||"prototype"===a)return;const c=$e(i.slice(o+1));t[a]=Ve(c)}for(let a=0;a<n.length;a++){const e=n.charCodeAt(a);i?o?o=!1:92===e?o=!0:34===e&&(i=!1):34===e?i=!0:44!==e&&59!==e||(s(a),r=a+1)}return s(n.length),t}const ze=e=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim()),qe="__Proto__",We=e=>"__proto__"===e?qe:e;function Je(e,t,n,r,i){return Te.isFunction(r)?r.call(e,t,n):(i&&(t=n),Te.isString(t)?Te.isString(r)?-1!==t.indexOf(r):Te.isRegExp(r)?r.test(t):void 0:void 0)}function Ge(e){return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,((e,t,n)=>t.toUpperCase()+n))}function Ke(e,t){const n=Te.toCamelCase(" "+t);["get","set","has"].forEach((r=>{Object.defineProperty(e,r+n,{__proto__:null,value:function(e,n,i){return this[r].call(this,t,e,n,i)},configurable:!0})}))}class Xe{constructor(e){e&&this.set(e)}set(e,t,n){const r=this;function i(e,t,n){const i=Me(t);if(!i)return;const o=Te.findKey(r,i);(!o||void 0===r[o]||!0===n||void 0===n&&!1!==r[o])&&(r[We(o||t)]=Ue(e))}const o=(e,t)=>Te.forEach(e,((e,n)=>i(e,n,t)));if(Te.isPlainObject(e)||e instanceof this.constructor)o(e,t);else if(Te.isString(e)&&(e=e.trim())&&!ze(e))o(ke(e),t);else if(Te.isObject(e)&&Te.isSafeIterable(e)){let n,r,i=Object.create(null);for(const t of e){if(!Te.isArray(t))throw new TypeError("Object iterator must return a key-value pair");r=t[0],Te.hasOwnProp(i,r)?(n=i[r],i[r]=Te.isArray(n)?[...n,t[1]]:[n,t[1]]):i[r]=t[1]}o(i,t)}else null!=e&&i(t,e,n);return this}get(e,t){if(e=Me(e),e){const n=Te.findKey(this,e);if(n){const e=this[n];if(!t)return e;if(!0===t)return Fe(e);if(Te.isFunction(t))return t.call(this,e,n);if(Te.isRegExp(t))return t.exec(e);throw new TypeError("parser must be boolean|regexp|function")}}}has(e,t){if(e=Me(e),e){const n=Te.findKey(this,e);return!(!n||void 0===this[n]||t&&!Je(this,this[n],n,t))}return!1}delete(e,t){const n=this;let r=!1;function i(e){if(e=Me(e),e){const i=Te.findKey(n,e);!i||t&&!Je(n,n[i],i,t)||(delete n[i],r=!0)}}return Te.isArray(e)?e.forEach(i):i(e),r}clear(e){const t=Object.keys(this);let n=t.length,r=!1;while(n--){const i=t[n];e&&!Je(this,this[i],i,e,!0)||(delete this[i],r=!0)}return r}normalize(e){const t=this,n=Object.create(null);return Te.forEach(this,((r,i)=>{const o=Te.findKey(n,i);if(o)return t[o]=Ue(r),void delete t[i];const s=We(e?Ge(i):String(i).trim());s!==i&&delete t[i],t[s]=Ue(r),n[s]=!0})),this}concat(...e){return this.constructor.concat(this,...e)}toJSON(e){const t=Object.create(null);return Te.forEach(this,((n,r)=>{null!=n&&!1!==n&&(t[r]=e&&Te.isArray(n)?n.join(", "):n)})),t}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map((([e,t])=>e+": "+t)).join("\n")}getSetCookie(){const e=this.get("set-cookie");return Te.isArray(e)?e:null==e||!1===e?[]:[e]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(e){return e instanceof this?e:new this(e)}static parseParameters(e){return He(e)}static concat(e,...t){const n=new this(e);return t.forEach((e=>n.set(e))),n}static accessor(e){const t=this[je]=this[je]={accessors:{}},n=t.accessors,r=this.prototype;function i(e){const t=Me(e);n[t]||(Ke(r,e),n[t]=!0)}return Te.isArray(e)?e.forEach(i):i(e),this}}Xe.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]),Te.reduceDescriptors(Xe.prototype,(({value:e},t)=>{let n=t[0].toUpperCase()+t.slice(1);return{get:()=>e,set(e){this[n]=e}}})),Te.freezeMethods(Xe);var Ze=Xe;const Ye="[REDACTED ****]";function Qe(e){if(Te.hasOwnProp(e,"toJSON"))return!0;let t=Object.getPrototypeOf(e);while(t&&t!==Object.prototype){if(Te.hasOwnProp(t,"toJSON"))return!0;t=Object.getPrototypeOf(t)}return!1}function et(e,t){const n=new Set(t.map((e=>String(e).toLowerCase()))),r=[],i=e=>{if(null===e||"object"!==typeof e)return e;if(Te.isBuffer(e))return e;if(-1!==r.indexOf(e))return;let t;if(e instanceof Ze&&(e=e.toJSON()),r.push(e),Te.isArray(e))t=[],e.forEach(((e,n)=>{const r=i(e);Te.isUndefined(r)||(t[n]=r)}));else{if(!Te.isPlainObject(e)&&Qe(e))return r.pop(),e;t=Object.create(null);for(const[r,o]of Object.entries(e)){const e=n.has(r.toLowerCase())?Ye:i(o);Te.isUndefined(e)||(t[r]=e)}}return r.pop(),t};return i(e)}function tt(e){try{return String(e)}catch(t){return""}}function nt(e){const t=e.errors.map((e=>{try{return e&&e.message?tt(e.message):tt(e)}catch(t){return""}})).filter(Boolean).join("; ");return t||e.name||"AggregateError"}const rt="\nCaused by: ",it=Symbol("causeStack");function ot(e,t){const n=Te.hasOwnProp(e,it)&&e[it];return n&&t.endsWith(n)?t.length-n.length:-1}function st(e,t){try{const n=t&&t.stack;if("string"!==typeof n||!n)return;const r=e.stack;if("string"!==typeof r||!r)return;const i=rt+n;e.stack=r+i,Object.defineProperty(e,it,{__proto__:null,value:i})}catch(n){}}class at extends Error{static from(e,t,n,r,i,o){let s=e.message;!s&&Te.isArray(e.errors)&&e.errors.length&&(s=nt(e));const a=new at(s,t||e.code,n,r,i);return Object.defineProperty(a,"cause",{__proto__:null,value:e,writable:!0,enumerable:!1,configurable:!0}),a.name=e.name,st(a,e),null!=e.status&&null==a.status&&(a.status=e.status),o&&Object.assign(a,o),a}constructor(e,t,n,r,i){super(e),Object.defineProperty(this,"message",{__proto__:null,value:e,enumerable:!0,writable:!0,configurable:!0}),this.name="AxiosError",this.isAxiosError=!0,t&&(this.code=t),n&&(this.config=n),r&&(this.request=r),i&&(this.response=i,this.status=i.status)}toJSON(){const e=this.config,t=e&&Te.hasOwnProp(e,"redact")?e.redact:void 0,n=Te.isArray(t)&&t.length>0?et(e,t):Te.toJSONObject(e);return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:n,code:this.code,status:this.status}}}at.ERR_BAD_OPTION_VALUE="ERR_BAD_OPTION_VALUE",at.ERR_BAD_OPTION="ERR_BAD_OPTION",at.ECONNABORTED="ECONNABORTED",at.ETIMEDOUT="ETIMEDOUT",at.ECONNREFUSED="ECONNREFUSED",at.ERR_NETWORK="ERR_NETWORK",at.ERR_FR_TOO_MANY_REDIRECTS="ERR_FR_TOO_MANY_REDIRECTS",at.ERR_DEPRECATED="ERR_DEPRECATED",at.ERR_BAD_RESPONSE="ERR_BAD_RESPONSE",at.ERR_BAD_REQUEST="ERR_BAD_REQUEST",at.ERR_CANCELED="ERR_CANCELED",at.ERR_NOT_SUPPORT="ERR_NOT_SUPPORT",at.ERR_INVALID_URL="ERR_INVALID_URL",at.ERR_FORM_DATA_DEPTH_EXCEEDED="ERR_FORM_DATA_DEPTH_EXCEEDED";var ct=at,lt=null;const ut=100;function dt(e){return Te.isPlainObject(e)||Te.isArray(e)}function ft(e){return Te.endsWith(e,"[]")?e.slice(0,-2):e}function ht(e,t,n){return e?e.concat(t).map((function(e,t){return e=ft(e),!n&&t?"["+e+"]":e})).join(n?".":""):t}function pt(e){return Te.isArray(e)&&!e.some(dt)}const mt=Te.toFlatObject(Te,{},null,(function(e){return/^is[A-Z]/.test(e)}));function gt(e,t,n){if(!Te.isObject(e))throw new TypeError("target must be an object");t=t||new(lt||FormData);const r=(e,t)=>{const r=Te.getSafeProp(n,e);return Te.isUndefined(r)?t:r},i=r("metaTokens",!0),o=r("visitor")||m,s=r("dots",!1),a=r("indexes",!1),c=r("Blob")||"undefined"!==typeof Blob&&Blob,l=r("maxDepth",ut),u=c&&Te.isSpecCompliantForm(t),d=[];if(!Te.isFunction(o))throw new TypeError("visitor must be a function");function f(e){if(null===e)return"";if(Te.isDate(e))return e.toISOString();if(Te.isBoolean(e))return e.toString();if(!u&&Te.isBlob(e))throw new ct("Blob is not supported. Use a Buffer instead.");if(Te.isArrayBuffer(e)||Te.isTypedArray(e)){if(u&&"function"===typeof c)return new c([e]);if(lt&&lt.isBufferAvailable())return lt.from(e);throw new ct("Blob is not supported. Use a Buffer instead.",ct.ERR_NOT_SUPPORT)}return e}function h(e){if(e>l)throw new ct("Object is too deeply nested ("+e+" levels). Max depth: "+l,ct.ERR_FORM_DATA_DEPTH_EXCEEDED)}function p(e,t){if(l===1/0)return JSON.stringify(e);const n=[];return JSON.stringify(e,(function(e,r){if(!Te.isObject(r))return r;while(n.length&&n[n.length-1]!==this)n.pop();return n.push(r),h(t+n.length-1),r}))}function m(e,n,r){let o=e;if(Te.isReactNative(t)&&Te.isReactNativeBlob(e))return t.append(ht(r,n,s),f(e)),!1;if(e&&!r&&"object"===typeof e)if(Te.endsWith(n,"{}"))n=i?n:n.slice(0,-2),e=p(e,1);else if(Te.isArray(e)&&pt(e)||(Te.isFileList(e)||Te.endsWith(n,"[]"))&&(o=Te.toArray(e)))return n=ft(n),o.forEach((function(e,r){!Te.isUndefined(e)&&null!==e&&t.append(!0===a?ht([n],r,s):null===a?n:n+"[]",f(e))})),!1;return!!dt(e)||(t.append(ht(r,n,s),f(e)),!1)}const g=Object.assign(mt,{defaultVisitor:m,convertValue:f,isVisitable:dt});function v(e,n,r=0){if(!Te.isUndefined(e)){if(h(r),-1!==d.indexOf(e))throw new Error("Circular reference detected in "+n.join("."));d.push(e),Te.forEach(e,(function(e,i){const s=!(Te.isUndefined(e)||null===e)&&o.call(t,e,Te.isString(i)?i.trim():i,n,g);!0===s&&v(e,n?n.concat(i):[i],r+1)})),d.pop()}}if(!Te.isObject(e))throw new TypeError("data must be an object");return v(e),t}var vt=gt;function yt(e){const t={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+"};return encodeURIComponent(e).replace(/[!'()~]|%20/g,(function(e){return t[e]}))}function bt(e,t){this._pairs=[],e&&vt(e,this,t)}const wt=bt.prototype;wt.append=function(e,t){this._pairs.push([e,t])},wt.toString=function(e){const t=e?t=>e.call(this,t,yt):yt;return this._pairs.map((function(e){return t(e[0])+"="+t(e[1])}),"").join("&")};var _t=bt;function Et(e){return encodeURIComponent(e).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+")}function It(e,t,n){if(!t)return e;e=e||"";const r=Te.isFunction(n)?{serialize:n}:n,i=Te.getSafeProp(r,"encode")||Et,o=Te.getSafeProp(r,"serialize");let s;if(s=o?o(t,r):Te.isURLSearchParams(t)?t.toString():new _t(t,r).toString(i),s){const t=e.indexOf("#");-1!==t&&(e=e.slice(0,t)),e+=(-1===e.indexOf("?")?"?":"&")+s}return e}const St=Symbol("internals");function Ot(e){return e?e.length:0}function Tt(e){if(e)while(e.length&&null===e[e.length-1])e.pop()}function Rt(e){return"string"===typeof e&&""!==e&&String(Number(e))===e?Number(e):e}function kt(e,t){const n=e.handlers,r=Ot(n);n!==t.handlersRef?(t.handlersRef=n,t.handlerEntries.clear()):r!==t.handlersLength&&(r?t.handlerEntries.forEach((function(e,r){n[e.index]!==e.handler&&t.handlerEntries.delete(r)})):t.handlerEntries.clear()),t.handlersLength=r}class At{constructor(){this.handlers=[],this[St]={handlersRef:this.handlers,handlersLength:this.handlers.length,handlerEntries:new Map,iterationDepth:0,nextId:0}}use(e,t,n){const r={fulfilled:e,rejected:t,synchronous:!!n&&n.synchronous,runWhen:n?n.runWhen:null},i=this[St];null==this.handlers&&(this.handlers=[]),kt(this,i);const o=i.nextId++;return this.handlers.push(r),i.handlerEntries.set(o,{handler:r,index:this.handlers.length-1}),i.handlersLength=this.handlers.length,o}eject(e){const t=this[St];kt(this,t);const n=Rt(e),r=t.handlerEntries.get(n);if(r){if(t.handlerEntries.delete(n),this.handlers[r.index]!==r.handler)return;this.handlers[r.index]=null,t.iterationDepth||(Tt(this.handlers),t.handlersLength=this.handlers.length)}}clear(){this.handlers&&(this.handlers=[],kt(this,this[St]))}forEach(e){const t=this[St];kt(this,t),t.iterationDepth++;try{Te.forEach(this.handlers,(function(t){null!==t&&e(t)}))}finally{--t.iterationDepth||(kt(this,t),Tt(this.handlers),t.handlersLength=Ot(this.handlers))}}}var Ct=At,Pt={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1,legacyInterceptorReqResOrdering:!0,advertiseZstdAcceptEncoding:!1,validateStatusUndefinedResolves:!0,encodeBasicAuthUsername:!1},Nt="undefined"!==typeof URLSearchParams?URLSearchParams:_t,xt="undefined"!==typeof FormData?FormData:null,Dt="undefined"!==typeof Blob?Blob:null,Lt={isBrowser:!0,classes:{URLSearchParams:Nt,FormData:xt,Blob:Dt},protocols:["http","https","file","blob","url","data"]};const jt="undefined"!==typeof window&&"undefined"!==typeof document,Mt="object"===typeof navigator&&navigator||void 0,Ut=jt&&(!Mt||["ReactNative","NativeScript","NS"].indexOf(Mt.product)<0),Ft=(()=>"undefined"!==typeof WorkerGlobalScope&&self instanceof WorkerGlobalScope&&"function"===typeof self.importScripts)(),Bt=jt&&window.location.href||"http://localhost";var $t={...r,...Lt};function Vt(e,t){return vt(e,new $t.classes.URLSearchParams,{visitor:function(e,t,n,r){return $t.isNode&&Te.isBuffer(e)?(this.append(t,e.toString("base64")),!1):r.defaultVisitor.apply(this,arguments)},...t})}const Ht=ut;function zt(e){if(e>Ht)throw new ct("FormData field is too deeply nested ("+e+" levels). Max depth: "+Ht,ct.ERR_FORM_DATA_DEPTH_EXCEEDED)}function qt(e){const t=[],n=/[^.[\]]+|\[([^.[\]]*)]/g;let r;while(null!==(r=n.exec(e)))zt(t.length),t.push("[]"===r[0]?"":r[1]||r[0]);return t}function Wt(e){const t={},n=Object.keys(e);let r;const i=n.length;let o;for(r=0;r<i;r++)o=n[r],t[o]=e[o];return t}function Jt(e){if(!Te.isArray(e))return e;const t=Object.keys(e);return t.length!==e.length||t.some(((e,t)=>e!==String(t)))?Wt(e):e}function Gt(e){const t=[e];while(t.length){const e=t.pop();Object.keys(e).forEach((n=>{const r=e[n]=Jt(e[n]);(Te.isArray(r)||Te.isPlainObject(r))&&t.push(r)}))}return e}function Kt(e){function t(e,n,r,i){zt(i);let o=e[i++];if("__proto__"===o)return!0;const s=Number.isFinite(+o),a=i>=e.length;if(o=!o&&Te.isArray(r)?r.length:o,a)return Te.hasOwnProp(r,o)?(r[o]=Jt(r[o]),r[o]=Te.isArray(r[o])?r[o].concat(n):[r[o],n]):r[o]=n,!s;Te.hasOwnProp(r,o)&&Te.isObject(r[o])||(r[o]=[]);const c=t(e,n,r[o],i);return c&&Te.isArray(r[o])&&(r[o]=Wt(r[o])),!s}if(Te.isFormData(e)&&Te.isFunction(e.entries)){const n={};return Te.forEachEntry(e,((e,r)=>{t(qt(e),r,n,0)})),Gt(n)}return null}var Xt=Kt;const Zt=Object.freeze(["get","delete","head","options","post","put","patch","purge","link","unlink","query"]);var Yt=Zt;const Qt=(e,t)=>null!=e&&Te.hasOwnProp(e,t)?e[t]:void 0;function en(e,t,n){if(Te.isString(e))try{return(t||JSON.parse)(e),Te.trim(e)}catch(r){if("SyntaxError"!==r.name)throw r}return(n||JSON.stringify)(e)}const tn={transitional:Pt,adapter:["xhr","http","fetch"],transformRequest:[function(e,t){const n=t.getContentType()||"",r=n.indexOf("application/json")>-1,i=Te.isObject(e);i&&Te.isHTMLForm(e)&&(e=new FormData(e));const o=Te.isFormData(e);if(o)return r?JSON.stringify(Xt(e)):e;if(Te.isArrayBuffer(e)||Te.isBuffer(e)||Te.isStream(e)||Te.isFile(e)||Te.isBlob(e)||Te.isReadableStream(e))return e;if(Te.isArrayBufferView(e))return e.buffer;if(Te.isURLSearchParams(e))return t.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),e.toString();let s;if(i){const t=Qt(this,"formSerializer");if(n.indexOf("application/x-www-form-urlencoded")>-1)return Vt(e,t).toString();if((s=Te.isFileList(e))||n.indexOf("multipart/form-data")>-1){const n=Qt(this,"env"),r=n&&n.FormData;return vt(s?{"files[]":e}:e,r&&new r,t)}}return i||r?(t.setContentType("application/json",!1),en(e)):e}],transformResponse:[function(e){const t=Qt(this,"transitional")||tn.transitional,n=t&&t.forcedJSONParsing,r=Qt(this,"responseType"),i="json"===r;if(Te.isResponse(e)||Te.isReadableStream(e))return e;if(e&&Te.isString(e)&&(n&&!r||i)){const n=t&&t.silentJSONParsing,r=!n&&i;try{return JSON.parse(e,Qt(this,"parseReviver"))}catch(o){if(r){if("SyntaxError"===o.name)throw ct.from(o,ct.ERR_BAD_RESPONSE,this,null,Qt(this,"response"));throw o}}}return e}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:$t.classes.FormData,Blob:$t.classes.Blob},validateStatus:function(e){return e>=200&&e<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};Te.forEach(Yt,(e=>{tn.headers[e]={}}));var nn=tn;function rn(e,t){const n=this||nn,r=t||n,i=Ze.from(r.headers);let o=r.data;return Te.forEach(e,(function(e){o=e.call(n,o,i.normalize(),t?t.status:void 0)})),i.normalize(),o}function on(e){return!(!e||!e.__CANCEL__)}class sn extends ct{constructor(e,t,n){super(null==e?"canceled":e,ct.ERR_CANCELED,t,n),this.name="CanceledError",this.__CANCEL__=!0}}var an=sn;function cn(e,t,n){const r=n.config.validateStatus;n.status&&r&&!r(n.status)?t(new ct("Request failed with status code "+n.status,n.status>=400&&n.status<500?ct.ERR_BAD_REQUEST:ct.ERR_BAD_RESPONSE,n.config,n.request,n)):e(n)}const ln=/[\t\n\r]/g;function un(e){if("string"!==typeof e)return e;let t=0;while(t<e.length&&e.charCodeAt(t)<=32)t++;return e.slice(t).replace(ln,"")}function dn(e){const t=/^([-+\w]{1,25}):(?:\/\/)?/.exec(e);return t&&t[1].toLowerCase()||""}const fn=e=>{try{return decodeURIComponent(e)}catch(t){return e}};var hn=$t.hasStandardBrowserEnv?{write(e,t,n,r,i,o,s){if("undefined"===typeof document)return;const a=[`${e}=${encodeURIComponent(t)}`];Te.isNumber(n)&&a.push(`expires=${new Date(n).toUTCString()}`),Te.isString(r)&&a.push(`path=${r}`),Te.isString(i)&&a.push(`domain=${i}`),!0===o&&a.push("secure"),Te.isString(s)&&a.push(`SameSite=${s}`),document.cookie=a.join("; ")},read(e){if("undefined"===typeof document)return null;const t=document.cookie;if(!t)return null;const n=t.split(";");for(let r=0;r<n.length;r++){const t=n[r].replace(/^\s+/,""),i=t.indexOf("=");if(-1!==i&&t.slice(0,i)===e)return fn(t.slice(i+1))}return null},async readAsync(e){try{const t="undefined"!==typeof window&&window.cookieStore;if(t&&Te.isFunction(t.get)){const n=await t.get(e);return n?fn(n.value):null}}catch(t){}return this.read(e)},remove(e){this.write(e,"",Date.now()-864e5,"/")}}:{write(){},read(){return null},async readAsync(){return null},remove(){}};function pn(e,t){e=e||10;const n=new Array(e),r=new Array(e);let i,o=0,s=0;return t=void 0!==t?t:1e3,function(a){const c=Date.now(),l=r[s];i||(i=c),n[o]=a,r[o]=c;let u=s,d=0;while(u!==o)d+=n[u++],u%=e;if(o=(o+1)%e,o===s&&(s=(s+1)%e),c-i<t)return;const f=l&&c-l;return f?Math.round(1e3*d/f):void 0}}var mn=pn;function gn(e,t){let n,r,i=0,o=1e3/t;const s=(t,o=Date.now())=>{i=o,n=null,r&&(clearTimeout(r),r=null),e(...t)},a=(...e)=>{const t=Date.now(),a=t-i;a>=o?s(e,t):(n=e,r||(r=setTimeout((()=>{r=null,s(n)}),o-a)))},c=()=>n&&s(n),l=(...e)=>s(e);return[a,c,l]}var vn=gn;const yn=(e,t,n=3)=>{let r=0;const i=mn(50,250);return vn((n=>{if(!n||!Te.isNumber(n.loaded))return;const o=n.loaded,s=n.lengthComputable?n.total:void 0,a=Math.max(0,null!=s?Math.min(o,s):o),c=Math.max(0,a-r),l=i(c);r=Math.max(r,a);const u={loaded:a,total:s,progress:s?a/s:void 0,bytes:c,rate:l||void 0,estimated:l&&s?(s-a)/l:void 0,event:n,lengthComputable:null!=s,[t?"download":"upload"]:!0};e(u)}),n)},bn=(e,t)=>{const n=null!=e;return[r=>t[0]({lengthComputable:n,total:e,loaded:r}),t[1]]},wn=(e,t=Te.asap)=>(...n)=>t((()=>e(...n)));n(2801);var _n=$t.hasStandardBrowserEnv?(e=>t=>(t=new URL(t,document.baseURI||$t.origin),e.protocol===t.protocol&&e.host===t.host&&e.port===t.port))(new URL($t.origin)):()=>!0;function En(e){return"string"===typeof e&&/^([a-z][a-z\d+\-.]*:)?\/\//i.test(e)}function In(e,t){if(!t)return e;let n=e.length;while(n>0&&47===e.charCodeAt(n-1))n--;return e.slice(0,n)+"/"+t.replace(/^\/+/,"")}const Sn=/^https?:(?!\/\/)/i;function On(e){return e?e.replace(/(^|&)([^=&]*=)?[^&]+/g,((e,t,n="")=>`${t}${n}${Ye}`)):e}function Tn(e){const t=e.replace(/^(https?:\/{0,2})[^/?#]*@/i,`$1${Ye}@`),n=t.indexOf("#"),r=-1===n?t:t.slice(0,n),i=r.replace(/([?&][^=&#]*=)[^&#]*/g,`$1${Ye}`);return-1===n?i:`${i}#${On(t.slice(n+1))}`}function Rn(e,t){if("string"===typeof e){const n=un(e);if(Sn.test(n))throw new ct(`Invalid URL ${JSON.stringify(Tn(n))}: missing "//" after protocol`,ct.ERR_INVALID_URL,t)}}function kn(e,t,n,r){Rn(t,r);let i=!En(t);return e&&(i||!1===n)?(Rn(e,r),In(e,t)):t}function An(e){const t=[{value:e}],n=new WeakSet,r=new WeakSet;while(t.length){const{value:e,done:i}=t.pop();if(!Te.isPlainObject(e)&&!Te.isArray(e))continue;if(i){n.delete(e);continue}if(n.has(e))throw new ct("Circular reference detected in params",ct.ERR_BAD_OPTION_VALUE);if(r.has(e))continue;r.add(e),n.add(e),t.push({value:e,done:!0});const o=Object.keys(e);Object.getOwnPropertySymbols&&Object.getOwnPropertyDescriptor&&Object.getOwnPropertySymbols(e).forEach((t=>{const n=Object.getOwnPropertyDescriptor(e,t);n&&n.enumerable&&o.push(t)})),o.forEach((n=>{if("__proto__"===n||"constructor"===n||"prototype"===n){const r=Object.getOwnPropertyDescriptor(e,n);r&&Te.hasOwnProp(r,"value")&&t.push({value:r.value})}else t.push({value:e[n]})}))}}const Cn=e=>e instanceof Ze?{...e}:e,Pn=e=>Object.getOwnPropertySymbols&&Object.getOwnPropertyDescriptor?Object.keys(e).concat(Object.getOwnPropertySymbols(e).filter((t=>{const n=Object.getOwnPropertyDescriptor(e,t);return n&&n.enumerable}))):Object.keys(e);function Nn(e,t){const n=[],r=new WeakMap,i={};function o(e,t){if(!Te.isPlainObject(t))return Te.isArray(t)?t.slice():t;const o=Te.isPlainObject(e)?e:i;let s=r.get(t);if(s||(s=new WeakMap,r.set(t,s)),s.has(o))return s.get(o);const a={};return s.set(o,a),n.push({base:o,source:t,result:a}),a}const s=Te.isUndefined(t)?o(void 0,e):o(e,t);while(n.length){const{base:e,source:t,result:r}=n.pop(),i=new Set(Pn(e)),s=new Set(Pn(t)),a=new Set([...i,...s]);a.forEach((n=>{if("__proto__"===n||"constructor"===n||"prototype"===n)return;const a=s.has(n),c=a?t[n]:void 0,l=a&&!Te.isPlainObject(c)||!i.has(n)?void 0:e[n];r[n]=a?o(l,c):o(void 0,l)}))}return An(s),s}function xn(e,t,n,r){return Te.isPlainObject(e)&&Te.isPlainObject(t)?Te.merge.call({caseless:r},e,t):Te.isPlainObject(t)?Te.merge({},t):Te.isArray(t)?t.slice():t}function Dn(e,t,n,r){return Te.isUndefined(t)?Te.isUndefined(e)?void 0:xn(void 0,e,n,r):xn(e,t,n,r)}function Ln(e,t){if(!Te.isUndefined(t))return xn(void 0,t)}function jn(e,t){return Te.isUndefined(t)?Te.isUndefined(e)?void 0:xn(void 0,e):xn(void 0,t)}function Mn(e,t,n){const r=Te.hasOwnProp(t,"transitional")?t.transitional:void 0;if(!Te.isUndefined(r)){if(!Te.isPlainObject(r))return;if(Te.hasOwnProp(r,n))return r[n]}const i=Te.hasOwnProp(e,"transitional")?e.transitional:void 0;if(Te.isPlainObject(i)&&Te.hasOwnProp(i,n))return i[n]}function Un(e,t,n,r,i){return Te.hasOwnProp(i,n)?xn(e,t):Te.hasOwnProp(r,n)?xn(void 0,e):void 0}function Fn(e,t,n){return Dn(Cn(e),Cn(t),n,!0)}const Bn=Object.freeze({__proto__:null,value:Object.prototype.hasOwnProperty,enumerable:!1,writable:!0,configurable:!0}),$n={url:Ln,method:Ln,data:Ln,baseURL:jn,transformRequest:jn,transformResponse:jn,params:Nn,paramsSerializer:jn,timeout:jn,timeoutErrorMessage:jn,withCredentials:jn,withXSRFToken:jn,adapter:jn,responseType:jn,xsrfCookieName:jn,xsrfHeaderName:jn,onUploadProgress:jn,onDownloadProgress:jn,decompress:jn,maxContentLength:jn,maxBodyLength:jn,beforeRedirect:jn,transport:jn,httpAgent:jn,httpsAgent:jn,cancelToken:jn,socketPath:jn,allowedSocketPaths:jn,responseEncoding:jn,validateStatus:Un,headers:Fn};function Vn(e,t){e=e||{},t=t||{};const n=Object.create(null);Object.defineProperty(n,"hasOwnProperty",Bn);const r=Pn({...e,...t});for(let i=0,o=r.length;i<o;i++){const o=r[i];if("__proto__"===o||"constructor"===o||"prototype"===o)continue;const s=Te.hasOwnProp($n,o)?$n[o]:Dn,a=Te.hasOwnProp(e,o)?e[o]:void 0,c=Te.hasOwnProp(t,o)?t[o]:void 0,l=s===Un?s(a,c,o,e,t):s(a,c,o);Te.isUndefined(l)&&s!==Un||(n[o]=l)}return Te.hasOwnProp(t,"validateStatus")&&Te.isUndefined(t.validateStatus)&&!1===Mn(e,t,"validateStatusUndefinedResolves")&&(Te.hasOwnProp(e,"validateStatus")?n.validateStatus=xn(void 0,e.validateStatus):delete n.validateStatus),n}const Hn=["content-type","content-length"];function zn(e,t,n){"content-only"===n?Object.entries(t||{}).forEach((([t,n])=>{Hn.includes(t.toLowerCase())&&e.set(t,n)})):e.set(t)}const qn=e=>encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi,((e,t)=>String.fromCharCode(parseInt(t,16)))),Wn=e=>hn.read(e);function Jn(e,t=Wn){const n=Vn({},e),r=e=>Te.hasOwnProp(n,e)?n[e]:void 0,i=r("data");let o=r("withXSRFToken");const s=r("xsrfHeaderName"),a=r("xsrfCookieName");let c=r("headers");const l=r("auth"),u=r("baseURL"),d=r("allowAbsoluteUrls"),f=r("url");if(n.headers=c=Ze.from(c),n.url=It(kn(u,f,d,n),r("params"),r("paramsSerializer")),l){const t=Te.getSafeProp(l,"username")||"",n=Te.getSafeProp(l,"password")||"",i=r("transitional"),o=i&&Te.hasOwnProp(i,"encodeBasicAuthUsername")&&!0===i.encodeBasicAuthUsername;try{c.set("Authorization","Basic "+btoa((o?qn(t):t)+":"+(n?qn(n):"")))}catch(h){throw ct.from(h,ct.ERR_BAD_OPTION_VALUE,e)}}if(Te.isFormData(i)){const e=Te.getSafeProp(i,"getHeaders");$t.hasStandardBrowserEnv||$t.hasStandardBrowserWebWorkerEnv||Te.isReactNative(i)?c.setContentType(void 0):Te.isFunction(e)&&zn(c,e.call(i),r("formDataHeaderPolicy"))}if($t.hasStandardBrowserEnv){Te.isFunction(o)&&(o=o(n));const e=!0===o||null==o&&_n(n.url);if(e){const e=s&&a&&t(a);e&&c.set(s,e)}}return n}var Gn=Jn;const Kn="undefined"!==typeof XMLHttpRequest;var Xn=Kn&&function(e){return new Promise((function(t,n){let r,i;try{const e=$t.hasStandardBrowserEnv&&"undefined"!==typeof window&&window.cookieStore;r=e&&Te.isFunction(e.get)}catch(I){}const o=Gn(e,r?e=>(i=e,null):void 0);let s=o.data;const a=Ze.from(o.headers).normalize();let c,l,u,d,f,h,p,{responseType:m,onUploadProgress:g,onDownloadProgress:v}=o;function y(){clearTimeout(l);try{f&&f()}catch(e){setTimeout((()=>{throw e}))}try{h&&h()}catch(e){setTimeout((()=>{throw e}))}b&&(d&&b.removeEventListener("progress",d),b.upload&&(u&&b.upload.removeEventListener("progress",u),f&&b.upload.removeEventListener("loadend",f))),o.cancelToken&&o.cancelToken.unsubscribe(c),o.signal&&o.signal.removeEventListener("abort",c)}let b=new XMLHttpRequest;function w(r){if(!b)return;if(0===b.status&&"file"!==(dn(un(o.url))||dn($t.origin))&&(!b.responseURL||!b.responseURL.startsWith("file:")))return n(new ct("Request aborted",ct.ECONNABORTED,e,b)),y(),void(b=null);try{r?p&&p(r):h&&h()}catch(c){setTimeout((()=>{throw c}))}if(!b)return;const i=Ze.from("getAllResponseHeaders"in b&&b.getAllResponseHeaders()),s=m&&"text"!==m&&"json"!==m?b.response:b.responseText,a={data:s,status:b.status,statusText:b.statusText,headers:i,config:e,request:b};cn((function(e){t(e),y()}),(function(e){n(e),y()}),a),b=null}if(b.open(o.method.toUpperCase(),o.url,!0),b.timeout=o.timeout,"onloadend"in b?b.onloadend=w:b.onreadystatechange=function(){b&&4===b.readyState&&(0!==b.status||b.responseURL&&b.responseURL.startsWith("file:"))&&setTimeout(w)},b.onabort=function(){b&&(n(new ct("Request aborted",ct.ECONNABORTED,e,b)),y(),b=null)},b.onerror=function(t){const r=t&&t.message?t.message:"Network Error",i=new ct(r,ct.ERR_NETWORK,e,b);i.event=t||null,n(i),y(),b=null},b.ontimeout=function(){if(!b)return;let t=o.timeout?"timeout of "+o.timeout+"ms exceeded":"timeout exceeded";const r=o.transitional||Pt;o.timeoutErrorMessage&&(t=o.timeoutErrorMessage),n(new ct(t,r.clarifyTimeoutError?ct.ETIMEDOUT:ct.ECONNABORTED,e,b)),y(),b=null},void 0===s&&a.setContentType(null),Te.isUndefined(o.withCredentials)||(b.withCredentials=!!o.withCredentials),m&&"json"!==m&&(b.responseType=o.responseType),v&&([d,h,p]=yn(v,!0),b.addEventListener("progress",d)),g&&b.upload&&([u,f]=yn(g),b.upload.addEventListener("progress",u),b.upload.addEventListener("loadend",f)),o.cancelToken||o.signal){if(c=t=>{if(!b)return;n(!t||t.type?new an(null,e,b):t);const r=b;y(),b=null,r.abort()},o.cancelToken&&o.cancelToken.subscribe(c),!b)return;o.signal&&(o.signal.aborted?c():o.signal.addEventListener("abort",c))}if(!b)return;const _=dn(o.url);if(_&&!$t.protocols.includes(_))return n(new ct("Unsupported protocol "+_+":",ct.ERR_BAD_REQUEST,e)),void y();const E=()=>{b&&("setRequestHeader"in b&&Te.forEach(Le(a),(function(e,t){b.setRequestHeader(t,e)})),b.send(s||null))};if(i){const t="undefined"!==typeof performance&&Te.isFunction(performance.now)?()=>performance.now():Date.now,r=b.timeout>0?t()+Number(b.timeout):void 0,s=()=>{if(!b)return;const e=b;e.ontimeout(),e.abort()};if(void 0!==r){const e=()=>{const n=r-t();n>0?l=setTimeout(e,Math.min(n,2147483647)):s()};e()}hn.readAsync(i).then((e=>{if(b)if(void 0!==r&&t()>=r)s();else{if(e){const t=Te.hasOwnProp(o,"xsrfHeaderName")&&o.xsrfHeaderName;a.set(t,e)}E()}})).catch((t=>{b&&(n(ct.from(t,null,e,b)),y(),b=null)}))}else E()}))};const Zn=(e,t)=>{if(e=e?e.filter(Boolean):[],!t&&!e.length)return;const n=new AbortController;let r=!1;const i=function(e){if(!r){r=!0,s();const t=e instanceof Error?e:this.reason;n.abort(t instanceof ct?t:new an(t instanceof Error?t.message:t))}};let o=t&&setTimeout((()=>{o=null,i(new ct(`timeout of ${t}ms exceeded`,ct.ETIMEDOUT))}),t);const s=()=>{e&&(o&&clearTimeout(o),o=null,e.forEach((e=>{const t=Te.getSafeProp(e,"unsubscribe");Te.isFunction(t)?t.call(e,i):e.removeEventListener("abort",i)})),e=null)};e.forEach((e=>{r||(e.aborted?i.call(e):e.addEventListener("abort",i,{once:!0}))}));const{signal:a}=n;return a.unsubscribe=()=>Te.asap(s),a};var Yn=Zn;const Qn=function*(e,t){let n=e.byteLength;if(!t||n<t)return void(yield e);let r,i=0;while(i<n)r=i+t,yield e.slice(i,r),i=r},er=async function*(e,t){for await(const n of tr(e))yield*Qn(n,t)},tr=async function*(e){if(e[Symbol.asyncIterator])return void(yield*e);const t=e.getReader();try{for(;;){const{done:e,value:n}=await t.read();if(e)break;yield n}}finally{await t.cancel()}},nr=(e,t,n,r)=>{const i=er(e,t);let o,s=0,a=e=>{o||(o=!0,r&&r(e))};return new ReadableStream({async pull(e){try{const{done:t,value:r}=await i.next();if(t)return a(),void e.close();let o=r.byteLength;if(n){let e=s+=o;n(e)}e.enqueue(new Uint8Array(r))}catch(t){throw a(t),t}},cancel(e){return a(e),i.return()}},{highWaterMark:2})},rr="\r\n",ir=e=>String(e).replace(/\r\n|\r|\n/g,rr),or=e=>String(e).replace(/[\r\n"]/g,(e=>"\r"===e?"%0D":"\n"===e?"%0A":"%22")),sr=(e,t)=>{let n=0;for(let r=0;r<e.length;r++){const i=e.charCodeAt(r);!t||13!==i&&10!==i?i<128?n++:i<2048?n+=2:i>=55296&&i<=56319&&e.charCodeAt(r+1)>=56320&&e.charCodeAt(r+1)<=57343?(n+=4,r++):n+=3:(13===i&&10===e.charCodeAt(r+1)&&r++,n+=2)}return n};class ar extends TypeError{constructor(e,t){super(e),this.name="FormDataError",this.reason=t}}function cr(e,t,n,r,i){if(!Te.isFunction(t))throw new ar("Blob is not supported","blob");if(!Te.isString(i)||!/^[A-Za-z0-9'()+_,./:=? -]{1,70}$/.test(i)||/ $/.test(i))throw new ar("Invalid multipart boundary","boundary");const o="--"+i+"--"+rr;let s=o.length;const a=[],c=e=>{if(s+e>n)throw r()};c(0);for(const[u,d]of e){const e=Te.isString(d),t=e?sr(d,!0):d.size;if(!Number.isFinite(t)||t<0)throw new ar("Unsupported FormData part size","part");c(t+sr(u,!0)+(!e&&d.name?sr(d.name,!1):0)+(!e&&d.type?sr(d.type,!1):0));let n="--"+i+rr+'Content-Disposition: form-data; name="'+or(ir(u))+'"';e||(n+='; filename="'+or(Te.isString(d.name)?d.name:"blob")+'"'+rr+"Content-Type: "+String(d.type||"application/octet-stream").replace(/[\r\n]/g,"")),n+=rr+rr;const r=sr(n,!1)+t+rr.length;c(r),s+=r,a.push({header:n,value:d,isString:e})}const l=[];for(const u of a)l.push(u.header,u.isString?ir(u.value):u.value,rr);return l.push(o),new t(l,{type:"multipart/form-data; boundary="+i})}function lr(e,t,n,r,i){if(!Te.isFunction(t))throw new ct("Blob is not supported",ct.ERR_NOT_SUPPORT);if(void 0===i)if(Te.isFunction($t.generateString))i="axios-"+$t.generateString(36,"0123456789abcdef");else{const e=Te.global.crypto;if(!e||!Te.isFunction(e.getRandomValues))throw new ct("Random byte generation is not supported",ct.ERR_NOT_SUPPORT);const t=new Uint8Array(18);e.getRandomValues(t),i="axios-"+Array.from(t,(e=>("0"+e.toString(16)).slice(-2))).join("")}try{return cr(e,t,n,r,i)}catch(o){if(o instanceof ar){const e="boundary"===o.reason?ct.ERR_BAD_OPTION_VALUE:ct.ERR_BAD_REQUEST;throw new ct(o.message,e)}throw o}}const ur=e=>e>=48&&e<=57||e>=65&&e<=70||e>=97&&e<=102,dr=(e,t,n)=>t+2<n&&ur(e.charCodeAt(t+1))&&ur(e.charCodeAt(t+2)),fr=e=>e<=57?e-48:(223&e)-55,hr=e=>e>=65&&e<=90||e>=97&&e<=122||e>=48&&e<=57||43===e||47===e||45===e||95===e,pr=e=>9===e||10===e||12===e||13===e||32===e,mr=e=>{const t=Math.floor(e/4),n=e%4;return 3*t+(2===n?1:3===n?2:0)},gr=e=>{const t=e.length;let n=0;return t>0&&61===e.charCodeAt(t-1)&&(n++,t>1&&61===e.charCodeAt(t-2)&&n++),Math.floor(3*(t-n)/4)},vr=e=>{const t=e.length;let n=0,r=0,i=!1;for(let o=0;o<t;o++){let s=e.charCodeAt(o);37===s&&dr(e,o,t)&&(s=16*fr(e.charCodeAt(o+1))+fr(e.charCodeAt(o+2)),o+=2),pr(s)||(61!==s?!hr(s)||r>0?i=!0:n++:r++)}return i||r>2||r>0&&(n+r)%4!==0||n%4===1?gr(e):mr(n)},yr=(e,t,n)=>{if(!e||"string"!==typeof e)return 0;if(!/^data:/i.test(e))return 0;const r=e.indexOf(",");if(r<0)return 0;const i=e.slice(5,r),o=e.slice(r+1),s=n.test(i);if(s)return t(o);let a=0;for(let c=0,l=o.length;c<l;c++){const e=o.charCodeAt(c);if(37===e&&dr(o,c,l))a+=1,c+=2;else if(e<128)a+=1;else if(e<2048)a+=2;else if(e>=55296&&e<=56319&&c+1<l){const e=o.charCodeAt(c+1);e>=56320&&e<=57343?(a+=4,c++):a+=3}else a+=3}return a};function br(e){const t="string"===typeof e?e.indexOf("#"):-1;return yr(-1===t?e:e.slice(0,t),vr,/; *base64[\t\n\f\r ]*$/i)}const wr="1.21.1",_r=65536,Er={cache:"default",redirect:"follow",referrer:"about:client",referrerPolicy:"",mode:"cors",integrity:"",keepalive:!1,priority:"auto",window:null},{isFunction:Ir}=Te,Sr=e=>encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi,((e,t)=>String.fromCharCode(parseInt(t,16)))),Or=e=>{if(!Te.isString(e))return e;try{return decodeURIComponent(e)}catch(t){return e}},Tr=(e,...t)=>{try{return!!e(...t)}catch(n){return!1}},Rr=e=>{const t=e.indexOf("://");let n=e;return-1!==t&&(n=n.slice(t+3)),n.includes("@")||n.includes(":")},kr=e=>{const t=void 0!==Te.global&&null!==Te.global?Te.global:globalThis,{ReadableStream:n,TextEncoder:r}=t;e=Te.merge.call({skipUndefined:!0},{Request:t.Request,Response:t.Response,Blob:t.Blob},e);const i=Te.hasOwnProp(e,"fetch")?e.fetch:void 0,{Request:o,Response:s,Blob:a}=e,c=i?Ir(i):"function"===typeof fetch,l=Ir(o),u=Ir(s);if(!c)return!1;const d=c&&Ir(n),f=c&&("function"===typeof r?(e=>t=>e.encode(t))(new r):async e=>new Uint8Array(await new o(e).arrayBuffer())),h=l&&d&&Tr((()=>{let e=!1;const t=new o($t.origin,{body:new n,method:"POST",get duplex(){return e=!0,"half"}}),r=t.headers.has("Content-Type");return null!=t.body&&t.body.cancel(),e&&!r})),p=u&&d&&Tr((()=>Te.isReadableStream(new s("").body))),m=Object.assign(Object.create(null),Er);l&&!Tr((()=>new o($t.origin,m)))&&(delete m.cache,Tr((()=>new o($t.origin,m)))||(m.cache=Er.cache));const g={stream:p&&(e=>e.body)};c&&(()=>{["text","arrayBuffer","blob","formData","stream"].forEach((e=>{!g[e]&&(g[e]=(t,n)=>{let r=t&&t[e];if(r)return r.call(t);throw new ct(`Response type '${e}' is not supported`,ct.ERR_NOT_SUPPORT,n)})}))})();const v=async e=>null==e?0:Te.isBlob(e)?e.size:Te.isArrayBufferView(e)||Te.isArrayBuffer(e)?e.byteLength:(Te.isURLSearchParams(e)&&(e+=""),Te.isString(e)?(await f(e)).byteLength:void 0),y=async(e,t)=>{const n=Te.toFiniteNumber(e.getContentLength());return null==n?v(t):n};return async e=>{let{url:t,method:n,data:c,signal:u,cancelToken:f,timeout:b,onDownloadProgress:w,onUploadProgress:_,responseType:E,headers:I,withCredentials:S="same-origin",fetchOptions:O,maxContentLength:T,maxBodyLength:R,maxRedirects:k}=Gn(e);const A=Te.isNumber(T)&&T>-1,C=Te.isNumber(R)&&R>-1,P=t=>Te.hasOwnProp(e,t)?e[t]:void 0;let N=i||fetch;E=E?(E+"").toLowerCase():"text";let x=Yn([u,f&&f.toAbortSignal()],b),D=null;const L=x&&x.unsubscribe&&(()=>{x.unsubscribe()});let j,M=null,U=null;const F=()=>new ct("Request body larger than maxBodyLength limit",ct.ERR_BAD_REQUEST,e,D);try{let i;const u=P("auth");if(u){const e=Te.getSafeProp(u,"username")||"",t=Te.getSafeProp(u,"password")||"";i={username:e,password:t}}let f;if(Rr(t)){if(f=new URL(t,$t.origin),!i&&(f.username||f.password)){const e=Or(f.username),t=Or(f.password);i={username:e,password:t}}(f.username||f.password)&&(f.username="",f.password="",t=f.href)}if(i&&(I.delete("authorization"),I.set("Authorization","Basic "+btoa(Sr((i.username||"")+":"+(i.password||""))))),A&&f&&"data:"===f.protocol){const t=br(f.href);if(t>T)throw new ct("maxContentLength size of "+T+" exceeded",ct.ERR_BAD_RESPONSE,e,D)}const b=Te.isSpecCompliantForm(c)&&Ze.from(P("headers")).getContentType();let B;if(Te.isString(b)&&/^multipart\/form-data(?:\s*;|$)/i.test(b.trim())){const e=Ze.parseParameters(b);Te.hasOwnProp(e,"boundary")&&(B=e.boundary)}if(Te.isSpecCompliantForm(c)&&"get"!==n&&"head"!==n&&(C||_&&h||void 0!==B)&&(c=lr(c,a,C?R:1/0,F,B),I.setContentType(void 0===B?c.type:b),j=c.size),C&&"get"!==n&&"head"!==n){const e=await v(c);if("number"===typeof e&&isFinite(e)&&(j=e,e>R))throw F()}const $=C&&(Te.isReadableStream(c)||Te.isStream(c)),V=(e,t,n)=>nr(e,_r,(e=>{if(C&&e>R)throw M=F();t&&t(e)}),n);if(h&&"get"!==n&&"head"!==n&&(_||$)){if(j=null==j?await y(I,c):j,0!==j||$){let e,n=new o(t,{method:"POST",body:c,duplex:"half"});if(Te.isFormData(c)&&(e=n.headers.get("content-type"))&&I.setContentType(e),n.body){const[e,t]=_&&bn(j,yn(wn(_)))||[];c=V(n.body,e,t)}}}else if($&&!l&&d&&"get"!==n&&"head"!==n)c=V(c);else if($&&l&&!h&&"get"!==n&&"head"!==n)throw new ct("Stream request bodies are not supported by the current fetch implementation",ct.ERR_NOT_SUPPORT,e,D);Te.isString(S)||(S=S?"include":"omit");const H=l&&"credentials"in o.prototype;if(Te.isFormData(c)){const e=I.getContentType();e&&/^multipart\/form-data/i.test(e)&&!/boundary=/i.test(e)&&I.delete("content-type")}I.set("User-Agent","axios/"+wr,!1);const z=null==O?O:Object.assign(Object.create(null),O);z&&(delete z.body,delete z.headers,delete z.method,delete z.signal,delete z.duplex,delete z.credentials);const q=Object.assign(Object.create(null),z,{signal:x,method:n.toUpperCase(),headers:Le(I.normalize()),body:c,duplex:"half",credentials:H?S:void 0});l&&(Te.forEach(m,((e,t)=>{void 0===q[t]&&(q[t]=e)})),void 0===q.signal&&(q.signal=null),void 0===q.body&&(q.body=null)),0===k&&(q.redirect="manual",z&&(z.redirect="manual")),D=l&&new o(t,q);let W=await(l?N(D,z):N(t,q));const J=Ze.from(W.headers);if(A){const t=Te.toFiniteNumber(J.getContentLength());if(null!=t&&t>T)throw new ct("maxContentLength size of "+T+" exceeded",ct.ERR_BAD_RESPONSE,e,D)}const G=p&&("stream"===E||"response"===E);if(p&&W.body&&(w||A||G&&L)){const t={};["status","statusText","headers"].forEach((e=>{t[e]=W[e]}));const n=Te.toFiniteNumber(J.getContentLength()),[r,i]=w&&bn(n,yn(wn(w),!0))||[];let o=0;const a=t=>{if(A&&(o=t,o>T))throw U=new ct("maxContentLength size of "+T+" exceeded",ct.ERR_BAD_RESPONSE,e,D);r&&r(t)};W=new s(nr(W.body,_r,a,(()=>{i&&i(),L&&L()})),t)}E=E||"text";let K=await g[Te.findKey(g,E)||"text"](W,e);if(A&&!p&&!G){let t;if(null!=K&&("number"===typeof K.byteLength?t=K.byteLength:"number"===typeof K.size?t=K.size:"string"===typeof K&&(t="function"===typeof r?(new r).encode(K).byteLength:K.length)),"number"===typeof t&&t>T)throw new ct("maxContentLength size of "+T+" exceeded",ct.ERR_BAD_RESPONSE,e,D)}return!G&&L&&L(),await new Promise(((t,n)=>{cn(t,n,{data:K,headers:Ze.from(W.headers),status:W.status,statusText:W.statusText,config:e,request:D})}))}catch(B){if(L&&L(),x&&x.aborted&&x.reason instanceof ct){const t=x.reason;throw t.config=e,D&&(t.request=D),B!==t&&Object.defineProperty(t,"cause",{__proto__:null,value:B,writable:!0,enumerable:!1,configurable:!0}),t}if(M)throw D&&!M.request&&(M.request=D),M;if(U)throw U;if(B instanceof ct)throw D&&!B.request&&(B.request=D),B;if(B&&"TypeError"===B.name&&/Load failed|fetch/i.test(B.message)){const t=new ct("Network Error",ct.ERR_NETWORK,e,D,B&&B.response);throw Object.defineProperty(t,"cause",{__proto__:null,value:B.cause||B,writable:!0,enumerable:!1,configurable:!0}),t}throw ct.from(B,B&&B.code,e,D,B&&B.response)}}},Ar=new Map,Cr=e=>{const t=Object.create(null),n=e&&Te.hasOwnProp(e,"env")&&e.env;["fetch","Request","Response","Blob"].forEach((e=>{n&&Te.hasOwnProp(n,e)&&(t[e]=n[e])}));const{fetch:r,Request:i,Response:o,Blob:s}=t,a=[i,o,r,s];let c,l,u=a.length,d=u,f=Ar;while(d--)c=a[d],l=f.get(c),void 0===l&&f.set(c,l=d?new Map:kr(t)),f=l;return l};Cr();const Pr={http:lt,xhr:Xn,fetch:{get:Cr}};Te.forEach(Pr,((e,t)=>{if(e){try{Object.defineProperty(e,"name",{__proto__:null,value:t})}catch(n){}Object.defineProperty(e,"adapterName",{__proto__:null,value:t})}}));const Nr=e=>`- ${e}`,xr=e=>Te.isFunction(e)||null===e||!1===e;function Dr(e,t){e=Te.isArray(e)?e:[e];const{length:n}=e;let r,i;const o={};for(let s=0;s<n;s++){let n;if(r=e[s],i=r,!xr(r)&&(i=Pr[(n=String(r)).toLowerCase()],void 0===i))throw new ct(`Unknown adapter '${n}'`);if(i&&(Te.isFunction(i)||(i=i.get(t))))break;o[n||"#"+s]=i}if(!i){const e=Object.entries(o).map((([e,t])=>`adapter ${e} `+(!1===t?"is not supported by the environment":"is not available in the build")));let t=n?e.length>1?"since :\n"+e.map(Nr).join("\n"):" "+Nr(e[0]):"as no adapter specified";throw new ct("There is no suitable adapter to dispatch the request "+t,ct.ERR_NOT_SUPPORT)}return i}var Lr={getAdapter:Dr,adapters:Pr};function jr(e){if(e.cancelToken&&e.cancelToken.throwIfRequested(),e.signal&&e.signal.aborted)throw new an(null,e)}function Mr(){return"undefined"!==typeof performance&&Te.isFunction(performance.now)?()=>performance.now():Date.now}function Ur(e,t){return Math.max(0,Math.round(e()-t))}function Fr(e){const t=Te.toSafeFlatObject(e);jr(t),t.headers=Ze.from(Te.getSafeProp(t,"headers")),t.data=rn.call(t,t.transformRequest),-1!==["post","put","patch"].indexOf(t.method)&&t.headers.setContentType("application/x-www-form-urlencoded",!1);const n=Lr.getAdapter(t.adapter||nn.adapter,t),r=Mr(),i=r();return n(t).then((function(e){jr(t),e.duration=Ur(r,i),t.response=e;try{e.data=rn.call(t,t.transformResponse,e)}finally{delete t.response}return e.headers=Ze.from(e.headers),e}),(function(e){if(!on(e)&&(jr(t),e&&e.response)){e.response.duration=Ur(r,i),t.response=e.response;try{e.response.data=rn.call(t,t.transformResponse,e.response)}finally{delete t.response}e.response.headers=Ze.from(e.response.headers)}return Promise.reject(e)}))}const Br={};["object","boolean","number","function","string","symbol"].forEach(((e,t)=>{Br[e]=function(n){return typeof n===e||"a"+(t<1?"n ":" ")+e}}));const $r={};function Vr(e,t,n){if("object"!==typeof e||null===e)throw new ct("options must be an object",ct.ERR_BAD_OPTION_VALUE);const r=Object.keys(e);let i=r.length;while(i-- >0){const o=r[i],s=Object.prototype.hasOwnProperty.call(t,o)?t[o]:void 0;if(s){const t=e[o],n=void 0===t||s(t,o,e);if(!0!==n)throw new ct("option "+o+" must be "+n,ct.ERR_BAD_OPTION_VALUE)}else if(!0!==n)throw new ct("Unknown option "+o,ct.ERR_BAD_OPTION)}}Br.transitional=function(e,t,n){function r(e,t){return"[Axios v"+wr+"] Transitional option '"+e+"'"+t+(n?". "+n:"")}return(n,i,o)=>{if(!1===e)throw new ct(r(i," has been removed"+(t?" in "+t:"")),ct.ERR_DEPRECATED);return t&&!$r[i]&&($r[i]=!0,console.warn(r(i," has been deprecated since v"+t+" and will be removed in the near future"))),!e||e(n,i,o)}},Br.spelling=function(e){return(t,n)=>(console.warn(`${n} is likely a misspelling of ${e}`),!0)};var Hr={assertOptions:Vr,validators:Br};const zr=Hr.validators,qr=e=>{if(null==e||Te.isPlainObject(e)||e instanceof Ze)return!0;try{return Te.isObject(e)&&"AxiosHeaders"===Te.getSafeProp(e,Symbol.toStringTag)&&["toJSON","set","get","has","delete","clear","normalize","concat","toString",Symbol.iterator].every((t=>Te.isFunction(Te.getSafeProp(e,t))))}catch(t){return!1}};class Wr{constructor(e){this.defaults=e||{},this.interceptors={request:new Ct,response:new Ct}}async request(e,t){try{return await this._request(e,t)}catch(n){if(n instanceof Error)try{let e={};Error.captureStackTrace?Error.captureStackTrace(e):e=new Error;const t=e.stack;let r="";if("string"===typeof t){const e=t.indexOf("\n");r=-1===e?"":t.slice(e+1)}if(n.stack){if(r){const e=r.indexOf("\n"),t=-1===e?-1:r.indexOf("\n",e+1),i=-1===t?r:r.slice(t+1),o=String(n.stack),s=ot(n,o),a=-1===s?o:o.slice(0,s),c=-1===s?"":o.slice(s);a.endsWith(i)||(n.stack=a+"\n"+r+c)}}else n.stack=r}catch(r){}throw n}}_request(e,t){"string"===typeof e?(t=t||{},t.url=e):t=e||{},t=Vn(this.defaults,t);const{transitional:n,paramsSerializer:r,headers:i}=t;void 0!==n&&Hr.assertOptions(n,{silentJSONParsing:zr.transitional(zr.boolean),forcedJSONParsing:zr.transitional(zr.boolean),clarifyTimeoutError:zr.transitional(zr.boolean),legacyInterceptorReqResOrdering:zr.transitional(zr.boolean),advertiseZstdAcceptEncoding:zr.transitional(zr.boolean),validateStatusUndefinedResolves:zr.transitional(zr.boolean),encodeBasicAuthUsername:zr.transitional(zr.boolean)},!1),null!=r&&(Te.isFunction(r)?t.paramsSerializer={serialize:r}:Hr.assertOptions(r,{encode:zr.function,serialize:zr.function},!0)),void 0!==t.allowAbsoluteUrls||(Te.hasOwnProp(this.defaults,"allowAbsoluteUrls")&&void 0!==this.defaults.allowAbsoluteUrls?t.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:t.allowAbsoluteUrls=!0),Hr.assertOptions(t,{baseUrl:zr.spelling("baseURL"),withXsrfToken:zr.spelling("withXSRFToken")},!0),t.method=(Te.getSafeProp(t,"method")||Te.getSafeProp(this.defaults,"method")||"get").toLowerCase();const o=Te.getSafeProp(i,"common"),s=Te.getSafeProp(i,t.method),a=i&&Te.merge(qr(o)?o:void 0,qr(s)?s:void 0);i&&Te.forEach(Yt.concat("common"),(e=>{qr(Te.getSafeProp(i,e))&&delete i[e]})),t.headers=Ze.concat(a,i);const c=[];let l=!0;this.interceptors.request.forEach((function(e){if("function"===typeof e.runWhen&&!1===e.runWhen(t))return;l=l&&e.synchronous;const n=t.transitional||Pt,r=n&&n.legacyInterceptorReqResOrdering;r?c.unshift(e.fulfilled,e.rejected):c.push(e.fulfilled,e.rejected)}));const u=[];let d;this.interceptors.response.forEach((function(e){u.push(e.fulfilled,e.rejected)}));let f,h=0;if(!l){const e=[Fr.bind(this),void 0];e.unshift(...c),e.push(...u),f=e.length,d=Promise.resolve(t);while(h<f)d=d.then(e[h++],e[h++]);return d}f=c.length;let p=t;while(h<f){const e=c[h++],t=c[h++];try{p=e?e(p):p}catch(m){if(!t){d=Promise.reject(m);break}try{const e=t.call(this,m);Te.isThenable(e)&&(d=Promise.resolve(e).then((()=>Fr.call(this,p))))}catch(g){d=Promise.reject(g)}break}}if(!d)try{d=Fr.call(this,p)}catch(m){d=Promise.reject(m)}h=0,f=u.length;while(h<f)d=d.then(u[h++],u[h++]);return d}getUri(e){e=Vn(this.defaults,e);const t=kn(e.baseURL,e.url,e.allowAbsoluteUrls,e);return It(t,e.params,e.paramsSerializer)}}Te.forEach(["delete","get","head","options"],(function(e){Wr.prototype[e]=async function(t,n){return this.request(Vn(n||{},{method:e,url:t,data:n&&Te.hasOwnProp(n,"data")?n.data:void 0}))}})),Te.forEach(["post","put","patch","query"],(function(e){function t(t){return async function(n,r,i){return this.request(Vn(i||{},{method:e,headers:t?{"Content-Type":"multipart/form-data"}:{},url:n,data:r}))}}Wr.prototype[e]=t(),"query"!==e&&(Wr.prototype[e+"Form"]=t(!0))}));var Jr=Wr;class Gr{constructor(e){if("function"!==typeof e)throw new TypeError("executor must be a function.");let t;this.promise=new Promise((function(e){t=e}));const n=this;this.promise.then((e=>{if(!n._listeners)return;let t=n._listeners.length;while(t-- >0)n._listeners[t](e);n._listeners=null})),this.promise.then=e=>{let t;const r=new Promise((e=>{n.subscribe(e),t=e})).then(e);return r.cancel=function(){n.unsubscribe(t)},r},e((function(e,r,i){n.reason||(n.reason=new an(e,r,i),t(n.reason))}))}throwIfRequested(){if(this.reason)throw this.reason}subscribe(e){this.reason?e(this.reason):this._listeners?this._listeners.push(e):this._listeners=[e]}unsubscribe(e){if(!this._listeners)return;const t=this._listeners.indexOf(e);-1!==t&&this._listeners.splice(t,1)}toAbortSignal(){const e=new AbortController,t=t=>{e.abort(t)};return this.subscribe(t),e.signal.unsubscribe=()=>this.unsubscribe(t),e.signal}static source(){let e;const t=new Gr((function(t){e=t}));return{token:t,cancel:e}}}var Kr=Gr;function Xr(e){return function(t){return e.apply(null,t)}}function Zr(e){return Te.isObject(e)&&!0===e.isAxiosError}const Yr={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,ContentTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,UnprocessableContent:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerReturnsAnUnknownError:520,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries(Yr).forEach((([e,t])=>{void 0===Yr[t]&&(Yr[t]=e)}));var Qr=Yr;function ei(e){const t=new Jr(e),n=i(Jr.prototype.request,t);return Te.extend(n,Jr.prototype,t,{allOwnKeys:!0}),Te.extend(n,t,null,{allOwnKeys:!0}),n.create=function(t){return ei(Vn(e,t))},n}const ti=ei(nn);ti.Axios=Jr,ti.CanceledError=an,ti.CancelToken=Kr,ti.isCancel=on,ti.VERSION=wr,ti.toFormData=vt,ti.AxiosError=ct,ti.Cancel=ti.CanceledError,ti.all=function(e){return Promise.all(e)},ti.spread=Xr,ti.isAxiosError=Zr,ti.mergeConfig=Vn,ti.AxiosHeaders=Ze,ti.formToJSON=e=>Xt(Te.isHTMLForm(e)?new FormData(e):e),ti.getAdapter=Lr.getAdapter,ti.HttpStatusCode=Qr,ti.default=ti;var ni=ti},4466:function(e,t,n){"use strict";n.d(t,{IH:function(){return yt}});n(7658);var r=n(9684),i=n(5168),o=n(223),s=n(7142),a=(n(2801),n(3831));const c="@firebase/installations",l="0.6.0",u=1e4,d=`w:${l}`,f="FIS_v2",h="https://firebaseinstallations.googleapis.com/v1",p=36e5,m="installations",g="Installations",v={["missing-app-config-values"]:'Missing App configuration value: "{$valueName}"',["not-registered"]:"Firebase Installation is not registered.",["installation-not-found"]:"Firebase Installation not found.",["request-failed"]:'{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',["app-offline"]:"Could not process request. Application offline.",["delete-pending-registration"]:"Can't delete installation while there is a pending registration request."},y=new o.LL(m,g,v);function b(e){return e instanceof o.ZR&&e.code.includes("request-failed")}
/**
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
 */function w({projectId:e}){return`${h}/projects/${e}/installations`}function _(e){return{token:e.token,requestStatus:2,expiresIn:T(e.expiresIn),creationTime:Date.now()}}async function E(e,t){const n=await t.json(),r=n.error;return y.create("request-failed",{requestName:e,serverCode:r.code,serverMessage:r.message,serverStatus:r.status})}function I({apiKey:e}){return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":e})}function S(e,{refreshToken:t}){const n=I(e);return n.append("Authorization",R(t)),n}async function O(e){const t=await e();return t.status>=500&&t.status<600?e():t}function T(e){return Number(e.replace("s","000"))}function R(e){return`${f} ${e}`}
/**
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
 */async function k({appConfig:e,heartbeatServiceProvider:t},{fid:n}){const r=w(e),i=I(e),o=t.getImmediate({optional:!0});if(o){const e=await o.getHeartbeatsHeader();e&&i.append("x-firebase-client",e)}const s={fid:n,authVersion:f,appId:e.appId,sdkVersion:d},a={method:"POST",headers:i,body:JSON.stringify(s)},c=await O((()=>fetch(r,a)));if(c.ok){const e=await c.json(),t={fid:e.fid||n,registrationStatus:2,refreshToken:e.refreshToken,authToken:_(e.authToken)};return t}throw await E("Create Installation",c)}
/**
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
 */function A(e){return new Promise((t=>{setTimeout(t,e)}))}
/**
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
 */function C(e){const t=btoa(String.fromCharCode(...e));return t.replace(/\+/g,"-").replace(/\//g,"_")}
/**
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
 */const P=/^[cdef][\w-]{21}$/,N="";function x(){try{const e=new Uint8Array(17),t=self.crypto||self.msCrypto;t.getRandomValues(e),e[0]=112+e[0]%16;const n=D(e);return P.test(n)?n:N}catch(e){return N}}function D(e){const t=C(e);return t.substr(0,22)}
/**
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
 */function L(e){return`${e.appName}!${e.appId}`}
/**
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
 */const j=new Map;function M(e,t){const n=L(e);U(n,t),F(n,t)}function U(e,t){const n=j.get(e);if(n)for(const r of n)r(t)}function F(e,t){const n=$();n&&n.postMessage({key:e,fid:t}),V()}let B=null;function $(){return!B&&"BroadcastChannel"in self&&(B=new BroadcastChannel("[Firebase] FID Change"),B.onmessage=e=>{U(e.data.key,e.data.fid)}),B}function V(){0===j.size&&B&&(B.close(),B=null)}
/**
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
 */const H="firebase-installations-database",z=1,q="firebase-installations-store";let W=null;function J(){return W||(W=(0,a.X3)(H,z,{upgrade:(e,t)=>{switch(t){case 0:e.createObjectStore(q)}}})),W}async function G(e,t){const n=L(e),r=await J(),i=r.transaction(q,"readwrite"),o=i.objectStore(q),s=await o.get(n);return await o.put(t,n),await i.done,s&&s.fid===t.fid||M(e,t.fid),t}async function K(e){const t=L(e),n=await J(),r=n.transaction(q,"readwrite");await r.objectStore(q).delete(t),await r.done}async function X(e,t){const n=L(e),r=await J(),i=r.transaction(q,"readwrite"),o=i.objectStore(q),s=await o.get(n),a=t(s);return void 0===a?await o.delete(n):await o.put(a,n),await i.done,!a||s&&s.fid===a.fid||M(e,a.fid),a}
/**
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
 */async function Z(e){let t;const n=await X(e.appConfig,(n=>{const r=Y(n),i=Q(e,r);return t=i.registrationPromise,i.installationEntry}));return n.fid===N?{installationEntry:await t}:{installationEntry:n,registrationPromise:t}}function Y(e){const t=e||{fid:x(),registrationStatus:0};return re(t)}function Q(e,t){if(0===t.registrationStatus){if(!navigator.onLine){const e=Promise.reject(y.create("app-offline"));return{installationEntry:t,registrationPromise:e}}const n={fid:t.fid,registrationStatus:1,registrationTime:Date.now()},r=ee(e,n);return{installationEntry:n,registrationPromise:r}}return 1===t.registrationStatus?{installationEntry:t,registrationPromise:te(e)}:{installationEntry:t}}async function ee(e,t){try{const n=await k(e,t);return G(e.appConfig,n)}catch(n){throw b(n)&&409===n.customData.serverCode?await K(e.appConfig):await G(e.appConfig,{fid:t.fid,registrationStatus:0}),n}}async function te(e){let t=await ne(e.appConfig);while(1===t.registrationStatus)await A(100),t=await ne(e.appConfig);if(0===t.registrationStatus){const{installationEntry:t,registrationPromise:n}=await Z(e);return n||t}return t}function ne(e){return X(e,(e=>{if(!e)throw y.create("installation-not-found");return re(e)}))}function re(e){return ie(e)?{fid:e.fid,registrationStatus:0}:e}function ie(e){return 1===e.registrationStatus&&e.registrationTime+u<Date.now()}
/**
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
 */async function oe({appConfig:e,heartbeatServiceProvider:t},n){const r=se(e,n),i=S(e,n),o=t.getImmediate({optional:!0});if(o){const e=await o.getHeartbeatsHeader();e&&i.append("x-firebase-client",e)}const s={installation:{sdkVersion:d,appId:e.appId}},a={method:"POST",headers:i,body:JSON.stringify(s)},c=await O((()=>fetch(r,a)));if(c.ok){const e=await c.json(),t=_(e);return t}throw await E("Generate Auth Token",c)}function se(e,{fid:t}){return`${w(e)}/${t}/authTokens:generate`}
/**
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
 */async function ae(e,t=!1){let n;const r=await X(e.appConfig,(r=>{if(!de(r))throw y.create("not-registered");const i=r.authToken;if(!t&&fe(i))return r;if(1===i.requestStatus)return n=ce(e,t),r;{if(!navigator.onLine)throw y.create("app-offline");const t=pe(r);return n=ue(e,t),t}})),i=n?await n:r.authToken;return i}async function ce(e,t){let n=await le(e.appConfig);while(1===n.authToken.requestStatus)await A(100),n=await le(e.appConfig);const r=n.authToken;return 0===r.requestStatus?ae(e,t):r}function le(e){return X(e,(e=>{if(!de(e))throw y.create("not-registered");const t=e.authToken;return me(t)?Object.assign(Object.assign({},e),{authToken:{requestStatus:0}}):e}))}async function ue(e,t){try{const n=await oe(e,t),r=Object.assign(Object.assign({},t),{authToken:n});return await G(e.appConfig,r),n}catch(n){if(!b(n)||401!==n.customData.serverCode&&404!==n.customData.serverCode){const n=Object.assign(Object.assign({},t),{authToken:{requestStatus:0}});await G(e.appConfig,n)}else await K(e.appConfig);throw n}}function de(e){return void 0!==e&&2===e.registrationStatus}function fe(e){return 2===e.requestStatus&&!he(e)}function he(e){const t=Date.now();return t<e.creationTime||e.creationTime+e.expiresIn<t+p}function pe(e){const t={requestStatus:1,requestTime:Date.now()};return Object.assign(Object.assign({},e),{authToken:t})}function me(e){return 1===e.requestStatus&&e.requestTime+u<Date.now()}
/**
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
 */async function ge(e){const t=e,{installationEntry:n,registrationPromise:r}=await Z(t);return r?r.catch(console.error):ae(t).catch(console.error),n.fid}
/**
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
 */async function ve(e,t=!1){const n=e;await ye(n);const r=await ae(n,t);return r.token}async function ye(e){const{registrationPromise:t}=await Z(e);t&&await t}
/**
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
 */
/**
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
 */
function be(e){if(!e||!e.options)throw we("App Configuration");if(!e.name)throw we("App Name");const t=["projectId","apiKey","appId"];for(const n of t)if(!e.options[n])throw we(n);return{appName:e.name,projectId:e.options.projectId,apiKey:e.options.apiKey,appId:e.options.appId}}function we(e){return y.create("missing-app-config-values",{valueName:e})}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _e="installations",Ee="installations-internal",Ie=e=>{const t=e.getProvider("app").getImmediate(),n=be(t),i=(0,r.qX)(t,"heartbeat"),o={app:t,appConfig:n,heartbeatServiceProvider:i,_delete:()=>Promise.resolve()};return o},Se=e=>{const t=e.getProvider("app").getImmediate(),n=(0,r.qX)(t,_e).getImmediate(),i={getId:()=>ge(n),getToken:e=>ve(n,e)};return i};function Oe(){(0,r.Xd)(new s.wA(_e,Ie,"PUBLIC")),(0,r.Xd)(new s.wA(Ee,Se,"PRIVATE"))}Oe(),(0,r.KN)(c,l),(0,r.KN)(c,l,"esm2017");
/**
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
 */
const Te="analytics",Re="firebase_id",ke="origin",Ae=6e4,Ce="https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig",Pe="https://www.googletagmanager.com/gtag/js",Ne=new i.Yd("@firebase/analytics");
/**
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
 */
function xe(e){return Promise.all(e.map((e=>e.catch((e=>e)))))}function De(e,t){const n=document.createElement("script");n.src=`${Pe}?l=${e}&id=${t}`,n.async=!0,document.head.appendChild(n)}function Le(e){let t=[];return Array.isArray(window[e])?t=window[e]:window[e]=t,t}async function je(e,t,n,r,i,o){const s=r[i];try{if(s)await t[s];else{const e=await xe(n),r=e.find((e=>e.measurementId===i));r&&await t[r.appId]}}catch(a){Ne.error(a)}e("config",i,o)}async function Me(e,t,n,r,i){try{let o=[];if(i&&i["send_to"]){let e=i["send_to"];Array.isArray(e)||(e=[e]);const r=await xe(n);for(const n of e){const e=r.find((e=>e.measurementId===n)),i=e&&t[e.appId];if(!i){o=[];break}o.push(i)}}0===o.length&&(o=Object.values(t)),await Promise.all(o),e("event",r,i||{})}catch(o){Ne.error(o)}}function Ue(e,t,n,r){async function i(i,o,s){try{"event"===i?await Me(e,t,n,o,s):"config"===i?await je(e,t,n,r,o,s):"consent"===i?e("consent","update",s):e("set",o)}catch(a){Ne.error(a)}}return i}function Fe(e,t,n,r,i){let o=function(...e){window[r].push(arguments)};return window[i]&&"function"===typeof window[i]&&(o=window[i]),window[i]=Ue(o,e,t,n),{gtagCore:o,wrappedGtag:window[i]}}function Be(e){const t=window.document.getElementsByTagName("script");for(const n of Object.values(t))if(n.src&&n.src.includes(Pe)&&n.src.includes(e))return n;return null}
/**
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
 */const $e={["already-exists"]:"A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.",["already-initialized"]:"initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the already-intialized instance.",["already-initialized-settings"]:"Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.",["interop-component-reg-failed"]:"Firebase Analytics Interop Component failed to instantiate: {$reason}",["invalid-analytics-context"]:"Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",["indexeddb-unavailable"]:"IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",["fetch-throttle"]:"The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.",["config-fetch-failed"]:"Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}",["no-api-key"]:'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',["no-app-id"]:'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.'},Ve=new o.LL("analytics","Analytics",$e),He=30,ze=1e3;class qe{constructor(e={},t=ze){this.throttleMetadata=e,this.intervalMillis=t}getThrottleMetadata(e){return this.throttleMetadata[e]}setThrottleMetadata(e,t){this.throttleMetadata[e]=t}deleteThrottleMetadata(e){delete this.throttleMetadata[e]}}const We=new qe;function Je(e){return new Headers({Accept:"application/json","x-goog-api-key":e})}async function Ge(e){var t;const{appId:n,apiKey:r}=e,i={method:"GET",headers:Je(r)},o=Ce.replace("{app-id}",n),s=await fetch(o,i);if(200!==s.status&&304!==s.status){let e="";try{const n=await s.json();(null===(t=n.error)||void 0===t?void 0:t.message)&&(e=n.error.message)}catch(a){}throw Ve.create("config-fetch-failed",{httpStatus:s.status,responseMessage:e})}return s.json()}async function Ke(e,t=We,n){const{appId:r,apiKey:i,measurementId:o}=e.options;if(!r)throw Ve.create("no-app-id");if(!i){if(o)return{measurementId:o,appId:r};throw Ve.create("no-api-key")}const s=t.getThrottleMetadata(r)||{backoffCount:0,throttleEndTimeMillis:Date.now()},a=new Qe;return setTimeout((async()=>{a.abort()}),void 0!==n?n:Ae),Xe({appId:r,apiKey:i,measurementId:o},s,a,t)}async function Xe(e,{throttleEndTimeMillis:t,backoffCount:n},r,i=We){var s;const{appId:a,measurementId:c}=e;try{await Ze(r,t)}catch(l){if(c)return Ne.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${c} provided in the "measurementId" field in the local Firebase config. [${null===l||void 0===l?void 0:l.message}]`),{appId:a,measurementId:c};throw l}try{const t=await Ge(e);return i.deleteThrottleMetadata(a),t}catch(l){const t=l;if(!Ye(t)){if(i.deleteThrottleMetadata(a),c)return Ne.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${c} provided in the "measurementId" field in the local Firebase config. [${null===t||void 0===t?void 0:t.message}]`),{appId:a,measurementId:c};throw l}const u=503===Number(null===(s=null===t||void 0===t?void 0:t.customData)||void 0===s?void 0:s.httpStatus)?(0,o.$s)(n,i.intervalMillis,He):(0,o.$s)(n,i.intervalMillis),d={throttleEndTimeMillis:Date.now()+u,backoffCount:n+1};return i.setThrottleMetadata(a,d),Ne.debug(`Calling attemptFetch again in ${u} millis`),Xe(e,d,r,i)}}function Ze(e,t){return new Promise(((n,r)=>{const i=Math.max(t-Date.now(),0),o=setTimeout(n,i);e.addEventListener((()=>{clearTimeout(o),r(Ve.create("fetch-throttle",{throttleEndTimeMillis:t}))}))}))}function Ye(e){if(!(e instanceof o.ZR)||!e.customData)return!1;const t=Number(e.customData["httpStatus"]);return 429===t||500===t||503===t||504===t}class Qe{constructor(){this.listeners=[]}addEventListener(e){this.listeners.push(e)}abort(){this.listeners.forEach((e=>e()))}}
/**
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
 */let et,tt;async function nt(e,t,n,r,i){if(i&&i.global)e("event",n,r);else{const i=await t,o=Object.assign(Object.assign({},r),{send_to:i});e("event",n,o)}}function rt(e){tt=e}function it(e){et=e}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ot(){if(!(0,o.hl)())return Ne.warn(Ve.create("indexeddb-unavailable",{errorInfo:"IndexedDB is not available in this environment."}).message),!1;try{await(0,o.eu)()}catch(e){return Ne.warn(Ve.create("indexeddb-unavailable",{errorInfo:null===e||void 0===e?void 0:e.toString()}).message),!1}return!0}async function st(e,t,n,r,i,o,s){var a;const c=Ke(e);c.then((t=>{n[t.measurementId]=t.appId,e.options.measurementId&&t.measurementId!==e.options.measurementId&&Ne.warn(`The measurement ID in the local Firebase config (${e.options.measurementId}) does not match the measurement ID fetched from the server (${t.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)})).catch((e=>Ne.error(e))),t.push(c);const l=ot().then((e=>e?r.getId():void 0)),[u,d]=await Promise.all([c,l]);Be(o)||De(o,u.measurementId),tt&&(i("consent","default",tt),rt(void 0)),i("js",new Date);const f=null!==(a=null===s||void 0===s?void 0:s.config)&&void 0!==a?a:{};return f[ke]="firebase",f.update=!0,null!=d&&(f[Re]=d),i("config",u.measurementId,f),et&&(i("set",et),it(void 0)),u.measurementId}
/**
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
 */class at{constructor(e){this.app=e}_delete(){return delete ct[this.app.options.appId],Promise.resolve()}}let ct={},lt=[];const ut={};let dt,ft,ht="dataLayer",pt="gtag",mt=!1;function gt(){const e=[];if((0,o.ru)()&&e.push("This is a browser extension environment."),(0,o.zI)()||e.push("Cookies are not available."),e.length>0){const t=e.map(((e,t)=>`(${t+1}) ${e}`)).join(" "),n=Ve.create("invalid-analytics-context",{errorInfo:t});Ne.warn(n.message)}}function vt(e,t,n){gt();const r=e.options.appId;if(!r)throw Ve.create("no-app-id");if(!e.options.apiKey){if(!e.options.measurementId)throw Ve.create("no-api-key");Ne.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${e.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)}if(null!=ct[r])throw Ve.create("already-exists",{id:r});if(!mt){Le(ht);const{wrappedGtag:e,gtagCore:t}=Fe(ct,lt,ut,ht,pt);ft=e,dt=t,mt=!0}ct[r]=st(e,lt,ut,t,dt,ht,n);const i=new at(e);return i}function yt(e=(0,r.Mq)()){e=(0,o.m9)(e);const t=(0,r.qX)(e,Te);return t.isInitialized()?t.getImmediate():bt(e)}function bt(e,t={}){const n=(0,r.qX)(e,Te);if(n.isInitialized()){const e=n.getImmediate();if((0,o.vZ)(t,n.getOptions()))return e;throw Ve.create("already-initialized")}const i=n.initialize({options:t});return i}function wt(e,t,n,r){e=(0,o.m9)(e),nt(ft,ct[e.app.options.appId],t,n,r).catch((e=>Ne.error(e)))}const _t="@firebase/analytics",Et="0.9.0";function It(){function e(e){try{const t=e.getProvider(Te).getImmediate();return{logEvent:(e,n,r)=>wt(t,e,n,r)}}catch(t){throw Ve.create("interop-component-reg-failed",{reason:t})}}(0,r.Xd)(new s.wA(Te,((e,{options:t})=>{const n=e.getProvider("app").getImmediate(),r=e.getProvider("installations-internal").getImmediate();return vt(n,r,t)}),"PUBLIC")),(0,r.Xd)(new s.wA("analytics-internal",e,"PRIVATE")),(0,r.KN)(_t,Et),(0,r.KN)(_t,Et,"esm2017")}It()},7795:function(e,t,n){"use strict";n.d(t,{ZF:function(){return r.ZF}});var r=n(9684),i="firebase",o="9.15.0";
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
(0,r.KN)(i,o,"app")},9125:function(e,t,n){"use strict";n.d(t,{v0:function(){return Sr},JB:function(){return gt},Aj:function(){return wt},oo:function(){return mt},P6:function(){return vt},w7:function(){return _t}});n(7658);var r=n(223),i=n(9684),o=n(5168);function s(e,t){var n={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(null!=e&&"function"===typeof Object.getOwnPropertySymbols){var i=0;for(r=Object.getOwnPropertySymbols(e);i<r.length;i++)t.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(e,r[i])&&(n[r[i]]=e[r[i]])}return n}Object.create;Object.create;var a=n(7142);function c(){return{["dependent-sdk-initialized-before-auth"]:"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const l=c,u=new r.LL("auth","Firebase",c()),d=new o.Yd("@firebase/auth");function f(e,...t){d.logLevel<=o["in"].ERROR&&d.error(`Auth (${i.Jn}): ${e}`,...t)}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function h(e,...t){throw g(e,...t)}function p(e,...t){return g(e,...t)}function m(e,t,n){const i=Object.assign(Object.assign({},l()),{[t]:n}),o=new r.LL("auth","Firebase",i);return o.create(t,{appName:e.name})}function g(e,...t){if("string"!==typeof e){const n=t[0],r=[...t.slice(1)];return r[0]&&(r[0].appName=e.name),e._errorFactory.create(n,...r)}return u.create(e,...t)}function v(e,t,...n){if(!e)throw g(t,...n)}function y(e){const t="INTERNAL ASSERTION FAILED: "+e;throw f(t),new Error(t)}function b(e,t){e||y(t)}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const w=new Map;function _(e){b(e instanceof Function,"Expected a class definition");let t=w.get(e);return t?(b(t instanceof e,"Instance stored in cache mismatched with class"),t):(t=new e,w.set(e,t),t)}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function E(e,t){const n=(0,i.qX)(e,"auth");if(n.isInitialized()){const e=n.getImmediate(),i=n.getOptions();if((0,r.vZ)(i,null!==t&&void 0!==t?t:{}))return e;h(e,"already-initialized")}const o=n.initialize({options:t});return o}function I(e,t){const n=(null===t||void 0===t?void 0:t.persistence)||[],r=(Array.isArray(n)?n:[n]).map(_);(null===t||void 0===t?void 0:t.errorMap)&&e._updateErrorMap(t.errorMap),e._initializeWithPersistence(r,null===t||void 0===t?void 0:t.popupRedirectResolver)}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function S(){var e;return"undefined"!==typeof self&&(null===(e=self.location)||void 0===e?void 0:e.href)||""}function O(){return"http:"===T()||"https:"===T()}function T(){var e;return"undefined"!==typeof self&&(null===(e=self.location)||void 0===e?void 0:e.protocol)||null}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function R(){return!("undefined"!==typeof navigator&&navigator&&"onLine"in navigator&&"boolean"===typeof navigator.onLine&&(O()||(0,r.ru)()||"connection"in navigator))||navigator.onLine}function k(){if("undefined"===typeof navigator)return null;const e=navigator;return e.languages&&e.languages[0]||e.language||null}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class A{constructor(e,t){this.shortDelay=e,this.longDelay=t,b(t>e,"Short delay should be less than long delay!"),this.isMobile=(0,r.uI)()||(0,r.b$)()}get(){return R()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function C(e,t){b(e.emulator,"Emulator should always be set here");const{url:n}=e.emulator;return t?`${n}${t.startsWith("/")?t.slice(1):t}`:n}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class P{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){return this.fetchImpl?this.fetchImpl:"undefined"!==typeof self&&"fetch"in self?self.fetch:void y("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){return this.headersImpl?this.headersImpl:"undefined"!==typeof self&&"Headers"in self?self.Headers:void y("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){return this.responseImpl?this.responseImpl:"undefined"!==typeof self&&"Response"in self?self.Response:void y("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const N={["CREDENTIAL_MISMATCH"]:"custom-token-mismatch",["MISSING_CUSTOM_TOKEN"]:"internal-error",["INVALID_IDENTIFIER"]:"invalid-email",["MISSING_CONTINUE_URI"]:"internal-error",["INVALID_PASSWORD"]:"wrong-password",["MISSING_PASSWORD"]:"internal-error",["EMAIL_EXISTS"]:"email-already-in-use",["PASSWORD_LOGIN_DISABLED"]:"operation-not-allowed",["INVALID_IDP_RESPONSE"]:"invalid-credential",["INVALID_PENDING_TOKEN"]:"invalid-credential",["FEDERATED_USER_ID_ALREADY_LINKED"]:"credential-already-in-use",["MISSING_REQ_TYPE"]:"internal-error",["EMAIL_NOT_FOUND"]:"user-not-found",["RESET_PASSWORD_EXCEED_LIMIT"]:"too-many-requests",["EXPIRED_OOB_CODE"]:"expired-action-code",["INVALID_OOB_CODE"]:"invalid-action-code",["MISSING_OOB_CODE"]:"internal-error",["CREDENTIAL_TOO_OLD_LOGIN_AGAIN"]:"requires-recent-login",["INVALID_ID_TOKEN"]:"invalid-user-token",["TOKEN_EXPIRED"]:"user-token-expired",["USER_NOT_FOUND"]:"user-token-expired",["TOO_MANY_ATTEMPTS_TRY_LATER"]:"too-many-requests",["INVALID_CODE"]:"invalid-verification-code",["INVALID_SESSION_INFO"]:"invalid-verification-id",["INVALID_TEMPORARY_PROOF"]:"invalid-credential",["MISSING_SESSION_INFO"]:"missing-verification-id",["SESSION_EXPIRED"]:"code-expired",["MISSING_ANDROID_PACKAGE_NAME"]:"missing-android-pkg-name",["UNAUTHORIZED_DOMAIN"]:"unauthorized-continue-uri",["INVALID_OAUTH_CLIENT_ID"]:"invalid-oauth-client-id",["ADMIN_ONLY_OPERATION"]:"admin-restricted-operation",["INVALID_MFA_PENDING_CREDENTIAL"]:"invalid-multi-factor-session",["MFA_ENROLLMENT_NOT_FOUND"]:"multi-factor-info-not-found",["MISSING_MFA_ENROLLMENT_ID"]:"missing-multi-factor-info",["MISSING_MFA_PENDING_CREDENTIAL"]:"missing-multi-factor-session",["SECOND_FACTOR_EXISTS"]:"second-factor-already-in-use",["SECOND_FACTOR_LIMIT_EXCEEDED"]:"maximum-second-factor-count-exceeded",["BLOCKING_FUNCTION_ERROR_RESPONSE"]:"internal-error"},x=new A(3e4,6e4);
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function D(e,t){return e.tenantId&&!t.tenantId?Object.assign(Object.assign({},t),{tenantId:e.tenantId}):t}async function L(e,t,n,i,o={}){return j(e,o,(async()=>{let o={},s={};i&&("GET"===t?s=i:o={body:JSON.stringify(i)});const a=(0,r.xO)(Object.assign({key:e.config.apiKey},s)).slice(1),c=await e._getAdditionalHeaders();return c["Content-Type"]="application/json",e.languageCode&&(c["X-Firebase-Locale"]=e.languageCode),P.fetch()(U(e,e.config.apiHost,n,a),Object.assign({method:t,headers:c,referrerPolicy:"no-referrer"},o))}))}async function j(e,t,n){e._canInitEmulator=!1;const i=Object.assign(Object.assign({},N),t);try{const t=new F(e),r=await Promise.race([n(),t.promise]);t.clearNetworkTimeout();const o=await r.json();if("needConfirmation"in o)throw B(e,"account-exists-with-different-credential",o);if(r.ok&&!("errorMessage"in o))return o;{const t=r.ok?o.errorMessage:o.error.message,[n,s]=t.split(" : ");if("FEDERATED_USER_ID_ALREADY_LINKED"===n)throw B(e,"credential-already-in-use",o);if("EMAIL_EXISTS"===n)throw B(e,"email-already-in-use",o);if("USER_DISABLED"===n)throw B(e,"user-disabled",o);const a=i[n]||n.toLowerCase().replace(/[_\s]+/g,"-");if(s)throw m(e,a,s);h(e,a)}}catch(o){if(o instanceof r.ZR)throw o;h(e,"network-request-failed")}}async function M(e,t,n,r,i={}){const o=await L(e,t,n,r,i);return"mfaPendingCredential"in o&&h(e,"multi-factor-auth-required",{_serverResponse:o}),o}function U(e,t,n,r){const i=`${t}${n}?${r}`;return e.config.emulator?C(e.config,i):`${e.config.apiScheme}://${i}`}class F{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise(((e,t)=>{this.timer=setTimeout((()=>t(p(this.auth,"network-request-failed"))),x.get())}))}clearNetworkTimeout(){clearTimeout(this.timer)}}function B(e,t,n){const r={appName:e.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const i=p(e,t,r);return i.customData._tokenResponse=n,i}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $(e,t){return L(e,"POST","/v1/accounts:delete",t)}async function V(e,t){return L(e,"POST","/v1/accounts:lookup",t)}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function H(e){if(e)try{const t=new Date(Number(e));if(!isNaN(t.getTime()))return t.toUTCString()}catch(t){}}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function z(e,t=!1){const n=(0,r.m9)(e),i=await n.getIdToken(t),o=W(i);v(o&&o.exp&&o.auth_time&&o.iat,n.auth,"internal-error");const s="object"===typeof o.firebase?o.firebase:void 0,a=null===s||void 0===s?void 0:s["sign_in_provider"];return{claims:o,token:i,authTime:H(q(o.auth_time)),issuedAtTime:H(q(o.iat)),expirationTime:H(q(o.exp)),signInProvider:a||null,signInSecondFactor:(null===s||void 0===s?void 0:s["sign_in_second_factor"])||null}}function q(e){return 1e3*Number(e)}function W(e){const[t,n,i]=e.split(".");if(void 0===t||void 0===n||void 0===i)return f("JWT malformed, contained fewer than 3 sections"),null;try{const e=(0,r.tV)(n);return e?JSON.parse(e):(f("Failed to decode base64 JWT payload"),null)}catch(o){return f("Caught error parsing JWT payload as JSON",null===o||void 0===o?void 0:o.toString()),null}}function J(e){const t=W(e);return v(t,"internal-error"),v("undefined"!==typeof t.exp,"internal-error"),v("undefined"!==typeof t.iat,"internal-error"),Number(t.exp)-Number(t.iat)}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function G(e,t,n=!1){if(n)return t;try{return await t}catch(i){throw i instanceof r.ZR&&K(i)&&e.auth.currentUser===e&&await e.auth.signOut(),i}}function K({code:e}){return"auth/user-disabled"===e||"auth/user-token-expired"===e}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class X{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,null!==this.timerId&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const e=this.errorBackoff;return this.errorBackoff=Math.min(2*this.errorBackoff,96e4),e}{this.errorBackoff=3e4;const e=null!==(t=this.user.stsTokenManager.expirationTime)&&void 0!==t?t:0,n=e-Date.now()-3e5;return Math.max(0,n)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout((async()=>{await this.iteration()}),t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){return void("auth/network-request-failed"===(null===e||void 0===e?void 0:e.code)&&this.schedule(!0))}this.schedule()}}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Z{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=H(this.lastLoginAt),this.creationTime=H(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}
/**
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
 */async function Y(e){var t;const n=e.auth,r=await e.getIdToken(),i=await G(e,V(n,{idToken:r}));v(null===i||void 0===i?void 0:i.users.length,n,"internal-error");const o=i.users[0];e._notifyReloadListener(o);const s=(null===(t=o.providerUserInfo)||void 0===t?void 0:t.length)?te(o.providerUserInfo):[],a=ee(e.providerData,s),c=e.isAnonymous,l=!(e.email&&o.passwordHash)&&!(null===a||void 0===a?void 0:a.length),u=!!c&&l,d={uid:o.localId,displayName:o.displayName||null,photoURL:o.photoUrl||null,email:o.email||null,emailVerified:o.emailVerified||!1,phoneNumber:o.phoneNumber||null,tenantId:o.tenantId||null,providerData:a,metadata:new Z(o.createdAt,o.lastLoginAt),isAnonymous:u};Object.assign(e,d)}async function Q(e){const t=(0,r.m9)(e);await Y(t),await t.auth._persistUserIfCurrent(t),t.auth._notifyListenersIfCurrent(t)}function ee(e,t){const n=e.filter((e=>!t.some((t=>t.providerId===e.providerId))));return[...n,...t]}function te(e){return e.map((e=>{var{providerId:t}=e,n=s(e,["providerId"]);return{providerId:t,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}}))}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ne(e,t){const n=await j(e,{},(async()=>{const n=(0,r.xO)({grant_type:"refresh_token",refresh_token:t}).slice(1),{tokenApiHost:i,apiKey:o}=e.config,s=U(e,i,"/v1/token",`key=${o}`),a=await e._getAdditionalHeaders();return a["Content-Type"]="application/x-www-form-urlencoded",P.fetch()(s,{method:"POST",headers:a,body:n})}));return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class re{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){v(e.idToken,"internal-error"),v("undefined"!==typeof e.idToken,"internal-error"),v("undefined"!==typeof e.refreshToken,"internal-error");const t="expiresIn"in e&&"undefined"!==typeof e.expiresIn?Number(e.expiresIn):J(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}async getToken(e,t=!1){return v(!this.accessToken||this.refreshToken,e,"user-token-expired"),t||!this.accessToken||this.isExpired?this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null:this.accessToken}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:n,refreshToken:r,expiresIn:i}=await ne(e,t);this.updateTokensAndExpiration(n,r,Number(i))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+1e3*n}static fromJSON(e,t){const{refreshToken:n,accessToken:r,expirationTime:i}=t,o=new re;return n&&(v("string"===typeof n,"internal-error",{appName:e}),o.refreshToken=n),r&&(v("string"===typeof r,"internal-error",{appName:e}),o.accessToken=r),i&&(v("number"===typeof i,"internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new re,this.toJSON())}_performRefresh(){return y("not implemented")}}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ie(e,t){v("string"===typeof e||"undefined"===typeof e,"internal-error",{appName:t})}class oe{constructor(e){var{uid:t,auth:n,stsTokenManager:r}=e,i=s(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new X(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=n,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new Z(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const t=await G(this,this.stsTokenManager.getToken(this.auth,e));return v(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return z(this,e)}reload(){return Q(this)}_assign(e){this!==e&&(v(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map((e=>Object.assign({},e))),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){return new oe(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}))}_onReload(e){v(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await Y(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){const e=await this.getIdToken();return await G(this,$(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map((e=>Object.assign({},e))),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var n,r,i,o,s,a,c,l;const u=null!==(n=t.displayName)&&void 0!==n?n:void 0,d=null!==(r=t.email)&&void 0!==r?r:void 0,f=null!==(i=t.phoneNumber)&&void 0!==i?i:void 0,h=null!==(o=t.photoURL)&&void 0!==o?o:void 0,p=null!==(s=t.tenantId)&&void 0!==s?s:void 0,m=null!==(a=t._redirectEventId)&&void 0!==a?a:void 0,g=null!==(c=t.createdAt)&&void 0!==c?c:void 0,y=null!==(l=t.lastLoginAt)&&void 0!==l?l:void 0,{uid:b,emailVerified:w,isAnonymous:_,providerData:E,stsTokenManager:I}=t;v(b&&I,e,"internal-error");const S=re.fromJSON(this.name,I);v("string"===typeof b,e,"internal-error"),ie(u,e.name),ie(d,e.name),v("boolean"===typeof w,e,"internal-error"),v("boolean"===typeof _,e,"internal-error"),ie(f,e.name),ie(h,e.name),ie(p,e.name),ie(m,e.name),ie(g,e.name),ie(y,e.name);const O=new oe({uid:b,auth:e,email:d,emailVerified:w,displayName:u,isAnonymous:_,photoURL:h,phoneNumber:f,tenantId:p,stsTokenManager:S,createdAt:g,lastLoginAt:y});return E&&Array.isArray(E)&&(O.providerData=E.map((e=>Object.assign({},e)))),m&&(O._redirectEventId=m),O}static async _fromIdTokenResponse(e,t,n=!1){const r=new re;r.updateFromServerResponse(t);const i=new oe({uid:t.localId,auth:e,stsTokenManager:r,isAnonymous:n});return await Y(i),i}}
/**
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
 */class se{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return void 0===t?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}se.type="NONE";const ae=se;
/**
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
 */function ce(e,t,n){return`firebase:${e}:${t}:${n}`}class le{constructor(e,t,n){this.persistence=e,this.auth=t,this.userKey=n;const{config:r,name:i}=this.auth;this.fullUserKey=ce(this.userKey,r.apiKey,i),this.fullPersistenceKey=ce("persistence",r.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);return e?oe._fromJSON(this.auth,e):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();return await this.removeCurrentUser(),this.persistence=e,t?this.setCurrentUser(t):void 0}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,n="authUser"){if(!t.length)return new le(_(ae),e,n);const r=(await Promise.all(t.map((async e=>{if(await e._isAvailable())return e})))).filter((e=>e));let i=r[0]||_(ae);const o=ce(n,e.config.apiKey,e.name);let s=null;for(const l of t)try{const t=await l._get(o);if(t){const n=oe._fromJSON(e,t);l!==i&&(s=n),i=l;break}}catch(c){}const a=r.filter((e=>e._shouldAllowMigration));return i._shouldAllowMigration&&a.length?(i=a[0],s&&await i._set(o,s.toJSON()),await Promise.all(t.map((async e=>{if(e!==i)try{await e._remove(o)}catch(c){}}))),new le(i,e,n)):new le(i,e,n)}}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ue(e){const t=e.toLowerCase();if(t.includes("opera/")||t.includes("opr/")||t.includes("opios/"))return"Opera";if(pe(t))return"IEMobile";if(t.includes("msie")||t.includes("trident/"))return"IE";if(t.includes("edge/"))return"Edge";if(de(t))return"Firefox";if(t.includes("silk/"))return"Silk";if(ge(t))return"Blackberry";if(ve(t))return"Webos";if(fe(t))return"Safari";if((t.includes("chrome/")||he(t))&&!t.includes("edge/"))return"Chrome";if(me(t))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=e.match(t);if(2===(null===n||void 0===n?void 0:n.length))return n[1]}return"Other"}function de(e=(0,r.z$)()){return/firefox\//i.test(e)}function fe(e=(0,r.z$)()){const t=e.toLowerCase();return t.includes("safari/")&&!t.includes("chrome/")&&!t.includes("crios/")&&!t.includes("android")}function he(e=(0,r.z$)()){return/crios\//i.test(e)}function pe(e=(0,r.z$)()){return/iemobile/i.test(e)}function me(e=(0,r.z$)()){return/android/i.test(e)}function ge(e=(0,r.z$)()){return/blackberry/i.test(e)}function ve(e=(0,r.z$)()){return/webos/i.test(e)}function ye(e=(0,r.z$)()){return/iphone|ipad|ipod/i.test(e)||/macintosh/i.test(e)&&/mobile/i.test(e)}function be(e=(0,r.z$)()){var t;return ye(e)&&!!(null===(t=window.navigator)||void 0===t?void 0:t.standalone)}function we(){return(0,r.w1)()&&10===document.documentMode}function _e(e=(0,r.z$)()){return ye(e)||me(e)||ve(e)||ge(e)||/windows phone/i.test(e)||pe(e)}function Ee(){try{return!(!window||window===window.top)}catch(e){return!1}}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ie(e,t=[]){let n;switch(e){case"Browser":n=ue((0,r.z$)());break;case"Worker":n=`${ue((0,r.z$)())}-${e}`;break;default:n=e}const o=t.length?t.join(","):"FirebaseCore-web";return`${n}/JsCore/${i.Jn}/${o}`}
/**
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
 */class Se{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const n=t=>new Promise(((n,r)=>{try{const r=e(t);n(r)}catch(i){r(i)}}));n.onAbort=t,this.queue.push(n);const r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(const e of t)try{e()}catch(r){}throw this.auth._errorFactory.create("login-blocked",{originalMessage:null===n||void 0===n?void 0:n.message})}}}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Oe{constructor(e,t,n){this.app=e,this.heartbeatServiceProvider=t,this.config=n,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Re(this),this.idTokenSubscription=new Re(this),this.beforeStateQueue=new Se(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=u,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=n.sdkClientVersion}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=_(t)),this._initializationPromise=this.queue((async()=>{var n,r;if(!this._deleted&&(this.persistenceManager=await le.create(this,e),!this._deleted)){if(null===(n=this._popupRedirectResolver)||void 0===n?void 0:n._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch(i){}await this.initializeCurrentUser(t),this.lastNotifiedUid=(null===(r=this.currentUser)||void 0===r?void 0:r.uid)||null,this._deleted||(this._isInitialized=!0)}})),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();return this.currentUser||e?this.currentUser&&e&&this.currentUser.uid===e.uid?(this._currentUser._assign(e),void await this.currentUser.getIdToken()):void await this._updateCurrentUser(e,!0):void 0}async initializeCurrentUser(e){var t;const n=await this.assertedPersistence.getCurrentUser();let r=n,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const n=null===(t=this.redirectUser)||void 0===t?void 0:t._redirectEventId,o=null===r||void 0===r?void 0:r._redirectEventId,s=await this.tryRedirectSignIn(e);n&&n!==o||!(null===s||void 0===s?void 0:s.user)||(r=s.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=n,this._popupRedirectResolver._overrideRedirectResult(this,(()=>Promise.reject(o)))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return v(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch(n){await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Y(e)}catch(t){if("auth/network-request-failed"!==(null===t||void 0===t?void 0:t.code))return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=k()}async _delete(){this._deleted=!0}async updateCurrentUser(e){const t=e?(0,r.m9)(e):null;return t&&v(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&v(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue((async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()}))}async signOut(){return await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0)}setPersistence(e){return this.queue((async()=>{await this.assertedPersistence.setPersistence(_(e))}))}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new r.LL("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:null===(e=this._currentUser)||void 0===e?void 0:e.toJSON()}}async _setRedirectUser(e,t){const n=await this.getOrInitRedirectPersistenceManager(t);return null===e?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&_(e)||this._popupRedirectResolver;v(t,this,"argument-error"),this.redirectPersistenceManager=await le.create(this,[_(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,n;return this._isInitialized&&await this.queue((async()=>{})),(null===(t=this._currentUser)||void 0===t?void 0:t._redirectEventId)===e?this._currentUser:(null===(n=this.redirectUser)||void 0===n?void 0:n._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue((async()=>this.directlySetCurrentUser(e)))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const n=null!==(t=null===(e=this.currentUser)||void 0===e?void 0:e.uid)&&void 0!==t?t:null;this.lastNotifiedUid!==n&&(this.lastNotifiedUid=n,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,r){if(this._deleted)return()=>{};const i="function"===typeof t?t:t.next.bind(t),o=this._isInitialized?Promise.resolve():this._initializationPromise;return v(o,this,"internal-error"),o.then((()=>i(this.currentUser))),"function"===typeof t?e.addObserver(t,n,r):e.addObserver(t)}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return v(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){e&&!this.frameworks.includes(e)&&(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Ie(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={["X-Client-Version"]:this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const n=await(null===(e=this.heartbeatServiceProvider.getImmediate({optional:!0}))||void 0===e?void 0:e.getHeartbeatsHeader());return n&&(t["X-Firebase-Client"]=n),t}}function Te(e){return(0,r.m9)(e)}class Re{constructor(e){this.auth=e,this.observer=null,this.addObserver=(0,r.ne)((e=>this.observer=e))}get next(){return v(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}function ke(e,t,n){const r=Te(e);v(r._canInitEmulator,r,"emulator-config-failed"),v(/^https?:\/\//.test(t),r,"invalid-emulator-scheme");const i=!!(null===n||void 0===n?void 0:n.disableWarnings),o=Ae(t),{host:s,port:a}=Ce(t),c=null===a?"":`:${a}`;r.config.emulator={url:`${o}//${s}${c}/`},r.settings.appVerificationDisabledForTesting=!0,r.emulatorConfig=Object.freeze({host:s,port:a,protocol:o.replace(":",""),options:Object.freeze({disableWarnings:i})}),i||Ne()}function Ae(e){const t=e.indexOf(":");return t<0?"":e.substr(0,t+1)}function Ce(e){const t=Ae(e),n=/(\/\/)?([^?#/]+)/.exec(e.substr(t.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){const e=i[1];return{host:e,port:Pe(r.substr(e.length+1))}}{const[e,t]=r.split(":");return{host:e,port:Pe(t)}}}function Pe(e){if(!e)return null;const t=Number(e);return isNaN(t)?null:t}function Ne(){function e(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}"undefined"!==typeof console&&"function"===typeof console.info&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),"undefined"!==typeof window&&"undefined"!==typeof document&&("loading"===document.readyState?window.addEventListener("DOMContentLoaded",e):e())}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xe{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return y("not implemented")}_getIdTokenResponse(e){return y("not implemented")}_linkToIdToken(e,t){return y("not implemented")}_getReauthenticationResolver(e){return y("not implemented")}}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function De(e,t){return L(e,"POST","/v1/accounts:update",t)}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
async function Le(e,t){return M(e,"POST","/v1/accounts:signInWithPassword",D(e,t))}async function je(e,t){return L(e,"POST","/v1/accounts:sendOobCode",D(e,t))}async function Me(e,t){return je(e,t)}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
async function Ue(e,t){return M(e,"POST","/v1/accounts:signInWithEmailLink",D(e,t))}async function Fe(e,t){return M(e,"POST","/v1/accounts:signInWithEmailLink",D(e,t))}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Be extends xe{constructor(e,t,n,r=null){super("password",n),this._email=e,this._password=t,this._tenantId=r}static _fromEmailAndPassword(e,t){return new Be(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new Be(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t="string"===typeof e?JSON.parse(e):e;if((null===t||void 0===t?void 0:t.email)&&(null===t||void 0===t?void 0:t.password)){if("password"===t.signInMethod)return this._fromEmailAndPassword(t.email,t.password);if("emailLink"===t.signInMethod)return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":return Le(e,{returnSecureToken:!0,email:this._email,password:this._password});case"emailLink":return Ue(e,{email:this._email,oobCode:this._password});default:h(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":return De(e,{idToken:t,returnSecureToken:!0,email:this._email,password:this._password});case"emailLink":return Fe(e,{idToken:t,email:this._email,oobCode:this._password});default:h(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $e(e,t){return M(e,"POST","/v1/accounts:signInWithIdp",D(e,t))}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ve="http://localhost";class He extends xe{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new He(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):h("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t="string"===typeof e?JSON.parse(e):e,{providerId:n,signInMethod:r}=t,i=s(t,["providerId","signInMethod"]);if(!n||!r)return null;const o=new He(n,r);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const t=this.buildRequest();return $e(e,t)}_linkToIdToken(e,t){const n=this.buildRequest();return n.idToken=t,$e(e,n)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,$e(e,t)}buildRequest(){const e={requestUri:Ve,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t["id_token"]=this.idToken),this.accessToken&&(t["access_token"]=this.accessToken),this.secret&&(t["oauth_token_secret"]=this.secret),t["providerId"]=this.providerId,this.nonce&&!this.pendingToken&&(t["nonce"]=this.nonce),e.postBody=(0,r.xO)(t)}return e}}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ze(e,t){return L(e,"POST","/v1/accounts:sendVerificationCode",D(e,t))}async function qe(e,t){return M(e,"POST","/v1/accounts:signInWithPhoneNumber",D(e,t))}async function We(e,t){const n=await M(e,"POST","/v1/accounts:signInWithPhoneNumber",D(e,t));if(n.temporaryProof)throw B(e,"account-exists-with-different-credential",n);return n}const Je={["USER_NOT_FOUND"]:"user-not-found"};async function Ge(e,t){const n=Object.assign(Object.assign({},t),{operation:"REAUTH"});return M(e,"POST","/v1/accounts:signInWithPhoneNumber",D(e,n),Je)}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ke extends xe{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new Ke({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new Ke({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return qe(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return We(e,Object.assign({idToken:t},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return Ge(e,this._makeVerificationRequest())}_makeVerificationRequest(){const{temporaryProof:e,phoneNumber:t,verificationId:n,verificationCode:r}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:n,code:r}}toJSON(){const e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){"string"===typeof e&&(e=JSON.parse(e));const{verificationId:t,verificationCode:n,phoneNumber:r,temporaryProof:i}=e;return n||t||r||i?new Ke({verificationId:t,verificationCode:n,phoneNumber:r,temporaryProof:i}):null}}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xe(e){switch(e){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function Ze(e){const t=(0,r.zd)((0,r.pd)(e))["link"],n=t?(0,r.zd)((0,r.pd)(t))["deep_link_id"]:null,i=(0,r.zd)((0,r.pd)(e))["deep_link_id"],o=i?(0,r.zd)((0,r.pd)(i))["link"]:null;return o||i||n||t||e}class Ye{constructor(e){var t,n,i,o,s,a;const c=(0,r.zd)((0,r.pd)(e)),l=null!==(t=c["apiKey"])&&void 0!==t?t:null,u=null!==(n=c["oobCode"])&&void 0!==n?n:null,d=Xe(null!==(i=c["mode"])&&void 0!==i?i:null);v(l&&u&&d,"argument-error"),this.apiKey=l,this.operation=d,this.code=u,this.continueUrl=null!==(o=c["continueUrl"])&&void 0!==o?o:null,this.languageCode=null!==(s=c["languageCode"])&&void 0!==s?s:null,this.tenantId=null!==(a=c["tenantId"])&&void 0!==a?a:null}static parseLink(e){const t=Ze(e);try{return new Ye(t)}catch(n){return null}}}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
class Qe{constructor(){this.providerId=Qe.PROVIDER_ID}static credential(e,t){return Be._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const n=Ye.parseLink(t);return v(n,"argument-error"),Be._fromEmailAndCode(e,n.code,n.tenantId)}}Qe.PROVIDER_ID="password",Qe.EMAIL_PASSWORD_SIGN_IN_METHOD="password",Qe.EMAIL_LINK_SIGN_IN_METHOD="emailLink";
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
class et{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}
/**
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
 */class tt extends et{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
class nt extends tt{constructor(){super("facebook.com")}static credential(e){return He._fromParams({providerId:nt.PROVIDER_ID,signInMethod:nt.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return nt.credentialFromTaggedObject(e)}static credentialFromError(e){return nt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e))return null;if(!e.oauthAccessToken)return null;try{return nt.credential(e.oauthAccessToken)}catch(t){return null}}}nt.FACEBOOK_SIGN_IN_METHOD="facebook.com",nt.PROVIDER_ID="facebook.com";
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
class rt extends tt{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return He._fromParams({providerId:rt.PROVIDER_ID,signInMethod:rt.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return rt.credentialFromTaggedObject(e)}static credentialFromError(e){return rt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return rt.credential(t,n)}catch(r){return null}}}rt.GOOGLE_SIGN_IN_METHOD="google.com",rt.PROVIDER_ID="google.com";
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
class it extends tt{constructor(){super("github.com")}static credential(e){return He._fromParams({providerId:it.PROVIDER_ID,signInMethod:it.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return it.credentialFromTaggedObject(e)}static credentialFromError(e){return it.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e))return null;if(!e.oauthAccessToken)return null;try{return it.credential(e.oauthAccessToken)}catch(t){return null}}}it.GITHUB_SIGN_IN_METHOD="github.com",it.PROVIDER_ID="github.com";
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
class ot extends tt{constructor(){super("twitter.com")}static credential(e,t){return He._fromParams({providerId:ot.PROVIDER_ID,signInMethod:ot.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return ot.credentialFromTaggedObject(e)}static credentialFromError(e){return ot.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return ot.credential(t,n)}catch(r){return null}}}ot.TWITTER_SIGN_IN_METHOD="twitter.com",ot.PROVIDER_ID="twitter.com";
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
class st{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,r=!1){const i=await oe._fromIdTokenResponse(e,n,r),o=at(n),s=new st({user:i,providerId:o,_tokenResponse:n,operationType:t});return s}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);const r=at(n);return new st({user:e,providerId:r,_tokenResponse:n,operationType:t})}}function at(e){return e.providerId?e.providerId:"phoneNumber"in e?"phone":null}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
class ct extends r.ZR{constructor(e,t,n,r){var i;super(t.code,t.message),this.operationType=n,this.user=r,Object.setPrototypeOf(this,ct.prototype),this.customData={appName:e.name,tenantId:null!==(i=e.tenantId)&&void 0!==i?i:void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,r){return new ct(e,t,n,r)}}function lt(e,t,n,r){const i="reauthenticate"===t?n._getReauthenticationResolver(e):n._getIdTokenResponse(e);return i.catch((n=>{if("auth/multi-factor-auth-required"===n.code)throw ct._fromErrorAndOperation(e,n,t,r);throw n}))}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ut(e,t,n=!1){const r=await G(e,t._linkToIdToken(e.auth,await e.getIdToken()),n);return st._forOperation(e,"link",r)}
/**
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
 */
async function dt(e,t,n=!1){const{auth:r}=e,i="reauthenticate";try{const o=await G(e,lt(r,i,t,e),n);v(o.idToken,r,"internal-error");const s=W(o.idToken);v(s,r,"internal-error");const{sub:a}=s;return v(e.uid===a,r,"user-mismatch"),st._forOperation(e,i,o)}catch(o){throw"auth/user-not-found"===(null===o||void 0===o?void 0:o.code)&&h(r,"user-mismatch"),o}}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ft(e,t,n=!1){const r="signIn",i=await lt(e,r,t),o=await st._fromIdTokenResponse(e,r,i);return n||await e._updateCurrentUser(o.user),o}async function ht(e,t){return ft(Te(e),t)}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
function pt(e,t,n){var r;v((null===(r=n.url)||void 0===r?void 0:r.length)>0,e,"invalid-continue-uri"),v("undefined"===typeof n.dynamicLinkDomain||n.dynamicLinkDomain.length>0,e,"invalid-dynamic-link-domain"),t.continueUrl=n.url,t.dynamicLinkDomain=n.dynamicLinkDomain,t.canHandleCodeInApp=n.handleCodeInApp,n.iOS&&(v(n.iOS.bundleId.length>0,e,"missing-ios-bundle-id"),t.iOSBundleId=n.iOS.bundleId),n.android&&(v(n.android.packageName.length>0,e,"missing-android-pkg-name"),t.androidInstallApp=n.android.installApp,t.androidMinimumVersionCode=n.android.minimumVersion,t.androidPackageName=n.android.packageName)}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
async function mt(e,t,n){const i=(0,r.m9)(e),o={requestType:"EMAIL_SIGNIN",email:t};v(n.handleCodeInApp,i,"argument-error"),n&&pt(i,o,n),await Me(i,o)}function gt(e,t){const n=Ye.parseLink(t);return"EMAIL_SIGNIN"===(null===n||void 0===n?void 0:n.operation)}async function vt(e,t,n){const i=(0,r.m9)(e),o=Qe.credentialWithLink(t,n||S());return v(o._tenantId===(i.tenantId||null),i,"tenant-id-mismatch"),ht(i,o)}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yt(e,t,n,i){return(0,r.m9)(e).onIdTokenChanged(t,n,i)}function bt(e,t,n){return(0,r.m9)(e).beforeAuthStateChanged(t,n)}function wt(e,t,n,i){return(0,r.m9)(e).onAuthStateChanged(t,n,i)}function _t(e){return(0,r.m9)(e).signOut()}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
function Et(e,t){return L(e,"POST","/v2/accounts/mfaEnrollment:start",D(e,t))}function It(e,t){return L(e,"POST","/v2/accounts/mfaEnrollment:finalize",D(e,t))}new WeakMap;const St="__sak";
/**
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
 */class Ot{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(St,"1"),this.storage.removeItem(St),Promise.resolve(!0)):Promise.resolve(!1)}catch(e){return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Tt(){const e=(0,r.z$)();return fe(e)||ye(e)}const Rt=1e3,kt=10;class At extends Ot{constructor(){super((()=>window.localStorage),"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.safariLocalStorageNotSynced=Tt()&&Ee(),this.fallbackToPolling=_e(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const n=this.storage.getItem(t),r=this.localCache[t];n!==r&&e(t,r,n)}}onStorageEvent(e,t=!1){if(!e.key)return void this.forAllChangedKeys(((e,t,n)=>{this.notifyListeners(e,n)}));const n=e.key;if(t?this.detachListener():this.stopPolling(),this.safariLocalStorageNotSynced){const r=this.storage.getItem(n);if(e.newValue!==r)null!==e.newValue?this.storage.setItem(n,e.newValue):this.storage.removeItem(n);else if(this.localCache[n]===e.newValue&&!t)return}const r=()=>{const e=this.storage.getItem(n);(t||this.localCache[n]!==e)&&this.notifyListeners(n,e)},i=this.storage.getItem(n);we()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,kt):r()}notifyListeners(e,t){this.localCache[e]=t;const n=this.listeners[e];if(n)for(const r of Array.from(n))r(t?JSON.parse(t):t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval((()=>{this.forAllChangedKeys(((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)}))}),Rt)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){0===Object.keys(this.listeners).length&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),0===this.listeners[e].size&&delete this.listeners[e]),0===Object.keys(this.listeners).length&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}At.type="LOCAL";const Ct=At;
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pt extends Ot{constructor(){super((()=>window.sessionStorage),"SESSION")}_addListener(e,t){}_removeListener(e,t){}}Pt.type="SESSION";const Nt=Pt;
/**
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
 */function xt(e){return Promise.all(e.map((async e=>{try{const t=await e;return{fulfilled:!0,value:t}}catch(t){return{fulfilled:!1,reason:t}}})))}
/**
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
 */class Dt{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find((t=>t.isListeningto(e)));if(t)return t;const n=new Dt(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:n,eventType:r,data:i}=t.data,o=this.handlersMap[r];if(!(null===o||void 0===o?void 0:o.size))return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:r});const s=Array.from(o).map((async e=>e(t.origin,i))),a=await xt(s);t.ports[0].postMessage({status:"done",eventId:n,eventType:r,response:a})}_subscribe(e,t){0===Object.keys(this.handlersMap).length&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),t&&0!==this.handlersMap[e].size||delete this.handlersMap[e],0===Object.keys(this.handlersMap).length&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
function Lt(e="",t=10){let n="";for(let r=0;r<t;r++)n+=Math.floor(10*Math.random());return e+n}
/**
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
 */Dt.receivers=[];class jt{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){const r="undefined"!==typeof MessageChannel?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let i,o;return new Promise(((s,a)=>{const c=Lt("",20);r.port1.start();const l=setTimeout((()=>{a(new Error("unsupported_event"))}),n);o={messageChannel:r,onMessage(e){const t=e;if(t.data.eventId===c)switch(t.data.status){case"ack":clearTimeout(l),i=setTimeout((()=>{a(new Error("timeout"))}),3e3);break;case"done":clearTimeout(i),s(t.data.response);break;default:clearTimeout(l),clearTimeout(i),a(new Error("invalid_response"));break}}},this.handlers.add(o),r.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:c,data:t},[r.port2])})).finally((()=>{o&&this.removeMessageHandler(o)}))}}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mt(){return window}function Ut(e){Mt().location.href=e}
/**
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
 */function Ft(){return"undefined"!==typeof Mt()["WorkerGlobalScope"]&&"function"===typeof Mt()["importScripts"]}async function Bt(){if(!(null===navigator||void 0===navigator?void 0:navigator.serviceWorker))return null;try{const e=await navigator.serviceWorker.ready;return e.active}catch(e){return null}}function $t(){var e;return(null===(e=null===navigator||void 0===navigator?void 0:navigator.serviceWorker)||void 0===e?void 0:e.controller)||null}function Vt(){return Ft()?self:null}
/**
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
 */const Ht="firebaseLocalStorageDb",zt=1,qt="firebaseLocalStorage",Wt="fbase_key";class Jt{constructor(e){this.request=e}toPromise(){return new Promise(((e,t)=>{this.request.addEventListener("success",(()=>{e(this.request.result)})),this.request.addEventListener("error",(()=>{t(this.request.error)}))}))}}function Gt(e,t){return e.transaction([qt],t?"readwrite":"readonly").objectStore(qt)}function Kt(){const e=indexedDB.deleteDatabase(Ht);return new Jt(e).toPromise()}function Xt(){const e=indexedDB.open(Ht,zt);return new Promise(((t,n)=>{e.addEventListener("error",(()=>{n(e.error)})),e.addEventListener("upgradeneeded",(()=>{const t=e.result;try{t.createObjectStore(qt,{keyPath:Wt})}catch(r){n(r)}})),e.addEventListener("success",(async()=>{const n=e.result;n.objectStoreNames.contains(qt)?t(n):(n.close(),await Kt(),t(await Xt()))}))}))}async function Zt(e,t,n){const r=Gt(e,!0).put({[Wt]:t,value:n});return new Jt(r).toPromise()}async function Yt(e,t){const n=Gt(e,!1).get(t),r=await new Jt(n).toPromise();return void 0===r?null:r.value}function Qt(e,t){const n=Gt(e,!0).delete(t);return new Jt(n).toPromise()}const en=800,tn=3;class nn{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then((()=>{}),(()=>{}))}async _openDb(){return this.db||(this.db=await Xt()),this.db}async _withRetries(e){let t=0;while(1)try{const t=await this._openDb();return await e(t)}catch(n){if(t++>tn)throw n;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Ft()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Dt._getInstance(Vt()),this.receiver._subscribe("keyChanged",(async(e,t)=>{const n=await this._poll();return{keyProcessed:n.includes(t.key)}})),this.receiver._subscribe("ping",(async(e,t)=>["keyChanged"]))}async initializeSender(){var e,t;if(this.activeServiceWorker=await Bt(),!this.activeServiceWorker)return;this.sender=new jt(this.activeServiceWorker);const n=await this.sender._send("ping",{},800);n&&(null===(e=n[0])||void 0===e?void 0:e.fulfilled)&&(null===(t=n[0])||void 0===t?void 0:t.value.includes("keyChanged"))&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(this.sender&&this.activeServiceWorker&&$t()===this.activeServiceWorker)try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch(t){}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Xt();return await Zt(e,St,"1"),await Qt(e,St),!0}catch(e){}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite((async()=>(await this._withRetries((n=>Zt(n,e,t))),this.localCache[e]=t,this.notifyServiceWorker(e))))}async _get(e){const t=await this._withRetries((t=>Yt(t,e)));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite((async()=>(await this._withRetries((t=>Qt(t,e))),delete this.localCache[e],this.notifyServiceWorker(e))))}async _poll(){const e=await this._withRetries((e=>{const t=Gt(e,!1).getAll();return new Jt(t).toPromise()}));if(!e)return[];if(0!==this.pendingWrites)return[];const t=[],n=new Set;for(const{fbase_key:r,value:i}of e)n.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(i)&&(this.notifyListeners(r,i),t.push(r));for(const r of Object.keys(this.localCache))this.localCache[r]&&!n.has(r)&&(this.notifyListeners(r,null),t.push(r));return t}notifyListeners(e,t){this.localCache[e]=t;const n=this.listeners[e];if(n)for(const r of Array.from(n))r(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval((async()=>this._poll()),en)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){0===Object.keys(this.listeners).length&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),0===this.listeners[e].size&&delete this.listeners[e]),0===Object.keys(this.listeners).length&&this.stopPolling()}}nn.type="LOCAL";const rn=nn;
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function on(e,t){return L(e,"POST","/v2/accounts/mfaSignIn:start",D(e,t))}function sn(e,t){return L(e,"POST","/v2/accounts/mfaSignIn:finalize",D(e,t))}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
function an(){var e,t;return null!==(t=null===(e=document.getElementsByTagName("head"))||void 0===e?void 0:e[0])&&void 0!==t?t:document}function cn(e){return new Promise(((t,n)=>{const r=document.createElement("script");r.setAttribute("src",e),r.onload=t,r.onerror=e=>{const t=p("internal-error");t.customData=e,n(t)},r.type="text/javascript",r.charset="UTF-8",an().appendChild(r)}))}function ln(e){return`__${e}${Math.floor(1e6*Math.random())}`}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
ln("rcb"),new A(3e4,6e4);
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
const un="recaptcha";async function dn(e,t,n){var r;const i=await n.verify();try{let o;if(v("string"===typeof i,e,"argument-error"),v(n.type===un,e,"argument-error"),o="string"===typeof t?{phoneNumber:t}:t,"session"in o){const t=o.session;if("phoneNumber"in o){v("enroll"===t.type,e,"internal-error");const n=await Et(e,{idToken:t.credential,phoneEnrollmentInfo:{phoneNumber:o.phoneNumber,recaptchaToken:i}});return n.phoneSessionInfo.sessionInfo}{v("signin"===t.type,e,"internal-error");const n=(null===(r=o.multiFactorHint)||void 0===r?void 0:r.uid)||o.multiFactorUid;v(n,e,"missing-multi-factor-info");const s=await on(e,{mfaPendingCredential:t.credential,mfaEnrollmentId:n,phoneSignInInfo:{recaptchaToken:i}});return s.phoneResponseInfo.sessionInfo}}{const{sessionInfo:t}=await ze(e,{phoneNumber:o.phoneNumber,recaptchaToken:i});return t}}finally{n._reset()}}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
class fn{constructor(e){this.providerId=fn.PROVIDER_ID,this.auth=Te(e)}verifyPhoneNumber(e,t){return dn(this.auth,e,(0,r.m9)(t))}static credential(e,t){return Ke._fromVerification(e,t)}static credentialFromResult(e){const t=e;return fn.credentialFromTaggedObject(t)}static credentialFromError(e){return fn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{phoneNumber:t,temporaryProof:n}=e;return t&&n?Ke._fromTokenResponse(t,n):null}}
/**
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
 */
function hn(e,t){return t?_(t):(v(e._popupRedirectResolver,e,"argument-error"),e._popupRedirectResolver)}
/**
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
 */fn.PROVIDER_ID="phone",fn.PHONE_SIGN_IN_METHOD="phone";class pn extends xe{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return $e(e,this._buildIdpRequest())}_linkToIdToken(e,t){return $e(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return $e(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function mn(e){return ft(e.auth,new pn(e),e.bypassAuthState)}function gn(e){const{auth:t,user:n}=e;return v(n,t,"internal-error"),dt(n,new pn(e),e.bypassAuthState)}async function vn(e){const{auth:t,user:n}=e;return v(n,t,"internal-error"),ut(n,new pn(e),e.bypassAuthState)}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yn{constructor(e,t,n,r,i=!1){this.auth=e,this.resolver=n,this.user=r,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise((async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}}))}async onAuthEvent(e){const{urlResponse:t,sessionId:n,postBody:r,tenantId:i,error:o,type:s}=e;if(o)return void this.reject(o);const a={auth:this.auth,requestUri:t,sessionId:n,tenantId:i||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(s)(a))}catch(c){this.reject(c)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return mn;case"linkViaPopup":case"linkViaRedirect":return vn;case"reauthViaPopup":case"reauthViaRedirect":return gn;default:h(this.auth,"internal-error")}}resolve(e){b(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){b(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bn=new A(2e3,1e4);class wn extends yn{constructor(e,t,n,r,i){super(e,t,r,i),this.provider=n,this.authWindow=null,this.pollId=null,wn.currentPopupAction&&wn.currentPopupAction.cancel(),wn.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return v(e,this.auth,"internal-error"),e}async onExecution(){b(1===this.filter.length,"Popup operations only handle one event");const e=Lt();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch((e=>{this.reject(e)})),this.resolver._isIframeWebStorageSupported(this.auth,(e=>{e||this.reject(p(this.auth,"web-storage-unsupported"))})),this.pollUserCancellation()}get eventId(){var e;return(null===(e=this.authWindow)||void 0===e?void 0:e.associatedEvent)||null}cancel(){this.reject(p(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,wn.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,n;(null===(n=null===(t=this.authWindow)||void 0===t?void 0:t.window)||void 0===n?void 0:n.closed)?this.pollId=window.setTimeout((()=>{this.pollId=null,this.reject(p(this.auth,"popup-closed-by-user"))}),2e3):this.pollId=window.setTimeout(e,bn.get())};e()}}wn.currentPopupAction=null;
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
const _n="pendingRedirect",En=new Map;class In extends yn{constructor(e,t,n=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,n),this.eventId=null}async execute(){let e=En.get(this.auth._key());if(!e){try{const t=await Sn(this.resolver,this.auth),n=t?await super.execute():null;e=()=>Promise.resolve(n)}catch(t){e=()=>Promise.reject(t)}En.set(this.auth._key(),e)}return this.bypassAuthState||En.set(this.auth._key(),(()=>Promise.resolve(null))),e()}async onAuthEvent(e){if("signInViaRedirect"===e.type)return super.onAuthEvent(e);if("unknown"!==e.type){if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}else this.resolve(null)}async onExecution(){}cleanUp(){}}async function Sn(e,t){const n=Rn(t),r=Tn(e);if(!await r._isAvailable())return!1;const i="true"===await r._get(n);return await r._remove(n),i}function On(e,t){En.set(e._key(),t)}function Tn(e){return _(e._redirectPersistence)}function Rn(e){return ce(_n,e.config.apiKey,e.name)}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function kn(e,t,n=!1){const r=Te(e),i=hn(r,t),o=new In(r,i,n),s=await o.execute();return s&&!n&&(delete s.user._redirectEventId,await r._persistUserIfCurrent(s.user),await r._setRedirectUser(null,t)),s}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
const An=6e5;class Cn{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach((n=>{this.isEventForConsumer(e,n)&&(t=!0,this.sendToConsumer(e,n),this.saveEventToCache(e))})),this.hasHandledPotentialRedirect||!xn(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var n;if(e.error&&!Nn(e)){const r=(null===(n=e.error.code)||void 0===n?void 0:n.split("auth/")[1])||"internal-error";t.onError(p(this.auth,r))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const n=null===t.eventId||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&n}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=An&&this.cachedEventUids.clear(),this.cachedEventUids.has(Pn(e))}saveEventToCache(e){this.cachedEventUids.add(Pn(e)),this.lastProcessedEventTime=Date.now()}}function Pn(e){return[e.type,e.eventId,e.sessionId,e.tenantId].filter((e=>e)).join("-")}function Nn({type:e,error:t}){return"unknown"===e&&"auth/no-auth-event"===(null===t||void 0===t?void 0:t.code)}function xn(e){switch(e.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Nn(e);default:return!1}}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Dn(e,t={}){return L(e,"GET","/v1/projects",t)}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ln=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,jn=/^https?/;async function Mn(e){if(e.config.emulator)return;const{authorizedDomains:t}=await Dn(e);for(const r of t)try{if(Un(r))return}catch(n){}h(e,"unauthorized-domain")}function Un(e){const t=S(),{protocol:n,hostname:r}=new URL(t);if(e.startsWith("chrome-extension://")){const i=new URL(e);return""===i.hostname&&""===r?"chrome-extension:"===n&&e.replace("chrome-extension://","")===t.replace("chrome-extension://",""):"chrome-extension:"===n&&i.hostname===r}if(!jn.test(n))return!1;if(Ln.test(e))return r===e;const i=e.replace(/\./g,"\\."),o=new RegExp("^(.+\\."+i+"|"+i+")$","i");return o.test(r)}
/**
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
 */const Fn=new A(3e4,6e4);function Bn(){const e=Mt().___jsl;if(null===e||void 0===e?void 0:e.H)for(const t of Object.keys(e.H))if(e.H[t].r=e.H[t].r||[],e.H[t].L=e.H[t].L||[],e.H[t].r=[...e.H[t].L],e.CP)for(let n=0;n<e.CP.length;n++)e.CP[n]=null}function $n(e){return new Promise(((t,n)=>{var r,i,o;function s(){Bn(),gapi.load("gapi.iframes",{callback:()=>{t(gapi.iframes.getContext())},ontimeout:()=>{Bn(),n(p(e,"network-request-failed"))},timeout:Fn.get()})}if(null===(i=null===(r=Mt().gapi)||void 0===r?void 0:r.iframes)||void 0===i?void 0:i.Iframe)t(gapi.iframes.getContext());else{if(!(null===(o=Mt().gapi)||void 0===o?void 0:o.load)){const t=ln("iframefcb");return Mt()[t]=()=>{gapi.load?s():n(p(e,"network-request-failed"))},cn(`https://apis.google.com/js/api.js?onload=${t}`).catch((e=>n(e)))}s()}})).catch((e=>{throw Vn=null,e}))}let Vn=null;function Hn(e){return Vn=Vn||$n(e),Vn}
/**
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
 */const zn=new A(5e3,15e3),qn="__/auth/iframe",Wn="emulator/auth/iframe",Jn={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Gn=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function Kn(e){const t=e.config;v(t.authDomain,e,"auth-domain-config-required");const n=t.emulator?C(t,Wn):`https://${e.config.authDomain}/${qn}`,o={apiKey:t.apiKey,appName:e.name,v:i.Jn},s=Gn.get(e.config.apiHost);s&&(o.eid=s);const a=e._getFrameworks();return a.length&&(o.fw=a.join(",")),`${n}?${(0,r.xO)(o).slice(1)}`}async function Xn(e){const t=await Hn(e),n=Mt().gapi;return v(n,e,"internal-error"),t.open({where:document.body,url:Kn(e),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Jn,dontclear:!0},(t=>new Promise((async(n,r)=>{await t.restyle({setHideOnLeave:!1});const i=p(e,"network-request-failed"),o=Mt().setTimeout((()=>{r(i)}),zn.get());function s(){Mt().clearTimeout(o),n(t)}t.ping(s).then(s,(()=>{r(i)}))}))))}
/**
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
 */const Zn={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Yn=500,Qn=600,er="_blank",tr="http://localhost";class nr{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch(e){}}}function rr(e,t,n,i=Yn,o=Qn){const s=Math.max((window.screen.availHeight-o)/2,0).toString(),a=Math.max((window.screen.availWidth-i)/2,0).toString();let c="";const l=Object.assign(Object.assign({},Zn),{width:i.toString(),height:o.toString(),top:s,left:a}),u=(0,r.z$)().toLowerCase();n&&(c=he(u)?er:n),de(u)&&(t=t||tr,l.scrollbars="yes");const d=Object.entries(l).reduce(((e,[t,n])=>`${e}${t}=${n},`),"");if(be(u)&&"_self"!==c)return ir(t||"",c),new nr(null);const f=window.open(t||"",c,d);v(f,e,"popup-blocked");try{f.focus()}catch(h){}return new nr(f)}function ir(e,t){const n=document.createElement("a");n.href=e,n.target=t;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}
/**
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
 */const or="__/auth/handler",sr="emulator/auth/handler";function ar(e,t,n,o,s,a){v(e.config.authDomain,e,"auth-domain-config-required"),v(e.config.apiKey,e,"invalid-api-key");const c={apiKey:e.config.apiKey,appName:e.name,authType:n,redirectUrl:o,v:i.Jn,eventId:s};if(t instanceof et){t.setDefaultLanguage(e.languageCode),c.providerId=t.providerId||"",(0,r.xb)(t.getCustomParameters())||(c.customParameters=JSON.stringify(t.getCustomParameters()));for(const[e,t]of Object.entries(a||{}))c[e]=t}if(t instanceof tt){const e=t.getScopes().filter((e=>""!==e));e.length>0&&(c.scopes=e.join(","))}e.tenantId&&(c.tid=e.tenantId);const l=c;for(const r of Object.keys(l))void 0===l[r]&&delete l[r];return`${cr(e)}?${(0,r.xO)(l).slice(1)}`}function cr({config:e}){return e.emulator?C(e,sr):`https://${e.authDomain}/${or}`}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lr="webStorageSupport";class ur{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Nt,this._completeRedirectFn=kn,this._overrideRedirectResult=On}async _openPopup(e,t,n,r){var i;b(null===(i=this.eventManagers[e._key()])||void 0===i?void 0:i.manager,"_initialize() not called before _openPopup()");const o=ar(e,t,n,S(),r);return rr(e,o,Lt())}async _openRedirect(e,t,n,r){return await this._originValidation(e),Ut(ar(e,t,n,S(),r)),new Promise((()=>{}))}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:e,promise:n}=this.eventManagers[t];return e?Promise.resolve(e):(b(n,"If manager is not set, promise should be"),n)}const n=this.initAndGetManager(e);return this.eventManagers[t]={promise:n},n.catch((()=>{delete this.eventManagers[t]})),n}async initAndGetManager(e){const t=await Xn(e),n=new Cn(e);return t.register("authEvent",(t=>{v(null===t||void 0===t?void 0:t.authEvent,e,"invalid-auth-event");const r=n.onEvent(t.authEvent);return{status:r?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:n},this.iframes[e._key()]=t,n}_isIframeWebStorageSupported(e,t){const n=this.iframes[e._key()];n.send(lr,{type:lr},(n=>{var r;const i=null===(r=null===n||void 0===n?void 0:n[0])||void 0===r?void 0:r[lr];void 0!==i&&t(!!i),h(e,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=Mn(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return _e()||fe()||ye()}}const dr=ur;class fr{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,n);case"signin":return this._finalizeSignIn(e,t.credential);default:return y("unexpected MultiFactorSessionType")}}}class hr extends fr{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new hr(e)}_finalizeEnroll(e,t,n){return It(e,{idToken:t,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return sn(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class pr{constructor(){}static assertion(e){return hr._fromCredential(e)}}pr.FACTOR_ID="phone";var mr="@firebase/auth",gr="0.21.0";
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
class vr{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),(null===(e=this.auth.currentUser)||void 0===e?void 0:e.uid)||null}async getToken(e){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;const t=await this.auth.currentUser.getIdToken(e);return{accessToken:t}}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged((t=>{e((null===t||void 0===t?void 0:t.stsTokenManager.accessToken)||null)}));this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){v(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yr(e){switch(e){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}function br(e){(0,i.Xd)(new a.wA("auth",((t,{options:n})=>{const r=t.getProvider("app").getImmediate(),i=t.getProvider("heartbeat"),{apiKey:o,authDomain:s}=r.options;return((t,r)=>{v(o&&!o.includes(":"),"invalid-api-key",{appName:t.name}),v(!(null===s||void 0===s?void 0:s.includes(":")),"argument-error",{appName:t.name});const i={apiKey:o,authDomain:s,clientPlatform:e,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Ie(e)},a=new Oe(t,r,i);return I(a,n),a})(r,i)}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((e,t,n)=>{const r=e.getProvider("auth-internal");r.initialize()}))),(0,i.Xd)(new a.wA("auth-internal",(e=>{const t=Te(e.getProvider("auth").getImmediate());return(e=>new vr(e))(t)}),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,i.KN)(mr,gr,yr(e)),(0,i.KN)(mr,gr,"esm2017")}
/**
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
 */const wr=300,_r=(0,r.Pz)("authIdTokenMaxAge")||wr;let Er=null;const Ir=e=>async t=>{const n=t&&await t.getIdTokenResult(),r=n&&((new Date).getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>_r)return;const i=null===n||void 0===n?void 0:n.token;Er!==i&&(Er=i,await fetch(e,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function Sr(e=(0,i.Mq)()){const t=(0,i.qX)(e,"auth");if(t.isInitialized())return t.getImmediate();const n=E(e,{popupRedirectResolver:dr,persistence:[rn,Ct,Nt]}),o=(0,r.Pz)("authTokenSyncURL");if(o){const e=Ir(o);bt(n,e,(()=>e(n.currentUser))),yt(n,(t=>e(t)))}const s=(0,r.q4)("auth");return s&&ke(n,`http://${s}`),n}br("Browser")},3831:function(e,t,n){"use strict";n.d(t,{X3:function(){return _}});n(2801);const r=(e,t)=>t.some((t=>e instanceof t));let i,o;function s(){return i||(i=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function a(){return o||(o=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const c=new WeakMap,l=new WeakMap,u=new WeakMap,d=new WeakMap,f=new WeakMap;function h(e){const t=new Promise(((t,n)=>{const r=()=>{e.removeEventListener("success",i),e.removeEventListener("error",o)},i=()=>{t(b(e.result)),r()},o=()=>{n(e.error),r()};e.addEventListener("success",i),e.addEventListener("error",o)}));return t.then((t=>{t instanceof IDBCursor&&c.set(t,e)})).catch((()=>{})),f.set(t,e),t}function p(e){if(l.has(e))return;const t=new Promise(((t,n)=>{const r=()=>{e.removeEventListener("complete",i),e.removeEventListener("error",o),e.removeEventListener("abort",o)},i=()=>{t(),r()},o=()=>{n(e.error||new DOMException("AbortError","AbortError")),r()};e.addEventListener("complete",i),e.addEventListener("error",o),e.addEventListener("abort",o)}));l.set(e,t)}let m={get(e,t,n){if(e instanceof IDBTransaction){if("done"===t)return l.get(e);if("objectStoreNames"===t)return e.objectStoreNames||u.get(e);if("store"===t)return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return b(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&("done"===t||"store"===t)||t in e}};function g(e){m=e(m)}function v(e){return e!==IDBDatabase.prototype.transaction||"objectStoreNames"in IDBTransaction.prototype?a().includes(e)?function(...t){return e.apply(w(this),t),b(c.get(this))}:function(...t){return b(e.apply(w(this),t))}:function(t,...n){const r=e.call(w(this),t,...n);return u.set(r,t.sort?t.sort():[t]),b(r)}}function y(e){return"function"===typeof e?v(e):(e instanceof IDBTransaction&&p(e),r(e,s())?new Proxy(e,m):e)}function b(e){if(e instanceof IDBRequest)return h(e);if(d.has(e))return d.get(e);const t=y(e);return t!==e&&(d.set(e,t),f.set(t,e)),t}const w=e=>f.get(e);function _(e,t,{blocked:n,upgrade:r,blocking:i,terminated:o}={}){const s=indexedDB.open(e,t),a=b(s);return r&&s.addEventListener("upgradeneeded",(e=>{r(b(s.result),e.oldVersion,e.newVersion,b(s.transaction))})),n&&s.addEventListener("blocked",(()=>n())),a.then((e=>{o&&e.addEventListener("close",(()=>o())),i&&e.addEventListener("versionchange",(()=>i()))})).catch((()=>{})),a}const E=["get","getKey","getAll","getAllKeys","count"],I=["put","add","delete","clear"],S=new Map;function O(e,t){if(!(e instanceof IDBDatabase)||t in e||"string"!==typeof t)return;if(S.get(t))return S.get(t);const n=t.replace(/FromIndex$/,""),r=t!==n,i=I.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!i&&!E.includes(n))return;const o=async function(e,...t){const o=this.transaction(e,i?"readwrite":"readonly");let s=o.store;return r&&(s=s.index(t.shift())),(await Promise.all([s[n](...t),i&&o.done]))[0]};return S.set(t,o),o}g((e=>({...e,get:(t,n,r)=>O(t,n)||e.get(t,n,r),has:(t,n)=>!!O(t,n)||e.has(t,n)})))},2685:function(e,t,n){"use strict";n.d(t,{p7:function(){return dt},PO:function(){return Ae}});n(7658),n(541);
/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
const r="undefined"!==typeof document;function i(e){return"object"===typeof e||"displayName"in e||"props"in e||"__vccOpts"in e}function o(e){return e.__esModule||"Module"===e[Symbol.toStringTag]||e.default&&i(e.default)}const s=Object.assign;function a(e,t){const n={};for(const r in t){const i=t[r];n[r]=l(i)?i.map(e):e(i)}return n}const c=()=>{},l=Array.isArray;function u(e,t){const n={};for(const r in e)n[r]=r in t?t[r]:e[r];return n}const d=/#/g,f=/&/g,h=/\//g,p=/=/g,m=/\?/g,g=/\+/g,v=/%5B/g,y=/%5D/g,b=/%5E/g,w=/%60/g,_=/%7B/g,E=/%7C/g,I=/%7D/g,S=/%20/g;function O(e){return null==e?"":encodeURI(""+e).replace(E,"|").replace(v,"[").replace(y,"]")}function T(e){return O(e).replace(_,"{").replace(I,"}").replace(b,"^")}function R(e){return O(e).replace(g,"%2B").replace(S,"+").replace(d,"%23").replace(f,"%26").replace(w,"`").replace(_,"{").replace(I,"}").replace(b,"^")}function k(e){return R(e).replace(p,"%3D")}function A(e){return O(e).replace(d,"%23").replace(m,"%3F")}function C(e){return A(e).replace(h,"%2F")}function P(e){if(null==e)return null;try{return decodeURIComponent(""+e)}catch(t){}return""+e}const N=/\/$/,x=e=>e.replace(N,"");function D(e,t,n="/"){let r,i={},o="",s="";const a=t.indexOf("#");let c=t.indexOf("?");return c=a>=0&&c>a?-1:c,c>=0&&(r=t.slice(0,c),o=t.slice(c,a>0?a:t.length),i=e(o.slice(1))),a>=0&&(r=r||t.slice(0,a),s=t.slice(a,t.length)),r=V(null!=r?r:t,n),{fullPath:r+o+s,path:r,query:i,hash:P(s)}}function L(e,t){const n=t.query?e(t.query):"";return t.path+(n&&"?")+n+(t.hash||"")}function j(e,t){return t&&e.toLowerCase().startsWith(t.toLowerCase())?e.slice(t.length)||"/":e}function M(e,t,n){const r=t.matched.length-1,i=n.matched.length-1;return r>-1&&r===i&&U(t.matched[r],n.matched[i])&&F(t.params,n.params)&&e(t.query)===e(n.query)&&t.hash===n.hash}function U(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function F(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(var n in e)if(!B(e[n],t[n]))return!1;return!0}function B(e,t){return l(e)?$(e,t):l(t)?$(t,e):e?.valueOf()===t?.valueOf()}function $(e,t){return l(t)?e.length===t.length&&e.every(((e,n)=>e===t[n])):1===e.length&&e[0]===t}function V(e,t){if(e.startsWith("/"))return e;if(!e)return t;const n=t.split("/"),r=e.split("/"),i=r[r.length-1];".."!==i&&"."!==i||r.push("");let o,s,a=n.length-1;for(o=0;o<r.length;o++)if(s=r[o],"."!==s){if(".."!==s)break;a>1&&a--}return n.slice(0,a).join("/")+"/"+r.slice(o).join("/")}const H={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};let z=function(e){return e["pop"]="pop",e["push"]="push",e}({}),q=function(e){return e["back"]="back",e["forward"]="forward",e["unknown"]="",e}({});function W(e){if(!e)if(r){const t=document.querySelector("base");e=t&&t.getAttribute("href")||"/",e=e.replace(/^\w+:\/\/[^\/]+/,"")}else e="/";return"/"!==e[0]&&"#"!==e[0]&&(e="/"+e),x(e)}const J=/^[^#]+#/;function G(e,t){return e.replace(J,"#")+t}function K(e,t){const n=document.documentElement.getBoundingClientRect(),r=e.getBoundingClientRect();return{behavior:t.behavior,left:r.left-n.left-(t.left||0),top:r.top-n.top-(t.top||0)}}const X=()=>({left:window.scrollX,top:window.scrollY});function Z(e){let t;if("el"in e){const n=e.el,r="string"===typeof n&&n.startsWith("#");0;const i="string"===typeof n?r?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!i)return;t=K(i,e)}else t=e;"scrollBehavior"in document.documentElement.style?window.scrollTo(t):window.scrollTo(null!=t.left?t.left:window.scrollX,null!=t.top?t.top:window.scrollY)}function Y(e,t){return(history.state?history.state.position-t:-1)+e}const Q=new Map;function ee(e,t){Q.set(e,t)}function te(e){const t=Q.get(e);return Q.delete(e),t}function ne(e){return"string"===typeof e||e&&"object"===typeof e}function re(e){return"string"===typeof e||"symbol"===typeof e}let ie=function(e){return e[e["MATCHER_NOT_FOUND"]=1]="MATCHER_NOT_FOUND",e[e["NAVIGATION_GUARD_REDIRECT"]=2]="NAVIGATION_GUARD_REDIRECT",e[e["NAVIGATION_ABORTED"]=4]="NAVIGATION_ABORTED",e[e["NAVIGATION_CANCELLED"]=8]="NAVIGATION_CANCELLED",e[e["NAVIGATION_DUPLICATED"]=16]="NAVIGATION_DUPLICATED",e}({});const oe=Symbol("");ie.MATCHER_NOT_FOUND,ie.NAVIGATION_GUARD_REDIRECT,ie.NAVIGATION_ABORTED,ie.NAVIGATION_CANCELLED,ie.NAVIGATION_DUPLICATED;function se(e,t){return s(new Error,{type:e,[oe]:!0},t)}function ae(e,t){return e instanceof Error&&oe in e&&(null==t||!!(e.type&t))}const ce=["params","query","hash"];function le(e){if("string"===typeof e)return e;if(null!=e.path)return e.path;const t={};for(const n of ce)n in e&&(t[n]=e[n]);return JSON.stringify(t,null,2)}function ue(e){const t={};if(""===e||"?"===e)return t;const n=("?"===e[0]?e.slice(1):e).split("&");for(let r=0;r<n.length;++r){const e=n[r].replace(g," "),i=e.indexOf("="),o=P(i<0?e:e.slice(0,i)),s=i<0?null:P(e.slice(i+1));if(o in t){let e=t[o];l(e)||(e=t[o]=[e]),e.push(s)}else t[o]=s}return t}function de(e){let t="";for(let n in e){const r=e[n];n=k(n),null!=r?(l(r)?r.map((e=>e&&R(e))):[r&&R(r)]).forEach((e=>{void 0!==e&&(t+=(t.length?"&":"")+n,null!=e&&(t+="="+e))})):void 0!==r&&(t+=(t.length?"&":"")+n)}return t}function fe(e){const t={};for(const n in e){const r=e[n];void 0!==r&&(t[n]=l(r)?r.map((e=>null==e?null:""+e)):null==r?r:""+r)}return t}const he=Symbol(""),pe=Symbol(""),me=Symbol(""),ge=Symbol(""),ve=Symbol("");function ye(){let e=[];function t(t){return e.push(t),()=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)}}function n(){e=[]}return{add:t,list:()=>e.slice(),reset:n}}function be(e,t,n,r,i,o=(e=>e())){const s=r&&(r.enterCallbacks[i]=r.enterCallbacks[i]||[]);return()=>new Promise(((a,c)=>{const l=e=>{!1===e?c(se(ie.NAVIGATION_ABORTED,{from:n,to:t})):e instanceof Error?c(e):ne(e)?c(se(ie.NAVIGATION_GUARD_REDIRECT,{from:t,to:e})):(s&&r.enterCallbacks[i]===s&&"function"===typeof e&&s.push(e),a())},u=o((()=>e.call(r&&r.instances[i],t,n,l)));let d=Promise.resolve(u);e.length<3&&(d=d.then(l)),d.catch((e=>c(e)))}))}function we(e,t,n,r,s=(e=>e())){const a=[];for(const c of e){0;for(const e in c.components){let l=c.components[e];if("beforeRouteEnter"===t||c.instances[e])if(i(l)){const i=(l.__vccOpts||l)[t];i&&a.push(be(i,n,r,c,e,s))}else{let i=l();0,a.push((()=>i.then((i=>{if(!i)throw new Error(`Couldn't resolve component "${e}" at "${c.path}"`);const a=o(i)?i.default:i;c.mods[e]=i,c.components[e]=a;const l=(a.__vccOpts||a)[t];return l&&be(l,n,r,c,e,s)()}))))}}}return a}function _e(e,t){const n=[],r=[],i=[],o=Math.max(t.matched.length,e.matched.length);for(let s=0;s<o;s++){const o=t.matched[s];o&&(e.matched.find((e=>U(e,o)))?r.push(o):n.push(o));const a=e.matched[s];a&&(t.matched.find((e=>U(e,a)))||i.push(a))}return[n,r,i]}var Ee=n(3396),Ie=n(4870);
/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
let Se=()=>location.protocol+"//"+location.host;function Oe(e,t){const{pathname:n,search:r,hash:i}=t,o=e.indexOf("#");if(o>-1){let t=i.includes(e.slice(o))?e.slice(o).length:1,n=i.slice(t);return"/"!==n[0]&&(n="/"+n),j(n,"")}return j(n,e)+r+i}function Te(e,t,n,r){let i=[],o=[],a=null;const c=({state:o})=>{const s=Oe(e,location),c=n.value,l=t.value;let u=0;if(o){if(n.value=s,t.value=o,a&&a===c)return void(a=null);u=l?o.position-l.position:0}else r(s);i.forEach((e=>{e(n.value,c,{delta:u,type:z.pop,direction:u?u>0?q.forward:q.back:q.unknown})}))};function l(){a=n.value}function u(e){i.push(e);const t=()=>{const t=i.indexOf(e);t>-1&&i.splice(t,1)};return o.push(t),t}function d(){if("hidden"===document.visibilityState){const{history:e}=window;if(!e.state)return;e.replaceState(s({},e.state,{scroll:X()}),"")}}function f(){for(const e of o)e();o=[],window.removeEventListener("popstate",c),window.removeEventListener("pagehide",d),document.removeEventListener("visibilitychange",d)}return window.addEventListener("popstate",c),window.addEventListener("pagehide",d),document.addEventListener("visibilitychange",d),{pauseListeners:l,listen:u,destroy:f}}function Re(e,t,n,r=!1,i=!1){return{back:e,current:t,forward:n,replaced:r,position:window.history.length,scroll:i?X():null}}function ke(e){const{history:t,location:n}=window,r={value:Oe(e,n)},i={value:t.state};function o(r,o,s){const a=e.indexOf("#"),c=a>-1?(n.host&&document.querySelector("base")?e:e.slice(a))+r:Se()+e+r;try{t[s?"replaceState":"pushState"](o,"",c),i.value=o}catch(l){console.error(l),n[s?"replace":"assign"](c)}}function a(e,n){o(e,s({},t.state,Re(i.value.back,e,i.value.forward,!0),n,{position:i.value.position}),!0),r.value=e}function c(e,n){const a=s({},i.value,t.state,{forward:e,scroll:X()});o(a.current,a,!0),o(e,s({},Re(r.value,e,null),{position:a.position+1},n),!1),r.value=e}return i.value||o(r.value,{back:null,current:r.value,forward:null,position:t.length-1,replaced:!0,scroll:null},!0),{location:r,state:i,push:c,replace:a}}function Ae(e){e=W(e);const t=ke(e),n=Te(e,t.state,t.location,t.replace);function r(e,t=!0){t||n.pauseListeners(),history.go(e)}const i=s({location:"",base:e,go:r,createHref:G.bind(null,e)},t,n);return Object.defineProperty(i,"location",{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(i,"state",{enumerable:!0,get:()=>t.state.value}),i}let Ce=function(e){return e[e["Static"]=0]="Static",e[e["Param"]=1]="Param",e[e["Group"]=2]="Group",e}({});var Pe=function(e){return e[e["Static"]=0]="Static",e[e["Param"]=1]="Param",e[e["ParamRegExp"]=2]="ParamRegExp",e[e["ParamRegExpEnd"]=3]="ParamRegExpEnd",e[e["EscapeNext"]=4]="EscapeNext",e}(Pe||{});const Ne={type:Ce.Static,value:""},xe=/[a-zA-Z0-9_]/;function De(e){if(!e)return[[]];if("/"===e)return[[Ne]];if(!e.startsWith("/"))throw new Error(`Invalid path "${e}"`);function t(e){throw new Error(`ERR (${n})/"${l}": ${e}`)}let n=Pe.Static,r=n;const i=[];let o;function s(){o&&i.push(o),o=[]}let a,c=0,l="",u="";function d(){l&&(n===Pe.Static?o.push({type:Ce.Static,value:l}):n===Pe.Param||n===Pe.ParamRegExp||n===Pe.ParamRegExpEnd?(o.length>1&&("*"===a||"+"===a)&&t(`A repeatable param (${l}) must be alone in its segment. eg: '/:ids+.`),o.push({type:Ce.Param,value:l,regexp:u,repeatable:"*"===a||"+"===a,optional:"*"===a||"?"===a})):t("Invalid state to consume buffer"),l="")}function f(){l+=a}while(c<e.length)if(a=e[c++],"\\"!==a||n===Pe.ParamRegExp)switch(n){case Pe.Static:"/"===a?(l&&d(),s()):":"===a?(d(),n=Pe.Param):f();break;case Pe.EscapeNext:f(),n=r;break;case Pe.Param:"("===a?n=Pe.ParamRegExp:xe.test(a)?f():(d(),n=Pe.Static,"*"!==a&&"?"!==a&&"+"!==a&&c--);break;case Pe.ParamRegExp:")"===a?"\\"==u[u.length-1]?u=u.slice(0,-1)+a:n=Pe.ParamRegExpEnd:u+=a;break;case Pe.ParamRegExpEnd:d(),n=Pe.Static,"*"!==a&&"?"!==a&&"+"!==a&&c--,u="";break;default:t("Unknown state");break}else r=n,n=Pe.EscapeNext;return n===Pe.ParamRegExp&&t(`Unfinished custom RegExp for param "${l}"`),d(),s(),i}const Le="[^/]+?",je={sensitive:!1,strict:!1,start:!0,end:!0};var Me=function(e){return e[e["_multiplier"]=10]="_multiplier",e[e["Root"]=90]="Root",e[e["Segment"]=40]="Segment",e[e["SubSegment"]=30]="SubSegment",e[e["Static"]=40]="Static",e[e["Dynamic"]=20]="Dynamic",e[e["BonusCustomRegExp"]=10]="BonusCustomRegExp",e[e["BonusWildcard"]=-50]="BonusWildcard",e[e["BonusRepeatable"]=-20]="BonusRepeatable",e[e["BonusOptional"]=-8]="BonusOptional",e[e["BonusStrict"]=.7000000000000001]="BonusStrict",e[e["BonusCaseSensitive"]=.25]="BonusCaseSensitive",e}(Me||{});const Ue=/[.+*?^${}()[\]/\\]/g;function Fe(e,t){const n=s({},je,t),r=[];let i=n.start?"^":"";const o=[];for(const s of e){const e=s.length?[]:[Me.Root];n.strict&&!s.length&&(i+="/");for(let t=0;t<s.length;t++){const r=s[t];let a=Me.Segment+(n.sensitive?Me.BonusCaseSensitive:0);if(r.type===Ce.Static)t||(i+="/"),i+=r.value.replace(Ue,"\\$&"),a+=Me.Static;else if(r.type===Ce.Param){const{value:e,repeatable:n,optional:c,regexp:l}=r;o.push({name:e,repeatable:n,optional:c});const u=l||Le;u!==Le&&(a+=Me.BonusCustomRegExp);let d=n?`((?:${u})(?:/(?:${u}))*)`:`(${u})`;t||(d=c&&s.length<2?`(?:/${d})`:"/"+d),c&&(d+="?"),i+=d,a+=Me.Dynamic,c&&(a+=Me.BonusOptional),n&&(a+=Me.BonusRepeatable),".*"===u&&(a+=Me.BonusWildcard)}e.push(a)}r.push(e)}if(n.strict&&n.end){const e=r.length-1;r[e][r[e].length-1]+=Me.BonusStrict}n.strict||(i+="/?"),n.end?i+="$":n.strict&&!i.endsWith("/")&&(i+="(?:/|$)");const a=new RegExp(i,n.sensitive?"":"i");function c(e){const t=e.match(a),n={};if(!t)return null;for(let r=1;r<t.length;r++){const e=t[r]||"",i=o[r-1];n[i.name]=e&&i.repeatable?e.split("/"):e}return n}function u(t){let n="",r=!1;for(const i of e){r&&n.endsWith("/")||(n+="/"),r=!1;for(const e of i)if(e.type===Ce.Static)n+=e.value;else if(e.type===Ce.Param){const{value:o,repeatable:s,optional:a}=e,c=o in t?t[o]:"";if(l(c)&&!s)throw new Error(`Provided param "${o}" is an array but it is not repeatable (* or + modifiers)`);const u=l(c)?c.join("/"):c;if(!u){if(!a)throw new Error(`Missing required param "${o}"`);i.length<2&&(n.endsWith("/")?n=n.slice(0,-1):r=!0)}n+=u}}return n||"/"}return{re:a,score:r,keys:o,parse:c,stringify:u}}function Be(e,t){let n=0;while(n<e.length&&n<t.length){const r=t[n]-e[n];if(r)return r;n++}return e.length<t.length?1===e.length&&e[0]===Me.Static+Me.Segment?-1:1:e.length>t.length?1===t.length&&t[0]===Me.Static+Me.Segment?1:-1:0}function $e(e,t){let n=0;const r=e.score,i=t.score;while(n<r.length&&n<i.length){const e=Be(r[n],i[n]);if(e)return e;n++}if(1===Math.abs(i.length-r.length)){if(Ve(r))return 1;if(Ve(i))return-1}return i.length-r.length}function Ve(e){const t=e[e.length-1];return e.length>0&&t[t.length-1]<0}const He={strict:!1,end:!0,sensitive:!1};function ze(e,t,n){const r=Fe(De(e.path),n);const i=s(r,{record:e,parent:t,children:[],alias:[]});return t&&!i.record.aliasOf===!t.record.aliasOf&&t.children.push(i),i}function qe(e,t){const n=[],r=new Map;function i(e){return r.get(e)}function o(e,n,r){const i=!r,l=Je(e);l.aliasOf=r&&r.record;const f=u(t,e),h=[l];if("alias"in e){const t="string"===typeof e.alias?[e.alias]:e.alias;for(const e of t)h.push(Je(s({},l,{components:r?r.record.components:l.components,path:e,aliasOf:r?r.record:l})))}let p,m;for(const t of h){const{path:s}=t;if(n&&"/"!==s[0]){const e=n.record.path,r="/"===e[e.length-1]?"":"/";t.path=n.record.path+(s&&r+s)}if(p=ze(t,n,f),r?r.alias.push(p):(m=m||p,m!==p&&m.alias.push(p),i&&e.name&&!Ke(p)&&a(e.name)),Qe(p)&&d(p),l.children){const e=l.children;for(let t=0;t<e.length;t++)o(e[t],p,r&&r.children[t])}r=r||p}return m?()=>{a(m)}:c}function a(e){if(re(e)){const t=r.get(e);t&&(r.delete(e),n.splice(n.indexOf(t),1),t.children.forEach(a),t.alias.forEach(a))}else{const t=n.indexOf(e);t>-1&&(n.splice(t,1),e.record.name&&r.delete(e.record.name),e.children.forEach(a),e.alias.forEach(a))}}function l(){return n}function d(e){const t=Ze(e,n);n.splice(t,0,e),e.record.name&&!Ke(e)&&r.set(e.record.name,e)}function f(e,t){let i,o,a,c={};if("name"in e&&e.name){if(i=r.get(e.name),!i)throw se(ie.MATCHER_NOT_FOUND,{location:e});0,a=i.record.name,c=s(We(t.params,i.keys.filter((e=>!e.optional)).concat(i.parent?i.parent.keys.filter((e=>e.optional)):[]).map((e=>e.name))),e.params&&We(e.params,i.keys.map((e=>e.name)))),o=i.stringify(c)}else if(null!=e.path)o=e.path,i=n.find((e=>e.re.test(o))),i&&(c=i.parse(o),a=i.record.name);else{if(i=t.name?r.get(t.name):n.find((e=>e.re.test(t.path))),!i)throw se(ie.MATCHER_NOT_FOUND,{location:e,currentLocation:t});a=i.record.name,c=s({},t.params,e.params),o=i.stringify(c)}const l=[];let u=i;while(u)l.unshift(u.record),u=u.parent;return{name:a,path:o,params:c,matched:l,meta:Xe(l)}}function h(){n.length=0,r.clear()}return t=u(He,t),e.forEach((e=>o(e))),{addRoute:o,resolve:f,removeRoute:a,clearRoutes:h,getRoutes:l,getRecordMatcher:i}}function We(e,t){const n={};for(const r of t)r in e&&(n[r]=e[r]);return n}function Je(e){const t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:Ge(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,"mods",{value:{}}),t}function Ge(e){const t={},n=e.props||!1;if("component"in e)t.default=n;else for(const r in e.components)t[r]="object"===typeof n?n[r]:n;return t}function Ke(e){while(e){if(e.record.aliasOf)return!0;e=e.parent}return!1}function Xe(e){return e.reduce(((e,t)=>s(e,t.meta)),{})}function Ze(e,t){let n=0,r=t.length;while(n!==r){const i=n+r>>1;$e(e,t[i])<0?r=i:n=i+1}const i=Ye(e);return i&&(r=t.lastIndexOf(i,r-1)),r}function Ye(e){let t=e;while(t=t.parent)if(Qe(t)&&0===$e(e,t))return t}function Qe({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function et(e){const t=(0,Ee.f3)(me),n=(0,Ee.f3)(ge);const r=(0,Ee.Fl)((()=>{const n=(0,Ie.SU)(e.to);return t.resolve(n)})),i=(0,Ee.Fl)((()=>{const{matched:e}=r.value,{length:t}=e,i=e[t-1],o=n.matched;if(!i||!o.length)return-1;const s=o.findIndex(U.bind(null,i));if(s>-1)return s;const a=st(e[t-2]);return t>1&&st(i)===a&&o[o.length-1].path!==a?o.findIndex(U.bind(null,e[t-2])):s})),o=(0,Ee.Fl)((()=>i.value>-1&&ot(n.params,r.value.params))),s=(0,Ee.Fl)((()=>i.value>-1&&i.value===n.matched.length-1&&F(n.params,r.value.params)));function a(n={}){if(it(n)){const n=t[(0,Ie.SU)(e.replace)?"replace":"push"]((0,Ie.SU)(e.to)).catch(c);return e.viewTransition&&"undefined"!==typeof document&&"startViewTransition"in document&&document.startViewTransition((()=>n)),n}return Promise.resolve()}return{route:r,href:(0,Ee.Fl)((()=>r.value.href)),isActive:o,isExactActive:s,navigate:a}}function tt(e){return 1===e.length?e[0]:e}const nt=(0,Ee.aZ)({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:et,setup(e,{slots:t}){const n=(0,Ie.qj)(et(e)),{options:r}=(0,Ee.f3)(me),i=(0,Ee.Fl)((()=>({[at(e.activeClass,r.linkActiveClass,"router-link-active")]:n.isActive,[at(e.exactActiveClass,r.linkExactActiveClass,"router-link-exact-active")]:n.isExactActive})));return()=>{const r=t.default&&tt(t.default(n));return e.custom?r:(0,Ee.h)("a",{"aria-current":n.isExactActive?e.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:i.value},r)}}}),rt=nt;function it(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&(void 0===e.button||0===e.button)){if(e.currentTarget&&e.currentTarget.getAttribute){const t=e.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(t))return}return e.preventDefault&&e.preventDefault(),!0}}function ot(e,t){for(const n in t){const r=t[n],i=e[n];if("string"===typeof r){if(r!==i)return!1}else if(!l(i)||i.length!==r.length||r.some(((e,t)=>e.valueOf()!==i[t].valueOf())))return!1}return!0}function st(e){return e?e.aliasOf?e.aliasOf.path:e.path:""}const at=(e,t,n)=>null!=e?e:null!=t?t:n,ct=(0,Ee.aZ)({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(e,{attrs:t,slots:n}){const r=(0,Ee.f3)(ve),i=(0,Ee.Fl)((()=>e.route||r.value)),o=(0,Ee.f3)(pe,0),a=(0,Ee.Fl)((()=>{let e=(0,Ie.SU)(o);const{matched:t}=i.value;let n;while((n=t[e])&&!n.components)e++;return e})),c=(0,Ee.Fl)((()=>i.value.matched[a.value]));(0,Ee.JJ)(pe,(0,Ee.Fl)((()=>a.value+1))),(0,Ee.JJ)(he,c),(0,Ee.JJ)(ve,i);const l=(0,Ie.iH)();return(0,Ee.YP)((()=>[l.value,c.value,e.name]),(([e,t,n],[r,i,o])=>{t&&(t.instances[n]=e,i&&i!==t&&e&&e===r&&(t.leaveGuards.size||(t.leaveGuards=i.leaveGuards),t.updateGuards.size||(t.updateGuards=i.updateGuards))),!e||!t||i&&U(t,i)&&r||(t.enterCallbacks[n]||[]).forEach((t=>t(e)))}),{flush:"post"}),()=>{const r=i.value,o=e.name,a=c.value,u=a&&a.components[o];if(!u)return lt(n.default,{Component:u,route:r});const d=a.props[o],f=d?!0===d?r.params:"function"===typeof d?d(r):d:null,h=e=>{e.component.isUnmounted&&(a.instances[o]=null)},p=(0,Ee.h)(u,s({},f,t,{onVnodeUnmounted:h,ref:l}));return lt(n.default,{Component:p,route:r})||p}}});function lt(e,t){if(!e)return null;const n=e(t);return 1===n.length?n[0]:n}const ut=ct;function dt(e){const t=qe(e.routes,e),n=e.parseQuery||ue,i=e.stringifyQuery||de,o=e.history;const u=ye(),d=ye(),f=ye(),h=(0,Ie.XI)(H);let p=H;r&&e.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const m=a.bind(null,(e=>""+e)),g=a.bind(null,C),v=a.bind(null,P);function y(e,n){let r,i;return re(e)?(r=t.getRecordMatcher(e),i=n):i=e,t.addRoute(i,r)}function b(e){const n=t.getRecordMatcher(e);n&&t.removeRoute(n)}function w(){return t.getRoutes().map((e=>e.record))}function _(e){return!!t.getRecordMatcher(e)}function E(e,r){if(r=s({},r||h.value),"string"===typeof e){const i=D(n,e,r.path),a=t.resolve({path:i.path},r),c=o.createHref(i.fullPath);return s(i,a,{params:v(a.params),hash:P(i.hash),redirectedFrom:void 0,href:c})}let a;if(null!=e.path)a=s({},e,{path:D(n,e.path,r.path).path});else{const t=s({},e.params);for(const e in t)null==t[e]&&delete t[e];a=s({},e,{params:g(t)}),r.params=g(r.params)}const c=t.resolve(a,r),l=e.hash||"";c.params=m(v(c.params));const u=L(i,s({},e,{hash:T(l),path:c.path})),d=o.createHref(u);return s({fullPath:u,hash:l,query:i===de?fe(e.query):e.query||{}},c,{redirectedFrom:void 0,href:d})}function I(e){return"string"===typeof e?D(n,e,h.value.path):s({},e)}function S(e,t){if(p!==e)return se(ie.NAVIGATION_CANCELLED,{from:t,to:e})}function O(e){return A(e)}function R(e){return O(s(I(e),{replace:!0}))}function k(e,t){const n=e.matched[e.matched.length-1];if(n&&n.redirect){const{redirect:r}=n;let i="function"===typeof r?r(e,t):r;return"string"===typeof i&&(i=i.includes("?")||i.includes("#")?i=I(i):{path:i},i.params={}),s({query:e.query,hash:e.hash,params:null!=i.path?{}:e.params},i)}}function A(e,t){const n=p=E(e),r=h.value,o=e.state,a=e.force,c=!0===e.replace,l=k(n,r);if(l)return A(s(I(l),{state:"object"===typeof l?s({},o,l.state):o,force:a,replace:c}),t||n);const u=n;let d;return u.redirectedFrom=t,!a&&M(i,r,n)&&(d=se(ie.NAVIGATION_DUPLICATED,{to:u,from:r}),Q(r,r,!0,!1)),(d?Promise.resolve(d):j(u,r)).catch((e=>ae(e)?ae(e,ie.NAVIGATION_GUARD_REDIRECT)?e:K(e):J(e,u,r))).then((e=>{if(e){if(ae(e,ie.NAVIGATION_GUARD_REDIRECT))return A(s({replace:c},I(e.to),{state:"object"===typeof e.to?s({},o,e.to.state):o,force:a}),t||u)}else e=F(u,r,!0,c,o);return U(u,r,e),e}))}function N(e,t){const n=S(e,t);return n?Promise.reject(n):Promise.resolve()}function x(e){const t=ce.values().next().value;return t&&"function"===typeof t.runWithContext?t.runWithContext(e):e()}function j(e,t){let n;const[r,i,o]=_e(e,t);n=we(r.reverse(),"beforeRouteLeave",e,t);for(const a of r)a.leaveGuards.forEach((r=>{n.push(be(r,e,t))}));const s=N.bind(null,e,t);return n.push(s),he(n).then((()=>{n=[];for(const r of u.list())n.push(be(r,e,t));return n.push(s),he(n)})).then((()=>{n=we(i,"beforeRouteUpdate",e,t);for(const r of i)r.updateGuards.forEach((r=>{n.push(be(r,e,t))}));return n.push(s),he(n)})).then((()=>{n=[];for(const r of o)if(r.beforeEnter)if(l(r.beforeEnter))for(const i of r.beforeEnter)n.push(be(i,e,t));else n.push(be(r.beforeEnter,e,t));return n.push(s),he(n)})).then((()=>(e.matched.forEach((e=>e.enterCallbacks={})),n=we(o,"beforeRouteEnter",e,t,x),n.push(s),he(n)))).then((()=>{n=[];for(const r of d.list())n.push(be(r,e,t));return n.push(s),he(n)})).catch((e=>ae(e,ie.NAVIGATION_CANCELLED)?e:Promise.reject(e)))}function U(e,t,n){f.list().forEach((r=>x((()=>r(e,t,n)))))}function F(e,t,n,i,a){const c=S(e,t);if(c)return c;const l=t===H,u=r?history.state:{};n&&(i||l?o.replace(e.fullPath,s({scroll:l&&u&&u.scroll},a)):o.push(e.fullPath,a)),h.value=e,Q(e,t,n,l),K()}let B;function $(){B||(B=o.listen(((e,t,n)=>{if(!le.listening)return;const i=E(e),a=k(i,le.currentRoute.value);if(a)return void A(s(a,{replace:!0,force:!0}),i).catch(c);p=i;const l=h.value;r&&ee(Y(l.fullPath,n.delta),X()),j(i,l).catch((e=>ae(e,ie.NAVIGATION_ABORTED|ie.NAVIGATION_CANCELLED)?e:ae(e,ie.NAVIGATION_GUARD_REDIRECT)?(A(s(I(e.to),{force:!0}),i).then((e=>{ae(e,ie.NAVIGATION_ABORTED|ie.NAVIGATION_DUPLICATED)&&!n.delta&&n.type===z.pop&&o.go(-1,!1)})).catch(c),Promise.reject()):(n.delta&&o.go(-n.delta,!1),J(e,i,l)))).then((e=>{e=e||F(i,l,!1),e&&(n.delta&&!ae(e,ie.NAVIGATION_CANCELLED)?o.go(-n.delta,!1):n.type===z.pop&&ae(e,ie.NAVIGATION_ABORTED|ie.NAVIGATION_DUPLICATED)&&o.go(-1,!1)),U(i,l,e)})).catch(c)})))}let V,q=ye(),W=ye();function J(e,t,n){K(e);const r=W.list();return r.length?r.forEach((r=>r(e,t,n))):console.error(e),Promise.reject(e)}function G(){return V&&h.value!==H?Promise.resolve():new Promise(((e,t)=>{q.add([e,t])}))}function K(e){return V||(V=!e,$(),q.list().forEach((([t,n])=>e?n(e):t())),q.reset()),e}function Q(t,n,i,o){const{scrollBehavior:s}=e;if(!r||!s)return Promise.resolve();const a=!i&&te(Y(t.fullPath,0))||(o||!i)&&history.state&&history.state.scroll||null;return(0,Ee.Y3)().then((()=>s(t,n,a))).then((e=>e&&Z(e))).catch((e=>J(e,t,n)))}const ne=e=>o.go(e);let oe;const ce=new Set,le={currentRoute:h,listening:!0,addRoute:y,removeRoute:b,clearRoutes:t.clearRoutes,hasRoute:_,getRoutes:w,resolve:E,options:e,push:O,replace:R,go:ne,back:()=>ne(-1),forward:()=>ne(1),beforeEach:u.add,beforeResolve:d.add,afterEach:f.add,onError:W.add,isReady:G,install(e){e.component("RouterLink",rt),e.component("RouterView",ut),e.config.globalProperties.$router=le,Object.defineProperty(e.config.globalProperties,"$route",{enumerable:!0,get:()=>(0,Ie.SU)(h)}),r&&!oe&&h.value===H&&(oe=!0,O(o.location).catch((e=>{0})));const t={};for(const r in H)Object.defineProperty(t,r,{get:()=>h.value[r],enumerable:!0});e.provide(me,le),e.provide(ge,(0,Ie.Um)(t)),e.provide(ve,h);const n=e.unmount;ce.add(e),e.unmount=function(){ce.delete(e),ce.size<1&&(p=H,B&&B(),B=null,h.value=H,oe=!1,V=!1),n()}}};function he(e){return e.reduce(((e,t)=>e.then((()=>x(t)))),Promise.resolve())}return le}}}]);
//# sourceMappingURL=chunk-vendors.478cc998.js.map