export const lessonContent = {
    1: [ // Level 1: Complete Vowels
        {
            id: 'l1c1',
            symbol: 'अ',
            pronunciation: 'a',
            description: {
                en: 'Short "a" as in "alive". The primal sound.',
                es: '"a" corta como en "avión". El sonido primordial.'
            },
            audio: null
        },
        {
            id: 'l1c2',
            symbol: 'आ',
            pronunciation: 'ā',
            description: {
                en: 'Long "aa" as in "father". Open your mouth wide.',
                es: '"aa" larga como en "árbol". Abre bien la boca.'
            },
            audio: null
        },
        {
            id: 'l1c3',
            symbol: 'इ',
            pronunciation: 'i',
            description: {
                en: 'Short "i" as in "bit".',
                es: '"i" corta como en "iglesia".'
            },
            audio: null
        },
        {
            id: 'l1c4',
            symbol: 'ई',
            pronunciation: 'ī',
            description: {
                en: 'Long "ee" as in "feet".',
                es: '"ee" larga como en "isla" pero extendida.'
            },
            audio: null
        },
        {
            id: 'l1c5',
            symbol: 'उ',
            pronunciation: 'u',
            description: {
                en: 'Short "u" as in "put".',
                es: '"u" corta como en "uno".'
            },
            audio: null
        },
        {
            id: 'l1c6',
            symbol: 'ऊ',
            pronunciation: 'ū',
            description: {
                en: 'Long "oo" as in "moon".',
                es: '"uu" larga como en "luna".'
            },
            audio: null
        },
        {
            id: 'l1c7',
            symbol: 'ऋ',
            pronunciation: 'ṛ',
            description: {
                en: 'Vocalic "r" - a unique Sanskrit sound.',
                es: '"r" vocálica - un sonido único del sánscrito.'
            },
            audio: null
        },
        {
            id: 'l1c8',
            symbol: 'ए',
            pronunciation: 'e',
            description: {
                en: 'Long "e" as in "hey".',
                es: '"e" larga como en "ey".'
            },
            audio: null
        },
        {
            id: 'l1c9',
            symbol: 'ऐ',
            pronunciation: 'ai',
            description: {
                en: 'Diphthong "ai" as in "aisle".',
                es: 'Diptongo "ai" como en "aire".'
            },
            audio: null
        },
        {
            id: 'l1c10',
            symbol: 'ओ',
            pronunciation: 'o',
            description: {
                en: 'Long "o" as in "go".',
                es: '"o" larga como en "oro".'
            },
            audio: null
        },
        {
            id: 'l1c11',
            symbol: 'औ',
            pronunciation: 'au',
            description: {
                en: 'Diphthong "au" as in "how".',
                es: 'Diptongo "au" como en "aurora".'
            },
            audio: null
        }
    ],
    2: [ // Level 2: Gutturals & Palatals
        {
            id: 'l2c1',
            symbol: 'क',
            pronunciation: 'ka',
            description: {
                en: 'Unaspirated "k" as in "skate".',
                es: '"k" suave como en "casa".'
            },
            audio: null
        },
        {
            id: 'l2c2',
            symbol: 'ख',
            pronunciation: 'kha',
            description: {
                en: 'Aspirated "kh" as in "blockhead". Breathe out!',
                es: '"kh" aspirada. ¡Suelta aire al pronunciarla!'
            },
            audio: null
        },
        {
            id: 'l2c3',
            symbol: 'ग',
            pronunciation: 'ga',
            description: {
                en: 'Unaspirated "g" as in "gate".',
                es: '"g" suave como en "gato".'
            },
            audio: null
        },
        {
            id: 'l2c4',
            symbol: 'घ',
            pronunciation: 'gha',
            description: {
                en: 'Aspirated "gh" as in "doghouse".',
                es: '"gh" aspirada con aire.'
            },
            audio: null
        },
        {
            id: 'l2c5',
            symbol: 'ङ',
            pronunciation: 'ṅa',
            description: {
                en: 'Nasal "ng" as in "sing".',
                es: '"ng" nasal como en "mango".'
            },
            audio: null
        },
        {
            id: 'l2c6',
            symbol: 'च',
            pronunciation: 'ca',
            description: {
                en: 'Unaspirated "ch" as in "church".',
                es: '"ch" suave como en "chocolate".'
            },
            audio: null
        },
        {
            id: 'l2c7',
            symbol: 'छ',
            pronunciation: 'cha',
            description: {
                en: 'Aspirated "chh" with strong breath.',
                es: '"chh" aspirada con aire fuerte.'
            },
            audio: null
        },
        {
            id: 'l2c8',
            symbol: 'ज',
            pronunciation: 'ja',
            description: {
                en: 'Unaspirated "j" as in "jump".',
                es: '"j" suave como en inglés "jazz".'
            },
            audio: null
        }
    ],
    3: [ // Level 3: Quiz exercises
        {
            id: 'l3q1',
            type: 'quiz',
            question: {
                en: 'Which vowel makes the "aa" sound?',
                es: '¿Qué vocal hace el sonido "aa"?'
            },
            options: ['अ', 'आ', 'इ', 'ई'],
            correct: 1,
            explanation: {
                en: 'आ (ā) is the long "aa" sound.',
                es: 'आ (ā) es el sonido "aa" largo.'
            }
        },
        {
            id: 'l3q2',
            type: 'quiz',
            question: {
                en: 'What is the pronunciation of क?',
                es: '¿Cuál es la pronunciación de क?'
            },
            options: ['ga', 'ka', 'cha', 'ta'],
            correct: 1,
            explanation: {
                en: 'क is pronounced "ka".',
                es: 'क se pronuncia "ka".'
            }
        },
        {
            id: 'l3q3',
            type: 'quiz',
            question: {
                en: 'Which is the aspirated version of ग?',
                es: '¿Cuál es la versión aspirada de ग?'
            },
            options: ['क', 'ख', 'घ', 'च'],
            correct: 2,
            explanation: {
                en: 'घ (gha) is the aspirated version of ग (ga).',
                es: 'घ (gha) es la versión aspirada de ग (ga).'
            }
        },
        {
            id: 'l3q4',
            type: 'listening_quiz',
            targetSymbol: 'आ',
            question: {
                en: 'Listen and select the correct symbol',
                es: 'Escucha y selecciona el símbolo correcto'
            },
            options: ['अ', 'आ', 'इ', 'ई'],
            correct: 1,
            explanation: {
                en: 'The audio said "ā" which corresponds to आ.',
                es: 'El audio pronunció "ā", que corresponde a आ.'
            }
        }
    ],
    4: [ // Level 4: Cerebrals & Dentals
        {
            id: 'l4c1',
            symbol: 'ट',
            pronunciation: 'ṭa',
            description: {
                en: 'Retroflex "t". Curl tongue back.',
                es: '"t" retrofleja. Curva la lengua hacia atrás.'
            },
            audio: null
        },
        {
            id: 'l4c2',
            symbol: 'ठ',
            pronunciation: 'ṭha',
            description: {
                en: 'Aspirated retroflex "th".',
                es: '"th" retrofleja aspirada.'
            },
            audio: null
        },
        {
            id: 'l4c3',
            symbol: 'ड',
            pronunciation: 'ḍa',
            description: {
                en: 'Retroflex "d". Tongue curled back.',
                es: '"d" retrofleja. Lengua curvada.'
            },
            audio: null
        },
        {
            id: 'l4c4',
            symbol: 'त',
            pronunciation: 'ta',
            description: {
                en: 'Dental "t". Tongue touches teeth.',
                es: '"t" dental. Lengua toca los dientes.'
            },
            audio: null
        },
        {
            id: 'l4c5',
            symbol: 'थ',
            pronunciation: 'tha',
            description: {
                en: 'Aspirated dental "th".',
                es: '"th" dental aspirada.'
            },
            audio: null
        },
        {
            id: 'l4c6',
            symbol: 'द',
            pronunciation: 'da',
            description: {
                en: 'Dental "d" as in "this".',
                es: '"d" dental como en inglés "this".'
            },
            audio: null
        }
    ],
    5: [ // Level 5: Boss Challenge - Mixed Review
        {
            id: 'l5q1',
            type: 'quiz',
            question: {
                en: 'Identify the symbol: आ',
                es: 'Identifica el símbolo: आ'
            },
            options: ['a', 'ā', 'i', 'e'],
            correct: 1,
            explanation: {
                en: 'आ is the long vowel ā.',
                es: 'आ es la vocal larga ā.'
            }
        },
        {
            id: 'l5q2',
            type: 'quiz',
            question: {
                en: 'Which consonant is retroflex?',
                es: '¿Qué consonante es retrofleja?'
            },
            options: ['त', 'ट', 'क', 'च'],
            correct: 1,
            explanation: {
                en: 'ट (ṭa) is a retroflex consonant.',
                es: 'ट (ṭa) es una consonante retrofleja.'
            }
        },
        {
            id: 'l5q3',
            type: 'quiz',
            question: {
                en: 'Match the sound: "cha"',
                es: 'Empareja el sonido: "cha"'
            },
            options: ['क', 'च', 'ट', 'त'],
            correct: 1,
            explanation: {
                en: 'च is pronounced "cha".',
                es: 'च se pronuncia "cha".'
            }
        },
        {
            id: 'l5q4',
            type: 'quiz',
            question: {
                en: 'What type of sound is ङ?',
                es: '¿Qué tipo de sonido es ङ?'
            },
            options: ['vowel', 'nasal', 'aspirated', 'retroflex'],
            correct: 1,
            explanation: {
                en: 'ङ (ṅa) is a nasal consonant.',
                es: 'ङ (ṅa) es una consonante nasal.'
            }
        },
        {
            id: 'l5q5',
            type: 'quiz',
            question: {
                en: 'Complete the series: अ, आ, इ, __',
                es: 'Completa la serie: अ, आ, इ, __'
            },
            options: ['उ', 'ई', 'ए', 'ओ'],
            correct: 1,
            explanation: {
                en: 'ई (ī) is the long version of इ (i).',
                es: 'ई (ī) es la versión larga de इ (i).'
            }
        },
        {
            id: 'l5q6',
            type: 'listening_quiz',
            targetSymbol: 'घ',
            question: {
                en: 'Listen and match the sound',
                es: 'Escucha e identifica el sonido'
            },
            options: ['क', 'ख', 'ग', 'घ'],
            correct: 3,
            explanation: {
                en: 'The audio played "gha" (घ), which is the aspirated g.',
                es: 'El audio reprodujo "gha" (घ), que es la g aspirada.'
            }
        }
    ]
};
