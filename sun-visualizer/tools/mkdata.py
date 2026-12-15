import json,sys
d=sys.argv[1]; out=sys.argv[2]
s=json.load(open(d+'/stars.6.json'))
stars=[]
for f in s['features']:
    ra,dec=f['geometry']['coordinates']; m=f['properties']['mag']
    try: bv=float(f['properties'].get('bv') or 0.6)
    except: bv=0.6
    if ra<0: ra+=360
    stars+= [round(ra,3),round(dec,3),round(m,2),round(bv,2)]
c=json.load(open(d+'/constellations.json'))
names=[]
for f in c['features']:
    ra,dec=f['geometry']['coordinates']
    if ra<0: ra+=360
    names.append([f['id'],f['properties']['fr'],round(ra,2),round(dec,2),int(f['properties']['rank'])])
l=json.load(open(d+'/constellations.lines.json'))
segs=[]
for f in l['features']:
    for line in f['geometry']['coordinates']:
        for a,b in zip(line,line[1:]):
            for p in (a,b):
                ra,dec=p
                if ra<0: ra+=360
                segs+=[round(ra,3),round(dec,3)]
open(out,'w').write('// Données : catalogue d3-celestial (Olaf Frohn, licence BSD-3)\n'
 +'// étoiles : [ascension droite°, déclinaison°, magnitude, indice B-V] ×N\n'
 +'export const STARS='+json.dumps(stars,separators=(',',':'))+';\n'
 +'export const CONST_LINES='+json.dumps(segs,separators=(',',':'))+';\n'
 +'export const CONST_NAMES='+json.dumps(names,ensure_ascii=False,separators=(',',':'))+';\n')
print(len(stars)//4,len(segs)//4,len(names))
