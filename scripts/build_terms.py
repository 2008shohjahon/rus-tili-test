import json, random
random.seed(2024)
secs=[];cur=None
for line in open('scripts/terms_source.txt',encoding='utf-8'):
    line=line.rstrip('\n')
    if not line.strip(): continue
    if line.startswith('### '):
        cur=(line[4:],[]);secs.append(cur)
    else:
        t,d=line.split(' — ',1);cur[1].append((t,d))
out=[];n=1000
for title,items in secs:
    cat='Ilmiy-ta’limiy terminlar: '+title
    for t,d in items:
        pool=[x[1] for x in items if x[0]!=t and x[1]!=d]
        wrong=random.sample(pool,3)
        opts=[{"uz":d,"ru":d,"isCorrect":True}]+[{"uz":w,"ru":w,"isCorrect":False} for w in wrong]
        random.shuffle(opts);n+=1
        out.append({"id":n,"origNum":n,"uz":t,"ru":t,"cat":cat,"options":opts})
open('psychology-terms-data.js','w',encoding='utf-8').write("/* Ilmiy-ta’limiy terminlar (Umumiy psixologiya bo‘limiga qo‘shimcha) */\nconst psychologyTermsQuestions = "+json.dumps(out,ensure_ascii=False,indent=2)+";\n")
print(len(out))
