// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const squashFold: Guide = {
    id: 'squash-fold',
    kind: 'fold',
    name: {
        en: 'Squash Fold',
        he: 'קיפול מעיכה',
    },
    description: {
        en: 'Open a flap and press it flat into a new shape.',
        he: 'פותחים דש ומשטיחים אותו לצורה חדשה.',
    },
    coverAlt: {
        en: 'A folded paper shape with two flaps squashed into triangles.',
        he: 'צורת נייר מקופלת עם שני דשים שהושטחו למשולשים.',
    },
    level: 1,
    sheets: 1,
    minutes: 3,
    tape: 'dots',
    paperColor: '#CFAB80',
    flapColor: '#C8985E',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 246,
        origin: [200, 63],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [-0.354, 0],
                    [0.354, 0],
                    [0.707, -0.354],
                    [0.707, -0.707],
                    [-0.707, -0.707],
                    [-0.707, -0.354],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [-0.354, 0],
                    [0.354, 0],
                    [0.354, -0.707],
                    [-0.354, -0.707],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0.354, 0],
                    [0.354, -0.707],
                    [0, -0.707],
                    [0, -0.354],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [-0.354, 0],
                    [-0.354, -0.707],
                    [0, -0.707],
                    [0, -0.354],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0.354, 0],
                    [0, -0.354],
                    [0.707, -0.354],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.354, 0],
                    [0, -0.354],
                    [-0.707, -0.354],
                ],
                face: 'front',
            },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the paper colored side up. Fold the top half behind.',
                he: 'הניחו את הנייר כשהצד הצבעוני למעלה. קפלו את החצי העליון לאחור.',
            },
            tip: {
                en: 'a mountain fold',
                he: 'זה קיפול הר',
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
                        face: 'front',
                    },
                    { kind: 'mountain', from: [-0.757, 0], to: [0.757, 0] },
                    {
                        kind: 'arrowBehind',
                        from: [0.082, 0.643],
                        to: [0.082, -0.643],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both sides in so they meet in the middle.',
                he: 'קפלו את שני הצדדים פנימה, כך שייפגשו באמצע.',
            },
            tip: {
                en: 'like two doors',
                he: 'כמו שתי דלתות',
            },
            diagram: {
                scale: 246,
                origin: [200, 63],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.707, -0.707],
                            [0.707, -0.707],
                            [0.707, 0],
                            [-0.707, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [-0.354, -0.757],
                        to: [-0.354, 0.05],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.675, -0.354],
                        to: [-0.032, -0.354],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [0.354, -0.757],
                        to: [0.354, 0.05],
                    },
                    {
                        kind: 'arrow',
                        from: [0.675, -0.354],
                        to: [0.032, -0.354],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the top inner corner of each door out to its side edge, press, and open it again.',
                he: 'קפלו את הפינה הפנימית העליונה של כל דלת אל הקצה הצדדי שלה, הדקו ופתחו שוב.',
            },
            tip: {
                en: 'only guide lines',
                he: 'רק קווי עזר',
            },
            diagram: {
                scale: 246,
                origin: [200, 67],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.707],
                            [0.354, -0.707],
                            [0.354, 0],
                            [-0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.707],
                            [0, -0.707],
                            [0, 0],
                            [-0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.707],
                            [0.354, -0.707],
                            [0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [0.389, 0.035],
                        to: [-0.035, -0.389],
                    },
                    {
                        kind: 'arrow',
                        from: [0.03, -0.04],
                        to: [0.31, -0.31],
                        bend: -0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.389, 0.035],
                        to: [0.035, -0.389],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.03, -0.04],
                        to: [-0.31, -0.31],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Open the pocket of each door: pull its top layer out to the side.',
                he: 'פתחו את הכיס של כל דלת: משכו את השכבה העליונה שלה הצידה.',
            },
            tip: {
                en: 'both doors together',
                he: 'שתי הדלתות יחד',
            },
            diagram: {
                scale: 246,
                origin: [200, 63],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.707],
                            [0.354, -0.707],
                            [0.354, 0],
                            [-0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.707],
                            [0, -0.707],
                            [0, 0],
                            [-0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.707],
                            [0.354, -0.707],
                            [0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'crease',
                        from: [-0.325, -0.028],
                        to: [-0.028, -0.325],
                    },
                    {
                        kind: 'crease',
                        from: [0.028, -0.325],
                        to: [0.325, -0.028],
                    },
                    {
                        kind: 'arrow',
                        from: [0.05, -0.55],
                        to: [0.62, -0.55],
                        bend: -0.25,
                    },
                    {
                        kind: 'arrow',
                        from: [-0.05, -0.55],
                        to: [-0.62, -0.55],
                        bend: 0.25,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Halfway, it looks like this. Press the top corners flat into two triangles.',
                he: 'באמצע הקיפול זה נראה כך. השטיחו את הפינות העליונות לשני משולשים.',
            },
            tip: {
                en: 'a squash fold',
                he: 'קיפול מעיכה',
            },
            diagram: {
                scale: 241,
                origin: [200, 65],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.707],
                            [0.354, -0.707],
                            [0.354, 0],
                            [-0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0],
                            [-0.354, -0.707],
                            [0, -0.707],
                            [0, -0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0],
                            [-0.53, -0.354],
                            [-0.53, -0.707],
                            [-0.354, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0],
                            [-0.212, -0.212],
                            [-0.53, -0.354],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0],
                            [0, -0.354],
                            [-0.212, -0.212],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0],
                            [0.354, -0.707],
                            [0, -0.707],
                            [0, -0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0],
                            [0.53, -0.354],
                            [0.53, -0.707],
                            [0.354, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0],
                            [0.212, -0.212],
                            [0.53, -0.354],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0],
                            [0, -0.354],
                            [0.212, -0.212],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'arrow',
                        from: [0.46, -0.12],
                        to: [0.72, -0.28],
                        bend: 0.3,
                    },
                    {
                        kind: 'arrow',
                        from: [-0.46, -0.12],
                        to: [-0.72, -0.28],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'You made two squash folds side by side. Each flap opened up and became a triangle.',
                he: 'יצרתם שני קיפולי מעיכה זה לצד זה. כל דש נפתח והפך למשולש.',
            },
            tip: {
                en: 'open, then flatten',
                he: 'לפתוח ואז להשטיח',
            },
            diagram: {
                scale: 246,
                origin: [200, 63],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0],
                            [0.354, 0],
                            [0.707, -0.354],
                            [0.707, -0.707],
                            [-0.707, -0.707],
                            [-0.707, -0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0],
                            [0.354, 0],
                            [0.354, -0.707],
                            [-0.354, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0],
                            [0.354, -0.707],
                            [0, -0.707],
                            [0, -0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0],
                            [-0.354, -0.707],
                            [0, -0.707],
                            [0, -0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0],
                            [0, -0.354],
                            [0.707, -0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0],
                            [0, -0.354],
                            [-0.707, -0.354],
                        ],
                        face: 'front',
                    },
                ],
            },
        },
    ],
};
