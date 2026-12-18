import sys,os
C=dict(l.strip().split(':') for l in open(os.path.dirname(__file__)+'/counts.txt') if l.strip())
d=os.path.dirname(__file__)+'/es/'
done=0
for k,v in C.items():
    p=d+k+'.txt'
    if os.path.exists(p):
        n=len(open(p).read().strip().split('\n\n'));done+=1
        if n!=int(v): print('MISMATCH',k,n,v)
print('done',done,'of',len(C))
