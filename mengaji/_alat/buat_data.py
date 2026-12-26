# Membuat data.js dan memilih potongan suara untuk aplikasi Layang Mengaji.
# Cara pakai: python3 buat_data.py KEMENAG.json PETA_KATA.txt KATA.zip JUZ30_AUDIO PILIHAN_HURUF.json FOLDER_HURUF
#  KEMENAG.json   : {"114:1": "teks ayat", ...} (rioastamal/quran-json, teks Kemenag RI)
#  PETA_KATA.txt  : quranhive/quran_word_by_word_audio_mapping
#  KATA.zip       : quranhive/quran_word_by_word_audio (CC BY 4.0)
#  JUZ30_AUDIO    : folder juzamma/audio (Syekh Ali Al-Hudhaify)
#  PILIHAN_HURUF  : daftar [nomor 0-83, nama berkas] dari Reinjin/Pelafalan_Huruf_Hijaiyah (AFL-3.0)
import csv,json,os,re,subprocess,sys,unicodedata,zipfile
import numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from aturan import rules,letters
KM,PETA,ZIP,JUZ,PH,FH=sys.argv[1:7]
SITUS=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');OUT=os.path.join(SITUS,'audio')
N=lambda t:unicodedata.normalize('NFC',t)
K={tuple(map(int,k.split(':'))):t for k,t in json.load(open(KM)).items()}
TANDA=re.compile('[\u06d6-\u06e0\u08d6\u06de\u06e9\u06e8\u06d4\u06d5]')
def kata(t): return [y for y in (TANDA.sub('',x) for x in t.split()) if re.search('[\u0621-\u064a]',y)]
def rangka(w):
  w=w.replace('ى','ي').replace('ئ','ي').replace('ؤ','و')
  return re.sub('[^بتثجحخدذرزسشصضطظعغفقكلمنه]','',w)
IDX={}
for r in csv.reader(open(PETA),delimiter='\t'):
  if r[0]=='surah': continue
  s,a,w=int(r[0]),int(r[1]),int(float(r[2]));T=kata(K[s,a])
  if w<=len(T) and rangka(T[w-1])==rangka(r[3]): IDX.setdefault(N(T[w-1]),[]).append((s,a,w,T[w-1],r[5]))
# Kata yang rekamannya dikenali tepat oleh pengenal bacaan Al-Qur'an (huruf mati cocok).
# "kata=berkas" dipakai bila rekaman di tempat pertama meragukan.
KATA={
'sambung1':'كَتَبَ بَعَثَ جَعَلَ خَلَقَ جَمَعَ وَجَدَ=003_037_015',
'sambung2':'دَخَلَ ذَهَبَ شَكَرَ صَبَرَ فَرَضَ عَزَمَ',
'sambung3':'بَسَطَ نَظَرَ رَفَعَ بَلَغَ كَفَرَ وَعَدَ',
'sambung4':'اَمَرَ نَزَلَ هَلَكَ مَعَكَ وَلَدَ سَبَقَ',
'harakat1':'مَلِكِ بَخِلَ كُتِبَ حُشِرَ كَبُرَ=006_035_003',
'harakat2':'اَذِنَ خَشِيَ رَضِيَ شَرِبَ رُسُلُ',
'harakat3':'خُلِقَ سَمِعَ عَمِلَ قُضِيَ ظُلِمَ',
'harakat4':'وَهُوَ لَهُمُ نُفِخَ يَلِجُ مَعَهُ',
'mad_a':'قَالَ كَانَ ذَاتَ صِرَاطَ عَذَابَ عِبَادُ=076_006_004 اَرَادَ=002_026_025',
'mad_i':'فِيْهِ قِيْلَ سَبِيْلِ حَدِيْثُ يُرِيْدُ شَدِيْدُ=002_165_030 نُرِيْدُ=005_113_002',
'mad_u':'اَعُوْذُ يَكُوْنُ يَقُوْلُ رَسُوْلُ صُدُوْرِ ثَمُوْدُ',
'berdiri':'مٰلِكِ كِتٰبِ هٰذَا لَهٗ رَبَّهٗ=040_026_007 بِهٖ مَالُهٗ',
'tanwin':'اَحَدٌ لَهَبٍ نَارًا جُوْعٍ خَيْرٌ كُتُبٌ عَلَقٍ خَيْرًا=002_158_020',
'sukun':'نَعْبُدُ يَعْلَمُ عِلْمَ اَهْلِ نَصْرُ مُلْكُ تَسْمَعُ اَخْرَجَ=007_027_007',
'tasydid':'رَبِّ كُلُّ عَلَّمَ كَذَّبَ رَبُّكَ يُكَذِّبُ=055_043_004',
'qamariyah':'الْفَلَقِ الْكَوْثَرَ الْقَدْرِ الْفِيْلِ الْبَيْتِ الْجِبَالُ الْيَتِيْمَ الْخَيْرِ الْمَاعُوْنَ الْعُقَدِ',
'syamsiyah':'النَّاسِ الشَّمْسُ الدِّيْنِ الصَّمَدُ النَّارَ الرَّحِيْمِ الصُّدُوْرِ التَّكَاثُرُ الطَّارِقُ السَّمَاۤءِ',
'qalqalah':'يَلِدْ لَقَدْ صَدْرَكَ قَبْلِ سَبْعَ يَجْعَلُ مَطْلَعِ يَطْمَعُ',
'ghunnah':'اِنَّ ثُمَّ جَهَنَّمَ عَمَّ اِنَّكَ=002_032_009 اِنَّمَا=002_011_009 مِمَّا=002_036_005',
'izhar':'الْاَنْهٰرُ عَنْهُمْ عَنْهَا=002_036_003 وَانْحَرْ',
'ikhfa':'الْاِنْسَانَ عِنْدَ كُنْتُمْ=002_023_002 اَنْزَلْنٰهُ يَنْظُرُ مِنْكُمْ=002_065_005',
'iqlab':'لَيُنْۢبَذَنَّ ذَنْۢبٍ انْۢبَعَثَ اَنْۢبَتَكُمْ',
}
AYAT={ # contoh tiap hukum: ayat pendek juz 30
'qalqalah':['112:1','113:1','113:2','112:3'],'ghunnah':['108:1','114:6','101:8'],
'izhar':['101:11','111:2','108:2'],'bighunnah':['111:5','111:1','104:9'],'bilaghunnah':['101:7','112:4','104:1'],
'iqlab':['104:4','81:9','80:16','92:8'],'ikhfa':['113:2','103:2','111:3','107:5'],
'mim':['105:4','81:22','104:8','83:4','107:5','106:4'],
'qamariyah':['113:1','105:1','101:2'],'syamsiyah':['114:1','112:2','102:1'],
'waqaf':['111:1','113:3','105:4','97:3']}
CARI=['114:1','114:2','114:3','114:4','114:6','113:1','113:2','113:3','113:4','113:5','112:3','112:4','111:1','111:2','111:3','111:5','109:3','108:1','108:2','108:3','107:1','107:2','107:4','107:5','105:3','105:4','105:5','104:1','104:4','104:8','104:9','103:2','102:1','102:8','101:5','101:7','101:11','100:6','100:11','99:3','99:7','99:8','97:1','96:2','95:4','94:3','92:8','91:12','90:2','86:7','81:9','81:22','80:16','83:4','84:24','79:14','88:22']
os.makedirs(OUT,exist_ok=True)
def mp3(src,dst):
  # Buang hening panjang di ujung (beri jarak supaya desis f, h, s tidak terpotong), samakan keras suara, mono 48 kbps
  x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',src,'-ac','1','-ar','32000','-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
  e=np.sqrt(np.convolve(x*x,np.ones(640)/640,'same'));i=np.where(e>e.max()*.012)[0]
  x=x[max(0,i[0]-3200):i[-1]+3800];e=e[max(0,i[0]-3200):i[-1]+3800]
  x=x*min(.16/np.sqrt((x[e>e.max()*.2]**2).mean()),.92/abs(x).max())
  n=320;x=x.copy();x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n);x=np.concatenate([np.zeros(1600,np.float32),x])
  subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','32000','-ac','1','-i','-','-b:a','48k',dst],input=x.astype(np.float32).tobytes(),check=True)
z=zipfile.ZipFile(ZIP);TK={}
import concurrent.futures as cf
job=[]
for h,l in KATA.items():
  TK[h]=[]
  for x in l.split():
    w,_,b=x.partition('=');c=IDX[N(w)]
    pilih=next((q for q in c if q[4]==b),None) if b else max(c,key=lambda q:(q[0]==1,q[0]))
    if b and not pilih: raise SystemExit('tak cocok '+x)
    if b: b=pilih[4]
    else: b=pilih[4]
    ref=max(c,key=lambda q:(q[0]>=78,q[0]==1,q[0]))
    r=[[q[0],q[1],q[2]] for q in rules(pilih[3]) if q[0]!='izhar_syafawi']
    if h!='qalqalah': r=[q for q in r if q[0]!='qalqalah' or q[2]<len(pilih[3])]
    TK[h].append([pilih[3],'k'+b.replace('_',''),f'{ref[0]}:{ref[1]}',r])
    src=f'/tmp/k_{b}.mp3';open(src,'wb').write(z.read(f'qh-quran-word-audio-files/{b}.mp3'));job.append((src,f'{OUT}/k{b.replace("_","")}.mp3'))
for i,p in json.load(open(PH)): job.append((os.path.join(FH,p),f'{OUT}/h{i:02d}.mp3'))
with cf.ThreadPoolExecutor(4) as ex: list(ex.map(lambda j:mp3(*j),job))
TA={}
for k in sorted({x for l in AYAT.values() for x in l}|set(CARI)):
  s,a=map(int,k.split(':'));t=re.sub(' ?[ࣖ۩]| $','',K[s,a]).strip()
  R=[[r,x,y,int(st)] for r,x,y,st in rules(t)]
  TA[k]=[t,R];q=f'{s:03d}{a:03d}.mp3'
  open(f'{OUT}/a{q}','wb').write(open(f'{JUZ}/{q}','rb').read())
J=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
open(os.path.join(SITUS,'data.js'),'w').write('// Dibuat oleh _alat/buat_data.py. Jangan disunting langsung.\n// Teks Arab: Kementerian Agama RI. KATA: [teks, suara, ayat, hukum]. AYAT: [teks, [[hukum, awal, akhir, berhenti]]].\n'
 +'const KATA={\n'+',\n'.join(f'{h}:{J(l)}' for h,l in TK.items())+'};\nconst AYAT={\n'+',\n'.join(f'"{k}":{J(v)}' for k,v in TA.items())+'};\n'
 +'const CONTOH='+J(AYAT)+';\nconst CARI='+J(CARI)+';\n')
for h in AYAT:
  for k in AYAT[h]:
    n={'mim':['ikhfa_syafawi','mimi','izhar_syafawi']}.get(h,[h])
    if h!='waqaf' and not any(r[0] in n for r in TA[k][1]): print('CONTOH TANPA HUKUM',h,k,TA[k])
for k,(t,R) in TA.items():
  q=[(r[0][:4],t[r[1]:r[2]]) for r in R if r[0] in('qamariyah','syamsiyah')]
  if q: print(k,q)
print(len(TK),sum(map(len,TK.values())),len(TA),len(os.listdir(OUT)))
