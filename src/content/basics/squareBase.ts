// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const squareBase: Guide = {
    id: 'square-base',
    kind: 'base',
    name: {
        en: 'Square Base',
        he: 'בסיס ריבוע',
    },
    description: {
        en: 'A small layered square. The first step of many famous models.',
        he: 'ריבוע קטן ורב־שכבתי. השלב הראשון במודלים מפורסמים רבים.',
    },
    coverAlt: {
        en: 'A square of paper folded into a smaller square standing on its corner.',
        he: 'ריבוע נייר מקופל לריבוע קטן יותר שעומד על הפינה.',
    },
    level: 1,
    sheets: 1,
    minutes: 2,
    tape: 'dots',
    paperColor: '#87AEBF',
    flapColor: '#699DB4',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 248,
        origin: [200, 26],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [-0.5, -0.5],
                    [0, -1],
                    [0.5, -0.5],
                ],
                face: 'front',
            },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the paper colored side down. Fold the top right corner to the bottom left corner.',
                he: 'הניחו את הנייר כשהצד הצבעוני למטה. קפלו את הפינה הימנית העליונה אל הפינה השמאלית התחתונה.',
            },
            tip: {
                en: 'make a triangle',
                he: 'יוצרים משולש',
            },
            diagram: {
                scale: 167,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.707, 0.707],
                            [0.707, 0.707],
                            [0.707, -0.707],
                            [-0.707, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'valley',
                        from: [-0.742, 0.742],
                        to: [0.742, -0.742],
                    },
                    {
                        kind: 'arrow',
                        from: [0.622, 0.622],
                        to: [-0.622, -0.622],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the top corner down to the right corner.',
                he: 'קפלו את הפינה העליונה אל הפינה הימנית.',
            },
            tip: {
                en: 'a smaller triangle',
                he: 'משולש קטן יותר',
            },
            diagram: {
                scale: 167,
                origin: [203, 147],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.707, 0.707],
                            [-0.707, -0.707],
                            [0.707, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [-0.742, -0.742],
                        to: [0.035, 0.035],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.665, 0.58],
                        to: [0.58, -0.665],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Lift the top flap on the right so it stands up, and open it between its two layers.',
                he: 'הרימו את הדש העליון בצד ימין עד שיעמוד, ופתחו אותו בין שתי השכבות שלו.',
            },
            tip: {
                en: 'put a finger inside',
                he: 'הכניסו אצבע פנימה',
            },
            diagram: {
                scale: 246,
                origin: [200, 58],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.707, -0.707],
                            [0, 0],
                            [-0.707, -0.707],
                        ],
                        face: 'front',
                    },
                    { kind: 'mountain', from: [0, 0.04], to: [0, -0.747] },
                    {
                        kind: 'arrow',
                        from: [0.56, -0.62],
                        to: [-0.54, -0.62],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Halfway, it looks like this. Bring the tip over to the left corner, and press the flap flat into a square.',
                he: 'באמצע הקיפול זה נראה כך. הביאו את הקצה אל הפינה השמאלית, והשטיחו את הדש לריבוע.',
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
                            [0, 0],
                            [0.707, -0.707],
                            [-0.707, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.707],
                            [-0.707, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.59, -0.117],
                            [-0.707, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.59, -0.117],
                            [-0.306, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.306, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'arrow',
                        from: [-0.2, -0.45],
                        to: [-0.6, -0.62],
                        bend: -0.25,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Now there is a square on the left. Turn the paper over, from side to side.',
                he: 'עכשיו יש ריבוע בצד שמאל. הפכו את הנייר, מצד לצד.',
            },
            tip: {
                en: 'one side is done',
                he: 'צד אחד מוכן',
            },
            diagram: {
                scale: 246,
                origin: [200, 88],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.707, 0],
                            [-0.707, -0.707],
                            [0.707, -0.707],
                            [0, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.707, -0.707],
                            [0, 0],
                            [0.707, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.707],
                            [-0.707, -0.707],
                            [-0.707, 0],
                        ],
                        face: 'flap',
                    },
                    { kind: 'turnOver', at: [0, 0.2] },
                ],
            },
        },
        {
            instruction: {
                en: 'Do the same with the flap on the left: lift it and open it between its two layers.',
                he: 'עשו אותו דבר עם הדש בצד שמאל: הרימו אותו ופתחו אותו בין שתי השכבות שלו.',
            },
            tip: {
                en: 'same move as before',
                he: 'אותה תנועה כמו קודם',
            },
            diagram: {
                scale: 246,
                origin: [200, 58],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.707, 0],
                            [0.707, -0.707],
                            [-0.707, -0.707],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    { kind: 'mountain', from: [0, 0.04], to: [0, -0.747] },
                    { kind: 'valley', from: [0, 0], to: [0.707, -0.707] },
                    {
                        kind: 'arrow',
                        from: [-0.56, -0.62],
                        to: [0.54, -0.62],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Bring the tip over to the right corner and press flat into a square. Then turn the paper so the open corners point at you.',
                he: 'הביאו את הקצה אל הפינה הימנית והשטיחו לריבוע. אחר כך סובבו את הנייר כך שהפינות הפתוחות יפנו אליכם.',
            },
            tip: {
                en: 'halfway there',
                he: 'באמצע הדרך',
            },
            diagram: {
                scale: 246,
                origin: [113, 63],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.707, 0],
                            [0.707, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.707],
                            [0.707, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.59, -0.117],
                            [0.707, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.59, -0.117],
                            [0.306, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.306, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'arrow',
                        from: [0.2, -0.45],
                        to: [0.6, -0.62],
                        bend: 0.25,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'The square base is ready. The open corners point at you, and the closed corner is at the top.',
                he: 'בסיס הריבוע מוכן. הפינות הפתוחות פונות אליכם, והפינה הסגורה למעלה.',
            },
            tip: {
                en: 'two flaps on each side',
                he: 'שני דשים בכל צד',
            },
            diagram: {
                scale: 248,
                origin: [200, 26],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.5, -0.5],
                            [0, -1],
                            [0.5, -0.5],
                        ],
                        face: 'front',
                    },
                ],
            },
        },
    ],
};
