/* made by teefirst.py */
const TF={"tee-m1-front":[0,30757],"tee-m1-back":[30757,31024],"wm_01f":[61781,75171],"wm_01f:m":[136952,6217],"wm_01b":[143169,81127],"wm_01b:m":[224296,6141],"wf_01f":[230437,48807],"wf_01f:m":[279244,4813],"wf_01b":[284057,50623],"wf_01b:m":[334680,4837]};
{const g=PACK.get;PACK.get=(u,k,o,l,z)=>TF[k]&&/^photos\/(p-0|w-m|w-f)\.txt$/.test(u)?g("photos/tee.txt",k,TF[k][0],TF[k][1]):g(u,k,o,l,z)}
