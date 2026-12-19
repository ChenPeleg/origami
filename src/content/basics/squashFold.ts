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
    paperColor: '#C98A3D',
    flapColor: '#B2752B',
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
                en: 'Open each door pocket: pull its top layer out to the side and press the top corner flat into a triangle.',
                he: 'פתחו את הכיס של כל דלת: משכו את השכבה העליונה הצידה והשטיחו את הפינה העליונה למשולש.',
            },
            tip: {
                en: 'a squash fold',
                he: 'קיפול מעיכה',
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
                    { kind: 'valley', from: [0.354, 0], to: [0, -0.354] },
                    { kind: 'valley', from: [-0.354, 0], to: [0, -0.354] },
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
