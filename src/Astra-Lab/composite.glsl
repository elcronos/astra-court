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
