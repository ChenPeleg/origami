// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const waterbombBase: Guide = {
    id: 'waterbomb-base',
    kind: 'base',
    name: {
        en: 'Waterbomb Base',
        he: 'בסיס פצצת מים',
    },
    description: {
        en: 'A triangle with two loose corners on each side.',
        he: 'משולש עם שתי פינות חופשיות בכל צד.',
    },
    coverAlt: {
        en: 'A square of paper folded into a layered triangle.',
        he: 'ריבוע נייר מקופל למשולש רב־שכבתי.',
    },
    level: 1,
    sheets: 1,
    minutes: 2,
    tape: 'stripes',
    paperColor: '#87AEBF',
    flapColor: '#699DB4',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 246,
        origin: [200, 63],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [0.707, -0.707],
                    [-0.707, -0.707],
                    [0, 0],
                ],
                face: 'front',
            },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the paper colored side down. Fold it corner to corner both ways, and open it each time.',
                he: 'הניחו את הנייר כשהצד הצבעוני למטה. קפלו אותו מפינה לפינה בשני הכיוונים, ופתחו בכל פעם.',
            },
            tip: {
                en: 'an X of creases',
                he: 'קווים בצורת איקס',
            },
            diagram: {
                scale: 167,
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
                    {
                        kind: 'valley',
                        from: [-0.742, -0.742],
                        to: [0.742, 0.742],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.622, 0.622],
                        to: [0.622, -0.622],
                        bend: 0.3,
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
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn the paper over. Fold the top edge down to the bottom edge, then open it again.',
                he: 'הפכו את הנייר. קפלו את הקצה העליון אל הקצה התחתון ופתחו שוב.',
            },
            tip: {
                en: 'colored side up now',
                he: 'עכשיו הצד הצבעוני למעלה',
            },
            diagram: {
                scale: 167,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.707, -0.707],
                            [-0.707, -0.707],
                            [-0.707, 0.707],
                            [0.707, 0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'crease',
                        from: [0.679, -0.679],
                        to: [-0.679, 0.679],
                    },
                    {
                        kind: 'crease',
                        from: [0.679, 0.679],
                        to: [-0.679, -0.679],
                    },
                    { kind: 'valley', from: [-0.757, 0], to: [0.757, 0] },
                    {
                        kind: 'arrow',
                        from: [0, 0.643],
                        to: [0, -0.643],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn it back over. Push the left and right edges in at the middle, and start bringing the top edge down.',
                he: 'הפכו בחזרה. דחפו פנימה את אמצע הקצה השמאלי ואת אמצע הקצה הימני, והתחילו להוריד את הקצה העליון.',
            },
            tip: {
                en: 'it wants to fold itself',
                he: 'הוא כמעט מתקפל לבד',
            },
            diagram: {
                scale: 167,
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
                    {
                        kind: 'valley',
                        from: [-0.707, -0.707],
                        to: [0.707, 0.707],
                    },
                    {
                        kind: 'valley',
                        from: [-0.707, 0.707],
                        to: [0.707, -0.707],
                    },
                    { kind: 'mountain', from: [-0.707, 0], to: [0.707, 0] },
                    {
                        kind: 'arrow',
                        from: [-0.847, 0.08],
                        to: [-0.3, 0.08],
                        bend: 0,
                    },
                    {
                        kind: 'arrow',
                        from: [0.847, 0.08],
                        to: [0.3, 0.08],
                        bend: 0,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Halfway, it looks like this. The sides go in between the top and the bottom. Press flat into a triangle.',
                he: 'באמצע הקיפול זה נראה כך. הצדדים נכנסים בין החלק העליון לתחתון. השטיחו למשולש.',
            },
            tip: {
                en: 'like an open mouth',
                he: 'כמו פה פתוח',
            },
            diagram: {
                scale: 167,
                origin: [200, 91],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.707, -0.707],
                            [0.707, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.707, -0.707],
                            [0.184, -0.523],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.707, -0.707],
                            [-0.184, -0.523],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.184, -0.523],
                            [0.707, -0.123],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.184, -0.523],
                            [-0.707, -0.123],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.707, -0.123],
                            [-0.707, -0.123],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'arrow',
                        from: [0, -0.03],
                        to: [0, -0.55],
                        bend: 0,
                    },
                    {
                        kind: 'arrow',
                        from: [0.85, -0.42],
                        to: [0.3, -0.47],
                        bend: 0.15,
                    },
                    {
                        kind: 'arrow',
                        from: [-0.85, -0.42],
                        to: [-0.3, -0.47],
                        bend: -0.15,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'The waterbomb base is ready. The closed point is at the top, and each side has two loose corners.',
                he: 'בסיס פצצת המים מוכן. הקצה הסגור למעלה, ובכל צד יש שתי פינות חופשיות.',
            },
            tip: {
                en: 'two flaps on each side',
                he: 'שני דשים בכל צד',
            },
            diagram: {
                scale: 246,
                origin: [200, 63],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.707, -0.707],
                            [-0.707, -0.707],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                ],
            },
        },
    ],
};
