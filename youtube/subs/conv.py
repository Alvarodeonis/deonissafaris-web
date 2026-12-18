import sys,os,re
B=os.path.dirname(os.path.abspath(__file__))
C=dict(l.strip().split(':') for l in open(B+'/counts.txt') if l.strip())
for id in sys.argv[1:]:
    L=[l for l in open(f'{B}/n/{id}.n').read().split('\n') if l.strip()]
    out=[];exp=1
    for l in L:
        m=re.match(r'(\d+)\|\s?(.*)$',l)
        if not m: print(id,'BAD LINE',l[:60]);continue
        if int(m.group(1))!=exp: print(id,'SEQ',m.group(1),'expected',exp)
        exp=int(m.group(1))+1
        out.append(m.group(2).strip() or '[Música]')
    if len(out)!=int(C[id]): print(id,'COUNT',len(out),C[id])
    open(f'{B}/es/{id}.txt','w').write('\n\n'.join(out)+'\n')
    print(id,'ok',len(out))
