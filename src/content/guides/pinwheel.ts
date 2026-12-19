// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const pinwheel: Guide = {
    id: 'pinwheel',
    name: {
        en: 'Pinwheel',
        he: 'שבשבת',
    },
    description: {
        en: 'Four sails from one sheet. Pin it to a stick and blow.',
        he: 'ארבעה מפרשים מדף אחד. חברו למקל בסיכה ונשפו.',
    },
    coverAlt: {
        en: 'A folded paper pinwheel with four pointed sails.',
        he: 'שבשבת מנייר מקופל עם ארבעה מפרשים מחודדים.',
    },
    level: 1,
    sheets: 1,
    minutes: 6,
    tape: 'dots',
    paperColor: '#E0607E',
    flapColor: '#C94C6A',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 175,
        origin: [200, 150],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [-0.354, -0.354],
                    [0.354, -0.354],
                    [0.354, 0.354],
                    [-0.354, 0.354],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0.354, -0.354],
                    [0.354, 0.354],
                    [0, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.354, -0.354],
                    [-0.354, 0.354],
                    [0, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.354, 0.354],
                    [0.354, 0.354],
                    [0, 0],
                    [-0.707, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.354, -0.354],
                    [0.354, -0.354],
                    [0.707, 0],
                    [0, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0.354, 0.354],
                    [0, 0],
                    [0, 0.707],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [-0.354, -0.354],
                    [0, 0],
                    [0, -0.707],
                ],
                face: 'flap',
            },
            { kind: 'dot', at: [0, 0] },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Make the windmill base.',
                he: 'הכינו בסיס שבשבת.',
            },
            tip: {
                en: 'points left and right',
                he: 'הקצוות לצדדים',
            },
            baseId: 'windmill-base',
            diagram: {
                scale: 246,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0.354, -0.354],
                            [0.354, 0.354],
                            [-0.354, 0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, -0.354],
                            [0.354, 0.354],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [-0.354, 0.354],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [0.354, 0.354],
                            [0.707, 0],
                            [-0.707, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0.354, -0.354],
                            [0.707, 0],
                            [-0.707, 0],
                        ],
                        face: 'front',
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the top right point up, and the bottom left point down.',
                he: 'קפלו את הקצה הימני העליון כלפי מעלה, ואת הקצה השמאלי התחתון כלפי מטה.',
            },
            tip: {
                en: 'top flaps only',
                he: 'רק הדשים העליונים',
            },
            diagram: {
                scale: 192,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0.354, -0.354],
                            [0.354, 0.354],
                            [-0.354, 0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, -0.354],
                            [0.354, 0.354],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [-0.354, 0.354],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [0.354, 0.354],
                            [0.707, 0],
                            [-0.707, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0.354, -0.354],
                            [0.707, 0],
                            [-0.707, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [-0.035, -0.035],
                        to: [0.389, 0.389],
                    },
                    {
                        kind: 'arrow',
                        from: [0.643, 0.021],
                        to: [0.021, 0.643],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.389, -0.389],
                        to: [0.035, 0.035],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.643, -0.021],
                        to: [-0.021, -0.643],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Pin the center to a stick, not too tight, and blow.',
                he: 'חברו את המרכז למקל בסיכה, לא חזק מדי, ונשפו.',
            },
            tip: {
                en: 'ask an adult for the pin',
                he: 'בקשו עזרה ממבוגר',
            },
            diagram: {
                scale: 175,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0.354, -0.354],
                            [0.354, 0.354],
                            [-0.354, 0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, -0.354],
                            [0.354, 0.354],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [-0.354, 0.354],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [0.354, 0.354],
                            [0, 0],
                            [-0.707, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0.354, -0.354],
                            [0.707, 0],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [0, 0],
                            [0, 0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0, 0],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    { kind: 'dot', at: [0, 0] },
                ],
            },
        },
    ],
};
