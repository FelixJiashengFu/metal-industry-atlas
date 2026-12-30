"""Compile UTF-8 TSV and original guides to a browser data file. Python 3.10+."""
from pathlib import Path
import argparse, base64, csv, io, json, re, zipfile
from collections import Counter, defaultdict
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / 'docs'
REPO = 'https://github.com/FelixJiashengFu/metal-industry-atlas'
SITE = 'https://felixjiashengfu.github.io/metal-industry-atlas/'
ASOF = '2026-12-29'
GENERATED = '<!-- ATLAS-AUTO-LINKS -->'
LABELS = dict(r='产品路线',m='材料库',p='工艺库',q='检验方法',d='缺陷排查',n='材料数值',s='标准索引',b='参考来源',g='工程手册')
SCHEMA = {
    'r':('routes-*', 'id group name en materials path choice control risk tests deliver refs'),
    'm':('materials-*','id group name en grades stock mechanism use risk check refs'),
    'p':('process-*','id group name en principle fit variables risk check refs'),
    'q':('testing-*','id group name en principle setup blind record refs'),
    'd':('defects-*','id group name en symptom causes split action tests applies refs'),
    'n':('properties','id material group name value unit condition note refs'),
    's':('standards','id region group code name since use caution url'),
    'b':('sources','id org title kind note url'),
}
FIELDS = dict(grades='牌号举例',stock='产品形态与状态',mechanism='组织与性能',use='适用范围',risk='风险与边界',
    check='验证要点',principle='工作原理',fit='何时选用',variables='设备与工艺变量',setup='取样与实施',
    blind='检测盲区',record='报告要素',choice='选材与路线取舍',control='关键控制点',deliver='交付证据',
    symptom='现场特征',causes='候选原因',split='如何区分',action='处置与复验',caution='容易误用的地方',
    applies='相关产品与工序',materials='候选材料',path='典型工序',tests='检验线索',material='对应材料',refs='资料与标准',since='实施日期或版本提示',
    org='机构',kind='来源类型',region='体系',condition='条件与出处',note='阅读提示')

def number(r):
    match = re.fullmatch('[A-Z]([0-9]+)',r['id'])
    return int(match[1]) if match else 9999

def load():
    entries = {}
    for typ, (stem, fmt) in SCHEMA.items():
        table = []
        for p in sorted((ROOT/'data').glob(stem+'.tsv')):
            with p.open(encoding='utf-8-sig', newline='') as f:
                reader = csv.DictReader(f,delimiter='\t',quoting=csv.QUOTE_NONE)
                if reader.fieldnames != fmt.split():
                    raise ValueError(f"{p.name}: expected {fmt}")
                for i, r in enumerate(reader, 2):
                    if None in r or any(not x or x.strip()!=x or '\ufffd' in x for x in r.values()):
                        raise ValueError(f"{p.name} line {i}: missing, extra or untrimmed field")
                    r['type']=typ
                    if typ=='b':
                        r['group']=r['kind']
                        r['name']=r['title']
                    if 'url' in r:
                        u=urlparse(r['url'])
                        if u.scheme!='https' or not u.netloc or u.username or ' ' in r['url']:
                            raise ValueError(f"{r['id']} invalid URL")
                    table.append(r)
        entries[typ]=sorted(table,key=number) if typ not in 'sb' else table
    entries['g']=[]
    for f in sorted((ROOT/'guide').glob('*.md')):
        if f.name=='README.md': continue
        doc=f.read_text(encoding='utf-8').partition(GENERATED)[0].strip()
        title,desc,body=doc.split('\n\n',2)
        code,group,name,en=title.removeprefix('# ').split(' | ')
        entries['g'].append(dict(type='g',id=code,group=group,name=name,en=en,
            intro=desc,body=body,file=f.name,refs=' '.join(dict.fromkeys(re.findall(r'\[\[([A-Z][A-Z0-9]+)\]\]',body)))))
    return entries

def validate(entries):
    rows=[r for L in entries.values() for r in L]
    keys=Counter(r['id'] for r in rows)
    dup=[k for k,count in keys.items() if count!=1]
    if dup: raise ValueError(f'Non-unique IDs {dup}')
    index={r['id']:r for r in rows}
    links=0
    errors=[]
    for r in rows:
        code=r['id']
        if not re.fullmatch(r'[A-Z][A-Z0-9]+',code): errors.append(f'Bad id {code}')
        if r['type'] in 'rmpqdn' and not re.fullmatch(r['type'].upper()+r'\d{2,}',code):
            errors.append(f'Bad prefix {code}')
        for field, ok in [('refs','bs' if r['type']!='g' else 'rmpqdnsb'),('materials','m'),('path','p'),('tests','q'),('material','m'),('applies','rmp')]:
            ids=r.get(field,'').split()
            if field!='path' and len(set(ids))!=len(ids):
                errors.append(f'{code} duplicate {field} {ids}')
            for item in ids:
                if item not in index or index[item]['type'] not in ok:
                    errors.append(f'{code} {field} -> {item}')
                links+=1
        if r['type']=='r' and len(r['path'].split())<2:
            errors.append(f'{code} route too short')
        if r['type']=='g' and not r['refs']:
            errors.append(f'{code} guide lacks references')
    for typ, width in [('r',3),('m',2),('p',3),('d',2),('q',2),('n',3),('g',2)]:
        prefix='H' if typ=='g' else typ.upper()
        expected={prefix+str(i).zfill(width) for i in range(1,len(entries[typ])+1)}
        missing=expected-{r['id'] for r in entries[typ]}
        if missing:errors.append(f'Check numbering: {sorted(missing)}')
    for typ,field in [('p','path'),('m','materials'),('q','tests')]:
        used={x for r in entries['r'] for x in r[field].split()}
        missing={r['id'] for r in entries[typ]}-used
        if missing: errors.append(f'Orphan {field} records: {sorted(missing)}')
    for g in entries['g']:
        for block in g['body'].split('\n\n'):
            if block.startswith('|') and len({line.count('|') for line in block.splitlines()})!=1:
                errors.append(g['id']+' unbalanced table')
    if errors: raise ValueError('\n'.join(errors))
    print(' | '.join(f"{k} {len(v)}" for k,v in entries.items()), f"| {len(rows)} records, {links} links")
    return index

def mdlink(r):
    name=r.get('code',r['name'])
    if r['type']=='b': name=r['org']+' · '+r['title']
    return f"[{r['id']} {name}]({r.get('url') or SITE+'#'+r['id']})"

def handbooks(entries, index):
    folder=ROOT/'handbook'
    content={}
    def refs(ids,sep=' · '):
        return sep.join(mdlink(index[x]) for x in ids.split())
    header=['# 中文分册索引', '', f'[交互查询]({SITE}) · [返回仓库](../README.md) · 核对基准 {ASOF}', '',
        '按主题阅读。每条卡片的编号都能在网站中检索。工艺顺序以特定示例为基础，候选牌号、检验与规范须按工况和订单确认。']
    for typ,rows in entries.items():
        if not rows: continue
        header.extend(['',f'## {LABELS[typ]} · {len(rows)}',''])
        if typ=='g':
            header.extend(f"- [{r['name']}](../guide/{r['file']})" for r in rows)
            continue
        groups=defaultdict(list)
        for r in rows:
            groups[r['group'] if typ not in 'sb' else LABELS[typ]].append(r)
        for no,(g,items) in enumerate(groups.items(),1):
            fn=f'{typ}-{no:02d}.md'
            header.append(f"- [{g}](./{fn}) · {len(items)}")
            lines=[f'# {g}','','[返回分册目录](README.md) · [网站查询]('+SITE+'#'+typ+')','']
            if typ=='r':
                lines+=['各页选取一条代表路径。候选材料可对应不同支路，检验清单用于技术评审，采用范围取决于适用规范。','']
            if typ=='b':
                lines+=['外链为出版社、机构和厂商的目录或资料入口。部分需订阅、机构访问或在浏览器中打开。手册目录仅作进一步阅读导航。','']
            if typ=='s':
                lines+=['中国标准实施日期依官方目录。国际及海外记录为所列版次的检索入口，未逐条确认最新修订或工程采用版。','']
            for r in items:
                prefix=(r['code']+' · ' if typ=='s' else '')
                lines+=[f"## {r['id']}　{prefix}{r['name']}",'']
                if 'en' in r: lines+=[r['en'],'']
                if typ=='n': lines+=[f"**{r['value']} {r['unit']}**",'']
                for field in r:
                    if field not in FIELDS or field=='refs': continue
                    val=r[field]
                    if field in ['materials','tests','material','path','applies']:
                        val=refs(val,' → ' if field=='path' else ' · ')
                    lines+=[f"**{FIELDS[field]}**　{val}",'']
                if typ=='m':
                    for n in entries['n']:
                        if n['material']==r['id']:
                            lines+=[f"- {n['name']} · **{n['value']} {n['unit']}**　{n['condition']}。{n['note']}（{refs(n['refs'])}）"]
                    if lines[-1]: lines.append('')
                if r.get('refs'): lines+=['**延伸查阅**　'+refs(r['refs']),'']
                if r.get('url'):lines+=[f"[查阅原始目录或资料]({r['url']})",'']
                lines+=[f"[在网页查看关联条目]({SITE}#{r['id']})",'','---','']
            content[folder/fn]='\n'.join(lines).rstrip()+'\n'
    content[folder/'README.md']='\n'.join(header)+'\n'
    nav=['# 工程手册与产业专题','',f'[网页目录]({SITE}#g) · [数据分册](../handbook/README.md) · [采购与质量表单](../templates/README.md)','']
    for r in entries['g']:
        f=ROOT/'guide'/r['file']
        plain=f.read_text(encoding='utf8').partition(GENERATED)[0].strip()
        targets=[]
        for id_ in r['refs'].split():
            x=index[id_]
            dest=x.get('url',SITE+'#'+id_)
            targets.append(f"- [{id_} · {x['name']}]({dest})")
        content[f]=plain+'\n\n'+GENERATED+'\n\n## 关联条目与出处\n\n'+'\n'.join(targets)+'\n'
        nav.extend([f"### [{r['id']} · {r['name']}]({r['file']})",'',r['intro'],''])
    content[ROOT/'guide'/'README.md']='\n'.join(nav).rstrip()+'\n'
    return content

def load_templates():
    return {
        p.name: p.read_text(encoding='utf-8')
        for p in sorted((ROOT/'templates').glob('*'), key=lambda p: p.name)
        if p.is_file() and p.name != 'README.md'
    }

def compile_site(entries):
    data=dict(date=ASOF, labels=LABELS, fields=FIELDS, site=SITE, repo=REPO, tables=entries, templates=load_templates())
    return 'window.ATLAS='+json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')+';\n'

def standalone():
    page=(DOCS/'index.html').read_text(encoding='utf8')
    css=(DOCS/'site.css').read_text(encoding='utf8')
    page=page.replace('<link rel="stylesheet" href="site.css">','<style>'+css+'</style>')
    images={p.stem:'data:image/webp;base64,'+base64.b64encode(p.read_bytes()).decode() for p in sorted((DOCS/'assets').glob('*.webp'), key=lambda p: p.name)}
    page=page.replace('href="assets/mark.svg"','href="data:image/svg+xml;base64,'+base64.b64encode((DOCS/'assets'/'mark.svg').read_bytes()).decode()+'"')
    page=page.replace('</head>','<script>window.MODELS='+json.dumps(images)+';</script></head>')
    for name in ['data.js','app.js','tools.js','workbench.js']:
        src=(DOCS/name).read_text(encoding='utf8').replace('</script','<\\/script')
        page=page.replace(f'<script defer src="{name}"></script>','')
        page=page.replace('</body>', '<script>'+src+'</script></body>')
    return page.encode('utf8')

def zip_offline(page):
    buf=io.BytesIO()
    with zipfile.ZipFile(buf,mode='w') as z:
        for name,data in [('Metal-Atlas.html',page)]+[
            ('templates/'+p.name,p.read_bytes()) for p in sorted((ROOT/'templates').glob('*'), key=lambda p: p.name) if p.is_file()]:
            info=zipfile.ZipInfo(name,(2026,12,29,0,0,0))
            info.create_system=3
            z.writestr(info,data,compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)
    return buf.getvalue()

def main():
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--check',action='store_true')
    cli.add_argument('--offline',type=Path)
    args=cli.parse_args()
    entries=load()
    index=validate(entries)
    artifacts={DOCS/'data.js':compile_site(entries), **handbooks(entries,index)}
    if args.check:
        drift=[str(p.relative_to(ROOT)) for p,t in artifacts.items() if not p.exists() or p.read_text(encoding='utf8')!=t]
        if drift:raise SystemExit(f'Rebuild stale files: {drift}')
    else:
        for p,t in artifacts.items():
            p.parent.mkdir(parents=True,exist_ok=True)
            p.write_text(t,encoding='utf8',newline='\n')
    page=standalone()
    offline_zip=DOCS/'Metal-Atlas-offline.zip'
    expected=zip_offline(page)
    if args.check:
        with zipfile.ZipFile(offline_zip) as actual,zipfile.ZipFile(io.BytesIO(expected)) as desired:
            if actual.namelist()!=desired.namelist() or any(actual.read(k)!=desired.read(k) for k in desired.namelist()):
                raise SystemExit('Rebuild stale offline download')
    else:
        offline_zip.write_bytes(expected)
    if args.offline:
        args.offline.parent.mkdir(parents=True,exist_ok=True)
        args.offline.write_bytes(page)
if __name__=='__main__':main()
