# A made-up player on a made-up team, to check the live kids' page, and everything erased after. Run it signed in as the owner.
import subprocess,json,urllib.request as U,sys,time,datetime as D
T=subprocess.check_output(["gcloud","auth","print-access-token"],text=True).strip()
B="https://firestore.googleapis.com/v1/projects/cagenight-cards/databases/(default)/documents/";C="MadeUpCardForTesting22";N="teams/MadeUpTeam/nights/"
def q(m,p,b=None):
    r=U.Request(B+p,method=m,data=b and json.dumps(b).encode(),headers={"Authorization":"Bearer "+T,"Content-Type":"application/json"})
    try: return json.load(U.urlopen(r))
    except Exception as e: return {"error":str(e)}
def v(x):
    if x is None: return {"nullValue":None}
    if isinstance(x,bool): return {"booleanValue":x}
    if isinstance(x,int): return {"integerValue":str(x)}
    if isinstance(x,float): return {"doubleValue":x}
    if isinstance(x,D.datetime): return {"timestampValue":x.strftime("%Y-%m-%dT%H:%M:%SZ")}
    if isinstance(x,dict): return {"mapValue":{"fields":{k:v(y) for k,y in x.items()}}}
    return {"stringValue":x}
def put(p,d): r=q("PATCH",p,v(d)["mapValue"]); print("put",p,r.get("error","ok"))
now=D.datetime.utcnow();ms=int(time.time()*1000);day=(now-D.timedelta(hours=5)).strftime("%Y-%m-%d")
def hits(speeds,n,ago): return {f"m{n}{i}":{"t":ms-ago+i*9000,"m":s,"u":15.0,"d":3.0,"r":1,"b":"USA","a":12,"n":n} for i,s in enumerate(speeds)}
def night(pid,h): return {"p":pid,"day":day,"gone":False,"at":now,"s":{"start":ms-7200000,"ball":"Baseball","aim":0,"ft":7},"hits":h}
R1=hits([50.1,51.2,52.3,50.4,51.5,52.6],"r1",3600000);R1["e_r1"]={"t":ms-3400000,"m":0,"n":"r1","e":1}
c=sys.argv[1]
if c=="up":
    put("cards/"+C,{"pin":"none","on":True,"since":now-D.timedelta(days=1),"t":"MadeUpTeam","p":"madeup1"}); put("stats/"+C,{"who":"Rocket B.","lvl":"Majors","nights":"[]","live":{"t":"MadeUpTeam","p":"madeup1"}})
    put("teams/MadeUpTeam",{"name":"","gone":True,"at":now}); put(N+"n1~madeup1",night("madeup1",R1)); put(N+"n1~madeup2",night("madeup2",hits([99.9],"r9",3600000)))
if c=="in": put(f"cards/{C}/phones/{sys.argv[2]}",{"at":now})
if c=="hit":
    h=dict(R1);h.update(hits([58.1,59.2,60.3,61.4,60.5,59.6],"r2",60000));h["e_r2"]={"t":ms,"m":0,"n":"r2","e":1};put(N+"n1~madeup1",night("madeup1",h))
if c=="off": put("cards/"+C,{"pin":"none","on":False,"since":now-D.timedelta(days=1),"t":"MadeUpTeam","p":"madeup1"})
bells=lambda:[d["name"].split("/")[-1] for d in q("GET","teams/MadeUpTeam/bells").get("documents",[])]
if c=="bell": print("phones asking for alerts:",len(bells()))
if c=="clean":
    u=sys.argv[2]
    for b in bells(): print("gone bell",q("DELETE","teams/MadeUpTeam/bells/"+b).get("error","ok"))
    for p in [f"cards/{C}/phones/{u}","me/"+u,"cards/"+C,"stats/"+C,"counts/"+C,"tries/"+C,N+"n1~madeup1",N+"n1~madeup2","teams/MadeUpTeam"]: print("gone",p,q("DELETE",p).get("error","ok"))
    print("left:",[k for p in ["cards","stats","teams/MadeUpTeam/nights","teams/MadeUpTeam/bells","teams","me"] for k in [d["name"].split("/")[-1] for d in q("GET",p+"?mask.fieldPaths=on").get("documents",[])] if "MadeUp" in k or "madeup" in k or "bells" in p])
