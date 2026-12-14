uniform sampler2D fusionAtlas;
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
