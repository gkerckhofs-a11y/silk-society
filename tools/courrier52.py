"""Milady's three Court letters. Saves only hold the two-way answer indices."""
import json


# Each row pairs the original with its translation. The last two rows follow
# the two replies in the same order, including when reread in the archive.
LETTERS = (
    (
        ("La faute du tapissier", "The Upholsterer’s Fault"),
        ("« J’ai écrit au tapissier. Votre méridienne penche. À peine m’y suis-je assise que je me suis retrouvée dans vos bras. Que réclame-t-on en pareil cas ? »",
         "“I’ve written to the upholsterer. Your chaise longue slopes to one side. I’d barely sat down before I found myself in your arms. What does one ask for in such cases?”"),
        ("« Une reconstitution. Ce soir à huit heures. »",
         "“A re-enactment. Eight o’clock tonight.”"),
        ("« Qu’il fasse pencher l’autre bout. À mon tour. »",
         "“Ask him to slope the other end. My turn.”"),
        ("À huit heures, Milady s’assied tout au bord. Rien ne se passe. Elle vous jette un regard scandalisé. « Enfin, si vous restez à l’autre bout de l’atelier, nous n’arriverons jamais à confondre cet homme. »",
         "At eight, Milady perches on the very edge. Nothing happens. She gives you a scandalised look. “Really, if you insist on staying at the far end of the studio, we’ll never prove the man guilty.”"),
        ("Deux volumes du dictionnaire surélèvent désormais votre côté de la méridienne. Milady vous ouvre les bras. Vous trichez un peu sur la chute. Elle triche beaucoup sur le temps qu’il faut pour vous remettre sur pied.",
         "Two volumes of the dictionary now prop up your end of the chaise. Milady opens her arms. You make a little too much of the fall. She takes far too long to help you back to your feet."),
    ),
    (
        ("La troisième tasse", "The Third Cup"),
        ("« Vous m’avez dit de compter une cuillerée de café par personne et une pour la cafetière. Dois-je aussi lui mettre une tasse ? »",
         "“You told me to allow one spoonful of coffee per person and one for the pot. Am I to set out a cup for it too?”"),
        ("« Oui. Elle tient beaucoup à sa soucoupe. »",
         "“Yes. It’s very particular about its saucer.”"),
        ("« Surtout pas. Elle répète tout ce qu’elle entend. »",
         "“Heavens, no. It repeats everything it hears.”"),
        ("Sur le plateau, la cafetière a devant elle une tasse de poupée. Vous manquez de vous étrangler à la première gorgée. Milady vous tapote le dos. « Tâchez de vous tenir. C’est la première fois que je reçois de l’argenterie. »",
         "On the tray, a doll’s teacup sits in front of the coffee pot. You nearly choke on your first sip. Milady pats your back. “Do behave. I’ve never had the silver over for breakfast before.”"),
        ("La cafetière attend dans le couloir, coiffée d’une serviette. Milady vous souffle à l’oreille ce qu’elle aimerait faire de votre matinée. Vous allez chercher une seconde serviette pour la pendule.",
         "The coffee pot waits in the hall with a napkin over its head. Milady whispers in your ear how she’d like to spend the morning. You fetch a second napkin for the clock."),
    ),
    (
        ("L’album de poche", "The Pocket Album"),
        ("Un minuscule album accompagne la lettre. « Je voudrais y glisser un portrait de nous deux. Il faudrait qu’on voie tout de suite combien je vous aime et que personne ne puisse nous reconnaître. Quel est votre prix ? »",
         "A tiny album comes with the letter. “I’d like to slip a portrait of the two of us inside. Anyone looking at it must see at once how much I love you, yet no one must recognise us. What’s your price?”"),
        ("« Un baiser au soleil. Il faudra tenir la pose. »",
         "“A kiss in the sun. We’ll have to hold the pose.”"),
        ("« Prêtez-moi votre main gauche une minute. »",
         "“Lend me your left hand for a minute.”"),
        ("Sur le mur blanc de la cour, vos deux ombres s’embrassent. En découvrant l’épreuve, Milady rougit jusqu’aux oreilles. « On voit que je me suis mise sur la pointe des pieds pour vous embrasser la première. »",
         "On the white courtyard wall, your shadows kiss. When she sees the print, Milady blushes to the tips of her ears. “You can tell I went up on tiptoe to kiss you first.”"),
        ("Vous posez sa main dans la vôtre sur un carré de velours. Au dernier instant, elle entrelace vos doigts. Le soir, sous l’épreuve, vous découvrez une ligne de sa belle écriture. « La minute est passée. Je vous la laisse. »",
         "You rest her hand in yours on a square of velvet. At the last moment she laces her fingers through yours. That evening you find a line in her elegant hand beneath the print. “Your minute is up. You may keep my hand.”"),
    ),
)


def apply(change):
    rows = [[fr for fr, _ in letter] for letter in LETTERS]
    translations = dict(pair for letter in LETTERS for pair in letter)
    insertion = (
        "Object.assign(window.SilkEnglish??=Object.create(null),"
        + json.dumps(translations, ensure_ascii=False, indent=1)
        + ");\nconst letters={\n W:"
        + json.dumps(rows, ensure_ascii=False, indent=1)
        + ","
    )
    change("season.js", "const letters={", insertion)
    change("season.js", "const souvenirs={", "const souvenirs={W:letters.W[2][0],")
