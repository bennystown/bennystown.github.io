import json
raw="""It's 0 .24|Wednesday, .32 1.04|and 1.16 1.28|that 1.4 1.52|means 1.6 1.92|upgrades! 2.08 2.96|In 3.36 3.44|Benny's 3.52 3.84|Town, 3.92 4.48|the 4.56 4.64|longer 4.72 5.04|you 5.12 5.2|follow, 5.4 5.84|the 5.88 5.92|nicer 6.08 6.48|your 6.56 6.64|house 6.8 6.96|gets. 7.16 7.6|Today, 7.84 8.48|194 8.56 9.92|houses 10.0 10.4|got 10.48 10.64|upgraded. 10.72 11.68|Thirteen 11.76 12.24|got 12.4 12.56|flowers. 12.64 13.68|Thirty-two 13.76 14.32|got 14.4 14.48|a 14.56 14.72|fence 14.76 15.12|and 15.16 15.2|a 15.28 15.36|garden. 15.4 16.24|And 16.28 16.32|149 16.4 17.6|got 17.76 17.84|a 17.92 18.0|lantern 18.08 18.56|and 18.64 18.72|a 18.76 18.8|bench. 18.96 19.84|But 19.88 19.92|the 20.0 20.24|big 20.36 20.48|one 20.56 20.8|is 20.88 21.12|coming. 21.36 22.08|In 22.2 22.32|five 22.48 22.64|days, 22.72 23.28|my 23.36 23.6|very 23.68 24.0|first 24.12 24.24|neighbors 24.32 24.72|hit 24.8 25.04|one 25.12 25.28|month. 25.36 26.16|And 26.24 26.32|that 26.4 26.64|means… 26.84 27.44|a 27.56 27.68|second 27.84 28.0|floor! 28.16 29.2|The 29.28 29.36|day 29.44 29.52|after, 29.6 30.24|over 30.32 30.64|2,000 30.72 31.52|more. 31.6 32.4|Then 32.6 32.8|another 32.88 33.36|2,500. 33.4 35.12|Follow 35.28 35.44|today, 35.64 36.08|and 36.16 36.32|your 36.4 36.56|house 36.64 36.8|starts 36.88 37.12|growing 37.2 37.52|too. 37.68 38.16"""
w=[[a,round(float(b)+.3,3),round(float(c)+.3,3)] for a,b,c in (x.split() for x in raw.split('|'))]
json.dump(w,open('words.json','w'),ensure_ascii=False)
def at(word,after=0):
    for x in w:
        if x[0].strip('.,!?:…').lower()==word.lower() and x[1]>=after: return x[1]
    raise Exception(word)
keys=[('longer','longer',0),('nicer','nicer',0),('today','Today',0),('f13','Thirteen',0),('f32','Thirty-two',0),('f149','And',16),('big','But',0),('five','In',22),('floor','second',0),('after','The',29),('then','Then',0),('follow','Follow',35),('grow','starts',0)]
T={k:at(a,b) for k,a,b in keys}; T['dur']=round(38.16+.3+2.0,2)
json.dump(T,open('T.json','w')); print(T)
