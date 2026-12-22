// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';
import { kiteBase } from './kiteBase';
import { stepsOfBase } from './stepsOfBase';

export const outsideReverseFold: Guide = {
    id: 'outside-reverse-fold',
    kind: 'fold',
    name: {
        en: 'Outside Reverse Fold',
        he: 'קיפול הפוך חיצוני',
    },
    description: {
        en: 'Wrap a point around the outside of the paper, like turning back a hood.',
        he: 'עוטפים את הנייר מבחוץ עם הקצה, כמו קפוצ׳ון שמופשל לאחור.',
    },
    coverAlt: {
        en: 'A folded paper point that wraps around the outside of the paper.',
        he: 'קצה נייר מקופל שעוטף את הנייר מבחוץ.',
    },
    level: 2,
    sheets: 1,
    minutes: 3,
    tape: 'stripes',
    paperColor: '#CFAB80',
    flapColor: '#C8985E',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 213,
        origin: [120, 149],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [1, 0],
                    [0.414, -0.586],
                    [-0.07, -0.385],
                    [-0.25, 0],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0.414, -0.586],
                    [0.414, 0],
                    [-0.25, 0],
                    [-0.07, -0.385],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.07, -0.385],
                    [0.232, 0.575],
                    [-0.25, 0],
                ],
                face: 'flap',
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
                en: 'Turn the paper so the long point is on the left and the closed edge is on top. Fold the point up and back, press hard, and open it again.',
                he: 'סובבו את הנייר כך שהקצה הארוך יהיה משמאל והצלע הסגורה למעלה. קפלו את הקצה למעלה ולאחור, הדקו היטב ופתחו שוב.',
            },
            tip: {
                en: 'this crease will guide you',
                he: 'הקו הזה ינחה אתכם',
            },
            diagram: {
                scale: 174,
                origin: [200, 141],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [1, 0],
                            [0.414, -0.586],
                            [-1, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.414, -0.586],
                            [0.414, 0],
                            [-1, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [-0.271, 0.045],
                        to: [-0.049, -0.43],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.899, -0.023],
                        to: [0.185, 0.482],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Open the two layers wide from below, and turn the point back over the outside of both, along the same crease. Halfway, it looks like this. Press flat.',
                he: 'פתחו לרווחה את שתי השכבות מלמטה, והפכו את הקצה לאחור מעל שתיהן מבחוץ, לאורך אותו קו. באמצע הקיפול זה נראה כך. השטיחו.',
            },
            tip: {
                en: 'one layer on each side',
                he: 'שכבה אחת בכל צד',
            },
            diagram: {
                scale: 174,
                origin: [137, 147],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.241, 0.037],
                            [-0.017, 0.587],
                            [0.008, -0.029],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.017, 0.587],
                            [-0.241, 0.037],
                            [0.008, -0.029],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.241, 0.037],
                            [0.4, -0.061],
                            [0.516, -0.121],
                            [0.008, -0.029],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.966, -0.148],
                            [-0.241, 0.037],
                            [0.008, -0.029],
                            [0.516, -0.121],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.966, -0.148],
                            [0.284, -0.619],
                            [-0.144, -0.356],
                            [-0.241, 0.037],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.284, -0.619],
                            [0.4, -0.061],
                            [-0.241, 0.037],
                            [-0.144, -0.356],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.241, 0.037],
                            [-0.017, 0.587],
                            [-0.144, -0.356],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.144, -0.356],
                            [-0.017, 0.587],
                            [-0.241, 0.037],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'The point now covers both layers from the outside.',
                he: 'עכשיו הקצה מכסה את שתי השכבות מבחוץ.',
            },
            tip: {
                en: 'like a hood',
                he: 'כמו קפוצ׳ון',
            },
            diagram: {
                scale: 213,
                origin: [120, 149],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [1, 0],
                            [0.414, -0.586],
                            [-0.07, -0.385],
                            [-0.25, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.414, -0.586],
                            [0.414, 0],
                            [-0.25, 0],
                            [-0.07, -0.385],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.07, -0.385],
                            [0.232, 0.575],
                            [-0.25, 0],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
    ],
};
