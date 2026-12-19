// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const swan: Guide = {
    id: 'swan',
    name: {
        en: 'Swan',
        he: 'ברבור',
    },
    description: {
        en: 'A graceful swan with a long neck. Learn your first reverse fold.',
        he: 'ברבור עדין עם צוואר ארוך. כאן לומדים את הקיפול ההפוך הראשון.',
    },
    coverAlt: {
        en: 'A folded paper swan with a raised neck and a small head.',
        he: 'ברבור מנייר מקופל עם צוואר זקוף וראש קטן.',
    },
    level: 1,
    sheets: 1,
    minutes: 5,
    tape: 'dots',
    paperColor: '#9DB7D5',
    flapColor: '#86A3C5',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 235,
        origin: [261, 233],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [0.244, 0.656],
                    [0.478, 0.589],
                    [0.33, 0.706],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0.399, 0.249],
                    [0.33, 0.706],
                    [0.244, 0.656],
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
                en: 'flaps stay outside',
                he: 'הדשים נשארים בחוץ',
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
                en: 'Turn the paper so the long point is on the right. Push the point up between the two layers to make the neck.',
                he: 'סובבו את הנייר כך שהקצה הארוך יהיה מימין. דחפו את הקצה כלפי מעלה, בין שתי השכבות, כדי ליצור צוואר.',
            },
            tip: {
                en: 'an inside reverse fold',
                he: 'קיפול הפוך פנימי',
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
                en: 'Push the tip down in the same way to make the head.',
                he: 'דחפו את הקצה כלפי מטה באותו אופן כדי ליצור ראש.',
            },
            tip: {
                en: 'just a small one',
                he: 'ממש קטן',
            },
            diagram: {
                scale: 174,
                origin: [247, 228],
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
                    { kind: 'valley', from: [0.2, 0.631], to: [0.374, 0.731] },
                    {
                        kind: 'arrow',
                        from: [0.301, 0.867],
                        to: [0.455, 0.6],
                        bend: 0.4,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Open the bottom a little so the swan can stand.',
                he: 'פתחו מעט את התחתית כדי שהברבור יעמוד.',
            },
            tip: {
                en: 'make a family',
                he: 'אפשר ליצור משפחה',
            },
            diagram: {
                scale: 235,
                origin: [261, 233],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.244, 0.656],
                            [0.478, 0.589],
                            [0.33, 0.706],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.399, 0.249],
                            [0.33, 0.706],
                            [0.244, 0.656],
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
