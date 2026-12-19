// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const blintzBase: Guide = {
    id: 'blintz-base',
    kind: 'base',
    name: {
        en: 'Blintz Base',
        he: 'בסיס בלינץ',
    },
    description: {
        en: 'All four corners meet at the center, like a filled pancake.',
        he: 'כל ארבע הפינות נפגשות במרכז, כמו בלינצ׳ס ממולא.',
    },
    coverAlt: {
        en: 'A square of paper with all four corners folded to the center.',
        he: 'ריבוע נייר שכל ארבע פינותיו מקופלות אל המרכז.',
    },
    level: 1,
    sheets: 1,
    minutes: 1,
    tape: 'bands',
    paperColor: '#87AEBF',
    flapColor: '#699DB4',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 175,
        origin: [200, 150],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [0, -0.707],
                    [0.707, 0],
                    [0, 0.707],
                    [-0.707, 0],
                ],
                face: 'back',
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
                    [0, 0],
                    [0, -0.707],
                    [-0.707, 0],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.707],
                    [0, 0],
                    [0.707, 0],
                ],
                face: 'flap',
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
                        kind: 'crease',
                        from: [-0.679, -0.679],
                        to: [0.679, 0.679],
                    },
                    {
                        kind: 'crease',
                        from: [-0.679, 0.679],
                        to: [0.679, -0.679],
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
                en: 'The blintz base is ready.',
                he: 'בסיס הבלינץ מוכן.',
            },
            tip: {
                en: 'no gaps, no overlaps',
                he: 'בלי רווחים ובלי חפיפות',
            },
            diagram: {
                scale: 175,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.707],
                            [0.707, 0],
                            [0, 0.707],
                            [-0.707, 0],
                        ],
                        face: 'back',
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
                            [0, 0],
                            [0, -0.707],
                            [-0.707, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.707],
                            [0, 0],
                            [0.707, 0],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
    ],
};
