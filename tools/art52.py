"""Package the saga's original WebP files without modifying the frozen pilot."""
from build import ROOT
import re, shutil

SOURCE52=ROOT/'android/web/milady52'
ART52={f'assets/W{i:02}.webp' for i in range(18)}|{
    f'assets/W{s}.webp' for s in ('14b','athos','calais','channel','15soir','16soir','passion','amour','tendre','lys')
}
SOURCE53=ROOT/'android/web/milady53'
REQUIRED53={f'assets/U{i:02}.webp' for i in range(18)}|{
    f'assets/U{s}.webp' for s in ('15soir','16soir','amour')
}
# The route, gift and relationship variants share one source directory.
ART53={'assets/'+p.name for p in SOURCE53.glob('U*.webp') if re.fullmatch(r'U[a-zA-Z0-9_-]+[.]webp',p.name)}
SAGA_ART=ART52|ART53

def stage_illustrations(site):
    assert REQUIRED53<=ART53, ('Illustrations du Bal manquantes',sorted(REQUIRED53-ART53))
    for folder,expected in ((SOURCE52,ART52),(SOURCE53,ART53)):
        assert folder.is_dir() and not folder.is_symlink()
        files={'assets/'+p.name for p in folder.iterdir()}
        assert files==expected, ('Illustrations de Milady à vérifier',sorted(files^expected))
    for name in sorted(SAGA_ART):
        source=(SOURCE52 if name in ART52 else SOURCE53)/(site/name).name
        assert source.is_file() and not source.is_symlink()
        with source.open('rb') as f:
            header=f.read(12)
        assert header[:4]==b'RIFF' and header[8:]==b'WEBP'
        assert source.stat().st_size==int.from_bytes(header[4:8],'little')+8
        with source.open('rb') as src,(site/name).open('xb') as out:
            shutil.copyfileobj(src,out)
