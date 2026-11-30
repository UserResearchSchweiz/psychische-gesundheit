// Hier die sechs Schritte und ihre Beispielinhalte bearbeiten.
// Unterstützte Typen: intro, promises, choice, tree, complete.
export const steps = [
  {
    id: 'willkommen', type: 'intro', title: 'Start',
    description: 'Willkommen zum Testing.',
    body: 'Mit den Punkten oben kannst du die einzelnen Schritte öffnen.'
  },
  {
    id: 'start', type: 'promises', title: 'Versprechen',
    variants: [
      { title: 'Stärke deine psychische Gesundheit', subtitle: 'Entdecke einfache Tipps, die dir im Alltag guttun.' },
      { title: 'Mach dir den Alltag etwas leichter.', subtitle: 'Entdecke kleine Dinge, die dir guttun und dich stärken.' },
      { title: 'Damit es dir gut geht – heute und morgen', subtitle: 'Finde heraus, was dir guttut und wie du langfristig für dich sorgen kannst.' },
      { title: 'Was tut dir gut?', subtitle: 'Finde heraus, was dir im Alltag Kraft gibt und deine Psyche stärkt.' },
      { title: 'Mehr von dem, was dir guttut.', subtitle: 'Entdecke kleine Dinge, die deine Psyche im Alltag stärken.' }
    ]
  },
  {
    id: 'nutzungsversprechen', type: 'entry', title: 'Einstieg',
    variants: [
    {
        "title": "In welcher Rolle bist du hier?",
        "subtitle": "",
        "cards": [
            {
                "id": "jung",
                "label": "Ich bin jugendlich oder jung erwachsen",
                "title": "Jugendliche und junge Erwachsene",
                "detail": "Was interessiert dich in dieser Rolle?",
                "items": [
                    "Schule und Ausbildung",
                    "Freundschaften und Beziehungen",
                    "Meinen eigenen Weg finden"
                ]
            },
            {
                "id": "erwachsen",
                "label": "Ich bin erwachsen",
                "title": "Erwachsene",
                "detail": "Was interessiert dich in dieser Rolle?",
                "items": [
                    "Alltag und Beruf",
                    "Beziehungen und Familie",
                    "Zeit für mich"
                ]
            },
            {
                "id": "aelter",
                "label": "Ich bin 65 oder älter",
                "title": "Menschen ab 65",
                "detail": "Was interessiert dich in dieser Rolle?",
                "items": [
                    "Übergang in die Pensionierung",
                    "Kontakte und Begegnungen",
                    "Den Alltag gestalten"
                ]
            },
            {
                "id": "eltern",
                "label": "Ich bin Mutter oder Vater",
                "title": "Eltern",
                "detail": "Was interessiert dich in dieser Rolle?",
                "items": [
                    "Mit meinem Kind sprechen",
                    "Belastungen wahrnehmen",
                    "Unterstützung kennenlernen"
                ]
            },
            {
                "id": "angehoerige",
                "label": "Ich bin angehörig oder kenne jemanden, um den ich mir Sorgen mache",
                "title": "Angehörige und Bekannte",
                "detail": "Was interessiert dich in dieser Rolle?",
                "items": [
                    "Ein Gespräch beginnen",
                    "Für jemanden da sein",
                    "Eigene Grenzen wahrnehmen"
                ]
            },
            {
                "id": "fachpersonen",
                "label": "Ich bin Fachperson",
                "title": "Fachpersonen",
                "detail": "Was interessiert dich in dieser Rolle?",
                "items": [
                    "Wissen vermitteln",
                    "Gespräche ermöglichen",
                    "Materialien entdecken"
                ]
            },
            {
                "id": "gemeinden",
                "label": "Ich bin für eine Gemeinde hier",
                "title": "Gemeinden",
                "detail": "Was interessiert dich in dieser Rolle?",
                "items": [
                    "Begegnungen ermöglichen",
                    "Lokale Angebote sichtbar machen",
                    "Aktionen und Veranstaltungen"
                ]
            }
        ],
        "compact": true
    },
    {
        "title": "Welches Interesse trifft auf dich zu?",
        "subtitle": "",
        "cards": [
            {
                "id": "gut",
                "title": "Psychisch gesund bleiben",
                "detail": "Was möchtest du für dich tun?",
                "items": [
                    "Stärkende Gewohnheiten entdecken",
                    "Beziehungen pflegen",
                    "Neues ausprobieren"
                ],
                "group": "mich"
            },
            {
                "id": "belastet",
                "title": "Sorgen und Unsicherheit besser einordnen",
                "detail": "Was könnte dir jetzt helfen?",
                "items": [
                    "Meine Situation einordnen",
                    "Mit jemandem darüber sprechen",
                    "Beratung kennenlernen"
                ],
                "group": "mich"
            },
            {
                "id": "hilfe",
                "group": "mich",
                "title": "Bei Belastung Unterstützung finden",
                "detail": "Was könnte ein nächster Schritt sein?",
                "items": [
                    "Mit einer vertrauten Person sprechen",
                    "Beratungsangebote kennenlernen",
                    "Unterstützung vor Ort finden"
                ]
            },
            {
                "id": "sorge",
                "title": "Jemandem helfen, um den ich mich sorge",
                "detail": "Wo möchtest du ansetzen?",
                "items": [
                    "Passende Worte finden",
                    "Für jemanden da sein",
                    "Unterstützung finden"
                ],
                "group": "jemanden"
            },
            {
                "id": "bewirken",
                "group": "arbeit",
                "title": "Psychische Gesundheit bei der Arbeit stärken",
                "detail": "Wo möchtest du etwas bewirken?",
                "items": [
                    "Gespräche im Arbeitsumfeld ermöglichen",
                    "Mitarbeitende und Teams unterstützen",
                    "Wissen zur psychischen Gesundheit vermitteln"
                ]
            }
        ],
        "groups": [
            {
                "id": "mich",
                "title": "Für mich"
            },
            {
                "id": "jemanden",
                "title": "Für jemanden"
            },
            {
                "id": "arbeit",
                "title": "Für meine Arbeit"
            }
        ]
    },
    {
        "title": "Welche Situation trifft auf dich zu?",
        "subtitle": "",
        "cards": [
            {
                "id": "gesund",
                "title": "Ich möchte psychisch gesund bleiben",
                "detail": "Was interessiert dich zu diesem Thema?",
                "items": [
                    "Stärkende Gewohnheiten entdecken",
                    "Erholung im Alltag",
                    "Selbstwert stärken"
                ]
            },
            {
                "id": "verstehen",
                "title": "Ich möchte meine Gefühle und Belastungen besser verstehen",
                "detail": "Was interessiert dich zu diesem Thema?",
                "items": [
                    "Gefühle wahrnehmen",
                    "Belastungen einordnen",
                    "Die Situation anderer verstehen"
                ]
            },
            {
                "id": "gespraeche",
                "title": "Ich möchte über Gefühle sprechen und Beziehungen stärken",
                "detail": "Was interessiert dich zu diesem Thema?",
                "items": [
                    "Über Gefühle sprechen",
                    "Zuhören und nachfragen",
                    "Kontakte pflegen"
                ]
            },
            {
                "id": "hilfe",
                "title": "Ich suche Hilfe und Unterstützung",
                "detail": "Was interessiert dich zu diesem Thema?",
                "items": [
                    "Beratung vor Ort",
                    "Online-Beratung",
                    "Austausch mit anderen"
                ]
            },
            {
                "id": "begleiten",
                "title": "Ich möchte andere begleiten und unterstützen",
                "detail": "Was interessiert dich zu diesem Thema?",
                "items": [
                    "Als Angehörige unterstützen",
                    "Menschen professionell begleiten",
                    "Mitarbeitende unterstützen"
                ]
            },
            {
                "id": "institutionen",
                "title": "Ich möchte psychische Gesundheit in meiner Organisation oder Gemeinde fördern",
                "detail": "Was interessiert dich zu diesem Thema?",
                "items": [
                    "In Schulen und Betrieben",
                    "In Sozial- und Gesundheitsorganisationen",
                    "In Gemeinden"
                ]
            }
        ],
        "compact": true
    },
    {
        title: 'Wie geht’s dir?',
        cards: [
            { title: 'Mir geht’s nicht so gut', href: '#nutzungsversprechen/c/hilfe' },
            { title: 'Mir geht’s gut, aber ich mache mir Sorgen um jemanden', href: '#nutzungsversprechen/a/angehoerige' },
            { title: 'Mir geht’s gut, das soll so bleiben', href: '#nutzungsversprechen/c/gesund' },
            { title: 'Ich weiss es nicht so recht', href: '#einstieg' }
        ]
    }
]
  },
  {
    id: 'einstieg', type: 'selfcheck', title: 'Selbstcheck',
    questions: [
      { text: 'Denk an die letzten vier Wochen. Wie oft hast du dich nervös gefühlt?' },
      { text: 'Wie häufig war deine Stimmung in dieser Zeit gedrückt?' },
      { text: 'Wie häufig hast du in dieser Zeit innere Ruhe und Ausgeglichenheit erlebt?' },
      { text: 'Wie häufig hast du dich in dieser Zeit mutlos und deprimiert gefühlt?' },
      { text: 'Wie häufig hast du in dieser Zeit Glück empfunden?' },
      { text: 'Dein Alter?', options: ['Unter 18', '18–24', '25–34', '35–44', '45–54', '55–64', '65–74', 'Über 74', 'Keine Angabe'] },
      { text: 'Deine Geschlechtszugehörigkeit?', options: ['Weiblich', 'Männlich', 'Divers', 'Keine Angabe'] }
    ],
    options: ['Immer', 'Meistens', 'Manchmal', 'Selten', 'Nie']
  },
  {
    id: 'tree-testing', type: 'qa', title: 'Frage Antwort',
    description: 'Was beschäftigt dich? Entdecke eine Frage und öffne die Antwort.',
    cards: [
    {
        "category": "Zeit lassen",
        "question": "Was, wenn die andere Person nicht reden möchte?",
        "symbol": "↺",
        "paragraphs": [
            "Respektiere das und dränge nicht weiter.",
            "Vielleicht passt ein anderer Zeitpunkt besser. Du kannst signalisieren, dass du auch später noch für ein Gespräch da bist.",
            "Bleib auch auf andere Weise in Kontakt, wenn es für euch passt. Ein gemeinsamer Spaziergang oder eine kurze Nachricht kann weniger Druck machen."
        ]
    },
    {
        "category": "Kleine Schritte",
        "question": "Was kann ich heute für meine Psyche tun?",
        "symbol": "✳",
        "paragraphs": [
            "Such dir etwas Kleines aus: eine Runde draussen gehen, eine nette Nachricht verschicken oder dir einen ruhigen Moment nehmen.",
            "Du musst nicht alles auf einmal verändern.",
            "Wähle etwas, das heute für dich machbar ist. Vielleicht merkst du danach, was du gern öfter in deinen Alltag einbauen möchtest."
        ]
    },
    {
        "category": "Bei mir ankommen",
        "question": "Wie spüre ich mich wieder mehr im Alltag?",
        "symbol": "↗",
        "paragraphs": [
            "Unterbrich für einen Moment, was du gerade tust. Frag dich: Wie geht es mir heute? Was beschäftigt mich, und was würde mir guttun?",
            "Eine kurze Runde draussen oder etwas Zeit mit einer Beschäftigung, die dir Freude macht, kann Raum dafür schaffen. Lass das Handy dabei ruhig einmal beiseite.",
            "Du musst nicht sofort eine Antwort haben. Vielleicht hilft es dir, deine Gedanken aufzuschreiben oder jemandem zu erzählen, was dich gerade bewegt."
        ]
    },
    {
        "category": "Abschalten",
        "question": "Wie finde ich im Alltag Momente zum Abschalten?",
        "symbol": "✦",
        "paragraphs": [
            "Schaffe dir eine kleine Pause, in der du gerade nichts erledigen musst. Vielleicht gehst du kurz nach draussen oder legst das Handy für eine Weile weg.",
            "Überlege, was dir Freude macht: etwas kochen, Musik hören oder eine frühere Lieblingsbeschäftigung wieder aufnehmen. Es muss nichts Grosses sein.",
            "Probier aus, was zu deinem Tag passt. Eine Pause darf einfach eine Pause sein – ohne ein weiteres Ziel erreichen zu müssen."
        ]
    },
    {
        "category": "Selbstwert",
        "question": "Wie kann ich freundlicher mit mir umgehen?",
        "symbol": "○",
        "paragraphs": [
            "Nimm bewusst wahr, was dir heute gelungen ist, und gönn dir dafür Anerkennung.",
            "Das muss keine grosse Leistung sein. Auch kleine Schritte zählen.",
            "Frag dich, wie du mit einer befreundeten Person in derselben Situation sprechen würdest. Vielleicht kannst du dir selbst ähnlich verständnisvoll begegnen."
        ]
    },
    {
        "category": "Gespräch beginnen",
        "question": "Wie spreche ich jemanden an, um den ich mich sorge?",
        "symbol": "“",
        "paragraphs": [
            "Such einen ungestörten Moment mit ausreichend Zeit.",
            "Beschreibe behutsam, welche Veränderung dir aufgefallen ist, und frage, wie es der Person damit geht. Lass ihr Raum zu erzählen.",
            "Du brauchst keinen perfekten Einstieg. Zeige dein Interesse und höre erst einmal zu, statt sofort eine Erklärung oder Lösung zu suchen."
        ]
    },
    {
        "category": "Zuhören",
        "question": "Was, wenn ich keine Lösung habe?",
        "symbol": "…",
        "paragraphs": [
            "Du musst das Problem nicht lösen.",
            "Aufmerksam zuhören, nachfragen und Gefühle ernst nehmen ist bereits wertvoll. Verzichte auf vorschnelle Ratschläge oder eigene Diagnosen.",
            "Frag lieber nach, was die Person gerade braucht. Manchmal ist es einfach jemand, der da ist und auch eine Gesprächspause aushält."
        ]
    },
    {
        "category": "Eigene Grenzen",
        "question": "Wie bleibe ich für andere da, ohne mich zu überfordern?",
        "symbol": "∿",
        "paragraphs": [
            "Achte auf deine eigenen Kräfte.",
            "Du darfst eine Pause brauchen und sagen, wenn du nicht weiterweisst. Du musst die Verantwortung nicht allein tragen; auch Angehörige können sich beraten lassen.",
            "Nimm dir nach einem schwierigen Gespräch Zeit für dich. Du darfst auch Unterstützung suchen, wenn dich die Situation stark beschäftigt."
        ]
    },
    {
        "category": "Unterstützung",
        "question": "Wie hole ich Hilfe, bevor es mir zu viel wird?",
        "symbol": "◇",
        "paragraphs": [
            "Überlege, wobei du gerade Entlastung brauchst. Vielleicht ist es eine konkrete Aufgabe oder der Wunsch, mit jemandem in Ruhe zu sprechen.",
            "Sprich eine vertraute Person möglichst konkret an: Erzähl, was dich beschäftigt und welche Unterstützung du dir wünschen würdest. Du musst noch keine fertige Lösung kennen.",
            "Du kannst dich auch über Beratungsangebote informieren. Hilfe zu suchen ist ebenfalls eine Möglichkeit, für dich und deine psychische Gesundheit zu sorgen."
        ]
    }
]
  },
  {
    id: 'konzept', type: 'website', title: 'Website'
  },
  {
    id: 'abschluss', type: 'website', title: 'Angebote', defaultPage: 'angebote'
  }
];
