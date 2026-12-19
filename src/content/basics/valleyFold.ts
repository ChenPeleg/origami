// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const valleyFold: Guide = {
    id: 'valley-fold',
    kind: 'fold',
    name: {
        en: 'Valley Fold',
        he: 'קיפול עמק',
    },
    description: {
        en: 'The most common fold. The paper comes towards you, like the sides of a valley.',
        he: 'הקיפול הנפוץ ביותר. הנייר מתקפל אליכם, כמו צלעות של עמק.',
    },
    coverAlt: {
        en: 'A square of paper with its bottom corner folded up to the front.',
        he: 'ריבוע נייר שהפינה התחתונה שלו מקופלת כלפי מעלה, לפנים.',
    },
    level: 1,
    sheets: 1,
    minutes: 1,
    tape: 'dots',
    paperColor: '#CFAB80',
    flapColor: '#C8985E',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 174,
        origin: [200, 211],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [0, 1],
                    [1, 0],
                    [0.7, -0.3],
                    [-0.7, -0.3],
                    [-1, 0],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0.7, -0.3],
                    [0, 0.4],
                    [-0.7, -0.3],
                ],
                face: 'flap',
            },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'A dashed line means a valley fold. Fold the bottom corner up, towards you, along the line.',
                he: 'קו מקווקו מסמן קיפול עמק. קפלו את הפינה התחתונה כלפי מעלה, אליכם, לאורך הקו.',
            },
            tip: {
                en: 'the arrow shows where to',
                he: 'החץ מראה לאן',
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
                    { kind: 'valley', from: [-0.75, -0.3], to: [0.75, -0.3] },
                    {
                        kind: 'arrow',
                        from: [0, -0.916],
                        to: [0, 0.316],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'The fold lies in front, and the crease dips like a valley when you open it.',
                he: 'הקיפול נמצא מלפנים, וכשפותחים אותו הקו שוקע כמו עמק.',
            },
            tip: {
                en: 'press along the crease',
                he: 'להדק לאורך הקו',
            },
            diagram: {
                scale: 174,
                origin: [200, 211],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [1, 0],
                            [0.7, -0.3],
                            [-0.7, -0.3],
                            [-1, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.7, -0.3],
                            [0, 0.4],
                            [-0.7, -0.3],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
    ],
};
