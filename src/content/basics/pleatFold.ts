// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const pleatFold: Guide = {
    id: 'pleat-fold',
    kind: 'fold',
    name: {
        en: 'Pleat Fold',
        he: 'קיפול אקורדיון',
    },
    description: {
        en: 'Two folds that make a zigzag, like a fan. It is the spring of the jumping frog.',
        he: 'שני קיפולים שיוצרים זיגזג, כמו מניפה. זה הקפיץ של הצפרדע הקופצת.',
    },
    coverAlt: {
        en: 'A square of paper with a zigzag pleat across the middle.',
        he: 'ריבוע נייר עם קפל זיגזג לרוחב האמצע.',
    },
    level: 1,
    sheets: 1,
    minutes: 1,
    tape: 'stripes',
    paperColor: '#C98A3D',
    flapColor: '#B2752B',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 246,
        origin: [200, 206],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [0.707, -0.25],
                    [0.707, 0.707],
                    [-0.707, 0.707],
                    [-0.707, -0.25],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0.707, 0.05],
                    [0.707, -0.25],
                    [-0.707, -0.25],
                    [-0.707, 0.05],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.707, -0.107],
                    [0.707, -0.107],
                    [0.707, 0.05],
                    [-0.707, 0.05],
                ],
                face: 'back',
            },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Fold the bottom edge up, a little below the middle.',
                he: 'קפלו את הקצה התחתון כלפי מעלה, מעט מתחת לאמצע.',
            },
            tip: {
                en: 'a valley fold',
                he: 'קיפול עמק',
            },
            diagram: {
                scale: 175,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.707, -0.707],
                            [0.707, -0.707],
                            [0.707, 0.707],
                            [-0.707, 0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'valley',
                        from: [-0.757, -0.25],
                        to: [0.757, -0.25],
                    },
                    {
                        kind: 'arrow',
                        from: [0, -0.666],
                        to: [0, 0.166],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the same edge back down. Make the new crease a little above the first one.',
                he: 'קפלו את אותו קצה בחזרה כלפי מטה. הקו החדש צריך להיות מעט מעל הקו הראשון.',
            },
            tip: {
                en: 'zig, then zag',
                he: 'זיג ואז זג',
            },
            diagram: {
                scale: 175,
                origin: [200, 190],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.707, -0.25],
                            [0.707, 0.707],
                            [-0.707, 0.707],
                            [-0.707, -0.25],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.707, 0.207],
                            [0.707, 0.207],
                            [0.707, -0.25],
                            [-0.707, -0.25],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [-0.757, 0.05], to: [0.757, 0.05] },
                    {
                        kind: 'arrow',
                        from: [0, 0.193],
                        to: [0, -0.093],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'The two creases lie close together and make a step in the paper.',
                he: 'שני הקווים קרובים זה לזה ויוצרים מדרגה בנייר.',
            },
            tip: {
                en: 'like a fan',
                he: 'כמו מניפה',
            },
            diagram: {
                scale: 246,
                origin: [200, 206],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.707, -0.25],
                            [0.707, 0.707],
                            [-0.707, 0.707],
                            [-0.707, -0.25],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.707, 0.05],
                            [0.707, -0.25],
                            [-0.707, -0.25],
                            [-0.707, 0.05],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.707, -0.107],
                            [0.707, -0.107],
                            [0.707, 0.05],
                            [-0.707, 0.05],
                        ],
                        face: 'back',
                    },
                ],
            },
        },
    ],
};
