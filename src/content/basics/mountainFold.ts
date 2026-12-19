// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const mountainFold: Guide = {
    id: 'mountain-fold',
    kind: 'fold',
    name: {
        en: 'Mountain Fold',
        he: 'קיפול הר',
    },
    description: {
        en: 'The opposite of a valley fold. The paper goes behind.',
        he: 'ההפך מקיפול עמק. הנייר מתקפל לאחור.',
    },
    coverAlt: {
        en: 'A square of paper with its bottom corner folded away behind it.',
        he: 'ריבוע נייר שהפינה התחתונה שלו מקופלת לאחור.',
    },
    level: 1,
    sheets: 1,
    minutes: 1,
    tape: 'bands',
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
        ],
    },
    steps: [
        {
            instruction: {
                en: 'A line of dashes and dots means a mountain fold. Fold the bottom corner up behind the paper.',
                he: 'קו של מקפים ונקודות מסמן קיפול הר. קפלו את הפינה התחתונה כלפי מעלה, מאחורי הנייר.',
            },
            tip: {
                en: 'away from you',
                he: 'הרחק מכם',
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
                    { kind: 'mountain', from: [-0.75, -0.3], to: [0.75, -0.3] },
                    {
                        kind: 'arrowBehind',
                        from: [0, -0.916],
                        to: [0, 0.316],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'The corner is hidden behind, and the crease rises like a mountain when you open it.',
                he: 'הפינה מוסתרת מאחור, וכשפותחים את הקיפול הקו בולט כמו הר.',
            },
            tip: {
                en: 'easier if you turn it over',
                he: 'קל יותר אם הופכים את הדף',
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
                ],
            },
        },
    ],
};
