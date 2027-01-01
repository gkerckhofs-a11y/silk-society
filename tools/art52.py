"""Package original WebP illustrations for each saga, preserving the frozen pilot."""
from build import ROOT
import re, shutil

SOURCE52=ROOT/'android/web/milady52'
SOURCE53=ROOT/'android/web/milady53'
SOURCE54=ROOT/'android/web/sorel54'
SOURCE55=ROOT/'android/web/noor55'
SOURCE57=ROOT/'android/web/dantes57'
SOURCE60=ROOT/'android/web/arthur60'
SOURCE59=ROOT/'android/web/eleanor59'
SOURCE58=ROOT/'android/web/merteuil58'
SOURCE56=ROOT/'android/web/nemo56'
ART52={f'assets/W{i:02}.webp' for i in range(18)}|{
    f'assets/W{s}.webp' for s in ('14b','athos','calais','channel','15soir','16soir','passion','amour','tendre','lys')
}

def chapter_art(folder,prefix):
    return {'assets/'+p.name for p in folder.glob(prefix+'*.webp') if re.fullmatch(prefix+r'[a-zA-Z0-9_-]+[.]webp',p.name)}

def required(prefix,extras):
    return {f'assets/{prefix}{i:02}.webp' for i in range(18)}|{
        f'assets/{prefix}{suffix}.webp' for suffix in ('15soir','16soir','amour','passion','tendre',*extras)
    }

ART53=chapter_art(SOURCE53,'U')
ART54=chapter_art(SOURCE54,'I')
ART55=chapter_art(SOURCE55,'Q')
ART56=chapter_art(SOURCE56,'Z')
ART57=chapter_art(SOURCE57,'7')
ART58=chapter_art(SOURCE58,'8')
ART59=chapter_art(SOURCE59,'9')
ART60=chapter_art(SOURCE60,'6')
SAGA_ART=ART52|ART53|ART54|ART55|ART56|ART57|ART58|ART59|ART60

def stage_illustrations(site):
    for names,needed in ((ART53,required('U',('quai','01r','01w','barque','bruxelles'))),
                         (ART54,required('I',('carthagene',))),
                         (ART55,required('Q',('lisbonne',))),
                         (ART56,required('Z',('zanzibar','brume','objet','lagon','secret'))),
                         (ART57,required('7',('secret','suite','rouge','preuve','bateau'))),
                         (ART58,required('8',('secret','suite','fail','salon','watch'))),
                         (ART59,required('9',('secret','suite','fail','sky','case'))),
                         (ART60,required('6',('secret','suite','fail','double','flight')))):
        assert needed<=names, ('Illustrations manquantes',sorted(needed-names))
    for folder,expected in ((SOURCE52,ART52),(SOURCE53,ART53),(SOURCE54,ART54),(SOURCE55,ART55),(SOURCE56,ART56),(SOURCE57,ART57),(SOURCE58,ART58),(SOURCE59,ART59),(SOURCE60,ART60),(NEXT69,ART69),(LEGEND73,ART73)):
        assert folder.is_dir() and not folder.is_symlink()
        files={'assets/'+p.name for p in folder.iterdir()}
        assert files==expected, ('Illustrations de saga à vérifier',sorted(files^expected))
        for name in sorted(expected):
            source=folder/(site/name).name
            assert source.is_file() and not source.is_symlink()
            with source.open('rb') as f:
                header=f.read(12)
            assert header[:4]==b'RIFF' and header[8:]==b'WEBP'
            assert source.stat().st_size==int.from_bytes(header[4:8],'little')+8
            with source.open('rb') as src,(site/name).open('xb') as out:
                shutil.copyfileobj(src,out)

# These self-contained sequels use unused picture numbers above the lead's first 15.
NEXT69=ROOT/'android/web/next69'
ART69={f'assets/{lead}{n}.webp' for lead in 'FVLKGHOD' for n in range(15,43)}
SAGA_ART.update(ART69)
LEGEND73=ROOT/'android/web/legend73'
ART73={'assets/prince73.webp','assets/comtesse73.webp'}
SAGA_ART.update(ART73)
