"""Contrôle du paquet installé et des interactions natives via l’accessibilité Android."""
import subprocess,time,xml.etree.ElementTree as ET,re
def adb(*args):
    return subprocess.check_output(['adb','shell',*args],text=True,timeout=20)
def wait_for(*labels,timeout=90):
    start=time.monotonic()
    seen=[]
    scrolled=False
    while time.monotonic()-start<timeout:
        try:
            adb('uiautomator','dump','/data/local/tmp/silk.xml')
            tree=ET.fromstring(adb('cat','/data/local/tmp/silk.xml'))
            seen=[]
            for node in tree.iter('node'):
                text=(node.get('text','')+' '+node.get('content-desc','')).lower()
                if text.strip():seen.append(text.strip()[:55])
                if any(label.lower() in text for label in labels):
                    return node
        except (ET.ParseError,subprocess.CalledProcessError,subprocess.TimeoutExpired):pass
        # On the disposable Google APIs image an unrelated setup wizard may
        # cover Silk Society on first boot. Never dismiss a failure of the app.
        if "com.google.android.googlesdksetup isn't responding" in seen:
            print("Fermeture de l’assistant de l’émulateur")
            adb('am','force-stop','com.google.android.googlesdksetup')
            for node in tree.iter('node'):
                if node.get('text','').lower()=='close app':
                    # Re-read before tapping: the first command may have cleared it.
                    adb('uiautomator','dump','/data/local/tmp/silk.xml')
                    again=adb('cat','/data/local/tmp/silk.xml')
                    if "com.google.android.googlesdksetup isn't responding" in again:
                        touch(node)
                    break
            launch()
        if not scrolled and time.monotonic()-start>10 and 'create my character' in seen:
            adb('input','swipe','500','1500','500','900','400')
            scrolled=True
        time.sleep(1)
    print('Dernier écran',seen[:24])
    raise RuntimeError('Écran introuvable '+str(labels))
def tap(*labels):
    touch(wait_for(*labels))
def touch(el):
    x,y,a,b=map(int,re.findall(r'\d+',el.attrib['bounds']))
    adb('input','tap',str((x+a)//2),str((y+b)//2))
pkg='app.silksociety.game'
def launch():
    adb('am','start','-W','-n',pkg+'/.Salon')
adb('am','force-stop','com.google.android.googlesdksetup')
adb('svc','wifi','disable')
adb('svc','data','disable')
launch()
wait_for('create my character','créer mon personnage')
tap('Français')
wait_for('créer mon personnage')
tap('découvrir les 21')
wait_for('Qui voulez-vous séduire','Merteuil','Nemo','Adèle','Othello','Lazare')
adb('input','keyevent','4')
wait_for('créer mon personnage')
adb('am','force-stop',pkg)
launch()
wait_for('créer mon personnage')
assert 'com.android.vending.BILLING' not in adb('dumpsys','package',pkg)
print('Android hors ligne · accueil, langue, galerie, retour, relance et absence de facturation vérifiés')
