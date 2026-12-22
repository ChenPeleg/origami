// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const house: Guide = {
    id: 'house',
    name: {
        en: 'Little House',
        he: 'בית קטן',
    },
    description: {
        en: 'A house with a wide roof. Make a whole street of them.',
        he: 'בית עם גג רחב. אפשר ליצור רחוב שלם.',
    },
    coverAlt: {
        en: 'A folded paper house with a wide colored roof and white walls.',
        he: 'בית מנייר מקופל עם גג צבעוני רחב וקירות לבנים.',
    },
    level: 1,
    sheets: 1,
    minutes: 4,
    tape: 'bands',
    paperColor: '#D68D87',
    flapColor: '#C2756F',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן', 'ציוד_עט'],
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
                en: 'Draw a door and windows. Your house is ready!',
                he: 'ציירו דלת וחלונות. הבית מוכן!',
            },
            tip: {
                en: 'who lives here?',
                he: 'מי גר כאן?',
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
