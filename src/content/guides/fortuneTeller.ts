// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const fortuneTeller: Guide = {
    id: 'fortune-teller',
    name: {
        en: 'Fortune Teller',
        he: 'מגדת עתידות',
    },
    description: {
        en: 'A moving toy for your fingers. Write colors, numbers and fortunes on it.',
        he: 'צעצוע שזז על האצבעות. כותבים עליו צבעים, מספרים ותחזיות.',
    },
    coverAlt: {
        en: 'A folded paper square with four square pockets for the fingers.',
        he: 'ריבוע מנייר מקופל עם ארבעה כיסים מרובעים לאצבעות.',
    },
    level: 1,
    sheets: 1,
    minutes: 6,
    tape: 'bands',
    paperColor: '#4FA3A5',
    flapColor: '#3F8D8F',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן', 'ציוד_עט'],
    cover: {
        scale: 260,
        origin: [200, 150],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [0.354, -0.354],
                    [0.354, 0.354],
                    [-0.354, 0.354],
                    [-0.354, -0.354],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0.354, 0],
                    [0, 0],
                    [0, 0.354],
                    [0.354, 0.354],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0.354],
                    [0, 0],
                    [-0.354, 0],
                    [-0.354, 0.354],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [0, -0.354],
                    [-0.354, -0.354],
                    [-0.354, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.354],
                    [0, 0],
                    [0.354, 0],
                    [0.354, -0.354],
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
                en: 'this marks the center',
                he: 'כך מסמנים את המרכז',
            },
            baseId: 'blintz-base',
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
                en: 'Fold all four corners to the center.',
                he: 'קפלו את ארבע הפינות אל המרכז.',
            },
            tip: {
                en: 'corners just touch',
                he: 'הפינות רק נוגעות',
            },
            baseId: 'blintz-base',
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
                        from: [0.742, -0.035],
                        to: [-0.035, 0.742],
                    },
                    {
                        kind: 'arrow',
                        from: [0.665, 0.665],
                        to: [0.042, 0.042],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.742, -0.035],
                        to: [0.035, 0.742],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.665, 0.665],
                        to: [-0.042, 0.042],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.742, 0.035],
                        to: [0.035, -0.742],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.665, -0.665],
                        to: [-0.042, -0.042],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [0.742, 0.035],
                        to: [-0.035, -0.742],
                    },
                    {
                        kind: 'arrow',
                        from: [0.665, -0.665],
                        to: [0.042, -0.042],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn the paper over. Fold all four corners to the center again.',
                he: 'הפכו את הנייר. קפלו שוב את ארבע הפינות אל המרכז.',
            },
            tip: {
                en: 'smaller each time',
                he: 'בכל פעם קטן יותר',
            },
            diagram: {
                scale: 167,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.707],
                            [-0.707, 0],
                            [0, 0.707],
                            [0.707, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [0.354, 0.404],
                        to: [0.354, -0.404],
                    },
                    {
                        kind: 'arrow',
                        from: [0.665, -0.021],
                        to: [0.042, -0.021],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.404, 0.354],
                        to: [0.404, 0.354],
                    },
                    {
                        kind: 'arrow',
                        from: [0.021, 0.665],
                        to: [0.021, 0.042],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.354, -0.404],
                        to: [-0.354, 0.404],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.665, -0.021],
                        to: [-0.042, -0.021],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [0.404, -0.354],
                        to: [-0.404, -0.354],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.021, -0.665],
                        to: [-0.021, -0.042],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold it in half both ways, and open it each time.',
                he: 'קפלו לחצי בשני הכיוונים, ופתחו בכל פעם.',
            },
            tip: {
                en: 'this makes it bend',
                he: 'כך הוא מתכופף בקלות',
            },
            diagram: {
                scale: 260,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [-0.354, 0.354],
                            [0.354, 0.354],
                            [0.354, -0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [0, 0],
                            [0.354, -0.354],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0],
                            [0, 0],
                            [0.354, 0.354],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, -0.354],
                            [0, 0],
                            [0.354, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [0, 0],
                            [0.354, 0.354],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [0, 0],
                            [-0.354, 0.354],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, 0.354],
                            [0.354, 0.354],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0, 0],
                            [-0.354, 0.354],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.354, 0],
                            [-0.354, 0.354],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0],
                            [0, 0],
                            [-0.354, -0.354],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.354, -0.354],
                            [0.354, -0.354],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0, 0],
                            [0.354, -0.354],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.354],
                            [-0.354, -0.354],
                        ],
                        face: 'flap',
                    },
                    { kind: 'valley', from: [-0.404, 0], to: [0.404, 0] },
                    {
                        kind: 'arrow',
                        from: [0.14, -0.32],
                        to: [0.14, 0.32],
                        bend: 0.3,
                    },
                    { kind: 'valley', from: [0, -0.404], to: [0, 0.404] },
                    {
                        kind: 'arrow',
                        from: [-0.32, -0.14],
                        to: [0.32, -0.14],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn it over. Slide two thumbs and two fingers into the four pockets, and push them together to a point.',
                he: 'הפכו. החליקו שני אגודלים ושתי אצבעות לתוך ארבעת הכיסים, וקרבו אותם זה לזה עד שייווצר חוד.',
            },
            tip: {
                en: 'open and close!',
                he: 'לפתוח ולסגור!',
            },
            diagram: {
                scale: 260,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.354, -0.354],
                            [0.354, 0.354],
                            [-0.354, 0.354],
                            [-0.354, -0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0],
                            [0, 0],
                            [0, 0.354],
                            [0.354, 0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [0, 0],
                            [-0.354, 0],
                            [-0.354, 0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.354],
                            [-0.354, -0.354],
                            [-0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0, 0],
                            [0.354, 0],
                            [0.354, -0.354],
                        ],
                        face: 'front',
                    },
                ],
            },
        },
    ],
};
