"""Mencocokkan teks Arab di data.js (termasuk harakat) dengan kitab sumbernya, dan bacaan latin dengan teks Arabnya.
Pakai: python3 cek_teks.py [folder_unduhan]
Sumber: github.com/fawazahmed0/hadith-api (hadis) dan github.com/fawazahmed0/quran-api (Al-Qur'an)."""
import difflib,json,os,re,subprocess,sys,tempfile,unicodedata,urllib.request
sini=os.path.dirname(os.path.abspath(__file__));simpan=sys.argv[1] if len(sys.argv)>1 and sys.argv[1]!='-v' else os.path.join(tempfile.gettempdir(),'cek-doa')
os.makedirs(simpan,exist_ok=True)
def ambil(url):
    f=os.path.join(simpan,url.rsplit('/',1)[1])
    if not os.path.exists(f):urllib.request.urlretrieve(url,f)
    return json.load(open(f,encoding='utf-8'))
data=json.loads(subprocess.check_output(['node','-e','console.log(JSON.stringify(require(process.argv[1]).HAFALAN))',os.path.join(sini,'..','data.js')]))
H={};Q=None
def sumber(k):
    global Q
    if k[0]=='quran':
        if Q is None:Q={(v['chapter'],v['verse']):v['text'] for v in ambil('https://raw.githubusercontent.com/fawazahmed0/quran-api/1/editions/ara-quransimple.json')['quran']}
        return ' '.join(Q[k[1],a] for a in range(k[2],k[3]+1))
    if k[0] not in H:H[k[0]]={h['hadithnumber']:h['text'] for h in ambil(f'https://raw.githubusercontent.com/fawazahmed0/hadith-api/1/editions/ara-{k[0]}.json')['hadiths']}
    return H[k[0]][k[1]]
def rapi(s,harakat=True):
    s=unicodedata.normalize('NFC',s)
    s=s.replace('\u0670','').replace('ٱ','ا').replace('\u0640','')
    s=re.sub('[^\u0621-\u0652 ]','',s)
    # beda cara menulis lam-alif: harakat lam ada yang ditulis setelah alif
    s=re.sub('ل([اأإآ])([\u064b\u064c\u064e\u064f\u0651]+)',lambda m:'ل'+m[2]+m[1] if m[1]=='ا' else m[0],s)
    s=re.sub('ل([أإآ])','ل\u0652\\1',s)
    if not harakat:s=re.sub('[\u064b-\u0652]','',s)
    return re.sub(' +',' ',s).strip()
# kerangka konsonan latin
AR=dict(zip('بتثجحخدذرزسشصضطظعغفقكلمنهةوي','b t ṡ j ḥ kh d ż r z s sy ṣ ḍ ṭ ẓ ‘ gh f q k l m n h h w y'.split()))
def kerangka_ar(s):
    s=unicodedata.normalize('NFC',s)
    s=re.sub('(?<!ل)ل(?=[^\u064b-\u0652ل ][\u064b-\u0650]*\u0651)','',s) # lam alif-lam syamsiyah lebur
    s=re.sub('[\u064b-\u064d]','ن',s)
    return re.sub(r'(.)\1+',r'\1',''.join(AR.get(c,'') for c in s if c not in 'وي'))
def kerangka_la(s):
    s=s.lower().replace('-','').replace(' ','')
    return re.sub(r'(.)\1+',r'\1',re.sub("[aiuāīūwy’.,]",'',s.replace('sy','§'))).replace('§','sy')
# Beda yang sudah diperiksa dengan tangan
TAHU={'hujan':'berkas sumber tidak memuat "Allahumma", tetapi terjemah resminya (ind-bukhari no. 1032) memuatnya',
      'saudara':'berkas sumber tidak menulis harakat pada "la" dan "li-akhihi"; hurufnya sama'}
gagal=0
for h in data:
    asli=sumber(h['k']);bag=[p[0] for p in h['p']]
    cek=bag if h.get('pisah') else [' '.join(bag)]
    for t in cek:
        ada=rapi(t) in rapi(asli)
        if not ada and h['id'] in TAHU:print('dicek tangan:',h['id'],'-',TAHU[h['id']])
        elif not ada:
            gagal+=1;huruf=rapi(t,0) in rapi(asli,0)
            print('BEDA' if not huruf else 'HARAKAT BEDA',h['id'],h['s'],'\n  kita  :',rapi(t),'\n  sumber:',rapi(asli)[-420:])
    a=kerangka_ar(' '.join(bag));l=kerangka_la(''.join(p[1] for p in h['p']))
    m=difflib.SequenceMatcher(None,a,l)
    beda=[(a[i:j],l[x:y]) for o,i,j,x,y in m.get_opcodes() if o!='equal']
    if beda and '-v' in sys.argv:print('latin?',h['id'],beda)
print(len(data),'hafalan diperiksa,',gagal,'perlu dilihat')
