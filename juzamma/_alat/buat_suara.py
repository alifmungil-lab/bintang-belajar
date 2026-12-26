"""Memotong hening di awal dan akhir rekaman per ayat, lalu menyimpan mp3 mono 48 kbps dan daftar lamanya.
Pakai: python3 buat_suara.py <folder mp3 asli SSSAAA.mp3> <folder audio> <durasi.js>"""
import subprocess, glob, os, sys, json
import numpy as np
from concurrent.futures import ThreadPoolExecutor
src, out, js = sys.argv[1:4]
def proses(p):
    k = os.path.basename(p)[:6]
    x = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','16000','-f','s16le','-'], capture_output=True).stdout, dtype=np.int16)
    w = 320; y = x[:len(x)//w*w].astype(float).reshape(-1, w); e = 20*np.log10(np.sqrt((y**2).mean(1)) + 1)
    on = np.where(e > np.percentile(e, 95) - 40)[0]
    on = [i for i in on if ((on >= i-5) & (on <= i+5)).sum() >= 5]
    a = max(0, on[0]*.02 - .2); b = min(len(x)/16000, on[-1]*.02 + .45); d = b - a
    subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{a:.3f}','-t',f'{d:.3f}','-i',p,'-map','0:a','-map_metadata','-1','-ac','1','-ar','22050',
        '-af',f'afade=t=in:d=0.04,afade=t=out:st={d-.15:.3f}:d=0.15','-b:a','48k',f'{out}/{k}.mp3'], check=True)
    return k, round(d, 1)
with ThreadPoolExecutor(4) as t: D = dict(t.map(proses, sorted(glob.glob(src + '/*.mp3'))))
R = {}
for k, d in D.items(): R.setdefault(int(k[:3]), []).append(d)
open(js, 'w').write('// Dibuat oleh _alat/buat_suara.py: lama tiap rekaman dalam detik.\nconst LAMA=' + json.dumps(R, separators=(',', ':')) + ';\n')
print(len(D), sum(D.values())/60, 'menit')
