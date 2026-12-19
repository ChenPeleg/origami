// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const squareBase: Guide = {
    id: 'square-base',
    kind: 'base',
    name: {
        en: 'Square Base',
        he: 'בסיס ריבוע',
    },
    description: {
        en: 'A small layered square. The first step of many famous models.',
        he: 'ריבוע קטן ורב־שכבתי. השלב הראשון במודלים מפורסמים רבים.',
    },
    coverAlt: {
        en: 'A square of paper folded into a smaller square standing on its corner.',
        he: 'ריבוע נייר מקופל לריבוע קטן יותר שעומד על הפינה.',
    },
    level: 1,
    sheets: 1,
    minutes: 2,
    tape: 'dots',
    paperColor: '#4C8DA8',
    flapColor: '#3B7690',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 248,
        origin: [200, 26],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [0, -1],
                    [0.5, -0.5],
                    [0, 0],
                    [-0.5, -0.5],
                ],
                face: 'front',
            },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the paper with one corner pointing at you, colored side down. Fold it edge to edge both ways, and open it each time.',
                he: 'הניחו את הנייר כשפינה אחת פונה אליכם והצד הצבעוני למטה. קפלו אותו צלע אל צלע בשני הכיוונים, ופתחו בכל פעם.',
            },
            tip: {
                en: 'an X of creases',
                he: 'קווים בצורת איקס',
            },
            diagram: {
                scale: 124,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [1, 0],
                            [0, -1],
                            [-1, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'valley',
                        from: [-0.535, -0.535],
                        to: [0.535, 0.535],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.42, 0.42],
                        to: [0.42, -0.42],
                        bend: 0.25,
                    },
                    {
                        kind: 'valley',
                        from: [-0.535, 0.535],
                        to: [0.535, -0.535],
                    },
                    {
                        kind: 'arrow',
                        from: [0.42, 0.42],
                        to: [-0.42, -0.42],
                        bend: -0.25,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn the paper over. Fold the top corner down to the bottom corner, then open it again.',
                he: 'הפכו את הנייר. קפלו את הפינה העליונה אל הפינה התחתונה ופתחו שוב.',
            },
            tip: {
                en: 'colored side up now',
                he: 'עכשיו הצד הצבעוני למעלה',
            },
            diagram: {
                scale: 124,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [-1, 0],
                            [0, -1],
                            [1, 0],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [-1.05, 0], to: [1.05, 0] },
                    {
                        kind: 'arrow',
                        from: [0, 0.88],
                        to: [0, -0.88],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn it back over. Bring the left, right and top corners down to the bottom corner, and flatten the paper into a small square.',
                he: 'הפכו בחזרה. הביאו את הפינות השמאלית, הימנית והעליונה אל הפינה התחתונה, והשטיחו את הנייר לריבוע קטן.',
            },
            tip: {
                en: 'follow the creases',
                he: 'ללכת לפי הקווים',
            },
            diagram: {
                scale: 124,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [1, 0],
                            [0, -1],
                            [-1, 0],
                        ],
                        face: 'back',
                    },
                    { kind: 'valley', from: [-0.5, -0.5], to: [0.5, 0.5] },
                    { kind: 'valley', from: [-0.5, 0.5], to: [0.5, -0.5] },
                    { kind: 'mountain', from: [-1, 0], to: [1, 0] },
                    {
                        kind: 'arrow',
                        from: [0.9, -0.12],
                        to: [0.14, -0.86],
                        bend: 0.25,
                    },
                    {
                        kind: 'arrow',
                        from: [-0.9, -0.12],
                        to: [-0.14, -0.86],
                        bend: -0.25,
                    },
                    {
                        kind: 'arrow',
                        from: [0, 0.85],
                        to: [0, -0.7],
                        bend: -0.2,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'The square base is ready. The open corners point at you, and the closed corner is at the top.',
                he: 'בסיס הריבוע מוכן. הפינות הפתוחות פונות אליכם, והפינה הסגורה למעלה.',
            },
            tip: {
                en: 'two flaps on each side',
                he: 'שני דשים בכל צד',
            },
            diagram: {
                scale: 248,
                origin: [200, 26],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0.5, -0.5],
                            [0, 0],
                            [-0.5, -0.5],
                        ],
                        face: 'front',
                    },
                ],
            },
        },
    ],
};
