/* made by teefirst.py */
const TF={"tee-m1-front":[0,103109],"tee-m1-back":[103109,88124],"wm_01f":[191233,87435],"wm_01f:m":[278668,6217],"wm_01b":[284885,91967],"wm_01b:m":[376852,6141],"wf_01f":[382993,52367],"wf_01f:m":[435360,4813],"wf_01b":[440173,54803],"wf_01b:m":[494976,4837]};
{const g=PACK.get;PACK.get=(u,k,o,l,z)=>TF[k]&&/^photos\/(p-0|w-m|w-f)\.txt$/.test(u)?g("photos/tee.txt",k,TF[k][0],TF[k][1]):g(u,k,o,l,z)}
