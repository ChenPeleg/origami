// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';
import { blintzBase } from '../basics/blintzBase';
import { stepsOfBase } from '../basics/stepsOfBase';

export const lotusFlower: Guide = {
    id: 'lotus-flower',
    name: {
        en: 'Lotus Flower',
        he: 'פרח לוטוס',
    },
    description: {
        en: 'An open flower with three rings of petals.',
        he: 'פרח פתוח עם שלושה מעגלים של עלי כותרת.',
    },
    coverAlt: {
        en: 'A folded paper flower with pointed petals around a white center.',
        he: 'פרח מנייר מקופל עם עלי כותרת מחודדים סביב מרכז לבן.',
    },
    level: 2,
    sheets: 1,
    minutes: 10,
    tape: 'dots',
    paperColor: '#D9A0C4',
    flapColor: '#C585AF',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 260,
        origin: [200, 150],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [0, -0.247],
                    [-0.247, -0.247],
                    [-0.247, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.123, -0.123],
                    [-0.247, -0.247],
                    [-0.247, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.247],
                    [-0.247, -0.247],
                    [-0.123, -0.123],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0.247, 0],
                    [0.247, -0.247],
                    [0, -0.247],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0.247, -0.247],
                    [0.123, -0.123],
                    [0.247, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0.123, -0.123],
                    [0.247, -0.247],
                    [0, -0.247],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0.247],
                    [0.247, 0.247],
                    [0.247, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0.123, 0.123],
                    [0.247, 0.247],
                    [0.247, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0.247, 0.247],
                    [0.123, 0.123],
                    [0, 0.247],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.247, 0],
                    [-0.247, 0.247],
                    [0, 0.247],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.123, 0.123],
                    [-0.247, 0.247],
                    [0, 0.247],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.247, 0.247],
                    [-0.123, 0.123],
                    [-0.247, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0.354, 0],
                    [0, 0.354],
                    [-0.354, 0],
                    [0, -0.354],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0.354, 0],
                    [0.155, 0],
                    [0, 0.155],
                    [0, 0.354],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0.354],
                    [0, 0.155],
                    [-0.155, 0],
                    [-0.354, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.155],
                    [0, -0.354],
                    [-0.354, 0],
                    [-0.155, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.354],
                    [0, -0.155],
                    [0.155, 0],
                    [0.354, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0.177, -0.177],
                    [0.155, -0.155],
                    [0.155, 0.155],
                    [0.177, 0.177],
                    [0.354, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0.177, 0.177],
                    [0.155, 0.155],
                    [-0.155, 0.155],
                    [-0.177, 0.177],
                    [0, 0.354],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.177, 0.177],
                    [-0.155, 0.155],
                    [-0.155, -0.155],
                    [-0.177, -0.177],
                    [-0.354, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0.155, -0.155],
                    [0.177, -0.177],
                    [0, -0.354],
                    [-0.177, -0.177],
                    [-0.155, -0.155],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0.155, -0.155],
                    [0.31, 0],
                    [0.155, 0.155],
                ],
                face: 'backShade',
            },
            {
                kind: 'poly',
                points: [
                    [0.31, 0],
                    [0.155, 0],
                    [0.155, 0.155],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0.155, 0],
                    [0.31, 0],
                    [0.155, -0.155],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0.155, 0.155],
                    [0, 0.31],
                    [-0.155, 0.155],
                ],
                face: 'backShade',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0.155],
                    [0, 0.31],
                    [0.155, 0.155],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0.31],
                    [0, 0.155],
                    [-0.155, 0.155],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [-0.155, 0.155],
                    [-0.31, 0],
                    [-0.155, -0.155],
                ],
                face: 'backShade',
            },
            {
                kind: 'poly',
                points: [
                    [-0.155, 0],
                    [-0.31, 0],
                    [-0.155, 0.155],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [-0.155, -0.155],
                    [-0.31, 0],
                    [-0.155, 0],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.31],
                    [0.155, -0.155],
                    [-0.155, -0.155],
                ],
                face: 'backShade',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.155],
                    [0, -0.31],
                    [-0.155, -0.155],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.31],
                    [0, -0.155],
                    [0.155, -0.155],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0.155, 0],
                    [0.155, 0.155],
                    [0, 0.155],
                ],
                face: 'backShade',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0.155],
                    [-0.155, 0.155],
                    [-0.155, 0],
                ],
                face: 'backShade',
            },
            {
                kind: 'poly',
                points: [
                    [-0.155, -0.155],
                    [0, -0.155],
                    [-0.155, 0],
                ],
                face: 'backShade',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.155],
                    [0.155, -0.155],
                    [0.155, 0],
                ],
                face: 'backShade',
            },
        ],
    },
    steps: [
        ...stepsOfBase(blintzBase),
        {
            instruction: {
                en: 'Fold all four corners to the center again.',
                he: 'קפלו שוב את ארבע הפינות אל המרכז.',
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
                    {
                        kind: 'crease',
                        from: [0.325, 0.325],
                        to: [-0.325, -0.325],
                    },
                    {
                        kind: 'crease',
                        from: [0.325, -0.325],
                        to: [-0.325, 0.325],
                    },
                    {
                        kind: 'valley',
                        from: [0.354, 0.404],
                        to: [0.354, -0.404],
                    },
                    {
                        kind: 'arrow',
                        from: [0.665, 0],
                        to: [0.042, 0],
                        bend: 0.3,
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
                    {
                        kind: 'valley',
                        from: [-0.354, -0.404],
                        to: [-0.354, 0.404],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.665, 0],
                        to: [-0.042, 0],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [0.404, -0.354],
                        to: [-0.404, -0.354],
                    },
                    {
                        kind: 'arrow',
                        from: [0, -0.665],
                        to: [0, -0.042],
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
                en: 'now the other side',
                he: 'עכשיו הצד השני',
            },
            diagram: {
                scale: 260,
                origin: [200, 171],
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
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [0, 0],
                            [-0.354, 0],
                            [-0.354, 0.354],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.354],
                            [-0.354, -0.354],
                            [-0.354, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0, 0],
                            [0.354, 0],
                            [0.354, -0.354],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, -0.354],
                            [0, 0],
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
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [0, 0],
                            [-0.354, -0.354],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.354, -0.354],
                            [-0.354, -0.354],
                        ],
                        face: 'flap',
                    },
                    { kind: 'turnOver', at: [0, 0.514] },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold all four corners to the center on this side too.',
                he: 'קפלו גם בצד הזה את ארבע הפינות אל המרכז.',
            },
            tip: {
                en: 'press hard, it is thick',
                he: 'להדק חזק, זה עבה',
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
                        kind: 'crease',
                        from: [0.325, -0.325],
                        to: [-0.325, 0.325],
                    },
                    {
                        kind: 'crease',
                        from: [0.325, 0.325],
                        to: [-0.325, -0.325],
                    },
                    {
                        kind: 'valley',
                        from: [0.389, -0.035],
                        to: [-0.035, 0.389],
                    },
                    {
                        kind: 'arrow',
                        from: [0.343, 0.322],
                        to: [0.032, 0.011],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.389, -0.035],
                        to: [0.035, 0.389],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.322, 0.343],
                        to: [-0.011, 0.032],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.389, 0.035],
                        to: [0.035, -0.389],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.322, -0.343],
                        to: [-0.011, -0.032],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [0.389, 0.035],
                        to: [-0.035, -0.389],
                    },
                    {
                        kind: 'arrow',
                        from: [0.322, -0.343],
                        to: [0.011, -0.032],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold each corner back out from the center, so its tip sticks out past the edge.',
                he: 'קפלו כל פינה מהמרכז בחזרה החוצה, כך שהקצה שלה יבלוט מעבר לשוליים.',
            },
            tip: {
                en: 'the outer petals',
                he: 'עלי הכותרת החיצוניים',
            },
            diagram: {
                scale: 260,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0],
                            [0, 0.354],
                            [0.354, 0],
                            [0, -0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [0.354, 0],
                            [0, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, 0.177],
                            [0, 0],
                            [0, 0.354],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.177, 0.177],
                            [0.354, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0],
                            [0, 0.354],
                            [0, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, 0.177],
                            [0, 0],
                            [-0.354, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.177, 0.177],
                            [0, 0.354],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [-0.354, 0],
                            [0, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.177, -0.177],
                            [-0.354, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.177],
                            [0, 0],
                            [0, -0.354],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0, 0],
                            [0.354, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.177],
                            [0, 0],
                            [0.354, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0, 0],
                            [0.177, -0.177],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [0.282, -0.035],
                        to: [-0.035, 0.282],
                    },
                    {
                        kind: 'arrow',
                        from: [0.02, 0.02],
                        to: [0.247, 0.247],
                        bend: 0.15,
                    },
                    {
                        kind: 'valley',
                        from: [-0.282, -0.035],
                        to: [0.035, 0.282],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.02, 0.02],
                        to: [-0.247, 0.247],
                        bend: 0.15,
                    },
                    {
                        kind: 'valley',
                        from: [-0.282, 0.035],
                        to: [0.035, -0.282],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.02, -0.02],
                        to: [-0.247, -0.247],
                        bend: 0.15,
                    },
                    {
                        kind: 'valley',
                        from: [0.282, 0.035],
                        to: [-0.035, -0.282],
                    },
                    {
                        kind: 'arrow',
                        from: [0.02, -0.02],
                        to: [0.247, -0.247],
                        bend: 0.15,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Now it is a star. Turn it over, from side to side.',
                he: 'עכשיו זה כוכב. הפכו אותו, מצד לצד.',
            },
            tip: {
                en: 'eight points',
                he: 'שמונה קצוות',
            },
            diagram: {
                scale: 260,
                origin: [200, 171],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0],
                            [0, 0.354],
                            [0.354, 0],
                            [0, -0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [0.354, 0],
                            [0.247, 0],
                            [0, 0.247],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, 0.177],
                            [0.123, 0.123],
                            [0, 0.247],
                            [0, 0.354],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.123, 0.123],
                            [0.177, 0.177],
                            [0.354, 0],
                            [0.247, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0],
                            [0, 0.354],
                            [0, 0.247],
                            [-0.247, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, 0.177],
                            [-0.123, 0.123],
                            [-0.247, 0],
                            [-0.354, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.123, 0.123],
                            [-0.177, 0.177],
                            [0, 0.354],
                            [0, 0.247],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [-0.354, 0],
                            [-0.247, 0],
                            [0, -0.247],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.123, -0.123],
                            [-0.177, -0.177],
                            [-0.354, 0],
                            [-0.247, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.177],
                            [-0.123, -0.123],
                            [0, -0.247],
                            [0, -0.354],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0, -0.247],
                            [0.247, 0],
                            [0.354, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.177],
                            [0.123, -0.123],
                            [0.247, 0],
                            [0.354, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0, -0.247],
                            [0.123, -0.123],
                            [0.177, -0.177],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.247],
                            [0.247, 0.247],
                            [0.247, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.247, 0],
                            [-0.247, 0.247],
                            [0, 0.247],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.247, -0.247],
                            [-0.247, 0],
                            [0, -0.247],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.247, 0],
                            [0.247, -0.247],
                            [0, -0.247],
                        ],
                        face: 'flap',
                    },
                    { kind: 'turnOver', at: [0, 0.514] },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the four top corners out from the center, almost to the points of the star.',
                he: 'קפלו את ארבע הפינות העליונות מהמרכז החוצה, כמעט עד קצות הכוכב.',
            },
            tip: {
                en: 'the second ring of petals',
                he: 'המעגל השני של עלי הכותרת',
            },
            diagram: {
                scale: 260,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.247],
                            [-0.247, -0.247],
                            [-0.247, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.123, -0.123],
                            [-0.247, -0.247],
                            [-0.247, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.247],
                            [-0.247, -0.247],
                            [-0.123, -0.123],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.247, 0],
                            [0.247, -0.247],
                            [0, -0.247],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.247, -0.247],
                            [0.123, -0.123],
                            [0.247, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.123, -0.123],
                            [0.247, -0.247],
                            [0, -0.247],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.247],
                            [0.247, 0.247],
                            [0.247, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.123, 0.123],
                            [0.247, 0.247],
                            [0.247, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.247, 0.247],
                            [0.123, 0.123],
                            [0, 0.247],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.247, 0],
                            [-0.247, 0.247],
                            [0, 0.247],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.123, 0.123],
                            [-0.247, 0.247],
                            [0, 0.247],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.247, 0.247],
                            [-0.123, 0.123],
                            [-0.247, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0],
                            [0, 0.354],
                            [-0.354, 0],
                            [0, -0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0],
                            [0, 0],
                            [0, 0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [0, 0],
                            [-0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.354],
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
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.177],
                            [0, 0],
                            [0.177, 0.177],
                            [0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, 0.177],
                            [0, 0],
                            [-0.177, 0.177],
                            [0, 0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, 0.177],
                            [0, 0],
                            [-0.177, -0.177],
                            [-0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.177, -0.177],
                            [0, -0.354],
                            [-0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [0.155, 0.205],
                        to: [0.155, -0.205],
                    },
                    {
                        kind: 'arrow',
                        from: [0.02, 0],
                        to: [0.31, 0],
                        bend: 0.15,
                    },
                    {
                        kind: 'valley',
                        from: [-0.205, 0.155],
                        to: [0.205, 0.155],
                    },
                    {
                        kind: 'arrow',
                        from: [0, 0.02],
                        to: [0, 0.31],
                        bend: 0.15,
                    },
                    {
                        kind: 'valley',
                        from: [-0.155, -0.205],
                        to: [-0.155, 0.205],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.02, 0],
                        to: [-0.31, 0],
                        bend: 0.15,
                    },
                    {
                        kind: 'valley',
                        from: [0.205, -0.155],
                        to: [-0.205, -0.155],
                    },
                    {
                        kind: 'arrow',
                        from: [0, -0.02],
                        to: [0, -0.31],
                        bend: 0.15,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Four more corners are under them. Fold these out from the center too.',
                he: 'מתחתיהן יש עוד ארבע פינות. קפלו גם אותן מהמרכז החוצה.',
            },
            tip: {
                en: 'the center turns white',
                he: 'המרכז נעשה לבן',
            },
            diagram: {
                scale: 260,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.247],
                            [-0.247, -0.247],
                            [-0.247, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.123, -0.123],
                            [-0.247, -0.247],
                            [-0.247, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.247],
                            [-0.247, -0.247],
                            [-0.123, -0.123],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.247, 0],
                            [0.247, -0.247],
                            [0, -0.247],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.247, -0.247],
                            [0.123, -0.123],
                            [0.247, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.123, -0.123],
                            [0.247, -0.247],
                            [0, -0.247],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.247],
                            [0.247, 0.247],
                            [0.247, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.123, 0.123],
                            [0.247, 0.247],
                            [0.247, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.247, 0.247],
                            [0.123, 0.123],
                            [0, 0.247],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.247, 0],
                            [-0.247, 0.247],
                            [0, 0.247],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.123, 0.123],
                            [-0.247, 0.247],
                            [0, 0.247],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.247, 0.247],
                            [-0.123, 0.123],
                            [-0.247, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0],
                            [0, 0.354],
                            [-0.354, 0],
                            [0, -0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0],
                            [0, 0],
                            [0, 0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [0, 0],
                            [-0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.354],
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
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.177],
                            [0.155, -0.155],
                            [0.155, 0.155],
                            [0.177, 0.177],
                            [0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, 0.177],
                            [0.155, 0.155],
                            [-0.155, 0.155],
                            [-0.177, 0.177],
                            [0, 0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, 0.177],
                            [-0.155, 0.155],
                            [-0.155, -0.155],
                            [-0.177, -0.177],
                            [-0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.155, -0.155],
                            [0.177, -0.177],
                            [0, -0.354],
                            [-0.177, -0.177],
                            [-0.155, -0.155],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.155, -0.155],
                            [0.31, 0],
                            [0.155, 0.155],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.31, 0],
                            [0.155, 0],
                            [0.155, 0.155],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.155, 0],
                            [0.31, 0],
                            [0.155, -0.155],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.155, 0.155],
                            [0, 0.31],
                            [-0.155, 0.155],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.155],
                            [0, 0.31],
                            [0.155, 0.155],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.31],
                            [0, 0.155],
                            [-0.155, 0.155],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.155, 0.155],
                            [-0.31, 0],
                            [-0.155, -0.155],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.155, 0],
                            [-0.31, 0],
                            [-0.155, 0.155],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.155, -0.155],
                            [-0.31, 0],
                            [-0.155, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.31],
                            [0.155, -0.155],
                            [-0.155, -0.155],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.155],
                            [0, -0.31],
                            [-0.155, -0.155],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.31],
                            [0, -0.155],
                            [0.155, -0.155],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [0.19, -0.035],
                        to: [-0.035, 0.19],
                    },
                    {
                        kind: 'arrow',
                        from: [0.02, 0.02],
                        to: [0.155, 0.155],
                        bend: 0.15,
                    },
                    {
                        kind: 'valley',
                        from: [-0.19, -0.035],
                        to: [0.035, 0.19],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.02, 0.02],
                        to: [-0.155, 0.155],
                        bend: 0.15,
                    },
                    {
                        kind: 'valley',
                        from: [-0.19, 0.035],
                        to: [0.035, -0.19],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.02, -0.02],
                        to: [-0.155, -0.155],
                        bend: 0.15,
                    },
                    {
                        kind: 'valley',
                        from: [0.19, 0.035],
                        to: [-0.035, -0.19],
                    },
                    {
                        kind: 'arrow',
                        from: [0.02, -0.02],
                        to: [0.155, -0.155],
                        bend: 0.15,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Lift the petals a little, so the flower opens up.',
                he: 'הרימו מעט את עלי הכותרת, כדי שהפרח ייפתח.',
            },
            tip: {
                en: 'float it in a bowl',
                he: 'אפשר להשיט בקערה',
            },
            diagram: {
                scale: 260,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.247],
                            [-0.247, -0.247],
                            [-0.247, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.123, -0.123],
                            [-0.247, -0.247],
                            [-0.247, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.247],
                            [-0.247, -0.247],
                            [-0.123, -0.123],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.247, 0],
                            [0.247, -0.247],
                            [0, -0.247],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.247, -0.247],
                            [0.123, -0.123],
                            [0.247, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.123, -0.123],
                            [0.247, -0.247],
                            [0, -0.247],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.247],
                            [0.247, 0.247],
                            [0.247, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.123, 0.123],
                            [0.247, 0.247],
                            [0.247, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.247, 0.247],
                            [0.123, 0.123],
                            [0, 0.247],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.247, 0],
                            [-0.247, 0.247],
                            [0, 0.247],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.123, 0.123],
                            [-0.247, 0.247],
                            [0, 0.247],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.247, 0.247],
                            [-0.123, 0.123],
                            [-0.247, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0],
                            [0, 0.354],
                            [-0.354, 0],
                            [0, -0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0],
                            [0.155, 0],
                            [0, 0.155],
                            [0, 0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [0, 0.155],
                            [-0.155, 0],
                            [-0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.155],
                            [0, -0.354],
                            [-0.354, 0],
                            [-0.155, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0, -0.155],
                            [0.155, 0],
                            [0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.177],
                            [0.155, -0.155],
                            [0.155, 0.155],
                            [0.177, 0.177],
                            [0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, 0.177],
                            [0.155, 0.155],
                            [-0.155, 0.155],
                            [-0.177, 0.177],
                            [0, 0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, 0.177],
                            [-0.155, 0.155],
                            [-0.155, -0.155],
                            [-0.177, -0.177],
                            [-0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.155, -0.155],
                            [0.177, -0.177],
                            [0, -0.354],
                            [-0.177, -0.177],
                            [-0.155, -0.155],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.155, -0.155],
                            [0.31, 0],
                            [0.155, 0.155],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.31, 0],
                            [0.155, 0],
                            [0.155, 0.155],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.155, 0],
                            [0.31, 0],
                            [0.155, -0.155],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.155, 0.155],
                            [0, 0.31],
                            [-0.155, 0.155],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.155],
                            [0, 0.31],
                            [0.155, 0.155],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.31],
                            [0, 0.155],
                            [-0.155, 0.155],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.155, 0.155],
                            [-0.31, 0],
                            [-0.155, -0.155],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.155, 0],
                            [-0.31, 0],
                            [-0.155, 0.155],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.155, -0.155],
                            [-0.31, 0],
                            [-0.155, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.31],
                            [0.155, -0.155],
                            [-0.155, -0.155],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.155],
                            [0, -0.31],
                            [-0.155, -0.155],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.31],
                            [0, -0.155],
                            [0.155, -0.155],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.155, 0],
                            [0.155, 0.155],
                            [0, 0.155],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.155],
                            [-0.155, 0.155],
                            [-0.155, 0],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.155, -0.155],
                            [0, -0.155],
                            [-0.155, 0],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.155],
                            [0.155, -0.155],
                            [0.155, 0],
                        ],
                        face: 'backShade',
                    },
                ],
            },
        },
    ],
};
