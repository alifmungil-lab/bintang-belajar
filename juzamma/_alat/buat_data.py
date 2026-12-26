"""Membuat data.js dari paket npm quran-pack (teks Kemenag). Pakai: python3 buat_data.py <folder source quran-pack> <data.js>"""
import json, re, sys, math
src, out = sys.argv[1:3]
# Salah ketik pada teks Latin sumber, dibetulkan sesuai teks Arabnya.
LATIN = {
 (80,13):('mukarrmah','mukarramah'), (81,5):('wuḥūsy ','wuḥūsyu '), (84,3):('iẓal','iżal'),
 (85,15):('majīd(i)','majīd(u)'), (88,3):("'Amilatun","'Āmilatun"), (88,11):('tasama','tasma'),
 (88,22):('bimusaiṭir','bimuṣaiṭir'), (89,29):('Fadkhuli ','Fadkhulī '), (106,2):('´lāfihim','Īlāfihim')}
ARTI = {101:'Hari Kiamat', 111:'Gejolak Api'}
def besar(s): return s[0] + re.sub(r'\b(Yang|Di|Pada|Dengan|Dalam|Dan)\b', lambda m: m[0].lower(), s[1:]).replace('kafir', 'Kafir')
def bagi(p):
    """Potong surat menjadi bagian 2 sampai 5 ayat dengan panjang yang seimbang."""
    n, tot = len(p), sum(p)
    k = 1 if (n <= 5 and tot <= 330) else max(math.ceil(n / 5), math.ceil(tot / 300))
    k = max(1, min(k, n // 2))
    best = [[(0, [0])]] ; INF = 1e18
    f = [[INF] * (n + 1) for _ in range(k + 1)]; g = [[0] * (n + 1) for _ in range(k + 1)]; f[0][0] = 0
    for i in range(1, k + 1):
        for j in range(1, n + 1):
            for a in range(max(0, j - 5), j - (1 if n > 3 else 0)):
                c = f[i-1][a] + (sum(p[a:j]) - tot / k) ** 2
                if c < f[i][j]: f[i][j], g[i][j] = c, a
    if f[k][n] >= INF: raise SystemExit('tidak bisa dibagi')
    r, j = [], n
    for i in range(k, 0, -1): r.append([g[i][j] + 1, j]); j = g[i][j]
    return r[::-1]
S = []
for s in range(114, 77, -1):
    d = json.load(open(f'{src}/{s}.json')); ay = []
    for i in range(1, d['number_of_verse'] + 1):
        i = str(i); lat = d['latins'][i]
        if (s, int(i)) in LATIN:
            a, b = LATIN[(s, int(i))]; assert a in lat, (s, i); lat = lat.replace(a, b)
        art = re.sub(r'\d{3}\)', '', d['translations']['id'][i])
        ay.append([re.sub(r'\s+', ' ', d['arabics'][i]).strip(), lat, art.strip()])
    S.append({'n': s, 'nama': d['name_id'], 'arab': d['name'], 'arti': ARTI.get(s, besar(d['name_trans_id'])),
              'turun': d['category'], 'bag': bagi([len(a[0]) for a in ay]), 'ayat': ay})
b = json.load(open(f'{src}/1.json'))
BAS = [b['arabics']['1'], b['latins']['1'], b['translations']['id']['1']]
open(out, 'w').write('// Dibuat oleh _alat/buat_data.py. Jangan disunting langsung.\n// Teks Arab, Latin, dan terjemahan: Kementerian Agama RI (quran.kemenag.go.id).\nconst BASMALAH=' + json.dumps(BAS, ensure_ascii=False) + ';\nconst SURAT=[\n' + ',\n'.join(json.dumps(x, ensure_ascii=False, separators=(',', ':')) for x in S) + '\n];\n')
for x in S: print(x['n'], x['nama'], x['arti'], x['bag'])
