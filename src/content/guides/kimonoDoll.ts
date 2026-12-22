// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';
import { blintzBase } from '../basics/blintzBase';
import { stepsOfBase } from '../basics/stepsOfBase';

export const kimonoDoll: Guide = {
    id: 'kimono-doll',
    name: {
        en: 'Kimono Doll',
        he: 'בובת קימונו',
    },
    description: {
        en: 'A doll in a robe with wide sleeves. Draw a face and a belt.',
        he: 'בובה בגלימה עם שרוולים רחבים. ציירו לה פנים וחגורה.',
    },
    coverAlt: {
        en: 'A folded paper doll with a pointed head, two wide sleeves and a skirt.',
        he: 'בובה מנייר מקופל עם ראש מחודד, שני שרוולים רחבים וחצאית.',
    },
    level: 2,
    sheets: 1,
    minutes: 9,
    tape: 'bands',
    paperColor: '#E093A6',
    flapColor: '#CE7A90',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן', 'ציוד_עט'],
    cover: {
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
                    [-0.177, 0.177],
                    [0, 0],
                    [0.177, 0.177],
                    [0, 0.354],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0.354],
                    [0, 0],
                    [-0.177, 0.177],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [0, 0.354],
                    [0.177, 0.177],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0.177, 0.177],
                    [0.354, 0],
                    [0.177, -0.177],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0.354, 0.177],
                    [0.354, 0],
                    [0.177, 0.177],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0.177, -0.177],
                    [0.354, 0],
                    [0.354, -0.177],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.177, -0.177],
                    [-0.354, 0],
                    [-0.177, 0.177],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.354, -0.177],
                    [-0.354, 0],
                    [-0.177, -0.177],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.354, 0],
                    [-0.354, 0.177],
                    [-0.177, 0.177],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.354],
                    [-0.177, -0.177],
                    [0.177, -0.177],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0.177, -0.354],
                    [0, -0.354],
                    [0.177, -0.177],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.354],
                    [-0.177, -0.354],
                    [-0.177, -0.177],
                ],
                face: 'front',
            },
        ],
    },
    steps: [
        ...stepsOfBase(blintzBase),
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
                scale: 157,
                origin: [200, 163],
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
                    { kind: 'turnOver', at: [0, 0.867] },
                ],
            },
        },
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
                scale: 157,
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
                    { kind: 'turnOver', at: [0, 0.514] },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold all four corners to the center one last time.',
                he: 'קפלו את ארבע הפינות אל המרכז בפעם האחרונה.',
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
                en: 'Turn it over again. Now there are four small square pockets.',
                he: 'הפכו שוב. עכשיו יש ארבעה כיסים מרובעים קטנים.',
            },
            tip: {
                en: 'each one has a slit',
                he: 'בכל אחד יש חריץ',
            },
            diagram: {
                scale: 260,
                origin: [200, 171],
                shapes: [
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
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [0.177, 0.177],
                            [0, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0],
                            [0, 0],
                            [0.177, 0.177],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [0, 0],
                            [-0.354, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0],
                            [-0.177, 0.177],
                            [0, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [0, 0],
                            [-0.177, 0.177],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0],
                            [0, 0],
                            [0, -0.354],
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
                            [0, -0.354],
                            [-0.177, -0.177],
                            [0, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.354, 0],
                            [0, -0.354],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0],
                            [0.177, -0.177],
                            [0, 0],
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
                    { kind: 'turnOver', at: [0, 0.514] },
                ],
            },
        },
        {
            instruction: {
                en: 'Put a finger into the slit of the right pocket. Open it, and pull its inner corner out to the right.',
                he: 'הכניסו אצבע לחריץ של הכיס הימני. פתחו אותו ומשכו את הפינה הפנימית שלו ימינה.',
            },
            tip: {
                en: 'the first sleeve',
                he: 'השרוול הראשון',
            },
            diagram: {
                scale: 260,
                origin: [184, 150],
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
                            [0.177, 0.177],
                            [0, 0],
                            [0.177, -0.177],
                            [0.354, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0],
                            [0, 0],
                            [0.177, 0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.177],
                            [0, 0],
                            [0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, 0.177],
                            [0, 0],
                            [0.177, 0.177],
                            [0, 0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [0, 0],
                            [-0.177, 0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, 0.354],
                            [0.177, 0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.177],
                            [0, 0],
                            [-0.177, 0.177],
                            [-0.354, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.354, 0],
                            [-0.177, 0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0],
                            [0, 0],
                            [-0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.177, -0.177],
                            [0, -0.354],
                            [0.177, -0.177],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0, 0],
                            [0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.354],
                            [-0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [0.177, 0.177],
                        to: [0.177, -0.177],
                    },
                    {
                        kind: 'arrow',
                        from: [0.04, 0],
                        to: [0.48, 0],
                        bend: -0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Halfway, it looks like this. Press it flat into a rectangle.',
                he: 'באמצע הפתיחה זה נראה כך. השטיחו למלבן.',
            },
            tip: {
                en: 'the pocket opens wide',
                he: 'הכיס נפתח לרווחה',
            },
            diagram: {
                scale: 260,
                origin: [175, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0, 0],
                            [-0.153, -0.177],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.153, -0.177],
                            [0, 0],
                            [0, -0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.306, 0],
                            [-0.153, -0.177],
                            [0, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.153, -0.177],
                            [-0.306, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.306, 0],
                            [0, -0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [-0.306, 0],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0.153, -0.177],
                            [0, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0, 0],
                            [0.153, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.153, -0.177],
                            [0.306, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.153, -0.177],
                            [0, 0],
                            [0.306, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.306, 0],
                            [0, 0],
                            [0, -0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0, 0],
                            [0.306, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [0, 0],
                            [0.153, 0.177],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.153, 0.177],
                            [0, 0],
                            [0, 0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.306, 0],
                            [0.153, 0.177],
                            [0, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.153, 0.177],
                            [0.306, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [0, 0],
                            [0.306, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [0.306, 0],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.306, 0],
                            [0, 0],
                            [-0.153, 0.177],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.153, 0.177],
                            [0, 0],
                            [-0.306, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [-0.153, 0.177],
                            [0, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.153, 0.177],
                            [0, 0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.306, 0],
                            [0, 0],
                            [0, 0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.306, 0],
                            [0, 0.354],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0, 0],
                            [-0.306, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.354],
                            [0.306, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [0, 0],
                            [0.306, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.306, 0],
                            [0, 0],
                            [0, 0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.306, 0],
                            [0, 0.354],
                            [0.306, 0],
                            [0, -0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.153, 0.177],
                            [0.153, -0.177],
                            [0.306, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.153, 0.177],
                            [0, 0],
                            [0.153, 0.177],
                            [0, 0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [0, 0],
                            [-0.153, 0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, 0.354],
                            [0.153, 0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.153, -0.177],
                            [0, 0],
                            [-0.153, 0.177],
                            [-0.306, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.306, 0],
                            [-0.153, 0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.306, 0],
                            [0, 0],
                            [-0.153, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.153, -0.177],
                            [0, -0.354],
                            [0.153, -0.177],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0, 0],
                            [0.153, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.354],
                            [-0.153, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.174, 0.096],
                            [0.306, 0],
                            [0.153, 0.177],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.174, -0.096],
                            [0.306, 0],
                            [0.153, -0.177],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.028, 0],
                            [0.153, -0.177],
                            [0.153, 0.177],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.028, 0],
                            [0.174, 0.096],
                            [0.153, 0.177],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.028, 0],
                            [0.174, -0.096],
                            [0.153, -0.177],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'arrow',
                        from: [0.14, 0.04],
                        to: [0.5, 0.04],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Open the left pocket in the same way: pull its inner corner out to the left, and press flat.',
                he: 'פתחו באותו אופן את הכיס השמאלי: משכו את הפינה הפנימית שלו שמאלה והשטיחו.',
            },
            tip: {
                en: 'the second sleeve',
                he: 'השרוול השני',
            },
            diagram: {
                scale: 260,
                origin: [216, 150],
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
                            [-0.177, 0.177],
                            [0, 0],
                            [0.177, 0.177],
                            [0, 0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [0, 0],
                            [-0.177, 0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, 0.354],
                            [0.177, 0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.177],
                            [0, 0],
                            [-0.177, 0.177],
                            [-0.354, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.354, 0],
                            [-0.177, 0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0],
                            [0, 0],
                            [-0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.177, -0.177],
                            [0, -0.354],
                            [0.177, -0.177],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0, 0],
                            [0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.354],
                            [-0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, 0.177],
                            [0.354, 0],
                            [0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.177],
                            [0.354, 0],
                            [0.177, 0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.177],
                            [0.354, 0],
                            [0.354, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [-0.177, 0.177],
                        to: [-0.177, -0.177],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.04, 0],
                        to: [-0.48, 0],
                        bend: 0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Open the bottom pocket too: pull its inner corner down, and press flat.',
                he: 'פתחו גם את הכיס התחתון: משכו את הפינה הפנימית שלו כלפי מטה והשטיחו.',
            },
            tip: {
                en: 'this is the skirt',
                he: 'זו החצאית',
            },
            diagram: {
                scale: 260,
                origin: [200, 134],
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
                            [-0.177, 0.177],
                            [0, 0],
                            [0.177, 0.177],
                            [0, 0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [0, 0],
                            [-0.177, 0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, 0.354],
                            [0.177, 0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.177, -0.177],
                            [0, -0.354],
                            [0.177, -0.177],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0, 0],
                            [0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.354],
                            [-0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, 0.177],
                            [0.354, 0],
                            [0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.177],
                            [0.354, 0],
                            [0.177, 0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.177],
                            [0.354, 0],
                            [0.354, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.177],
                            [-0.354, 0],
                            [-0.177, 0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.177],
                            [-0.354, 0],
                            [-0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0],
                            [-0.354, 0.177],
                            [-0.177, 0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [0.177, -0.177],
                        to: [-0.177, -0.177],
                    },
                    {
                        kind: 'arrow',
                        from: [0, -0.04],
                        to: [0, -0.48],
                        bend: 0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'The top pocket stays closed: it is the head. Draw a face, and a belt on the robe.',
                he: 'הכיס העליון נשאר סגור: הוא הראש. ציירו פנים, וחגורה על הגלימה.',
            },
            tip: {
                en: 'make a whole family',
                he: 'אפשר ליצור משפחה שלמה',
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
                            [-0.177, 0.177],
                            [0, 0],
                            [0.177, 0.177],
                            [0, 0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.354],
                            [0, 0],
                            [-0.177, 0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, 0.354],
                            [0.177, 0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, 0.177],
                            [0.354, 0],
                            [0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.177],
                            [0.354, 0],
                            [0.177, 0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.177],
                            [0.354, 0],
                            [0.354, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.177],
                            [-0.354, 0],
                            [-0.177, 0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.177],
                            [-0.354, 0],
                            [-0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0],
                            [-0.354, 0.177],
                            [-0.177, 0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [-0.177, -0.177],
                            [0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.354],
                            [0, -0.354],
                            [0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [-0.177, -0.354],
                            [-0.177, -0.177],
                        ],
                        face: 'front',
                    },
                ],
            },
        },
    ],
};
