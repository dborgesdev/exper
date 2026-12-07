from pathlib import Path
import shutil,re
root=Path.cwd(); source=Path(__file__).resolve().parent
p=root/'src/components/Configurations.tsx'; css=root/'src/experience.css'
s=p.read_text(encoding='utf-8'); c=css.read_text(encoding='utf-8')
replacement='''function TechnologyVisual({ name }: { name: Configuration }) {
  return <div className="technology-visual technology-art">
    <img src={`/images/tecnologia-${name.toLowerCase()}.webp`} alt="" width={760} height={520} loading="lazy" decoding="async" />
  </div>
}

'''
s,n=re.subn(r'function TechnologyVisual\(.*?(?=function FeatureValue\()',replacement,s,flags=re.S)
if n!=1: raise SystemExit('Componente divergente: nenhuma alteração aplicada.')
marker='/* Exper technology artwork */'
c=c.split(marker)[0].rstrip()+ '\n\n'+marker+'''
.lineup .model-stage:has(.technology-art)::before,
.lineup .model-stage:has(.technology-art)::after { content: none; }
.lineup .technology-art { position: relative; inset: auto; width: 100%; height: 100%; display: grid; place-items: center; background: none; overflow: visible; }
.lineup .technology-art img { display: block; width: 100%; height: 100%; object-fit: contain; object-position: center bottom; filter: none; }
'''
for asset in (source/'public/images').glob('*.webp'):
 dest=root/'public/images'/asset.name
 dest.parent.mkdir(parents=True,exist_ok=True)
 if asset.resolve() != dest.resolve():
  shutil.copy2(asset,dest)
p.write_text(s,encoding='utf-8'); css.write_text(c,encoding='utf-8'); print('Linha Exper atualizada.')
