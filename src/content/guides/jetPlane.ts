// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const jetPlane: Guide = {
    id: 'jet-plane',
    name: {
        en: 'Jet Plane',
        he: 'מטוס סילון',
    },
    description: {
        en: 'A short, wide plane with a heavy nose, from a square sheet.',
        he: 'מטוס קצר ורחב עם חרטום כבד, מדף מרובע.',
    },
    coverAlt: {
        en: 'A wide paper plane with a pointed nose, seen from above.',
        he: 'מטוס נייר רחב עם חרטום מחודד, במבט מלמעלה.',
    },
    level: 1,
    sheets: 1,
    minutes: 5,
    tape: 'stripes',
    paperColor: '#94AECB',
    flapColor: '#7998BC',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 210,
        origin: [200, 100],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [0, 0.354],
                    [0.555, -0.478],
                    [0.485, -0.825],
                    [0, -0.728],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0.354],
                    [-0.555, -0.478],
                    [-0.485, -0.825],
                    [0, -0.728],
                ],
                face: 'flap',
            },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the paper colored side down. Fold it in half from side to side, then open it again.',
                he: 'הניחו את הנייר כשהצד הצבעוני למטה. קפלו אותו לחצי מצד לצד ופתחו שוב.',
            },
            tip: {
                en: 'this marks the middle',
                he: 'כך מסמנים את האמצע',
            },
            diagram: {
                scale: 163,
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
                    { kind: 'valley', from: [0, -0.757], to: [0, 0.757] },
                    {
                        kind: 'arrow',
                        from: [-0.58, -0.1],
                        to: [0.58, -0.1],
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
                en: 'like a roof',
                he: 'כמו גג',
            },
            diagram: {
                scale: 163,
                origin: [200, 153],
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
                    { kind: 'crease', from: [0, -0.667], to: [0, 0.667] },
                    {
                        kind: 'valley',
                        from: [0.035, 0.742],
                        to: [-0.742, -0.035],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.665, 0.665],
                        to: [-0.042, 0.042],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.035, 0.742],
                        to: [0.742, -0.035],
                    },
                    {
                        kind: 'arrow',
                        from: [0.665, 0.665],
                        to: [0.042, 0.042],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the point down to the bottom of the triangle.',
                he: 'קפלו את הקצה המחודד כלפי מטה, אל תחתית המשולש.',
            },
            tip: {
                en: 'a heavy nose',
                he: 'חרטום כבד',
            },
            diagram: {
                scale: 163,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.707, -0.707],
                            [0.707, -0.707],
                            [0.707, 0],
                            [0, 0.707],
                            [-0.707, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.707],
                            [0, 0],
                            [-0.707, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.707, 0],
                            [0, 0],
                            [0, 0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [-0.404, 0.354],
                        to: [0.404, 0.354],
                    },
                    {
                        kind: 'arrow',
                        from: [0, 0.665],
                        to: [0, 0.042],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn the paper over, from side to side.',
                he: 'הפכו את הנייר, מצד לצד.',
            },
            tip: {
                en: 'the plain side is up',
                he: 'הצד החלק למעלה',
            },
            diagram: {
                scale: 163,
                origin: [200, 134],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.707, -0.707],
                            [0.707, -0.707],
                            [0.707, 0],
                            [0.354, 0.354],
                            [-0.354, 0.354],
                            [-0.707, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [0, 0],
                            [-0.707, 0],
                            [-0.354, 0.354],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.707, 0],
                            [0, 0],
                            [0, 0.354],
                            [0.354, 0.354],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [0, 0],
                            [-0.354, 0.354],
                        ],
                        face: 'flap',
                    },
                    { kind: 'turnOver', at: [0, 0.514] },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the plane in half along the middle line.',
                he: 'קפלו את המטוס לחצי לאורך קו האמצע.',
            },
            tip: {
                en: 'edge to edge',
                he: 'קצה לקצה',
            },
            diagram: {
                scale: 163,
                origin: [200, 121],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.707, -0.707],
                            [-0.707, -0.707],
                            [-0.707, 0],
                            [-0.354, 0.354],
                            [0.354, 0.354],
                            [0.707, 0],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [0, -0.757], to: [0, 0.404] },
                    {
                        kind: 'arrow',
                        from: [-0.5, -0.4],
                        to: [0.5, -0.4],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the top corner of the front layer down, along a slanted line that starts at the nose.',
                he: 'קפלו את הפינה העליונה של השכבה הקדמית כלפי מטה, לאורך קו אלכסוני שמתחיל בחרטום.',
            },
            tip: {
                en: 'front layer only',
                he: 'רק השכבה הקדמית',
            },
            diagram: {
                scale: 163,
                origin: [142, 124],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.707],
                            [0.707, -0.707],
                            [0.707, 0],
                            [0.354, 0.354],
                            [0, 0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.707, 0],
                            [0, 0],
                            [0, 0.354],
                            [0.354, 0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [0, 0],
                            [0, 0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [-0.035, 0.389],
                        to: [0.742, -0.389],
                    },
                    {
                        kind: 'arrow',
                        from: [0.48, 0.2],
                        to: [0.2, -0.1],
                        bend: -0.25,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the back layer the same way, behind.',
                he: 'קפלו את השכבה האחורית באותו אופן, לאחור.',
            },
            tip: {
                en: 'a sharp nose again',
                he: 'שוב חרטום מחודד',
            },
            diagram: {
                scale: 163,
                origin: [142, 124],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.707, -0.707],
                            [0, -0.707],
                            [0, 0.354],
                            [0.354, 0.354],
                            [0.707, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.707],
                            [0.707, -0.707],
                            [0.707, -0.354],
                            [0, 0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.707, -0.354],
                            [0.354, -0.354],
                            [0, 0],
                            [0, 0.354],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'mountain',
                        from: [-0.035, 0.389],
                        to: [0.742, -0.389],
                    },
                    {
                        kind: 'arrowBehind',
                        from: [0.48, 0.2],
                        to: [0.2, -0.1],
                        bend: -0.25,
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
                en: 'start at the nose',
                he: 'מתחילים מהחרטום',
            },
            diagram: {
                scale: 163,
                origin: [155, 121],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.707],
                            [0.707, -0.707],
                            [0.707, -0.354],
                            [0, 0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.707, -0.354],
                            [0.354, -0.354],
                            [0, 0],
                            [0, 0.354],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [-0.01, 0.403],
                        to: [0.222, -0.756],
                    },
                    {
                        kind: 'arrow',
                        from: [0.6, -0.45],
                        to: [-0.15, -0.6],
                        bend: -0.25,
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
                scale: 163,
                origin: [173, 110],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.707, -0.707],
                            [0, -0.707],
                            [0, 0.354],
                            [0.707, -0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.212, -0.707],
                            [-0.245, -0.897],
                            [-0.381, -0.571],
                            [0, 0.354],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'mountain',
                        from: [-0.01, 0.403],
                        to: [0.222, -0.756],
                    },
                    {
                        kind: 'arrowBehind',
                        from: [0.6, -0.45],
                        to: [-0.15, -0.6],
                        bend: -0.25,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Open both wings until they are level. Hold the plane underneath and throw.',
                he: 'פתחו את שתי הכנפיים עד שיהיו ישרות. החזיקו את המטוס מלמטה וזרקו.',
            },
            tip: {
                en: 'never at a face!',
                he: 'לא לזרוק לפנים!',
            },
            diagram: {
                scale: 210,
                origin: [200, 100],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [0.555, -0.478],
                            [0.485, -0.825],
                            [0, -0.728],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [-0.555, -0.478],
                            [-0.485, -0.825],
                            [0, -0.728],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
    ],
};
