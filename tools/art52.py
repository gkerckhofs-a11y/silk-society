"""Package the saga's original WebP files without modifying the frozen pilot."""
from build import ROOT
import shutil

SOURCE52=ROOT/'android/web/milady52'
ART52={f'assets/W{i:02}.webp' for i in range(18)}|{
    f'assets/W{s}.webp' for s in ('14b','athos','calais','channel','15soir','16soir','passion','amour','tendre','lys')
}

def stage_illustrations(site):
    assert SOURCE52.is_dir() and not SOURCE52.is_symlink()
    files={'assets/'+p.name for p in SOURCE52.iterdir()}
    assert files==ART52, ('Illustrations de Milady à vérifier',sorted(files^ART52))
    for name in sorted(ART52):
        source=SOURCE52/(site/name).name
        assert source.is_file() and not source.is_symlink()
        with source.open('rb') as f:
            header=f.read(12)
        assert header[:4]==b'RIFF' and header[8:]==b'WEBP'
        assert source.stat().st_size==int.from_bytes(header[4:8],'little')+8
        with source.open('rb') as src,(site/name).open('xb') as out:
            shutil.copyfileobj(src,out)
