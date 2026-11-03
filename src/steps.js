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
      { title: 'Pflege für deine Psyche', subtitle: 'Entdecke kleine Gewohnheiten, die dich im Alltag stärken.' },
      { title: 'Damit es dir gut geht – heute und morgen', subtitle: 'Finde heraus, was dir guttut und wie du langfristig für dich sorgen kannst.' }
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
        "category": "Kleine Schritte",
        "question": "Was kann ich heute für meine Psyche tun?",
        "answer": "Such dir etwas Kleines aus: eine Runde draussen gehen, eine nette Nachricht verschicken oder dir einen ruhigen Moment nehmen. Du musst nicht alles auf einmal verändern.",
        "symbol": "✳"
    },
    {
        "category": "Verbindung",
        "question": "Wie bringe ich mehr Nähe in meinen Alltag?",
        "answer": "Melde dich bei jemandem, mit dem du gern Zeit verbringst. Schlag ein Treffen vor oder frag nach, wie es der Person geht. Auch ein kurzer Austausch kann Verbindung schaffen.",
        "symbol": "↗"
    },
    {
        "category": "Neugier",
        "question": "Muss ich gleich ein neues Hobby anfangen?",
        "answer": "Es darf kleiner sein: Probier ein unbekanntes Gericht aus oder hör in ein neues Thema hinein. Vielleicht gibt es auch etwas, das dir früher Freude gemacht hat und das du wieder aufnehmen möchtest.",
        "symbol": "✦"
    },
    {
        "category": "Selbstwert",
        "question": "Wie kann ich freundlicher mit mir umgehen?",
        "answer": "Nimm bewusst wahr, was dir heute gelungen ist, und gönn dir dafür Anerkennung. Das muss keine grosse Leistung sein. Auch kleine Schritte zählen.",
        "symbol": "○"
    },
    {
        "category": "Gespräch beginnen",
        "question": "Wie spreche ich jemanden an, um den ich mich sorge?",
        "answer": "Such einen ungestörten Moment mit ausreichend Zeit. Beschreibe behutsam, welche Veränderung dir aufgefallen ist, und frage, wie es der Person damit geht. Lass ihr Raum zu erzählen.",
        "symbol": "“"
    },
    {
        "category": "Zuhören",
        "question": "Was, wenn ich keine Lösung habe?",
        "answer": "Du musst das Problem nicht lösen. Aufmerksam zuhören, nachfragen und Gefühle ernst nehmen ist bereits wertvoll. Verzichte auf vorschnelle Ratschläge oder eigene Diagnosen.",
        "symbol": "…"
    },
    {
        "category": "Zeit lassen",
        "question": "Was, wenn die andere Person nicht reden möchte?",
        "answer": "Respektiere das und dränge nicht weiter. Vielleicht passt ein anderer Zeitpunkt besser. Du kannst signalisieren, dass du auch später noch für ein Gespräch da bist.",
        "symbol": "↺"
    },
    {
        "category": "Eigene Grenzen",
        "question": "Wie bleibe ich für andere da, ohne mich zu überfordern?",
        "answer": "Achte auf deine eigenen Kräfte. Du darfst eine Pause brauchen und sagen, wenn du nicht weiterweisst. Du musst die Verantwortung nicht allein tragen; auch Angehörige können sich beraten lassen.",
        "symbol": "∿"
    },
    {
        "category": "Unterstützung",
        "question": "Darf ich um Hilfe bitten, bevor alles zu viel wird?",
        "answer": "Überlege, wobei du Entlastung gebrauchen könntest, und sprich jemanden gezielt darauf an. Unterstützung anzunehmen gehört ebenfalls dazu, für die eigene Psyche zu sorgen.",
        "symbol": "+"
    }
]
  },
  {
    id: 'konzept', type: 'choice', title: 'Website',
    description: 'Platzhalter für einen weiteren Click-Dummy: Welches Element würdest du öffnen?',
    options: [
      { id: 'ueberblick', label: 'Überblick ansehen' },
      { id: 'beispiel', label: 'Beispiel ausprobieren' },
      { id: 'details', label: 'Mehr erfahren' }
    ]
  },
  {
    id: 'abschluss', type: 'complete', title: 'Angebote',
    description: 'Du hast das Ende des Beispiel-Prototyps erreicht.',
    body: 'Hier kann später der Abschluss der Research-Session stehen.'
  }
];
