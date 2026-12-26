# Menandai hukum tajwid pada teks mushaf Kemenag. Hasilnya dibandingkan dengan cpfair/quran-tajweed.
import re
MK='\u064b-\u0657\u0670\u06d6-\u06ed\u08d6\u0640'
HAR='َُِٰٖٗ'
def letters(t):
  # list of (base,marks,start,end)
  out=[]
  for i,c in enumerate(t):
    if re.match('[\u0621-\u063a\u0641-\u064a]',c): out.append([c,'',i,i+1])
    elif c==' ' : out.append([' ','',i,i+1])
    elif out and re.match('['+MK+']',c):
      # tanda waqaf setelah spasi menempel ke huruf sebelumnya
      j=len(out)-1
      while j>0 and out[j][0]==' ': j-=1
      out[j][1]+=c
      if j==len(out)-1: out[j][2+1]=i+1
  return [o for o in out]
# alif dan lam ini bagian dari kata itu sendiri (alf, alhakum, alqat), bukan kata sandang
BUKAN_ALIF_LAM=('الف ','الهى','القت','القي','القى')
def rules(t):
  L=[l for l in letters(t)]; I=[k for k,l in enumerate(L) if l[0]!=' ']; R=[]
  sp=lambda a,b: any(L[k][0]==' ' for k in range(a,b))
  for n,k in enumerate(I):
    b,m,s,e=L[k]; last=n==len(I)-1
    nx=I[n+1] if n+1<len(I) else None
    tan=re.search('[ًٌٍ]',m); nun=b=='ن' and 'ْ' in m
    if tan and nx is not None and L[nx][0] in 'اى' and not re.search('[َُِْٕٓٔ]',L[nx][1]) and not sp(k,nx): 
      nx=I[n+2] if n+2<len(I) else None
    if (tan or nun) and nx is not None:
      c,cm=L[nx][0],L[nx][1]; w=sp(k,nx); stop=any(x in m for x in 'ۗۘۚۙۖ')
      wasl=c=='ا' and not re.search('[َُِْٰٕٓٔ]',cm)
      r=None
      if wasl: r=None
      elif c in 'ءأإاحخعغهؤئ': r='izhar'
      elif c in 'ينمو': r='bighunnah' if w else None
      elif c in 'لر': r='bilaghunnah'
      elif c=='ب': r='iqlab'
      elif c in 'تثجدذزسشصضطظفقك': r='ikhfa'
      if r: R.append((r,s,L[nx][3],stop))
    if b=='م' and 'ْ' in m and nx is not None:
      c=L[nx][0]; r={'ب':'ikhfa_syafawi','م':'mimi'}.get(c,'izhar_syafawi'); R.append((r,s,L[nx][3],any(x in m for x in 'ۗۘۚۙۖ')))
    if b in 'من' and 'ّ' in m:
      p=L[I[n-1]] if n else None
      merged = p and n and sp(I[n-1],k) and (re.search('[ًٌٍ]',p[1]) or (p[0] in 'نم' and 'ْ' in p[1]) or (p[0] in 'اى' and n>1 and re.search('[ًٌٍ]',L[I[n-2]][1])))
      if not merged: R.append(('ghunnah',s,e,False))
    if b in 'بجدطق':
      lebur = nx is not None and 'ّ' in L[nx][1]   # misalnya dal mati yang lebur ke ta
      if (last or 'ْ' in m) and not lebur: R.append(('qalqalah',s,e,False))
    if b=='ا' and n+1<len(I) and L[nx][0]=='ل' and not sp(k,I[n+1]) and (k==0 or L[k-1][0]==' ' or n and L[I[n-1]][0] in 'وفبك' and (I[n-1]==0 or L[I[n-1]-1][0]==' ')):
      lm=L[I[n+1]]; nn=L[I[n+2]] if n+2<len(I) else None
      kata=''.join(l[0] for l in L[k:k+4])
      if nn and nn[0]!='ل' and not re.search('[ِ]',m) and not kata.startswith(BUKAN_ALIF_LAM):
        if 'ْ' in lm[1]: R.append(('qamariyah',s,nn[3],False))
        elif 'ّ' in nn[1] and not re.search('[َُِّ]',lm[1]) : R.append(('syamsiyah',s,nn[3],False))
  return R
