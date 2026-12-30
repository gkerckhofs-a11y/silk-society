"""Package original WebP illustrations for each saga, preserving the frozen pilot."""
from build import ROOT
import re, shutil

SOURCE52=ROOT/'android/web/milady52'
SOURCE53=ROOT/'android/web/milady53'
SOURCE54=ROOT/'android/web/sorel54'
SOURCE55=ROOT/'android/web/noor55'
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
SAGA_ART=ART52|ART53|ART54|ART55

def stage_illustrations(site):
    for names,needed in ((ART53,required('U',('quai','01r','01w','barque','bruxelles'))),
                         (ART54,required('I',('carthagene',))),
                         (ART55,required('Q',('lisbonne',)))):
        assert needed<=names, ('Illustrations manquantes',sorted(needed-names))
    for folder,expected in ((SOURCE52,ART52),(SOURCE53,ART53),(SOURCE54,ART54),(SOURCE55,ART55)):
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
