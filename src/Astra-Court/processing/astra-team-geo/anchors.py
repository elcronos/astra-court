"""Triangulate sparse extra shoe landmarks where segmentation merges with paint.
Points are visible image samples from 6x2 tile contact sheets (160x384 each).
"""
import numpy as np
def point(k,observations):
 P=np.fromfile(f'frame170-{k}.dat','f',count=108,offset=2820).reshape(12,3,3)
 A=[];Z=[]
 for x,y in observations:
  i=x//160+6*(y//384)
  a,b,c=P[i]
  u=x%160-80;v=y%384-168
  A.extend([a-u*c,b-v*c]);Z.extend([u,v])
 B=np.linalg.lstsq(A,Z,rcond=None)[0]
 print(k,np.round(B,3),np.round((A@B-Z).reshape(-1,2),1).tolist())
 return B
point(9,[(74,303),(249,302),(432,300),(609,306),(767,307),(506,704),(679,682)])
point(9,[(80,327),(258,324),(444,328),(617,332),(109,748),(499,722),(673,705)])
point(3,[(91,328),(253,335),(586,337),(229,725),(534,719),(713,707),(878,711)])
point(3,[(71,342),(242,344),(566,345),(244,735),(553,733),(719,720),(871,723)])
point(7,[(95,355),(221,356),(341,354),(230,683),(930,727)])
point(7,[(390,315),(570,317),(751,318),(932,320),(292,738),(531,741),(660,739)])
point(3,[(157,298),(470,321),(607,320),(22,702),(514,670),(745,655)])
point(3,[(640-8,346),(865,360),(13,727),(509,693),(748,681)])
