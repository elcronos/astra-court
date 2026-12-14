/*! Three.js MIT licence in ../three-license.txt */
(()=>{var Bm=Object.defineProperty;var zm=(s,t)=>{for(var e in t)Bm(s,e,{get:t[e],enumerable:!0})};var $n={};zm($n,{ACESFilmicToneMapping:()=>Vp,AddEquation:()=>Bi,AddOperation:()=>Op,AdditiveAnimationBlendMode:()=>gd,AdditiveBlending:()=>Oh,AgXToneMapping:()=>Gp,AlphaFormat:()=>hd,AlwaysCompare:()=>sm,AlwaysDepth:()=>Ka,AlwaysStencilFunc:()=>Vh,AmbientLight:()=>Sl,AnimationAction:()=>Ul,AnimationClip:()=>Os,AnimationLoader:()=>xu,AnimationMixer:()=>Uu,AnimationObjectGroup:()=>Lu,AnimationUtils:()=>w1,ArcCurve:()=>Xc,ArrayCamera:()=>Dc,ArrowHelper:()=>td,AttachedBindMode:()=>kh,Audio:()=>Pl,AudioAnalyser:()=>Iu,AudioContext:()=>Wo,AudioListener:()=>Cu,AudioLoader:()=>Au,AxesHelper:()=>ed,BackSide:()=>gn,BasicDepthPacking:()=>Jp,BasicShadowMap:()=>Wm,BatchedMesh:()=>kc,Bone:()=>Cs,BooleanKeyframeTrack:()=>Ci,Box2:()=>Hu,Box3:()=>Ve,Box3Helper:()=>ju,BoxGeometry:()=>ws,BoxHelper:()=>Ku,BufferAttribute:()=>xe,BufferGeometry:()=>ie,BufferGeometryLoader:()=>Rl,ByteType:()=>ad,Cache:()=>yi,Camera:()=>xr,CameraHelper:()=>$u,CanvasTexture:()=>du,CapsuleGeometry:()=>$c,CatmullRomCurve3:()=>qc,CineonToneMapping:()=>kp,CircleGeometry:()=>Is,ClampToEdgeWrapping:()=>On,Clock:()=>Il,Color:()=>zt,ColorKeyframeTrack:()=>ko,ColorManagement:()=>ue,CompressedArrayTexture:()=>hu,CompressedCubeTexture:()=>uu,CompressedTexture:()=>Sr,CompressedTextureLoader:()=>_u,ConeGeometry:()=>Kc,ConstantAlphaFactor:()=>Dp,ConstantColorFactor:()=>Lp,Controls:()=>id,CubeCamera:()=>Lc,CubeReflectionMapping:()=>Ai,CubeRefractionMapping:()=>zi,CubeTexture:()=>Es,CubeTextureLoader:()=>vu,CubeUVReflectionMapping:()=>Cr,CubicBezierCurve:()=>Ro,CubicBezierCurve3:()=>Er,CubicInterpolant:()=>_l,CullFaceBack:()=>Fh,CullFaceFront:()=>gp,CullFaceFrontBack:()=>Gm,CullFaceNone:()=>mp,Curve:()=>Un,CurvePath:()=>Jc,CustomBlending:()=>_p,CustomToneMapping:()=>Hp,CylinderGeometry:()=>Ar,Cylindrical:()=>ku,Data3DTexture:()=>yo,DataArrayTexture:()=>pr,DataTexture:()=>Bn,DataTextureLoader:()=>yu,DataUtils:()=>eg,DecrementStencilOp:()=>s0,DecrementWrapStencilOp:()=>o0,DefaultLoadingManager:()=>bm,DepthFormat:()=>_s,DepthStencilFormat:()=>bs,DepthTexture:()=>So,DetachedBindMode:()=>Xp,DirectionalLight:()=>ks,DirectionalLightHelper:()=>Ju,DiscreteInterpolant:()=>vl,DodecahedronGeometry:()=>jc,DoubleSide:()=>Cn,DstAlphaFactor:()=>Tp,DstColorFactor:()=>Rp,DynamicCopyUsage:()=>M0,DynamicDrawUsage:()=>m0,DynamicReadUsage:()=>_0,EdgesGeometry:()=>Qc,EllipseCurve:()=>wr,EqualCompare:()=>tm,EqualDepth:()=>Qa,EqualStencilFunc:()=>h0,EquirectangularReflectionMapping:()=>ho,EquirectangularRefractionMapping:()=>uo,Euler:()=>Ln,EventDispatcher:()=>zn,ExtrudeGeometry:()=>tl,FileLoader:()=>Zn,Float16BufferAttribute:()=>$h,Float32BufferAttribute:()=>Vt,FloatType:()=>bn,Fog:()=>Fc,FogExp2:()=>Nc,FramebufferTexture:()=>lu,FrontSide:()=>Ei,Frustum:()=>As,GLBufferAttribute:()=>Ou,GLSL1:()=>S0,GLSL3:()=>Hh,GreaterCompare:()=>em,GreaterDepth:()=>ec,GreaterEqualCompare:()=>im,GreaterEqualDepth:()=>tc,GreaterEqualStencilFunc:()=>p0,GreaterStencilFunc:()=>d0,GridHelper:()=>Yu,Group:()=>Rn,HalfFloatType:()=>Rr,HemisphereLight:()=>Tr,HemisphereLightHelper:()=>qu,IcosahedronGeometry:()=>el,ImageBitmapLoader:()=>Eu,ImageLoader:()=>Bs,ImageUtils:()=>Ic,IncrementStencilOp:()=>i0,IncrementWrapStencilOp:()=>r0,InstancedBufferAttribute:()=>Hi,InstancedBufferGeometry:()=>Cl,InstancedInterleavedBuffer:()=>Fu,InstancedMesh:()=>zc,Int16BufferAttribute:()=>Zh,Int32BufferAttribute:()=>Jh,Int8BufferAttribute:()=>Xh,IntType:()=>Nl,InterleavedBuffer:()=>yr,InterleavedBufferAttribute:()=>Ts,Interpolant:()=>Us,InterpolateDiscrete:()=>mo,InterpolateLinear:()=>Rc,InterpolateSmooth:()=>Ya,InvertStencilOp:()=>a0,KeepStencilOp:()=>us,KeyframeTrack:()=>Dn,LOD:()=>Bc,LatheGeometry:()=>Do,Layers:()=>mr,LessCompare:()=>Qp,LessDepth:()=>ja,LessEqualCompare:()=>xd,LessEqualDepth:()=>ys,LessEqualStencilFunc:()=>u0,LessStencilFunc:()=>l0,Light:()=>ci,LightProbe:()=>Al,Line:()=>ai,Line3:()=>Wi,LineBasicMaterial:()=>sn,LineCurve:()=>Io,LineCurve3:()=>Yc,LineDashedMaterial:()=>xl,LineLoop:()=>Gc,LineSegments:()=>kn,LinearFilter:()=>Ne,LinearInterpolant:()=>zo,LinearMipMapLinearFilter:()=>Zm,LinearMipMapNearestFilter:()=>Ym,LinearMipmapLinearFilter:()=>ni,LinearMipmapNearestFilter:()=>to,LinearSRGBColorSpace:()=>Vs,LinearToneMapping:()=>Bp,LinearTransfer:()=>Zo,Loader:()=>hn,LoaderUtils:()=>Go,LoadingManager:()=>Vo,LoopOnce:()=>qp,LoopPingPong:()=>Zp,LoopRepeat:()=>Yp,LuminanceAlphaFormat:()=>fd,LuminanceFormat:()=>dd,MOUSE:()=>Vm,Material:()=>Je,MaterialLoader:()=>Tl,MathUtils:()=>Jn,Matrix2:()=>Vu,Matrix3:()=>ne,Matrix4:()=>Qt,MaxEquation:()=>bp,Mesh:()=>be,MeshBasicMaterial:()=>oi,MeshDepthMaterial:()=>wo,MeshDistanceMaterial:()=>Eo,MeshLambertMaterial:()=>ml,MeshMatcapMaterial:()=>gl,MeshNormalMaterial:()=>pl,MeshPhongMaterial:()=>dl,MeshPhysicalMaterial:()=>ul,MeshStandardMaterial:()=>Yn,MeshToonMaterial:()=>fl,MinEquation:()=>Mp,MirroredRepeatWrapping:()=>po,MixOperation:()=>Fp,MultiplyBlending:()=>zh,MultiplyOperation:()=>qo,NearestFilter:()=>en,NearestMipMapLinearFilter:()=>qm,NearestMipMapNearestFilter:()=>Xm,NearestMipmapLinearFilter:()=>or,NearestMipmapNearestFilter:()=>od,NeutralToneMapping:()=>Wp,NeverCompare:()=>jp,NeverDepth:()=>$a,NeverStencilFunc:()=>c0,NoBlending:()=>Mi,NoColorSpace:()=>xi,NoToneMapping:()=>bi,NormalAnimationBlendMode:()=>Vl,NormalBlending:()=>xs,NotEqualCompare:()=>nm,NotEqualDepth:()=>nc,NotEqualStencilFunc:()=>f0,NumberKeyframeTrack:()=>Ds,Object3D:()=>ge,ObjectLoader:()=>wu,ObjectSpaceNormalMap:()=>Kp,OctahedronGeometry:()=>Bo,OneFactor:()=>wp,OneMinusConstantAlphaFactor:()=>Np,OneMinusConstantColorFactor:()=>Up,OneMinusDstAlphaFactor:()=>Cp,OneMinusDstColorFactor:()=>Ip,OneMinusSrcAlphaFactor:()=>Ja,OneMinusSrcColorFactor:()=>Ap,OrthographicCamera:()=>_r,PCFShadowMap:()=>rd,PCFSoftShadowMap:()=>xp,PMREMGenerator:()=>bo,Path:()=>Rs,PerspectiveCamera:()=>Ue,Plane:()=>ti,PlaneGeometry:()=>Vi,PlaneHelper:()=>Qu,PointLight:()=>bl,PointLightHelper:()=>Xu,Points:()=>Wc,PointsMaterial:()=>Co,PolarGridHelper:()=>Zu,PolyhedronGeometry:()=>Gi,PositionalAudio:()=>Ru,PropertyBinding:()=>Me,PropertyMixer:()=>Ll,QuadraticBezierCurve:()=>Po,QuadraticBezierCurve3:()=>Lo,Quaternion:()=>nn,QuaternionKeyframeTrack:()=>Ns,QuaternionLinearInterpolant:()=>yl,RED_GREEN_RGTC2_Format:()=>Tc,RED_RGTC1_Format:()=>md,REVISION:()=>km,RGBADepthPacking:()=>$p,RGBAFormat:()=>mn,RGBAIntegerFormat:()=>kl,RGBA_ASTC_10x10_Format:()=>Mc,RGBA_ASTC_10x5_Format:()=>_c,RGBA_ASTC_10x6_Format:()=>vc,RGBA_ASTC_10x8_Format:()=>yc,RGBA_ASTC_12x10_Format:()=>bc,RGBA_ASTC_12x12_Format:()=>Sc,RGBA_ASTC_4x4_Format:()=>hc,RGBA_ASTC_5x4_Format:()=>uc,RGBA_ASTC_5x5_Format:()=>dc,RGBA_ASTC_6x5_Format:()=>fc,RGBA_ASTC_6x6_Format:()=>pc,RGBA_ASTC_8x5_Format:()=>mc,RGBA_ASTC_8x6_Format:()=>gc,RGBA_ASTC_8x8_Format:()=>xc,RGBA_BPTC_Format:()=>ro,RGBA_ETC2_EAC_Format:()=>lc,RGBA_PVRTC_2BPPV1_Format:()=>oc,RGBA_PVRTC_4BPPV1_Format:()=>rc,RGBA_S3TC_DXT1_Format:()=>no,RGBA_S3TC_DXT3_Format:()=>io,RGBA_S3TC_DXT5_Format:()=>so,RGBDepthPacking:()=>Qm,RGBFormat:()=>ud,RGBIntegerFormat:()=>Jm,RGB_BPTC_SIGNED_Format:()=>wc,RGB_BPTC_UNSIGNED_Format:()=>Ec,RGB_ETC1_Format:()=>ac,RGB_ETC2_Format:()=>cc,RGB_PVRTC_2BPPV1_Format:()=>sc,RGB_PVRTC_4BPPV1_Format:()=>ic,RGB_S3TC_DXT1_Format:()=>eo,RGDepthPacking:()=>t0,RGFormat:()=>pd,RGIntegerFormat:()=>zl,RawShaderMaterial:()=>hl,Ray:()=>ki,Raycaster:()=>Xo,RectAreaLight:()=>wl,RedFormat:()=>Bl,RedIntegerFormat:()=>Yo,ReinhardToneMapping:()=>zp,RenderTarget:()=>Pc,RepeatWrapping:()=>fo,ReplaceStencilOp:()=>n0,ReverseSubtractEquation:()=>yp,RingGeometry:()=>nl,SIGNED_RED_GREEN_RGTC2_Format:()=>Cc,SIGNED_RED_RGTC1_Format:()=>Ac,SRGBColorSpace:()=>Ye,SRGBTransfer:()=>ye,Scene:()=>vr,ShaderChunk:()=>oe,ShaderLib:()=>qn,ShaderMaterial:()=>xn,ShadowMaterial:()=>ll,Shape:()=>wi,ShapeGeometry:()=>il,ShapePath:()=>nd,ShapeUtils:()=>si,ShortType:()=>cd,Skeleton:()=>br,SkeletonHelper:()=>Wu,SkinnedMesh:()=>Mr,Source:()=>vi,Sphere:()=>Ze,SphereGeometry:()=>Ls,Spherical:()=>zu,SphericalHarmonics3:()=>El,SplineCurve:()=>Uo,SpotLight:()=>Ml,SpotLightHelper:()=>Gu,Sprite:()=>Oc,SpriteMaterial:()=>To,SrcAlphaFactor:()=>Za,SrcAlphaSaturateFactor:()=>Pp,SrcColorFactor:()=>Ep,StaticCopyUsage:()=>y0,StaticDrawUsage:()=>xo,StaticReadUsage:()=>x0,StereoCamera:()=>Tu,StreamCopyUsage:()=>b0,StreamDrawUsage:()=>g0,StreamReadUsage:()=>v0,StringKeyframeTrack:()=>Ri,SubtractEquation:()=>vp,SubtractiveBlending:()=>Bh,TOUCH:()=>Hm,TangentSpaceNormalMap:()=>Xi,TetrahedronGeometry:()=>sl,Texture:()=>ze,TextureLoader:()=>zs,TextureUtils:()=>Uy,TorusGeometry:()=>rl,TorusKnotGeometry:()=>ol,Triangle:()=>ei,TriangleFanDrawMode:()=>jm,TriangleStripDrawMode:()=>Km,TrianglesDrawMode:()=>$m,TubeGeometry:()=>al,UVMapping:()=>Dl,Uint16BufferAttribute:()=>Ss,Uint32BufferAttribute:()=>Mo,Uint8BufferAttribute:()=>qh,Uint8ClampedBufferAttribute:()=>Yh,Uniform:()=>Du,UniformsGroup:()=>Nu,UniformsLib:()=>Ft,UniformsUtils:()=>lm,UnsignedByteType:()=>ri,UnsignedInt248Type:()=>Ms,UnsignedInt5999Type:()=>ld,UnsignedIntType:()=>Ti,UnsignedShort4444Type:()=>Fl,UnsignedShort5551Type:()=>Ol,UnsignedShortType:()=>dr,VSMShadowMap:()=>Qn,Vector2:()=>Et,Vector3:()=>O,Vector4:()=>pe,VectorKeyframeTrack:()=>Fs,VideoTexture:()=>cu,WebGL3DRenderTarget:()=>Wh,WebGLArrayRenderTarget:()=>Gh,WebGLCoordinateSystem:()=>ii,WebGLCubeRenderTarget:()=>Uc,WebGLMultipleRenderTargets:()=>sd,WebGLRenderTarget:()=>Pn,WebGLRenderer:()=>Ao,WebGLUtils:()=>mm,WebGPUCoordinateSystem:()=>_o,WireframeGeometry:()=>cl,WrapAroundEnding:()=>go,ZeroCurvatureEnding:()=>ps,ZeroFactor:()=>Sp,ZeroSlopeEnding:()=>ms,ZeroStencilOp:()=>e0,createCanvasElement:()=>om});var km="170",Vm={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Hm={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},mp=0,Fh=1,gp=2,Gm=3,Wm=0,rd=1,xp=2,Qn=3,Ei=0,gn=1,Cn=2,Mi=0,xs=1,Oh=2,Bh=3,zh=4,_p=5,Bi=100,vp=101,yp=102,Mp=103,bp=104,Sp=200,wp=201,Ep=202,Ap=203,Za=204,Ja=205,Tp=206,Cp=207,Rp=208,Ip=209,Pp=210,Lp=211,Up=212,Dp=213,Np=214,$a=0,Ka=1,ja=2,ys=3,Qa=4,tc=5,ec=6,nc=7,qo=0,Fp=1,Op=2,bi=0,Bp=1,zp=2,kp=3,Vp=4,Hp=5,Gp=6,Wp=7,kh="attached",Xp="detached",Dl=300,Ai=301,zi=302,ho=303,uo=304,Cr=306,fo=1e3,On=1001,po=1002,en=1003,od=1004,Xm=1004,or=1005,qm=1005,Ne=1006,to=1007,Ym=1007,ni=1008,Zm=1008,ri=1009,ad=1010,cd=1011,dr=1012,Nl=1013,Ti=1014,bn=1015,Rr=1016,Fl=1017,Ol=1018,Ms=1020,ld=35902,hd=1021,ud=1022,mn=1023,dd=1024,fd=1025,_s=1026,bs=1027,Bl=1028,Yo=1029,pd=1030,zl=1031,Jm=1032,kl=1033,eo=33776,no=33777,io=33778,so=33779,ic=35840,sc=35841,rc=35842,oc=35843,ac=36196,cc=37492,lc=37496,hc=37808,uc=37809,dc=37810,fc=37811,pc=37812,mc=37813,gc=37814,xc=37815,_c=37816,vc=37817,yc=37818,Mc=37819,bc=37820,Sc=37821,ro=36492,wc=36494,Ec=36495,md=36283,Ac=36284,Tc=36285,Cc=36286,qp=2200,Yp=2201,Zp=2202,mo=2300,Rc=2301,Ya=2302,ps=2400,ms=2401,go=2402,Vl=2500,gd=2501,$m=0,Km=1,jm=2,Jp=3200,$p=3201,Qm=3202,t0=3203,Xi=0,Kp=1,xi="",Ye="srgb",Vs="srgb-linear",Zo="linear",ye="srgb",e0=0,us=7680,n0=7681,i0=7682,s0=7683,r0=34055,o0=34056,a0=5386,c0=512,l0=513,h0=514,u0=515,d0=516,f0=517,p0=518,Vh=519,jp=512,Qp=513,tm=514,xd=515,em=516,nm=517,im=518,sm=519,xo=35044,m0=35048,g0=35040,x0=35045,_0=35049,v0=35041,y0=35046,M0=35050,b0=35042,S0="100",Hh="300 es",ii=2e3,_o=2001,zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dd=1234567,vs=Math.PI/180,fr=180/Math.PI;function In(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[s&255]+an[s>>8&255]+an[s>>16&255]+an[s>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function Le(s,t,e){return Math.max(t,Math.min(e,s))}function _d(s,t){return(s%t+t)%t}function w0(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function E0(s,t,e){return s!==t?(e-s)/(t-s):0}function oo(s,t,e){return(1-e)*s+e*t}function A0(s,t,e,n){return oo(s,t,1-Math.exp(-e*n))}function T0(s,t=1){return t-Math.abs(_d(s,t*2)-t)}function C0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function R0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function I0(s,t){return s+Math.floor(Math.random()*(t-s+1))}function P0(s,t){return s+Math.random()*(t-s)}function L0(s){return s*(.5-Math.random())}function U0(s){s!==void 0&&(Dd=s);let t=Dd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function D0(s){return s*vs}function N0(s){return s*fr}function F0(s){return(s&s-1)===0&&s!==0}function O0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function B0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function z0(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*d,c*u,a*l);break;case"YZY":s.set(c*u,a*h,c*d,a*l);break;case"ZXZ":s.set(c*d,c*u,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function pn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function re(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Jn={DEG2RAD:vs,RAD2DEG:fr,generateUUID:In,clamp:Le,euclideanModulo:_d,mapLinear:w0,inverseLerp:E0,lerp:oo,damp:A0,pingpong:T0,smoothstep:C0,smootherstep:R0,randInt:I0,randFloat:P0,randFloatSpread:L0,seededRandom:U0,degToRad:D0,radToDeg:N0,isPowerOfTwo:F0,ceilPowerOfTwo:O0,floorPowerOfTwo:B0,setQuaternionFromProperEuler:z0,normalize:re,denormalize:pn},Et=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],_=i[1],v=i[4],y=i[7],R=i[2],E=i[5],C=i[8];return r[0]=o*x+a*_+c*R,r[3]=o*g+a*v+c*E,r[6]=o*p+a*y+c*C,r[1]=l*x+h*_+d*R,r[4]=l*g+h*v+d*E,r[7]=l*p+h*y+d*C,r[2]=u*x+f*_+m*R,r[5]=u*g+f*v+m*E,r[8]=u*p+f*y+m*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,m=e*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=u*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Jl.makeScale(t,e)),this}rotate(t){return this.premultiply(Jl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Jl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Jl=new ne;function rm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var k0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function ar(s,t){return new k0[s](t)}function vo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function om(){let s=vo("canvas");return s.style.display="block",s}var Nd={};function Kr(s){s in Nd||(Nd[s]=!0,console.warn(s))}function V0(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function H0(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function G0(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ue={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ye&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ye&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?Zo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Si(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function hr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Fd=[.64,.33,.3,.6,.15,.06],Od=[.2126,.7152,.0722],Bd=[.3127,.329],zd=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kd=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ue.define({[Vs]:{primaries:Fd,whitePoint:Bd,transfer:Zo,toXYZ:zd,fromXYZ:kd,luminanceCoefficients:Od,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:Fd,whitePoint:Bd,transfer:ye,toXYZ:zd,fromXYZ:kd,luminanceCoefficients:Od,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}});var Hs,Ic=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Hs===void 0&&(Hs=vo("canvas")),Hs.width=t.width,Hs.height=t.height;let n=Hs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Hs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},W0=0,vi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=In(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push($l(i[o].image)):r.push($l(i[o]))}else r=$l(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function $l(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ic.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var X0=0,ze=class s extends zn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=On,i=On,r=Ne,o=ni,a=mn,c=ri,l=s.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=In(),this.name="",this.source=new vi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fo:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fo:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Dl;ze.DEFAULT_ANISOTROPY=1;var pe=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,y=(f+1)/2,R=(p+1)/2,E=(h+u)/4,C=(d+x)/4,L=(m+g)/4;return v>y&&v>R?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=E/n,r=C/n):y>R?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=E/i,r=L/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=C/r,i=L/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pc=class extends zn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ne,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ze(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new vi(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends Pc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},pr=class extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Gh=class extends Pn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new pr(null,t,e,n),this.texture.isRenderTargetTexture=!0}},yo=class extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wh=class extends Pn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new yo(null,t,e,n),this.texture.isRenderTargetTexture=!0}},nn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],u=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(d!==x||c!==u||l!==f||h!==m){let g=1-a,p=c*u+l*f+h*m+d*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let R=Math.sqrt(v),E=Math.atan2(R,p*_);g=Math.sin(g*E)/R,a=Math.sin(a*E)/R}let y=a*_;if(c=c*g+u*y,l=l*g+f*y,h=h*g+m*y,d=d*g+x*y,g===1-a){let R=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=R,l*=R,h*=R,d*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*d+c*f-l*u,t[e+1]=c*m+h*u+l*d-a*f,t[e+2]=l*m+h*f+a*u-c*d,t[e+3]=h*m-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(r/2),u=c(n/2),f=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=i+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kl.copy(this).projectOnVector(t),this.sub(Kl)}reflect(t){return this.sub(Kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kl=new O,Vd=new nn,Ve=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),na.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(t.matrixWorld),this.union(na)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zr),ia.subVectors(this.max,zr),Gs.subVectors(t.a,zr),Ws.subVectors(t.b,zr),Xs.subVectors(t.c,zr),Pi.subVectors(Ws,Gs),Li.subVectors(Xs,Ws),ji.subVectors(Gs,Xs);let e=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-ji.z,ji.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,ji.z,0,-ji.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-ji.y,ji.x,0];return!jl(e,Gs,Ws,Xs,ia)||(e=[1,0,0,0,1,0,0,0,1],!jl(e,Gs,Ws,Xs,ia))?!1:(sa.crossVectors(Pi,Li),e=[sa.x,sa.y,sa.z],jl(e,Gs,Ws,Xs,ia))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ui=[new O,new O,new O,new O,new O,new O,new O,new O],Gn=new O,na=new Ve,Gs=new O,Ws=new O,Xs=new O,Pi=new O,Li=new O,ji=new O,zr=new O,ia=new O,sa=new O,Qi=new O;function jl(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Qi.fromArray(s,r);let a=i.x*Math.abs(Qi.x)+i.y*Math.abs(Qi.y)+i.z*Math.abs(Qi.z),c=t.dot(Qi),l=e.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var q0=new Ve,kr=new O,Ql=new O,Ze=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):q0.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(kr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ql.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(Ql)),this.expandByPoint(kr.copy(t.center).sub(Ql))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},di=new O,th=new O,ra=new O,Ui=new O,eh=new O,oa=new O,nh=new O,ki=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){th.copy(t).add(e).multiplyScalar(.5),ra.copy(e).sub(t).normalize(),Ui.copy(this.origin).sub(th);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ra),a=Ui.dot(this.direction),c=-Ui.dot(ra),l=Ui.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*c-a,u=o*a-c,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(th).addScaledVector(ra,u),f}intersectSphere(t,e){di.subVectors(t.center,this.origin);let n=di.dot(this.direction),i=di.dot(di)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,i,r){eh.subVectors(e,t),oa.subVectors(n,t),nh.crossVectors(eh,oa);let o=this.direction.dot(nh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ui.subVectors(this.origin,t);let c=a*this.direction.dot(oa.crossVectors(Ui,oa));if(c<0)return null;let l=a*this.direction.dot(eh.cross(Ui));if(l<0||c+l>o)return null;let h=-a*Ui.dot(nh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class s{constructor(t,e,n,i,r,o,a,c,l,h,d,u,f,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,d,u,f,m,x,g)}set(t,e,n,i,r,o,a,c,l,h,d,u,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/qs.setFromMatrixColumn(t,0).length(),r=1/qs.setFromMatrixColumn(t,1).length(),o=1/qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,m=a*h,x=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+m*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,m=l*h,x=l*d;e[0]=u+x*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,m=l*h,x=l*d;e[0]=u-x*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,f=o*d,m=a*h,x=a*d;e[0]=c*h,e[4]=m*l-f,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-u*d,e[8]=m*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+m,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Y0,t,Z0)}lookAt(t,e,n){let i=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Di.crossVectors(n,An),Di.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Di.crossVectors(n,An)),Di.normalize(),aa.crossVectors(An,Di),i[0]=Di.x,i[4]=aa.x,i[8]=An.x,i[1]=Di.y,i[5]=aa.y,i[9]=An.y,i[2]=Di.z,i[6]=aa.z,i[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],_=n[3],v=n[7],y=n[11],R=n[15],E=i[0],C=i[4],L=i[8],S=i[12],M=i[1],U=i[5],V=i[9],N=i[13],P=i[2],w=i[6],T=i[10],F=i[14],D=i[3],B=i[7],J=i[11],dt=i[15];return r[0]=o*E+a*M+c*P+l*D,r[4]=o*C+a*U+c*w+l*B,r[8]=o*L+a*V+c*T+l*J,r[12]=o*S+a*N+c*F+l*dt,r[1]=h*E+d*M+u*P+f*D,r[5]=h*C+d*U+u*w+f*B,r[9]=h*L+d*V+u*T+f*J,r[13]=h*S+d*N+u*F+f*dt,r[2]=m*E+x*M+g*P+p*D,r[6]=m*C+x*U+g*w+p*B,r[10]=m*L+x*V+g*T+p*J,r[14]=m*S+x*N+g*F+p*dt,r[3]=_*E+v*M+y*P+R*D,r[7]=_*C+v*U+y*w+R*B,r[11]=_*L+v*V+y*T+R*J,r[15]=_*S+v*N+y*F+R*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*d-i*l*d-r*a*u+n*l*u+i*a*f-n*c*f)+x*(+e*c*f-e*l*u+r*o*u-i*o*f+i*l*h-r*c*h)+g*(+e*l*d-e*a*f-r*o*d+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-e*c*d+e*a*u+i*o*d-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],_=d*g*l-x*u*l+x*c*f-a*g*f-d*c*p+a*u*p,v=m*u*l-h*g*l-m*c*f+o*g*f+h*c*p-o*u*p,y=h*x*l-m*d*l+m*a*f-o*x*f-h*a*p+o*d*p,R=m*d*c-h*x*c-m*a*u+o*x*u+h*a*g-o*d*g,E=e*_+n*v+i*y+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return t[0]=_*C,t[1]=(x*u*r-d*g*r-x*i*f+n*g*f+d*i*p-n*u*p)*C,t[2]=(a*g*r-x*c*r+x*i*l-n*g*l-a*i*p+n*c*p)*C,t[3]=(d*c*r-a*u*r-d*i*l+n*u*l+a*i*f-n*c*f)*C,t[4]=v*C,t[5]=(h*g*r-m*u*r+m*i*f-e*g*f-h*i*p+e*u*p)*C,t[6]=(m*c*r-o*g*r-m*i*l+e*g*l+o*i*p-e*c*p)*C,t[7]=(o*u*r-h*c*r+h*i*l-e*u*l-o*i*f+e*c*f)*C,t[8]=y*C,t[9]=(m*d*r-h*x*r-m*n*f+e*x*f+h*n*p-e*d*p)*C,t[10]=(o*x*r-m*a*r+m*n*l-e*x*l-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*f-e*a*f)*C,t[12]=R*C,t[13]=(h*x*i-m*d*i+m*n*u-e*x*u-h*n*g+e*d*g)*C,t[14]=(m*a*i-o*x*i-m*n*c+e*x*c+o*n*g-e*a*g)*C,t[15]=(o*d*i-h*a*i+h*n*c-e*d*c-o*n*u+e*a*u)*C,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,m=r*d,x=o*h,g=o*d,p=a*d,_=c*l,v=c*h,y=c*d,R=n.x,E=n.y,C=n.z;return i[0]=(1-(x+p))*R,i[1]=(f+y)*R,i[2]=(m-v)*R,i[3]=0,i[4]=(f-y)*E,i[5]=(1-(u+p))*E,i[6]=(g+_)*E,i[7]=0,i[8]=(m+v)*C,i[9]=(g-_)*C,i[10]=(1-(u+x))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=qs.set(i[0],i[1],i[2]).length(),o=qs.set(i[4],i[5],i[6]).length(),a=qs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Wn.copy(this);let l=1/r,h=1/o,d=1/a;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=d,Wn.elements[9]*=d,Wn.elements[10]*=d,e.setFromRotationMatrix(Wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=ii){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),f,m;if(a===ii)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===_o)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ii){let c=this.elements,l=1/(e-t),h=1/(n-i),d=1/(o-r),u=(e+t)*l,f=(n+i)*h,m,x;if(a===ii)m=(o+r)*d,x=-2*d;else if(a===_o)m=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},qs=new O,Wn=new Qt,Y0=new O(0,0,0),Z0=new O(1,1,1),Di=new O,aa=new O,An=new O,Hd=new Qt,Gd=new nn,Ln=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gd.setFromEuler(this),this.setFromQuaternion(Gd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},J0=0,Wd=new O,Ys=new nn,fi=new Qt,ca=new O,Vr=new O,$0=new O,K0=new nn,Xd=new O(1,0,0),qd=new O(0,1,0),Yd=new O(0,0,1),Zd={type:"added"},j0={type:"removed"},Zs={type:"childadded",child:null},ih={type:"childremoved",child:null},ge=class s extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new O,e=new Ln,n=new nn,i=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qt},normalMatrix:{value:new ne}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(Xd,t)}rotateY(t){return this.rotateOnAxis(qd,t)}rotateZ(t){return this.rotateOnAxis(Yd,t)}translateOnAxis(t,e){return Wd.copy(t).applyQuaternion(this.quaternion),this.position.add(Wd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xd,t)}translateY(t){return this.translateOnAxis(qd,t)}translateZ(t){return this.translateOnAxis(Yd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ca.copy(t):ca.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Vr,ca,this.up):fi.lookAt(ca,Vr,this.up),this.quaternion.setFromRotationMatrix(fi),i&&(fi.extractRotation(i.matrixWorld),Ys.setFromRotationMatrix(fi),this.quaternion.premultiply(Ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zd),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(j0),ih.child=t,this.dispatchEvent(ih),ih.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zd),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,t,$0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,K0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ge.DEFAULT_UP=new O(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new O,pi=new O,sh=new O,mi=new O,Js=new O,$s=new O,Jd=new O,rh=new O,oh=new O,ah=new O,ch=new pe,lh=new pe,hh=new pe,ei=class s{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Xn.subVectors(t,e),i.cross(Xn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Xn.subVectors(i,e),pi.subVectors(n,e),sh.subVectors(t,e);let o=Xn.dot(Xn),a=Xn.dot(pi),c=Xn.dot(sh),l=pi.dot(pi),h=pi.dot(sh),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,m=(o*h-a*c)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mi.x),c.addScaledVector(o,mi.y),c.addScaledVector(a,mi.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return ch.setScalar(0),lh.setScalar(0),hh.setScalar(0),ch.fromBufferAttribute(t,e),lh.fromBufferAttribute(t,n),hh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ch,r.x),o.addScaledVector(lh,r.y),o.addScaledVector(hh,r.z),o}static isFrontFacing(t,e,n,i){return Xn.subVectors(n,e),pi.subVectors(t,e),Xn.cross(pi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Xn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Js.subVectors(i,n),$s.subVectors(r,n),rh.subVectors(t,n);let c=Js.dot(rh),l=$s.dot(rh);if(c<=0&&l<=0)return e.copy(n);oh.subVectors(t,i);let h=Js.dot(oh),d=$s.dot(oh);if(h>=0&&d<=h)return e.copy(i);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Js,o);ah.subVectors(t,r);let f=Js.dot(ah),m=$s.dot(ah);if(m>=0&&f<=m)return e.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector($s,a);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Jd.subVectors(r,i),a=(d-h)/(d-h+(f-m)),e.copy(i).addScaledVector(Jd,a);let p=1/(g+x+u);return o=x*p,a=u*p,e.copy(n).addScaledVector(Js,o).addScaledVector($s,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},am={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},la={h:0,s:0,l:0};function uh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ue.workingColorSpace){if(t=_d(t,1),e=Le(e,0,1),n=Le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=uh(o,r,t+1/3),this.g=uh(o,r,t),this.b=uh(o,r,t-1/3)}return ue.toWorkingColorSpace(this,i),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=am[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return ue.fromWorkingColorSpace(cn.copy(this),t),Math.round(Le(cn.r*255,0,255))*65536+Math.round(Le(cn.g*255,0,255))*256+Math.round(Le(cn.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(cn.copy(this),e);let n=cn.r,i=cn.g,r=cn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=Ye){ue.fromWorkingColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,i=cn.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(la);let n=oo(Ni.h,la.h,e),i=oo(Ni.s,la.s,e),r=oo(Ni.l,la.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new zt;zt.NAMES=am;var Q0=0,Je=class extends zn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=In(),this.name="",this.blending=xs,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=Ja,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Za&&(n.blendSrc=this.blendSrc),this.blendDst!==Ja&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},oi=class extends Je{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_i=tg();function tg(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function Mn(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Le(s,-65504,65504),_i.floatView[0]=s;let t=_i.uint32View[0],e=t>>23&511;return _i.baseTable[e]+((t&8388607)>>_i.shiftTable[e])}function jr(s){let t=s>>10;return _i.uint32View[0]=_i.mantissaTable[_i.offsetTable[t]+(s&1023)]+_i.exponentTable[t],_i.floatView[0]}var eg={toHalfFloat:Mn,fromHalfFloat:jr},Be=new O,ha=new Et,xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xo,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(t),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array),r=re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xo&&(t.usage=this.usage),t}},Xh=class extends xe{constructor(t,e,n){super(new Int8Array(t),e,n)}},qh=class extends xe{constructor(t,e,n){super(new Uint8Array(t),e,n)}},Yh=class extends xe{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},Zh=class extends xe{constructor(t,e,n){super(new Int16Array(t),e,n)}},Ss=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Jh=class extends xe{constructor(t,e,n){super(new Int32Array(t),e,n)}},Mo=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}},$h=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n),this.isFloat16BufferAttribute=!0}getX(t){let e=jr(this.array[t*this.itemSize]);return this.normalized&&(e=pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=Mn(e),this}getY(t){let e=jr(this.array[t*this.itemSize+1]);return this.normalized&&(e=pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=Mn(e),this}getZ(t){let e=jr(this.array[t*this.itemSize+2]);return this.normalized&&(e=pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=Mn(e),this}getW(t){let e=jr(this.array[t*this.itemSize+3]);return this.normalized&&(e=pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=Mn(e),this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=Mn(e),this.array[t+1]=Mn(n),this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array)),this.array[t+0]=Mn(e),this.array[t+1]=Mn(n),this.array[t+2]=Mn(i),this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array),r=re(r,this.array)),this.array[t+0]=Mn(e),this.array[t+1]=Mn(n),this.array[t+2]=Mn(i),this.array[t+3]=Mn(r),this}},Vt=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},ng=0,Fn=new Qt,dh=new ge,Ks=new O,Tn=new Ve,Hr=new Ve,qe=new O,ie=class s extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rm(t)?Mo:Ss)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return dh.lookAt(t),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ve);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ze);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Hr.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(Tn.min,Hr.min),Tn.expandByPoint(qe),qe.addVectors(Tn.max,Hr.max),Tn.expandByPoint(qe)):(Tn.expandByPoint(Hr.min),Tn.expandByPoint(Hr.max))}Tn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)qe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)qe.fromBufferAttribute(a,l),c&&(Ks.fromBufferAttribute(t,l),qe.add(Ks)),i=Math.max(i,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new O,c[L]=new O;let l=new O,h=new O,d=new O,u=new Et,f=new Et,m=new Et,x=new O,g=new O;function p(L,S,M){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,M),u.fromBufferAttribute(r,L),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,M),h.sub(l),d.sub(l),f.sub(u),m.sub(u);let U=1/(f.x*m.y-m.x*f.y);isFinite(U)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(U),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(U),a[L].add(x),a[S].add(x),a[M].add(x),c[L].add(g),c[S].add(g),c[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let L=0,S=_.length;L<S;++L){let M=_[L],U=M.start,V=M.count;for(let N=U,P=U+V;N<P;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new O,y=new O,R=new O,E=new O;function C(L){R.fromBufferAttribute(i,L),E.copy(R);let S=a[L];v.copy(S),v.sub(R.multiplyScalar(R.dot(S))).normalize(),y.crossVectors(E,S);let U=y.dot(c[L])<0?-1:1;o.setXYZW(L,v.x,v.y,v.z,U)}for(let L=0,S=_.length;L<S;++L){let M=_[L],U=M.start,V=M.count;for(let N=U,P=U+V;N<P;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new O,r=new O,o=new O,a=new O,c=new O,l=new O,h=new O,d=new O;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)u[m++]=l[f++]}return new xe(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$d=new Qt,ts=new ki,ua=new Ze,Kd=new O,da=new O,fa=new O,pa=new O,fh=new O,ma=new O,jd=new O,ga=new O,be=class extends ge{constructor(t=new ie,e=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){ma.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(fh.fromBufferAttribute(d,t),o?ma.addScaledVector(fh,h):ma.addScaledVector(fh.sub(e),h))}e.add(ma)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(ua.containsPoint(ts.origin)===!1&&(ts.intersectSphere(ua,Kd)===null||ts.origin.distanceToSquared(Kd)>(t.far-t.near)**2))&&($d.copy(r).invert(),ts.copy(t.ray).applyMatrix4($d),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,R=v;y<R;y+=3){let E=a.getX(y),C=a.getX(y+1),L=a.getX(y+2);i=xa(this,p,t,n,l,h,d,E,C,L),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);i=xa(this,o,t,n,l,h,d,_,v,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),v=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,R=v;y<R;y+=3){let E=y,C=y+1,L=y+2;i=xa(this,p,t,n,l,h,d,E,C,L),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=g,v=g+1,y=g+2;i=xa(this,o,t,n,l,h,d,_,v,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function ig(s,t,e,n,i,r,o,a){let c;if(t.side===gn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Ei,a),c===null)return null;ga.copy(a),ga.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(ga);return l<e.near||l>e.far?null:{distance:l,point:ga.clone(),object:s}}function xa(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,da),s.getVertexPosition(c,fa),s.getVertexPosition(l,pa);let h=ig(s,t,e,n,da,fa,pa,jd);if(h){let d=new O;ei.getBarycoord(jd,da,fa,pa,d),i&&(h.uv=ei.getInterpolatedAttribute(i,a,c,l,d,new Et)),r&&(h.uv1=ei.getInterpolatedAttribute(r,a,c,l,d,new Et)),o&&(h.normal=ei.getInterpolatedAttribute(o,a,c,l,d,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new O,materialIndex:0};ei.getNormal(da,fa,pa,u.normal),h.face=u,h.barycoord=d}return h}var ws=class s extends ie{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(d,2));function m(x,g,p,_,v,y,R,E,C,L,S){let M=y/C,U=R/L,V=y/2,N=R/2,P=E/2,w=C+1,T=L+1,F=0,D=0,B=new O;for(let J=0;J<T;J++){let dt=J*U-N;for(let bt=0;bt<w;bt++){let Mt=bt*M-V;B[x]=Mt*_,B[g]=dt*v,B[p]=P,l.push(B.x,B.y,B.z),B[x]=0,B[g]=0,B[p]=E>0?1:-1,h.push(B.x,B.y,B.z),d.push(bt/C),d.push(1-J/L),F+=1}}for(let J=0;J<L;J++)for(let dt=0;dt<C;dt++){let bt=u+dt+w*J,Mt=u+dt+w*(J+1),G=u+(dt+1)+w*(J+1),q=u+(dt+1)+w*J;c.push(bt,Mt,q),c.push(Mt,G,q),D+=6}a.addGroup(f,D,S),f+=D,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function gr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function fn(s){let t={};for(let e=0;e<s.length;e++){let n=gr(s[e]);for(let i in n)t[i]=n[i]}return t}function sg(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function cm(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var lm={clone:gr,merge:fn},rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,og=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends Je{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rg,this.fragmentShader=og,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=sg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},xr=class extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fi=new O,Qd=new Et,tf=new Et,Ue=class extends xr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,Qd,tf),e.subVectors(tf,Qd)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},js=-90,Qs=1,Lc=class extends ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ue(js,Qs,t,e);i.layers=this.layers,this.add(i);let r=new Ue(js,Qs,t,e);r.layers=this.layers,this.add(r);let o=new Ue(js,Qs,t,e);o.layers=this.layers,this.add(o);let a=new Ue(js,Qs,t,e);a.layers=this.layers,this.add(a);let c=new Ue(js,Qs,t,e);c.layers=this.layers,this.add(c);let l=new Ue(js,Qs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===_o)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Es=class extends ze{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ai,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Uc=class extends Pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Es(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ne}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ws(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Mi});r.uniforms.tEquirect.value=e;let o=new be(i,r),a=e.minFilter;return e.minFilter===ni&&(e.minFilter=Ne),new Lc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},ph=new O,ag=new O,cg=new ne,ti=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ph.subVectors(n,e).cross(ag.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ph),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cg.getNormalMatrix(t),i=this.coplanarPoint(ph).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},es=new Ze,_a=new O,As=class{constructor(t=new ti,e=new ti,n=new ti,i=new ti,r=new ti,o=new ti){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],d=i[6],u=i[7],f=i[8],m=i[9],x=i[10],g=i[11],p=i[12],_=i[13],v=i[14],y=i[15];if(n[0].setComponents(c-r,u-l,g-f,y-p).normalize(),n[1].setComponents(c+r,u+l,g+f,y+p).normalize(),n[2].setComponents(c+o,u+h,g+m,y+_).normalize(),n[3].setComponents(c-o,u-h,g-m,y-_).normalize(),n[4].setComponents(c-a,u-d,g-x,y-v).normalize(),e===ii)n[5].setComponents(c+a,u+d,g+x,y+v).normalize();else if(e===_o)n[5].setComponents(a,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(_a.x=i.normal.x>0?t.max.x:t.min.x,_a.y=i.normal.y>0?t.max.y:t.min.y,_a.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(_a)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hm(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function lg(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Vi=class s extends ie{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=t/a,u=e/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*u-o;for(let v=0;v<l;v++){let y=v*d-r;m.push(y,-_,0),x.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let v=_+l*p,y=_+l*(p+1),R=_+1+l*(p+1),E=_+1+l*p;f.push(v,y,E),f.push(y,R,E)}this.setIndex(f),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ug=`#ifdef USE_ALPHAHASH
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
#endif`,dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gg=`#ifdef USE_AOMAP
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
#endif`,xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_g=`#ifdef USE_BATCHING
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
#endif`,vg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sg=`#ifdef USE_IRIDESCENCE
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
#endif`,wg=`#ifdef USE_BUMPMAP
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ig=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ug=`#define PI 3.141592653589793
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
} // validated`,Dg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ng=`vec3 transformedNormal = objectNormal;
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
#endif`,Fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kg=`#ifdef USE_GRADIENTMAP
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
}`,jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ex=`uniform bool receiveShadow;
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
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ax=`PhysicalMaterial material;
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
#endif`,cx=`struct PhysicalMaterial {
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
}`,lx=`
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
#endif`,hx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ux=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,px=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_x=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vx=`#if defined( USE_POINTS_UV )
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
#endif`,yx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ex=`#ifdef USE_MORPHTARGETS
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
#endif`,Ax=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Px=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lx=`#ifdef USE_NORMALMAP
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
#endif`,Ux=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zx=`float getShadowMask() {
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
}`,Jx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$x=`#ifdef USE_SKINNING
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
#endif`,Kx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jx=`#ifdef USE_SKINNING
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
#endif`,Qx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i_=`#ifdef USE_TRANSMISSION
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
#endif`,s_=`#ifdef USE_TRANSMISSION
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h_=`uniform sampler2D t2D;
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`#include <common>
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
}`,g_=`#if DEPTH_PACKING == 3200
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
}`,x_=`#define DISTANCE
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
}`,__=`#define DISTANCE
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`uniform float scale;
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
}`,b_=`uniform vec3 diffuse;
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
}`,S_=`#include <common>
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
}`,w_=`uniform vec3 diffuse;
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
}`,E_=`#define LAMBERT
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
}`,A_=`#define LAMBERT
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
}`,T_=`#define MATCAP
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
}`,C_=`#define MATCAP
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
}`,R_=`#define NORMAL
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
}`,I_=`#define NORMAL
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
}`,P_=`#define PHONG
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
}`,L_=`#define PHONG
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
}`,U_=`#define STANDARD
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
}`,D_=`#define STANDARD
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
}`,N_=`#define TOON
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
}`,F_=`#define TOON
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
}`,O_=`uniform float size;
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
}`,B_=`uniform vec3 diffuse;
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
}`,z_=`#include <common>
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
}`,k_=`uniform vec3 color;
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
}`,V_=`uniform float rotation;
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
}`,H_=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:hg,alphahash_pars_fragment:ug,alphamap_fragment:dg,alphamap_pars_fragment:fg,alphatest_fragment:pg,alphatest_pars_fragment:mg,aomap_fragment:gg,aomap_pars_fragment:xg,batching_pars_vertex:_g,batching_vertex:vg,begin_vertex:yg,beginnormal_vertex:Mg,bsdfs:bg,iridescence_fragment:Sg,bumpmap_pars_fragment:wg,clipping_planes_fragment:Eg,clipping_planes_pars_fragment:Ag,clipping_planes_pars_vertex:Tg,clipping_planes_vertex:Cg,color_fragment:Rg,color_pars_fragment:Ig,color_pars_vertex:Pg,color_vertex:Lg,common:Ug,cube_uv_reflection_fragment:Dg,defaultnormal_vertex:Ng,displacementmap_pars_vertex:Fg,displacementmap_vertex:Og,emissivemap_fragment:Bg,emissivemap_pars_fragment:zg,colorspace_fragment:kg,colorspace_pars_fragment:Vg,envmap_fragment:Hg,envmap_common_pars_fragment:Gg,envmap_pars_fragment:Wg,envmap_pars_vertex:Xg,envmap_physical_pars_fragment:nx,envmap_vertex:qg,fog_vertex:Yg,fog_pars_vertex:Zg,fog_fragment:Jg,fog_pars_fragment:$g,gradientmap_pars_fragment:Kg,lightmap_pars_fragment:jg,lights_lambert_fragment:Qg,lights_lambert_pars_fragment:tx,lights_pars_begin:ex,lights_toon_fragment:ix,lights_toon_pars_fragment:sx,lights_phong_fragment:rx,lights_phong_pars_fragment:ox,lights_physical_fragment:ax,lights_physical_pars_fragment:cx,lights_fragment_begin:lx,lights_fragment_maps:hx,lights_fragment_end:ux,logdepthbuf_fragment:dx,logdepthbuf_pars_fragment:fx,logdepthbuf_pars_vertex:px,logdepthbuf_vertex:mx,map_fragment:gx,map_pars_fragment:xx,map_particle_fragment:_x,map_particle_pars_fragment:vx,metalnessmap_fragment:yx,metalnessmap_pars_fragment:Mx,morphinstance_vertex:bx,morphcolor_vertex:Sx,morphnormal_vertex:wx,morphtarget_pars_vertex:Ex,morphtarget_vertex:Ax,normal_fragment_begin:Tx,normal_fragment_maps:Cx,normal_pars_fragment:Rx,normal_pars_vertex:Ix,normal_vertex:Px,normalmap_pars_fragment:Lx,clearcoat_normal_fragment_begin:Ux,clearcoat_normal_fragment_maps:Dx,clearcoat_pars_fragment:Nx,iridescence_pars_fragment:Fx,opaque_fragment:Ox,packing:Bx,premultiplied_alpha_fragment:zx,project_vertex:kx,dithering_fragment:Vx,dithering_pars_fragment:Hx,roughnessmap_fragment:Gx,roughnessmap_pars_fragment:Wx,shadowmap_pars_fragment:Xx,shadowmap_pars_vertex:qx,shadowmap_vertex:Yx,shadowmask_pars_fragment:Zx,skinbase_vertex:Jx,skinning_pars_vertex:$x,skinning_vertex:Kx,skinnormal_vertex:jx,specularmap_fragment:Qx,specularmap_pars_fragment:t_,tonemapping_fragment:e_,tonemapping_pars_fragment:n_,transmission_fragment:i_,transmission_pars_fragment:s_,uv_pars_fragment:r_,uv_pars_vertex:o_,uv_vertex:a_,worldpos_vertex:c_,background_vert:l_,background_frag:h_,backgroundCube_vert:u_,backgroundCube_frag:d_,cube_vert:f_,cube_frag:p_,depth_vert:m_,depth_frag:g_,distanceRGBA_vert:x_,distanceRGBA_frag:__,equirect_vert:v_,equirect_frag:y_,linedashed_vert:M_,linedashed_frag:b_,meshbasic_vert:S_,meshbasic_frag:w_,meshlambert_vert:E_,meshlambert_frag:A_,meshmatcap_vert:T_,meshmatcap_frag:C_,meshnormal_vert:R_,meshnormal_frag:I_,meshphong_vert:P_,meshphong_frag:L_,meshphysical_vert:U_,meshphysical_frag:D_,meshtoon_vert:N_,meshtoon_frag:F_,points_vert:O_,points_frag:B_,shadow_vert:z_,shadow_frag:k_,sprite_vert:V_,sprite_frag:H_},Ft={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},qn={basic:{uniforms:fn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:fn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new zt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:fn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:fn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:fn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new zt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:fn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:fn([Ft.points,Ft.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:fn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:fn([Ft.common,Ft.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:fn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:fn([Ft.sprite,Ft.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:fn([Ft.common,Ft.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:fn([Ft.lights,Ft.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};qn.physical={uniforms:fn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var va={r:0,b:0,g:0},ns=new Ln,G_=new Qt;function W_(s,t,e,n,i,r,o){let a=new zt(0),c=r===!0?0:1,l,h,d=null,u=0,f=null;function m(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,y=m(_);y===null?p(a,c):y&&y.isColor&&(p(y,1),v=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,v){let y=m(v);y&&(y.isCubeTexture||y.mapping===Cr)?(h===void 0&&(h=new be(new ws(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:gr(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ns.copy(v.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(G_.makeRotationFromEuler(ns)),h.material.toneMapped=ue.getTransfer(y.colorSpace)!==ye,(d!==y||u!==y.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new be(new Vi(2,2),new xn({name:"BackgroundMaterial",uniforms:gr(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ue.getTransfer(y.colorSpace)!==ye,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,d=y,u=y.version,f=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,v){_.getRGB(va,cm(s)),n.buffers.color.setClear(va.r,va.g,va.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:x,addToRenderList:g}}function X_(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,o=!1;function a(M,U,V,N,P){let w=!1,T=d(N,V,U);r!==T&&(r=T,l(r.object)),w=f(M,N,V,P),w&&m(M,N,V,P),P!==null&&t.update(P,s.ELEMENT_ARRAY_BUFFER),(w||o)&&(o=!1,y(M,U,V,N),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function d(M,U,V){let N=V.wireframe===!0,P=n[M.id];P===void 0&&(P={},n[M.id]=P);let w=P[U.id];w===void 0&&(w={},P[U.id]=w);let T=w[N];return T===void 0&&(T=u(c()),w[N]=T),T}function u(M){let U=[],V=[],N=[];for(let P=0;P<e;P++)U[P]=0,V[P]=0,N[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:V,attributeDivisors:N,object:M,attributes:{},index:null}}function f(M,U,V,N){let P=r.attributes,w=U.attributes,T=0,F=V.getAttributes();for(let D in F)if(F[D].location>=0){let J=P[D],dt=w[D];if(dt===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor)),J===void 0||J.attribute!==dt||dt&&J.data!==dt.data)return!0;T++}return r.attributesNum!==T||r.index!==N}function m(M,U,V,N){let P={},w=U.attributes,T=0,F=V.getAttributes();for(let D in F)if(F[D].location>=0){let J=w[D];J===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(J=M.instanceColor));let dt={};dt.attribute=J,J&&J.data&&(dt.data=J.data),P[D]=dt,T++}r.attributes=P,r.attributesNum=T,r.index=N}function x(){let M=r.newAttributes;for(let U=0,V=M.length;U<V;U++)M[U]=0}function g(M){p(M,0)}function p(M,U){let V=r.newAttributes,N=r.enabledAttributes,P=r.attributeDivisors;V[M]=1,N[M]===0&&(s.enableVertexAttribArray(M),N[M]=1),P[M]!==U&&(s.vertexAttribDivisor(M,U),P[M]=U)}function _(){let M=r.newAttributes,U=r.enabledAttributes;for(let V=0,N=U.length;V<N;V++)U[V]!==M[V]&&(s.disableVertexAttribArray(V),U[V]=0)}function v(M,U,V,N,P,w,T){T===!0?s.vertexAttribIPointer(M,U,V,P,w):s.vertexAttribPointer(M,U,V,N,P,w)}function y(M,U,V,N){x();let P=N.attributes,w=V.getAttributes(),T=U.defaultAttributeValues;for(let F in w){let D=w[F];if(D.location>=0){let B=P[F];if(B===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(B=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(B=M.instanceColor)),B!==void 0){let J=B.normalized,dt=B.itemSize,bt=t.get(B);if(bt===void 0)continue;let Mt=bt.buffer,G=bt.type,q=bt.bytesPerElement,ot=G===s.INT||G===s.UNSIGNED_INT||B.gpuType===Nl;if(B.isInterleavedBufferAttribute){let $=B.data,Rt=$.stride,Tt=B.offset;if($.isInstancedInterleavedBuffer){for(let Bt=0;Bt<D.locationSize;Bt++)p(D.location+Bt,$.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Bt=0;Bt<D.locationSize;Bt++)g(D.location+Bt);s.bindBuffer(s.ARRAY_BUFFER,Mt);for(let Bt=0;Bt<D.locationSize;Bt++)v(D.location+Bt,dt/D.locationSize,G,J,Rt*q,(Tt+dt/D.locationSize*Bt)*q,ot)}else{if(B.isInstancedBufferAttribute){for(let $=0;$<D.locationSize;$++)p(D.location+$,B.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let $=0;$<D.locationSize;$++)g(D.location+$);s.bindBuffer(s.ARRAY_BUFFER,Mt);for(let $=0;$<D.locationSize;$++)v(D.location+$,dt/D.locationSize,G,J,dt*q,dt/D.locationSize*$*q,ot)}}else if(T!==void 0){let J=T[F];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(D.location,J);break;case 3:s.vertexAttrib3fv(D.location,J);break;case 4:s.vertexAttrib4fv(D.location,J);break;default:s.vertexAttrib1fv(D.location,J)}}}}_()}function R(){L();for(let M in n){let U=n[M];for(let V in U){let N=U[V];for(let P in N)h(N[P].object),delete N[P];delete U[V]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let U=n[M.id];for(let V in U){let N=U[V];for(let P in N)h(N[P].object),delete N[P];delete U[V]}delete n[M.id]}function C(M){for(let U in n){let V=n[U];if(V[M.id]===void 0)continue;let N=V[M.id];for(let P in N)h(N[P].object),delete N[P];delete V[M.id]}}function L(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function q_(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(s.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x]*u[x];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Y_(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==mn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let L=C===Rr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ri&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==bn&&!L)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:R,maxSamples:E}}function Z_(s){let t=this,e=null,n=0,i=!1,r=!1,o=new ti,a=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=s.get(d);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,v=_*4,y=p.clippingState||null;c.value=y,y=h(m,u,v,f);for(let R=0;R!==v;++R)y[R]=e[R];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(d[v]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function J_(s){let t=new WeakMap;function e(o,a){return a===ho?o.mapping=Ai:a===uo&&(o.mapping=zi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ho||a===uo)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Uc(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var _r=class extends xr{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cr=4,ef=[.125,.215,.35,.446,.526,.582],fs=20,mh=new _r,nf=new zt,gh=null,xh=0,_h=0,vh=!1,ds=(1+Math.sqrt(5))/2,tr=1/ds,sf=[new O(-ds,tr,0),new O(ds,tr,0),new O(-tr,0,ds),new O(tr,0,ds),new O(0,ds,-tr),new O(0,ds,tr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],bo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){gh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gh,xh,_h),this._renderer.xr.enabled=vh,t.scissorTest=!1,ya(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ai||t.mapping===zi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ne,minFilter:Ne,generateMipmaps:!1,type:Rr,format:mn,colorSpace:Vs,depthBuffer:!1},i=rf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$_(r)),this._blurMaterial=K_(r,t,e)}return i}_compileMaterial(t){let e=new be(this._lodPlanes[0],t);this._renderer.compile(e,mh)}_sceneToCubeUV(t,e,n,i){let a=new Ue(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(nf),h.toneMapping=bi,h.autoClear=!1;let f=new oi({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),m=new be(new ws,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(nf),x=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):_===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let v=this._cubeSize;ya(i,_*v,p>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Ai||t.mapping===zi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=af()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=of());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ya(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,mh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=sf[(i-r-1)%sf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new be(this._lodPlanes[i],l),u=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*fs-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):fs;g>fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${fs}`);let p=[],_=0;for(let C=0;C<fs;++C){let L=C/x,S=Math.exp(-L*L/2);p.push(S),C===0?_+=S:C<g&&(_+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/_;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=m,u.mipInt.value=v-n;let y=this._sizeLods[i],R=3*y*(i>v-cr?i-v+cr:0),E=4*(this._cubeSize-y);ya(e,R,E,3*y,2*y),c.setRenderTarget(e),c.render(d,mh)}};function $_(s){let t=[],e=[],n=[],i=s,r=s-cr+1+ef.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-cr?c=ef[o-s+cr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*f),v=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let E=0;E<f;E++){let C=E%3*2/3-1,L=E>2?0:-1,S=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];_.set(S,x*m*E),v.set(u,g*m*E);let M=[E,E,E,E,E,E];y.set(M,p*m*E)}let R=new ie;R.setAttribute("position",new xe(_,x)),R.setAttribute("uv",new xe(v,g)),R.setAttribute("faceIndex",new xe(y,p)),t.push(R),i>cr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function rf(s,t,e){let n=new Pn(s,t,e);return n.texture.mapping=Cr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ya(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function K_(s,t,e){let n=new Float32Array(fs),i=new O(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:vd(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function of(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vd(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function af(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function vd(){return`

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
	`}function j_(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ho||c===uo,h=c===Ai||c===zi;if(l||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new bo(s)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new bo(s)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Q_(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Kr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function tv(s,t,e,n){let i={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let x=u.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}u.removeEventListener("dispose",o),delete i[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let m in u)t.update(u[m],s.ARRAY_BUFFER);let f=d.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],s.ARRAY_BUFFER)}}function l(d){let u=[],f=d.index,m=d.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let v=0,y=_.length;v<y;v+=3){let R=_[v+0],E=_[v+1],C=_[v+2];u.push(R,E,E,C,C,R)}}else if(m!==void 0){let _=m.array;x=m.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let R=v+0,E=v+1,C=v+2;u.push(R,E,E,C,C,R)}}else return;let g=new(rm(u)?Mo:Ss)(u,1);g.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function ev(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){s.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,u*o,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function d(u,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*x[_];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function nv(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function iv(s,t,e){let n=new WeakMap,i=new pe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,R=1;y>t.maxTextureSize&&(R=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*R*4*d),C=new pr(E,y,R,d);C.type=bn,C.needsUpdate=!0;let L=v*4;for(let M=0;M<d;M++){let U=g[M],V=p[M],N=_[M],P=y*R*4*M;for(let w=0;w<U.count;w++){let T=w*L;f===!0&&(i.fromBufferAttribute(U,w),E[P+T+0]=i.x,E[P+T+1]=i.y,E[P+T+2]=i.z,E[P+T+3]=0),m===!0&&(i.fromBufferAttribute(V,w),E[P+T+4]=i.x,E[P+T+5]=i.y,E[P+T+6]=i.z,E[P+T+7]=0),x===!0&&(i.fromBufferAttribute(N,w),E[P+T+8]=i.x,E[P+T+9]=i.y,E[P+T+10]=i.z,E[P+T+11]=N.itemSize===4?i.w:1)}}u={count:d,texture:C,size:new Et(y,R)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function sv(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var So=class extends ze{constructor(t,e,n,i,r,o,a,c,l,h=_s){if(h!==_s&&h!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===_s&&(n=Ti),n===void 0&&h===bs&&(n=Ms),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:en,this.minFilter=c!==void 0?c:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},um=new ze,cf=new So(1,1),dm=new pr,fm=new yo,pm=new Es,lf=[],hf=[],uf=new Float32Array(16),df=new Float32Array(9),ff=new Float32Array(4);function Ir(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=lf[i];if(r===void 0&&(r=new Float32Array(i),lf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function He(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ge(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Hl(s,t){let e=hf[t];e===void 0&&(e=new Int32Array(t),hf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function rv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ov(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2fv(this.addr,t),Ge(e,t)}}function av(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;s.uniform3fv(this.addr,t),Ge(e,t)}}function cv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4fv(this.addr,t),Ge(e,t)}}function lv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;ff.set(n),s.uniformMatrix2fv(this.addr,!1,ff),Ge(e,n)}}function hv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;df.set(n),s.uniformMatrix3fv(this.addr,!1,df),Ge(e,n)}}function uv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;uf.set(n),s.uniformMatrix4fv(this.addr,!1,uf),Ge(e,n)}}function dv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function fv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2iv(this.addr,t),Ge(e,t)}}function pv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;s.uniform3iv(this.addr,t),Ge(e,t)}}function mv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4iv(this.addr,t),Ge(e,t)}}function gv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function xv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2uiv(this.addr,t),Ge(e,t)}}function _v(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;s.uniform3uiv(this.addr,t),Ge(e,t)}}function vv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4uiv(this.addr,t),Ge(e,t)}}function yv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(cf.compareFunction=xd,r=cf):r=um,e.setTexture2D(t||r,i)}function Mv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||fm,i)}function bv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||pm,i)}function Sv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||dm,i)}function wv(s){switch(s){case 5126:return rv;case 35664:return ov;case 35665:return av;case 35666:return cv;case 35674:return lv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return dv;case 35667:case 35671:return fv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return xv;case 36295:return _v;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return Sv}}function Ev(s,t){s.uniform1fv(this.addr,t)}function Av(s,t){let e=Ir(t,this.size,2);s.uniform2fv(this.addr,e)}function Tv(s,t){let e=Ir(t,this.size,3);s.uniform3fv(this.addr,e)}function Cv(s,t){let e=Ir(t,this.size,4);s.uniform4fv(this.addr,e)}function Rv(s,t){let e=Ir(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Iv(s,t){let e=Ir(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Pv(s,t){let e=Ir(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Lv(s,t){s.uniform1iv(this.addr,t)}function Uv(s,t){s.uniform2iv(this.addr,t)}function Dv(s,t){s.uniform3iv(this.addr,t)}function Nv(s,t){s.uniform4iv(this.addr,t)}function Fv(s,t){s.uniform1uiv(this.addr,t)}function Ov(s,t){s.uniform2uiv(this.addr,t)}function Bv(s,t){s.uniform3uiv(this.addr,t)}function zv(s,t){s.uniform4uiv(this.addr,t)}function kv(s,t,e){let n=this.cache,i=t.length,r=Hl(e,i);He(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||um,r[o])}function Vv(s,t,e){let n=this.cache,i=t.length,r=Hl(e,i);He(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||fm,r[o])}function Hv(s,t,e){let n=this.cache,i=t.length,r=Hl(e,i);He(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||pm,r[o])}function Gv(s,t,e){let n=this.cache,i=t.length,r=Hl(e,i);He(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||dm,r[o])}function Wv(s){switch(s){case 5126:return Ev;case 35664:return Av;case 35665:return Tv;case 35666:return Cv;case 35674:return Rv;case 35675:return Iv;case 35676:return Pv;case 5124:case 35670:return Lv;case 35667:case 35671:return Uv;case 35668:case 35672:return Dv;case 35669:case 35673:return Nv;case 5125:return Fv;case 36294:return Ov;case 36295:return Bv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Gv}}var Kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wv(e.type)}},jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wv(e.type)}},Qh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},yh=/(\w+)(\])?(\[|\.)?/g;function pf(s,t){s.seq.push(t),s.map[t.id]=t}function Xv(s,t,e){let n=s.name,i=n.length;for(yh.lastIndex=0;;){let r=yh.exec(n),o=yh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){pf(e,l===void 0?new Kh(a,s,t):new jh(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Qh(a),pf(e,d)),e=d}}}var ur=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Xv(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function mf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var qv=37297,Yv=0;function Zv(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var gf=new ne;function Jv(s){ue._getMatrix(gf,ue.workingColorSpace,s);let t=`mat3( ${gf.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(s)){case Zo:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function xf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Zv(s.getShaderSource(t),o)}else return i}function $v(s,t){let e=Jv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Kv(s,t){let e;switch(t){case Bp:e="Linear";break;case zp:e="Reinhard";break;case kp:e="Cineon";break;case Vp:e="ACESFilmic";break;case Gp:e="AgX";break;case Wp:e="Neutral";break;case Hp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ma=new O;function jv(){ue.getLuminanceCoefficients(Ma);let s=Ma.x.toFixed(4),t=Ma.y.toFixed(4),e=Ma.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function ty(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ey(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Qr(s){return s!==""}function _f(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ny=/^[ \t]*#include +<([\w\d./]+)>/gm;function tu(s){return s.replace(ny,sy)}var iy=new Map;function sy(s,t){let e=oe[t];if(e===void 0){let n=iy.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return tu(e)}var ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yf(s){return s.replace(ry,oy)}function oy(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Mf(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ay(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===rd?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===xp?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function cy(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ai:case zi:t="ENVMAP_TYPE_CUBE";break;case Cr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ly(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===zi&&(t="ENVMAP_MODE_REFRACTION"),t}function hy(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case qo:t="ENVMAP_BLENDING_MULTIPLY";break;case Fp:t="ENVMAP_BLENDING_MIX";break;case Op:t="ENVMAP_BLENDING_ADD";break}return t}function uy(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function dy(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=ay(e),l=cy(e),h=ly(e),d=hy(e),u=uy(e),f=Qv(e),m=ty(r),x=i.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qr).join(`
`),p.length>0&&(p+=`
`)):(g=[Mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),p=[Mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?oe.tonemapping_pars_fragment:"",e.toneMapping!==bi?Kv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,$v("linearToOutputTexel",e.outputColorSpace),jv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qr).join(`
`)),o=tu(o),o=_f(o,e),o=vf(o,e),a=tu(a),a=_f(a,e),a=vf(a,e),o=yf(o),a=yf(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+g+o,y=_+p+a,R=mf(i,i.VERTEX_SHADER,v),E=mf(i,i.FRAGMENT_SHADER,y);i.attachShader(x,R),i.attachShader(x,E),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(U){if(s.debug.checkShaderErrors){let V=i.getProgramInfoLog(x).trim(),N=i.getShaderInfoLog(R).trim(),P=i.getShaderInfoLog(E).trim(),w=!0,T=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(w=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,R,E);else{let F=xf(i,R,"vertex"),D=xf(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+V+`
`+F+`
`+D)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(N===""||P==="")&&(T=!1);T&&(U.diagnostics={runnable:w,programLog:V,vertexShader:{log:N,prefix:g},fragmentShader:{log:P,prefix:p}})}i.deleteShader(R),i.deleteShader(E),L=new ur(i,x),S=ey(i,x)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,qv)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=E,this}var fy=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nu(t),e.set(t,n)),n}},nu=class{constructor(t){this.id=fy++,this.code=t,this.usedTimes=0}};function py(s,t,e,n,i,r,o){let a=new mr,c=new eu,l=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,M,U,V,N){let P=V.fog,w=N.geometry,T=S.isMeshStandardMaterial?V.environment:null,F=(S.isMeshStandardMaterial?e:t).get(S.envMap||T),D=F&&F.mapping===Cr?F.image.height:null,B=m[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let J=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,dt=J!==void 0?J.length:0,bt=0;w.morphAttributes.position!==void 0&&(bt=1),w.morphAttributes.normal!==void 0&&(bt=2),w.morphAttributes.color!==void 0&&(bt=3);let Mt,G,q,ot;if(B){let Dt=qn[B];Mt=Dt.vertexShader,G=Dt.fragmentShader}else Mt=S.vertexShader,G=S.fragmentShader,c.update(S),q=c.getVertexShaderID(S),ot=c.getFragmentShaderID(S);let $=s.getRenderTarget(),Rt=s.state.buffers.depth.getReversed(),Tt=N.isInstancedMesh===!0,Bt=N.isBatchedMesh===!0,Kt=!!S.map,ft=!!S.matcap,At=!!F,z=!!S.aoMap,Ot=!!S.lightMap,k=!!S.bumpMap,H=!!S.normalMap,K=!!S.displacementMap,ht=!!S.emissiveMap,st=!!S.metalnessMap,A=!!S.roughnessMap,b=S.anisotropy>0,W=S.clearcoat>0,tt=S.dispersion>0,rt=S.iridescence>0,Y=S.sheen>0,vt=S.transmission>0,gt=b&&!!S.anisotropyMap,ut=W&&!!S.clearcoatMap,wt=W&&!!S.clearcoatNormalMap,Z=W&&!!S.clearcoatRoughnessMap,_t=rt&&!!S.iridescenceMap,pt=rt&&!!S.iridescenceThicknessMap,Ct=Y&&!!S.sheenColorMap,mt=Y&&!!S.sheenRoughnessMap,Ht=!!S.specularMap,Ut=!!S.specularColorMap,Zt=!!S.specularIntensityMap,X=vt&&!!S.transmissionMap,at=vt&&!!S.thicknessMap,j=!!S.gradientMap,nt=!!S.alphaMap,St=S.alphaTest>0,yt=!!S.alphaHash,qt=!!S.extensions,jt=bi;S.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(jt=s.toneMapping);let le={shaderID:B,shaderType:S.type,shaderName:S.name,vertexShader:Mt,fragmentShader:G,defines:S.defines,customVertexShaderID:q,customFragmentShaderID:ot,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Bt,batchingColor:Bt&&N._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&N.instanceColor!==null,instancingMorph:Tt&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:$===null?s.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Vs,alphaToCoverage:!!S.alphaToCoverage,map:Kt,matcap:ft,envMap:At,envMapMode:At&&F.mapping,envMapCubeUVHeight:D,aoMap:z,lightMap:Ot,bumpMap:k,normalMap:H,displacementMap:u&&K,emissiveMap:ht,normalMapObjectSpace:H&&S.normalMapType===Kp,normalMapTangentSpace:H&&S.normalMapType===Xi,metalnessMap:st,roughnessMap:A,anisotropy:b,anisotropyMap:gt,clearcoat:W,clearcoatMap:ut,clearcoatNormalMap:wt,clearcoatRoughnessMap:Z,dispersion:tt,iridescence:rt,iridescenceMap:_t,iridescenceThicknessMap:pt,sheen:Y,sheenColorMap:Ct,sheenRoughnessMap:mt,specularMap:Ht,specularColorMap:Ut,specularIntensityMap:Zt,transmission:vt,transmissionMap:X,thicknessMap:at,gradientMap:j,opaque:S.transparent===!1&&S.blending===xs&&S.alphaToCoverage===!1,alphaMap:nt,alphaTest:St,alphaHash:yt,combine:S.combine,mapUv:Kt&&x(S.map.channel),aoMapUv:z&&x(S.aoMap.channel),lightMapUv:Ot&&x(S.lightMap.channel),bumpMapUv:k&&x(S.bumpMap.channel),normalMapUv:H&&x(S.normalMap.channel),displacementMapUv:K&&x(S.displacementMap.channel),emissiveMapUv:ht&&x(S.emissiveMap.channel),metalnessMapUv:st&&x(S.metalnessMap.channel),roughnessMapUv:A&&x(S.roughnessMap.channel),anisotropyMapUv:gt&&x(S.anisotropyMap.channel),clearcoatMapUv:ut&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:wt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:mt&&x(S.sheenRoughnessMap.channel),specularMapUv:Ht&&x(S.specularMap.channel),specularColorMapUv:Ut&&x(S.specularColorMap.channel),specularIntensityMapUv:Zt&&x(S.specularIntensityMap.channel),transmissionMapUv:X&&x(S.transmissionMap.channel),thicknessMapUv:at&&x(S.thicknessMap.channel),alphaMapUv:nt&&x(S.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(H||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!w.attributes.uv&&(Kt||nt),fog:!!P,useFog:S.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Rt,skinning:N.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:bt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:jt,decodeVideoTexture:Kt&&S.map.isVideoTexture===!0&&ue.getTransfer(S.map.colorSpace)===ye,decodeVideoTextureEmissive:ht&&S.emissiveMap.isVideoTexture===!0&&ue.getTransfer(S.emissiveMap.colorSpace)===ye,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Cn,flipSided:S.side===gn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:qt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&S.extensions.multiDraw===!0||Bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let U in S.defines)M.push(U),M.push(S.defines[U]);return S.isRawShaderMaterial===!1&&(_(M,S),v(M,S),M.push(s.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function _(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let M=m[S.type],U;if(M){let V=qn[M];U=lm.clone(V.uniforms)}else U=S.uniforms;return U}function R(S,M){let U;for(let V=0,N=h.length;V<N;V++){let P=h[V];if(P.cacheKey===M){U=P,++U.usedTimes;break}}return U===void 0&&(U=new dy(s,M,S,r),h.push(U)),U}function E(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function C(S){c.remove(S)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:L}}function my(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function gy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function bf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Sf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d,u,f,m,x,g){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},s[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),t++,p}function a(d,u,f,m,x,g){let p=o(d,u,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(d,u,f,m,x,g){let p=o(d,u,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||gy),n.length>1&&n.sort(u||bf),i.length>1&&i.sort(u||bf)}function h(){for(let d=t,u=s.length;d<u;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function xy(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Sf,s.set(n,[o])):i>=r.length?(o=new Sf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function _y(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new zt};break;case"SpotLight":e={position:new O,direction:new O,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new O,halfWidth:new O,halfHeight:new O};break}return s[t.id]=e,e}}}function vy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var yy=0;function My(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function by(s){let t=new _y,e=vy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let i=new O,r=new Qt,o=new Qt;function a(l){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,_=0,v=0,y=0,R=0,E=0,C=0;l.sort(My);for(let S=0,M=l.length;S<M;S++){let U=l[S],V=U.color,N=U.intensity,P=U.distance,w=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=V.r*N,d+=V.g*N,u+=V.b*N;else if(U.isLightProbe){for(let T=0;T<9;T++)n.probe[T].addScaledVector(U.sh.coefficients[T],N);C++}else if(U.isDirectionalLight){let T=t.get(U);if(T.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let F=U.shadow,D=e.get(U);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,n.directionalShadow[f]=D,n.directionalShadowMap[f]=w,n.directionalShadowMatrix[f]=U.shadow.matrix,_++}n.directional[f]=T,f++}else if(U.isSpotLight){let T=t.get(U);T.position.setFromMatrixPosition(U.matrixWorld),T.color.copy(V).multiplyScalar(N),T.distance=P,T.coneCos=Math.cos(U.angle),T.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),T.decay=U.decay,n.spot[x]=T;let F=U.shadow;if(U.map&&(n.spotLightMap[R]=U.map,R++,F.updateMatrices(U),U.castShadow&&E++),n.spotLightMatrix[x]=F.matrix,U.castShadow){let D=e.get(U);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,n.spotShadow[x]=D,n.spotShadowMap[x]=w,y++}x++}else if(U.isRectAreaLight){let T=t.get(U);T.color.copy(V).multiplyScalar(N),T.halfWidth.set(U.width*.5,0,0),T.halfHeight.set(0,U.height*.5,0),n.rectArea[g]=T,g++}else if(U.isPointLight){let T=t.get(U);if(T.color.copy(U.color).multiplyScalar(U.intensity),T.distance=U.distance,T.decay=U.decay,U.castShadow){let F=U.shadow,D=e.get(U);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,D.shadowCameraNear=F.camera.near,D.shadowCameraFar=F.camera.far,n.pointShadow[m]=D,n.pointShadowMap[m]=w,n.pointShadowMatrix[m]=U.shadow.matrix,v++}n.point[m]=T,m++}else if(U.isHemisphereLight){let T=t.get(U);T.skyColor.copy(U.color).multiplyScalar(N),T.groundColor.copy(U.groundColor).multiplyScalar(N),n.hemi[p]=T,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;(L.directionalLength!==f||L.pointLength!==m||L.spotLength!==x||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==_||L.numPointShadows!==v||L.numSpotShadows!==y||L.numSpotMaps!==R||L.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,L.directionalLength=f,L.pointLength=m,L.spotLength=x,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=_,L.numPointShadows=v,L.numSpotShadows=y,L.numSpotMaps=R,L.numLightProbes=C,n.version=yy++)}function c(l,h){let d=0,u=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let v=l[p];if(v.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),d++}else if(v.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function wf(s){let t=new by(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Sy(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new wf(s),t.set(i,[a])):r>=o.length?(a=new wf(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var wo=class extends Je{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Eo=class extends Je{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},wy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ey=`uniform sampler2D shadow_pass;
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
}`;function Ay(s,t,e){let n=new As,i=new Et,r=new Et,o=new pe,a=new wo({depthPacking:$p}),c=new Eo,l={},h=e.maxTextureSize,d={[Ei]:gn,[gn]:Ei,[Cn]:Cn},u=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:wy,fragmentShader:Ey}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new ie;m.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new be(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rd;let p=this.type;this.render=function(E,C,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let S=s.getRenderTarget(),M=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),V=s.state;V.setBlending(Mi),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let N=p!==Qn&&this.type===Qn,P=p===Qn&&this.type!==Qn;for(let w=0,T=E.length;w<T;w++){let F=E[w],D=F.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);let B=D.getFrameExtents();if(i.multiply(B),r.copy(D.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/B.x),i.x=r.x*B.x,D.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/B.y),i.y=r.y*B.y,D.mapSize.y=r.y)),D.map===null||N===!0||P===!0){let dt=this.type!==Qn?{minFilter:en,magFilter:en}:{};D.map!==null&&D.map.dispose(),D.map=new Pn(i.x,i.y,dt),D.map.texture.name=F.name+".shadowMap",D.camera.updateProjectionMatrix()}s.setRenderTarget(D.map),s.clear();let J=D.getViewportCount();for(let dt=0;dt<J;dt++){let bt=D.getViewport(dt);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),V.viewport(o),D.updateMatrices(F,dt),n=D.getFrustum(),y(C,L,D.camera,F,this.type)}D.isPointLightShadow!==!0&&this.type===Qn&&_(D,L),D.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(S,M,U)};function _(E,C){let L=t.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Pn(i.x,i.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(C,null,L,u,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(C,null,L,f,x,null)}function v(E,C,L,S){let M=null,U=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)M=U;else if(M=L.isPointLight===!0?c:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let V=M.uuid,N=C.uuid,P=l[V];P===void 0&&(P={},l[V]=P);let w=P[N];w===void 0&&(w=M.clone(),P[N]=w,C.addEventListener("dispose",R)),M=w}if(M.visible=C.visible,M.wireframe=C.wireframe,S===Qn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:d[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let V=s.properties.get(M);V.light=L}return M}function y(E,C,L,S,M){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Qn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);let N=t.update(E),P=E.material;if(Array.isArray(P)){let w=N.groups;for(let T=0,F=w.length;T<F;T++){let D=w[T],B=P[D.materialIndex];if(B&&B.visible){let J=v(E,B,S,M);E.onBeforeShadow(s,E,C,L,N,J,D),s.renderBufferDirect(L,null,N,J,E,D),E.onAfterShadow(s,E,C,L,N,J,D)}}}else if(P.visible){let w=v(E,P,S,M);E.onBeforeShadow(s,E,C,L,N,w,null),s.renderBufferDirect(L,null,N,w,E,null),E.onAfterShadow(s,E,C,L,N,w,null)}}let V=E.children;for(let N=0,P=V.length;N<P;N++)y(V[N],C,L,S,M)}function R(E){E.target.removeEventListener("dispose",R);for(let L in l){let S=l[L],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Ty={[$a]:Ka,[ja]:ec,[Qa]:nc,[ys]:tc,[Ka]:$a,[ec]:ja,[nc]:Qa,[tc]:ys};function Cy(s,t){function e(){let X=!1,at=new pe,j=null,nt=new pe(0,0,0,0);return{setMask:function(St){j!==St&&!X&&(s.colorMask(St,St,St,St),j=St)},setLocked:function(St){X=St},setClear:function(St,yt,qt,jt,le){le===!0&&(St*=jt,yt*=jt,qt*=jt),at.set(St,yt,qt,jt),nt.equals(at)===!1&&(s.clearColor(St,yt,qt,jt),nt.copy(at))},reset:function(){X=!1,j=null,nt.set(-1,0,0,0)}}}function n(){let X=!1,at=!1,j=null,nt=null,St=null;return{setReversed:function(yt){if(at!==yt){let qt=t.get("EXT_clip_control");at?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);let jt=St;St=null,this.setClear(jt)}at=yt},getReversed:function(){return at},setTest:function(yt){yt?$(s.DEPTH_TEST):Rt(s.DEPTH_TEST)},setMask:function(yt){j!==yt&&!X&&(s.depthMask(yt),j=yt)},setFunc:function(yt){if(at&&(yt=Ty[yt]),nt!==yt){switch(yt){case $a:s.depthFunc(s.NEVER);break;case Ka:s.depthFunc(s.ALWAYS);break;case ja:s.depthFunc(s.LESS);break;case ys:s.depthFunc(s.LEQUAL);break;case Qa:s.depthFunc(s.EQUAL);break;case tc:s.depthFunc(s.GEQUAL);break;case ec:s.depthFunc(s.GREATER);break;case nc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}nt=yt}},setLocked:function(yt){X=yt},setClear:function(yt){St!==yt&&(at&&(yt=1-yt),s.clearDepth(yt),St=yt)},reset:function(){X=!1,j=null,nt=null,St=null,at=!1}}}function i(){let X=!1,at=null,j=null,nt=null,St=null,yt=null,qt=null,jt=null,le=null;return{setTest:function(Dt){X||(Dt?$(s.STENCIL_TEST):Rt(s.STENCIL_TEST))},setMask:function(Dt){at!==Dt&&!X&&(s.stencilMask(Dt),at=Dt)},setFunc:function(Dt,se,Te){(j!==Dt||nt!==se||St!==Te)&&(s.stencilFunc(Dt,se,Te),j=Dt,nt=se,St=Te)},setOp:function(Dt,se,Te){(yt!==Dt||qt!==se||jt!==Te)&&(s.stencilOp(Dt,se,Te),yt=Dt,qt=se,jt=Te)},setLocked:function(Dt){X=Dt},setClear:function(Dt){le!==Dt&&(s.clearStencil(Dt),le=Dt)},reset:function(){X=!1,at=null,j=null,nt=null,St=null,yt=null,qt=null,jt=null,le=null}}}let r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,R=null,E=null,C=new zt(0,0,0),L=0,S=!1,M=null,U=null,V=null,N=null,P=null,w=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,F=0,D=s.getParameter(s.VERSION);D.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(D)[1]),T=F>=1):D.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),T=F>=2);let B=null,J={},dt=s.getParameter(s.SCISSOR_BOX),bt=s.getParameter(s.VIEWPORT),Mt=new pe().fromArray(dt),G=new pe().fromArray(bt);function q(X,at,j,nt){let St=new Uint8Array(4),yt=s.createTexture();s.bindTexture(X,yt),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qt=0;qt<j;qt++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,nt,0,s.RGBA,s.UNSIGNED_BYTE,St):s.texImage2D(at+qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,St);return yt}let ot={};ot[s.TEXTURE_2D]=q(s.TEXTURE_2D,s.TEXTURE_2D,1),ot[s.TEXTURE_CUBE_MAP]=q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[s.TEXTURE_2D_ARRAY]=q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ot[s.TEXTURE_3D]=q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(s.DEPTH_TEST),o.setFunc(ys),k(!1),H(Fh),$(s.CULL_FACE),z(Mi);function $(X){h[X]!==!0&&(s.enable(X),h[X]=!0)}function Rt(X){h[X]!==!1&&(s.disable(X),h[X]=!1)}function Tt(X,at){return d[X]!==at?(s.bindFramebuffer(X,at),d[X]=at,X===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=at),X===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=at),!0):!1}function Bt(X,at){let j=f,nt=!1;if(X){j=u.get(at),j===void 0&&(j=[],u.set(at,j));let St=X.textures;if(j.length!==St.length||j[0]!==s.COLOR_ATTACHMENT0){for(let yt=0,qt=St.length;yt<qt;yt++)j[yt]=s.COLOR_ATTACHMENT0+yt;j.length=St.length,nt=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,nt=!0);nt&&s.drawBuffers(j)}function Kt(X){return m!==X?(s.useProgram(X),m=X,!0):!1}let ft={[Bi]:s.FUNC_ADD,[vp]:s.FUNC_SUBTRACT,[yp]:s.FUNC_REVERSE_SUBTRACT};ft[Mp]=s.MIN,ft[bp]=s.MAX;let At={[Sp]:s.ZERO,[wp]:s.ONE,[Ep]:s.SRC_COLOR,[Za]:s.SRC_ALPHA,[Pp]:s.SRC_ALPHA_SATURATE,[Rp]:s.DST_COLOR,[Tp]:s.DST_ALPHA,[Ap]:s.ONE_MINUS_SRC_COLOR,[Ja]:s.ONE_MINUS_SRC_ALPHA,[Ip]:s.ONE_MINUS_DST_COLOR,[Cp]:s.ONE_MINUS_DST_ALPHA,[Lp]:s.CONSTANT_COLOR,[Up]:s.ONE_MINUS_CONSTANT_COLOR,[Dp]:s.CONSTANT_ALPHA,[Np]:s.ONE_MINUS_CONSTANT_ALPHA};function z(X,at,j,nt,St,yt,qt,jt,le,Dt){if(X===Mi){x===!0&&(Rt(s.BLEND),x=!1);return}if(x===!1&&($(s.BLEND),x=!0),X!==_p){if(X!==g||Dt!==S){if((p!==Bi||y!==Bi)&&(s.blendEquation(s.FUNC_ADD),p=Bi,y=Bi),Dt)switch(X){case xs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oh:s.blendFunc(s.ONE,s.ONE);break;case Bh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case zh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case xs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oh:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Bh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case zh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}_=null,v=null,R=null,E=null,C.set(0,0,0),L=0,g=X,S=Dt}return}St=St||at,yt=yt||j,qt=qt||nt,(at!==p||St!==y)&&(s.blendEquationSeparate(ft[at],ft[St]),p=at,y=St),(j!==_||nt!==v||yt!==R||qt!==E)&&(s.blendFuncSeparate(At[j],At[nt],At[yt],At[qt]),_=j,v=nt,R=yt,E=qt),(jt.equals(C)===!1||le!==L)&&(s.blendColor(jt.r,jt.g,jt.b,le),C.copy(jt),L=le),g=X,S=!1}function Ot(X,at){X.side===Cn?Rt(s.CULL_FACE):$(s.CULL_FACE);let j=X.side===gn;at&&(j=!j),k(j),X.blending===xs&&X.transparent===!1?z(Mi):z(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let nt=X.stencilWrite;a.setTest(nt),nt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),ht(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?$(s.SAMPLE_ALPHA_TO_COVERAGE):Rt(s.SAMPLE_ALPHA_TO_COVERAGE)}function k(X){M!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),M=X)}function H(X){X!==mp?($(s.CULL_FACE),X!==U&&(X===Fh?s.cullFace(s.BACK):X===gp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Rt(s.CULL_FACE),U=X}function K(X){X!==V&&(T&&s.lineWidth(X),V=X)}function ht(X,at,j){X?($(s.POLYGON_OFFSET_FILL),(N!==at||P!==j)&&(s.polygonOffset(at,j),N=at,P=j)):Rt(s.POLYGON_OFFSET_FILL)}function st(X){X?$(s.SCISSOR_TEST):Rt(s.SCISSOR_TEST)}function A(X){X===void 0&&(X=s.TEXTURE0+w-1),B!==X&&(s.activeTexture(X),B=X)}function b(X,at,j){j===void 0&&(B===null?j=s.TEXTURE0+w-1:j=B);let nt=J[j];nt===void 0&&(nt={type:void 0,texture:void 0},J[j]=nt),(nt.type!==X||nt.texture!==at)&&(B!==j&&(s.activeTexture(j),B=j),s.bindTexture(X,at||ot[X]),nt.type=X,nt.texture=at)}function W(){let X=J[B];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function tt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function rt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Y(){try{s.texSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function vt(){try{s.texSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function gt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ut(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function wt(){try{s.texStorage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Z(){try{s.texStorage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _t(){try{s.texImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function pt(){try{s.texImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ct(X){Mt.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),Mt.copy(X))}function mt(X){G.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),G.copy(X))}function Ht(X,at){let j=l.get(at);j===void 0&&(j=new WeakMap,l.set(at,j));let nt=j.get(X);nt===void 0&&(nt=s.getUniformBlockIndex(at,X.name),j.set(X,nt))}function Ut(X,at){let nt=l.get(at).get(X);c.get(at)!==nt&&(s.uniformBlockBinding(at,nt,X.__bindingPointIndex),c.set(at,nt))}function Zt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},B=null,J={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,R=null,E=null,C=new zt(0,0,0),L=0,S=!1,M=null,U=null,V=null,N=null,P=null,Mt.set(0,0,s.canvas.width,s.canvas.height),G.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:Rt,bindFramebuffer:Tt,drawBuffers:Bt,useProgram:Kt,setBlending:z,setMaterial:Ot,setFlipSided:k,setCullFace:H,setLineWidth:K,setPolygonOffset:ht,setScissorTest:st,activeTexture:A,bindTexture:b,unbindTexture:W,compressedTexImage2D:tt,compressedTexImage3D:rt,texImage2D:_t,texImage3D:pt,updateUBOMapping:Ht,uniformBlockBinding:Ut,texStorage2D:wt,texStorage3D:Z,texSubImage2D:Y,texSubImage3D:vt,compressedTexSubImage2D:gt,compressedTexSubImage3D:ut,scissor:Ct,viewport:mt,reset:Zt}}function Ry(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function Iy(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function Py(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function iu(s,t,e,n){let i=Ly(n);switch(e){case hd:return s*t;case dd:return s*t;case fd:return s*t*2;case Bl:return s*t/i.components*i.byteLength;case Yo:return s*t/i.components*i.byteLength;case pd:return s*t*2/i.components*i.byteLength;case zl:return s*t*2/i.components*i.byteLength;case ud:return s*t*3/i.components*i.byteLength;case mn:return s*t*4/i.components*i.byteLength;case kl:return s*t*4/i.components*i.byteLength;case eo:case no:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case io:case so:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case sc:case oc:return Math.max(s,16)*Math.max(t,8)/4;case ic:case rc:return Math.max(s,8)*Math.max(t,8)/2;case ac:case cc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case lc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case dc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case fc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case pc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case mc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case gc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case xc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case _c:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case vc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case yc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case bc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ro:case wc:case Ec:return Math.ceil(s/4)*Math.ceil(t/4)*16;case md:case Ac:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Tc:case Cc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ly(s){switch(s){case ri:case ad:return{byteLength:1,components:1};case dr:case cd:case Rr:return{byteLength:2,components:1};case Fl:case Ol:return{byteLength:2,components:4};case Ti:case Nl:case bn:return{byteLength:4,components:1};case ld:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var Uy={contain:Ry,cover:Iy,fill:Py,getByteLength:iu};function Dy(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Et,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,b){return f?new OffscreenCanvas(A,b):vo("canvas")}function x(A,b,W){let tt=1,rt=st(A);if((rt.width>W||rt.height>W)&&(tt=W/Math.max(rt.width,rt.height)),tt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Y=Math.floor(tt*rt.width),vt=Math.floor(tt*rt.height);d===void 0&&(d=m(Y,vt));let gt=b?m(Y,vt):d;return gt.width=Y,gt.height=vt,gt.getContext("2d").drawImage(A,0,0,Y,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Y+"x"+vt+")."),gt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){s.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(A,b,W,tt,rt=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=b;if(b===s.RED&&(W===s.FLOAT&&(Y=s.R32F),W===s.HALF_FLOAT&&(Y=s.R16F),W===s.UNSIGNED_BYTE&&(Y=s.R8)),b===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(Y=s.R8UI),W===s.UNSIGNED_SHORT&&(Y=s.R16UI),W===s.UNSIGNED_INT&&(Y=s.R32UI),W===s.BYTE&&(Y=s.R8I),W===s.SHORT&&(Y=s.R16I),W===s.INT&&(Y=s.R32I)),b===s.RG&&(W===s.FLOAT&&(Y=s.RG32F),W===s.HALF_FLOAT&&(Y=s.RG16F),W===s.UNSIGNED_BYTE&&(Y=s.RG8)),b===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(Y=s.RG8UI),W===s.UNSIGNED_SHORT&&(Y=s.RG16UI),W===s.UNSIGNED_INT&&(Y=s.RG32UI),W===s.BYTE&&(Y=s.RG8I),W===s.SHORT&&(Y=s.RG16I),W===s.INT&&(Y=s.RG32I)),b===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),W===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),W===s.UNSIGNED_INT&&(Y=s.RGB32UI),W===s.BYTE&&(Y=s.RGB8I),W===s.SHORT&&(Y=s.RGB16I),W===s.INT&&(Y=s.RGB32I)),b===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),W===s.UNSIGNED_INT&&(Y=s.RGBA32UI),W===s.BYTE&&(Y=s.RGBA8I),W===s.SHORT&&(Y=s.RGBA16I),W===s.INT&&(Y=s.RGBA32I)),b===s.RGB&&W===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),b===s.RGBA){let vt=rt?Zo:ue.getTransfer(tt);W===s.FLOAT&&(Y=s.RGBA32F),W===s.HALF_FLOAT&&(Y=s.RGBA16F),W===s.UNSIGNED_BYTE&&(Y=vt===ye?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function y(A,b){let W;return A?b===null||b===Ti||b===Ms?W=s.DEPTH24_STENCIL8:b===bn?W=s.DEPTH32F_STENCIL8:b===dr&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ti||b===Ms?W=s.DEPTH_COMPONENT24:b===bn?W=s.DEPTH_COMPONENT32F:b===dr&&(W=s.DEPTH_COMPONENT16),W}function R(A,b){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==en&&A.minFilter!==Ne?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function E(A){let b=A.target;b.removeEventListener("dispose",E),L(b),b.isVideoTexture&&h.delete(b)}function C(A){let b=A.target;b.removeEventListener("dispose",C),M(b)}function L(A){let b=n.get(A);if(b.__webglInit===void 0)return;let W=A.source,tt=u.get(W);if(tt){let rt=tt[b.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&S(A),Object.keys(tt).length===0&&u.delete(W)}n.remove(A)}function S(A){let b=n.get(A);s.deleteTexture(b.__webglTexture);let W=A.source,tt=u.get(W);delete tt[b.__cacheKey],o.memory.textures--}function M(A){let b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let rt=0;rt<b.__webglFramebuffer[tt].length;rt++)s.deleteFramebuffer(b.__webglFramebuffer[tt][rt]);else s.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)s.deleteFramebuffer(b.__webglFramebuffer[tt]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let W=A.textures;for(let tt=0,rt=W.length;tt<rt;tt++){let Y=n.get(W[tt]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(W[tt])}n.remove(A)}let U=0;function V(){U=0}function N(){let A=U;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),U+=1,A}function P(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function w(A,b){let W=n.get(A);if(A.isVideoTexture&&K(A),A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){let tt=A.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(W,A,b);return}}e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+b)}function T(A,b){let W=n.get(A);if(A.version>0&&W.__version!==A.version){G(W,A,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+b)}function F(A,b){let W=n.get(A);if(A.version>0&&W.__version!==A.version){G(W,A,b);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+b)}function D(A,b){let W=n.get(A);if(A.version>0&&W.__version!==A.version){q(W,A,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+b)}let B={[fo]:s.REPEAT,[On]:s.CLAMP_TO_EDGE,[po]:s.MIRRORED_REPEAT},J={[en]:s.NEAREST,[od]:s.NEAREST_MIPMAP_NEAREST,[or]:s.NEAREST_MIPMAP_LINEAR,[Ne]:s.LINEAR,[to]:s.LINEAR_MIPMAP_NEAREST,[ni]:s.LINEAR_MIPMAP_LINEAR},dt={[jp]:s.NEVER,[sm]:s.ALWAYS,[Qp]:s.LESS,[xd]:s.LEQUAL,[tm]:s.EQUAL,[im]:s.GEQUAL,[em]:s.GREATER,[nm]:s.NOTEQUAL};function bt(A,b){if(b.type===bn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ne||b.magFilter===to||b.magFilter===or||b.magFilter===ni||b.minFilter===Ne||b.minFilter===to||b.minFilter===or||b.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,B[b.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,B[b.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,B[b.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,J[b.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,J[b.minFilter]),b.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,dt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===en||b.minFilter!==or&&b.minFilter!==ni||b.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Mt(A,b){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",E));let tt=b.source,rt=u.get(tt);rt===void 0&&(rt={},u.set(tt,rt));let Y=P(b);if(Y!==A.__cacheKey){rt[Y]===void 0&&(rt[Y]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),rt[Y].usedTimes++;let vt=rt[A.__cacheKey];vt!==void 0&&(rt[A.__cacheKey].usedTimes--,vt.usedTimes===0&&S(b)),A.__cacheKey=Y,A.__webglTexture=rt[Y].texture}return W}function G(A,b,W){let tt=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(tt=s.TEXTURE_3D);let rt=Mt(A,b),Y=b.source;e.bindTexture(tt,A.__webglTexture,s.TEXTURE0+W);let vt=n.get(Y);if(Y.version!==vt.__version||rt===!0){e.activeTexture(s.TEXTURE0+W);let gt=ue.getPrimaries(ue.workingColorSpace),ut=b.colorSpace===xi?null:ue.getPrimaries(b.colorSpace),wt=b.colorSpace===xi||gt===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Z=x(b.image,!1,i.maxTextureSize);Z=ht(b,Z);let _t=r.convert(b.format,b.colorSpace),pt=r.convert(b.type),Ct=v(b.internalFormat,_t,pt,b.colorSpace,b.isVideoTexture);bt(tt,b);let mt,Ht=b.mipmaps,Ut=b.isVideoTexture!==!0,Zt=vt.__version===void 0||rt===!0,X=Y.dataReady,at=R(b,Z);if(b.isDepthTexture)Ct=y(b.format===bs,b.type),Zt&&(Ut?e.texStorage2D(s.TEXTURE_2D,1,Ct,Z.width,Z.height):e.texImage2D(s.TEXTURE_2D,0,Ct,Z.width,Z.height,0,_t,pt,null));else if(b.isDataTexture)if(Ht.length>0){Ut&&Zt&&e.texStorage2D(s.TEXTURE_2D,at,Ct,Ht[0].width,Ht[0].height);for(let j=0,nt=Ht.length;j<nt;j++)mt=Ht[j],Ut?X&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,mt.width,mt.height,_t,pt,mt.data):e.texImage2D(s.TEXTURE_2D,j,Ct,mt.width,mt.height,0,_t,pt,mt.data);b.generateMipmaps=!1}else Ut?(Zt&&e.texStorage2D(s.TEXTURE_2D,at,Ct,Z.width,Z.height),X&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Z.width,Z.height,_t,pt,Z.data)):e.texImage2D(s.TEXTURE_2D,0,Ct,Z.width,Z.height,0,_t,pt,Z.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ut&&Zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,Ct,Ht[0].width,Ht[0].height,Z.depth);for(let j=0,nt=Ht.length;j<nt;j++)if(mt=Ht[j],b.format!==mn)if(_t!==null)if(Ut){if(X)if(b.layerUpdates.size>0){let St=iu(mt.width,mt.height,b.format,b.type);for(let yt of b.layerUpdates){let qt=mt.data.subarray(yt*St/mt.data.BYTES_PER_ELEMENT,(yt+1)*St/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,yt,mt.width,mt.height,1,_t,qt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,mt.width,mt.height,Z.depth,_t,mt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,Ct,mt.width,mt.height,Z.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?X&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,mt.width,mt.height,Z.depth,_t,pt,mt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,j,Ct,mt.width,mt.height,Z.depth,0,_t,pt,mt.data)}else{Ut&&Zt&&e.texStorage2D(s.TEXTURE_2D,at,Ct,Ht[0].width,Ht[0].height);for(let j=0,nt=Ht.length;j<nt;j++)mt=Ht[j],b.format!==mn?_t!==null?Ut?X&&e.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,mt.width,mt.height,_t,mt.data):e.compressedTexImage2D(s.TEXTURE_2D,j,Ct,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?X&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,mt.width,mt.height,_t,pt,mt.data):e.texImage2D(s.TEXTURE_2D,j,Ct,mt.width,mt.height,0,_t,pt,mt.data)}else if(b.isDataArrayTexture)if(Ut){if(Zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,Ct,Z.width,Z.height,Z.depth),X)if(b.layerUpdates.size>0){let j=iu(Z.width,Z.height,b.format,b.type);for(let nt of b.layerUpdates){let St=Z.data.subarray(nt*j/Z.data.BYTES_PER_ELEMENT,(nt+1)*j/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,nt,Z.width,Z.height,1,_t,pt,St)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,_t,pt,Z.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ct,Z.width,Z.height,Z.depth,0,_t,pt,Z.data);else if(b.isData3DTexture)Ut?(Zt&&e.texStorage3D(s.TEXTURE_3D,at,Ct,Z.width,Z.height,Z.depth),X&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,_t,pt,Z.data)):e.texImage3D(s.TEXTURE_3D,0,Ct,Z.width,Z.height,Z.depth,0,_t,pt,Z.data);else if(b.isFramebufferTexture){if(Zt)if(Ut)e.texStorage2D(s.TEXTURE_2D,at,Ct,Z.width,Z.height);else{let j=Z.width,nt=Z.height;for(let St=0;St<at;St++)e.texImage2D(s.TEXTURE_2D,St,Ct,j,nt,0,_t,pt,null),j>>=1,nt>>=1}}else if(Ht.length>0){if(Ut&&Zt){let j=st(Ht[0]);e.texStorage2D(s.TEXTURE_2D,at,Ct,j.width,j.height)}for(let j=0,nt=Ht.length;j<nt;j++)mt=Ht[j],Ut?X&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,_t,pt,mt):e.texImage2D(s.TEXTURE_2D,j,Ct,_t,pt,mt);b.generateMipmaps=!1}else if(Ut){if(Zt){let j=st(Z);e.texStorage2D(s.TEXTURE_2D,at,Ct,j.width,j.height)}X&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t,pt,Z)}else e.texImage2D(s.TEXTURE_2D,0,Ct,_t,pt,Z);g(b)&&p(tt),vt.__version=Y.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function q(A,b,W){if(b.image.length!==6)return;let tt=Mt(A,b),rt=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+W);let Y=n.get(rt);if(rt.version!==Y.__version||tt===!0){e.activeTexture(s.TEXTURE0+W);let vt=ue.getPrimaries(ue.workingColorSpace),gt=b.colorSpace===xi?null:ue.getPrimaries(b.colorSpace),ut=b.colorSpace===xi||vt===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let wt=b.isCompressedTexture||b.image[0].isCompressedTexture,Z=b.image[0]&&b.image[0].isDataTexture,_t=[];for(let nt=0;nt<6;nt++)!wt&&!Z?_t[nt]=x(b.image[nt],!0,i.maxCubemapSize):_t[nt]=Z?b.image[nt].image:b.image[nt],_t[nt]=ht(b,_t[nt]);let pt=_t[0],Ct=r.convert(b.format,b.colorSpace),mt=r.convert(b.type),Ht=v(b.internalFormat,Ct,mt,b.colorSpace),Ut=b.isVideoTexture!==!0,Zt=Y.__version===void 0||tt===!0,X=rt.dataReady,at=R(b,pt);bt(s.TEXTURE_CUBE_MAP,b);let j;if(wt){Ut&&Zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,at,Ht,pt.width,pt.height);for(let nt=0;nt<6;nt++){j=_t[nt].mipmaps;for(let St=0;St<j.length;St++){let yt=j[St];b.format!==mn?Ct!==null?Ut?X&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St,0,0,yt.width,yt.height,Ct,yt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St,Ht,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?X&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St,0,0,yt.width,yt.height,Ct,mt,yt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St,Ht,yt.width,yt.height,0,Ct,mt,yt.data)}}}else{if(j=b.mipmaps,Ut&&Zt){j.length>0&&at++;let nt=st(_t[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,at,Ht,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(Z){Ut?X&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,_t[nt].width,_t[nt].height,Ct,mt,_t[nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Ht,_t[nt].width,_t[nt].height,0,Ct,mt,_t[nt].data);for(let St=0;St<j.length;St++){let qt=j[St].image[nt].image;Ut?X&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St+1,0,0,qt.width,qt.height,Ct,mt,qt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St+1,Ht,qt.width,qt.height,0,Ct,mt,qt.data)}}else{Ut?X&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ct,mt,_t[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Ht,Ct,mt,_t[nt]);for(let St=0;St<j.length;St++){let yt=j[St];Ut?X&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St+1,0,0,Ct,mt,yt.image[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St+1,Ht,Ct,mt,yt.image[nt])}}}g(b)&&p(s.TEXTURE_CUBE_MAP),Y.__version=rt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ot(A,b,W,tt,rt,Y){let vt=r.convert(W.format,W.colorSpace),gt=r.convert(W.type),ut=v(W.internalFormat,vt,gt,W.colorSpace),wt=n.get(b),Z=n.get(W);if(Z.__renderTarget=b,!wt.__hasExternalTextures){let _t=Math.max(1,b.width>>Y),pt=Math.max(1,b.height>>Y);rt===s.TEXTURE_3D||rt===s.TEXTURE_2D_ARRAY?e.texImage3D(rt,Y,ut,_t,pt,b.depth,0,vt,gt,null):e.texImage2D(rt,Y,ut,_t,pt,0,vt,gt,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),H(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,rt,Z.__webglTexture,0,k(b)):(rt===s.TEXTURE_2D||rt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,rt,Z.__webglTexture,Y),e.bindFramebuffer(s.FRAMEBUFFER,null)}function $(A,b,W){if(s.bindRenderbuffer(s.RENDERBUFFER,A),b.depthBuffer){let tt=b.depthTexture,rt=tt&&tt.isDepthTexture?tt.type:null,Y=y(b.stencilBuffer,rt),vt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=k(b);H(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,Y,b.width,b.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,Y,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Y,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,A)}else{let tt=b.textures;for(let rt=0;rt<tt.length;rt++){let Y=tt[rt],vt=r.convert(Y.format,Y.colorSpace),gt=r.convert(Y.type),ut=v(Y.internalFormat,vt,gt,Y.colorSpace),wt=k(b);W&&H(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,wt,ut,b.width,b.height):H(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,wt,ut,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,ut,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Rt(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(b.depthTexture);tt.__renderTarget=b,(!tt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),w(b.depthTexture,0);let rt=tt.__webglTexture,Y=k(b);if(b.depthTexture.format===_s)H(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0);else if(b.depthTexture.format===bs)H(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Tt(A){let b=n.get(A),W=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let tt=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),tt){let rt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,tt.removeEventListener("dispose",rt)};tt.addEventListener("dispose",rt),b.__depthDisposeCallback=rt}b.__boundDepthTexture=tt}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Rt(b.__webglFramebuffer,A)}else if(W){b.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[tt]),b.__webglDepthbuffer[tt]===void 0)b.__webglDepthbuffer[tt]=s.createRenderbuffer(),$(b.__webglDepthbuffer[tt],A,!1);else{let rt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),$(b.__webglDepthbuffer,A,!1);else{let tt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,rt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Bt(A,b,W){let tt=n.get(A);b!==void 0&&ot(tt.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&Tt(A)}function Kt(A){let b=A.texture,W=n.get(A),tt=n.get(b);A.addEventListener("dispose",C);let rt=A.textures,Y=A.isWebGLCubeRenderTarget===!0,vt=rt.length>1;if(vt||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=b.version,o.memory.textures++),Y){W.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[gt]=[];for(let ut=0;ut<b.mipmaps.length;ut++)W.__webglFramebuffer[gt][ut]=s.createFramebuffer()}else W.__webglFramebuffer[gt]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let gt=0;gt<b.mipmaps.length;gt++)W.__webglFramebuffer[gt]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(vt)for(let gt=0,ut=rt.length;gt<ut;gt++){let wt=n.get(rt[gt]);wt.__webglTexture===void 0&&(wt.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&H(A)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let gt=0;gt<rt.length;gt++){let ut=rt[gt];W.__webglColorRenderbuffer[gt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[gt]);let wt=r.convert(ut.format,ut.colorSpace),Z=r.convert(ut.type),_t=v(ut.internalFormat,wt,Z,ut.colorSpace,A.isXRRenderTarget===!0),pt=k(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,_t,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,W.__webglColorRenderbuffer[gt])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),$(W.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),bt(s.TEXTURE_CUBE_MAP,b);for(let gt=0;gt<6;gt++)if(b.mipmaps&&b.mipmaps.length>0)for(let ut=0;ut<b.mipmaps.length;ut++)ot(W.__webglFramebuffer[gt][ut],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ut);else ot(W.__webglFramebuffer[gt],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(b)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let gt=0,ut=rt.length;gt<ut;gt++){let wt=rt[gt],Z=n.get(wt);e.bindTexture(s.TEXTURE_2D,Z.__webglTexture),bt(s.TEXTURE_2D,wt),ot(W.__webglFramebuffer,A,wt,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,0),g(wt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let gt=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(gt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(gt,tt.__webglTexture),bt(gt,b),b.mipmaps&&b.mipmaps.length>0)for(let ut=0;ut<b.mipmaps.length;ut++)ot(W.__webglFramebuffer[ut],A,b,s.COLOR_ATTACHMENT0,gt,ut);else ot(W.__webglFramebuffer,A,b,s.COLOR_ATTACHMENT0,gt,0);g(b)&&p(gt),e.unbindTexture()}A.depthBuffer&&Tt(A)}function ft(A){let b=A.textures;for(let W=0,tt=b.length;W<tt;W++){let rt=b[W];if(g(rt)){let Y=_(A),vt=n.get(rt).__webglTexture;e.bindTexture(Y,vt),p(Y),e.unbindTexture()}}}let At=[],z=[];function Ot(A){if(A.samples>0){if(H(A)===!1){let b=A.textures,W=A.width,tt=A.height,rt=s.COLOR_BUFFER_BIT,Y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=n.get(A),gt=b.length>1;if(gt)for(let ut=0;ut<b.length;ut++)e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let ut=0;ut<b.length;ut++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(rt|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(rt|=s.STENCIL_BUFFER_BIT)),gt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,vt.__webglColorRenderbuffer[ut]);let wt=n.get(b[ut]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,wt,0)}s.blitFramebuffer(0,0,W,tt,0,0,W,tt,rt,s.NEAREST),c===!0&&(At.length=0,z.length=0,At.push(s.COLOR_ATTACHMENT0+ut),A.depthBuffer&&A.resolveDepthBuffer===!1&&(At.push(Y),z.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,At))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),gt)for(let ut=0;ut<b.length;ut++){e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,vt.__webglColorRenderbuffer[ut]);let wt=n.get(b[ut]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,wt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let b=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function k(A){return Math.min(i.maxSamples,A.samples)}function H(A){let b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function K(A){let b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function ht(A,b){let W=A.colorSpace,tt=A.format,rt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||W!==Vs&&W!==xi&&(ue.getTransfer(W)===ye?(tt!==mn||rt!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function st(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=V,this.setTexture2D=w,this.setTexture2DArray=T,this.setTexture3D=F,this.setTextureCube=D,this.rebindTextures=Bt,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=H}function mm(s,t){function e(n,i=xi){let r,o=ue.getTransfer(i);if(n===ri)return s.UNSIGNED_BYTE;if(n===Fl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ol)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ld)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ad)return s.BYTE;if(n===cd)return s.SHORT;if(n===dr)return s.UNSIGNED_SHORT;if(n===Nl)return s.INT;if(n===Ti)return s.UNSIGNED_INT;if(n===bn)return s.FLOAT;if(n===Rr)return s.HALF_FLOAT;if(n===hd)return s.ALPHA;if(n===ud)return s.RGB;if(n===mn)return s.RGBA;if(n===dd)return s.LUMINANCE;if(n===fd)return s.LUMINANCE_ALPHA;if(n===_s)return s.DEPTH_COMPONENT;if(n===bs)return s.DEPTH_STENCIL;if(n===Bl)return s.RED;if(n===Yo)return s.RED_INTEGER;if(n===pd)return s.RG;if(n===zl)return s.RG_INTEGER;if(n===kl)return s.RGBA_INTEGER;if(n===eo||n===no||n===io||n===so)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===rc||n===oc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===cc||n===lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===cc)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===bc||n===Sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ro||n===wc||n===Ec)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ro)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===md||n===Ac||n===Tc||n===Cc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Dc=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Rn=class extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ny={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ny)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Fy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Oy=`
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

}`,su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new ze,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xn({vertexShader:Fy,fragmentShader:Oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ru=class extends zn{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null,x=new su,g=e.getContextAttributes(),p=null,_=null,v=[],y=[],R=new Et,E=null,C=new Ue;C.viewport=new pe;let L=new Ue;L.viewport=new pe;let S=[C,L],M=new Dc,U=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let q=v[G];return q===void 0&&(q=new ao,v[G]=q),q.getTargetRaySpace()},this.getControllerGrip=function(G){let q=v[G];return q===void 0&&(q=new ao,v[G]=q),q.getGripSpace()},this.getHand=function(G){let q=v[G];return q===void 0&&(q=new ao,v[G]=q),q.getHandSpace()};function N(G){let q=y.indexOf(G.inputSource);if(q===-1)return;let ot=v[q];ot!==void 0&&(ot.update(G.inputSource,G.frame,l||o),ot.dispatchEvent({type:G.type,data:G.inputSource}))}function P(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",w);for(let G=0;G<v.length;G++){let q=y[G];q!==null&&(y[G]=null,v[G].disconnect(q))}U=null,V=null,x.reset(),t.setRenderTarget(p),f=null,u=null,d=null,i=null,_=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",P),i.addEventListener("inputsourceschange",w),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){let q={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,q),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Pn(f.framebufferWidth,f.framebufferHeight,{format:mn,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let q=null,ot=null,$=null;g.depth&&($=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=g.stencil?bs:_s,ot=g.stencil?Ms:Ti);let Rt={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(Rt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Pn(u.textureWidth,u.textureHeight,{format:mn,type:ri,depthTexture:new So(u.textureWidth,u.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Mt.setContext(i),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function w(G){for(let q=0;q<G.removed.length;q++){let ot=G.removed[q],$=y.indexOf(ot);$>=0&&(y[$]=null,v[$].disconnect(ot))}for(let q=0;q<G.added.length;q++){let ot=G.added[q],$=y.indexOf(ot);if($===-1){for(let Tt=0;Tt<v.length;Tt++)if(Tt>=y.length){y.push(ot),$=Tt;break}else if(y[Tt]===null){y[Tt]=ot,$=Tt;break}if($===-1)break}let Rt=v[$];Rt&&Rt.connect(ot)}}let T=new O,F=new O;function D(G,q,ot){T.setFromMatrixPosition(q.matrixWorld),F.setFromMatrixPosition(ot.matrixWorld);let $=T.distanceTo(F),Rt=q.projectionMatrix.elements,Tt=ot.projectionMatrix.elements,Bt=Rt[14]/(Rt[10]-1),Kt=Rt[14]/(Rt[10]+1),ft=(Rt[9]+1)/Rt[5],At=(Rt[9]-1)/Rt[5],z=(Rt[8]-1)/Rt[0],Ot=(Tt[8]+1)/Tt[0],k=Bt*z,H=Bt*Ot,K=$/(-z+Ot),ht=K*-z;if(q.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(ht),G.translateZ(K),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Rt[10]===-1)G.projectionMatrix.copy(q.projectionMatrix),G.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let st=Bt+K,A=Kt+K,b=k-ht,W=H+($-ht),tt=ft*Kt/A*st,rt=At*Kt/A*st;G.projectionMatrix.makePerspective(b,W,tt,rt,st,A),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function B(G,q){q===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(q.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let q=G.near,ot=G.far;x.texture!==null&&(x.depthNear>0&&(q=x.depthNear),x.depthFar>0&&(ot=x.depthFar)),M.near=L.near=C.near=q,M.far=L.far=C.far=ot,(U!==M.near||V!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),U=M.near,V=M.far),C.layers.mask=G.layers.mask|2,L.layers.mask=G.layers.mask|4,M.layers.mask=C.layers.mask|L.layers.mask;let $=G.parent,Rt=M.cameras;B(M,$);for(let Tt=0;Tt<Rt.length;Tt++)B(Rt[Tt],$);Rt.length===2?D(M,C,L):M.projectionMatrix.copy(C.projectionMatrix),J(G,M,$)};function J(G,q,ot){ot===null?G.matrix.copy(q.matrixWorld):(G.matrix.copy(ot.matrixWorld),G.matrix.invert(),G.matrix.multiply(q.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(q.projectionMatrix),G.projectionMatrixInverse.copy(q.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=fr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(G){c=G,u!==null&&(u.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let dt=null;function bt(G,q){if(h=q.getViewerPose(l||o),m=q,h!==null){let ot=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let $=!1;ot.length!==M.cameras.length&&(M.cameras.length=0,$=!0);for(let Tt=0;Tt<ot.length;Tt++){let Bt=ot[Tt],Kt=null;if(f!==null)Kt=f.getViewport(Bt);else{let At=d.getViewSubImage(u,Bt);Kt=At.viewport,Tt===0&&(t.setRenderTargetTextures(_,At.colorTexture,u.ignoreDepthValues?void 0:At.depthStencilTexture),t.setRenderTarget(_))}let ft=S[Tt];ft===void 0&&(ft=new Ue,ft.layers.enable(Tt),ft.viewport=new pe,S[Tt]=ft),ft.matrix.fromArray(Bt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(Bt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Tt===0&&(M.matrix.copy(ft.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),$===!0&&M.cameras.push(ft)}let Rt=i.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){let Tt=d.getDepthInformation(ot[0]);Tt&&Tt.isValid&&Tt.texture&&x.init(t,Tt,i.renderState)}}for(let ot=0;ot<v.length;ot++){let $=y[ot],Rt=v[ot];$!==null&&Rt!==void 0&&Rt.update($,q,l||o)}dt&&dt(G,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),m=null}let Mt=new hm;Mt.setAnimationLoop(bt),this.setAnimationLoop=function(G){dt=G},this.dispose=function(){}}},is=new Ln,By=new Qt;function zy(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,cm(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,_,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===gn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===gn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),v=_.envMap,y=_.envMapRotation;v&&(g.envMap.value=v,is.copy(y),is.x*=-1,is.y*=-1,is.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),g.envMapRotation.value.setFromMatrix4(By.makeRotationFromEuler(is)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ky(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let y=v.program;n.uniformBlockBinding(_,y)}function l(_,v){let y=i[_.id];y===void 0&&(m(_),y=h(_),i[_.id]=y,_.addEventListener("dispose",g));let R=v.program;n.updateUBOMapping(_,R);let E=t.render.frame;r[_.id]!==E&&(u(_),r[_.id]=E)}function h(_){let v=d();_.__bindingPointIndex=v;let y=s.createBuffer(),R=_.__size,E=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,R,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,y),y}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let v=i[_.id],y=_.uniforms,R=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let E=0,C=y.length;E<C;E++){let L=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,M=L.length;S<M;S++){let U=L[S];if(f(U,E,S,R)===!0){let V=U.__offset,N=Array.isArray(U.value)?U.value:[U.value],P=0;for(let w=0;w<N.length;w++){let T=N[w],F=x(T);typeof T=="number"||typeof T=="boolean"?(U.__data[0]=T,s.bufferSubData(s.UNIFORM_BUFFER,V+P,U.__data)):T.isMatrix3?(U.__data[0]=T.elements[0],U.__data[1]=T.elements[1],U.__data[2]=T.elements[2],U.__data[3]=0,U.__data[4]=T.elements[3],U.__data[5]=T.elements[4],U.__data[6]=T.elements[5],U.__data[7]=0,U.__data[8]=T.elements[6],U.__data[9]=T.elements[7],U.__data[10]=T.elements[8],U.__data[11]=0):(T.toArray(U.__data,P),P+=F.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,V,U.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,v,y,R){let E=_.value,C=v+"_"+y;if(R[C]===void 0)return typeof E=="number"||typeof E=="boolean"?R[C]=E:R[C]=E.clone(),!0;{let L=R[C];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return R[C]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function m(_){let v=_.uniforms,y=0,R=16;for(let C=0,L=v.length;C<L;C++){let S=Array.isArray(v[C])?v[C]:[v[C]];for(let M=0,U=S.length;M<U;M++){let V=S[M],N=Array.isArray(V.value)?V.value:[V.value];for(let P=0,w=N.length;P<w;P++){let T=N[P],F=x(T),D=y%R,B=D%F.boundary,J=D+B;y+=B,J!==0&&R-J<F.storage&&(y+=R-J),V.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=y,y+=F.storage}}}let E=y%R;return E>0&&(y+=R-E),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Ao=class{constructor(t={}){let{canvas:e=om(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this.toneMapping=bi,this.toneMappingExposure=1;let y=this,R=!1,E=0,C=0,L=null,S=-1,M=null,U=new pe,V=new pe,N=null,P=new zt(0),w=0,T=e.width,F=e.height,D=1,B=null,J=null,dt=new pe(0,0,T,F),bt=new pe(0,0,T,F),Mt=!1,G=new As,q=!1,ot=!1,$=new Qt,Rt=new Qt,Tt=new O,Bt=new pe,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function At(){return L===null?D:1}let z=n;function Ot(I,Q){return e.getContext(I,Q)}try{let I={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",yt,!1),z===null){let Q="webgl2";if(z=Ot(Q,I),z===null)throw Ot(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let k,H,K,ht,st,A,b,W,tt,rt,Y,vt,gt,ut,wt,Z,_t,pt,Ct,mt,Ht,Ut,Zt,X;function at(){k=new Q_(z),k.init(),Ut=new mm(z,k),H=new Y_(z,k,t,Ut),K=new Cy(z,k),H.reverseDepthBuffer&&u&&K.buffers.depth.setReversed(!0),ht=new nv(z),st=new my,A=new Dy(z,k,K,st,H,Ut,ht),b=new J_(y),W=new j_(y),tt=new lg(z),Zt=new X_(z,tt),rt=new tv(z,tt,ht,Zt),Y=new sv(z,rt,tt,ht),Ct=new iv(z,H,A),Z=new Z_(st),vt=new py(y,b,W,k,H,Zt,Z),gt=new zy(y,st),ut=new xy,wt=new Sy(k),pt=new W_(y,b,W,K,Y,f,c),_t=new Ay(y,Y,H),X=new ky(z,ht,H,K),mt=new q_(z,k,ht),Ht=new ev(z,k,ht),ht.programs=vt.programs,y.capabilities=H,y.extensions=k,y.properties=st,y.renderLists=ut,y.shadowMap=_t,y.state=K,y.info=ht}at();let j=new ru(y,z);this.xr=j,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let I=k.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=k.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(I){I!==void 0&&(D=I,this.setSize(T,F,!1))},this.getSize=function(I){return I.set(T,F)},this.setSize=function(I,Q,ct=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=I,F=Q,e.width=Math.floor(I*D),e.height=Math.floor(Q*D),ct===!0&&(e.style.width=I+"px",e.style.height=Q+"px"),this.setViewport(0,0,I,Q)},this.getDrawingBufferSize=function(I){return I.set(T*D,F*D).floor()},this.setDrawingBufferSize=function(I,Q,ct){T=I,F=Q,D=ct,e.width=Math.floor(I*ct),e.height=Math.floor(Q*ct),this.setViewport(0,0,I,Q)},this.getCurrentViewport=function(I){return I.copy(U)},this.getViewport=function(I){return I.copy(dt)},this.setViewport=function(I,Q,ct,lt){I.isVector4?dt.set(I.x,I.y,I.z,I.w):dt.set(I,Q,ct,lt),K.viewport(U.copy(dt).multiplyScalar(D).round())},this.getScissor=function(I){return I.copy(bt)},this.setScissor=function(I,Q,ct,lt){I.isVector4?bt.set(I.x,I.y,I.z,I.w):bt.set(I,Q,ct,lt),K.scissor(V.copy(bt).multiplyScalar(D).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(I){K.setScissorTest(Mt=I)},this.setOpaqueSort=function(I){B=I},this.setTransparentSort=function(I){J=I},this.getClearColor=function(I){return I.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor.apply(pt,arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha.apply(pt,arguments)},this.clear=function(I=!0,Q=!0,ct=!0){let lt=0;if(I){let et=!1;if(L!==null){let It=L.texture.format;et=It===kl||It===zl||It===Yo}if(et){let It=L.texture.type,Nt=It===ri||It===Ti||It===dr||It===Ms||It===Fl||It===Ol,kt=pt.getClearColor(),Gt=pt.getClearAlpha(),te=kt.r,ee=kt.g,Yt=kt.b;Nt?(m[0]=te,m[1]=ee,m[2]=Yt,m[3]=Gt,z.clearBufferuiv(z.COLOR,0,m)):(x[0]=te,x[1]=ee,x[2]=Yt,x[3]=Gt,z.clearBufferiv(z.COLOR,0,x))}else lt|=z.COLOR_BUFFER_BIT}Q&&(lt|=z.DEPTH_BUFFER_BIT),ct&&(lt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),ut.dispose(),wt.dispose(),st.dispose(),b.dispose(),W.dispose(),Y.dispose(),Zt.dispose(),X.dispose(),vt.dispose(),j.dispose(),j.removeEventListener("sessionstart",$e),j.removeEventListener("sessionend",We),Xe.stop()};function nt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let I=ht.autoReset,Q=_t.enabled,ct=_t.autoUpdate,lt=_t.needsUpdate,et=_t.type;at(),ht.autoReset=I,_t.enabled=Q,_t.autoUpdate=ct,_t.needsUpdate=lt,_t.type=et}function yt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function qt(I){let Q=I.target;Q.removeEventListener("dispose",qt),jt(Q)}function jt(I){le(I),st.remove(I)}function le(I){let Q=st.get(I).programs;Q!==void 0&&(Q.forEach(function(ct){vt.releaseProgram(ct)}),I.isShaderMaterial&&vt.releaseShaderCache(I))}this.renderBufferDirect=function(I,Q,ct,lt,et,It){Q===null&&(Q=Kt);let Nt=et.isMesh&&et.matrixWorld.determinant()<0,kt=vn(I,Q,ct,lt,et);K.setMaterial(lt,Nt);let Gt=ct.index,te=1;if(lt.wireframe===!0){if(Gt=rt.getWireframeAttribute(ct),Gt===void 0)return;te=2}let ee=ct.drawRange,Yt=ct.attributes.position,de=ee.start*te,_e=(ee.start+ee.count)*te;It!==null&&(de=Math.max(de,It.start*te),_e=Math.min(_e,(It.start+It.count)*te)),Gt!==null?(de=Math.max(de,0),_e=Math.min(_e,Gt.count)):Yt!=null&&(de=Math.max(de,0),_e=Math.min(_e,Yt.count));let ve=_e-de;if(ve<0||ve===1/0)return;Zt.setup(et,lt,kt,ct,Gt);let Qe,fe=mt;if(Gt!==null&&(Qe=tt.get(Gt),fe=Ht,fe.setIndex(Qe)),et.isMesh)lt.wireframe===!0?(K.setLineWidth(lt.wireframeLinewidth*At()),fe.setMode(z.LINES)):fe.setMode(z.TRIANGLES);else if(et.isLine){let Jt=lt.linewidth;Jt===void 0&&(Jt=1),K.setLineWidth(Jt*At()),et.isLineSegments?fe.setMode(z.LINES):et.isLineLoop?fe.setMode(z.LINE_LOOP):fe.setMode(z.LINE_STRIP)}else et.isPoints?fe.setMode(z.POINTS):et.isSprite&&fe.setMode(z.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)fe.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(k.get("WEBGL_multi_draw"))fe.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let Jt=et._multiDrawStarts,it=et._multiDrawCounts,xt=et._multiDrawCount,Lt=Gt?tt.get(Gt).bytesPerElement:1,$t=st.get(lt).currentProgram.getUniforms();for(let he=0;he<xt;he++)$t.setValue(z,"_gl_DrawID",he),fe.render(Jt[he]/Lt,it[he])}else if(et.isInstancedMesh)fe.renderInstances(de,ve,et.count);else if(ct.isInstancedBufferGeometry){let Jt=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,it=Math.min(ct.instanceCount,Jt);fe.renderInstances(de,ve,it)}else fe.render(de,ve)};function Dt(I,Q,ct){I.transparent===!0&&I.side===Cn&&I.forceSinglePass===!1?(I.side=gn,I.needsUpdate=!0,we(I,Q,ct),I.side=Ei,I.needsUpdate=!0,we(I,Q,ct),I.side=Cn):we(I,Q,ct)}this.compile=function(I,Q,ct=null){ct===null&&(ct=I),p=wt.get(ct),p.init(Q),v.push(p),ct.traverseVisible(function(et){et.isLight&&et.layers.test(Q.layers)&&(p.pushLight(et),et.castShadow&&p.pushShadow(et))}),I!==ct&&I.traverseVisible(function(et){et.isLight&&et.layers.test(Q.layers)&&(p.pushLight(et),et.castShadow&&p.pushShadow(et))}),p.setupLights();let lt=new Set;return I.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let It=et.material;if(It)if(Array.isArray(It))for(let Nt=0;Nt<It.length;Nt++){let kt=It[Nt];Dt(kt,ct,et),lt.add(kt)}else Dt(It,ct,et),lt.add(It)}),v.pop(),p=null,lt},this.compileAsync=function(I,Q,ct=null){let lt=this.compile(I,Q,ct);return new Promise(et=>{function It(){if(lt.forEach(function(Nt){st.get(Nt).currentProgram.isReady()&&lt.delete(Nt)}),lt.size===0){et(I);return}setTimeout(It,10)}k.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let se=null;function Te(I){se&&se(I)}function $e(){Xe.stop()}function We(){Xe.start()}let Xe=new hm;Xe.setAnimationLoop(Te),typeof self<"u"&&Xe.setContext(self),this.setAnimationLoop=function(I){se=I,j.setAnimationLoop(I),I===null?Xe.stop():Xe.start()},j.addEventListener("sessionstart",$e),j.addEventListener("sessionend",We),this.render=function(I,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(Q),Q=j.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,Q,L),p=wt.get(I,v.length),p.init(Q),v.push(p),Rt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),G.setFromProjectionMatrix(Rt),ot=this.localClippingEnabled,q=Z.init(this.clippingPlanes,ot),g=ut.get(I,_.length),g.init(),_.push(g),j.enabled===!0&&j.isPresenting===!0){let It=y.xr.getDepthSensingMesh();It!==null&&Ke(It,Q,-1/0,y.sortObjects)}Ke(I,Q,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(B,J),ft=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,ft&&pt.addToRenderList(g,I),this.info.render.frame++,q===!0&&Z.beginShadows();let ct=p.state.shadowsArray;_t.render(ct,I,Q),q===!0&&Z.endShadows(),this.info.autoReset===!0&&this.info.reset();let lt=g.opaque,et=g.transmissive;if(p.setupLights(),Q.isArrayCamera){let It=Q.cameras;if(et.length>0)for(let Nt=0,kt=It.length;Nt<kt;Nt++){let Gt=It[Nt];je(lt,et,I,Gt)}ft&&pt.render(I);for(let Nt=0,kt=It.length;Nt<kt;Nt++){let Gt=It[Nt];_n(g,I,Gt,Gt.viewport)}}else et.length>0&&je(lt,et,I,Q),ft&&pt.render(I),_n(g,I,Q);L!==null&&(A.updateMultisampleRenderTarget(L),A.updateRenderTargetMipmap(L)),I.isScene===!0&&I.onAfterRender(y,I,Q),Zt.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],q===!0&&Z.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Ke(I,Q,ct,lt){if(I.visible===!1)return;if(I.layers.test(Q.layers)){if(I.isGroup)ct=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Q);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||G.intersectsSprite(I)){lt&&Bt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Rt);let Nt=Y.update(I),kt=I.material;kt.visible&&g.push(I,Nt,kt,ct,Bt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||G.intersectsObject(I))){let Nt=Y.update(I),kt=I.material;if(lt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Bt.copy(I.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Bt.copy(Nt.boundingSphere.center)),Bt.applyMatrix4(I.matrixWorld).applyMatrix4(Rt)),Array.isArray(kt)){let Gt=Nt.groups;for(let te=0,ee=Gt.length;te<ee;te++){let Yt=Gt[te],de=kt[Yt.materialIndex];de&&de.visible&&g.push(I,Nt,de,ct,Bt.z,Yt)}}else kt.visible&&g.push(I,Nt,kt,ct,Bt.z,null)}}let It=I.children;for(let Nt=0,kt=It.length;Nt<kt;Nt++)Ke(It[Nt],Q,ct,lt)}function _n(I,Q,ct,lt){let et=I.opaque,It=I.transmissive,Nt=I.transparent;p.setupLightsView(ct),q===!0&&Z.setGlobalState(y.clippingPlanes,ct),lt&&K.viewport(U.copy(lt)),et.length>0&&Hn(et,Q,ct),It.length>0&&Hn(It,Q,ct),Nt.length>0&&Hn(Nt,Q,ct),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function je(I,Q,ct,lt){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[lt.id]===void 0&&(p.state.transmissionRenderTarget[lt.id]=new Pn(1,1,{generateMipmaps:!0,type:k.has("EXT_color_buffer_half_float")||k.has("EXT_color_buffer_float")?Rr:ri,minFilter:ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let It=p.state.transmissionRenderTarget[lt.id],Nt=lt.viewport||U;It.setSize(Nt.z,Nt.w);let kt=y.getRenderTarget();y.setRenderTarget(It),y.getClearColor(P),w=y.getClearAlpha(),w<1&&y.setClearColor(16777215,.5),y.clear(),ft&&pt.render(ct);let Gt=y.toneMapping;y.toneMapping=bi;let te=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),p.setupLightsView(lt),q===!0&&Z.setGlobalState(y.clippingPlanes,lt),Hn(I,ct,lt),A.updateMultisampleRenderTarget(It),A.updateRenderTargetMipmap(It),k.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Yt=0,de=Q.length;Yt<de;Yt++){let _e=Q[Yt],ve=_e.object,Qe=_e.geometry,fe=_e.material,Jt=_e.group;if(fe.side===Cn&&ve.layers.test(lt.layers)){let it=fe.side;fe.side=gn,fe.needsUpdate=!0,Se(ve,ct,lt,Qe,fe,Jt),fe.side=it,fe.needsUpdate=!0,ee=!0}}ee===!0&&(A.updateMultisampleRenderTarget(It),A.updateRenderTargetMipmap(It))}y.setRenderTarget(kt),y.setClearColor(P,w),te!==void 0&&(lt.viewport=te),y.toneMapping=Gt}function Hn(I,Q,ct){let lt=Q.isScene===!0?Q.overrideMaterial:null;for(let et=0,It=I.length;et<It;et++){let Nt=I[et],kt=Nt.object,Gt=Nt.geometry,te=lt===null?Nt.material:lt,ee=Nt.group;kt.layers.test(ct.layers)&&Se(kt,Q,ct,Gt,te,ee)}}function Se(I,Q,ct,lt,et,It){I.onBeforeRender(y,Q,ct,lt,et,It),I.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),et.onBeforeRender(y,Q,ct,lt,I,It),et.transparent===!0&&et.side===Cn&&et.forceSinglePass===!1?(et.side=gn,et.needsUpdate=!0,y.renderBufferDirect(ct,Q,lt,et,I,It),et.side=Ei,et.needsUpdate=!0,y.renderBufferDirect(ct,Q,lt,et,I,It),et.side=Cn):y.renderBufferDirect(ct,Q,lt,et,I,It),I.onAfterRender(y,Q,ct,lt,et,It)}function we(I,Q,ct){Q.isScene!==!0&&(Q=Kt);let lt=st.get(I),et=p.state.lights,It=p.state.shadowsArray,Nt=et.state.version,kt=vt.getParameters(I,et.state,It,Q,ct),Gt=vt.getProgramCacheKey(kt),te=lt.programs;lt.environment=I.isMeshStandardMaterial?Q.environment:null,lt.fog=Q.fog,lt.envMap=(I.isMeshStandardMaterial?W:b).get(I.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&I.envMap===null?Q.environmentRotation:I.envMapRotation,te===void 0&&(I.addEventListener("dispose",qt),te=new Map,lt.programs=te);let ee=te.get(Gt);if(ee!==void 0){if(lt.currentProgram===ee&&lt.lightsStateVersion===Nt)return ae(I,kt),ee}else kt.uniforms=vt.getUniforms(I),I.onBeforeCompile(kt,y),ee=vt.acquireProgram(kt,Gt),te.set(Gt,ee),lt.uniforms=kt.uniforms;let Yt=lt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Yt.clippingPlanes=Z.uniform),ae(I,kt),lt.needsLights=un(I),lt.lightsStateVersion=Nt,lt.needsLights&&(Yt.ambientLightColor.value=et.state.ambient,Yt.lightProbe.value=et.state.probe,Yt.directionalLights.value=et.state.directional,Yt.directionalLightShadows.value=et.state.directionalShadow,Yt.spotLights.value=et.state.spot,Yt.spotLightShadows.value=et.state.spotShadow,Yt.rectAreaLights.value=et.state.rectArea,Yt.ltc_1.value=et.state.rectAreaLTC1,Yt.ltc_2.value=et.state.rectAreaLTC2,Yt.pointLights.value=et.state.point,Yt.pointLightShadows.value=et.state.pointShadow,Yt.hemisphereLights.value=et.state.hemi,Yt.directionalShadowMap.value=et.state.directionalShadowMap,Yt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Yt.spotShadowMap.value=et.state.spotShadowMap,Yt.spotLightMatrix.value=et.state.spotLightMatrix,Yt.spotLightMap.value=et.state.spotLightMap,Yt.pointShadowMap.value=et.state.pointShadowMap,Yt.pointShadowMatrix.value=et.state.pointShadowMatrix),lt.currentProgram=ee,lt.uniformsList=null,ee}function Ce(I){if(I.uniformsList===null){let Q=I.currentProgram.getUniforms();I.uniformsList=ur.seqWithValue(Q.seq,I.uniforms)}return I.uniformsList}function ae(I,Q){let ct=st.get(I);ct.outputColorSpace=Q.outputColorSpace,ct.batching=Q.batching,ct.batchingColor=Q.batchingColor,ct.instancing=Q.instancing,ct.instancingColor=Q.instancingColor,ct.instancingMorph=Q.instancingMorph,ct.skinning=Q.skinning,ct.morphTargets=Q.morphTargets,ct.morphNormals=Q.morphNormals,ct.morphColors=Q.morphColors,ct.morphTargetsCount=Q.morphTargetsCount,ct.numClippingPlanes=Q.numClippingPlanes,ct.numIntersection=Q.numClipIntersection,ct.vertexAlphas=Q.vertexAlphas,ct.vertexTangents=Q.vertexTangents,ct.toneMapping=Q.toneMapping}function vn(I,Q,ct,lt,et){Q.isScene!==!0&&(Q=Kt),A.resetTextureUnits();let It=Q.fog,Nt=lt.isMeshStandardMaterial?Q.environment:null,kt=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Vs,Gt=(lt.isMeshStandardMaterial?W:b).get(lt.envMap||Nt),te=lt.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,ee=!!ct.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Yt=!!ct.morphAttributes.position,de=!!ct.morphAttributes.normal,_e=!!ct.morphAttributes.color,ve=bi;lt.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ve=y.toneMapping);let Qe=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,fe=Qe!==void 0?Qe.length:0,Jt=st.get(lt),it=p.state.lights;if(q===!0&&(ot===!0||I!==M)){let Ee=I===M&&lt.id===S;Z.setState(lt,I,Ee)}let xt=!1;lt.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==it.state.version||Jt.outputColorSpace!==kt||et.isBatchedMesh&&Jt.batching===!1||!et.isBatchedMesh&&Jt.batching===!0||et.isBatchedMesh&&Jt.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&Jt.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&Jt.instancing===!1||!et.isInstancedMesh&&Jt.instancing===!0||et.isSkinnedMesh&&Jt.skinning===!1||!et.isSkinnedMesh&&Jt.skinning===!0||et.isInstancedMesh&&Jt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Jt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Jt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Jt.instancingMorph===!1&&et.morphTexture!==null||Jt.envMap!==Gt||lt.fog===!0&&Jt.fog!==It||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==Z.numPlanes||Jt.numIntersection!==Z.numIntersection)||Jt.vertexAlphas!==te||Jt.vertexTangents!==ee||Jt.morphTargets!==Yt||Jt.morphNormals!==de||Jt.morphColors!==_e||Jt.toneMapping!==ve||Jt.morphTargetsCount!==fe)&&(xt=!0):(xt=!0,Jt.__version=lt.version);let Lt=Jt.currentProgram;xt===!0&&(Lt=we(lt,Q,et));let $t=!1,he=!1,Oe=!1,Wt=Lt.getUniforms(),ce=Jt.uniforms;if(K.useProgram(Lt.program)&&($t=!0,he=!0,Oe=!0),lt.id!==S&&(S=lt.id,he=!0),$t||M!==I){K.buffers.depth.getReversed()?($.copy(I.projectionMatrix),H0($),G0($),Wt.setValue(z,"projectionMatrix",$)):Wt.setValue(z,"projectionMatrix",I.projectionMatrix),Wt.setValue(z,"viewMatrix",I.matrixWorldInverse);let tn=Wt.map.cameraPosition;tn!==void 0&&tn.setValue(z,Tt.setFromMatrixPosition(I.matrixWorld)),H.logarithmicDepthBuffer&&Wt.setValue(z,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Wt.setValue(z,"isOrthographic",I.isOrthographicCamera===!0),M!==I&&(M=I,he=!0,Oe=!0)}if(et.isSkinnedMesh){Wt.setOptional(z,et,"bindMatrix"),Wt.setOptional(z,et,"bindMatrixInverse");let Ee=et.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),Wt.setValue(z,"boneTexture",Ee.boneTexture,A))}et.isBatchedMesh&&(Wt.setOptional(z,et,"batchingTexture"),Wt.setValue(z,"batchingTexture",et._matricesTexture,A),Wt.setOptional(z,et,"batchingIdTexture"),Wt.setValue(z,"batchingIdTexture",et._indirectTexture,A),Wt.setOptional(z,et,"batchingColorTexture"),et._colorsTexture!==null&&Wt.setValue(z,"batchingColorTexture",et._colorsTexture,A));let Xt=ct.morphAttributes;if((Xt.position!==void 0||Xt.normal!==void 0||Xt.color!==void 0)&&Ct.update(et,ct,Lt),(he||Jt.receiveShadow!==et.receiveShadow)&&(Jt.receiveShadow=et.receiveShadow,Wt.setValue(z,"receiveShadow",et.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(ce.envMap.value=Gt,ce.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&Q.environment!==null&&(ce.envMapIntensity.value=Q.environmentIntensity),he&&(Wt.setValue(z,"toneMappingExposure",y.toneMappingExposure),Jt.needsLights&&ke(ce,Oe),It&&lt.fog===!0&&gt.refreshFogUniforms(ce,It),gt.refreshMaterialUniforms(ce,lt,D,F,p.state.transmissionRenderTarget[I.id]),ur.upload(z,Ce(Jt),ce,A)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(ur.upload(z,Ce(Jt),ce,A),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Wt.setValue(z,"center",et.center),Wt.setValue(z,"modelViewMatrix",et.modelViewMatrix),Wt.setValue(z,"normalMatrix",et.normalMatrix),Wt.setValue(z,"modelMatrix",et.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){let Ee=lt.uniformsGroups;for(let tn=0,on=Ee.length;tn<on;tn++){let En=Ee[tn];X.update(En,Lt),X.bind(En,Lt)}}return Lt}function ke(I,Q){I.ambientLightColor.needsUpdate=Q,I.lightProbe.needsUpdate=Q,I.directionalLights.needsUpdate=Q,I.directionalLightShadows.needsUpdate=Q,I.pointLights.needsUpdate=Q,I.pointLightShadows.needsUpdate=Q,I.spotLights.needsUpdate=Q,I.spotLightShadows.needsUpdate=Q,I.rectAreaLights.needsUpdate=Q,I.hemisphereLights.needsUpdate=Q}function un(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(I,Q,ct){st.get(I.texture).__webglTexture=Q,st.get(I.depthTexture).__webglTexture=ct;let lt=st.get(I);lt.__hasExternalTextures=!0,lt.__autoAllocateDepthBuffer=ct===void 0,lt.__autoAllocateDepthBuffer||k.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),lt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,Q){let ct=st.get(I);ct.__webglFramebuffer=Q,ct.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(I,Q=0,ct=0){L=I,E=Q,C=ct;let lt=!0,et=null,It=!1,Nt=!1;if(I){let Gt=st.get(I);if(Gt.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(z.FRAMEBUFFER,null),lt=!1;else if(Gt.__webglFramebuffer===void 0)A.setupRenderTarget(I);else if(Gt.__hasExternalTextures)A.rebindTextures(I,st.get(I.texture).__webglTexture,st.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Yt=I.depthTexture;if(Gt.__boundDepthTexture!==Yt){if(Yt!==null&&st.has(Yt)&&(I.width!==Yt.image.width||I.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(I)}}let te=I.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Nt=!0);let ee=st.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ee[Q])?et=ee[Q][ct]:et=ee[Q],It=!0):I.samples>0&&A.useMultisampledRTT(I)===!1?et=st.get(I).__webglMultisampledFramebuffer:Array.isArray(ee)?et=ee[ct]:et=ee,U.copy(I.viewport),V.copy(I.scissor),N=I.scissorTest}else U.copy(dt).multiplyScalar(D).floor(),V.copy(bt).multiplyScalar(D).floor(),N=Mt;if(K.bindFramebuffer(z.FRAMEBUFFER,et)&&lt&&K.drawBuffers(I,et),K.viewport(U),K.scissor(V),K.setScissorTest(N),It){let Gt=st.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Gt.__webglTexture,ct)}else if(Nt){let Gt=st.get(I.texture),te=Q||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gt.__webglTexture,ct||0,te)}S=-1},this.readRenderTargetPixels=function(I,Q,ct,lt,et,It,Nt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=st.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Nt!==void 0&&(kt=kt[Nt]),kt){K.bindFramebuffer(z.FRAMEBUFFER,kt);try{let Gt=I.texture,te=Gt.format,ee=Gt.type;if(!H.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!H.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=I.width-lt&&ct>=0&&ct<=I.height-et&&z.readPixels(Q,ct,lt,et,Ut.convert(te),Ut.convert(ee),It)}finally{let Gt=L!==null?st.get(L).__webglFramebuffer:null;K.bindFramebuffer(z.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(I,Q,ct,lt,et,It,Nt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=st.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Nt!==void 0&&(kt=kt[Nt]),kt){let Gt=I.texture,te=Gt.format,ee=Gt.type;if(!H.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!H.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=I.width-lt&&ct>=0&&ct<=I.height-et){K.bindFramebuffer(z.FRAMEBUFFER,kt);let Yt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Yt),z.bufferData(z.PIXEL_PACK_BUFFER,It.byteLength,z.STREAM_READ),z.readPixels(Q,ct,lt,et,Ut.convert(te),Ut.convert(ee),0);let de=L!==null?st.get(L).__webglFramebuffer:null;K.bindFramebuffer(z.FRAMEBUFFER,de);let _e=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await V0(z,_e,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Yt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,It),z.deleteBuffer(Yt),z.deleteSync(_e),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Q=null,ct=0){I.isTexture!==!0&&(Kr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,I=arguments[1]);let lt=Math.pow(2,-ct),et=Math.floor(I.image.width*lt),It=Math.floor(I.image.height*lt),Nt=Q!==null?Q.x:0,kt=Q!==null?Q.y:0;A.setTexture2D(I,0),z.copyTexSubImage2D(z.TEXTURE_2D,ct,0,0,Nt,kt,et,It),K.unbindTexture()},this.copyTextureToTexture=function(I,Q,ct=null,lt=null,et=0){I.isTexture!==!0&&(Kr("WebGLRenderer: copyTextureToTexture function signature has changed."),lt=arguments[0]||null,I=arguments[1],Q=arguments[2],et=arguments[3]||0,ct=null);let It,Nt,kt,Gt,te,ee,Yt,de,_e,ve=I.isCompressedTexture?I.mipmaps[et]:I.image;ct!==null?(It=ct.max.x-ct.min.x,Nt=ct.max.y-ct.min.y,kt=ct.isBox3?ct.max.z-ct.min.z:1,Gt=ct.min.x,te=ct.min.y,ee=ct.isBox3?ct.min.z:0):(It=ve.width,Nt=ve.height,kt=ve.depth||1,Gt=0,te=0,ee=0),lt!==null?(Yt=lt.x,de=lt.y,_e=lt.z):(Yt=0,de=0,_e=0);let Qe=Ut.convert(Q.format),fe=Ut.convert(Q.type),Jt;Q.isData3DTexture?(A.setTexture3D(Q,0),Jt=z.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(A.setTexture2DArray(Q,0),Jt=z.TEXTURE_2D_ARRAY):(A.setTexture2D(Q,0),Jt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Q.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Q.unpackAlignment);let it=z.getParameter(z.UNPACK_ROW_LENGTH),xt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Lt=z.getParameter(z.UNPACK_SKIP_PIXELS),$t=z.getParameter(z.UNPACK_SKIP_ROWS),he=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,ve.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ve.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Gt),z.pixelStorei(z.UNPACK_SKIP_ROWS,te),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ee);let Oe=I.isDataArrayTexture||I.isData3DTexture,Wt=Q.isDataArrayTexture||Q.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let ce=st.get(I),Xt=st.get(Q),Ee=st.get(ce.__renderTarget),tn=st.get(Xt.__renderTarget);K.bindFramebuffer(z.READ_FRAMEBUFFER,Ee.__webglFramebuffer),K.bindFramebuffer(z.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let on=0;on<kt;on++)Oe&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,st.get(I).__webglTexture,et,ee+on),I.isDepthTexture?(Wt&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,st.get(Q).__webglTexture,et,_e+on),z.blitFramebuffer(Gt,te,It,Nt,Yt,de,It,Nt,z.DEPTH_BUFFER_BIT,z.NEAREST)):Wt?z.copyTexSubImage3D(Jt,et,Yt,de,_e+on,Gt,te,It,Nt):z.copyTexSubImage2D(Jt,et,Yt,de,_e+on,Gt,te,It,Nt);K.bindFramebuffer(z.READ_FRAMEBUFFER,null),K.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Wt?I.isDataTexture||I.isData3DTexture?z.texSubImage3D(Jt,et,Yt,de,_e,It,Nt,kt,Qe,fe,ve.data):Q.isCompressedArrayTexture?z.compressedTexSubImage3D(Jt,et,Yt,de,_e,It,Nt,kt,Qe,ve.data):z.texSubImage3D(Jt,et,Yt,de,_e,It,Nt,kt,Qe,fe,ve):I.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,et,Yt,de,It,Nt,Qe,fe,ve.data):I.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,et,Yt,de,ve.width,ve.height,Qe,ve.data):z.texSubImage2D(z.TEXTURE_2D,et,Yt,de,It,Nt,Qe,fe,ve);z.pixelStorei(z.UNPACK_ROW_LENGTH,it),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Lt),z.pixelStorei(z.UNPACK_SKIP_ROWS,$t),z.pixelStorei(z.UNPACK_SKIP_IMAGES,he),et===0&&Q.generateMipmaps&&z.generateMipmap(Jt),K.unbindTexture()},this.copyTextureToTexture3D=function(I,Q,ct=null,lt=null,et=0){return I.isTexture!==!0&&(Kr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ct=arguments[0]||null,lt=arguments[1]||null,I=arguments[2],Q=arguments[3],et=arguments[4]||0),Kr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,Q,ct,lt,et)},this.initRenderTarget=function(I){st.get(I).__webglFramebuffer===void 0&&A.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?A.setTextureCube(I,0):I.isData3DTexture?A.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?A.setTexture2DArray(I,0):A.setTexture2D(I,0),K.unbindTexture()},this.resetState=function(){E=0,C=0,L=null,K.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}},Nc=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Fc=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vr=class extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},yr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xo,this.updateRanges=[],this.version=0,this.uuid=In()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new O,Ts=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array),r=re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},To=class extends Je{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},er,Gr=new O,nr=new O,ir=new O,sr=new Et,Wr=new Et,gm=new Qt,ba=new O,Xr=new O,Sa=new O,Ef=new Et,Mh=new Et,Af=new Et,Oc=class extends ge{constructor(t=new To){if(super(),this.isSprite=!0,this.type="Sprite",er===void 0){er=new ie;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new yr(e,5);er.setIndex([0,1,2,0,2,3]),er.setAttribute("position",new Ts(n,3,0,!1)),er.setAttribute("uv",new Ts(n,2,3,!1))}this.geometry=er,this.material=t,this.center=new Et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),nr.setFromMatrixScale(this.matrixWorld),gm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ir.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&nr.multiplyScalar(-ir.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;wa(ba.set(-.5,-.5,0),ir,o,nr,i,r),wa(Xr.set(.5,-.5,0),ir,o,nr,i,r),wa(Sa.set(.5,.5,0),ir,o,nr,i,r),Ef.set(0,0),Mh.set(1,0),Af.set(1,1);let a=t.ray.intersectTriangle(ba,Xr,Sa,!1,Gr);if(a===null&&(wa(Xr.set(-.5,.5,0),ir,o,nr,i,r),Mh.set(0,1),a=t.ray.intersectTriangle(ba,Sa,Xr,!1,Gr),a===null))return;let c=t.ray.origin.distanceTo(Gr);c<t.near||c>t.far||e.push({distance:c,point:Gr.clone(),uv:ei.getInterpolation(Gr,ba,Xr,Sa,Ef,Mh,Af,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function wa(s,t,e,n,i,r){sr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Wr.x=r*sr.x-i*sr.y,Wr.y=i*sr.x+r*sr.y):Wr.copy(sr),s.copy(t),s.x+=Wr.x,s.y+=Wr.y,s.applyMatrix4(gm)}var Ea=new O,Tf=new O,Bc=class extends ge{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Ea.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(Ea);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Ea.setFromMatrixPosition(t.matrixWorld),Tf.setFromMatrixPosition(this.matrixWorld);let n=Ea.distanceTo(Tf)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let o=e[i].distance;if(e[i].object.visible&&(o-=o*e[i].hysteresis),n>=o)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let o=n[i];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}},Cf=new O,Rf=new pe,If=new pe,Vy=new O,Pf=new Qt,Aa=new O,bh=new Ze,Lf=new Qt,Sh=new ki,Mr=class extends be{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=kh,this.bindMatrix=new Qt,this.bindMatrixInverse=new Qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ve),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Aa),this.boundingBox.expandByPoint(Aa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ze),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Aa),this.boundingSphere.expandByPoint(Aa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bh.copy(this.boundingSphere),bh.applyMatrix4(i),t.ray.intersectsSphere(bh)!==!1&&(Lf.copy(i).invert(),Sh.copy(t.ray).applyMatrix4(Lf),!(this.boundingBox!==null&&Sh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Sh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new pe,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===kh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Rf.fromBufferAttribute(i.attributes.skinIndex,t),If.fromBufferAttribute(i.attributes.skinWeight,t),Cf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=If.getComponent(r);if(o!==0){let a=Rf.getComponent(r);Pf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Vy.copy(Cf).applyMatrix4(Pf),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Cs=class extends ge{constructor(){super(),this.isBone=!0,this.type="Bone"}},Bn=class extends ze{constructor(t=null,e=1,n=1,i,r,o,a,c,l=en,h=en,d,u){super(null,o,a,c,l,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Uf=new Qt,Hy=new Qt,br=class s{constructor(t=[],e=[]){this.uuid=In(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Hy;Uf.multiplyMatrices(a,e[r]),Uf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Bn(e,t,t,mn,bn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Cs),this.bones.push(o),this.boneInverses.push(new Qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},Hi=class extends xe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rr=new Qt,Df=new Qt,Ta=[],Nf=new Ve,Gy=new Qt,qr=new be,Yr=new Ze,zc=class extends be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Gy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ve),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),Nf.copy(t.boundingBox).applyMatrix4(rr),this.boundingBox.union(Nf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ze),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),Yr.copy(t.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),t.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,rr),Df.multiplyMatrices(n,rr),qr.matrixWorld=Df,qr.raycast(t,Ta);for(let o=0,a=Ta.length;o<a;o++){let c=Ta[o];c.instanceId=r,c.object=this,e.push(c)}Ta.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bn(new Float32Array(i*this.count),i,this.count,Bl,bn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};function wh(s,t){return s-t}function Wy(s,t){return s.z-t.z}function Xy(s,t){return t.z-s.z}var ou=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},yn=new Qt,qy=new zt(1,1,1),Eh=new As,Ca=new Ve,ss=new Ze,Zr=new O,Ff=new O,Yy=new O,Ah=new ou,ln=new be,Ra=[];function Zy(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)t.setComponent(r+e,o,s.getComponent(r,o))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function rs(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var kc=class extends be{get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}constructor(t,e,n=e*2,i){super(new ie,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Bn(e,t,t,mn,bn);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new Bn(e,t,t,Yo,Ti);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Bn(e,t,t,mn,bn);n.colorSpace=ue.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:c,normalized:l}=o,h=new a.constructor(n*c),d=new xe(h,c,l);e.setAttribute(r,d)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new xe(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ve);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,yn),this.getBoundingBoxAt(r,Ca).applyMatrix4(yn),t.union(Ca)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ze);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,yn),this.getBoundingSphereAt(r,ss).applyMatrix4(yn),t.union(ss)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(wh),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;yn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(qy.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(wh),c=this._availableGeometryIds.shift(),r[c]=i):(c=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(c,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,c}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(i&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let d=e.getAttribute(h),u=n.getAttribute(h);Zy(d,u,c);let f=d.itemSize;for(let m=d.count,x=l;m<x;m++){let g=c+m;for(let p=0;p<f;p++)u.setComponent(g,p,0)}u.needsUpdate=!0,u.addUpdateRange(c*f,l*f)}if(i){let h=a.indexStart,d=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let u=0;u<o.count;u++)r.setX(h+u,c+o.getX(u));for(let u=o.count,f=d;u<f;u++)r.setX(h+u,c);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){let e=this._instanceInfo;return t>=e.length||e[t].active===!1?this:(e[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this)}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let c=i[o],l=n[c];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==e){let{indexStart:h,vertexStart:d,reservedIndexCount:u}=l,f=r.index,m=f.array,x=t-d;for(let g=h;g<h+u;g++)m[g]=m[g]+x;f.array.copyWithin(e,h,h+u),f.addUpdateRange(e,u),l.indexStart=e}e+=l.reservedIndexCount}if(l.vertexStart!==t){let{vertexStart:h,reservedVertexCount:d}=l,u=r.attributes;for(let f in u){let m=u[f],{array:x,itemSize:g}=m;x.copyWithin(t*g,h*g,(h+d)*g),m.addUpdateRange(t*g,d*g)}l.vertexStart=t}t+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart,this._nextIndexStart=r.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new Ve,o=n.index,a=n.attributes.position;for(let c=i.start,l=i.start+i.count;c<l;c++){let h=c;o&&(h=o.getX(h)),r.expandByPoint(Zr.fromBufferAttribute(a,h))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new Ze;this.getBoundingBoxAt(t,Ca),Ca.getCenter(r.center);let o=n.index,a=n.attributes.position,c=0;for(let l=i.start,h=i.start+i.count;l<h;l++){let d=l;o&&(d=o.getX(d)),Zr.fromBufferAttribute(a,d),c=Math.max(c,r.center.distanceToSquared(Zr))}r.radius=Math.sqrt(c),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){let n=this._instanceInfo,i=this._matricesTexture,r=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?this:(e.toArray(r,t*16),i.needsUpdate=!0,this)}getMatrixAt(t,e){let n=this._instanceInfo,i=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?null:e.fromArray(i,t*16)}setColorAt(t,e){this._colorsTexture===null&&this._initColorsTexture();let n=this._colorsTexture,i=this._colorsTexture.image.data,r=this._instanceInfo;return t>=r.length||r[t].active===!1?this:(e.toArray(i,t*4),n.needsUpdate=!0,this)}getColorAt(t,e){let n=this._colorsTexture.image.data,i=this._instanceInfo;return t>=i.length||i[t].active===!1?null:e.fromArray(n,t*4)}setVisibleAt(t,e){let n=this._instanceInfo;return t>=n.length||n[t].active===!1||n[t].visible===e?this:(n[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){let e=this._instanceInfo;return t>=e.length||e[t].active===!1?!1:e[t].visible}setGeometryIdAt(t,e){let n=this._instanceInfo,i=this._geometryInfo;return t>=n.length||n[t].active===!1||e>=i.length||i[e].active===!1?null:(n[t].geometryIndex=e,this)}getGeometryIdAt(t){let e=this._instanceInfo;return t>=e.length||e[t].active===!1?-1:e[t].geometryIndex}getGeometryRangeAt(t,e={}){if(t<0||t>=this._geometryCount)return null;let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(wh);e[e.length-1]===n.length;)n.pop(),e.pop();if(t<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);rs(this._multiDrawCounts,i),rs(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=t;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),rs(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),rs(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),rs(c.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new ie,this._initializeGeometry(r));let o=this.geometry;r.index&&rs(r.index.array,o.index.array);for(let a in r.attributes)rs(r.attributes[a].array,o.attributes[a].array)}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;ln.material=this.material,ln.geometry.index=o.index,ln.geometry.attributes=o.attributes,ln.geometry.boundingBox===null&&(ln.geometry.boundingBox=new Ve),ln.geometry.boundingSphere===null&&(ln.geometry.boundingSphere=new Ze);for(let a=0,c=n.length;a<c;a++){if(!n[a].visible||!n[a].active)continue;let l=n[a].geometryIndex,h=i[l];ln.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,ln.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,ln.geometry.boundingBox),this.getBoundingSphereAt(l,ln.geometry.boundingSphere),ln.raycast(t,Ra);for(let d=0,u=Ra.length;d<u;d++){let f=Ra[d];f.object=this,f.batchId=a,e.push(f)}Ra.length=0}ln.material=null,ln.geometry.index=null,ln.geometry.attributes={},ln.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._geometryCount=t._geometryCount,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(t,e,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,d=this._geometryInfo,u=this.perObjectFrustumCulled,f=this._indirectTexture,m=f.image.data;u&&(yn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),Eh.setFromProjectionMatrix(yn,t.coordinateSystem));let x=0;if(this.sortObjects){yn.copy(this.matrixWorld).invert(),Zr.setFromMatrixPosition(n.matrixWorld).applyMatrix4(yn),Ff.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(yn);for(let _=0,v=c.length;_<v;_++)if(c[_].visible&&c[_].active){let y=c[_].geometryIndex;this.getMatrixAt(_,yn),this.getBoundingSphereAt(y,ss).applyMatrix4(yn);let R=!1;if(u&&(R=!Eh.intersectsSphere(ss)),!R){let E=d[y],C=Yy.subVectors(ss.center,Zr).dot(Ff);Ah.push(E.start,E.count,C,_)}}let g=Ah.list,p=this.customSort;p===null?g.sort(r.transparent?Xy:Wy):p.call(this,g,n);for(let _=0,v=g.length;_<v;_++){let y=g[_];l[x]=y.start*a,h[x]=y.count,m[x]=y.index,x++}Ah.reset()}else for(let g=0,p=c.length;g<p;g++)if(c[g].visible&&c[g].active){let _=c[g].geometryIndex,v=!1;if(u&&(this.getMatrixAt(g,yn),this.getBoundingSphereAt(_,ss).applyMatrix4(yn),v=!Eh.intersectsSphere(ss)),!v){let y=d[_];l[x]=y.start*a,h[x]=y.count,m[x]=g,x++}}f.needsUpdate=!0,this._multiDrawCount=x,this._visibilityChanged=!1}onBeforeShadow(t,e,n,i,r,o){this.onBeforeRender(t,null,i,r,o)}},sn=class extends Je{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Vc=new O,Hc=new O,Of=new Qt,Jr=new ki,Ia=new Ze,Th=new O,Bf=new O,ai=class extends ge{constructor(t=new ie,e=new sn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Vc.fromBufferAttribute(e,i-1),Hc.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Vc.distanceTo(Hc);t.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(i),Ia.radius+=r,t.ray.intersectsSphere(Ia)===!1)return;Of.copy(i).invert(),Jr.copy(t.ray).applyMatrix4(Of);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=h.getX(x),_=h.getX(x+1),v=Pa(this,t,Jr,c,p,_);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=Pa(this,t,Jr,c,x,g);p&&e.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=Pa(this,t,Jr,c,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Pa(this,t,Jr,c,m-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pa(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(Vc.fromBufferAttribute(o,i),Hc.fromBufferAttribute(o,r),e.distanceSqToSegment(Vc,Hc,Th,Bf)>n)return;Th.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Th);if(!(c<t.near||c>t.far))return{distance:c,point:Bf.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var zf=new O,kf=new O,kn=class extends ai{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)zf.fromBufferAttribute(e,i),kf.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+zf.distanceTo(kf);t.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Gc=class extends ai{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Co=class extends Je{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vf=new Qt,au=new ki,La=new Ze,Ua=new O,Wc=class extends ge{constructor(t=new ie,e=new Co){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(i),La.radius+=r,t.ray.intersectsSphere(La)===!1)return;Vf.copy(i).invert(),au.copy(t.ray).applyMatrix4(Vf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=u,x=f;m<x;m++){let g=l.getX(m);Ua.fromBufferAttribute(d,g),Hf(Ua,g,c,i,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,x=f;m<x;m++)Ua.fromBufferAttribute(d,m),Hf(Ua,m,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hf(s,t,e,n,i,r,o){let a=au.distanceSqToPoint(s);if(a<e){let c=new O;au.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var cu=class extends ze{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isVideoTexture=!0,this.minFilter=o!==void 0?o:Ne,this.magFilter=r!==void 0?r:Ne,this.generateMipmaps=!1;let h=this;function d(){h.needsUpdate=!0,t.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback(d)}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}},lu=class extends ze{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=en,this.minFilter=en,this.generateMipmaps=!1,this.needsUpdate=!0}},Sr=class extends ze{constructor(t,e,n,i,r,o,a,c,l,h,d,u){super(null,o,a,c,l,h,i,r,d,u),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},hu=class extends Sr{constructor(t,e,n,i,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=On,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},uu=class extends Sr{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Ai),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},du=class extends ze{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new Et:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new O,i=[],r=[],o=[],a=new O,c=new Qt;for(let f=0;f<=t;f++){let m=f/t;i[f]=this.getTangentAt(m,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Le(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Le(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},wr=class extends Un{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Et){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xc=class extends wr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yd(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Da=new O,Ch=new yd,Rh=new yd,Ih=new yd,qc=class extends Un{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new O){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Da.subVectors(i[0],i[1]).add(i[0]),l=Da);let d=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Da.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Da),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Ch.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,x,g),Rh.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,x,g),Ih.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Ch.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Rh.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Ih.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Ch.calc(c),Rh.calc(c),Ih.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new O().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gf(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function Jy(s,t){let e=1-s;return e*e*t}function $y(s,t){return 2*(1-s)*s*t}function Ky(s,t){return s*s*t}function co(s,t,e,n){return Jy(s,t)+$y(s,e)+Ky(s,n)}function jy(s,t){let e=1-s;return e*e*e*t}function Qy(s,t){let e=1-s;return 3*e*e*s*t}function t1(s,t){return 3*(1-s)*s*s*t}function e1(s,t){return s*s*s*t}function lo(s,t,e,n,i){return jy(s,t)+Qy(s,e)+t1(s,n)+e1(s,i)}var Ro=class extends Un{constructor(t=new Et,e=new Et,n=new Et,i=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Et){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lo(t,i.x,r.x,o.x,a.x),lo(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Er=class extends Un{constructor(t=new O,e=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new O){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lo(t,i.x,r.x,o.x,a.x),lo(t,i.y,r.y,o.y,a.y),lo(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Io=class extends Un{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yc=class extends Un{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends Un{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(co(t,i.x,r.x,o.x),co(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends Un{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(co(t,i.x,r.x,o.x),co(t,i.y,r.y,o.y),co(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Gf(a,c.x,l.x,h.x,d.x),Gf(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Et().fromArray(i))}return this}},Zc=Object.freeze({__proto__:null,ArcCurve:Xc,CatmullRomCurve3:qc,CubicBezierCurve:Ro,CubicBezierCurve3:Er,EllipseCurve:wr,LineCurve:Io,LineCurve3:Yc,QuadraticBezierCurve:Po,QuadraticBezierCurve3:Lo,SplineCurve:Uo}),Jc=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Zc[i.type]().fromJSON(i))}return this}},Rs=class extends Jc{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Io(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Po(this.currentPoint.clone(),new Et(t,e),new Et(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Ro(this.currentPoint.clone(),new Et(t,e),new Et(n,i),new Et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Uo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new wr(t,e,n,i,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Do=class s extends ie{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Le(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,d=new O,u=new Et,f=new O,m=new O,x=new O,g=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let _=0;_<=e;_++){let v=n+_*h*i,y=Math.sin(v),R=Math.cos(v);for(let E=0;E<=t.length-1;E++){d.x=t[E].x*y,d.y=t[E].y,d.z=t[E].x*R,o.push(d.x,d.y,d.z),u.x=_/e,u.y=E/(t.length-1),a.push(u.x,u.y);let C=c[3*E+0]*y,L=c[3*E+1],S=c[3*E+0]*R;l.push(C,L,S)}}for(let _=0;_<e;_++)for(let v=0;v<t.length-1;v++){let y=v+_*t.length,R=y,E=y+t.length,C=y+t.length+1,L=y+1;r.push(R,E,L),r.push(C,L,E)}this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("uv",new Vt(a,2)),this.setAttribute("normal",new Vt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},$c=class s extends Do{constructor(t=1,e=1,n=4,i=8){let r=new Rs;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}},Is=class s extends ie{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new O,h=new Et;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ar=class s extends ie{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,x=[],g=n/2,p=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(f,2));function _(){let y=new O,R=new O,E=0,C=(e-t)/n;for(let L=0;L<=r;L++){let S=[],M=L/r,U=M*(e-t)+t;for(let V=0;V<=i;V++){let N=V/i,P=N*c+a,w=Math.sin(P),T=Math.cos(P);R.x=U*w,R.y=-M*n+g,R.z=U*T,d.push(R.x,R.y,R.z),y.set(w,C,T).normalize(),u.push(y.x,y.y,y.z),f.push(N,1-M),S.push(m++)}x.push(S)}for(let L=0;L<i;L++)for(let S=0;S<r;S++){let M=x[S][L],U=x[S+1][L],V=x[S+1][L+1],N=x[S][L+1];(t>0||S!==0)&&(h.push(M,U,N),E+=3),(e>0||S!==r-1)&&(h.push(U,V,N),E+=3)}l.addGroup(p,E,0),p+=E}function v(y){let R=m,E=new Et,C=new O,L=0,S=y===!0?t:e,M=y===!0?1:-1;for(let V=1;V<=i;V++)d.push(0,g*M,0),u.push(0,M,0),f.push(.5,.5),m++;let U=m;for(let V=0;V<=i;V++){let P=V/i*c+a,w=Math.cos(P),T=Math.sin(P);C.x=S*T,C.y=g*M,C.z=S*w,d.push(C.x,C.y,C.z),u.push(0,M,0),E.x=w*.5+.5,E.y=T*.5*M+.5,f.push(E.x,E.y),m++}for(let V=0;V<i;V++){let N=R+V,P=U+V;y===!0?h.push(P,P+1,N):h.push(P+1,P,N),L+=3}l.addGroup(p,L,y===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Kc=class s extends Ar{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gi=class s extends ie{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new O,y=new O,R=new O;for(let E=0;E<e.length;E+=3)f(e[E+0],v),f(e[E+1],y),f(e[E+2],R),c(v,y,R,_)}function c(_,v,y,R){let E=R+1,C=[];for(let L=0;L<=E;L++){C[L]=[];let S=_.clone().lerp(y,L/E),M=v.clone().lerp(y,L/E),U=E-L;for(let V=0;V<=U;V++)V===0&&L===E?C[L][V]=S:C[L][V]=S.clone().lerp(M,V/U)}for(let L=0;L<E;L++)for(let S=0;S<2*(E-L)-1;S++){let M=Math.floor(S/2);S%2===0?(u(C[L][M+1]),u(C[L+1][M]),u(C[L][M])):(u(C[L][M+1]),u(C[L+1][M+1]),u(C[L+1][M]))}}function l(_){let v=new O;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new O;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=g(_)/2/Math.PI+.5,R=p(_)/Math.PI+.5;o.push(y,1-R)}m(),d()}function d(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],R=o[_+4],E=Math.max(v,y,R),C=Math.min(v,y,R);E>.9&&C<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),R<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,v){let y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function m(){let _=new O,v=new O,y=new O,R=new O,E=new Et,C=new Et,L=new Et;for(let S=0,M=0;S<r.length;S+=9,M+=6){_.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),E.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),L.set(o[M+4],o[M+5]),R.copy(_).add(v).add(y).divideScalar(3);let U=g(R);x(E,M+0,_,U),x(C,M+2,v,U),x(L,M+4,y,U)}}function x(_,v,y,R){R<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=R/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},jc=class s extends Gi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Na=new O,Fa=new O,Ph=new O,Oa=new ei,Qc=class extends ie{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(vs*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:x,b:g,c:p}=Oa;if(x.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Oa.getNormal(Ph),d[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,d[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,d[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let _=0;_<3;_++){let v=(_+1)%3,y=d[_],R=d[v],E=Oa[h[_]],C=Oa[h[v]],L=`${y}_${R}`,S=`${R}_${y}`;S in u&&u[S]?(Ph.dot(u[S].normal)<=r&&(f.push(E.x,E.y,E.z),f.push(C.x,C.y,C.z)),u[S]=null):L in u||(u[L]={index0:l[_],index1:l[v],normal:Ph.clone()})}}for(let m in u)if(u[m]){let{index0:x,index1:g}=u[m];Na.fromBufferAttribute(a,x),Fa.fromBufferAttribute(a,g),f.push(Na.x,Na.y,Na.z),f.push(Fa.x,Fa.y,Fa.z)}this.setAttribute("position",new Vt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},wi=class extends Rs{constructor(t){super(t),this.uuid=In(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Rs().fromJSON(i))}return this}},n1={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=xm(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,d,u,f;if(n&&(r=a1(s,t,r,e)),s.length>80*e){a=l=s[0],c=h=s[1];for(let m=e;m<i;m+=e)d=s[m],u=s[m+1],d<a&&(a=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return No(r,o,e,a,c,f,0),o}};function xm(s,t,e,n,i){let r,o;if(i===_1(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Wf(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Wf(r,s[r],s[r+1],o);return o&&Gl(o,o.next)&&(Oo(o),o=o.next),o}function Ps(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Gl(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Oo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function No(s,t,e,n,i,r,o){if(!s)return;!o&&r&&d1(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?s1(s,n,i,r):i1(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),Oo(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=r1(Ps(s),t,e),No(s,t,e,n,i,r,2)):o===2&&o1(s,t,e,n,i,r):No(Ps(s),t,e,n,i,r,1);break}}}function i1(s){let t=s.prev,e=s,n=s.next;if(Ie(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,u=i>r?i>o?i:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&lr(i,a,r,c,o,l,m.x,m.y)&&Ie(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function s1(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ie(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,d=r.y,u=o.y,f=a<c?a<l?a:l:c<l?c:l,m=h<d?h<u?h:u:d<u?d:u,x=a>c?a>l?a:l:c>l?c:l,g=h>d?h>u?h:u:d>u?d:u,p=fu(f,m,t,e,n),_=fu(x,g,t,e,n),v=s.prevZ,y=s.nextZ;for(;v&&v.z>=p&&y&&y.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&lr(a,h,c,d,l,u,v.x,v.y)&&Ie(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&lr(a,h,c,d,l,u,y.x,y.y)&&Ie(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&lr(a,h,c,d,l,u,v.x,v.y)&&Ie(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&lr(a,h,c,d,l,u,y.x,y.y)&&Ie(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function r1(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Gl(i,r)&&_m(i,n,n.next,r)&&Fo(i,r)&&Fo(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Oo(n),Oo(n.next),n=s=r),n=n.next}while(n!==s);return Ps(n)}function o1(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&m1(o,a)){let c=vm(o,a);o=Ps(o,o.next),c=Ps(c,c.next),No(o,t,e,n,i,r,0),No(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function a1(s,t,e,n){let i=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=xm(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(p1(l));for(i.sort(c1),r=0;r<i.length;r++)e=l1(i[r],e);return e}function c1(s,t){return s.x-t.x}function l1(s,t){let e=h1(s,t);if(!e)return t;let n=vm(e,s);return Ps(n,n.next),Ps(e,e.next)}function h1(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,c=i.x,l=i.y,h=1/0,d;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&lr(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Fo(e,s)&&(d<h||d===h&&(e.x>i.x||e.x===i.x&&u1(i,e)))&&(i=e,h=d)),e=e.next;while(e!==a);return i}function u1(s,t){return Ie(s.prev,s,t.prev)<0&&Ie(t.next,s,s.next)<0}function d1(s,t,e,n){let i=s;do i.z===0&&(i.z=fu(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,f1(i)}function f1(s){let t,e,n,i,r,o,a,c,l=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(o>1);return s}function fu(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function p1(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function lr(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function m1(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!g1(s,t)&&(Fo(s,t)&&Fo(t,s)&&x1(s,t)&&(Ie(s.prev,s,t.prev)||Ie(s,t.prev,t))||Gl(s,t)&&Ie(s.prev,s,s.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Gl(s,t){return s.x===t.x&&s.y===t.y}function _m(s,t,e,n){let i=za(Ie(s,t,e)),r=za(Ie(s,t,n)),o=za(Ie(e,n,s)),a=za(Ie(e,n,t));return!!(i!==r&&o!==a||i===0&&Ba(s,e,t)||r===0&&Ba(s,n,t)||o===0&&Ba(e,s,n)||a===0&&Ba(e,t,n))}function Ba(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function za(s){return s>0?1:s<0?-1:0}function g1(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&_m(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Fo(s,t){return Ie(s.prev,s,s.next)<0?Ie(s,t,s.next)>=0&&Ie(s,s.prev,t)>=0:Ie(s,t,s.prev)<0||Ie(s,s.next,t)<0}function x1(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function vm(s,t){let e=new pu(s.i,s.x,s.y),n=new pu(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Wf(s,t,e,n){let i=new pu(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Oo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function pu(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function _1(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var si=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Xf(t),qf(n,t);let o=t.length;e.forEach(Xf);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,qf(n,e[c]);let a=n1.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Xf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function qf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var tl=class s extends ie{constructor(t=new wi([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Vt(i,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:v1,v,y=!1,R,E,C,L;p&&(v=p.getSpacedPoints(h),y=!0,u=!1,R=p.computeFrenetFrames(h,!1),E=new O,C=new O,L=new O),u||(g=0,f=0,m=0,x=0);let S=a.extractPoints(l),M=S.shape,U=S.holes;if(!si.isClockWise(M)){M=M.reverse();for(let ft=0,At=U.length;ft<At;ft++){let z=U[ft];si.isClockWise(z)&&(U[ft]=z.reverse())}}let N=si.triangulateShape(M,U),P=M;for(let ft=0,At=U.length;ft<At;ft++){let z=U[ft];M=M.concat(z)}function w(ft,At,z){return At||console.error("THREE.ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(At,z)}let T=M.length,F=N.length;function D(ft,At,z){let Ot,k,H,K=ft.x-At.x,ht=ft.y-At.y,st=z.x-ft.x,A=z.y-ft.y,b=K*K+ht*ht,W=K*A-ht*st;if(Math.abs(W)>Number.EPSILON){let tt=Math.sqrt(b),rt=Math.sqrt(st*st+A*A),Y=At.x-ht/tt,vt=At.y+K/tt,gt=z.x-A/rt,ut=z.y+st/rt,wt=((gt-Y)*A-(ut-vt)*st)/(K*A-ht*st);Ot=Y+K*wt-ft.x,k=vt+ht*wt-ft.y;let Z=Ot*Ot+k*k;if(Z<=2)return new Et(Ot,k);H=Math.sqrt(Z/2)}else{let tt=!1;K>Number.EPSILON?st>Number.EPSILON&&(tt=!0):K<-Number.EPSILON?st<-Number.EPSILON&&(tt=!0):Math.sign(ht)===Math.sign(A)&&(tt=!0),tt?(Ot=-ht,k=K,H=Math.sqrt(b)):(Ot=K,k=ht,H=Math.sqrt(b/2))}return new Et(Ot/H,k/H)}let B=[];for(let ft=0,At=P.length,z=At-1,Ot=ft+1;ft<At;ft++,z++,Ot++)z===At&&(z=0),Ot===At&&(Ot=0),B[ft]=D(P[ft],P[z],P[Ot]);let J=[],dt,bt=B.concat();for(let ft=0,At=U.length;ft<At;ft++){let z=U[ft];dt=[];for(let Ot=0,k=z.length,H=k-1,K=Ot+1;Ot<k;Ot++,H++,K++)H===k&&(H=0),K===k&&(K=0),dt[Ot]=D(z[Ot],z[H],z[K]);J.push(dt),bt=bt.concat(dt)}for(let ft=0;ft<g;ft++){let At=ft/g,z=f*Math.cos(At*Math.PI/2),Ot=m*Math.sin(At*Math.PI/2)+x;for(let k=0,H=P.length;k<H;k++){let K=w(P[k],B[k],Ot);$(K.x,K.y,-z)}for(let k=0,H=U.length;k<H;k++){let K=U[k];dt=J[k];for(let ht=0,st=K.length;ht<st;ht++){let A=w(K[ht],dt[ht],Ot);$(A.x,A.y,-z)}}}let Mt=m+x;for(let ft=0;ft<T;ft++){let At=u?w(M[ft],bt[ft],Mt):M[ft];y?(C.copy(R.normals[0]).multiplyScalar(At.x),E.copy(R.binormals[0]).multiplyScalar(At.y),L.copy(v[0]).add(C).add(E),$(L.x,L.y,L.z)):$(At.x,At.y,0)}for(let ft=1;ft<=h;ft++)for(let At=0;At<T;At++){let z=u?w(M[At],bt[At],Mt):M[At];y?(C.copy(R.normals[ft]).multiplyScalar(z.x),E.copy(R.binormals[ft]).multiplyScalar(z.y),L.copy(v[ft]).add(C).add(E),$(L.x,L.y,L.z)):$(z.x,z.y,d/h*ft)}for(let ft=g-1;ft>=0;ft--){let At=ft/g,z=f*Math.cos(At*Math.PI/2),Ot=m*Math.sin(At*Math.PI/2)+x;for(let k=0,H=P.length;k<H;k++){let K=w(P[k],B[k],Ot);$(K.x,K.y,d+z)}for(let k=0,H=U.length;k<H;k++){let K=U[k];dt=J[k];for(let ht=0,st=K.length;ht<st;ht++){let A=w(K[ht],dt[ht],Ot);y?$(A.x,A.y+v[h-1].y,v[h-1].x+z):$(A.x,A.y,d+z)}}}G(),q();function G(){let ft=i.length/3;if(u){let At=0,z=T*At;for(let Ot=0;Ot<F;Ot++){let k=N[Ot];Rt(k[2]+z,k[1]+z,k[0]+z)}At=h+g*2,z=T*At;for(let Ot=0;Ot<F;Ot++){let k=N[Ot];Rt(k[0]+z,k[1]+z,k[2]+z)}}else{for(let At=0;At<F;At++){let z=N[At];Rt(z[2],z[1],z[0])}for(let At=0;At<F;At++){let z=N[At];Rt(z[0]+T*h,z[1]+T*h,z[2]+T*h)}}n.addGroup(ft,i.length/3-ft,0)}function q(){let ft=i.length/3,At=0;ot(P,At),At+=P.length;for(let z=0,Ot=U.length;z<Ot;z++){let k=U[z];ot(k,At),At+=k.length}n.addGroup(ft,i.length/3-ft,1)}function ot(ft,At){let z=ft.length;for(;--z>=0;){let Ot=z,k=z-1;k<0&&(k=ft.length-1);for(let H=0,K=h+g*2;H<K;H++){let ht=T*H,st=T*(H+1),A=At+Ot+ht,b=At+k+ht,W=At+k+st,tt=At+Ot+st;Tt(A,b,W,tt)}}}function $(ft,At,z){c.push(ft),c.push(At),c.push(z)}function Rt(ft,At,z){Bt(ft),Bt(At),Bt(z);let Ot=i.length/3,k=_.generateTopUV(n,i,Ot-3,Ot-2,Ot-1);Kt(k[0]),Kt(k[1]),Kt(k[2])}function Tt(ft,At,z,Ot){Bt(ft),Bt(At),Bt(Ot),Bt(At),Bt(z),Bt(Ot);let k=i.length/3,H=_.generateSideWallUV(n,i,k-6,k-3,k-2,k-1);Kt(H[0]),Kt(H[1]),Kt(H[3]),Kt(H[1]),Kt(H[2]),Kt(H[3])}function Bt(ft){i.push(c[ft*3+0]),i.push(c[ft*3+1]),i.push(c[ft*3+2])}function Kt(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return y1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Zc[i.type]().fromJSON(i)),new s(n,t.options)}},v1={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new Et(r,o),new Et(a,c),new Et(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],m=t[i*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Et(o,1-c),new Et(l,1-d),new Et(u,1-m),new Et(x,1-p)]:[new Et(a,1-c),new Et(h,1-d),new Et(f,1-m),new Et(g,1-p)]}};function y1(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var el=class s extends Gi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Bo=class s extends Gi{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},nl=class s extends ie{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],d=t,u=(e-t)/i,f=new O,m=new Et;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let _=p+g,v=_,y=_+n+1,R=_+n+2,E=_+1;a.push(v,y,E),a.push(y,R,E)}}this.setIndex(a),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},il=class s extends ie{constructor(t=new wi([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Vt(i,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(o,2));function l(h){let d=i.length/3,u=h.extractPoints(e),f=u.shape,m=u.holes;si.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let _=m[g];si.isClockWise(_)===!0&&(m[g]=_.reverse())}let x=si.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let _=m[g];f=f.concat(_)}for(let g=0,p=f.length;g<p;g++){let _=f[g];i.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,p=x.length;g<p;g++){let _=x[g],v=_[0]+d,y=_[1]+d,R=_[2]+d;n.push(v,y,R),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return M1(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function M1(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Ls=class s extends ie{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new O,u=new O,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let _=[],v=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let R=0;R<=e;R++){let E=R/e;d.x=-t*Math.cos(i+E*r)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(i+E*r)*Math.sin(o+v*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(E+y,1-v),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let v=h[p][_+1],y=h[p][_],R=h[p+1][_],E=h[p+1][_+1];(p!==0||o>0)&&f.push(v,y,E),(p!==n-1||c<Math.PI)&&f.push(y,R,E)}this.setIndex(f),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},sl=class s extends Gi{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},rl=class s extends ie{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new O,d=new O,u=new O;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let x=m/i*r,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let x=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,_=(i+1)*f+m;o.push(x,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},ol=class s extends ie{constructor(t=1,e=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],c=[],l=[],h=[],d=new O,u=new O,f=new O,m=new O,x=new O,g=new O,p=new O;for(let v=0;v<=n;++v){let y=v/n*r*Math.PI*2;_(y,r,o,t,f),_(y+.01,r,o,t,m),g.subVectors(m,f),p.addVectors(m,f),x.crossVectors(g,p),p.crossVectors(x,g),x.normalize(),p.normalize();for(let R=0;R<=i;++R){let E=R/i*Math.PI*2,C=-e*Math.cos(E),L=e*Math.sin(E);d.x=f.x+(C*p.x+L*x.x),d.y=f.y+(C*p.y+L*x.y),d.z=f.z+(C*p.z+L*x.z),c.push(d.x,d.y,d.z),u.subVectors(d,f).normalize(),l.push(u.x,u.y,u.z),h.push(v/n),h.push(R/i)}}for(let v=1;v<=n;v++)for(let y=1;y<=i;y++){let R=(i+1)*(v-1)+(y-1),E=(i+1)*v+(y-1),C=(i+1)*v+y,L=(i+1)*(v-1)+y;a.push(R,E,L),a.push(E,C,L)}this.setIndex(a),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(h,2));function _(v,y,R,E,C){let L=Math.cos(v),S=Math.sin(v),M=R/y*v,U=Math.cos(M);C.x=E*(2+U)*.5*L,C.y=E*(2+U)*S*.5,C.z=E*Math.sin(M)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},al=class s extends ie{constructor(t=new Lo(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,c=new O,l=new Et,h=new O,d=[],u=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(f,2));function x(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),_(),p()}function g(v){h=t.getPointAt(v/e,h);let y=o.normals[v],R=o.binormals[v];for(let E=0;E<=i;E++){let C=E/i*Math.PI*2,L=Math.sin(C),S=-Math.cos(C);c.x=S*y.x+L*R.x,c.y=S*y.y+L*R.y,c.z=S*y.z+L*R.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let y=1;y<=i;y++){let R=(i+1)*(v-1)+(y-1),E=(i+1)*v+(y-1),C=(i+1)*v+y,L=(i+1)*(v-1)+y;m.push(R,E,L),m.push(E,C,L)}}function _(){for(let v=0;v<=e;v++)for(let y=0;y<=i;y++)l.x=v/e,l.y=y/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Zc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},cl=class extends ie{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new O,r=new O;if(t.index!==null){let o=t.attributes.position,a=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let d=c[l],u=d.start,f=d.count;for(let m=u,x=u+f;m<x;m+=3)for(let g=0;g<3;g++){let p=a.getX(m+g),_=a.getX(m+(g+1)%3);i.fromBufferAttribute(o,p),r.fromBufferAttribute(o,_),Yf(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let h=3*a+l,d=3*a+(l+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,d),Yf(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Vt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Yf(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var Zf=Object.freeze({__proto__:null,BoxGeometry:ws,CapsuleGeometry:$c,CircleGeometry:Is,ConeGeometry:Kc,CylinderGeometry:Ar,DodecahedronGeometry:jc,EdgesGeometry:Qc,ExtrudeGeometry:tl,IcosahedronGeometry:el,LatheGeometry:Do,OctahedronGeometry:Bo,PlaneGeometry:Vi,PolyhedronGeometry:Gi,RingGeometry:nl,ShapeGeometry:il,SphereGeometry:Ls,TetrahedronGeometry:sl,TorusGeometry:rl,TorusKnotGeometry:ol,TubeGeometry:al,WireframeGeometry:cl}),ll=class extends Je{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new zt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}},hl=class extends xn{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Yn=class extends Je{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xi,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ul=class extends Yn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},dl=class extends Je{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new zt(16777215),this.specular=new zt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xi,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fl=class extends Je{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new zt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xi,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pl=class extends Je{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xi,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},ml=class extends Je{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xi,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},gl=class extends Je{static get type(){return"MeshMatcapMaterial"}constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.color=new zt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xi,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}},xl=class extends sn{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function gs(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ym(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Mm(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function mu(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let c=0;c!==t;++c)i[o++]=s[a+c]}return i}function Md(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}function b1(s,t,e,n,i=30){let r=s.clone();r.name=t;let o=[];for(let c=0;c<r.tracks.length;++c){let l=r.tracks[c],h=l.getValueSize(),d=[],u=[];for(let f=0;f<l.times.length;++f){let m=l.times[f]*i;if(!(m<e||m>=n)){d.push(l.times[f]);for(let x=0;x<h;++x)u.push(l.values[f*h+x])}}d.length!==0&&(l.times=gs(d,l.times.constructor),l.values=gs(u,l.values.constructor),o.push(l))}r.tracks=o;let a=1/0;for(let c=0;c<r.tracks.length;++c)a>r.tracks[c].times[0]&&(a=r.tracks[c].times[0]);for(let c=0;c<r.tracks.length;++c)r.tracks[c].shift(-1*a);return r.resetDuration(),r}function S1(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let o=0;o<i;++o){let a=e.tracks[o],c=a.ValueTypeName;if(c==="bool"||c==="string")continue;let l=s.tracks.find(function(p){return p.name===a.name&&p.ValueTypeName===c});if(l===void 0)continue;let h=0,d=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=d/3);let u=0,f=l.getValueSize();l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=f/3);let m=a.times.length-1,x;if(r<=a.times[0]){let p=h,_=d-h;x=a.values.slice(p,_)}else if(r>=a.times[m]){let p=m*d+h,_=p+d-h;x=a.values.slice(p,_)}else{let p=a.createInterpolant(),_=h,v=d-h;p.evaluate(r),x=p.resultBuffer.slice(_,v)}c==="quaternion"&&new nn().fromArray(x).normalize().conjugate().toArray(x);let g=l.times.length;for(let p=0;p<g;++p){let _=p*f+u;if(c==="quaternion")nn.multiplyQuaternionsFlat(l.values,_,x,0,l.values,_);else{let v=f-u*2;for(let y=0;y<v;++y)l.values[_+y]-=x[y]}}}return s.blendMode=gd,s}var w1={convertArray:gs,isTypedArray:ym,getKeyframeOrder:Mm,sortedArray:mu,flattenJSON:Md,subclip:b1,makeClipAdditive:S1},Us=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_l=class extends Us{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ps,endingEnd:ps}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ms:r=t,a=2*e-n;break;case go:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ms:o=t,c=2*n-e;break;case go:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,_=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,v=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+_*o[l+R]+v*o[c+R]+y*o[d+R];return r}},zo=class extends Us{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},vl=class extends Us{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Dn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gs(e,this.TimeBufferType),this.values=gs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:gs(t.times,Array),values:gs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _l(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case mo:e=this.InterpolantFactoryMethodDiscrete;break;case Rc:e=this.InterpolantFactoryMethodLinear;break;case Ya:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return Rc;case this.InterpolantFactoryMethodSmooth:return Ya}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&ym(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ya,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let d=a*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let x=e[d+m];if(x!==e[u+m]||x!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Rc;var Ci=class extends Dn{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=mo;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends Dn{};ko.prototype.ValueTypeName="color";var Ds=class extends Dn{};Ds.prototype.ValueTypeName="number";var yl=class extends Us{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)nn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ns=class extends Dn{InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}};Ns.prototype.ValueTypeName="quaternion";Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends Dn{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=mo;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends Dn{};Fs.prototype.ValueTypeName="vector";var Os=class{constructor(t="",e=-1,n=[],i=Vl){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=In(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(A1(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(Dn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Mm(c);c=mu(c,1,h),l=mu(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ds(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let l=t[a],h=l.name.match(r);if(h&&h.length>1){let d=h[1],u=i[d];u||(i[d]=u=[]),u.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,u,f,m,x){if(f.length!==0){let g=[],p=[];Md(f,g,p,m),g.length!==0&&x.push(new d(u,g,p))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,c=t.length||-1,l=t.hierarchy||[];for(let d=0;d<l.length;d++){let u=l[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let f={},m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let x=0;x<u[m].morphTargets.length;x++)f[u[m].morphTargets[x]]=-1;for(let x in f){let g=[],p=[];for(let _=0;_!==u[m].morphTargets.length;++_){let v=u[m];g.push(v.time),p.push(v.morphTarget===x?1:0)}i.push(new Ds(".morphTargetInfluence["+x+"]",g,p))}c=f.length*o}else{let f=".bones["+e[d].name+"]";n(Fs,f+".position",u,"pos",i),n(Ns,f+".quaternion",u,"rot",i),n(Fs,f+".scale",u,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function E1(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ds;case"vector":case"vector2":case"vector3":case"vector4":return Fs;case"color":return ko;case"quaternion":return Ns;case"bool":case"boolean":return Ci;case"string":return Ri}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function A1(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=E1(s.type);if(s.times===void 0){let e=[],n=[];Md(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var yi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Vo=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},bm=new Vo,hn=class{constructor(t){this.manager=t!==void 0?t:bm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};hn.DEFAULT_MATERIAL_NAME="__DEFAULT";var gi={},gu=class extends Error{constructor(t,e){super(t),this.response=e}},Zn=class extends hn{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=yi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(gi[t]!==void 0){gi[t].push({onLoad:e,onProgress:n,onError:i});return}gi[t]=[],gi[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=gi[t],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,m=f!==0,x=0,g=new ReadableStream({start(p){_();function _(){d.read().then(({done:v,value:y})=>{if(v)p.close();else{x+=y.byteLength;let R=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let E=0,C=h.length;E<C;E++){let L=h[E];L.onProgress&&L.onProgress(R)}p.enqueue(y),_()}},v=>{p.error(v)})}}});return new Response(g)}else throw new gu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{yi.add(t,l);let h=gi[t];delete gi[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=gi[t];if(h===void 0)throw this.manager.itemError(t),l;delete gi[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}},xu=class extends hn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Zn(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=Os.parse(t[n]);e.push(i)}return e}},_u=class extends hn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=[],a=new Sr,c=new Zn(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(r.withCredentials);let l=0;function h(d){c.load(t[d],function(u){let f=r.parse(u,!0);o[d]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},l+=1,l===6&&(f.mipmapCount===1&&(a.minFilter=Ne),a.image=o,a.format=f.format,a.needsUpdate=!0,e&&e(a))},n,i)}if(Array.isArray(t))for(let d=0,u=t.length;d<u;++d)h(d);else c.load(t,function(d){let u=r.parse(d,!0);if(u.isCubemap){let f=u.mipmaps.length/u.mipmapCount;for(let m=0;m<f;m++){o[m]={mipmaps:[]};for(let x=0;x<u.mipmapCount;x++)o[m].mipmaps.push(u.mipmaps[m*u.mipmapCount+x]),o[m].format=u.format,o[m].width=u.width,o[m].height=u.height}a.image=o}else a.image.width=u.width,a.image.height=u.height,a.mipmaps=u.mipmaps;u.mipmapCount===1&&(a.minFilter=Ne),a.format=u.format,a.needsUpdate=!0,e&&e(a)},n,i);return a}},Bs=class extends hn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=yi.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=vo("img");function c(){h(),yi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(d){h(),i&&i(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}},vu=class extends hn{constructor(t){super(t)}load(t,e,n,i){let r=new Es;r.colorSpace=Ye;let o=new Bs(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function c(l){o.load(t[l],function(h){r.images[l]=h,a++,a===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let l=0;l<t.length;++l)c(l);return r}},yu=class extends hn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Bn,a=new Zn(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,function(c){let l;try{l=r.parse(c)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:On,o.wrapT=l.wrapT!==void 0?l.wrapT:On,o.magFilter=l.magFilter!==void 0?l.magFilter:Ne,o.minFilter=l.minFilter!==void 0?l.minFilter:Ne,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=ni),l.mipmapCount===1&&(o.minFilter=Ne),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,e&&e(o,l)},n,i),o}},zs=class extends hn{constructor(t){super(t)}load(t,e,n,i){let r=new ze,o=new Bs(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},ci=class extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Tr=class extends ci{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Lh=new Qt,Jf=new O,$f=new O,Ho=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Jf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jf),$f.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($f),e.updateMatrixWorld(),Lh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Mu=class extends Ho{constructor(){super(new Ue(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=fr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Ml=class extends ci{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Mu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Kf=new Qt,$r=new O,Uh=new O,bu=class extends Ho{constructor(){super(new Ue(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Et(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$r.setFromMatrixPosition(t.matrixWorld),n.position.copy($r),Uh.copy(n.position),Uh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Uh),n.updateMatrixWorld(),i.makeTranslation(-$r.x,-$r.y,-$r.z),Kf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kf)}},bl=class extends ci{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new bu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Su=class extends Ho{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends ci{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new Su}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Sl=class extends ci{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},wl=class extends ci{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},El=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new O)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.282095),e.addScaledVector(o[1],.488603*i),e.addScaledVector(o[2],.488603*r),e.addScaledVector(o[3],.488603*n),e.addScaledVector(o[4],1.092548*(n*i)),e.addScaledVector(o[5],1.092548*(i*r)),e.addScaledVector(o[6],.315392*(3*r*r-1)),e.addScaledVector(o[7],1.092548*(n*r)),e.addScaledVector(o[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.886227),e.addScaledVector(o[1],2*.511664*i),e.addScaledVector(o[2],2*.511664*r),e.addScaledVector(o[3],2*.511664*n),e.addScaledVector(o[4],2*.429043*n*i),e.addScaledVector(o[5],2*.429043*i*r),e.addScaledVector(o[6],.743125*r*r-.247708),e.addScaledVector(o[7],2*.429043*n*r),e.addScaledVector(o[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},Al=class extends ci{constructor(t=new El,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},Tl=class s extends hn{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,o=new Zn(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(t)}},n,i)}parse(t){let e=this.textures;function n(r){return e[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),e[r]}let i=this.createMaterialFromType(t.type);if(t.uuid!==void 0&&(i.uuid=t.uuid),t.name!==void 0&&(i.name=t.name),t.color!==void 0&&i.color!==void 0&&i.color.setHex(t.color),t.roughness!==void 0&&(i.roughness=t.roughness),t.metalness!==void 0&&(i.metalness=t.metalness),t.sheen!==void 0&&(i.sheen=t.sheen),t.sheenColor!==void 0&&(i.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(i.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(t.emissive),t.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(t.specular),t.specularIntensity!==void 0&&(i.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(i.shininess=t.shininess),t.clearcoat!==void 0&&(i.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(i.dispersion=t.dispersion),t.iridescence!==void 0&&(i.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(i.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(i.transmission=t.transmission),t.thickness!==void 0&&(i.thickness=t.thickness),t.attenuationDistance!==void 0&&(i.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(i.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(i.fog=t.fog),t.flatShading!==void 0&&(i.flatShading=t.flatShading),t.blending!==void 0&&(i.blending=t.blending),t.combine!==void 0&&(i.combine=t.combine),t.side!==void 0&&(i.side=t.side),t.shadowSide!==void 0&&(i.shadowSide=t.shadowSide),t.opacity!==void 0&&(i.opacity=t.opacity),t.transparent!==void 0&&(i.transparent=t.transparent),t.alphaTest!==void 0&&(i.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(i.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(i.depthFunc=t.depthFunc),t.depthTest!==void 0&&(i.depthTest=t.depthTest),t.depthWrite!==void 0&&(i.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(i.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(i.blendSrc=t.blendSrc),t.blendDst!==void 0&&(i.blendDst=t.blendDst),t.blendEquation!==void 0&&(i.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(i.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(i.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(i.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(i.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(i.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(i.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(i.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(i.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(i.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(i.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(i.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(i.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(i.rotation=t.rotation),t.linewidth!==void 0&&(i.linewidth=t.linewidth),t.dashSize!==void 0&&(i.dashSize=t.dashSize),t.gapSize!==void 0&&(i.gapSize=t.gapSize),t.scale!==void 0&&(i.scale=t.scale),t.polygonOffset!==void 0&&(i.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(i.dithering=t.dithering),t.alphaToCoverage!==void 0&&(i.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(i.forceSinglePass=t.forceSinglePass),t.visible!==void 0&&(i.visible=t.visible),t.toneMapped!==void 0&&(i.toneMapped=t.toneMapped),t.userData!==void 0&&(i.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?i.vertexColors=t.vertexColors>0:i.vertexColors=t.vertexColors),t.uniforms!==void 0)for(let r in t.uniforms){let o=t.uniforms[r];switch(i.uniforms[r]={},o.type){case"t":i.uniforms[r].value=n(o.value);break;case"c":i.uniforms[r].value=new zt().setHex(o.value);break;case"v2":i.uniforms[r].value=new Et().fromArray(o.value);break;case"v3":i.uniforms[r].value=new O().fromArray(o.value);break;case"v4":i.uniforms[r].value=new pe().fromArray(o.value);break;case"m3":i.uniforms[r].value=new ne().fromArray(o.value);break;case"m4":i.uniforms[r].value=new Qt().fromArray(o.value);break;default:i.uniforms[r].value=o.value}}if(t.defines!==void 0&&(i.defines=t.defines),t.vertexShader!==void 0&&(i.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(i.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(i.glslVersion=t.glslVersion),t.extensions!==void 0)for(let r in t.extensions)i.extensions[r]=t.extensions[r];if(t.lights!==void 0&&(i.lights=t.lights),t.clipping!==void 0&&(i.clipping=t.clipping),t.size!==void 0&&(i.size=t.size),t.sizeAttenuation!==void 0&&(i.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(i.map=n(t.map)),t.matcap!==void 0&&(i.matcap=n(t.matcap)),t.alphaMap!==void 0&&(i.alphaMap=n(t.alphaMap)),t.bumpMap!==void 0&&(i.bumpMap=n(t.bumpMap)),t.bumpScale!==void 0&&(i.bumpScale=t.bumpScale),t.normalMap!==void 0&&(i.normalMap=n(t.normalMap)),t.normalMapType!==void 0&&(i.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new Et().fromArray(r)}return t.displacementMap!==void 0&&(i.displacementMap=n(t.displacementMap)),t.displacementScale!==void 0&&(i.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(i.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(i.roughnessMap=n(t.roughnessMap)),t.metalnessMap!==void 0&&(i.metalnessMap=n(t.metalnessMap)),t.emissiveMap!==void 0&&(i.emissiveMap=n(t.emissiveMap)),t.emissiveIntensity!==void 0&&(i.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(i.specularMap=n(t.specularMap)),t.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(t.specularIntensityMap)),t.specularColorMap!==void 0&&(i.specularColorMap=n(t.specularColorMap)),t.envMap!==void 0&&(i.envMap=n(t.envMap)),t.envMapRotation!==void 0&&i.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(i.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(i.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(i.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(i.lightMap=n(t.lightMap)),t.lightMapIntensity!==void 0&&(i.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(i.aoMap=n(t.aoMap)),t.aoMapIntensity!==void 0&&(i.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(i.gradientMap=n(t.gradientMap)),t.clearcoatMap!==void 0&&(i.clearcoatMap=n(t.clearcoatMap)),t.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(t.clearcoatRoughnessMap)),t.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(t.clearcoatNormalMap)),t.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(i.iridescenceMap=n(t.iridescenceMap)),t.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(t.iridescenceThicknessMap)),t.transmissionMap!==void 0&&(i.transmissionMap=n(t.transmissionMap)),t.thicknessMap!==void 0&&(i.thicknessMap=n(t.thicknessMap)),t.anisotropyMap!==void 0&&(i.anisotropyMap=n(t.anisotropyMap)),t.sheenColorMap!==void 0&&(i.sheenColorMap=n(t.sheenColorMap)),t.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(t.sheenRoughnessMap)),i}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let e={ShadowMaterial:ll,SpriteMaterial:To,RawShaderMaterial:hl,ShaderMaterial:xn,PointsMaterial:Co,MeshPhysicalMaterial:ul,MeshStandardMaterial:Yn,MeshPhongMaterial:dl,MeshToonMaterial:fl,MeshNormalMaterial:pl,MeshLambertMaterial:ml,MeshDepthMaterial:wo,MeshDistanceMaterial:Eo,MeshBasicMaterial:oi,MeshMatcapMaterial:gl,LineDashedMaterial:xl,LineBasicMaterial:sn,Material:Je};return new e[t]}},Go=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Cl=class extends ie{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Rl=class extends hn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Zn(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(f,m){if(e[m]!==void 0)return e[m];let g=f.interleavedBuffers[m],p=r(f,g.buffer),_=ar(g.type,p),v=new yr(_,g.stride);return v.uuid=g.uuid,e[m]=v,v}function r(f,m){if(n[m]!==void 0)return n[m];let g=f.arrayBuffers[m],p=new Uint32Array(g).buffer;return n[m]=p,p}let o=t.isInstancedBufferGeometry?new Cl:new ie,a=t.data.index;if(a!==void 0){let f=ar(a.type,a.array);o.setIndex(new xe(f,1))}let c=t.data.attributes;for(let f in c){let m=c[f],x;if(m.isInterleavedBufferAttribute){let g=i(t.data,m.data);x=new Ts(g,m.itemSize,m.offset,m.normalized)}else{let g=ar(m.type,m.array),p=m.isInstancedBufferAttribute?Hi:xe;x=new p(g,m.itemSize,m.normalized)}m.name!==void 0&&(x.name=m.name),m.usage!==void 0&&x.setUsage(m.usage),o.setAttribute(f,x)}let l=t.data.morphAttributes;if(l)for(let f in l){let m=l[f],x=[];for(let g=0,p=m.length;g<p;g++){let _=m[g],v;if(_.isInterleavedBufferAttribute){let y=i(t.data,_.data);v=new Ts(y,_.itemSize,_.offset,_.normalized)}else{let y=ar(_.type,_.array);v=new xe(y,_.itemSize,_.normalized)}_.name!==void 0&&(v.name=_.name),x.push(v)}o.morphAttributes[f]=x}t.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let d=t.data.groups||t.data.drawcalls||t.data.offsets;if(d!==void 0)for(let f=0,m=d.length;f!==m;++f){let x=d[f];o.addGroup(x.start,x.count,x.materialIndex)}let u=t.data.boundingSphere;if(u!==void 0){let f=new O;u.center!==void 0&&f.fromArray(u.center),o.boundingSphere=new Ze(f,u.radius)}return t.name&&(o.name=t.name),t.userData&&(o.userData=t.userData),o}},wu=class extends hn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=this.path===""?Go.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||o;let a=new Zn(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(c){let l=null;try{l=JSON.parse(c)}catch(d){i!==void 0&&i(d),console.error("THREE:ObjectLoader: Can't parse "+t+".",d.message);return}let h=l.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),console.error("THREE.ObjectLoader: Can't load "+t);return}r.parse(l,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?Go.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new Zn(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let o=await r.loadAsync(t,e),a=JSON.parse(o),c=a.metadata;if(c===void 0||c.type===void 0||c.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(a)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),o=this.parseImages(t.images,function(){e!==void 0&&e(l)}),a=this.parseTextures(t.textures,o),c=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,r,c,a,n),h=this.parseSkeletons(t.skeletons,l);if(this.bindSkeletons(l,h),this.bindLightTargets(l),e!==void 0){let d=!1;for(let u in o)if(o[u].data instanceof HTMLImageElement){d=!0;break}d===!1&&e(l)}return l}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),o=this.parseTextures(t.textures,r),a=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,i,a,o,e),l=this.parseSkeletons(t.skeletons,c);return this.bindSkeletons(c,l),this.bindLightTargets(c),c}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new wi().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,o=t.length;r<o;r++){let a=new br().fromJSON(t[r],i);n[a.uuid]=a}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new Rl;for(let r=0,o=t.length;r<o;r++){let a,c=t[r];switch(c.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(c);break;default:c.type in Zf?a=Zf[c.type].fromJSON(c,e):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${c.type}"`)}a.uuid=c.uuid,c.name!==void 0&&(a.name=c.name),c.userData!==void 0&&(a.userData=c.userData),n[c.uuid]=a}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new Tl;r.setTextures(e);for(let o=0,a=t.length;o<a;o++){let c=t[o];n[c.uuid]===void 0&&(n[c.uuid]=r.parse(c)),i[c.uuid]=n[c.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=Os.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function o(c){return n.manager.itemStart(c),r.load(c,function(){n.manager.itemEnd(c)},void 0,function(){n.manager.itemError(c),n.manager.itemEnd(c)})}function a(c){if(typeof c=="string"){let l=c,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(l)?l:n.resourcePath+l;return o(h)}else return c.data?{data:ar(c.type,c.data),width:c.width,height:c.height}:null}if(t!==void 0&&t.length>0){let c=new Vo(e);r=new Bs(c),r.setCrossOrigin(this.crossOrigin);for(let l=0,h=t.length;l<h;l++){let d=t[l],u=d.url;if(Array.isArray(u)){let f=[];for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a(g);p!==null&&(p instanceof HTMLImageElement?f.push(p):f.push(new Bn(p.data,p.width,p.height)))}i[d.uuid]=new vi(f)}else{let f=a(d.url);i[d.uuid]=new vi(f)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(o){if(typeof o=="string"){let a=o,c=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:e.resourcePath+a;return await i.loadAsync(c)}else return o.data?{data:ar(o.type,o.data),width:o.width,height:o.height}:null}if(t!==void 0&&t.length>0){i=new Bs(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=t.length;o<a;o++){let c=t[o],l=c.url;if(Array.isArray(l)){let h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d],m=await r(f);m!==null&&(m instanceof HTMLImageElement?h.push(m):h.push(new Bn(m.data,m.width,m.height)))}n[c.uuid]=new vi(h)}else{let h=await r(c.url);n[c.uuid]=new vi(h)}}}return n}parseTextures(t,e){function n(r,o){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}let i={};if(t!==void 0)for(let r=0,o=t.length;r<o;r++){let a=t[r];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),e[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);let c=e[a.image],l=c.data,h;Array.isArray(l)?(h=new Es,l.length===6&&(h.needsUpdate=!0)):(l&&l.data?h=new Bn:h=new ze,l&&(h.needsUpdate=!0)),h.source=c,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,T1)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],jf),h.wrapT=n(a.wrap[1],jf)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,Qf)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,Qf)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(t,e,n,i,r){let o;function a(u){return e[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",u),e[u]}function c(u){if(u!==void 0){if(Array.isArray(u)){let f=[];for(let m=0,x=u.length;m<x;m++){let g=u[m];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),f.push(n[g])}return f}return n[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",u),n[u]}}function l(u){return i[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",u),i[u]}let h,d;switch(t.type){case"Scene":o=new vr,t.background!==void 0&&(Number.isInteger(t.background)?o.background=new zt(t.background):o.background=l(t.background)),t.environment!==void 0&&(o.environment=l(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?o.fog=new Fc(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(o.fog=new Nc(t.fog.color,t.fog.density)),t.fog.name!==""&&(o.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(o.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(o.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&o.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":o=new Ue(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(o.focus=t.focus),t.zoom!==void 0&&(o.zoom=t.zoom),t.filmGauge!==void 0&&(o.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(o.filmOffset=t.filmOffset),t.view!==void 0&&(o.view=Object.assign({},t.view));break;case"OrthographicCamera":o=new _r(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(o.zoom=t.zoom),t.view!==void 0&&(o.view=Object.assign({},t.view));break;case"AmbientLight":o=new Sl(t.color,t.intensity);break;case"DirectionalLight":o=new ks(t.color,t.intensity),o.target=t.target||"";break;case"PointLight":o=new bl(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":o=new wl(t.color,t.intensity,t.width,t.height);break;case"SpotLight":o=new Ml(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),o.target=t.target||"";break;case"HemisphereLight":o=new Tr(t.color,t.groundColor,t.intensity);break;case"LightProbe":o=new Al().fromJSON(t);break;case"SkinnedMesh":h=a(t.geometry),d=c(t.material),o=new Mr(h,d),t.bindMode!==void 0&&(o.bindMode=t.bindMode),t.bindMatrix!==void 0&&o.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(o.skeleton=t.skeleton);break;case"Mesh":h=a(t.geometry),d=c(t.material),o=new be(h,d);break;case"InstancedMesh":h=a(t.geometry),d=c(t.material);let u=t.count,f=t.instanceMatrix,m=t.instanceColor;o=new zc(h,d,u),o.instanceMatrix=new Hi(new Float32Array(f.array),16),m!==void 0&&(o.instanceColor=new Hi(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":h=a(t.geometry),d=c(t.material),o=new kc(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,d),o.geometry=h,o.perObjectFrustumCulled=t.perObjectFrustumCulled,o.sortObjects=t.sortObjects,o._drawRanges=t.drawRanges,o._reservedRanges=t.reservedRanges,o._visibility=t.visibility,o._active=t.active,o._bounds=t.bounds.map(x=>{let g=new Ve;g.min.fromArray(x.boxMin),g.max.fromArray(x.boxMax);let p=new Ze;return p.radius=x.sphereRadius,p.center.fromArray(x.sphereCenter),{boxInitialized:x.boxInitialized,box:g,sphereInitialized:x.sphereInitialized,sphere:p}}),o._maxInstanceCount=t.maxInstanceCount,o._maxVertexCount=t.maxVertexCount,o._maxIndexCount=t.maxIndexCount,o._geometryInitialized=t.geometryInitialized,o._geometryCount=t.geometryCount,o._matricesTexture=l(t.matricesTexture.uuid),t.colorsTexture!==void 0&&(o._colorsTexture=l(t.colorsTexture.uuid));break;case"LOD":o=new Bc;break;case"Line":o=new ai(a(t.geometry),c(t.material));break;case"LineLoop":o=new Gc(a(t.geometry),c(t.material));break;case"LineSegments":o=new kn(a(t.geometry),c(t.material));break;case"PointCloud":case"Points":o=new Wc(a(t.geometry),c(t.material));break;case"Sprite":o=new Oc(c(t.material));break;case"Group":o=new Rn;break;case"Bone":o=new Cs;break;default:o=new ge}if(o.uuid=t.uuid,t.name!==void 0&&(o.name=t.name),t.matrix!==void 0?(o.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=t.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(t.position!==void 0&&o.position.fromArray(t.position),t.rotation!==void 0&&o.rotation.fromArray(t.rotation),t.quaternion!==void 0&&o.quaternion.fromArray(t.quaternion),t.scale!==void 0&&o.scale.fromArray(t.scale)),t.up!==void 0&&o.up.fromArray(t.up),t.castShadow!==void 0&&(o.castShadow=t.castShadow),t.receiveShadow!==void 0&&(o.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(o.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(o.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(o.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(o.shadow.radius=t.shadow.radius),t.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(o.visible=t.visible),t.frustumCulled!==void 0&&(o.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(o.renderOrder=t.renderOrder),t.userData!==void 0&&(o.userData=t.userData),t.layers!==void 0&&(o.layers.mask=t.layers),t.children!==void 0){let u=t.children;for(let f=0;f<u.length;f++)o.add(this.parseObject(u[f],e,n,i,r))}if(t.animations!==void 0){let u=t.animations;for(let f=0;f<u.length;f++){let m=u[f];o.animations.push(r[m])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(o.autoUpdate=t.autoUpdate);let u=t.levels;for(let f=0;f<u.length;f++){let m=u[f],x=o.getObjectByProperty("uuid",m.object);x!==void 0&&o.addLevel(x,m.distance,m.hysteresis)}}return o}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new ge}})}},T1={UVMapping:Dl,CubeReflectionMapping:Ai,CubeRefractionMapping:zi,EquirectangularReflectionMapping:ho,EquirectangularRefractionMapping:uo,CubeUVReflectionMapping:Cr},jf={RepeatWrapping:fo,ClampToEdgeWrapping:On,MirroredRepeatWrapping:po},Qf={NearestFilter:en,NearestMipmapNearestFilter:od,NearestMipmapLinearFilter:or,LinearFilter:Ne,LinearMipmapNearestFilter:to,LinearMipmapLinearFilter:ni},Eu=class extends hn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=yi.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return yi.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){i&&i(l),yi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});yi.add(t,c),r.manager.itemStart(t)}},ka,Wo=class{static getContext(){return ka===void 0&&(ka=new(window.AudioContext||window.webkitAudioContext)),ka}static setContext(t){ka=t}},Au=class extends hn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Zn(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(c){try{let l=c.slice(0);Wo.getContext().decodeAudioData(l,function(d){e(d)}).catch(a)}catch(l){a(l)}},n,i);function a(c){i?i(c):console.error(c),r.manager.itemError(t)}}},tp=new Qt,ep=new Qt,os=new Qt,Tu=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Ue,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Ue,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,os.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,o=e.near*Math.tan(vs*e.fov*.5)/e.zoom,a,c;ep.elements[12]=-i,tp.elements[12]=i,a=-o*e.aspect+r,c=o*e.aspect+r,os.elements[0]=2*e.near/(c-a),os.elements[8]=(c+a)/(c-a),this.cameraL.projectionMatrix.copy(os),a=-o*e.aspect-r,c=o*e.aspect-r,os.elements[0]=2*e.near/(c-a),os.elements[8]=(c+a)/(c-a),this.cameraR.projectionMatrix.copy(os)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(ep),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(tp)}},Il=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=np(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=np();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function np(){return performance.now()}var as=new O,ip=new nn,C1=new O,cs=new O,Cu=class extends ge{constructor(){super(),this.type="AudioListener",this.context=Wo.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Il}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t);let e=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(as,ip,C1),cs.set(0,0,-1).applyQuaternion(ip),e.positionX){let i=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(as.x,i),e.positionY.linearRampToValueAtTime(as.y,i),e.positionZ.linearRampToValueAtTime(as.z,i),e.forwardX.linearRampToValueAtTime(cs.x,i),e.forwardY.linearRampToValueAtTime(cs.y,i),e.forwardZ.linearRampToValueAtTime(cs.z,i),e.upX.linearRampToValueAtTime(n.x,i),e.upY.linearRampToValueAtTime(n.y,i),e.upZ.linearRampToValueAtTime(n.z,i)}else e.setPosition(as.x,as.y,as.z),e.setOrientation(cs.x,cs.y,cs.z,n.x,n.y,n.z)}},Pl=class extends ge{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}},ls=new O,sp=new nn,R1=new O,hs=new O,Ru=class extends Pl{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(ls,sp,R1),hs.set(0,0,1).applyQuaternion(sp);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(ls.x,n),e.positionY.linearRampToValueAtTime(ls.y,n),e.positionZ.linearRampToValueAtTime(ls.z,n),e.orientationX.linearRampToValueAtTime(hs.x,n),e.orientationY.linearRampToValueAtTime(hs.y,n),e.orientationZ.linearRampToValueAtTime(hs.z,n)}else e.setPosition(ls.x,ls.y,ls.z),e.setOrientation(hs.x,hs.y,hs.z)}},Iu=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},Ll=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,o;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=e*this._origIndex;this._mixBufferRegion(n,i,c,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,o=i;r!==o;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){nn.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let o=this._workIndex*r;nn.multiplyQuaternionsFlat(t,o,t,e,t,n),nn.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=e+a;t[c]=t[c]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,r){for(let o=0;o!==r;++o){let a=e+o;t[a]=t[a]+t[n+o]*i}}},bd="\\[\\]\\.:\\/",I1=new RegExp("["+bd+"]","g"),Sd="[^"+bd+"]",P1="[^"+bd.replace("\\.","")+"]",L1=/((?:WC+[\/:])*)/.source.replace("WC",Sd),U1=/(WCOD+)?/.source.replace("WCOD",P1),D1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sd),N1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sd),F1=new RegExp("^"+L1+U1+D1+N1+"$"),O1=["material","materials","bones","map"],Pu=class{constructor(t,e,n){let i=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(I1,"")}static parseTrackName(t){let e=F1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);O1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Pu;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lu=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=In(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length,a,c=t.length,l=this.nCachedObjects_;for(let h=0,d=arguments.length;h!==d;++h){let u=arguments[h],f=u.uuid,m=e[f];if(m===void 0){m=c++,e[f]=m,t.push(u);for(let x=0,g=o;x!==g;++x)r[x].push(new Me(u,n[x],i[x]))}else if(m<l){a=t[m];let x=--l,g=t[x];e[g.uuid]=m,t[m]=g,e[f]=x,t[x]=u;for(let p=0,_=o;p!==_;++p){let v=r[p],y=v[x],R=v[m];v[m]=y,R===void 0&&(R=new Me(u,n[p],i[p])),v[x]=R}}else t[m]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let c=arguments[o],l=c.uuid,h=e[l];if(h!==void 0&&h>=r){let d=r++,u=t[d];e[u.uuid]=h,t[h]=u,e[l]=d,t[d]=c;for(let f=0,m=i;f!==m;++f){let x=n[f],g=x[d],p=x[h];x[h]=g,x[d]=p}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,o=t.length;for(let a=0,c=arguments.length;a!==c;++a){let l=arguments[a],h=l.uuid,d=e[h];if(d!==void 0)if(delete e[h],d<r){let u=--r,f=t[u],m=--o,x=t[m];e[f.uuid]=d,t[d]=f,e[x.uuid]=u,t[u]=x,t.pop();for(let g=0,p=i;g!==p;++g){let _=n[g],v=_[u],y=_[m];_[d]=v,_[u]=y,_.pop()}}else{let u=--o,f=t[u];u>0&&(e[f.uuid]=d),t[d]=f,t.pop();for(let m=0,x=i;m!==x;++m){let g=n[m];g[d]=g[u],g.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let o=this._paths,a=this._parsedPaths,c=this._objects,l=c.length,h=this.nCachedObjects_,d=new Array(l);i=r.length,n[t]=i,o.push(t),a.push(e),r.push(d);for(let u=h,f=c.length;u!==f;++u){let m=c[u];d[u]=new Me(m,t,e)}return d}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,c=o[a],l=t[a];e[l]=n,o[n]=c,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},Ul=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,o=r.length,a=new Array(o),c={endingStart:ps,endingEnd:ps};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Yp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){let i=this._clip.duration,r=t._clip.duration,o=r/i,a=i/r;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=t/o,l[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let c=(t-r)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case gd:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case Vl:default:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,o=n===Zp;if(t===0)return r===-1?i:o&&(r&1)===1?e-i:i;if(n===qp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){let a=Math.floor(i/e);i-=e*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){let l=t<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings;n?(i.endingStart=ms,i.endingEnd=ms):(t?i.endingStart=this.zeroSlopeAtStart?ms:ps:i.endingStart=go,e?i.endingEnd=this.zeroSlopeAtEnd?ms:ps:i.endingEnd=go)}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=e,a[1]=r+t,c[1]=n,this}},B1=new Float32Array(1),Uu=class extends zn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,o=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let d=0;d!==r;++d){let u=i[d],f=u.name,m=h[f];if(m!==void 0)++m.referenceCount,o[d]=m;else{if(m=o[d],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,f));continue}let x=e&&e._propertyBindings[d].binding.parsedPath;m=new Ll(Me.create(n,f,x),u.ValueTypeName,u.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,f),o[d]=m}a[d].resultBuffer=m.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=t._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),t._byClipCacheIndex=null;let d=a.actionByRoot,u=(t._localRoot||this._root).uuid;delete d[u],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new zo(new Float32Array(2),new Float32Array(2),1,B1),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,o=typeof t=="string"?Os.findByName(i,t):t,a=o!==null?o.uuid:t,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Vl),c!==void 0){let d=c.actionByRoot[r];if(d!==void 0&&d.blendMode===n)return d;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new Ul(this,o,e,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?Os.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(i,t,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,d=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,d._cacheIndex=h,e[h]=d,e.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Du=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},z1=0,Nu=class extends zn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:z1++}),this.name="",this.usage=xo,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=Array.isArray(e[n])?e[n]:[e[n]];for(let o=0;o<r.length;o++)this.uniforms.push(r[o].clone())}return this}clone(){return new this.constructor().copy(this)}},Fu=class extends yr{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Ou=class{constructor(t,e,n,i,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},rp=new Qt,Xo=class{constructor(t,e,n=0,i=1/0){this.ray=new ki(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rp),this}intersectObject(t,e=!0,n=[]){return Bu(t,this,n,e),n.sort(op),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Bu(t[i],this,n,e);return n.sort(op),n}};function op(s,t){return s.distance-t.distance}function Bu(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Bu(r[o],t,e,!0)}}var zu=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},ku=class{constructor(t=1,e=0,n=0){return this.radius=t,this.theta=e,this.y=n,this}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},Vu=class s{constructor(t,e,n,i){s.prototype.isMatrix2=!0,this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}},ap=new Et,Hu=class{constructor(t=new Et(1/0,1/0),e=new Et(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ap.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ap).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},cp=new O,Va=new O,Wi=class{constructor(t=new O,e=new O){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){cp.subVectors(t,this.start),Va.subVectors(this.end,this.start);let n=Va.dot(Va),r=Va.dot(cp)/n;return e&&(r=Le(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},lp=new O,Gu=class extends ge{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new ie,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,c=32;o<c;o++,a++){let l=o/c*Math.PI*2,h=a/c*Math.PI*2;i.push(Math.cos(l),Math.sin(l),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Vt(i,3));let r=new sn({fog:!1,toneMapped:!1});this.cone=new kn(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),lp.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(lp),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Oi=new O,Ha=new Qt,Dh=new Qt,Wu=class extends kn{constructor(t){let e=Sm(t),n=new ie,i=[],r=[],o=new zt(0,0,1),a=new zt(0,1,0);for(let l=0;l<e.length;l++){let h=e[l];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(o.r,o.g,o.b),r.push(a.r,a.g,a.b))}n.setAttribute("position",new Vt(i,3)),n.setAttribute("color",new Vt(r,3));let c=new sn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,c),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");Dh.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<e.length;r++){let a=e[r];a.parent&&a.parent.isBone&&(Ha.multiplyMatrices(Dh,a.matrixWorld),Oi.setFromMatrixPosition(Ha),i.setXYZ(o,Oi.x,Oi.y,Oi.z),Ha.multiplyMatrices(Dh,a.parent.matrixWorld),Oi.setFromMatrixPosition(Ha),i.setXYZ(o+1,Oi.x,Oi.y,Oi.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose()}};function Sm(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push.apply(t,Sm(s.children[e]));return t}var Xu=class extends be{constructor(t,e,n){let i=new Ls(e,4,2),r=new oi({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},k1=new O,hp=new zt,up=new zt,qu=class extends ge{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Bo(e);i.rotateY(Math.PI*.5),this.material=new oi({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new xe(o,3)),this.add(new be(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");hp.copy(this.light.color),up.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?hp:up;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),t.lookAt(k1.setFromMatrixPosition(this.light.matrixWorld).negate())}},Yu=class extends kn{constructor(t=10,e=10,n=4473924,i=8947848){n=new zt(n),i=new zt(i);let r=e/2,o=t/e,a=t/2,c=[],l=[];for(let u=0,f=0,m=-a;u<=e;u++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);let x=u===r?n:i;x.toArray(l,f),f+=3,x.toArray(l,f),f+=3,x.toArray(l,f),f+=3,x.toArray(l,f),f+=3}let h=new ie;h.setAttribute("position",new Vt(c,3)),h.setAttribute("color",new Vt(l,3));let d=new sn({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Zu=class extends kn{constructor(t=10,e=16,n=8,i=64,r=4473924,o=8947848){r=new zt(r),o=new zt(o);let a=[],c=[];if(e>1)for(let d=0;d<e;d++){let u=d/e*(Math.PI*2),f=Math.sin(u)*t,m=Math.cos(u)*t;a.push(0,0,0),a.push(f,0,m);let x=d&1?r:o;c.push(x.r,x.g,x.b),c.push(x.r,x.g,x.b)}for(let d=0;d<n;d++){let u=d&1?r:o,f=t-t/n*d;for(let m=0;m<i;m++){let x=m/i*(Math.PI*2),g=Math.sin(x)*f,p=Math.cos(x)*f;a.push(g,0,p),c.push(u.r,u.g,u.b),x=(m+1)/i*(Math.PI*2),g=Math.sin(x)*f,p=Math.cos(x)*f,a.push(g,0,p),c.push(u.r,u.g,u.b)}}let l=new ie;l.setAttribute("position",new Vt(a,3)),l.setAttribute("color",new Vt(c,3));let h=new sn({vertexColors:!0,toneMapped:!1});super(l,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},dp=new O,Ga=new O,fp=new O,Ju=class extends ge{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new ie;i.setAttribute("position",new Vt([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new sn({fog:!1,toneMapped:!1});this.lightPlane=new ai(i,r),this.add(this.lightPlane),i=new ie,i.setAttribute("position",new Vt([0,0,0,0,0,1],3)),this.targetLine=new ai(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),dp.setFromMatrixPosition(this.light.matrixWorld),Ga.setFromMatrixPosition(this.light.target.matrixWorld),fp.subVectors(Ga,dp),this.lightPlane.lookAt(Ga),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Ga),this.targetLine.scale.z=fp.length()}},Wa=new O,Pe=new xr,$u=class extends kn{constructor(t){let e=new ie,n=new sn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(m,x){c(m),c(x)}function c(m){i.push(0,0,0),r.push(0,0,0),o[m]===void 0&&(o[m]=[]),o[m].push(i.length/3-1)}e.setAttribute("position",new Vt(i,3)),e.setAttribute("color",new Vt(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let l=new zt(16755200),h=new zt(16711680),d=new zt(43775),u=new zt(16777215),f=new zt(3355443);this.setColors(l,h,d,u,f)}setColors(t,e,n,i,r){let a=this.geometry.getAttribute("color");a.setXYZ(0,t.r,t.g,t.b),a.setXYZ(1,t.r,t.g,t.b),a.setXYZ(2,t.r,t.g,t.b),a.setXYZ(3,t.r,t.g,t.b),a.setXYZ(4,t.r,t.g,t.b),a.setXYZ(5,t.r,t.g,t.b),a.setXYZ(6,t.r,t.g,t.b),a.setXYZ(7,t.r,t.g,t.b),a.setXYZ(8,t.r,t.g,t.b),a.setXYZ(9,t.r,t.g,t.b),a.setXYZ(10,t.r,t.g,t.b),a.setXYZ(11,t.r,t.g,t.b),a.setXYZ(12,t.r,t.g,t.b),a.setXYZ(13,t.r,t.g,t.b),a.setXYZ(14,t.r,t.g,t.b),a.setXYZ(15,t.r,t.g,t.b),a.setXYZ(16,t.r,t.g,t.b),a.setXYZ(17,t.r,t.g,t.b),a.setXYZ(18,t.r,t.g,t.b),a.setXYZ(19,t.r,t.g,t.b),a.setXYZ(20,t.r,t.g,t.b),a.setXYZ(21,t.r,t.g,t.b),a.setXYZ(22,t.r,t.g,t.b),a.setXYZ(23,t.r,t.g,t.b),a.setXYZ(24,e.r,e.g,e.b),a.setXYZ(25,e.r,e.g,e.b),a.setXYZ(26,e.r,e.g,e.b),a.setXYZ(27,e.r,e.g,e.b),a.setXYZ(28,e.r,e.g,e.b),a.setXYZ(29,e.r,e.g,e.b),a.setXYZ(30,e.r,e.g,e.b),a.setXYZ(31,e.r,e.g,e.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0}update(){let t=this.geometry,e=this.pointMap,n=1,i=1;Pe.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),De("c",e,t,Pe,0,0,-1),De("t",e,t,Pe,0,0,1),De("n1",e,t,Pe,-n,-i,-1),De("n2",e,t,Pe,n,-i,-1),De("n3",e,t,Pe,-n,i,-1),De("n4",e,t,Pe,n,i,-1),De("f1",e,t,Pe,-n,-i,1),De("f2",e,t,Pe,n,-i,1),De("f3",e,t,Pe,-n,i,1),De("f4",e,t,Pe,n,i,1),De("u1",e,t,Pe,n*.7,i*1.1,-1),De("u2",e,t,Pe,-n*.7,i*1.1,-1),De("u3",e,t,Pe,0,i*2,-1),De("cf1",e,t,Pe,-n,0,1),De("cf2",e,t,Pe,n,0,1),De("cf3",e,t,Pe,0,-i,1),De("cf4",e,t,Pe,0,i,1),De("cn1",e,t,Pe,-n,0,-1),De("cn2",e,t,Pe,n,0,-1),De("cn3",e,t,Pe,0,-i,-1),De("cn4",e,t,Pe,0,i,-1),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function De(s,t,e,n,i,r,o){Wa.set(i,r,o).unproject(n);let a=t[s];if(a!==void 0){let c=e.getAttribute("position");for(let l=0,h=a.length;l<h;l++)c.setXYZ(a[l],Wa.x,Wa.y,Wa.z)}}var Xa=new Ve,Ku=class extends kn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new ie;r.setIndex(new xe(n,1)),r.setAttribute("position",new xe(i,3)),super(r,new sn({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(t){if(t!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&Xa.setFromObject(this.object),Xa.isEmpty())return;let e=Xa.min,n=Xa.max,i=this.geometry.attributes.position,r=i.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=e.x,r[4]=n.y,r[5]=n.z,r[6]=e.x,r[7]=e.y,r[8]=n.z,r[9]=n.x,r[10]=e.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=e.z,r[15]=e.x,r[16]=n.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=n.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},ju=class extends kn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new ie;r.setIndex(new xe(n,1)),r.setAttribute("position",new Vt(i,3)),super(r,new sn({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}},Qu=class extends ai{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new ie;o.setAttribute("position",new Vt(r,3)),o.computeBoundingSphere(),super(o,new sn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],c=new ie;c.setAttribute("position",new Vt(a,3)),c.computeBoundingSphere(),this.add(new be(c,new oi({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},pp=new O,qa,Nh,td=class extends ge{constructor(t=new O(0,0,1),e=new O(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",qa===void 0&&(qa=new ie,qa.setAttribute("position",new Vt([0,0,0,0,1,0],3)),Nh=new Ar(0,.5,1,5,1),Nh.translate(0,-.5,0)),this.position.copy(e),this.line=new ai(qa,new sn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new be(Nh,new oi({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,o)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{pp.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(pp,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},ed=class extends kn{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new ie;i.setAttribute("position",new Vt(e,3)),i.setAttribute("color",new Vt(n,3));let r=new sn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new zt,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},nd=class{constructor(){this.type="ShapePath",this.color=new zt,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new Rs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,o){return this.currentPath.bezierCurveTo(t,e,n,i,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(p){let _=[];for(let v=0,y=p.length;v<y;v++){let R=p[v],E=new wi;E.curves=R.curves,_.push(E)}return _}function n(p,_){let v=_.length,y=!1;for(let R=v-1,E=0;E<v;R=E++){let C=_[R],L=_[E],S=L.x-C.x,M=L.y-C.y;if(Math.abs(M)>Number.EPSILON){if(M<0&&(C=_[E],S=-S,L=_[R],M=-M),p.y<C.y||p.y>L.y)continue;if(p.y===C.y){if(p.x===C.x)return!0}else{let U=M*(p.x-C.x)-S*(p.y-C.y);if(U===0)return!0;if(U<0)continue;y=!y}}else{if(p.y!==C.y)continue;if(L.x<=p.x&&p.x<=C.x||C.x<=p.x&&p.x<=L.x)return!0}}return y}let i=si.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,c,l=[];if(r.length===1)return a=r[0],c=new wi,c.curves=a.curves,l.push(c),l;let h=!i(r[0].getPoints());h=t?!h:h;let d=[],u=[],f=[],m=0,x;u[m]=void 0,f[m]=[];for(let p=0,_=r.length;p<_;p++)a=r[p],x=a.getPoints(),o=i(x),o=t?!o:o,o?(!h&&u[m]&&m++,u[m]={s:new wi,p:x},u[m].s.curves=a.curves,h&&m++,f[m]=[]):f[m].push({h:a,p:x[0]});if(!u[0])return e(r);if(u.length>1){let p=!1,_=0;for(let v=0,y=u.length;v<y;v++)d[v]=[];for(let v=0,y=u.length;v<y;v++){let R=f[v];for(let E=0;E<R.length;E++){let C=R[E],L=!0;for(let S=0;S<u.length;S++)n(C.p,u[S].p)&&(v!==S&&_++,L?(L=!1,d[S].push(C)):p=!0);L&&d[v].push(C)}}_>0&&p===!1&&(f=d)}let g;for(let p=0,_=u.length;p<_;p++){c=u[p].s,l.push(c),g=f[p];for(let v=0,y=g.length;v<y;v++)c.holes.push(g[v].h)}return l}},id=class extends zn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}},sd=class extends Pn{constructor(t=1,e=1,n=1,i={}){console.warn('THREE.WebGLMultipleRenderTargets has been deprecated and will be removed in r172. Use THREE.WebGLRenderTarget and set the "count" parameter to enable MRT.'),super(t,e,{...i,count:n}),this.isWebGLMultipleRenderTargets=!0}get texture(){return this.textures}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var wm=[{id:"wrist",title:"White #9 \xB7 Forearm",frame:512,layer:"fitted",yaw:1.05,pitch:.04,zoom:1.93,pan:[0,.42,.14]},{id:"front",title:"White #9 \xB7 Grip",frame:170,layer:"fitted",yaw:.24,pitch:.1,zoom:1.59,pan:[0,.275,0]},{id:"back",title:"White #9 \xB7 Jersey",frame:170,layer:"fitted",yaw:3.4,pitch:.32,zoom:2.05,pan:[0,.35,0]},{id:"fourteen",title:"White #14 \xB7 Drive",frame:367,layer:"capture",yaw:2.13,pitch:.135,zoom:2.14,pan:[1.68,-.33,-.49]},{id:"basket",title:"Rebound",frame:667,layer:"capture",yaw:1.52,pitch:.11,zoom:1.22,pan:[.57,-.92,-.16]},{id:"twenty",title:"Navy #20 \xB7 Close-up",frame:667,layer:"capture",yaw:1.52,pitch:.11,zoom:2.4,pan:[.57,-1.22,-.13]}];var H1=Jn.clamp,Wl=Jn.smoothstep,$o=O,Lr=Qt,Pr=(s,t)=>s.clone().sub(t),Vn=(s,t)=>s.lengthSq()>1e-9?s.normalize():t.clone(),Em=(s,t,e)=>new Lr().makeTranslation(s.x,s.y,s.z).multiply(t).multiply(new Lr().makeTranslation(-e.x,-e.y,-e.z));function Am(s,t){let e=new $o().crossVectors(s,t).normalize();return new Lr().makeBasis(s,new $o().crossVectors(e,s).normalize(),e)}var Ko;function Tm(s){var e;if(Ko)return;Ko=[[],[]];let t=Object.keys(s.parents);for(let n of new Set(s.index)){let i=t[s.bone[n*4]];if(!/^(hand|finger)/.test(i))continue;let r=i.startsWith("hand")?0:Number(i[6]),o=i.endsWith(".L")?0:1,a=(e=Ko[o])[r]??(e[r]=[]),c=[];for(let l=0;l<4;l++){let h=4*n+l,d=s.weights[h];if(!d)continue;let u=t[s.bone[h]],f=u.startsWith("finger")?3*(Number(u[6])-1)+Number(u[8]):0;c.push({segment:f,w:d})}a.push({x:s.xyz[3*n],y:s.xyz[3*n+1],z:s.xyz[3*n+2],contributions:c})}}function Jo(s,t,e,n=1){let i=1/0;for(let r=0;r<s.length;r+=n){let{x:o,y:a,z:c,contributions:l}=s[r],h=-e.x,d=-e.y,u=-e.z;for(let f=0;f<l.length;f++){let{segment:m,w:x}=l[f],g=t[m].elements;h+=x*(o*g[0]+a*g[4]+c*g[8]+g[12]),d+=x*(o*g[1]+a*g[5]+c*g[9]+g[13]),u+=x*(o*g[2]+a*g[6]+c*g[10]+g[14])}i=Math.min(i,h*h+d*d+u*u)}return Math.sqrt(i)}function Cm(s,t,e,n,i,r,o,a,c,l=!1){let h=s[9+t],d=s[7+t],u=h.distanceTo(e);if(!Ko||u>=.345)return!1;let f=t===0?1:-1,m=c===0?1.075:1.04,x=.1197,g=Ko[t],p=Vn(Pr(d,e),r.clone().multiplyScalar(f)),_=Vn(Pr(h,e),p).lerp(p,1-Wl(u,.035,.155)),v=l?u:u<.174?.174:u<.194?.174+.02*((u-.174)/.02)**2*(2-(u-.174)/.02):u,y=l?h:e.clone().addScaledVector(Vn(_,p),v);l||(s[9+t]=y);let R=Vn(Pr(y,d),a),E=Vn(Pr(e,y),a),C=1-Wl(v,.219,.32),L=r.clone().multiplyScalar(-f).addScaledVector(o,-.4),S=E.clone().addScaledVector(R,-E.dot(R));S.length()<.08&&S.copy(o).negate();let M=Vn(L.lerp(Vn(S,a),C),a),U=M.clone().addScaledVector(E,-M.dot(E));U.lengthSq()<.001&&(U=new $o().crossVectors(E,r)),U.lengthSq()<.001&&(U=new $o().crossVectors(E,o)),U.normalize();let V=n("hand"),N=Vn(Pr(n("finger3-1"),V),a),P=Vn(N.clone().cross(Pr(n("finger2-1"),n("finger5-1"))).multiplyScalar(f),o),w=Vn(N.clone().cross(P),r),T=Am(N,P).transpose(),F=Array(16),D=Array(16),B=1-Wl(v,.25,.32),J=Math.asin(H1((.169-.022*Wl(v,.21,.283))/v,0,.99)),dt=.025+(l?.085:.037)*C;l&&(J-=.12*C);function bt(G,q){let ot=F[0];for(let $=1;$<=3;$++){let Rt=(G-1)*3+$,Tt=D[Rt]??(D[Rt]="finger"+G+"-"+$),Bt=n(Tt),ft=([0,.125,.15,.075][$]+(G-3)*.015)*(G===1?.45:1)*(1-C)+C*([0,.23,.29,.16][$]+(G-3)*.015)*(G===1?-.1:.9)+q*[0,.62,.34,.2][$],At=new Lr().makeRotationAxis(w,ft);$===1&&At.multiply(new Lr().makeRotationAxis(P,f*(G-3)*dt)),ot=F[Rt]=ot.clone().multiply(Em(Bt,At,Bt))}}function Mt(G){let q=E.clone().multiplyScalar(Math.cos(G)).addScaledVector(U,-Math.sin(G)),ot=Vn(R.clone().lerp(E,.45*C).lerp(q,B),q),$=Vn(M.clone().lerp(E,B),E);Math.abs(ot.dot($))>.978&&($=U);let Rt=Am(ot,$);l&&Rt.multiply(new Lr().makeRotationX(-f*.08*C)),Rt.multiply(T).scale(new $o(m,m,m)),F[0]=Em(y,Rt,V);for(let Tt=1;Tt<=5;Tt++)bt(Tt,0)}Mt(J);for(let G=0;G<6;G++){let q=Jo(g[0],F,e)-x;for(let ot=1;ot<=5;ot++)q=Math.min(q,Jo(g[ot],F,e,1)-x);if(q>-26e-5||G===5)break;B=Math.min(1,B+Math.min(.5,.05-q*12)),J+=Math.min(.24,.006-q*7.5),Mt(J)}for(let G=1;G<=5;G++){let q=-.48,ot=.48*C,$=Jo(g[G],F,e);if(!(Math.abs($-x)<8e-4)){$<x?ot=0:q=0;for(let Rt=0;Rt<7;Rt++){let Tt=(q+ot)/2;bt(G,Tt),Jo(g[G],F,e)<x?ot=Tt:q=Tt}bt(G,q),Jo(g[G],F,e)<Math.min($,x-2e-4)&&bt(G,0)}}i("hand",F[0]);for(let G=1;G<16;G++)i(D[G],F[G]);return!0}var Rm=[{slot:0,number:9,directFrames:351,interpolatedFrames:349,maxInterpolatedRun:1,shapeFramesWithAtLeast8Cameras:325,lengthsMm:{torso:512.523,shoulders:369.116,hips:208.07,upperArm:305.769,forearm:272.409,thigh:438.604,shin:440.502},maxLengthErrorMm:1.225276,maxJointRoundingErrorMm:.833961,minForearmMm:271.23606,minAnkleHeightMm:94,minWristToBallCentreMm:170.695636,closestWrist:{frame:609,side:"left"}},{slot:1,number:2,directFrames:351,interpolatedFrames:349,maxInterpolatedRun:1,shapeFramesWithAtLeast8Cameras:351,lengthsMm:{torso:518.195,shoulders:368.171,hips:207.095,upperArm:314.65,forearm:279.35,thigh:443.057,shin:434.215},maxLengthErrorMm:1.29609,maxJointRoundingErrorMm:.835822,minForearmMm:278.053952,minAnkleHeightMm:96,minWristToBallCentreMm:170.795199,closestWrist:{frame:2,side:"left"}},{slot:2,number:14,directFrames:351,interpolatedFrames:349,maxInterpolatedRun:1,shapeFramesWithAtLeast8Cameras:347,lengthsMm:{torso:539.455,shoulders:381.734,hips:217.329,upperArm:326.939,forearm:286.278,thigh:467.068,shin:467.045},maxLengthErrorMm:1.22686,maxJointRoundingErrorMm:.840799,minForearmMm:285.247261,minAnkleHeightMm:95,minWristToBallCentreMm:173.104015,closestWrist:{frame:440,side:"right"}},{slot:3,number:6,directFrames:351,interpolatedFrames:349,maxInterpolatedRun:1,shapeFramesWithAtLeast8Cameras:337,lengthsMm:{torso:515.477,shoulders:373.38,hips:215.554,upperArm:311.275,forearm:269.657,thigh:445.941,shin:442.804},maxLengthErrorMm:1.355737,maxJointRoundingErrorMm:.837571,minForearmMm:268.479049,minAnkleHeightMm:96,minWristToBallCentreMm:170.076453,closestWrist:{frame:100,side:"left"}},{slot:4,number:23,directFrames:351,interpolatedFrames:349,maxInterpolatedRun:1,shapeFramesWithAtLeast8Cameras:350,lengthsMm:{torso:539.28,shoulders:379.547,hips:218.293,upperArm:318.139,forearm:279.332,thigh:456.125,shin:453.709},maxLengthErrorMm:1.282084,maxJointRoundingErrorMm:.847354,minForearmMm:278.111488,minAnkleHeightMm:97,minWristToBallCentreMm:1660.013855,closestWrist:{frame:141,side:"left"}},{slot:5,number:19,directFrames:351,interpolatedFrames:349,maxInterpolatedRun:1,shapeFramesWithAtLeast8Cameras:342,lengthsMm:{torso:563.917,shoulders:389.356,hips:222.953,upperArm:342.498,forearm:299.483,thigh:487.011,shin:486.219},maxLengthErrorMm:1.27295,maxJointRoundingErrorMm:.845623,minForearmMm:298.345437,minAnkleHeightMm:119,minWristToBallCentreMm:172.145287,closestWrist:{frame:262,side:"left"}},{slot:6,number:25,directFrames:351,interpolatedFrames:349,maxInterpolatedRun:1,shapeFramesWithAtLeast8Cameras:346,lengthsMm:{torso:536.051,shoulders:378.133,hips:218.87,upperArm:320.636,forearm:281.113,thigh:453.414,shin:455.923},maxLengthErrorMm:1.260743,maxJointRoundingErrorMm:.852648,minForearmMm:279.948209,minAnkleHeightMm:95,minWristToBallCentreMm:169.508112,closestWrist:{frame:343,side:"left"}},{slot:7,number:20,directFrames:351,interpolatedFrames:349,maxInterpolatedRun:1,shapeFramesWithAtLeast8Cameras:335,lengthsMm:{torso:534.631,shoulders:373.699,hips:214.301,upperArm:316.947,forearm:278.279,thigh:458.517,shin:460.354},maxLengthErrorMm:1.227746,maxJointRoundingErrorMm:.837286,minForearmMm:277.142563,minAnkleHeightMm:97,minWristToBallCentreMm:567.237164,closestWrist:{frame:195,side:"right"}},{slot:8,number:3,directFrames:351,interpolatedFrames:349,maxInterpolatedRun:1,shapeFramesWithAtLeast8Cameras:329,lengthsMm:{torso:516.241,shoulders:361.037,hips:207.71,upperArm:312.288,forearm:278.661,thigh:440.746,shin:437.753},maxLengthErrorMm:1.399549,maxJointRoundingErrorMm:.845329,minForearmMm:277.261609,minAnkleHeightMm:96,minWristToBallCentreMm:623.763577,closestWrist:{frame:574,side:"right"}},{slot:9,number:51,directFrames:351,interpolatedFrames:349,maxInterpolatedRun:1,shapeFramesWithAtLeast8Cameras:347,lengthsMm:{torso:507.902,shoulders:363.951,hips:205.482,upperArm:303.44,forearm:265.654,thigh:426.764,shin:420.515},maxLengthErrorMm:1.272841,maxJointRoundingErrorMm:.836344,minForearmMm:264.459827,minAnkleHeightMm:94,minWristToBallCentreMm:171.452617,closestWrist:{frame:292,side:"right"}}];var{sin:Xl,cos:ql,PI:Yl,abs:W1,min:X1,max:wd}=Math,jo=(s,t,e)=>X1(e,wd(t,s)),q1=(s,t,e)=>s+(t-s)*e,Y1=[[15355951,3350054,13493305,14173735,16740945],[15987700,14606031,15987695,14606306,16053233],[13878722,11183283,16248294,15657453,13354449],[14869467,10203585,15921909,15263970,12502217],[14473427,11644079,15987697,14211293,15131613],[15658737,2762544,2499371,16185076,14078155],[14077131,11182759,15395305,15395053,13021874],[16053233,12765135,15462897,15856107,14542318],[2170404,1512732,3222834,12949612,13014366],[14631990,5255474,15573822,11675178,14635317]];function Im(s,t,e,n,i){let[r,o,a,c,l]=Y1[e],h=s.Vector3,d=n("Mesh, rubber and laces",{normalMap:i,normalScale:new s.Vector2(.2,.2),vertexColors:!0,roughness:.68}),u=new h(0,1,0),f=new Map;return[1,-1].map(m=>{let x=[],g=[],p=[],_=[];function v(P,w,T,F,D,B){x.push(P,w,T),p.push(F,D),f.has(B)||f.set(B,new s.Color(B).toArray()),g.push(...f.get(B))}function y(P,w,T){let F=x.length/3;for(let D=0;D<=w;D++)for(let B=0;B<=P;B++){let J=F+B+D*(P+1);T(B,D,B/P,D/w),B<P&&D<w&&_.push(J,J+1,J+P+1,J+P+1,J+1,J+P+2)}}let R=[[.003,.003,.07,-.06,l],[.059,0,.212,.08,l],[.063,.006,.221,.086,l],[.065,.012,.224,.087,c],[.066,.025,.225,.087,c],[.066,.03,.224,.086,c],[.064,.032,.221,.084,o],[.063,.037,.222,.084,r],[.062,.049,.213,.082,r],[.06,.063,.199,.08,r],[.057,.081,.16,.078,r],[.054,.104,.115,.075,r],[.053,.123,.078,.073,r],[.053,.135,.051,.069,o],[.044,.137,.044,.058,o],[.04,.103,.037,.05,o]],E=(P,w)=>Math.sign(P)*W1(P)**w;function C(P,w){let[T,F,D,B]=R[P],J=q1(-B,D,.5+.5*E(ql(w),.87)),dt=jo((J-.092)/.127,0,1),bt=T*E(Xl(w),P<11?.73:.91)*(1-.14*jo((.1-J)/.12,0,1))-.005*dt*m,Mt=.018*dt*dt,G=F+Mt+(P>7?jo((P-7)/6,0,1)*(.007*ql(w)-.012*Xl(w)**2):0);return new h(bt,G,J)}y(24,R.length-1,(P,w,T,F)=>{let D=C(w,T*2*Yl);v(D.x,D.y,D.z,T*.6,F*.22,R[w][4])});for(let P of[-1,1]){let w=[.046,.042,.038,.02,.01,0,-.003];y(6,2,(T,F,D,B)=>{let J=7+(F===0?0:F===1?2:5),dt=P*(Yl*(.34+.66*D)+B*w[T]*7),bt=C(J,dt),Mt=bt.y-.015*B*B*(1-D);v(bt.x+.0012*P,Mt,bt.z-.0015*D,D*.38,B*.18,o)})}function L(P,w,T,F){let D=w.clone().sub(P).normalize(),B=D.clone().cross(u).normalize(),J=D.clone().cross(B).normalize();y(5,1,(dt,bt,Mt,G)=>{let q=P.clone().lerp(w,G).addScaledVector(B,T*ql(Mt*2*Yl)).addScaledVector(J,T*Xl(Mt*2*Yl));v(q.x,q.y,q.z,Mt,G,F)})}function S(P){return .169-.49*P-.003*P*P}y(4,6,(P,w,T,F)=>{let D=.028+.147*F;v((T-.5)*(.091-.019*F),S(D)-.007*(T-.5)**2*4,D,T*.13,F*.22,o)});for(let P=0;P<6;P++){let w=.05+P*.019;for(let T of[-1,1]){let F=.036-P*.001,D=new h(-F*T,S(w)-.004,w),B=new h(0,S(w+.0095)+.005+.001*T,w+.0095),J=new h(F*T,S(w+.019)-.004,w+.019);L(D,B,.0032,a),L(B,J,.0032,a)}}let M=new s.BufferGeometry;M.setAttribute("position",new s.Float32BufferAttribute(x,3)),M.setAttribute("color",new s.Float32BufferAttribute(g,3)),M.setAttribute("uv",new s.Float32BufferAttribute(p,2)),M.setIndex(_),M.computeVertexNormals();let U=new s.Mesh(M,d);U.name=(m>0?"Left":"Right")+" low-top shoe",U.receiveShadow=U.castShadow=!0,t.add(U);let V=new s.Matrix4;function N(P,w,T,F,D,B){let J=F.clone();J.y=0,J.lengthSq()<.002&&J.copy(D||new h(0,0,1)),J.normalize();let dt=u.clone().cross(J).normalize(),bt=w.clone().sub(P).dot(dt);J.addScaledVector(dt,jo(1.6*bt+.081*m,-.61,.61)).normalize();let Mt=.96+.55*(B-.93),G=wd(0,T.y-.108*Mt),q=-jo(G/.214,0,.89)*.95,ot=J.clone().multiplyScalar(ql(q)).addScaledVector(u,Xl(q)),$=u.clone().cross(ot).normalize(),Rt=ot.clone().cross($).normalize();return U.position.copy(T).addScaledVector(Rt,-.108*Mt),U.position.y=wd(.001,U.position.y),U.scale.setScalar(Mt),U.quaternion.setFromRotationMatrix(V.makeBasis($,Rt,ot)),J}return{mesh:U,pose:N}})}var{sin:me,cos:Kn,abs:jn,exp:Pm,sqrt:Z1,PI:qi,min:Ed,max:Dr}=Math,Nr=(s,t=0,e=1)=>Ed(e,Dr(t,s)),Ur=(s,t,e)=>s+(t-s)*e,Ae=s=>Nr(s)**2*(3-2*Nr(s)),Nn=s=>Pm(-s*s),J1=[9,2,14,6,23,19,25,20,3,51],Lm=s=>new URL("kit/"+s,location.href).href,Qo=new WeakMap;function $1(s,t){let e=s.TextureLoader,n=Qo.get(e);if(!n){let i,r,o=new Promise((c,l)=>{i=c,r=l}),a=t.load(Lm("normal.png"),()=>i(),void 0,()=>{Qo.delete(e),r(new Error("Could not load the knit surface."))});a.anisotropy=4,n={promise:o,map:a,users:0},Qo.set(e,n)}return n.users++,{map:n.map,promise:n.promise,release(){--n.users===0&&(Qo.get(e)===n&&Qo.delete(e),n.map.dispose())}}}function Ad(s,t,e=0,n=!1){let i=s.Vector3,r=(H,K)=>new i().subVectors(H,K),o=(H,K)=>new i().crossVectors(H,K).normalize(),a=(H,K)=>H.clone().lerp(K,.5),c=e,l=c>=5,h=new s.Group;h.name=(l?"Navy ":"White ")+J1[c]+" / fitted sportswear",t.add(h);let d=[],u=new Map,f=new Set,m=new s.TextureLoader;function x(H){if(u.has(H))return u.get(H);let K,ht;d.push(new Promise((A,b)=>{K=A,ht=b}));let st=m.load(Lm(H),()=>K(),void 0,()=>ht(new Error("Kit texture unavailable: "+H)));return st.anisotropy=4,st.colorSpace=s.SRGBColorSpace,u.set(H,st),st}function g(H,K){let ht=new s.MeshStandardMaterial({name:H,roughness:.79,metalness:0,side:s.DoubleSide,...K});return f.add(ht),ht}let p=$1(s,m),_=p.map;d.push(p.promise);let v={normalMap:_,normalScale:new s.Vector2(.3,.3)},y=g("Piping and binding",{vertexColors:!0}),R=g("Knit and compression wear",{...v,vertexColors:!0}),E=new Map;function C(H){return E.has(H)||E.set(H,new s.Color(H)),E.get(H)}function L(H,K){let ht=new s.Mesh(new s.BufferGeometry,K),st=ht.geometry;ht.name=H,ht.frustumCulled=!1,ht.receiveShadow=!0,ht.castShadow=!0,h.add(ht);let A,b=[],W=[],tt=[];function rt(Z,_t,pt,Ct=0){let mt=b.length/2,Ht=(Ut,Zt)=>mt+Zt*(Z+1)+Ut;for(let Ut=0;Ut<=_t;Ut++)for(let Zt=0;Zt<=Z;Zt++){let[X,at,j]=pt(Zt,Ut,Zt/Z,Ut/_t);if(b.push(X,at),j!=null){let St=C(j);tt.push(St.r,St.g,St.b)}let nt=Ht(Zt,Ut);Ut<_t&&Zt<Z&&(Ut<Ct&&Zt<Z/2?W.push(nt,nt+Z+1,nt+1,nt+1,nt+Z+1,nt+Z+2):W.push(nt,nt+Z+1,nt+Z+2,nt,nt+Z+2,nt+1))}return Ht}function Y(Z,_t){let pt=b.length/2,Ct=Z.attributes.uv,mt=Z.index.array,Ht=C(_t);for(let Ut=0;Ut<Ct.count;Ut++)b.push(Ct.getX(Ut),Ct.getY(Ut)),tt.push(Ht.r,Ht.g,Ht.b);for(let Ut=0;Ut<mt.length;Ut+=3)W.push(pt+mt[Ut],pt+mt[Ut+2],pt+mt[Ut+1]);return pt}function vt(){let Z=new s.BufferAttribute(new Float32Array(b.length/2*3),3);Z.setUsage(s.DynamicDrawUsage),st.setAttribute("position",Z),A=Z.array,st.setAttribute("uv",new s.Float32BufferAttribute(b,2)),tt.length&&st.setAttribute("color",new s.Float32BufferAttribute(tt,3)),st.setIndex(W),b=W=tt=null}function gt(Z,_t){A[Z*3]=_t.x,A[Z*3+1]=_t.y,A[Z*3+2]=_t.z}function ut(Z){return new i().fromArray(A,Z*3)}function wt(){st.attributes.position.needsUpdate=!0,st.computeVertexNormals(),st.boundingBox=null,st.boundingSphere=null}return{obj:ht,grid:rt,lining:Y,setup:vt,set:gt,get:ut,finish:wt}}let S=l?1318713:15198702,M=l?1844548:13226718,U=l?12207957:5718129,V=l?15849950:14069076,[N,P,w,T]=n?[48,50,20,14]:[24,24,10,7],F=L("Neck and arm bindings",y),D=[1,-1].map(H=>{let K=H>0?"front":"back",ht=g(K+" / screen print",{...v,map:x(c?c+".webp":K+".png")});n&&(ht.side=s.FrontSide,ht.vertexColors=!0,ht.normalScale=new s.Vector2(.42,.42));let st=L("Jersey / "+K,ht),A=[],b=st.grid(N,P,(W,tt)=>{let rt=W*2/N-1,Y=Ed(W,N-W),vt=tt/w,gt=.62*Ae(vt)+.38*vt*vt,ut,wt,Z=0;if(tt>=w){let we=Math.sign(rt)*(Y<=T?Ur(1,.3333333333333333,Y/T):(N/2-Y)/(N/2-T)/3);ut=Ur(we,rt,Ae((tt-w)/(n?11:6))),wt=.37+.63*(tt-w)/(P-w)}else if(Y>=T){let we=(W-N/2)/(N/2-T);ut=Ur(me(we*qi/2),we,gt)/3,wt=Ur((H>0?.223:.056)*Kn(we*qi/2)**2*(1+.62*me(we*qi/2)**2),.37,gt)}else{let we=(T-Y)/T;ut=Math.sign(rt)*Ur(1/3,.728-.115*me(qi*vt)+.272*vt**3,we),Z=.031*we*we,wt=Ur(Z,.37,gt)}let _t=H*ut,pt=(H>0?ut:2+ut)*qi/2,Ct=Nn((wt-.34)/.27),mt=.004*Nn((wt-.81)/.1),Ht=_t*(1.235+.035*ut*ut-.27*ut**4)*(.186+.033*Ct+mt-.009*Ae((wt-.86)/.14)),Ut=1-wt+.077*Nn(wt/.128),Zt=n&&H>0?.03*Nn((jn(ut)-.7)/.2)*Nn((wt-.26)/.13):0,X=(H<0?.073:.017)*Nn((jn(ut)-.65)/.39)*Nn((wt-.153)/.17)+Zt,at=H*Kn(ut*qi/2)*Z1(Dr(0,1-Pm(-Dr(0,wt-Z)*16)))*(.125+.025*Ct+mt+X),j=wt+.024*Kn(4*pt+.7)+.021*me(pt-.4),nt=pt+.09*Kn(2*pt+4*wt)-.1*wt+.042*me(5*pt-3*wt),St=.5*ut+.5,yt=c?.002+.496*St+(H<0?.5:0):St,qt=Ae((wt-.33)/.65);if(!n){let we=(.0027+.003*me(pt)**2+.002*wt)*(me(11*nt+2*wt)+.5*me(17*pt-4*wt)+.38*me(15*pt+5*wt));return we+=.006*Nn((j-.81)/.15)*me(42*j+1.1*me(4*pt))+.003*me(7*pt+17*wt),we*=Ae((wt-Z)/.1)*Ae((1.025-wt)/.11),A.push({x:Ht+we*me(pt),z:at+we*Kn(pt),y:Ut,twist:qt}),[yt,Ut]}let jt=me(pt),le=Kn(pt),Dt=jt*jt,se=Nn((j-.795)/.15),Te=Dt*Nn((wt-.411)/.18)*Ae((wt-Z)/.16),$e=Te*me(41*wt+6*jn(le)+.7*jt),We=(.0014+.0035*Dt+.0028*wt)*(me(11*nt+2*wt)+.51*me(17*pt-4*wt+.55*Kn(3*pt))+.32*me(23*pt+5*wt));We+=.0055*$e+.005*se*me(48*j+1.1*me(4*pt)),We+=.003*Nn((j-.895)/.094)*me(63*j+3*jt)+.0027*me(7*pt+17*wt)*Nn((wt-.69)/.22),We*=Ae((wt-Z)/.1)*Ae((1.016-wt)/.116);let Xe=.005*me(3*pt+12*wt)*Ae((wt-Z)/.2)*Ae((1-wt)/.13),Ke=(.008*me(5*pt+.7)+.005*Kn(2*pt+.4)+.003*me(13*pt))*Ae((wt-.64)/.36),_n=1-.09*Ae((wt-.81)/.15),je=Ae((jn(ut)-.235)/.31)*Ae((.365-wt)/.29);A.push({x:(Ht+We*jt)*_n,z:(at+We*le)*_n,y:Ut+Xe+Ke,twist:qt,arm:_t>0?0:1,strap:je,lift:.032*Te,drawX:-.003*$e*jt,drawZ:-.003*$e*le});let Hn=255-Math.round(7*Te+12*Ae((wt-.82)/.12)+5*Nr(-We/.011)),Se=wt+.085*Ae((wt-.27)/.55)*(1-Ae((wt-.82)/.18));return[yt,1-Se,Hn*65793]},n?w:0);return st.setup(),{patch:st,verts:A,at:b}});function B(H,K){let ht=F.grid(H,3,(st,A,b,W)=>[b,W,[S,U,V,S][A]]);return()=>{for(let st=0;st<=H;st++){let[A,b]=K(st),W=A[0].patch.get(A[1]),tt=r(b[0].patch.get(b[1]),W).normalize(),rt=new i().fromBufferAttribute(A[0].patch.obj.geometry.attributes.normal,A[1]);W.addScaledVector(rt,.0019);for(let Y=0;Y<4;Y++)F.set(ht(st,Y),W.clone().addScaledVector(tt,Y*.004))}}}let J=[];function dt(){let[H,K]=D,ht=[],st=(Z,_t,pt)=>[Z.patch.obj.geometry.attributes,Z.at(_t,pt)],A=(Z,_t)=>ht.push([H.at(Z,_t),K.at(N-Z,_t)]);for(let Z=0;Z<=T;Z++)A(Z,0),A(N-Z,0);for(let Z=w;Z<=P;Z++)A(0,Z),A(N,Z);let b=D.map(({patch:Z})=>{let _t=Z.obj.geometry;return{attr:_t.attributes,start:F.lining(_t,l?1317682:13948639)}}),W=new i,tt=new i,rt=new i,Y=new i;J.push(()=>{let Z=H.patch.obj.geometry.attributes.normal,_t=K.patch.obj.geometry.attributes.normal;for(let[pt,Ct]of ht)tt.fromBufferAttribute(Z,pt).add(rt.fromBufferAttribute(_t,Ct)).normalize(),Z.setXYZ(pt,tt.x,tt.y,tt.z),_t.setXYZ(Ct,tt.x,tt.y,tt.z);for(let{attr:pt,start:Ct}of b)for(let mt=0;mt<pt.position.count;mt++)W.fromBufferAttribute(pt.position,mt).addScaledVector(tt.fromBufferAttribute(pt.normal,mt),-.0012),F.set(Ct+mt,W)});function vt(Z,_t,pt=1,Ct=!0){let mt=Z.length,Ht=Ct?mt:mt-1,Ut=_t.slice(1).map(([,,X])=>F.grid(Ht,1,(at,j,nt,St)=>[nt,St,X])),Zt=(X,at)=>{let[j,nt]=Z[(X+mt)%mt];return at.fromBufferAttribute(j.position,nt)};J.push(()=>{for(let X=0;X<=Ht;X++){let[at,j]=Z[X%mt];Zt(X,W),tt.fromBufferAttribute(at.normal,j),Zt(Ct?X+1:Ed(Ht,X+1),rt).sub(Zt(Ct?X-1:Dr(0,X-1),Y)),rt.crossVectors(tt,rt).normalize();for(let nt=0;nt<_t.length;nt++){let[St,yt]=_t[nt];Y.copy(W).addScaledVector(rt,pt*St*.001).addScaledVector(tt,yt*.001),nt>0&&F.set(Ut[nt-1](X,1),Y),nt<Ut.length&&F.set(Ut[nt](X,0),Y)}}})}let gt=[[4,-1.7],[0,-1.7,M],[-.75,.6,S],[2,1.3,S],[4.6,1.6,U],[6.4,1.4,S],[8.6,1.6,V],[11.5,1.2,S],[12,-.4,S]],ut=[],wt=[];for(let Z of D){for(let mt=N-T;mt>T;mt--)ut.push(st(Z,mt,0));for(let mt=0;mt<N;mt++)wt.push(st(Z,mt,P));let _t=Z===H?K:H,pt=[],Ct=[];for(let mt=0;mt<w;mt++)pt.push(st(Z,0,mt));for(let mt=w;mt>0;mt--)pt.push(st(_t,N,mt));for(let mt=w;mt<=P;mt++)Ct.push(st(Z,0,mt));vt(pt,gt,.74),vt(Ct,[[-1.6,-.2],[-.55,1.2,U],[.55,1.2,S],[1.6,-.2,U]],1,!1)}vt(ut,gt),vt(wt,[[4,-1.6],[0,-1.6,M],[-.6,.4,S],[6,.9,S],[7,-.2,M]])}if(n)dt();else for(let H of D){let K=(ht,st)=>[H,H.at(ht,st)];J.push(B(N-2*T,ht=>[K(T+ht,0),K(T+ht,2)]));for(let ht of[-1,1]){let st=ht<0?0:N;J.push(B(w,A=>[K(st,A),K(st-ht,A)]))}}F.setup();let bt=L("Shorts, liner, socks and sleeve",R);function Mt(H,K,ht){let st=bt.grid(H,K.length-1,(tt,rt,Y,vt)=>[Y,1-vt,ht?ht(tt,rt,Y,vt):K[rt][2]]),A=Array.from({length:H+1},(tt,rt)=>{let Y=2*qi*(rt/H-.5);return{sa:me(Y),ca:Kn(Y),a:Y}}),b=new i;function W(tt,rt,Y,vt,gt,ut){for(let wt=0;wt<=H;wt++){let{sa:Z,ca:_t,a:pt}=A[wt],Ct=gt?gt(pt):0;b.copy(rt).addScaledVector(Y,Z*(1+Ct)).addScaledVector(vt,_t*(1+Ct)),ut&&ut(b,pt,Z,_t,wt),bt.set(st(wt,tt),b)}}return W.at=st,W}let G=[[.083,.151,M],[.085,.186,M],[.079,.191,S],[.069,.192,S],[.065,.192,M],[.056,.192,S],[.033,.195,S],[.028,.195,M],[0,.203,S],[-.032,.209,S],[-.065,.217,S]],q=Mt(32,G),ot=Array.from({length:33},()=>new i),$=Array.from({length:9},()=>new i),Rt=[];for(let H=0;H<2;H++){let K=H?-1:1,ht=[[.14,.11,S],[.2,.115,S],[.25,.121,S],[.34,.124,S],[.45,.123,S],[.57,.123,S],[.61,.124,S],[.63,.125,U],[.646,.125,S],[.658,.126,V],[.671,.126,S],[.68,.125,S],[.674,.103,M]],st=l?1710370:14541805,A=[1,2,3,4,5,8].includes(c)?1.23:.78,b=[[.48,.106,st],[.67,.104,st],[.74,.099,st],[.78,.097,st]];A>1?b.push([.91,.083,st],[1,.079,st],[1.09,.076,st],[1.23,.077,st],[1.27,.071,st],[1.261,.045,st]):b.push([.81,.092,st],[.839,.086,M],[.835,.048,M]);let W=Mt(24,ht,(vt,gt,ut)=>jn(ut-.5-.25*K)<.026&&gt<7?l?7743806:14342367:ht[gt][2]),tt=Mt(14,b),rt=[[.446,.021,14277085],[.455,.053,15329771],[.439,.054,15921907],[.412,.053,15198431],[.349,.051,15987438],[.27,.046,15592938],[.18,.041,15527145],[.142,.042,12632509],[.125,.044,15658733],[.095,.046,15461348],[.025,.045,15263968],[-.06,.044,14671059],[-.116,.037,13750474]],Y=Mt(16,rt,(vt,gt,ut)=>gt>=3&&gt<=5&&jn(jn(ut-.5)-.25)<.075&&(gt>3||jn(jn(ut-.5)-.25)>.02)?3289410:rt[gt][2]);Rt.push({dir:K,cloth:ht,side:W,liner:b,inner:tt,sock:rt,stockings:Y})}let Tt=c===0?0:c===1?1:null,Bt=[[.295,.034,13751259],[.284,.065,13555171],[.31,.066,15790581],[.355,.067,15198446],[.45,.066,14672876],[.62,.061,15067117],[.82,.055,15329773],[.94,.054,14409961],[1,.055,14672363],[1.09,.055,14671851],[1.21,.054,14278634],[1.37,.051,14541545],[1.62,.043,15001579],[1.81,.036,15987957],[1.9,.034,14410223],[1.93,.034,15263982],[1.95,.033,13160927],[1.938,.016,12765651]],Kt=Tt!=null?Mt(16,Bt):null;bt.setup();let ft=Im(s,h,c,g,_),At=!1,z=new Float64Array(51).fill(NaN);function Ot(H,K,ht){let st=!1;for(let at=5;at<=16;at++){let j=H[at],nt=3*at;(j.x!==z[nt]||j.y!==z[nt+1]||j.z!==z[nt+2])&&(j.toArray(z,nt),st=!0)}if(!st)return;let A=H,b=a(A[5],A[6]),W=a(A[11],A[12]),tt=r(b,W).normalize(),rt=r(A[5],A[6]).normalize(),Y=o(rt,tt),vt=o(tt,Y),gt=o(r(A[11],A[12]),tt);gt.dot(Y)<.05&&gt.lerp(Y,.7).normalize();let ut=Nr(A[5].distanceTo(A[6])/.418,.93,1.1),wt=Nr(b.distanceTo(W)/.515,.91,1.16),Z=b.clone().addScaledVector(tt,.067*wt),_t=W.clone().addScaledVector(tt,.019),pt=r(A[11],A[12]).normalize(),Ct=o(tt,gt),mt=n?[0,1].map(at=>Ae((r(A[7+at],A[5+at]).normalize().dot(tt)+.7)/1.4)):null,Ht=n?.8*Nr(rt.dot(tt),-.28,.28):0;for(let{patch:at,verts:j}of D){let nt=new i;for(let St=0;St<j.length;St++){let yt=j[St],qt=yt.twist,jt=n?mt[yt.arm]:0,le=(n?yt.x+jt*yt.drawX:yt.x)*ut,Dt=(n?yt.z+jt*yt.drawZ:yt.z)*ut;nt.copy(_t).lerp(Z,n?yt.y+jt*yt.lift:yt.y).addScaledVector(vt,le*(1-qt)).addScaledVector(Y,Dt*(1-qt)).addScaledVector(Ct,le*qt).addScaledVector(gt,Dt*qt),n&&nt.addScaledVector(tt,yt.strap*(.004+Ht*le-.01*jt)),at.set(St,nt)}at.finish()}for(let at of J)at();F.finish();let Ut=a(A[13],A[14]).sub(W).normalize();for(let at=0;at<G.length;at++){let[j,nt]=G[at],St=Ae((.05-j)/.15),yt=W.clone().addScaledVector(tt,Dr(0,j)).addScaledVector(Ut,Dr(0,-j)),qt=at===0?.75:1;q(at,yt,Ct.clone().multiplyScalar(nt*ut),gt.clone().multiplyScalar((.139+.008*St)*ut*qt),jt=>.009*me(jt*10)+.009*Kn(9*jt+.3*at),at===G.length-1?(jt,le,Dt,se,Te)=>ot[Te].copy(jt):null)}for(let at=0;at<=8;at++)$[at].copy(ot[0]).lerp(ot[16],at/8).addScaledVector(Ut,.055*me(qi*at/8));for(let at=0;at<2;at++){let{dir:j,cloth:nt,side:St,liner:yt,inner:qt,sock:jt,stockings:le}=Rt[at],Dt=A[11+at],se=A[13+at],Te=A[15+at],$e=r(Dt,se).normalize(),We=r(se,Te).normalize(),Xe=o(Ct,$e),Ke=o($e,Xe),_n=ft[at].pose(Dt,se,Te,gt,ht,ut),je=o(We,_n),Hn=o(je,We),Se=o(vt,We),we=o(We,Se);for(let Ce=0;Ce<nt.length;Ce++){let[ae,vn]=nt[Ce],ke=Ae((ae+.12)/.52),un=Dt.clone().lerp(se,ae).addScaledVector(pt,.01*j*ke),I=Ct.clone().lerp(Ke,ke).normalize().multiplyScalar(vn*ut),Q=gt.clone().lerp(Xe,ke).normalize().multiplyScalar((vn+.018*(1-ke))*ut);St(Ce,un,I,Q,ct=>.043*me(7*ct+j*ae*2.6)+.02*me(9*ct-j*ae*7),(ct,lt,et,It,Nt)=>{ct.addScaledVector($e,.008*me(lt*3+ae*3.2)+.013*ke*jn(et)**3);let kt=((j>0?Nt:24-Nt)+14)%24,Gt=kt<=16?ot[16+j*kt]:$[kt-16],te=[0,.33,.68,.94][Ce]??1;ct.lerp(Gt,1-te)})}for(let Ce=0;Ce<yt.length;Ce++){let[ae,vn]=yt[Ce],ke=Ae((ae-.78)/.43),un=n?vn+.004*Nn((ae-.766)/.125):vn,I=ae<1?Dt.clone().lerp(se,ae):se.clone().lerp(Te,ae-1);ae>=1&&I.addScaledVector(Se,-.029*Ae((ae-.97)/.23)).addScaledVector(we,.011*j*Ae((ae-.94)/.26)),qt(Ce,I,Ke.clone().lerp(je,ke).normalize().multiplyScalar(un*ut),Xe.clone().lerp(Hn,ke).normalize().multiplyScalar(un*ut))}for(let Ce=0;Ce<jt.length;Ce++){let[ae,vn]=jt[Ce],ke=Ae((ae-.045)/.375),un=Te.clone().lerp(se,ae).addScaledVector(Se,-.021*ke).addScaledVector(we,.009*j*ke);le(Ce,un,je.clone().multiplyScalar(vn),Hn.clone().multiplyScalar(vn+.002*ke))}}if(Kt){let at=A[5+Tt],j=A[7+Tt],nt=A[9+Tt],St=r(at,j).normalize(),yt=r(j,nt).normalize(),qt=jn(St.dot(vt))>.92?Y:vt,jt=o(St,o(qt,St)),le=jt.clone().applyQuaternion(new s.Quaternion().setFromUnitVectors(St,yt));for(let Dt=0;Dt<Bt.length;Dt++){let[se,Te]=Bt[Dt],$e=Ae((se-.67)/.66),We=St.clone().lerp(yt,$e).normalize(),Xe=jt.clone().lerp(le,$e).normalize(),Ke=o(Xe,We),_n=se<1?at.clone().lerp(j,se):j.clone().lerp(nt,se-1);Kt(Dt,_n,Xe.multiplyScalar(Te*ut),Ke.multiplyScalar(Te*ut),je=>.013*me(4*je+se*3)+.012*Kn(7*je+5*se))}}bt.finish();let Zt=bt.obj.geometry.attributes.normal,X=(at,j)=>{let nt=new i().fromBufferAttribute(Zt,at).add(new i().fromBufferAttribute(Zt,j)).normalize();Zt.setXYZ(at,nt.x,nt.y,nt.z),Zt.setXYZ(j,nt.x,nt.y,nt.z)};for(let{dir:at,side:j,cloth:nt}of Rt){for(let St=0;St<=24;St++){let yt=((at>0?St:24-St)+14)%24;yt<=16&&X(q.at(16+at*yt,G.length-1),j.at(St,0))}for(let St=0;St<nt.length;St++)X(j.at(0,St),j.at(24,St))}}function k(){if(!At){At=!0,p.release(),h.removeFromParent(),h.traverse(H=>H.geometry?.dispose());for(let H of u.values())H.dispose();for(let H of f)H.dispose()}}return{group:h,update:Ot,ready:Promise.all(d),dispose:k}}var li=O,$i=Qt;var Yi=Jn.clamp,Fr=new li(0,1,0),K1=new li(0,0,1),ta=(s,t)=>s.clone().lerp(t,.5),Sn=(s,t)=>s.clone().sub(t);function Re(s,t=K1){return s.lengthSq()>1e-9?s.normalize():t.clone()}function Ji(s,t){let e=Re(s.clone()),n=Re(e.clone().cross(t));return new $i().makeBasis(e,Re(n.clone().cross(e)),n)}var Zi=(s,t,e)=>new $i().makeTranslation(...s.toArray()).multiply(t).multiply(new $i().makeTranslation(-e.x,-e.y,-e.z));function Or(s,t,e,n,i,r,o=1){let a=Sn(t,s),c=Sn(n,e),l=Ji(a,i),h=Ji(c,r);return h.scale(new li(Yi(c.length()/Math.max(.01,a.length()),.38,1.66),o,o)),Zi(e,h.multiply(l.transpose()),s)}async function Um(){let s=async m=>{let x=await fetch(new URL(m,location.href));if(!x.ok)throw new Error(m+" HTTP "+x.status);return x},t=new zs,[e,n,i,r,o]=await Promise.all([s("poses.bin").then(m=>m.arrayBuffer()),s("support.bin").then(m=>m.arrayBuffer()),s("athlete.bin").then(m=>new Response(m.body.pipeThrough(new DecompressionStream("gzip"))).json()),t.loadAsync(new URL("diffuse.webp",location.href).href),t.loadAsync(new URL("relief.webp",location.href).href)]);r.colorSpace=Ye;let a=new Int16Array(e),c=new Uint8Array(n),l,h,d;function u(){return d||(d=Promise.all(["poses","observed"].map(m=>s("fitted/"+m+".bin").then(x=>x.arrayBuffer()))).then(([m,x])=>{let g=new Uint8Array(x);if(m.byteLength!==700*10*12*3*2||g.length!==7e3||g.some(_=>_>12))throw Error("Invalid fitted pose packet");let p=new Int16Array(m);for(let _=0;_<g.length;_++){let v=Rm[_%10].lengthsMm;for(let y of[0,1,2,3,6,7,8,9]){let R=_*36+y*3,E=Math.hypot(p[R]-p[R+6],p[R+1]-p[R+7],p[R+2]-p[R+8]),C=y<2?v.upperArm:y<4?v.forearm:y<8?v.thigh:v.shin;if(Math.abs(E-C)>2)throw Error("Inconsistent fitted pose at "+_)}}h=g,l=p}).catch(m=>{throw d=null,m})),d}return{pose:(m,x,g=!1)=>j1(a,g?l:null,m,x),support:c,mesh:i,map:r,relief:o,loadFit:u,observations:(m,x)=>h[m*10+x],get fitReady(){return!!l}}}function j1(s,t,e,n){let i=e*10+n;return Array.from({length:17},(r,o)=>{let a=t&&o>=5;return new li().fromArray(a?t:s,3*(a?i*12+o-5:i*17+o)).multiplyScalar(.001)})}function Q1(s,t){Tm(s.mesh);let{mesh:e,map:n,relief:i}=s,r=new ie,o=(N,P,w,T=Vt)=>r.setAttribute(N,new T(P,w));o("position",e.xyz,3),o("normal",e.normals,3),o("uv",e.uv,2),o("skinIndex",e.bone,4,Ss),o("skinWeight",e.weights,4);let a=[],c=[],l=Object.keys(e.parents),h=[],d=r.attributes.position,u=r.attributes.normal,f=t===0||t===9,m=[.008,.017,.007,.016,.01,.013,.009,.005,.019,.005][t],x=[],g=Array(d.count).fill(!1),p=N=>new li(...e.origins[N]);for(let N=0;N<d.count;N++){let P=d.getX(N),w=Math.abs(P),T=d.getY(N),F=d.getZ(N),D=l[e.bone[4*N]],B=P>=0?".L":".R",J=.5+.5*Math.sin(P*1254+T*879+F*1253),dt=1.656+.117*Yi((F-.003)/.129,0,1),bt=1.68+.089*Yi((F-.074)/.046,0,1),Mt=w>.074&&F>.028&&F<.095&&T<1.736,G=T>1.64&&T>Math.min(dt,bt+.03)+.003*J&&!Mt,q=f&&w<.08&&F>.069&&T>1.567&&T<1.624+.038*Yi(w/.06,0,1)+.08*Yi((.112-F)/.045,0,1)&&!Mt,ot=T>1.624&&T<1.647&&w<.03&&F>.145,$=f&&T>1.641&&T<1.66-w*.2&&w<.038&&F>.144,Rt=G||q&&!ot||$,Tt=Rt?.05:1;F>.132&&w>.011&&w<.057&&Math.abs(T-1.741+Math.pow(w-.032,2)*13)<.004&&(Tt=.18),T<1.352&&w<.2&&T>1&&(Tt*=.76),h.push(Tt,Tt,Tt);let Kt=G?m*(.7+J*.38):q?.012*(.55+.5*J):.002;x.push(Rt),Rt&&d.setXYZ(N,P+Kt*u.getX(N),T+Kt*u.getY(N),F+Kt*u.getZ(N));let ft=new li(P,T,F);if(t===0&&B===".L"||t===1&&B===".R"){let At=p("arm"+B),z=p("fore"+B),Ot=p("hand"+B),k=new Wi(At,z),H=new Wi(z,Ot);(D.startsWith("arm.")&&k.closestPointToPointParameter(ft,!0)>.32||D.startsWith("fore.")&&H.closestPointToPointParameter(ft,!0)<.94)&&(g[N]=!0)}if(T<.262&&(g[N]=!0),D.startsWith("thigh.")&&new Wi(p("thigh"+B),p("shin"+B)).closestPointToPointParameter(ft,!0)<.81&&(g[N]=!0),D.startsWith("shin.")&&[1,2,3,4,5,8].includes(t)&&new Wi(p("shin"+B),p("ankle"+B)).closestPointToPointParameter(ft,!0)<.17&&(g[N]=!0),T>1.29&&T<1.51&&w<.167){let At=Yi((T-1.31)/.2,0,1);d.setZ(N,.019+(F-.019)*(.79+.14*At))}}for(let N=0;N<e.index.length;N+=3){let P=e.index[N],w=e.index[N+1],T=e.index[N+2];g[P]&&g[w]&&g[T]||Number(g[P])+Number(g[w])+Number(g[T])>=2&&d.getY(P)>.535&&d.getY(P)<.82||(x[P]&&x[w]&&x[T]?c:a).push(P,w,T)}o("color",h,3),r.setIndex(a.concat(c)),r.addGroup(0,a.length,0),r.addGroup(a.length,c.length,1);let _=[12956575,15914939,14727062,15783358,14991257,15319976,16111294,15187363,15978940,10257010][t],v=new Yn({map:n,normalMap:i,normalScale:new Et(.38,.38),roughness:.66,vertexColors:!0,color:_,side:Cn});v.name="Skin \xB7 generic athlete";let y=new Yn({roughness:.87,color:2564899,side:Cn});y.name="Cropped hair";let R=new Mr(r,[v,y]);R.name="Athlete "+t,R.frustumCulled=!1;let E={},C={};for(let N of l){C[N]=p(N);let P=E[N]=new Cs;P.name=N;let w=e.parents[N];w?E[w].add(P):R.add(P),P.position.copy(C[N]),w&&P.position.sub(C[w])}R.updateMatrixWorld(!0),R.bind(new br(Object.values(E))),R.normalizeSkinWeights();let L=new Yn({color:11182229,roughness:.43}),S=new Yn({color:3613981,roughness:.3}),M=new Yn({color:1052175,roughness:.24});for(let N of[".L",".R"]){let P=new be(new Ls(.0127,18,12),L);P.position.set(N===".L"?.0015:-.0015,-5e-4,.004);let w=new be(new Is(.0064,20),S);w.position.z=.0124;let T=new be(new Is(.0037,16),M);T.position.z=.01265,P.add(w,T),E["eye"+N].add(P)}let U=Object.fromEntries(l.map(N=>[N,new $i().makeTranslation(...C[N].toArray())]));function V(N){let P={};for(let w of l){let T=P[w]=new $i().multiplyMatrices(N[w],U[w]),F=e.parents[w],D=E[w],B=F?new $i().copy(P[F]).invert().multiply(T):T;D.matrixAutoUpdate=!1,D.matrix.copy(B),D.matrixWorldNeedsUpdate=!0}R.updateMatrixWorld(!0)}return{body:R,origins:C,setPose:V,bones:E}}function tM(s,t,e,n,i,r,o,a,c,l){let h=e===0?".L":".R",d=e===0?1:-1,u=ot=>n[ot+h],f=(ot,$)=>t[ot+h]=$,m=Cm(s,e,a,u,f,o,r,i,c,l),x=s[5+e],g=s[7+e],p=s[9+e],_=Sn(g,x),v=Sn(p,g),y=Re(_.clone().cross(v),o),R=Re(Sn(u("fore"),u("arm")).cross(Sn(u("hand"),u("fore")))).multiplyScalar(d),E=o.clone().multiplyScalar(-d);y.dot(E)<0&&y.negate();let C=Re(y.lerp(E,.13)),L=Or(u("arm"),u("fore"),x,g,R,C,1.04),S=Or(u("fore"),u("hand"),g,p,R,C,1.02);if(f("arm",L),f("fore",S),m)return;let M=u("hand"),U=u("finger3-1"),V=Re(Sn(U,M)),N=Re(V.clone().cross(Sn(u("finger2-1"),u("finger5-1"))).multiplyScalar(d)),P=a.distanceTo(p),w=1-Jn.smoothstep(P,.2,.32),T=Re(v.clone()),F=Re(Sn(a,p)),D=Re(T.clone().lerp(F,.45*w)),B=o.clone().multiplyScalar(-d).addScaledVector(r,-.4),J=F.clone().addScaledVector(T,-F.dot(T));J.length()<.08&&J.copy(r).negate();let dt=Re(B.lerp(Re(J),w));if(w>.01){let ot=Re(dt.clone().addScaledVector(F,-dt.dot(F)),r),$=Math.asin(Yi(.128/Math.max(.13,P),0,.95)),Rt=F.clone().multiplyScalar(Math.cos($)).addScaledVector(ot,-Math.sin($));D=Re(D.lerp(Rt,w)),dt=Re(dt.lerp(F,w))}Math.abs(dt.dot(D))>.96&&(dt=i.clone().negate());let bt=Ji(D,dt).multiply(Ji(V,N).transpose()),Mt=c===0?1.075:1.04,G=Zi(p,bt.clone().scale(new li(Mt,Mt,Mt)),M);f("hand",G);let q=Re(V.clone().cross(N));for(let ot=1;ot<=5;ot++){let $=G;for(let Rt=1;Rt<=3;Rt++){let Tt="finger"+ot+"-"+Rt,Bt=u(Tt),Kt=(ot===1?.45:1)*([0,.125,.15,.075][Rt]+w*[0,.105,.145,.085][Rt]+(ot-3)*.015),ft=new $i().makeRotationAxis(q,Kt);Rt===1&&ft.multiply(new $i().makeRotationAxis(N,d*(ot-3)*(.025+.037*w))),$=$.clone().multiply(Zi(Bt,ft,Bt)),f(Tt,$)}}}function eM(s,t,e,n,i=!1){let r={},o=ta(s[5],s[6]),a=ta(s[11],s[12]),c=ta(s[3],s[4]),l=Re(Sn(o,a),Fr),h=Re(Sn(s[5],s[6]).cross(l)),d=Re(l.clone().cross(h)),u=Ji(d,l);r.chest=Zi(o,u.clone(),e.chest),r.spine=Zi(ta(a,o),u.clone(),e.spine),r.pelvis=Zi(a,Ji(Sn(s[11],s[12]),l),e.pelvis);let f=Td(s),m=Ji(Re(Fr.clone().cross(f)),Re(f.clone().cross(Fr.clone().cross(f))));r.head=Zi(c,m,e.head);let x=o.clone().addScaledVector(l,.095),g=e.head.clone().add(new li(0,-.043,0)).applyMatrix4(r.head);r.neck=Or(e.neck,e.head,x,g,new li(1,0,0),d,1.05);for(let p=0;p<2;p++){let _=p===0?".L":".R",v=S=>e[S+_],y=v("collar").clone().applyMatrix4(r.chest);r["collar"+_]=Or(v("collar"),v("arm"),y,s[5+p],Fr,l),r["eye"+_]=r.head,tM(s,r,p,e,h,l,d,t,n,i);let R=s[11+p],E=s[13+p],C=s[15+p],L=new li(1,0,0);r["thigh"+_]=Or(v("thigh"),v("shin"),R,E,L,d),r["shin"+_]=Or(v("shin"),v("ankle"),E,C,L,d),r["ankle"+_]=r["toes"+_]=Zi(C,Ji(d,Fr),v("ankle"))}return{s:r,f:h,look:f}}function Td(s){let t=Sn(s[3],s[4]);t.y=0;let e=Re(t.cross(Fr)),n=Sn(s[0],ta(s[3],s[4])),i=Yi((n.y+.025)/.12,-.48,.37);return e.y=i,Re(e)}function Dm(s,t,e){let n=new Rn;e.add(n),n.visible=!1;let i=Q1(s,t),r=Ad($n,n,t);r.group.parent||n.add(r.group),n.add(i.body);let o;function a(l){l&&!o&&(o=Ad($n,n,t,!0)),!l&&o&&(o.dispose(),o=null),r.group.visible=!l}return{group:n,get ready(){return o?Promise.all([r.ready,o.ready]):r.ready},get detailed(){return!!o},setDetail:a,update:(l,h,d=!1)=>{l=l.slice();let{s:u,f}=eM(l,h,i.origins,t,d);i.setPose(u),(o||r).update(l,h,f)},...i}}function nM(s,t){let e=s,n=new e.Group;t.add(n);let i=1024,r=512,o=new Uint8Array(i*r),a=new Uint8Array(i*r*4),c=183;function l(){return c=Math.imul(c,1664525)+1013904223>>>0,c/4294967296}for(let m=0;m<r;m++)for(let x=0;x<i;x++){let g=x+m*i,p=(x+2*(Math.floor(m/4)%2))%4-1.5,_=m%4-1.5,y=((1-Math.min(1,.21*(p*p+_*_)))*.84+.16*l())*Math.sin(Math.PI*m/r),R=.917+.16*y+.07*(l()-.5)+.03*Math.cos(20*Math.PI*x/i);o[g]=y*255,a.set([221*R,100*R,42*R,255],g*4)}let h=new e.DataTexture(o,i,r,e.RedFormat),d=new e.DataTexture(a,i,r);d.colorSpace=e.SRGBColorSpace;for(let m of[d,h])m.wrapS=e.RepeatWrapping,m.minFilter=e.LinearMipmapLinearFilter,m.magFilter=e.LinearFilter,m.generateMipmaps=!0,m.needsUpdate=!0;let u=new e.MeshStandardMaterial({map:d,bumpMap:h,bumpScale:.21,roughness:.64});n.add(new e.Mesh(new e.SphereGeometry(.1195,44,28),u));let f=new e.MeshStandardMaterial({color:2693396});for(let m=0;m<4;m++){let x=[];for(let g=0;g<96;g++){let p=g*Math.PI/48,_=Math.cos(p),v=Math.sin(p),y=(m===2?1:-1)*(.83-.49*_*_),R=m===0?[_,v,0]:m===1?[0,_,v]:[Math.cos(y)*_,Math.cos(y)*v,Math.sin(y)];x.push(new e.Vector3(...R).multiplyScalar(.119))}n.add(new e.Mesh(new e.TubeGeometry(new e.CatmullRomCurve3(x,!0),96,.0026,6,!0),f))}return n}function iM(s,t,e){let n=s,i=new n.Group;i.name="Long360 \xB7 seating bowl",t.add(i);let r=[[[1.5,0],[2.1,.5],[3.28,1.1],[6.6,.97],[7.1,.96],[13,3.04],[17.5,4.29],[19,4.93]],[[2.045,0],[2.16,1.06],[3.45,1.26],[5.95,.94],[7.48,1.14],[13,3.04],[17.5,4.29],[19,4.93]],[[1.99,0],[2.21,.96],[3.28,1.1],[5.65,1.18],[10.2,1.53],[14,2.97],[17.5,3.96],[19,4.43]]],o=[[2,0],[3,1.07],[7,1],[11,2.1],[17.5,4.29],[19,4.93]],a=d=>Math.max(0,Math.min(1,d)),c=(d,u,f)=>d+(u-d)*f,l=(d,u)=>{for(let f=1;f<d.length;f++)if(u<=d[f][0])return c(d[f-1][1],d[f][1],a((u-d[f-1][0])/(d[f][0]-d[f-1][0])));return d[d.length-1][1]},h=[];for(let d=0;d<4;d++){let u=r[Math.min(d,2)],f=new n.MeshBasicMaterial({map:e["gallery"+d+".jpg"],side:n.DoubleSide,vertexColors:!0});f.color.setScalar(.73);let m=[0];for(let M=1;M<u.length;M++)m.push(m[M-1]+Math.hypot(u[M][0]-u[M-1][0],u[M][1]-u[M-1][1]));let x=u.map(([M,U],V)=>[M,U,m[V]/m[m.length-1],1]);x.push([19.05,5.2,.997,.3],[19.08,5.38,.985,.045],[19.07,5.94,.97,.018],[19.52,6.03,.965,.19],[20.18,6.19,.55,.26],[24.5,8.68,.749,.33],[28,11.45,.958,.08],[28,13,.998,.002]);let g=[],p=[],_=[],v=[],y=280,R=[];for(let M=1;M<x.length;M++){let U=x[M-1],V=x[M],N=M<u.length?Math.max(1,Math.ceil((V[0]-U[0])/.36)):1;for(let P=0;P<N;P++)R.push(U.map((w,T)=>c(w,V[T],P/N)))}R.push(x[x.length-1]),R.forEach(([M,U,V,N],P)=>{for(let w=0;w<=y;w++){let T=w/y,F=T*2-1,D=a((Math.abs(F)-.7)/.3),B=M+D*Math.max(0,1-M/6)*(2-u[0][0])/(1-u[0][0]/6),J,dt,bt=c(U,l(o,B),D*a((5.2-U)/.27));if(d<2?(J=(7.5+B)*(1-2*d),dt=(14+B)*F):(J=(7.5+B)*F,dt=(14+B)*(5-2*d),bt*=Math.max(a((Math.abs(J)-.95)/.4),a((B-5.4)/1.4))),d>=2&&B>2.19&&B<8.5){let q=a((Math.abs(J)-.95)/.84)*a((.99-Math.abs(F))/.18),ot=l([[2.19,2.19],[5.4,2.91],[6.5,4.62],[8.5,8.5]],B),$=(B-ot)*q,Rt=l(d===2?[[-1,23],[-.28,23],[-.01,-2],[.19,-4.5],[.5,-19],[.62,-17],[.81,8]]:[[-1,13],[-.39,13],[-.22,-13],[-.03,-13],[.17,13],[.28,13],[.4,-15]],F),Tt=$/(65+B);J=c(J,Rt,Tt),bt=c(bt,14.8,Tt),dt-=$*(5-2*d)}if(d===1&&B>2.16&&B<5.9){let q=Math.min((B-2.16)*.86,(5.9-B)*.82)*(1-D);J+=q,bt+=(14.75-bt)*q/(48+B),dt+=(c(5.8,-21.6,a((F-.2)/.31))-dt)*q/(48+B)}if(d===0&&B>1.5&&B<6.3){let q=Math.min((B-1.5)*.67,(6.3-B)*.45)*(1-D);J-=q,bt+=(14.75-bt)*q/(47.5+B),dt+=(c(11,-14,a((F+.2)/.4))-dt)*q/(47.5+B)}g.push(J,bt-.004,14+dt),p.push(T,V);let Mt=N*(1-.28*D)*(1-.29*a((B-4)/12))*(1-(d<2?.68:.4)*a((B-3.7)/1.2)*a((8.5-B)/1.7));_.push(Mt,Mt,Mt);let G=P*(y+1)+w;w<y&&P<R.length-1&&v.push(G,G+1,G+y+1,G+1,G+y+2,G+y+1)}});let E=new n.BufferGeometry;E.setAttribute("position",new n.Float32BufferAttribute(g,3)),E.setAttribute("uv",new n.Float32BufferAttribute(p,2)),E.setAttribute("color",new n.Float32BufferAttribute(_,3)),E.setIndex(v);let C=new n.Mesh(E,f);C.name="Photographic bank "+d;let L=new n.Group;C.add(L);let S=(M,U,V,N,P)=>{let w=d<2,T=d%2?-1:1,F=2*((w?14:7.5)+M),D=new n.BoxGeometry(w?N:F,V,w?F:N),B=new n.Mesh(D,new n.MeshBasicMaterial({color:P}));B.position.set(w?T*(7.5+M):0,U+V*.5,14+(w?0:T*(14+M))),L.add(B)};S(18.98,4.35,1.59,.32,1515562),S(18.78,4.41,.16,.16,4015956),S(18.78,4.62,.035,.16,8819616),S(18.78,4.72,.81,.16,857117),S(18.78,5.55,.12,.16,2699836),S(18.78,5.72,.13,.16,4937571),i.add(C),h.push(C)}return{group:i,update(d){let u=[d.x-7.5,-d.x-7.5,d.z-28,-d.z];for(let f=0;f<4;f++){let m=u[f]>1.8?d.y/u[f]:10,x=a(m*1.9);h[f].scale.y=Math.max(.025,x),h[f].visible=x>.055}}}}function sM(s,t,e={}){let n=s,i=n.Vector3,r=Math.PI,o=r*2,a=new i(0,1,0),c=new n.CubeTexture(Array.from({length:6},(k,H)=>{let K=Object.assign(document.createElement("canvas"),{width:256,height:256}),ht=K.getContext("2d"),st=ht.createLinearGradient(0,0,0,256);for(let[A,b]of[[0,"#111c2a"],[.44,"#415064"],[.65,"#17212e"],[.75,"#602c2c"],[1,"#bda98d"]])st.addColorStop(A,b);if(ht.fillStyle=H===2?"#17212c":H===3?"#b5a791":st,ht.fillRect(0,0,256,256),H!==3)for(let A=0;A<8;A++)for(let b=0;b<(H===2?6:2);b++)ht.fillStyle="#f7fcff",ht.shadowColor="#d3efff",ht.shadowBlur=13,ht.fillRect(8+32*A,14+40*b,13,5);return K}));c.colorSpace=n.SRGBColorSpace,c.needsUpdate=!0;let l=new n.MeshPhongMaterial({vertexColors:!0,specular:7962762,shininess:53,envMap:c,combine:n.MixOperation,reflectivity:.095}),h=new n.MeshStandardMaterial({vertexColors:!0,roughness:.58}),d=new n.MeshPhongMaterial({vertexColors:!0,specular:15251611,shininess:52,envMap:c,combine:n.MixOperation,reflectivity:.115,emissive:3674371}),u=2106418,f=4476251,m=1119004,x=15329577,g=16447982,p=12107458,_=15553044,v=new n.CanvasTexture(Object.assign(document.createElement("canvas"),{width:512,height:384}));v.colorSpace=n.SRGBColorSpace;let y=new n.MeshBasicMaterial({map:v}),R=e["basketPrint.jpg"],E=R?new n.MeshStandardMaterial({map:R,roughness:.64,vertexColors:!0,emissive:657669}):null,C=[[0,0,600,1024],[640,0,1408,432],[640,448,1408,532],[0,1040,1536,350],[0,1408,1024,288],[1040,1728,992,320],[0,1728,1024,320],[1040,1408,1008,308]],L=890193,S=Uint8Array.from({length:16384},()=>(L=L*1664525+1013904223>>>0,140+(L>>>26))),M=new n.DataTexture(S,128,128,n.RedFormat);M.magFilter=n.LinearFilter,M.minFilter=n.LinearMipMapLinearFilter,M.generateMipmaps=!0,M.wrapS=M.wrapT=n.RepeatWrapping,M.repeat.set(3,3),M.needsUpdate=!0,h.bumpMap=M,h.bumpScale=.045,E&&(E.bumpMap=R,E.bumpScale=.055);let U=new n.Group;U.name="Long360 basket assembly";let V=new Map;function N(k,H,K,ht,st,A,b,W=-1){let tt=new i(ht,st,A),rt=new n.Matrix4().compose(tt,b||new n.Quaternion,new i(1,1,1));k.applyMatrix4(rt);let Y=k.attributes,vt=new n.Color(K),gt=W>=0&&E;gt&&(k.computeBoundingBox(),H=E),V.has(H)||V.set(H,{pos:[],norm:[],col:[],uv:[],idx:[]});let ut=V.get(H),wt=ut.pos.length/3;for(let Z=0;Z<Y.position.count;Z++){ut.pos.push(Y.position.getX(Z),Y.position.getY(Z),Y.position.getZ(Z)),ut.norm.push(Y.normal.getX(Z),Y.normal.getY(Z),Y.normal.getZ(Z));let _t=Y.position.getX(Z),pt=Y.position.getY(Z),Ct=Y.position.getZ(Z),mt=1-.58*Math.exp(-pt*5);if(Ct<-2.21&&pt<1.03&&(mt*=1-.33*Math.exp(-(Math.abs(Ct+2.25)*6))),W===0&&(mt*=1-.44*Math.exp(-Math.max(0,2.59-pt)*7)),gt){let Ht=Y.normal.getX(Z),Ut=Y.normal.getY(Z),Zt=Y.normal.getZ(Z),{min:X,max:at}=k.boundingBox,j=(_t-X.x)/(at.x-X.x),nt=(at.y-pt)/(at.y-X.y),St=W===0?Zt>.69:W===5?Ut>.69:Math.abs(Ht)>.69;W===5?nt=(at.z-Ct)/(at.z-X.z):W!==0&&(j=Ht>0?(at.z-Ct)/(at.z-X.z):(Ct-X.z)/(at.z-X.z)),W===3&&(j=(at.z-Ct)/(at.z-X.z));let yt=W===1&&Ht<0?7:W,[qt,jt,le,Dt]=C[St?yt:6];if(St||(j=.09+.82*(_t-X.x)/(at.x-X.x),nt=.09+.82*(Math.abs(Ut)>.55?(at.z-Ct)/(at.z-X.z):(at.y-pt)/(at.y-X.y))),ut.uv.push((qt+2+j*(le-4))/2048,1-(jt+2+nt*(Dt-4))/2048),St){let se=mt*(W===5?1.01:1.52);ut.col.push(se,se,se);continue}}else ut.uv.push(Y.uv.getX(Z),Y.uv.getY(Z));ut.col.push(vt.r*mt,vt.g*mt,vt.b*mt)}if(k.index)for(let Z of k.index.array)ut.idx.push(wt+Z);else for(let Z=0;Z<Y.position.count;Z++)ut.idx.push(wt+Z);k.dispose()}function P(k,H,K,ht,st,A,b,W=h,tt=-1){N(new n.BoxGeometry(ht,st,A),W,b,k,H,K,null,tt)}function w(k,H,K,ht,st=l,A=10){let b=new i(...k),W=new i(...H).sub(b),tt=W.length();b.addScaledVector(W,.5),N(new n.CylinderGeometry(K,K,tt,A),st,ht,b.x,b.y,b.z,new n.Quaternion().setFromUnitVectors(a,W.normalize()))}function T(k,H,K,ht,st,A,b=0,W=0){N(new n.PlaneGeometry(ht,st),A,g,k,H,K,new n.Quaternion().setFromEuler(new n.Euler(W,b,0,"YXZ")))}function F(k,H,K,ht,st,A=!0,b=.012,W=h,tt=-1){let rt=new n.Shape(k.map(([vt,gt])=>new n.Vector2(A?-vt:vt,gt))),Y=new n.ExtrudeGeometry(rt,{depth:H,bevelThickness:b,bevelSize:b,bevelSegments:3,steps:1});Y.translate(0,0,-H/2),A&&Y.rotateY(r/2),N(Y,W,st,K,0,ht,null,tt)}let D=new n.CanvasTexture(Object.assign(document.createElement("canvas"),{width:128,height:128})),B=D.image.getContext("2d"),J=B.createRadialGradient(64,64,6,64,64,64);for(let[k,H]of[[0,.68],[.49,.44],[.85,.08],[1,0]])J.addColorStop(k,"rgba(0,0,0,"+H+")");B.fillStyle=J,B.fillRect(0,0,128,128);let dt=new n.MeshBasicMaterial({map:D,transparent:!0,depthWrite:!1});T(0,.008,-3.38,3.25,5.6,dt,0,-r/2),T(0,.009,-2.58,2.43,2.56,dt,0,-r/2);let bt=new n.MeshBasicMaterial({map:D,transparent:!0,depthWrite:!1,opacity:.18});T(.05,.008,1.2,3.45,1.15,bt,0,-r/2),T(0,.008,-.28,1.19,4.93,bt,0,-r/2);function Mt(k,H,K=m){let ht=new n.CatmullRomCurve3(k.map(st=>new i(...st)));N(new n.TubeGeometry(ht,k.length*4,H,6,!1),h,K,0,0,0)}P(0,.39,-3.66,1.34,.67,2.75,u),P(0,.82,-4.55,1.42,.08,1.12,x,h,5),P(0,.719,-3.155,1.35,.03,1.69,m);for(let k of[-1,1]){for(let H of[-4.77,-2.52])w([k*.51,.14,H],[k*.65,.14,H],.137,m,h,20),w([k*.55,.14,H],[k*.669,.14,H],.059,f);F([[-5.06,.045],[-5.06,.765],[-4.98,.82],[-3.24,.82],[-2.99,.938],[-2.28,.938],[-2.28,.045]],.105,.67*k,0,f),F([[-5.02,.073],[-5.02,.743],[-4.95,.783],[-3.25,.783],[-2.99,.894],[-2.29,.894],[-2.29,.073]],.018,.73*k,0,x,!0,.012,h,1),P(.15*k,1.39,-3.18,.126,1.41,.16,u,l),P(.16*k,.772,-3.14,.24,.075,1.14,f,l);for(let H of[-3.59,-3.38,-2.63])w([k*.235,.806,H],[k*.235,.835,H],.019,p,l,6);Mt([[k*.171,.793,-3.37],[k*.287,1.06,-3.41],[k*.273,1.62,-3.35],[k*.235,2.07,-3.3],[k*.138,2.38,-3.26]],.009),Mt([[k*.148,.74,-2.95],[k*.209,.904,-2.56],[k*.241,1.09,-2.6],[k*.201,1.25,-2.85]],.012,u);for(let H=0;H<3;H++){let K=1.55+H*.07,ht=-2.73-(K-.82)*.36;w([k*.15,K,ht],[k*.15,K+.024,ht-.009],.076,H===2?p:f)}P(.48*k,.793,-4.116,.104,.057,.294,m),w([k*.48,.84,-4.02],[k*.48,.882,-4.02],.025,p,l,6),w([k*.15,.82,-3.11],[k*.15,2.704,-2.16],.059,f),w([k*.15,.82,-2.73],[k*.15,2.065,-3.18],.043,p),w([k*.15,.82,-2.73],[k*.15,1.75,-3.065],.071,m);for(let[H,K]of[[-3.15,2.06],[-2.14,2.68],[-3.09,1.75]])w([k*.095,K,H],[k*.209,K,H],.06,u),w([k*.18,K,H],[k*.217,K,H],.034,p,l,6)}let G=[[-.715,.032],[-.715,1.22],[-.478,1.59],[-.478,2.26],[-.337,2.565],[.337,2.565],[.478,2.26],[.478,1.59],[.715,1.22],[.715,.032]];F(G,.275,0,-2.175,u,!1,.028),F(G,.038,0,-1.99,2368556,!1,.014,h,0);for(let k of[-1,1]){let H=[[.729,.055],[.729,1.22],[.492,1.59],[.492,2.26],[.347,2.574]];for(let K=1;K<H.length;K++){let ht=([st,A])=>[k*st,A,-1.983];w(ht(H[K-1]),ht(H[K]),.006,f,h,6)}}F([[-3.37,2.03],[-3.37,3.03],[-2.89,3.33],[-1.65,3.33],[-.29,3.078],[1.131,3.078],[1.131,2.821],[-2.31,2.706]],.27,0,0,u),F([[-3.28,2.95],[-2.86,3.245],[-1.71,3.245],[-.287,3.023],[.08,3.02],[.08,2.918],[-2.91,2.892]],.289,0,0,f,!0,.012,h,2),F([[-3.33,2.028],[-2.33,2.815],[.108,2.945],[.108,2.762],[-2.285,2.661]],.302,0,0,x,!0,.012,h,3),F([[.119,2.788],[.119,3.025],[1.105,3.055],[1.105,2.801]],.292,0,0,x,!0,.012,h,4);for(let k of[-1,1]){for(let[H,K,ht,st]of[[-2.46,3.32,-2.6,2.54],[-1.528,3.29,-1.074,2.718],[.121,3.073,.008,2.769]])w([.169*k,K,H],[.169*k,st,ht],.0155,u,h);w([k*.093,3.082,.1],[k*.856,3.802,1.067],.022,3423303),w([k*.856,3.802,1.067],[k*.85,3.8,1.18],.024,u),w([k*.848,3.8,1.138],[k*.848,3.8,1.173],.058,3291459)}for(let[k,H]of[[-2.45,3.338],[-1.77,3.338],[-.268,3.085]]){P(0,H,k,.314,.018,.051,f,l);for(let K of[-1,1])w([K*.117,H,k],[K*.117,H+.017,k],.011,p,l,6)}for(let k of[-1,1])w([k*.093,3.096,.047],[k*.207,3.108,.155],.015,2697524),w([k*.207,3.108,.155],[k*.847,3.8,1.069],.0075,6514283);Mt([[.095,3.339,-2.75],[.096,3.358,-2.35],[.096,3.35,-1.64],[.096,3.204,-.89],[.096,3.106,-.29],[.087,3.12,.024],[.045,3.284,.167],[.04,3.88,.169],[.083,4.06,.091],[.11,4.176,.08]],.012);for(let k of[-1,1]){P(k*.047,3.676,.233,.018,1.01,.13,f,l);for(let H of[.151,.319])w([k*.091,3.165,H],[k*.091,3.189,H],.014,p,l,6);for(let H of[3.377,3.957])P(.061*k,H,.234,.009,.028,.134,m)}P(0,3.675,.233,.099,1.272,.106,m,l),P(0,3.134,.233,.244,.081,.286,f,l),P(0,4.427,.233,.705,.53,.705,m,l),P(0,4.697,.233,.673,.009,.673,6382185,l);for(let k=0;k<4;k++){let H=k*r/2,K=Math.sin(H),ht=Math.cos(H);T(K*.354,4.427,.233+ht*.354,.665,.49,y,H);for(let st of[-.341,.341])for(let A of[4.182,4.43,4.67])w([ht*st+K*.352,A,.233-K*st+ht*.352],[ht*st+K*.356,A,.233-K*st+ht*.356],.006,f,l,6)}for(let k of[-1,1])for(let H=0;H<9;H++)P(.202*k,4.704,.05+H*.046,.126,.004,.012,u);let q=new n.MeshPhongMaterial({color:12115435,transparent:!0,opacity:.17,depthWrite:!1,envMap:c,combine:n.MixOperation,reflectivity:.81,shininess:35,specular:7111821,side:n.DoubleSide});T(0,3.443,1.177,1.784,1.04,q);for(let k of[-1,1]){P(0,3.444+k*.515,1.171,1.8,.037,.056,p,l),P(.884*k,3.44,1.171,.038,1.05,.057,p,l),P(.883*k,3.105,1.17,.071,.46,.11,u),P(.883*k,3.331,1.17,.073,.014,.112,f),P(.852*k,3.447,1.183,.006,1.026,.011,5865595,l),P(.884*k,3.666,1.145,.019,.604,.009,f,l),w([k*.882,3.335,1.22],[k*.882,2.923,1.22],.007,f,h),P(.881*k,3.666,1.2,.028,.604,.004,g),P(0,3.265+k*.204,1.192,.59,.043,.01,g),P(.274*k,3.266,1.192,.042,.433,.01,g);for(let H=0;H<6;H++)w([k*.88,3.091+.155*H,1.202],[k*.88,3.091+.155*H,1.21],.0071,f,l,6)}P(0,3.933,1.2,1.791,.051,.004,g),P(0,2.923,1.174,1.814,.084,.111,u),P(0,2.89,1.17,1.81,.019,.103,m),P(0,3.016,1.206,.214,.151,.026,m),T(0,3.054,1.288,.218,.151,bt,0,-r/2),P(0,3.015,1.234,.174,.131,.067,_,d),P(0,3.049,1.286,.185,.006,.097,15820069,d),w([-.097,2.996,1.277],[.097,2.996,1.277],.017,_,d,16);for(let k of[-1,1]){w([.097*k,2.996,1.277],[.102*k,2.996,1.277],.009,p,l,6);for(let H of[1.278,1.312])w([.066*k,3.051,H],[.066*k,3.055,H],.012,8534821,l),w([.066*k,3.055,H],[.066*k,3.061,H],.008,p,l,6)}P(0,3.032,1.298,.187,.034,.134,_,d);for(let k of[-1,1])w([0,2.988,1.298],[k*.156,3.034,1.404],.0085,_,d);let ot=new n.TorusGeometry(.234,.0105,14,80);ot.rotateX(r/2),N(ot,d,_,0,3.0395,1.575);for(let k=0;k<12;k++){let H=k*o/12,K=Math.cos(H),ht=Math.sin(H),st=new n.TorusGeometry(.009,.0029,6,16);st.rotateY(-H+r/2),N(st,d,_,K*.234,3.025,1.575+ht*.234)}for(let[k,H]of V){let K=new n.BufferGeometry;for(let[ht,st,A]of[["position","pos",3],["normal","norm",3],["color","col",3],["uv","uv",2]])K.setAttribute(ht,new n.Float32BufferAttribute(H[st],A));K.setIndex(H.idx),U.add(new n.Mesh(K,k))}let $=U.clone();$.rotation.y=r,$.position.z=28,t.add(U,$);let Rt=new n.MeshLambertMaterial({color:15657436,side:n.DoubleSide});function Tt(k){let H=[],K=[],ht=[0,.042,.082,.119,.159,.199,.249,.312,.369,.42],st=(rt,Y)=>{let vt=ht[Y],gt=vt/.42,ut=o*(rt+.5*(Y%2))/12+.091*gt+.018*gt*Math.sin(rt*o/3),wt=.236-.112*Math.sin(r*.5*Math.min(1,vt/.29))+.012*Math.max(0,vt-.3)/.12+.006*gt*Math.sin(3*ut);return new i(Math.cos(ut)*wt,3.024-vt+.006*gt*Math.sin(4*ut),1.575+Math.sin(ut)*wt)};function A(rt,Y,vt){let gt=new i().subVectors(Y,rt).normalize(),ut=gt.clone().cross(a).normalize(),wt=gt.clone().cross(ut),Z=H.length/3,_t=5;for(let pt of[rt,Y])for(let Ct=0;Ct<_t;Ct++){let mt=Ct*o/_t,Ht=pt.clone().addScaledVector(ut,vt*Math.cos(mt)).addScaledVector(wt,vt*Math.sin(mt));H.push(Ht.x,Ht.y,Ht.z)}for(let pt=0;pt<_t;pt++){let Ct=Z+pt,mt=Z+(pt+1)%_t;K.push(Ct,mt,Ct+_t,mt,mt+_t,Ct+_t)}}for(let rt=0;rt<12;rt++)for(let Y=0;Y<ht.length;Y++){let vt=st(rt,Y);if(Y<ht.length-1)for(let ut of[rt,rt+(Y%2?1:-1)])A(vt,st(ut,Y+1),.0028);(Y===3||Y===0)&&A(vt,st(rt+1,Y),.0018);let gt=new i(.002,.0057,.001);A(vt.clone().sub(gt),vt.clone().add(gt),.0048)}let b=new n.BufferGeometry,W=new n.Float32BufferAttribute(H,3);b.setAttribute("position",W),b.setIndex(K),b.computeVertexNormals(),k.add(new n.Mesh(b,Rt));let tt=!1;return(rt,Y,vt)=>{let gt=Math.hypot(rt,vt)<.315&&Y>2.27&&Y<3.21;if(!(!gt&&!tt)){if(tt=gt,gt)for(let ut=0;ut<H.length;ut+=3){let wt=(3.024-H[ut+1])/.42,Z=wt*Math.exp(-((Y-2.72)**2)/.064)*Math.max(0,1-(rt*rt+vt*vt)/.09),_t=H[ut]+.66*rt*Z,pt=H[ut+1]-.072*Z,Ct=H[ut+2]+.66*vt*Z,mt=_t-rt,Ht=pt-Y,Ut=Ct-vt-1.575,Zt=Math.max(0,.124/Math.max(.014,Math.hypot(mt,Ht,Ut))-1)*Math.min(1,8*wt);W.setXYZ(ut/3,_t+Zt*mt,pt+Zt*Ht,Ct+Zt*Ut)}else W.array.set(H);W.needsUpdate=!0}}}let Bt=Tt(U),Kt=Tt($),ft=[63,6,91,79,102,109,125,7,127,111];function At(k,H,K,ht,st,A){let b=K*.385,tt=256-(Array.from(H).reduce((rt,Y)=>rt+(":.".includes(Y)?K*.23:K)+b,0)-b)/2-(H.length===2&&H[0]==="1"?K*.33:0);k.shadowColor=A,k.shadowBlur=12;for(let rt of H){if(":.".includes(rt)){for(let vt of rt===":"?[.31,.73]:[.93])k.fillStyle=A,k.beginPath(),k.arc(tt+.113*K,st+vt*ht,K*.08,0,o),k.fill();tt+=.23*K+b;continue}[[.5,0,0],[1,.25,1],[1,.75,1],[.5,1,0],[0,.75,1],[0,.25,1],[.5,.5,0]].forEach(([vt,gt,ut],wt)=>{let Z=ft[+rt]&1<<wt;k.save(),k.translate(tt+vt*K,st+gt*ht),ut&&k.rotate(r/2);let _t=(ut?ht*.25:K*.5)-.025*K,pt=.087*K;k.fillStyle=Z?A:"#201817",Z||(k.shadowBlur=0),k.beginPath(),k.moveTo(-_t,0),k.lineTo(-_t+pt,-pt),k.lineTo(_t-pt,-pt),k.lineTo(_t,0),k.lineTo(_t-pt,pt),k.lineTo(-_t+pt,pt),k.closePath(),k.fill(),k.restore()}),tt+=K+b}}let z="";function Ot(k,H){H&&(Bt(H.x,H.y,H.z-1.575),Kt(-H.x,H.y,26.425-H.z));let K=Math.round((298.5-k)*10),ht=k<9.84?23.4:k<16.88?35.4:42.24,st=Math.min(24,Math.ceil(ht-k)),A=Math.floor(K/600)+":"+String(Math.floor(K/10)%60).padStart(2,"0")+"."+K%10;if(z===A+st)return;z=A+st;let b=v.image.getContext("2d");b.shadowBlur=0,b.fillStyle="#0b0c13",b.fillRect(0,0,512,384),At(b,A,65,104,22,"#fff061"),At(b,String(st).padStart(2,"0"),116,175,178,"#ff4b25"),b.shadowBlur=0,b.fillStyle="#0506084d";for(let W=0;W<384;W+=6)b.fillRect(0,W,512,1.35);v.needsUpdate=!0}return Ot(0),{update:Ot}}function Nm(s,t){let e=s,n=e.Vector3,i=Math.PI,r=new n(0,1,0),o=new e.Group;o.name="Steel roof and lighting gantries",t.add(o);let a=[],c=[],l=73,h=()=>(l=l*1664525+1013904223>>>0,l/4294967296);function d(w,T){let F=[];return a.push(()=>{let D=new e.InstancedMesh(w,T,F.length);for(let B=0;B<F.length;B++)D.setMatrixAt(B,F[B][0]),D.setColorAt(B,F[B][1]);o.add(D)}),(D,B,J,dt,bt,Mt)=>F.push([new e.Matrix4().compose(D,B,new n(J,dt,bt)),new e.Color(Mt)])}let u=new e.MeshLambertMaterial,f=d(new e.BoxGeometry,u),m=d(new e.CylinderGeometry(.5,.5,1,12),u),x=d(new e.BoxGeometry,new e.MeshBasicMaterial),g=new e.Quaternion;function p(w,T,F,D,B,J,dt){f(new n(w,T,F),g,D,B,J,dt)}function _(w,T,F,D,B=!1,J=F){let dt=new n().subVectors(T,w),bt=w.clone().lerp(T,.5),Mt=dt.length(),G=new e.Quaternion().setFromUnitVectors(r,dt.normalize());B?m(bt,G,F,Mt,J,D):f(bt,G,F,Mt,J,D)}let v=1054497,y=2503747,R=3688025,E=5267568,C=w=>22.8-.00375*w*w;for(let w of[-1,1]){p(w*35.55,16.1,14,.23,8.2,84.3,1053983),p(0,17.8,14+w*42.02,71.25,11.9,.19,923166);for(let T=0;T<5;T++)p(w*35.2,13.2+.42*T,14,.56,.13,84,y),p(0,13.2+.42*T,14+w*41.73,70,.13,.56,y);for(let T=-6;T<=6;T++){let F=14+T*6.38;p(35.2*w,15.2,F,.57,5.8,.58,y),p(35.14*w,15.3,F,.65,.125,1.18,E),p(T*5.5,15.8,14+w*41.5,.43,7.1,.72,y)}}let L=71/24;for(let w=0;w<24;w++){let T=-35.5+L*w,F=T+L,D=new e.Quaternion().setFromAxisAngle(new n(0,0,1),Math.atan2(C(F)-C(T),L));f(new n((T+F)/2,(C(F)+C(T))/2,14),D,Math.hypot(L,C(F)-C(T))+.07,.3,84.4,w%2?1186340:1383721);for(let B=0;B<4;B++){let J=T+B*.25*L;p(J,C(J)-.305,14,B?.056:.21,B?.21:.39,84.06,B?1976630:2569800)}}for(let w=-6;w<=6;w++){let T=14+6.38*w;for(let F=0;F<24;F++){let D=-35.5+L*F,B=D+L,J=C(D)-.54,dt=C(B)-.54;for(let bt of[-.31,.31]){let Mt=T+bt;_(new n(D,J,Mt),new n(B,dt,Mt),.115,R,!0),_(new n(D,J-2.26,Mt),new n(B,dt-2.26,Mt),.143,y,!0),_(new n(D,F%2?J:J-2.26,Mt),new n(B,F%2?dt-2.26:dt,Mt),.081,R,!0)}p(D,J-2.26,T,.21,.225,.83,R),_(new n(D,J,T-.31),new n(D,J-2.26,T+.31),.07,R,!0),w<6&&(F===2||F===8||F===15||F===21)&&(_(new n(D,J-2.23,T),new n(B,dt-2.23,T+6.38),.064,y,!0),_(new n(D,J-2.23,T+6.38),new n(B,dt-2.23,T),.064,y,!0))}}for(let w of[-1,1]){let T=27.94*w;_(new n(T,15.24,-27.4),new n(T,15.24,55.4),.93,4082779,!0);for(let F=-6;F<=6;F++){let D=14+F*6.38;_(new n(T,15.24,D-.052),new n(T,15.24,D+.052),1.025,1976634,!0),p(T,16.11,D,.042,2.23,.052,R);let B=T-w*.422;p(B,15.24,D+1.57,.205,.463,1.59,1252646);for(let J=-2;J<=2;J++)p(B-.102*w,15.26+J*.085,D+1.57,.071,.027,1.54,E);if(F%2===0){let J=new n(25*w,14.61,D-1.23),dt=new n(25*w,14.61,D+1.23);_(J,dt,.122,y),p(25*w,15.8,D,.031,2.46,.031,R);for(let bt=-2;bt<=2;bt++)p(25*w,14.46,D+bt*.46,.53,.3,.438,2436921),x(new n(24.73*w,14.44,D+bt*.46),g,.07,.147,.354,12441065)}}}function S(w,T){let F=new e.Quaternion().setFromUnitVectors(new n(0,-1,0),T.clone().sub(w).normalize()),D=(B,J,dt)=>new n(B,J,dt).applyQuaternion(F).add(w);f(D(0,0,0),F,2.65,.29,1.24,2240317),f(D(0,-.15,0),F,2.69,.05,1.28,6516864),f(D(0,-.19,0),F,2.62,.043,1.21,2108213);for(let B=-2;B<=2;B++)for(let J of[-1,1]){let dt=B*.513,bt=J*.291,Mt=h()>.2?16055295:14150655;f(D(dt,-.215,bt),F,.49,.047,.539,8492458),x(D(dt,-.247,bt),F,.448,.026,.501,Mt),f(D(dt,-.262,bt),F,.48,.015,.012,5401476)}for(let B of[-1,1]){let J=D(B*1.24,0,0);_(J,new n(J.x,18.96,J.z),.049,E)}c.push(...D(0,-.38,0).toArray())}for(let w of[-1,1]){let T=14.9*w;for(let[F,D,B]of[[16.55,-.37,R],[16.55,.37,R],[17.32,-.37,y],[17.32,.37,y]])_(new n(T+D,F,-18),new n(T+D,F,46),.105,B,!0);for(let F=0;F<32;F++){let D=-18+F*2;for(let B of[-.37,.37])_(new n(T+B,16.55,D),new n(T+B,17.32,D+1),.045,E,!0),_(new n(T+B,17.32,D+1),new n(T+B,16.55,D+2),.045,E,!0)}for(let F=-4;F<=4;F++){let D=14+6.38*F;p(T,17.69,D,.24,2.12,.31,y),S(new n(T,15.69,D),new n(2.53*w,0,14+F*3.1))}for(let F of[-8.5,0,8.5])S(new n(F,16.51,14+w*22.33),new n(F*.55,0,14+w*8));for(let F of[1.3,26.7]){let D=10.45*w;for(let B of[-.39,.39])p(D+B,17.29,F,.022,3.88,.021,y);p(D,15.57,F,1.05,.109,.79,E);for(let B=0;B<7;B++){let J=.26+B*.123,dt=new e.Quaternion().setFromAxisAngle(new n(0,0,1),w*J),bt=new n(D+w*1.6*(Math.cos(J)-1),15.59-1.75*Math.sin(J),F);f(bt,dt,.684,.228,.974,1053723),f(bt.clone().add(new n(-w*.35,0,0).applyQuaternion(dt)),dt,.035,.194,.962,2567733)}}}let M=document.createElement("canvas");M.width=M.height=128;let U=M.getContext("2d"),V=U.createRadialGradient(64,64,0,64,64,64);for(let[w,T]of[[0,.46],[.14,.31],[.31,.106],[.6,.033],[1,0]])V.addColorStop(w,"rgba(169,204,255,"+T+")");U.fillStyle=V,U.fillRect(0,0,128,128);let N=new e.CanvasTexture(M),P=new e.BufferGeometry;return P.setAttribute("position",new e.Float32BufferAttribute(c,3)),o.add(new e.Points(P,new e.PointsMaterial({size:7.7,transparent:!0,depthWrite:!1,blending:e.AdditiveBlending,map:N}))),a.forEach(w=>w()),{group:o,update(w){o.visible=w.y<=12.5}}}function rM(s,t,e,n,i,r){let o=iM(s,t,e),a=sM(s,t,e),c=typeof Nm=="function"?Nm(s,t):null,l=n.concat(i),h=new s.Scene,d=new s.MeshBasicMaterial({vertexColors:!0,side:s.DoubleSide}),u=l.map(R=>{let E=R.clone();return R!==i&&(E.material=d),E.matrixAutoUpdate=!1,h.add(E),E}),f=new s.WebGLRenderTarget(448,252),m=new s.Matrix4().makeScale(1,-1,1),x=new s.WebGLRenderTarget(1152,1920,{generateMipmaps:!0,minFilter:s.LinearMipmapLinearFilter}),g=new s.OrthographicCamera(-9.6,9.6,16,-16,.01,8);g.position.set(0,-1,14),g.up.set(0,0,-1),g.lookAt(0,0,14);let p=new s.ShaderMaterial({side:s.DoubleSide,vertexShader:`
   varying float height;
   void main(){
    vec4 p=modelMatrix*vec4(position,1.);
    height=max(0.,p.y);
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,fragmentShader:`
   varying float height;
   void main(){
    gl_FragColor=exp2(-max(0.,height-.016)*vec4(20.,4.6,1.35,.42));
   }`}),_=new s.ShaderMaterial({uniforms:{surface:{value:e["floor.jpg"]},shade:{value:x.texture},bounce:{value:f.texture},pixels:{value:new s.Vector2}},vertexShader:`
   varying vec2 vUV;
   varying vec3 point;
   void main(){
    vUV=uv;point=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
   }`,fragmentShader:`
   varying vec2 vUV;
   varying vec3 point;
   uniform sampler2D surface,shade,bounce;
   uniform vec2 pixels;
   // Off-axis taps reduce the blockiness of the coarse mip levels.
   vec4 diffuseShadow(vec2 uv,float level,float radius){
    vec2 d=radius/vec2(19.2,32.);
    return .25*(textureLod(shade,uv+d*vec2(.32,1.),level)
        +textureLod(shade,uv-d*vec2(.32,1.),level)
        +textureLod(shade,uv+d*vec2(1.,-.32),level)
        +textureLod(shade,uv-d*vec2(1.,-.32),level));
   }
   void main(){
    vec3 wood=texture2D(surface,vUV).rgb;
    vec3 dir=normalize(cameraPosition-point);
    vec2 uv=gl_FragCoord.xy/pixels;
    // Feather the short, faint highlights of the varnish. The clear pixels
    // contain zero RGB, so the filtered reflection is already premultiplied.
    float f=.012+.057*pow(1.-clamp(dir.y,0.,1.),2.);
    vec4 spec=vec4(0.);
    for(int i=-3;i<=3;i++){
     float fi=float(i);
     vec2 tap=vec2(sin(fi*2.4)*.0024,fi*.004);
     spec+=texture2D(bounce,uv+tap)*(4.-abs(fi))/16.;
    }
    wood+=f*(spec.rgb-spec.a*wood);
    // Contact stays narrow, while light from the surrounding roof produces
    // a broad penumbra. A lifted shoe loses the tight components first.
    float lod=max(0.,log2(max(length(dFdx(point)),length(dFdy(point)))*60.));
    vec2 contactUV=vec2(1.-vUV.x,vUV.y);
    float sole=textureLod(shade,contactUV,max(1.17,lod)).r;
    float foot=diffuseShadow(contactUV,max(2.28,lod),.05).g;
    float leg=diffuseShadow(contactUV,max(3.63,lod),.126).b;
    float body=diffuseShadow(contactUV,max(4.98,lod),.28).a;
    float ambient=diffuseShadow(contactUV,max(5.75,lod),.435).a;
    float light=(1.-.80*sole)*(1.-.66*foot)*(1.-.53*leg)*(1.-.90*body)*(1.-.71*ambient);
    // Courtside barriers begin closer to the right sideline than the left.
    float gap=min((point.x>0.?9.:9.54)-abs(point.x),16.-abs(point.z-14.));
    float edge=1.-.27*exp2(-3.7*max(gap,0.));
    gl_FragColor=vec4(wood*edge*light,1.);
    #include <colorspace_fragment>
   }`}),v=new s.Mesh(new s.PlaneGeometry(19.2,32),_);v.rotation.x=-Math.PI/2,v.position.z=14,t.add(v);function y(R,E,C){for(let L=0;L<u.length;L++){let S=l[L],M=u[L];S.updateMatrixWorld(),M.visible=!C||(S.userData.reflect??S.visible),C?M.matrix.multiplyMatrices(m,S.matrixWorld):M.matrix.copy(S.matrixWorld),M.matrixWorldNeedsUpdate=!0}h.overrideMaterial=C?null:p,r.setRenderTarget(R),r.setClearColor(0,0),r.render(h,E),r.setRenderTarget(null)}return{update(R){a.update(R,i.position),y(x,g,!1)},prepare(R){o.update(R.position),c?.update(R.position),r.getDrawingBufferSize(_.uniforms.pixels.value),y(f,R,!0)}}}function oM(s,t,e){let n=new Int32Array(2621440),i=3e4,r=[1,128,20480],o=new Float32Array(256);for(let g=0;g<256;g++)o[g]=(Math.max(0,g/255+.055)/1.055)**2.4;let a=new s.DataTexture(new Uint8Array([80,85,90,255]),1,1);a.needsUpdate=!0;let c={value:a},l=g=>new s.ShaderMaterial({uniforms:{surface:{value:g},coverage:{value:0},frames:{value:a},lensDirection:{value:Array.from({length:12},()=>new s.Vector3)},projections:{value:new Float32Array(108)},usePhoto:{value:0}},side:s.DoubleSide,vertexColors:!0,vertexShader:`
   attribute float witnesses;
   varying vec3 localPos,vColor,vEye,norm;
   varying vec4 mask[3];
   varying float height;
   void main(){
    localPos=position;
    vColor=color;
    norm=normal;
    vEye=cameraPosition-modelMatrix[3].xyz-position;
    height=(modelMatrix*vec4(position,1.)).y;
    for(int c=0;c<3;c++){
      float block=floor(witnesses/exp2(4.*float(c)));
      mask[c]=mod(floor(block*vec4(1.,.5,.25,.125)),2.);
    }
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`
  uniform float surface,usePhoto,coverage;
  uniform mat3 projections[12];
  uniform vec3 lensDirection[12];
  uniform sampler2D frames;
  varying vec3 localPos,vColor,vEye,norm;
  varying vec4 mask[3];
  varying float height;
  void main(){
    vec3 n=normalize(norm);
    vec3 eye=normalize(vEye),color=vColor;
    float best=0.,hits=0.,direct=0.;if(usePhoto>.5&&height>-.001){
     vec3 weighted=vec3(0.);
     float w=0.;
     vec3 p=localPos-n*.005;
     for(int c=0;c<12;c++){
      float valid=mask[c/4][c%4];
      vec3 dir=lensDirection[c];
      float face=dot(n,dir);
      float angle=dot(eye,dir);
      if(valid<.02||face<-.04||angle<.43)continue;
      mat3 m=projections[c];
      vec2 pixel=vec2(dot(p,m[0]),dot(p,m[1]))/(1.+dot(p,m[2]));
      vec2 local=pixel+vec2(80.5,168.5);
      if(min(local.x,local.y)<1.||local.x>159.||local.y>383.)continue;
      float slot=max(surface,0.)*12.+float(c);
      float cols=surface<0.?4.:15.;vec2 uv=(vec2(mod(slot,cols),floor(slot/cols))*vec2(160.,384.)+local)/(surface<0.?vec2(640.,1152.):vec2(2400.,3072.));
      vec4 sampleColor=texture2D(frames,uv);
      if(sampleColor.a<.18)continue;
      float gate=smoothstep(.18,.93,sampleColor.a);
      float support=gate*valid*smoothstep(.0,.48,face);
      hits+=support;
      best=max(best,support*smoothstep(.52,.98,angle));
      vec3 obs=sampleColor.rgb;
      vec3 diff=obs-sqrt(vColor);
      float err=dot(diff,diff);
      float quality=exp(-err*6.);
      // Near the requested angle, favour a single detailed view while
      // keeping a continuous handoff as the user moves around a player.
      float score=exp2(63.*(angle-1.))*smoothstep(-.04,.52,face)*valid*valid;
      score*=.12+.88*quality;
      float paint=max(smoothstep(.16,.27,obs.g-obs.b),smoothstep(.24,.39,obs.r-obs.g));
      score*=1.-.99*paint*smoothstep(.12,.23,height);
      score*=gate;weighted+=score*obs;w+=score;
     }
     float trust=smoothstep(.0001,.018,w);direct=trust;
     vec3 detail=weighted/max(.00001,w);
     vec3 base=sRGBTransferOETF(vec4(vColor,1.)).rgb;
     float facing=smoothstep(.04,.54,dot(eye,n));
     float limit=mix(.093,.52,facing);
     detail=clamp(detail,base-limit,base+limit);
     float k=.64+.34*facing;
     color=mix(vColor,sRGBTransferEOTF(vec4(detail,1.)).rgb,trust*k);
    }
    // Estimate view support only from eligible observations of this surface.
// Camera alignment and independent compatible rays are distinct signals.
vec4 historic=fusedSample(cameraPosition-vEye,n);
float angleSupport=best*(.48+.52*smoothstep(.1,2.75,hits));
if(coverage>.5){
  float score=angleSupport;
  vec3 ramp=mix(vec3(.95,.085,.035),vec3(1.,.57,.05),smoothstep(.02,.43,score));
  ramp=mix(ramp,vec3(.05,.94,.61),smoothstep(.43,.91,score));
  if(usePhoto<.5)ramp=vec3(.23,.36,.48);
  color=ramp*(.36+.64*clamp(dot(eye,n),0.,1.));
}else{
  // Conservative correction to measured radiance. Where the new view has no
  // source, recover texture from different times on the same player's track.
  float agree=1.-smoothstep(.11,.48,length(sqrt(max(color,vec3(0.)))-sqrt(historic.rgb)));
  float confidence=historic.a*(.22+.78*agree);
  float gain=mix(.51,.035,direct)*confidence;
  color=mix(color,historic.rgb,clamp(gain,0.,.65));
}

    // Keep recorded shading. A small overhead contribution gives clothing
    // contours definition as the camera moves past the measured angles.
    float sky=clamp(dot(n,normalize(vec3(.20,1.,.13))),-1.,1.);
    color*=.992+.103*sky;
    color*=mix(.46,1.,smoothstep(0.,.080,height));
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
   }`});function h(g,p){c.value=g||a;for(let _=0;_<10;_++){let v=d[_].material.uniforms;v.usePhoto.value=g?1:0,g&&v.projections.value.set(p.subarray(_*108,(_+1)*108))}}let d=Array.from({length:10},(g,p)=>{let _=new s.BufferGeometry;for(let y of["position","color","normal"])_.setAttribute(y,new s.BufferAttribute(new Float32Array(i*3),3).setUsage(s.DynamicDrawUsage));_.setAttribute("witnesses",new s.BufferAttribute(new Uint16Array(i),1).setUsage(s.DynamicDrawUsage)),_.setIndex(new s.BufferAttribute(new Uint16Array(i*14),1).setUsage(s.DynamicDrawUsage));let v=new s.Mesh(_,l(p));return v.frustumCulled=!1,t.add(v),v}),u=new Int32Array(i),f=new Uint8Array(i),m=new Float32Array(4*i);return{models:d,decode:(g,p=.0195)=>{let _=new DataView(g.buffer,g.byteOffset,g.byteLength),v=0;for(let y=0;y<d.length;y++){if(v>=g.byteLength){d[y].geometry.setDrawRange(0,0);continue}let R=d[y],E=R.geometry,C=E.attributes.position.array,L=E.attributes.color.array;R.position.set(_.getFloat32(v,!0),_.getFloat32(v+4,!0),_.getFloat32(v+8,!0));for(let w=0;w<12;w++)R.material.uniforms.lensDirection.value[w].fromArray(e[w]).sub(R.position).normalize();let S=E.attributes.witnesses.array,M=E.attributes.normal.array;v+=12;let U=_.getUint16(v,!0);if(v+=2,U>i)throw Error("oversized surface");let V=0;for(let w=0;w<U;w++){let T=g[v++];V+=T&127,T&128&&(T=g[v++],V+=(T&127)*128,T&128&&(T=g[v++],V+=(T&127)*16384,T&128&&(V+=g[v++]*2097152))),u[w]=V,n[V]=w+1;let F=_.getUint16(v,!0),D=_.getUint16(v+2,!0);f[w]=F&15,S[w]=_.getUint16(v+4,!0),v+=6;let B=w*3;C[B]=(V%128-64+(F>>4&15)/15)*p,C[B+1]=((V/128|0)%160-73+(F>>8&15)/15)*p,C[B+2]=((V/20480|0)-64+(F>>12)/15)*p,L[B]=o[(D>>11)*8+4],L[B+1]=o[(D>>5&63)*4+2],L[B+2]=o[(D&31)*8+4]}let N=0,P=E.index.array;for(let w=0;w<U;w++){let T=u[w],F=f[w];for(let D=0;D<3;D++)if(F&1<<D){let B=r[(D+1)%3],J=r[(D+2)%3];if(!(F&8)){let G=B;B=J,J=G}let dt=n[T-B]-1,bt=n[T-B-J]-1,Mt=n[T-J]-1;if(dt<0||bt<0||Mt<0)continue;P[N++]=w,P[N++]=dt,P[N++]=bt,P[N++]=w,P[N++]=bt,P[N++]=Mt}}for(let w=0;w<U;w++)n[u[w]]=0;for(let w=0;w<2;w++){m.fill(0,0,U*4);for(let T=0;T<N;T+=3)for(let F=0;F<3;F++){let D=P[T+F]*4,B=P[T+(F+1)%3]*3;m[D]+=C[B],m[D+1]+=C[B+1],m[D+2]+=C[B+2],m[D+3]++}for(let T=0;T<U;T++){let F=m[T*4+3];if(F)for(let D=0;D<3;D++)C[T*3+D]=C[T*3+D]*.43+.57*m[T*4+D]/F}}for(let w=1;w<U*3;w+=3){let T=1.39+C[w];if(T<.095){let F=Math.max(0,Math.min(1,(T-.026)/.069));C[w]=Math.max(-1.389,C[w]-.019*(1-F*F*(3-2*F)))}}E.setDrawRange(0,N),E.boundingSphere=null,M.fill(0,0,U*3);for(let w=0;w<N;w+=3){let T=P[w]*3,F=P[w+1]*3,D=P[w+2]*3,B=C[F]-C[T],J=C[F+1]-C[T+1],dt=C[F+2]-C[T+2],bt=C[D]-C[T],Mt=C[D+1]-C[T+1],G=C[D+2]-C[T+2],q=J*G-dt*Mt,ot=dt*bt-B*G,$=B*Mt-J*bt;M[T]+=q,M[T+1]+=ot,M[T+2]+=$,M[F]+=q,M[F+1]+=ot,M[F+2]+=$,M[D]+=q,M[D+1]+=ot,M[D+2]+=$}for(let w of[...Object.values(E.attributes),E.index])w.clearUpdateRanges(),w.addUpdateRange(0,w===E.index?N:U*w.itemSize),w.needsUpdate=!0}},photo:h}}function aM(s,t,e=new Uint32Array(640*128)){let n=1e9,i=0,r=0;for(let o=0;o<s.length;){let a=s[o++];r+=a&127,a&128&&(r+=128*s[o++]),n=Math.min(n,r),i=r;let c=s[o++]+1,l=s[o++]+1,h=c>>5,d=l>>5;e[4*r+h]^=-1<<(c&31);for(let u=h+1;u<=d;u++)e[4*r+u]^=-1;e[4*r+d]^=-1<<(l&31)}for(let o=n-161;o<=i;o++){let a=o*4;for(let c=0;c<4;c++){let l=a+c,h=e[l],d=e[l+4],u=e[l+640],f=e[l+644],m=h>>>1|e[l+1]<<31,x=d>>>1|e[l+5]<<31,g=u>>>1|e[l+641]<<31,p=f>>>1|e[l+645]<<31,_=(h|d|u|f|m|x|g|p)^h&d&u&f&m&x&g&p;for(;_;){let v=31-Math.clz32(_&-_),y=h>>v&1|(m>>v&1)<<1|(d>>v&1)<<2|(x>>v&1)<<3|(u>>v&1)<<4|(g>>v&1)<<5|(f>>v&1)<<6|(p>>v&1)<<7,R=(h>>v&1)<<3|(h^m)>>v&1|((h^d)>>v&1)<<1|((h^u)>>v&1)<<2;t((l<<5)+v,y,R),_&=_-1}}}e.fill(0,n*4,i*4+4)}async function Cd(s){let t=s instanceof Uint8Array?s:new Uint8Array(s);if(t[0]===31&&t[1]===139){let a=new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"));t=new Uint8Array(await new Response(a).arrayBuffer())}let e=new DataView(t.buffer,t.byteOffset,t.length);if(e.getUint32(0,!0)!==826494273)throw Error("Invalid motion packet");let n=new Uint16Array(2304);for(let a=0;a<n.length;a++)n[a]=e.getUint16(4+a*2,!0);let i=4+n.byteLength,r=new Uint32Array(640*128),o=[];for(let a=0;a<10;a++){let c=new Uint8Array(e.getUint32(i,!0));i+=4;let l=0;for(let h=0;h<10;h++){c.set(t.subarray(i,i+14),l),l+=14;let d=e.getUint16(i+12,!0),u=e.getUint16(i+14,!0);i+=16;let f=i+u,m=f+d,x=h<5?2048:2176,g=0,p=0;if(aM(t.subarray(i,f),(_,v,y)=>{let R=_-g;for(g=_;R>=128;)c[l++]=R&127|128,R>>>=7;c[l++]=R;let E=y|n[v*8+t[f+p]]<<4,C=n[x+t[m+p]];c[l++]=E,c[l++]=E>>8,c[l++]=C,c[l++]=C>>8,c[l++]=255,c[l++]=15,p++},r),p!==d)throw Error("Incomplete surface");i=m+d}if(l!==c.length)throw Error("Invalid surface size");o.push(c)}if(i!==t.length)throw Error("Truncated motion packet");return o}function cM(){let s=new Map,t=new Map,e=new Map,n=[],i=null,r=0,o=0,a=-1,c=-1;function l(){i&&i.terminate(),i=null;for(let p of e.values())clearTimeout(p.timer),Cd(p.bytes).then(p.resolve,p.reject);e.clear()}if(typeof Worker=="function")try{i=new Worker("worker.js"),i.onmessage=p=>{let{id:_,frames:v,error:y}=p.data,R=e.get(_);R&&(clearTimeout(R.timer),e.delete(_),y?Cd(R.bytes).then(R.resolve,R.reject):R.resolve(v))},i.onerror=p=>{p.preventDefault(),l()},i.onmessageerror=l}catch{l()}function h(p){return i?new Promise((_,v)=>{let y=++r,R=setTimeout(l,1e4);e.set(y,{resolve:_,reject:v,timer:R,bytes:p});try{i.postMessage({id:y,bytes:p})}catch{l()}}):Cd(p)}function d(p){if(!Number.isInteger(p)||p<0||p>=700)throw RangeError("Frame outside the 28-second replay");return Math.floor(p/10)}function u(p){return p>=a-1&&p<=a+2}function f(p){if(p!==a){a=p,c=-1;for(let _ of s.keys())u(_)||s.delete(_);for(let _ of t.values())_.speculative&&!u(_.i)&&(_.controller.abort(),t.delete(_.i))}}async function m(p){let{i:_,controller:v}=p,y=setTimeout(()=>v.abort(),3e4);try{let R=await fetch("motion/"+_+".bin",{signal:v.signal});if(!R.ok)throw Error("Motion packet "+_+" returned "+R.status);let E=await R.arrayBuffer();if(v.signal.aborted)throw Error("Motion request cancelled");let C=await h(E);u(_)&&!v.signal.aborted&&s.set(_,C),p.resolve(C)}catch(R){p.reject(R)}finally{clearTimeout(y),t.get(_)===p&&t.delete(_),o--,x()}}function x(){for(;o<3&&n.length;){let p=n.shift();if(p.controller.signal.aborted){p.resolve([]);continue}o++,m(p)}}function g(p,_){if(s.has(p))return Promise.resolve(s.get(p));let v=t.get(p);return v?(_||(v.speculative=!1),v.promise):(v={i:p,speculative:_,controller:new AbortController},v.promise=new Promise((y,R)=>{v.resolve=y,v.reject=R}),t.set(p,v),_?n.push(v):n.unshift(v),x(),v.promise)}return{get(p){return s.get(d(p))?.[p%10]},async load(p){let _=d(p);return f(_),(await g(_,!1))[p%10]},warm(p){let _=d(p);if(f(_),_!==c){c=_;for(let v=_+1;v<=_+2&&v<70;v++)g(v,!0).catch(()=>{})}}}}async function lM(s,t){let e=t instanceof Uint8Array?t:new Uint8Array(t),n=4+new DataView(e.buffer,e.byteOffset,e.byteLength).getUint32(0,!0);if(n<14||n>=e.length)throw Error("Invalid detail header");let i=new Blob([e.subarray(4,n)]).stream().pipeThrough(new DecompressionStream("gzip")),r=await new Response(i).arrayBuffer(),o=new Float32Array(r,0,1080),a=new Uint16Array(r,o.byteLength),c=[],l=0;for(let f=0;f<10;f++){let m=a[l++];if(!m||m>3e4||l+m>a.length)throw Error("Invalid detail mesh");c.push(a.subarray(l,l+m)),l+=m}if(l!==a.length)throw Error("Mismatched camera data");let h=new Blob([e.subarray(n)],{type:"image/webp"}),d;try{d=await createImageBitmap(h,{colorSpaceConversion:"none",premultiplyAlpha:"none"})}catch{let f=URL.createObjectURL(h);try{d=new Image,d.src=f,await d.decode()}finally{URL.revokeObjectURL(f)}}let u=new s.Texture(d);return u.flipY=!1,u.generateMipmaps=!1,u.minFilter=s.LinearFilter,u.needsUpdate=!0,{texture:u,projections:o,witnesses:c}}function hM(s,t,e){let n=s.Vector3,i=s.Quaternion,r=s.MathUtils.clamp,o=new s.PerspectiveCamera(23.99197854661246,2,.16,180);o.position.set(40.6119632342,14.8125525949,19.7853735272),o.quaternion.setFromRotationMatrix(new s.Matrix4().makeBasis(new n(.14462096656,-.00847265089,-.98945085286),new n(-.3467084483,.93613487296,-.05869200547),new n(.92675672531,.35153906442,.13244719052))).normalize(),o.updateMatrixWorld();let a=new n(0,1,0),c=Math.tan(o.fov*Math.PI/360),l=V=>V*V*(3-2*V),h=(V,N,P)=>l(r((P-V)/(N-V),0,1));function d(V,N){let P=V.clone().project(o),w=Math.min(1,N/o.aspect),T=Math.min(1,o.aspect/N),F=window.devicePixelRatio||1,D=(dt,bt,Mt)=>{let G=Math.max(0,(1/bt-1)*Mt*F);if(G<1)return 0;let q=r((dt+1-bt)*Mt*F/(2*bt),0,G);return 2*bt*r(Math.round(q),0,G)/(Mt*F)+bt-1},B=D(P.x,w,t.domElement.clientWidth),J=-D(-P.y,T,t.domElement.clientHeight);return{w,h:T,x:B,y:J}}function u(V,N){let{x:P,y:w,w:T,h:F}=d(V,N),D=T===1?50:50+50*P/(1-T),B=F===1?50:50-50*w/(1-F);e.style.objectFit="cover",e.style.objectPosition=D.toFixed(4)+"% "+B.toFixed(4)+"%"}let f=0;function m(V,N,P,w){if(N===w&&(N=N.clone()),f=r(V,0,1),f>=1)return w.copy(N),w.updateMatrixWorld(),w;let{w:T,h:F,x:D,y:B}=d(P,N.aspect),J=new s.Spherical().setFromVector3(o.position.clone().sub(P)),dt=new n(0,0,1).applyQuaternion(N.quaternion),bt=r(N.position.clone().sub(P).dot(dt),2,65),Mt=N.position.clone().addScaledVector(dt,-bt),G=new s.Spherical().setFromVector3(dt),q=f**1.35,ot=Math.atan2(Math.sin(G.theta-J.theta),Math.cos(G.theta-J.theta)),$=J.radius*(bt/J.radius)**q,Rt=r(J.phi+(G.phi-J.phi)*q-.065*Math.sin(Math.PI*q),1e-5,Math.PI-1e-5),Tt=P.clone().lerp(Mt,l(q));w.position.setFromSphericalCoords($,Rt,J.theta+ot*q).add(Tt),w.position.y=Math.max(.075,w.position.y);let Bt=(H,K)=>new i().setFromRotationMatrix(new s.Matrix4().lookAt(H,K,a)),Kt=Bt(o.position,P).invert().multiply(o.quaternion),ft=Bt(N.position,Mt).invert().multiply(N.quaternion),At=h(0,.6,f);w.quaternion.copy(Bt(w.position,Tt)).multiply(Kt.slerp(new i,At)),w.quaternion.multiply(new i().slerp(ft,h(.55,1,f)));let z=Math.tan(N.getEffectiveFOV()*Math.PI/360),Ot=c*F*(z/(c*F))**q;w.aspect=N.aspect,w.fov=Math.atan(Ot)*360/Math.PI,w.zoom=1,w.near=N.near,w.far=N.far,w.updateProjectionMatrix();let k=(1-At)*c*F/Ot;return w.projectionMatrix.elements[8]=D/T*k,w.projectionMatrix.elements[9]=B/F*k,w.projectionMatrixInverse.copy(w.projectionMatrix).invert(),w.updateMatrixWorld(),w}let x=(V,N)=>new s.WebGLRenderTarget(V,N,{depthTexture:new s.DepthTexture(V,N,s.UnsignedIntType)}),g=x(960,480),p=x(4,4),_=new s.VideoTexture(e),v=new s.Scene,y=new s.OrthographicCamera(-1,1,1,-1,0,1),R={photo:{value:_},originalDepth:{value:g.depthTexture},rgb:{value:p.texture},zMap:{value:p.depthTexture},unproject:{value:new s.Matrix4},project:{value:new s.Matrix4().multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)},origin:{value:o.position},eye:{value:new n},amount:{value:0},offset:{value:0}};v.add(new s.Mesh(new s.PlaneGeometry(2,2),new s.ShaderMaterial({uniforms:R,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
   varying vec2 uv0;
   uniform sampler2D photo,rgb,zMap,originalDepth;
   uniform mat4 unproject,project;
   uniform float offset,amount;
   uniform vec3 eye,origin;
   void main(){
     vec3 base=texture2D(rgb,uv0).rgb;
     vec4 hit=unproject*vec4(2.*uv0-1.,2.*texture2D(zMap,uv0).r-1.,1.);
     vec3 p=hit.xyz/hit.w;
     vec4 source=project*hit;
     vec3 sampleAt=source.xyz/source.w*.5+.5;
     vec2 q=sampleAt.xy;
     vec3 seen=sRGBTransferEOTF(texture2D(photo,q)).rgb;
     float corner=min(min(q.x,q.y),min(1.-q.x,1.-q.y));
     float visibility=1.-smoothstep(.000018,.00009,sampleAt.z-texture2D(originalDepth,q).r);
     // Guard the edge of the occluded region so a shoe or arm will not
     // reappear on the hardwood as the virtual eye moves away.
     float nearZ=1.;
     for(int i=0;i<6;i++){
       float a=float(i)*1.047198;
       vec2 edge=vec2(cos(a),sin(a))*vec2(.0024,.0048);
       nearZ=min(nearZ,texture2D(originalDepth,q+edge).r);
     }
     visibility*=1.-smoothstep(.000085,.0002,sampleAt.z-nearZ)*smoothstep(.04,.38,offset);
     float parallax=length(normalize(origin-p)-normalize(eye-p));
     float colour=1.-smoothstep(.20,.68,distance(seen,base));
     float ground=(1.-smoothstep(.07,.37,parallax))*(1.-smoothstep(.20,1.15,offset));
     ground*=mix(1.,.25+.75*colour,smoothstep(.08,.58,offset));
     float wall=(1.-smoothstep(.12,.5,parallax))*(1.-smoothstep(.70,1.55,offset));
     float stand=smoothstep(-.4,.25,max(abs(p.x)-9.2,abs(p.z-14.)-16.))*smoothstep(.04,.44,p.y);
     float painted=mix(ground,wall,stand)*visibility*smoothstep(.0,.014,corner)*step(0.,source.w);
     // Match the DOM video exactly at the calibrated lens including
     // reflective surfaces whose geometry is not present in the depth map.
     painted=mix(1.,painted,smoothstep(0.,.10,offset))*amount;
     gl_FragColor=vec4(mix(base,seen,painted),1.);
     #include <colorspace_fragment>
   }`})));let E=new s.Vector2,C=-1,L=-1,S=()=>{C=L=-1};t.domElement.addEventListener("webglcontextrestored",S);function M(V,N,P,w){let T=N.position.distanceTo(o.position)/33+N.quaternion.angleTo(o.quaternion)/1.1;w.prepare(N),t.setClearColor(594717,1);let F=1-h(.32,.7,f);if(e.readyState<2||!F||T>=1.55){t.setRenderTarget(null),t.render(V,N);return}L!==e.currentTime&&!e.seeking&&(_.needsUpdate=!0,L=e.currentTime),C!==P&&(t.setRenderTarget(g),t.render(V,o),C=P),t.getDrawingBufferSize(E);let D=Math.min(1,Math.sqrt(2e6/(E.x*E.y)));p.setSize(Math.round(E.x*D),Math.round(E.y*D)),t.setRenderTarget(p),t.render(V,N),R.unproject.value.multiplyMatrices(N.matrixWorld,N.projectionMatrixInverse),R.eye.value.copy(N.position),R.offset.value=T,R.amount.value=F,t.setRenderTarget(null),t.render(v,y)}function U(){t.domElement.removeEventListener("webglcontextrestored",S),p.dispose(),g.dispose(),_.dispose();let V=v.children[0];V.geometry.dispose(),V.material.dispose()}return{camera:m,cover:u,render:M,dispose:U,invalidate:S}}function uM(s,t,e,n,i,r=!1){let o=cM(),a=new Map,c=new Map,l=M=>M===170||M===475,h=-1,d=-1,u=null,f=null,m=0,x=-1,g="",p,_=M=>{M&&(M.dispose(),M.image.close?.())},v=M=>{M&&(M.texture&&_(M.texture),M.maps?.forEach(_))};function y(M){if(!l(M))return o.load(M);if(a.has(M))return Promise.resolve(a.get(M));if(!c.has(M)){let U=Ld(M+".bin","arrayBuffer").then(V=>{let N={bytes:new Uint8Array(V,4320),projections:new Float32Array(V,0,1080)};return a.set(M,N),N}).finally(()=>c.delete(M));c.set(M,U)}return c.get(M)}let R=M=>l(M)?a.get(M)?.bytes:o.get(M);async function E(M,U){async function V(N,P){let w=await fetch(N+"/"+M+".bin",{signal:P});if(!w.ok)throw Error("Missing detail "+M+" ("+w.status+")");return lM(s,await w.arrayBuffer())}if(r&&(M===367||M===667)){let N=new AbortController,P=()=>N.abort(),w=setTimeout(P,6e3);U.addEventListener("abort",P,{once:!0});try{let T=await V("lab/detail-hq",N.signal),{width:F,height:D}=T.texture.image;if(F===2400&&D===3072)return T.native=!0,T;v(T)}catch(T){if(U.aborted)throw T}finally{clearTimeout(w),U.removeEventListener("abort",P)}}return V("detail",U)}function C(M){if(M!==d&&(d=M,m++,p?.abort(),p=null,x=-1,g=""),M===h)return!0;let U=R(M);if(!U)return!1;v(u),u=null,_(f?.tex),f=null,e(U);for(let V of t){let N=V.material.uniforms;N.usePhoto.value=0,N.frames.value=null}return h=M,!0}async function L(M,U,V=!1){if(h!==M||d!==M)return;if(!u||V){if(x===M)return;let w=m;x=M;let T;try{if(l(M)?T={maps:await Promise.all(t.map((D,B)=>Ud(M+"-"+B,!0))),projections:a.get(M).projections}:(p=new AbortController,T=await E(M,p.signal)),h!==M||w!==m){v(T);return}v(u),u=T,t.forEach((F,D)=>{let B=F.material.uniforms;if(B.frames.value=u.maps?u.maps[D]:u.texture,B.surface.value=u.maps?-1:D,B.projections.value.set(u.projections.subarray(108*D,108*D+108)),B.usePhoto.value=1,u.witnesses){let J=F.geometry.attributes.witnesses;J.array.set(u.witnesses[D]),J.needsUpdate=!0}}),i()}catch(F){F.name!=="AbortError"&&console.warn("Retaining fused colour",F);return}finally{m===w&&(x=-1)}}if(!u?.maps||U<0||h!==M)return;let N=M+"-"+U,P=m;if(g!==N){g=N;try{let w=await Ud(N+"-hd",!0);if(P!==m||h!==M||g!==N||!u?.maps){_(w);return}f&&(t[f.k].material.uniforms.frames.value=u.maps[f.k],_(f.tex)),f={k:U,tex:w},t[U].material.uniforms.frames.value=w,i()}catch{P===m&&g===N&&(g="")}}}async function S(M){r=M,!(h!==367&&h!==667||d!==h)&&(!u||x===h||!!u.native===M||await L(h,0,!0))}return{show:C,request:y,sharpen:L,setNative:S,warm(M){o.warm(M),l(M)&&!o.get(M)&&o.load(M).catch(()=>{});for(let U of[170,475])M<U&&U-M<=12&&y(U).catch(()=>{})},get frame(){return h},get detailed(){return!!u},get nativeDetail(){return!!u?.native}}}function dM(s,{move:t,scale:e,pan:n,tap:i,reset:r,toggle:o,step:a,expand:c}){let l=new Map,h=null,d=u=>new Et(u.clientX,u.clientY);s.onpointerdown=u=>{s.setPointerCapture(u.pointerId),l.set(u.pointerId,d(u)),h=l.size===1&&u.button===0?d(u):null},s.onpointermove=u=>{let f=l.get(u.pointerId);if(!f)return;let m=d(u),x=m.clone().sub(f);if(h&&h.distanceTo(m)>4&&(h=null),l.size===2){let g=[...l.values()].find(v=>v!==f),p=g.distanceTo(f),_=g.distanceTo(m);Math.min(p,_)>8&&e(_/p),n(x.x*.5,x.y*.5)}else if(u.buttons===2||u.shiftKey)n(x.x,x.y);else if(!h){let g=4.2/Math.max(380,Math.min(s.clientWidth,s.clientHeight));t(x.x*g,x.y*g*.75)}l.set(u.pointerId,m)},s.onpointerup=u=>{if(h&&d(u).distanceTo(h)<5){let f=s.getBoundingClientRect();i(new Et(2*(u.clientX-f.left)/f.width-1,1-2*(u.clientY-f.top)/f.height))}h=null,l.delete(u.pointerId)},s.onpointercancel=s.onlostpointercapture=u=>{l.delete(u.pointerId),h=null},s.oncontextmenu=u=>u.preventDefault(),s.addEventListener("wheel",u=>{u.preventDefault(),e(Math.exp(-.0015*u.deltaY))},{passive:!1}),document.addEventListener("keydown",u=>{if(document.querySelector("dialog[open]")||(u.key==="Escape"&&document.body.classList.contains("big")&&c(),u.altKey||u.ctrlKey||u.metaKey||u.target.matches("input,select,button,a")))return;let f={ArrowUp:[0,.07],ArrowDown:[0,-.07],ArrowLeft:[-.12,0],ArrowRight:[.12,0]}[u.key];f&&(u.preventDefault(),t(...f)),(u.key==="+"||u.key==="=")&&e(1.16),u.key==="-"&&e(1/1.16),u.key==="Home"&&r(),u.key===" "&&(u.preventDefault(),o()),u.key===","&&a(-1),u.key==="."&&a(1)})}var Br=s=>(s/25).toFixed(2).padStart(5,"0"),Ki=(s,t)=>s.setAttribute("aria-pressed",String(t)),Fm=(s,t,e)=>{s.value=t,s.style.setProperty("--pct",100*t/e+"%")},fM=[[0,"Opening pass"],[170,"One on one"],[195,"Corner shot"],[307,"Outlet pass"],[387,"Layup"],[475,"Fast break"],[658,"Final drive"]];function pM(s,t,e){for(let n of document.querySelectorAll("dialog"))n.onclick=i=>{if(i.target!==n)return;let r=n.getBoundingClientRect();(i.clientX<r.left||i.clientX>r.right||i.clientY<r.top||i.clientY>r.bottom)&&n.close()};for(let[n,i]of fM){let r=document.createElement("i");r.style.left=100*n/699+"%",Pt("ticks").append(r);let o=document.createElement("button");o.innerHTML="<b>"+Br(n)+"</b>"+i+([170,475].includes(n)?"<small>Enhanced</small>":""),o.onclick=()=>{Pt("highlights").close(),s(n)},Pt("choices").append(o)}for(let[n,i]of[["about","info"],["jump","highlights"],["share","sharing"]])Pt(n).onclick=()=>{if(t(),n==="share"){let{url:r,label:o}=e();Pt("link").value=r,Pt("feedback").textContent="",Pt("summary").textContent=o}Pt(i).showModal()};Pt("link").onclick=()=>Pt("link").select(),Pt("native").hidden=!navigator.share,Pt("native").onclick=async()=>{try{await navigator.share({url:Pt("link").value,title:"Astra Court",text:Pt("summary").textContent})}catch(n){n.name!=="AbortError"&&(Pt("feedback").textContent="Copy the link to share it instead.")}},Pt("copy").onclick=async()=>{try{await navigator.clipboard.writeText(Pt("link").value),Pt("feedback").textContent="Link copied"}catch{Pt("link").select(),Pt("feedback").textContent="Select Copy to save this link."}}}var Zl;function mM(s,t,e){if(!Zl){let r=new s.DataTexture(new Uint8Array(4),1,1);r.needsUpdate=!0,Zl={value:r};let o=new s.TextureLoader().load(new URL("fusion/atlas.webp",location.href).href,a=>{Zl.value=a,r.dispose(),window.dispatchEvent(new Event("fusionready"))},void 0,()=>console.warn("Body atlas unavailable; using camera observations only."));o.flipY=!1,o.colorSpace=s.NoColorSpace,o.generateMipmaps=!1,o.minFilter=o.magFilter=s.LinearFilter}let n=Array.from({length:17},()=>new s.Vector3),i={value:0};return Object.assign(t.uniforms,{fusionAtlas:Zl,fusionReady:i,fusionRow:{value:e},fusionJoints:{value:n}}),t.fragmentShader=t.fragmentShader.replace(/void\s+main\s*\(\s*\)\s*\{/,r=>`uniform sampler2D fusionAtlas;
uniform float fusionReady,fusionRow;
uniform vec3 fusionJoints[17];
vec3 fusionUnit(vec3 v){return v * inversesqrt(max(1e-7,dot(v,v)));}
float fusionLine(vec3 p,vec3 q,vec3 endp,out float t){
    vec3 d=endp-q;
    t=clamp(dot(p-q,d)/max(.00001,dot(d,d)),0.,1.);
    return length(p-q-d*t);
}
// A conservative prior for weak or missing views. The alpha channel represents
// accumulated support, not truth about a person's exact expression or gesture.
vec4 fusedSample(vec3 p,vec3 n){
    if(fusionReady<.5)return vec4(0.);
    vec3 ears=(fusionJoints[3]+fusionJoints[4])*.5;
    vec3 s=(fusionJoints[5]+fusionJoints[6])*.5;
    vec3 h=(fusionJoints[11]+fusionJoints[12])*.5;
    vec3 up=fusionUnit(s-h);
    vec3 f=fusionUnit(cross(fusionJoints[5]-fusionJoints[6],up));
    vec3 side=cross(up,f);
    vec3 hipL=fusionUnit((fusionJoints[11]-fusionJoints[12])*vec3(1.,0.,1.));
    vec3 shoeF=vec3(-hipL.z,0.,hipL.x);
    float dist=length(p-ears)-.121;
    float slot=2.,x=0.,y=0.,gain=1.;
    float t=0.;
    vec3 torso=p-s;
    float tx=dot(torso,side);
    float ct=fusionLine(p-side*clamp(tx,-.097,.097),s,h,t)-.146;
    if(ct<dist){slot=0.;dist=ct;}
    for(int j=0;j<2;j++){
        vec3 a=fusionJoints[5+j],e=fusionJoints[7+j],w=fusionJoints[9+j];
        vec3 b=fusionJoints[11+j],k=fusionJoints[13+j],z=fusionJoints[15+j];
        float d=fusionLine(p,a,e,t)-.066;
        if(d<dist){slot=6.+float(j);dist=d;y=t;gain=1.;}
        d=fusionLine(p,e,w+(w-e)*.44,t)-.053;
        if(d<dist){slot=8.+float(j);dist=d;y=min(1.,t*1.44);gain=1.-.68*smoothstep(.65,.88,t);}
        d=fusionLine(p,b,k,t); d-=mix(.118,.072,t);
        if(d<dist){slot=10.+float(j);dist=d;y=t;gain=1.;}
        d=fusionLine(p,k,z,t)-.061;
        if(d<dist){slot=12.+float(j);dist=d;y=t;gain=1.;}
        vec3 origin=z-vec3(0.,.042,0.);
        d=fusionLine(p,origin-shoeF*.044,origin+shoeF*.16,t)-.063;
        if(d<dist){slot=14.+float(j);dist=d;y=t;gain=1.;}
    }
    if(slot==0.){
        x=tx/.52;y=(.06-dot(torso,up))/(length(s-h)+.105);
        if(dot(n,f)<0.){slot=1.;x=-x;}
        gain*=.48+.52*smoothstep(.1,.65,abs(dot(n,f)));
    }else if(slot==2.){
        vec3 headL=fusionUnit((fusionJoints[3]-fusionJoints[4])*vec3(1.,0.,1.));
        float tilt=clamp((fusionJoints[0].y-ears.y+.019)*8.,-.48,.37);
        vec3 headF=fusionUnit(vec3(-headL.z,tilt,headL.x));
        x=dot(p-ears,headL)/.225;y=.5+dot(p-ears,cross(headL,headF))/.29;
        if(dot(n,headF)<0.){slot=3.;x=-x;}
        gain*=.25+.75*smoothstep(.2,.74,abs(dot(n,headF)));
    }else if(slot>=10.&&slot<12.&&y<.57){
        slot=4.;x=dot(p-h,hipL)/.48;y=(h.y-p.y+.095)/.36;
        if(dot(n,shoeF)<0.){slot=5.;x=-x;}
    }
    vec2 uv=vec2(.5+x,y);
    gain*=1.-smoothstep(.48,.56,max(abs(x),abs(y-.5)));
    vec2 texel=(vec2(2.5)+123.*clamp(uv,0.,1.))/128.;
    vec4 sampleRGBA=texture2D(fusionAtlas,(vec2(slot,fusionRow)+texel)/vec2(16.,10.));
    return vec4(sRGBTransferEOTF(sampleRGBA).rgb,sampleRGBA.a*gain);
}

`+r),t.needsUpdate=!0,r=>{if(!r||r.length!==17||r.some(o=>!o||!Number.isFinite(o.x+o.y+o.z))||r[5].distanceToSquared(r[6])<.0025||r[5].distanceToSquared(r[11])<.025){i.value=0;return}for(let o=0;o<17;o++)n[o].copy(r[o]);i.value=1}}var Om=["Court","Overhead","Player","Follow","POV"],ea=s=>.5-.5*Math.cos(Math.PI*Fe(s,0,1)),Id=s=>Math.atan2(Math.sin(s),Math.cos(s)),Rd=(s,t)=>new rn().fromArray(t,s).multiplyScalar(.001);function gM(s,t){let e=new Int16Array(s),n=f=>Rd(63*f,e),i=(f,m)=>Rd(63*f+3+6*m,e).add(new rn(0,.036,0)),r=(f,m)=>Rd(63*f+6+6*m,e);function o(f,m,x){let g=new rn;for(let p=-x;p<=x;p++)g.addScaledVector(m(Fe(p+f,0,699)),(x+1-Math.abs(p))/((x+1)*(x+1)));return g}let a=Array.from({length:700},(f,m)=>{let x=o(m,n,8);return x.y=Fe(.68*x.y+.3,1.08,2.63),x.z=Fe(x.z,1.95,26.05),x}),c=(f,m)=>{let x=i(f,m),g=n(f).sub(x),p=f<237||f>445,_=new rn(0,3.05,p?26.425:1.575).sub(x).normalize(),v=Fe((g.length()-.75)/2.3,0,1);return p===m<5?_.lerp(g.normalize(),.94*v).normalize():g.normalize()},l=[[0,.6,.31,5.8,0],[40,1.14,.49,7.3,0],[85,1.34,.41,6.3,0],[130,2.1,.37,6.1,0],[170,2.89,.21,3.06,-.52],[195,2.25,.39,5.7,-.52],[221,1.38,.51,5.9,0],[277,1.86,.42,6.6,0],[330,1.52,.52,7,0],[376,1.18,.44,5.7,0],[398,.92,.4,5.6,0],[445,.68,.31,5.1,0],[475,.39,.21,3.06,-.17],[520,.83,.42,5.9,0],[577,1.27,.4,6.6,0],[625,1.99,.37,5.7,0],[658,2.18,.34,5.9,0],[699,1.95,.41,6.55,0]];function h(f){let m=l.findIndex(_=>f<=_[0]);if(m<=0)return l[0];let x=l[m-1],g=l[m],p=ea((f-x[0])/(g[0]-x[0]));return x.map((_,v)=>_+(g[v]-_)*p)}function d(f,m,x,g){let p=Fe((g-.68)/1.12,0,1),_=a[f].clone(),v=0,y=.22,R=34,E,C=(L,S)=>Math.max(L,S/g)/(2*Math.tan(R*Math.PI/360));if(m===0){let[,L,S,M,U]=h(f);v=L,y=S,_.x+=U-_.x*p*.19;let V=Math.min(1,Math.min(Math.abs(f-170),Math.abs(f-475))/14);_.y=.98+(_.y-.98)*ea(V),E=C(M+p*.97,M*.68)}else if(m===1){let L=Array.from({length:10},(V,N)=>o(f,P=>r(P,N),5)),S=new Ve().setFromPoints(L.concat(n(f))),M=S.getSize(new rn);S.getCenter(_),_.y=.9;let U=g>1.1;v=U?Math.PI/2:0,y=1.5695,R=45,E=C((U?M.x:M.z)+3.9,(U?M.z:M.x)+3.9)+1}else if(m===2){_=r(f,x),_.y=1.005+Math.max(0,_.y-1.05)*.67;let L=new rn(...t[[1,8,6,0,1,1,1,0,2,0][x]]).sub(_).normalize(),S=new rn(...t[[8,7,7,10,8,1,2,2,2,10][x]]).sub(_).normalize(),M=ea((f-170)/305);v=Math.atan2(L.x,L.z),v+=Id(Math.atan2(S.x,S.z)-v)*M,y=Math.asin(L.y*(1-M)+S.y*M),R=18,E=C(2.7,1.85)}else{_=o(f,S=>i(S,x),m===4?2:4);let L=o(f,S=>c(S,x),8).normalize();m===4?(_.addScaledVector(L,.06),v=Math.atan2(L.x,L.z),y=Fe(Math.asin(L.y),-.38,.27),E=0,R=g<1?87:68):(_.y-=.3,_.addScaledVector(L,.55),v=Math.atan2(-L.x,-L.z)+.22,y=.32,R=48,E=Math.max(5.2,3.1/g))}return{aim:_,yaw:v,pitch:y,fov:R,radius:E}}function u(f,m,x){let g=m.radius===0,p=m.aim.clone().add(x.pan),_=x.yaw??m.yaw,v=x.pitch??m.pitch,y=new rn().setFromSphericalCoords(1,Math.PI/2-v,_);g?(f.position.copy(p),f.lookAt(p.clone().add(y)),f.fov=Fe(m.fov/x.zoom,22,110)):(f.position.copy(p).addScaledVector(y,m.radius/x.zoom),f.position.y=Math.max(.085,f.position.y),f.lookAt(p),f.fov=m.fov),f.updateProjectionMatrix(),f.updateMatrixWorld()}return{pose:d,apply:u,ball:n,hips:r,pivot:f=>a[f]}}function wn(){return{yaw:null,pitch:null,zoom:1,pan:new rn}}var Pt=s=>document.getElementById(s),rn=O,Fe=Jn.clamp,Ii=Pt("view"),hi=new URL(location.href).searchParams,xM=new zs;Pt("retry").onclick=()=>location.reload();function Pd(s){console.error(s),Pt("status").hidden=!1,Pt("message").textContent=s.message.includes("WebGL")?"3D needs WebGL 2. Open this page in Safari or Chrome.":"The court could not load. Check your connection and try again.",Pt("retry").hidden=!1,Pt("fallback").hidden=!1,document.querySelector(".loader").hidden=!0}async function Ld(s,t){let e=await fetch("data/"+s);if(!e.ok)throw Error(s+" "+e.status);return e[t]()}async function Ud(s,t=!1){let e=await xM.loadAsync("data/"+s+".webp");return t?(e.flipY=!1,e.generateMipmaps=!1,e.minFilter=Ne):(e.colorSpace=Ye,e.anisotropy=4),e}function _M(s,t,e){let n=document.createElement("button");return n.innerHTML='<svg viewBox="0 0 36 36"><path d="M8 4l6-2.1Q18 9 22 1.9L28 4q-2 6 3 10l-1 18H6L5 14Q10 10 8 4Z"/></svg><b>'+s+"</b>",n.setAttribute("aria-label",(t<5?"White":"Navy")+" #"+s),n.onclick=e,Pt(t<5?"white":"navy").appendChild(n),n}function vM(s){let t=new Rn,e=new be(new Vi(4,4),new xn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;
   void main(){
    vec2 xy=st-.5;
    float r=length(xy);
    float shadow=.68*exp(-r*r*52.);
    float ring=(1.-smoothstep(.0005,.0018,abs(r-.29)))*.37+(1.-smoothstep(.0003,.0016,abs(r-.303)))*.12;
    gl_FragColor=vec4(mix(vec3(.008,.016,.028),vec3(.54,.76,.8),step(.005,ring)),shadow+ring);
   }`}));return e.rotation.x=-Math.PI/2,t.add(e),s.add(t),t}async function yM(){let s=new Ao({canvas:Ii,alpha:!0,antialias:!0}),t=new vr,e=new Ue(40,1,.035,170),n=new ks(16777215,1.65);n.position.set(4,18,6),t.add(new Tr(16383231,13350830,1.63),n);let i=new Rn,r=vM(t);t.add(i);let{stations:o,numbers:a,moments:c}=await Ld("scene.json","json"),{models:l,decode:h}=oM($n,t,o),d=await Um(),u=l.map((it,xt)=>mM($n,it.material,xt)),f=Array(10).fill(null),m=["capture","fusion","rigged","fitted","coverage"],x=m.includes(hi.get("layer"))?hi.get("layer"):"capture",g=it=>it==="rigged"||it==="fitted",p=()=>x==="fitted"&&d.fitReady,_=!1,v=!1,y=hi.get("hands")==="1",R=9,E=new ks(15003647,.79);E.position.set(-4,5,-2),t.add(E);let C=nM($n,i),L=C.clone();r.add(L);let S={},M=["floor","basketPrint","gallery0","gallery1","gallery2","gallery3"],U=Promise.all(M.map(async it=>S[it+".jpg"]=await Ud(it))).then(()=>rM($n,i,S,l,C,s)),V=Pt("film"),N=document.querySelector("main"),P=hM($n,s,V),w=new Ue,T=gM(await Ld("tracks.bin","arrayBuffer"),o),F=s.capabilities.maxTextureSize>=3072,D=hi.get("detail")!=="standard"&&F,B=uM($n,l,h,c,()=>{P.invalidate(),Dt()},D),J=(it,xt,Lt,$t)=>{let he=hi.get(it);return he&&Number.isFinite(Number(he))?Fe(Number(he),Lt,$t):xt},dt=a.indexOf(Number(hi.get("player"))),bt=Om.map(it=>it.toLowerCase()).indexOf(hi.get("view")),Mt=Math.max(0,dt),G=bt<0?dt<0?0:2:bt,q=Math.round(J("t",6.8,0,27.96)*25),ot=J("mix",hi.get("view")==="video"?0:100,0,100)/100;y&&(G=2,g(x)||(x="rigged"),ot=1),x==="coverage"&&(ot=1);let $=wn();$.yaw=J("yaw",null,-100,100),$.pitch=J("pitch",null,-1.54,1.57),$.zoom=J("zoom",1,.14,60);let Rt=(hi.get("pan")||"").split(",").map(Number);Rt.length===3&&Rt.every(Number.isFinite)&&$.pan.fromArray(Rt).clampLength(0,18);let Tt=!1,Bt=1,Kt=q,ft,At=!1,z=!0,Ot=0,k=0,H=null,K=0,ht=699,st=!1,A,b=-1,W=null,tt=!1,rt,Y=!1,vt=!0,gt,ut=!1,wt=-1;window.addEventListener("fusionready",()=>{P.invalidate(),Dt()});let Z=a.map((it,xt)=>_M(it,xt,()=>lt(xt))),_t=()=>(Mt<5?"White":"Navy")+" #"+a[Mt],pt=()=>ot===0?"Video":ot<.999?"Video \xB7 "+Math.round(100*ot)+"% 3D":G===0?"Courtside":G===1?"Overhead":G===2?_t():(G===3?"Follow \xB7 ":"Est. POV \xB7 ")+_t(),Ct=()=>x==="fitted"&&G===2&&ot===1,mt=[],Ht=-1,Ut=!1;function Zt(){let it=p();return(Ht!==q||Ut!==it)&&(Ht=q,Ut=it,mt=Array.from({length:10},(xt,Lt)=>d.pose(q,Lt,it))),mt}function X(){let it=new rn,xt=0,Lt=0;for(let $t=-3;$t<=3;$t++){let he=Fe(q+$t,0,699),Oe=d.pose(he,Mt),Wt=Td(Oe),ce=Oe[3].distanceTo(Oe[4]),Xt=(4-Math.abs($t))*Fe(d.support[he*10+Mt]/8,.1,1)*Fe(1-Math.abs(ce-.148)/.1,0,1);it.addScaledVector(Wt,Xt),Lt+=Xt}return xt=Lt?it.length()/Lt:0,{dir:it.normalize(),weight:Fe(Lt/11,0,1)*Fe((xt-.57)/.4,0,1)}}function at(){let it=T.pose(q,G,Mt,e.aspect),xt=Zt()[Mt];if(G===4){let Lt=X(),$t=new rn().setFromSphericalCoords(1,Math.PI/2-it.pitch,it.yaw);$t.lerp(Lt.dir,.91*Lt.weight).normalize(),it.yaw=Math.atan2($t.x,$t.z),it.pitch=Fe(Math.asin($t.y),-.6,.48)}if(G===2&&y){let Lt=xt[R],$t=T.ball(q),he=$t.distanceTo(Lt);it.aim=he<.34?Lt.clone().lerp($t,.5):Lt.clone().lerp(xt[R-2],-.25);let Oe=xt[5].clone().sub(xt[6]).cross(new rn(0,1,0)).normalize();it.yaw=Math.atan2(Oe.x,Oe.z)+(R===9?2.12:-2.12),it.pitch=.055,it.fov=31,it.radius=Math.max(.62,.65/e.aspect)/(2*Math.tan(it.fov*Math.PI/360))}else if(G===2&&g(x)){let Lt=d.pose(q,Mt),$t=Lt[5].clone().sub(Lt[6]).cross(new rn(0,1,0)).normalize();it.yaw=Math.atan2($t.x,$t.z)+.24,it.pitch=.075,it.aim.y=Math.max(.87,(xt[3].y+.15)*.52),it.radius=Math.max(2.33,1.61/e.aspect)/(2*Math.tan(it.fov*Math.PI/360))}return it}function j(){let it=Zt()[Mt],xt=T.ball(q);R=it[9].distanceTo(xt)<=it[10].distanceTo(xt)?9:10}y&&j();function nt(it){return f[it]||(f[it]=Dm(d,it,t)).ready.then(()=>{P.invalidate(),Dt()}).catch(Pd),f[it]}function St(it){let xt=Zt(),Lt=p(),$t=g(x);for(let Xt=0;Xt<10;Xt++){let Ee=it?Xt===Mt:!(G===4||tt)||Xt!==Mt,tn=Lt&&it&&Ee;f[Xt]?.detailed&&!tn&&(f[Xt].setDetail(!1),f[Xt].frame=-1);let on=l[Xt];if(on.visible=Ee&&!$t,on.userData.reflect=Ee,on.material.uniforms.coverage.value=x==="coverage"?1:0,$t||u[Xt](x==="fusion"?xt[Xt]:null),$t&&Ee){let En=nt(Xt);tn&&!En.detailed&&(En.setDetail(!0),En.ready.then(Dt).catch(Pd),En.frame=-1),(En.frame!==q||En.fixed!==Lt)&&(En.update(xt[Xt],T.ball(q),Lt),En.frame=q,En.fixed=Lt),En.group.visible=!0}else f[Xt]&&(f[Xt].group.visible=!1)}let he=T.ball(q);L.position.copy(he).sub(T.hips(q,Mt).setY(0)),L.rotation.copy(C.rotation),L.visible=it&&Math.min(he.distanceTo(xt[Mt][9]),he.distanceTo(xt[Mt][10]))<.56,E.visible=$t,n.intensity=$t?1.32:1.65;let Oe=Pt("evidence"),Wt="";if(x==="coverage"?Wt=B.detailed?"<span>Sparse</span><i></i><span>Strong</span>":"Loading surface observations\u2026":x==="fitted"&&!Lt?Wt="Loading fitted poses\u2026":x==="rigged"&&_?Wt="Fit unavailable \xB7 showing original rig":y?Wt=(R===9?"Left":"Right")+" hand \xB7 estimated fingers":x==="rigged"?Wt="Original rig \xB7 estimated anatomy":Lt?Wt=it?"<strong>Fitted</strong> Fixed limb lengths \xB7 detailed kit":"Fixed limb lengths \xB7 estimated anatomy":x==="fusion"&&(Wt="Texture fusion \xB7 multiple times"),Lt&&!Tt&&G>=2&&!y){let Xt=d.observations(q,Mt);Wt=Xt?"<strong>"+Xt+"/12 views</strong> Fitted pose":"<strong>Fitted</strong> Interpolated pose"}if(G===4){let Xt=d.support[q*10+Mt],Ee=X().weight;Wt=(Lt?Wt:(x==="coverage"?Wt+" \xB7 ":"")+"<strong>"+Xt+"/12 views</strong>")+" \xB7 "+(Ee>.5?"Head direction":"Fallback direction")}let ce=Pt("detailSwitch");ce.hidden=!(x==="capture"&&F&&(q===367||q===667)&&B.detailed&&!Tt&&G!==4&&ot===1),ce.hidden||(Ki(ce,B.nativeDetail),ce.textContent=B.nativeDetail?"Native detail \xB7 On":"Native detail \xB7 Off"),Oe.innerHTML!==Wt&&(Oe.innerHTML=Wt)}function yt(){x==="fitted"&&!d.fitReady&&!v&&(_=!1,v=!0,d.loadFit().then(()=>{x==="fitted"&&y&&j()}).catch(xt=>{console.warn("Fitted poses unavailable",xt),x==="fitted"&&(x="rigged",_=!0)}).finally(()=>{v=!1,P.invalidate(),yt(),Dt()})),Pt("badge").textContent=pt();for(let xt of m)Ki(Pt(xt),ot>0&&x===xt);Ki(Pt("hands"),y&&G===2&&ot>0),Pt("hint").hidden=x!=="capture"||G===4,Fm(Pt("mix"),Math.round(ot*100),100),Ki(Pt("original"),ot===0),Ki(Pt("model"),ot===1),Array.from(Pt("modes").children).forEach((xt,Lt)=>Ki(xt,ot>0&&G===Lt)),Z.forEach((xt,Lt)=>Ki(xt,ot>0&&G>=2&&Mt===Lt)),Pt("play").classList.toggle("playing",Tt),Pt("play").setAttribute("aria-label",Tt?"Pause":"Play"),Pt("tour").classList.toggle("active",!!k);let it=k?"End tour":"Play tour";Pt("tour").setAttribute("aria-label",it),Pt("tour").querySelector("span").textContent=it,Pt("hint").textContent=ot===0?"Pause and drag the slider to enter 3D":(G===4?"Drag to look":"Drag to orbit")+" \xB7 "+(matchMedia("(pointer:coarse)").matches?"Pinch":"Scroll")+" to zoom",Pt("speed").value=String(Bt)}function qt(){Fm(Pt("time"),q,699),Pt("clock").textContent=Br(q),Pt("time").setAttribute("aria-valuetext",Br(q)+" seconds")}function jt(it){it?rt||(rt=setTimeout(()=>{Pt("busy").hidden=!1},250)):(clearTimeout(rt),rt=null,Pt("busy").hidden=!0)}function le(){At||(At=!0,requestAnimationFrame(Hn))}function Dt(){z=!0,le()}function se(){if(clearTimeout(gt),Tt||ot===0||st||g(x))return;let it=q;gt=setTimeout(()=>{!Tt&&!st&&q===it&&ot>0&&B.sharpen(q,G>=2?Mt:0)},q===170||q===475?0:115)}function Te(){let it=q;b!==it&&(b=it,jt(!0),B.request(it).then(()=>{b===it&&(b=-1),q===it&&(Ot=0,Dt())}).catch(xt=>{b===it&&(b=-1),!(q!==it||ot===0||Ct())&&(Tt=!1,Ce(),yt(),jt(!1),console.warn("Loading interrupted",xt),Pt("busy").hidden=!1,Pt("busy").textContent="Connection interrupted \xB7 Tap to retry",Pt("busy").style.pointerEvents="auto",Pt("busy").onclick=()=>{Pt("busy").onclick=null,Pt("busy").textContent="Loading play\u2026",Pt("busy").style.pointerEvents="none",Dt()})}))}function $e(){let it=Ii.clientWidth,xt=Ii.clientHeight;if(!it||!xt)return;let Lt=Math.min(devicePixelRatio||1,2,Math.sqrt((ut?98e4:27e5)/(it*xt))),$t=Math.round(it*Lt),he=Math.round(xt*Lt);(Ii.width!==$t||Ii.height!==he)&&s.setSize($t,he,!1),e.aspect=it/xt}function We(){let it=T.pivot(q),xt=ot===0;if(N.classList.toggle("video",xt),P.cover(it,e.aspect),xt)V.readyState>=2&&jt(!1);else{let Lt=G===2&&ot===1;i.visible=!Lt,r.visible=Lt,St(Lt),r.position.copy(T.hips(q,Mt)).setY(0),W?(e.position.copy(W.position),e.quaternion.copy(W.quaternion),e.fov=W.fov,e.updateProjectionMatrix(),e.updateMatrixWorld()):T.apply(e,at(),$),ot<1?(P.camera(ot,e,it,w),P.render(t,w,q,ft)):(i.visible&&ft.prepare(e),s.setRenderTarget(null),s.setClearColor(594717,Lt?0:1),s.render(t,e)),jt(!1)}Pt("status").hidden=!0,z=!1}async function Xe(){Y=!0,jt(!0);try{let it=await fetch(V.src,{headers:{Range:"bytes=0-1"}});it.status===200&&(V.src=URL.createObjectURL(await it.blob()))}catch{}V.preload="auto",V.load()}function Ke(it=!1){if(ot===1){V.paused||V.pause();return}if(Y||Xe(),V.readyState===0)return;let xt=(q+.15)/25;(it||vt||Math.abs(V.currentTime-xt)>(Tt?.105:.028))&&(Math.abs(V.currentTime-xt)>.009&&(V.currentTime=xt),vt=!1),Tt&&V.paused&&!V.ended?(V.playbackRate=Bt,V.play().catch(Lt=>{Lt.name==="NotAllowedError"&&(Se(),Ce(),yt())})):!Tt&&!V.paused&&V.pause()}V.addEventListener("loadedmetadata",()=>{Ke(!0),Dt()});for(let it of["seeked","loadeddata","canplay"])V.addEventListener(it,()=>{ot<1&&Dt()});V.addEventListener("ended",()=>{ot===0&&Tt&&(_n(ht),Se())}),V.addEventListener("error",()=>{ot<1&&(Se(),Ce(),ot=1,yt(),Dt(),Pt("hint").textContent="Video unavailable \xB7 3D is ready",Pt("hint").classList.remove("hide"))});function _n(it){let xt=Fe(Math.round(it),0,699);if(xt!==q&&(q=xt,z=!0,qt(),y)){let Lt=Zt()[Mt],$t=T.ball(q);(!Tt||Lt[R].distanceTo($t)>Lt[19-R].distanceTo($t)+.1)&&j()}}let je=!1;function Hn(it){if(At=!1,!ft)return;let xt=Ot?Math.min(150,it-Ot):0;if(Ot=it,H&&H(it),Tt&&!je&&(ot===0?V.readyState>=2&&!vt&&!V.seeking&&(Kt=Math.floor(V.currentTime*25+.005)):Kt+=xt*Bt*.025,_n(Math.min(ht,Math.floor(Kt))),q>=ht&&Se()),Ct())C.rotation.set(1.24,q*.27,2.7);else if(ot>0){let $t=B.frame;if(!B.show(q)){je=!0,V.paused||V.pause(),st||Te();return}q!==$t&&(C.position.copy(T.ball(q)),C.rotation.set(1.24,q*.27,2.7),ft.update(q/25),P.invalidate(),z=!0,Tt||se()),Tt&&wt!==q&&(B.warm(q),wt=q)}je=!1,(ot<1||!V.paused)&&Ke();let Lt=Tt||!!H||!!k;Lt!==ut&&(ut=Lt,$e(),z=!0),z&&We(),(Tt||H)&&le()}function Se(){Tt=!1,Kt=q,V.pause(),ht=699,y&&j(),yt(),se(),Dt()}function we(it=699){x==="coverage"&&(x="capture",P.invalidate()),q===699&&_n(0),Tt=!0,Kt=q,Ot=0,ht=it,vn(),Ke(!0),yt(),Dt()}function Ce(){k=0,H=null,W=null,tt=!1,ht=699}function ae(){k&&(Ce(),Se()),H=null,vn()}function vn(){Pt("hint").classList.add("hide")}function ke(){if(k){ae();return}ae(),Tt?Se():we()}function un(it){_n(it),Kt=q,Ot=0,vt=!0,je=!1,ot<1&&Ke(!0),se(),Dt()}function I(it){ae(),Se(),$=wn(),un(it)}function Q(){ae(),$=wn(),Dt()}function ct(it){ae(),y=!1,G=it,ot=1,$=wn(),yt(),se(),Dt()}function lt(it){Mt=it,ct(G===3||G===4?G:2)}function et(it){ae(),Se(),y=!1,_=!1;let xt=G===2&&g(x)!==g(it)||ot<1;x=it,ot=1,xt&&($=wn()),P.invalidate(),yt(),se(),Dt()}for(let it of m)Pt(it).onclick=()=>et(it);Pt("hands").onclick=()=>{if(y){y=!1,ct(2);return}et(x==="fitted"?"fitted":"rigged"),G=2,$=wn(),y=!0,j(),yt(),Dt()};function It(it){it<1&&x==="coverage"&&(x="capture",P.invalidate()),it<1&&(y=!1),it<1&&G===2&&(G=0,$=wn()),ot===1&&it<1&&(vt=!0),ot=Fe(it,0,1),yt(),Dt()}function Nt(it){ae(),Se();let xt=ot;if(xt===it)return;xt===1&&(vt=!0,It(.999),Ke(!0));let Lt=null;H=$t=>{if(it===0&&Y&&!V.error&&V.readyState<2)return;Lt===null&&(Lt=$t);let he=Fe(($t-Lt)/(1200*Math.abs(xt-it)),0,1);It(he===1?it:xt+(it-xt)*ea(he)),he===1&&(H=null,se())},le()}function kt(){let it=new URL(location.pathname,location.origin),xt=it.searchParams;return D||xt.set("detail","standard"),xt.set("layer",x),y&&xt.set("hands","1"),xt.set("t",Br(q)),xt.set("view",ot===0?"video":Om[G].toLowerCase()),G>=2&&xt.set("player",a[Mt]),ot>0&&ot<1&&xt.set("mix",(ot*100).toFixed(2)),$.yaw!==null&&xt.set("yaw",Id($.yaw).toFixed(5)),$.pitch!==null&&xt.set("pitch",$.pitch.toFixed(5)),$.zoom!==1&&xt.set("zoom",$.zoom.toFixed(5)),$.pan.lengthSq()>1e-6&&xt.set("pan",$.pan.toArray().map(Lt=>Lt.toFixed(4)).join(",")),{url:it.href,label:"Astra Court \xB7 "+pt()+" \xB7 "+Br(q)+" s"}}function Gt(){ae(),ot!==1&&(Se(),It(1),se())}function te(it){Gt();let xt=at().radius;$.zoom=Fe($.zoom*it,G===4?.65:Math.max(.17,xt/(G===2?21:44)),G===4?3:G===2?5:xt/.4),Dt()}function ee(it,xt){Gt();let Lt=at();$.yaw=Id(($.yaw??Lt.yaw)+(G===4?it:-it)),$.pitch=Fe(($.pitch??Lt.pitch)+xt,G===4?-1.44:G===2?-.07:.006,1.5699),Dt()}function Yt(it,xt){if(G===4)return;Gt();let Lt=at(),$t=2*Lt.radius/$.zoom*Math.tan(Lt.fov*Math.PI/360)/Ii.clientHeight;$.pan.addScaledVector(new rn().setFromMatrixColumn(e.matrixWorld,0),-$t*it),$.pan.addScaledVector(new rn().setFromMatrixColumn(e.matrixWorld,1),$t*xt),$.pan.clampLength(0,G===2?1.5:17),Dt()}function de(it){if(k||ot===0){ke();return}if(G<2&&ot===1&&B.frame===q){let xt=new Xo;xt.setFromCamera(it,e);let Lt=xt.intersectObjects(l,!1)[0];if(Lt){lt(l.indexOf(Lt.object));return}}ke()}function _e(){let it=document.body.classList.toggle("big");Pt("expand").setAttribute("aria-label",it?"Restore layout":"Expand replay"),Pt("expand").title=it?"Restore layout":"Expand replay",Ki(Pt("expand"),it),Pt("expand").querySelector("path").setAttribute("d",it?"M4 9h5V4m6 0v5h5M9 20v-5H4m16 0h-5v5":"M9 4H4v5M15 4h5v5M4 15v5h5m6 0h5v-5")}let ve=it=>{ae(),Se(),un(q+it)};dM(Ii,{move:ee,scale:te,pan:Yt,reset:Q,toggle:ke,tap:de,step:ve,expand:_e}),Pt("detailSwitch").onclick=async()=>{let it=Pt("detailSwitch");it.disabled=!0,D=!B.nativeDetail;try{await B.setNative(D)}finally{it.disabled=!1,Dt()}};for(let it of wm){let xt=document.createElement("button"),Lt=document.createElement("b");Lt.textContent=Br(it.frame)+" \xB7 "+(it.layer==="capture"?"Capture":"Fitted"),xt.append(Lt,it.title),xt.onclick=()=>{Pt("highlights").close(),ae(),Se(),y=!1,_=!1,ot=1,x=it.layer,G=x==="fitted"?2:0,Mt=0,$=wn(),$.yaw=it.yaw,$.pitch=it.pitch,$.zoom=it.zoom,$.pan.fromArray(it.pan),P.invalidate(),un(it.frame),yt()},Pt("comparisons").append(xt)}pM(I,()=>{ae(),Se()},kt),Pt("reset").onclick=Q,Pt("expand").onclick=_e,Pt("play").onclick=ke,Pt("prev").onclick=()=>ve(-1),Pt("next").onclick=()=>ve(1),Pt("plus").onclick=()=>te(1.25),Pt("minus").onclick=()=>te(.8),Pt("original").onclick=()=>Nt(0),Pt("model").onclick=()=>Nt(1),Array.from(Pt("modes").children).forEach((it,xt)=>it.onclick=()=>ct(xt)),Pt("mix").oninput=()=>{let it=Number(Pt("mix").value)/100;ae(),Se(),It(it),se()},Pt("speed").onchange=()=>{let it=Number(Pt("speed").value);ae(),V.playbackRate=Bt=it,yt()};let Qe=()=>{clearTimeout(A),st=!1,un(q)};Pt("time").oninput=()=>{let it=Number(Pt("time").value);ae(),Se(),st=!0,un(it),clearTimeout(A),A=setTimeout(Qe,105)},Pt("time").onchange=Qe,document.addEventListener("visibilitychange",()=>{document.hidden&&(ae(),Se())}),new ResizeObserver(()=>{$e(),Dt()}).observe(Ii),Ii.addEventListener("webglcontextrestored",()=>{ft.update(q/25),Dt()});async function fe(){if(k){ae();return}Se(),vn(),$=wn(),y=!1,x="capture",P.invalidate();let it=k=++K,xt=()=>it===k,Lt=async Wt=>{for(;xt()&&!Wt();)await new Promise(ce=>requestAnimationFrame(ce));if(!xt())throw new Error("tour stopped")};async function $t(Wt,ce){let Xt;await Lt(()=>{if(je)return!1;let Ee=performance.now();Xt??(Xt=Ee);let tn=Fe((Ee-Xt)/Wt,0,1);return ce(ea(tn)),Dt(),tn===1})}async function he(){let Wt=e.clone();T.apply(Wt,at(),$),$=wn(),G=4,Mt=0;let ce=Wt.clone();T.apply(ce,at(),$);let Xt=new rn(0,1,0),Ee=new rn(0,0,1).applyQuaternion(ce.quaternion);Ee.y=0,Ee.normalize();let tn=new Er(Wt.position.clone(),Wt.position.clone().lerp(ce.position,.5).addScaledVector(Xt,1.5),ce.position.clone().addScaledVector(Ee,1.52).addScaledVector(Xt,.8),ce.position.clone());G=0,yt(),W=Wt.clone(),await $t(2700,on=>{tn.getPoint(on,W.position),tt=W.position.distanceTo(ce.position)<.52,W.quaternion.slerpQuaternions(Wt.quaternion,ce.quaternion,on),W.fov=Jn.lerp(Wt.fov,ce.fov,on)}),W=null,tt=!1,G=4,yt()}let Oe=async(Wt,ce)=>{Bt=ce,we(Wt),await Lt(()=>!Tt)};try{if(G=0,Mt=0,It(0),un(135),B.request(170).catch(()=>{}),await Oe(170,1),await Lt(()=>V.readyState>=2&&!V.seeking),await B.request(170),await Lt(()=>!0),await $t(2600,Xt=>It(Xt)),await $t(2300,Xt=>{$.yaw=2.89+1.02*Xt,$.pitch=.21+.24*Xt,$.zoom=1-.2*Xt}),B.warm(170),await $t(1550,Xt=>{$.pitch=.45+.8*Xt,$.zoom=.8-.44*Xt}),await he(),await $t(2050,Xt=>{$.yaw=at().yaw+.33*Math.sin(2*Math.PI*Xt)}),x="rigged",G=2,y=!0,$=wn(),j(),yt(),Dt(),await nt(0).ready,!xt())return;await $t(2100,Xt=>{$.yaw=at().yaw+.28-.8*Xt,$.pitch=.07+.33*Xt,$.zoom=1+.13*Xt});let Wt=e.clone();T.apply(Wt,at(),$),y=!1,$=wn(),yt();let ce=Wt.clone();T.apply(ce,at(),$),W=Wt.clone(),await $t(1500,Xt=>{W.position.lerpVectors(Wt.position,ce.position,Xt),W.quaternion.slerpQuaternions(Wt.quaternion,ce.quaternion,Xt),W.fov=Jn.lerp(Wt.fov,ce.fov,Xt)}),W=null,await $t(1550,Xt=>{$.yaw=at().yaw+.92*Xt}),x="capture",P.invalidate(),$=wn(),G=0,Mt=0,yt(),await Oe(195,.5),await $t(2100,Xt=>{$.yaw=2.25+.79*Xt,$.pitch=.39+.28*Xt,$.zoom=1+.08*Xt}),await Oe(224,.5),await $t(1900,Xt=>It(1-Xt)),await Oe(247,1),$=wn(),G=0,yt()}catch(Wt){xt()&&console.warn(Wt)}finally{xt()&&(Ce(),Bt=1,Se())}}Pt("tour").onclick=fe,typeof globalThis.astraAuthor=="function"&&globalThis.astraAuthor({loadModel:nt,data:d,rig:T,renderer:s,scene:t,models:l,base:at,stream:B,shareState:kt}),$e(),qt(),yt();let Jt=ot>0&&!Ct()?B.request(q):Promise.resolve();ot<1&&Ke(!0),ft=await U,await Jt,Dt(),hi.get("tour")==="1"&&fe()}yM().catch(Pd);})();
