// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';
import { kiteBase } from './kiteBase';
import { stepsOfBase } from './stepsOfBase';

export const insideReverseFold: Guide = {
    id: 'inside-reverse-fold',
    kind: 'fold',
    name: {
        en: 'Inside Reverse Fold',
        he: 'קיפול הפוך פנימי',
    },
    description: {
        en: 'Push a point in between its two layers. It makes necks, heads and tails.',
        he: 'דוחפים קצה פנימה, בין שתי השכבות שלו. כך יוצרים צוואר, ראש וזנב.',
    },
    coverAlt: {
        en: 'A folded paper point that turns up from between its own layers.',
        he: 'קצה נייר מקופל שפונה כלפי מעלה מתוך השכבות שלו.',
    },
    level: 1,
    sheets: 1,
    minutes: 3,
    tape: 'bands',
    paperColor: '#CFAB80',
    flapColor: '#C8985E',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 248,
        origin: [275, 261],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [0.399, 0.249],
                    [0.303, 0.893],
                    [0.08, 0],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [-1, 0],
                    [-0.414, 0.586],
                    [0.399, 0.249],
                    [0.08, 0],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [-0.414, 0.586],
                    [-0.414, 0],
                    [0.08, 0],
                    [0.399, 0.249],
                ],
                face: 'front',
            },
        ],
    },
    steps: [
        ...stepsOfBase(kiteBase),
        {
            instruction: {
                en: 'Fold the kite in half, with the left side going behind.',
                he: 'קפלו את העפיפון לחצי, כשהצד השמאלי הולך לאחור.',
            },
            tip: {
                en: 'a long point to practice on',
                he: 'קצה ארוך להתאמן עליו',
            },
            diagram: {
                scale: 118,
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
                    { kind: 'mountain', from: [0, -1.05], to: [0, 1.05] },
                    {
                        kind: 'arrowBehind',
                        from: [-0.515, 0.365],
                        to: [0.515, 0.365],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn the paper so the long point is on the right. Fold the point up, press hard, and open it again.',
                he: 'סובבו את הנייר כך שהקצה הארוך יהיה מימין. קפלו את הקצה כלפי מעלה, הדקו היטב ופתחו שוב.',
            },
            tip: {
                en: 'this crease will guide you',
                he: 'הקו הזה ינחה אתכם',
            },
            diagram: {
                scale: 174,
                origin: [200, 217],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-1, 0],
                            [-0.414, 0.586],
                            [1, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.414, 0.586],
                            [-0.414, 0],
                            [1, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [0.041, -0.031],
                        to: [0.438, 0.28],
                    },
                    {
                        kind: 'arrow',
                        from: [0.909, 0.015],
                        to: [0.295, 0.8],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Open the two layers a little, and push the point up between them along the same crease. Halfway, it looks like this. Push it all the way up, and press flat.',
                he: 'פתחו מעט את שתי השכבות, ודחפו את הקצה כלפי מעלה ביניהן, לאורך אותו קו. באמצע הקיפול זה נראה כך. דחפו עד למעלה והשטיחו.',
            },
            tip: {
                en: 'the spine turns inside out',
                he: 'הגב מתהפך פנימה',
            },
            diagram: {
                scale: 174,
                origin: [231, 201],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.077, -0.012],
                            [-0.4, 0.061],
                            [-0.516, 0.121],
                            [0.336, -0.034],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.966, 0.148],
                            [0.077, -0.012],
                            [0.336, -0.034],
                            [-0.516, 0.121],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.077, -0.012],
                            [0.608, 0.511],
                            [0.336, -0.034],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.608, 0.511],
                            [0.077, -0.012],
                            [0.336, -0.034],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.077, -0.012],
                            [0.608, 0.511],
                            [0.435, 0.178],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.435, 0.178],
                            [0.608, 0.511],
                            [0.077, -0.012],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.966, 0.148],
                            [-0.284, 0.619],
                            [0.435, 0.178],
                            [0.077, -0.012],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.284, 0.619],
                            [-0.4, 0.061],
                            [0.077, -0.012],
                            [0.435, 0.178],
                        ],
                        face: 'front',
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'The point now comes out from between the two layers.',
                he: 'עכשיו הקצה יוצא מבין שתי השכבות.',
            },
            tip: {
                en: 'a neck for a swan',
                he: 'צוואר לברבור',
            },
            diagram: {
                scale: 248,
                origin: [275, 261],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.399, 0.249],
                            [0.303, 0.893],
                            [0.08, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-1, 0],
                            [-0.414, 0.586],
                            [0.399, 0.249],
                            [0.08, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.414, 0.586],
                            [-0.414, 0],
                            [0.08, 0],
                            [0.399, 0.249],
                        ],
                        face: 'front',
                    },
                ],
            },
        },
    ],
};
