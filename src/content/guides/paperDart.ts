// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const paperDart: Guide = {
    id: 'paper-dart',
    name: {
        en: 'Paper Dart',
        he: 'מטוס חץ',
    },
    description: {
        en: 'The best-known paper plane. It flies fast and straight.',
        he: 'מטוס הנייר המוכר ביותר. טס מהר וישר.',
    },
    coverAlt: {
        en: 'A long, narrow paper plane seen from above.',
        he: 'מטוס נייר צר וארוך במבט מלמעלה.',
    },
    level: 1,
    sheets: 1,
    minutes: 3,
    tape: 'dots',
    paperColor: '#A4C198',
    flapColor: '#8BAF7C',
    requirementKeys: ['ציוד_דף_מלבני', 'ציוד_שולחן'],
    cover: {
        scale: 204,
        origin: [220, 150],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [-0.95, 0],
                    [0.75, 0],
                    [0.75, 0.42],
                    [0.5, 0.42],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.95, 0],
                    [0.75, 0],
                    [0.75, -0.42],
                    [0.5, -0.42],
                ],
                face: 'flap',
            },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the sheet upright, colored side down. Fold it in half the long way, then open it again.',
                he: 'הניחו את הדף לאורך, הצד הצבעוני למטה. קפלו אותו לחצי לאורך ופתחו שוב.',
            },
            tip: {
                en: 'just a guide line',
                he: 'רק קו עזר',
            },
            diagram: {
                scale: 137,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.6, -0.85],
                            [0.6, -0.85],
                            [0.6, 0.85],
                            [-0.6, 0.85],
                        ],
                        face: 'back',
                    },
                    { kind: 'valley', from: [0, -0.9], to: [0, 0.9] },
                    {
                        kind: 'arrow',
                        from: [-0.5, -0.1],
                        to: [0.5, -0.1],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both top corners to the middle line.',
                he: 'קפלו את שתי הפינות העליונות אל קו האמצע.',
            },
            tip: {
                en: 'keep the point sharp',
                he: 'לשמור על קצה חד',
            },
            diagram: {
                scale: 137,
                origin: [200, 152],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.6, -0.85],
                            [0.6, -0.85],
                            [0.6, 0.85],
                            [-0.6, 0.85],
                        ],
                        face: 'back',
                    },
                    { kind: 'crease', from: [0, -0.81], to: [0, 0.81] },
                    {
                        kind: 'valley',
                        from: [0.035, 0.885],
                        to: [-0.635, 0.215],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.564, 0.814],
                        to: [-0.036, 0.286],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.035, 0.885],
                        to: [0.635, 0.215],
                    },
                    {
                        kind: 'arrow',
                        from: [0.564, 0.814],
                        to: [0.036, 0.286],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both sloping edges to the middle line.',
                he: 'קפלו את שני הקצוות האלכסוניים אל קו האמצע.',
            },
            tip: {
                en: 'even narrower',
                he: 'עוד יותר צר',
            },
            diagram: {
                scale: 137,
                origin: [200, 153],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.6, -0.85],
                            [0.6, -0.85],
                            [0.6, 0.25],
                            [0, 0.85],
                            [-0.6, 0.25],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.85],
                            [0, 0.25],
                            [-0.6, 0.25],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.6, 0.25],
                            [0, 0.25],
                            [0, 0.85],
                        ],
                        face: 'flap',
                    },
                    { kind: 'crease', from: [0, -0.81], to: [0, 0.21] },
                    {
                        kind: 'valley',
                        from: [0.019, 0.896],
                        to: [-0.619, -0.645],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.564, 0.235],
                        to: [-0.036, 0.016],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.019, 0.896],
                        to: [0.619, -0.645],
                    },
                    {
                        kind: 'arrow',
                        from: [0.564, 0.235],
                        to: [0.036, 0.016],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the plane in half, with the left side going behind.',
                he: 'קפלו את המטוס לחצי, כשהצד השמאלי הולך לאחור.',
            },
            tip: {
                en: 'flaps stay outside',
                he: 'הדשים נשארים בחוץ',
            },
            diagram: {
                scale: 137,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.6, -0.85],
                            [0.6, -0.85],
                            [0.6, -0.599],
                            [0, 0.85],
                            [-0.6, -0.599],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.85],
                            [0, 0.001],
                            [-0.6, -0.599],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.6, -0.599],
                            [0, 0.001],
                            [0, 0.85],
                        ],
                        face: 'flap',
                    },
                    { kind: 'mountain', from: [0, -0.9], to: [0, 0.9] },
                    {
                        kind: 'arrowBehind',
                        from: [-0.505, -0.557],
                        to: [0.505, -0.557],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the front wing over to the left.',
                he: 'קפלו את הכנף הקדמית שמאלה.',
            },
            tip: {
                en: 'edge to edge',
                he: 'קצה לקצה',
            },
            diagram: {
                scale: 137,
                origin: [160, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.85],
                            [0.6, -0.85],
                            [0.6, -0.599],
                            [0, 0.85],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.6, -0.599],
                            [0, 0.001],
                            [0, 0.85],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [-0.01, 0.899],
                        to: [0.348, -0.899],
                    },
                    {
                        kind: 'arrow',
                        from: [0.561, -0.557],
                        to: [0.02, -0.665],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the back wing the same way, behind.',
                he: 'קפלו את הכנף האחורית באותו אופן, לאחור.',
            },
            tip: {
                en: 'both wings the same',
                he: 'שתי כנפיים זהות',
            },
            diagram: {
                scale: 134,
                origin: [160, 147],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.6, -0.85],
                            [0, -0.85],
                            [0, 0.85],
                            [0.6, -0.599],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.85],
                            [0.338, -0.85],
                            [0, 0.85],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.338, -0.85],
                            [0.096, -0.95],
                            [0, -0.718],
                            [0, 0.85],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'mountain',
                        from: [-0.01, 0.899],
                        to: [0.348, -0.899],
                    },
                    {
                        kind: 'arrowBehind',
                        from: [0.541, -0.489],
                        to: [0.013, -0.594],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Open both wings until they are level. Hold it underneath and throw.',
                he: 'פתחו את שתי הכנפיים עד שיהיו ישרות. החזיקו מלמטה וזרקו.',
            },
            tip: {
                en: 'never at a face!',
                he: 'לא לזרוק לפנים!',
            },
            diagram: {
                scale: 204,
                origin: [220, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.95, 0],
                            [0.75, 0],
                            [0.75, 0.42],
                            [0.5, 0.42],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.95, 0],
                            [0.75, 0],
                            [0.75, -0.42],
                            [0.5, -0.42],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
    ],
};
