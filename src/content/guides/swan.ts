// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';
import { kiteBase } from '../basics/kiteBase';
import { stepsOfBase } from '../basics/stepsOfBase';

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
    paperColor: '#AFC1D6',
    flapColor: '#98ADC6',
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
        ...stepsOfBase(kiteBase),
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
                en: 'Turn the paper so the long point is on the right. Fold the point up, press hard, and open it again.',
                he: 'סובבו את הנייר כך שהקצה הארוך יהיה מימין. קפלו את הקצה כלפי מעלה, הדקו היטב ופתחו שוב.',
            },
            tip: {
                en: 'this crease will be the neck',
                he: 'הקו הזה יהיה הצוואר',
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
                en: 'Open the two layers a little, and push the point up between them along that crease. Halfway, it looks like this. Push it all the way up, and press flat.',
                he: 'פתחו מעט את שתי השכבות, ודחפו את הקצה כלפי מעלה ביניהן, לאורך אותו קו. באמצע הקיפול זה נראה כך. דחפו עד למעלה והשטיחו.',
            },
            tip: {
                en: 'an inside reverse fold',
                he: 'קיפול הפוך פנימי',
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
                en: 'Make the head in the same way: fold the tip over, open it again, and push it down between the layers.',
                he: 'צרו את הראש באותו אופן: קפלו את הקצה, פתחו שוב, ודחפו אותו כלפי מטה בין השכבות.',
            },
            tip: {
                en: 'same fold as the neck',
                he: 'אותו קיפול כמו הצוואר',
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
