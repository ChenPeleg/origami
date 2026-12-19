// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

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
    paperColor: '#C98A3D',
    flapColor: '#B2752B',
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
        {
            instruction: {
                en: 'Place the paper with one corner pointing at you, colored side down. Fold it in half side to side, then open it again.',
                he: 'הניחו את הנייר כשפינה אחת פונה אליכם והצד הצבעוני למטה. קפלו אותו לחצי מצד לצד ופתחו שוב.',
            },
            tip: {
                en: 'just a guide line',
                he: 'רק קו עזר',
            },
            baseId: 'kite-base',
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
            baseId: 'kite-base',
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
                en: 'Open the two layers a little. Push the point up between them, along the same crease, and press flat.',
                he: 'פתחו מעט את שתי השכבות. דחפו את הקצה כלפי מעלה ביניהן, לאורך אותו קו, והשטיחו.',
            },
            tip: {
                en: 'the spine turns inside out',
                he: 'הגב מתהפך פנימה',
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
