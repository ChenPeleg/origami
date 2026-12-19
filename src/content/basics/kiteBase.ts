// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const kiteBase: Guide = {
    id: 'kite-base',
    kind: 'base',
    name: {
        en: 'Kite Base',
        he: 'בסיס עפיפון',
    },
    description: {
        en: 'The simplest base: two folds to the middle line.',
        he: 'הבסיס הפשוט ביותר: שני קיפולים אל קו האמצע.',
    },
    coverAlt: {
        en: 'A square of paper folded into a kite shape.',
        he: 'ריבוע נייר מקופל לצורת עפיפון.',
    },
    level: 1,
    sheets: 1,
    minutes: 1,
    tape: 'dots',
    paperColor: '#87AEBF',
    flapColor: '#699DB4',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 124,
        origin: [200, 150],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [0, 1],
                    [0.586, 0.414],
                    [0, -1],
                    [-0.586, 0.414],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0, -1],
                    [0, 0.414],
                    [-0.586, 0.414],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0.586, 0.414],
                    [0, 0.414],
                    [0, -1],
                ],
                face: 'front',
            },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the paper with one corner pointing at you, colored side down. Fold it in half side to side, then open it again.',
                he: 'הניחו את הנייר כשפינה אחת פונה אליכם והצד הצבעוני למטה. קפלו אותו לחצי מצד לצד ופתחו שוב.',
            },
            tip: {
                en: 'just a guide line',
                he: 'רק קו עזר',
            },
            diagram: {
                scale: 118,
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
                    { kind: 'valley', from: [0, -1.05], to: [0, 1.05] },
                    {
                        kind: 'arrow',
                        from: [-0.88, 0],
                        to: [0.88, 0],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both lower edges to the middle line.',
                he: 'קפלו את שתי הצלעות התחתונות אל קו האמצע.',
            },
            tip: {
                en: 'like a kite',
                he: 'כמו עפיפון',
            },
            diagram: {
                scale: 118,
                origin: [200, 147],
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
                    { kind: 'crease', from: [0, 0.96], to: [0, -0.96] },
                    {
                        kind: 'valley',
                        from: [0.019, -1.046],
                        to: [-0.605, 0.46],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.915, -0.035],
                        to: [-0.035, 0.329],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.019, -1.046],
                        to: [0.605, 0.46],
                    },
                    {
                        kind: 'arrow',
                        from: [0.915, -0.035],
                        to: [0.035, 0.329],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'The kite base is ready.',
                he: 'בסיס העפיפון מוכן.',
            },
            tip: {
                en: 'it looks like a kite',
                he: 'נראה כמו עפיפון',
            },
            diagram: {
                scale: 124,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [0.586, 0.414],
                            [0, -1],
                            [-0.586, 0.414],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0, 0.414],
                            [-0.586, 0.414],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.586, 0.414],
                            [0, 0.414],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                ],
            },
        },
    ],
};
